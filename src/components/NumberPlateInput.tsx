import * as React from "react";
import { Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Smart Indian vehicle number plate input.
 *
 * Recognized plate categories (strict hierarchy of formats, validated in
 * priority order):
 *  1. standard    — state-series plates (private/commercial, HSRP, EV green):
 *                   ^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}$   e.g. PB10AB1234
 *  2. bh          — BH (Bharat) series: ^[0-9]{2}BH[0-9]{4}[A-Z]{2}$  e.g. 22BH1234AB
 *  3. vintage     — pre-1990s legacy plates, free-text with a 2-letter state
 *                   code prefix, enabled via the "Vintage/Old Format" toggle
 *  4. defense     — Ministry of Defence: ^[0-9]{2}[A-Z][0-9]{6}[A-Z]$  e.g. 05D123456H
 *  5. diplomatic  — ^[0-9]{1,3}(CD|CC|UN)[0-9]{1,4}$  e.g. 27CD45
 *  6. temporary   — ^[A-Z]{2}[0-9]{2}TR[0-9]{4}$  e.g. PB10TR1234
 *  7. government  — VIP/emblem plates with no visible number; bypasses the field
 */
export type PlateCategory =
  | "standard"
  | "bh"
  | "vintage"
  | "defense"
  | "diplomatic"
  | "temporary"
  | "government";

export interface PlateMeta {
  category: PlateCategory | null;
  vintageMode: boolean;
  governmentBypass: boolean;
}

export interface PlateValidationResult {
  valid: boolean;
  category: PlateCategory | null;
  /** Raw normalized string (uppercase, no spaces) — this is what gets stored. */
  normalized: string;
  error?: string;
}

/** Max raw characters before display formatting. */
export const PLATE_MAX_LENGTH = 13;

export const DEFAULT_PLATE_META: PlateMeta = {
  category: null,
  vintageMode: false,
  governmentBypass: false,
};

export const PLATE_INVALID_MESSAGE =
  "This doesn't look like a valid Indian registration number. Double-check the format (e.g. PB10AB1234) or use the Vintage/Old Format option.";

const STRICT_PATTERNS: { category: PlateCategory; regex: RegExp }[] = [
  { category: "standard", regex: /^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}$/ },
  { category: "bh", regex: /^[0-9]{2}BH[0-9]{4}[A-Z]{2}$/ },
  { category: "defense", regex: /^[0-9]{2}[A-Z][0-9]{6}[A-Z]$/ },
  { category: "diplomatic", regex: /^[0-9]{1,3}(CD|CC|UN)[0-9]{1,4}$/ },
  { category: "temporary", regex: /^[A-Z]{2}[0-9]{2}TR[0-9]{4}$/ },
];

/** Uppercase, strip everything except A-Z/0-9, cap at max length. */
export function normalizePlate(input: string): string {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, PLATE_MAX_LENGTH);
}

/**
 * Validate a raw normalized plate string.
 * Government/VIP bypass always validates; vintage mode accepts free-text
 * after a 2-letter state code prefix; everything else must match a strict format.
 */
export function validatePlate(raw: string, meta: PlateMeta): PlateValidationResult {
  if (meta.governmentBypass) {
    return { valid: true, category: "government", normalized: raw };
  }
  if (!raw) {
    return { valid: false, category: null, normalized: raw };
  }
  for (const pattern of STRICT_PATTERNS) {
    if (pattern.regex.test(raw)) {
      return { valid: true, category: pattern.category, normalized: raw };
    }
  }
  if (meta.vintageMode && /^[A-Z]{2}[A-Z0-9]{0,11}$/.test(raw)) {
    return { valid: true, category: "vintage", normalized: raw };
  }
  return {
    valid: false,
    category: null,
    normalized: raw,
    error: PLATE_INVALID_MESSAGE,
  };
}

/** Display formatting: single space between plate segments (e.g. "PB 10 AB 1234"). */
export function formatPlate(raw: string): string {
  if (!raw) return "";
  const v = normalizePlate(raw);

  // BH series: YY BH NNNN LL
  if (/^[0-9]/.test(v)) {
    const bh = v.match(/^([0-9]{0,2})(BH)?([0-9]{0,4})([A-Z]{0,2})$/);
    if (bh && (bh[2] || v.length <= 2)) {
      return [bh[1], bh[2], bh[3], bh[4]].filter(Boolean).join(" ");
    }
    // Defense: YY C NNNNNN L
    const def = v.match(/^([0-9]{2})([A-Z])([0-9]{0,6})([A-Z]?)$/);
    if (def) {
      return [def[1], def[2], def[3], def[4]].filter(Boolean).join(" ");
    }
    // Diplomatic/Consular: NNN CD NNNN
    const dip = v.match(/^([0-9]{0,3})((CD|CC|UN))([0-9]{0,4})$/);
    if (dip) {
      return [dip[1], dip[2], dip[4]].filter(Boolean).join(" ");
    }
    // Fallback for partial digit-led entry: group in twos
    return v.replace(/(.{2})(?=.)/g, "$1 ").trim();
  }

  // Standard / temporary / vintage: LL NN SSS NNNN (progressive)
  const m = v.match(/^([A-Z]{0,2})([0-9]{0,2})([A-Z]{0,3})([0-9]*)([A-Z]*)$/);
  if (m) {
    const [state, rto, series, digits, overflow] = m.slice(1);
    const parts = [state, rto, series, (digits + overflow)].filter(Boolean);
    return parts.join(" ");
  }
  return v;
}

export interface NumberPlateInputProps {
  id?: string;
  /** Raw normalized value (no spaces) — controlled. */
  value: string;
  meta: PlateMeta;
  onChange: (raw: string, meta: PlateMeta) => void;
  /** External error (e.g. from form submit validation) takes precedence. */
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const NumberPlateInput = React.forwardRef<HTMLInputElement, NumberPlateInputProps>(
  ({ id, value, meta, onChange, error, placeholder, disabled, className }, ref) => {
    const [blurred, setBlurred] = React.useState(false);

    const result = React.useMemo(() => validatePlate(value, meta), [value, meta]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = normalizePlate(e.target.value);
      onChange(raw, { ...meta, category: validatePlate(raw, meta).category });
    };

    const setVintageMode = (on: boolean) =>
      onChange(value, { ...meta, vintageMode: on, category: validatePlate(value, { ...meta, vintageMode: on }).category });

    const setGovernmentBypass = (on: boolean) =>
      onChange(value, { ...meta, governmentBypass: on, category: on ? "government" : validatePlate(value, { ...meta, governmentBypass: on }).category });

    // Only validate on blur or submit — a partial prefix mid-typing never errors.
    const internalError = blurred && !result.valid && value.length > 0 ? result.error : undefined;
    const effectiveError = error ?? internalError;
    const showCheck = result.valid && result.category !== "government" && result.category !== "vintage" && !effectiveError;

    return (
      <div className={cn("space-y-2", className)}>
        <div className="relative">
          <Input
            id={id}
            type="text"
            inputMode="text"
            autoComplete="off"
            spellCheck={false}
            value={formatPlate(value)}
            onChange={handleChange}
            onBlur={() => setBlurred(true)}
            disabled={disabled || meta.governmentBypass}
            maxLength={PLATE_MAX_LENGTH + 3}
            placeholder={meta.governmentBypass ? "No registration number required" : (placeholder ?? "e.g. PB 10 AB 1234")}
            className={cn(
              "uppercase tracking-wide pr-10 font-medium",
              effectiveError && "border-red-500",
              meta.governmentBypass && "opacity-60"
            )}
            ref={ref}
          />
          {showCheck && (
            <Check className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-600" aria-label="Valid registration number" />
          )}
        </div>

        {effectiveError ? (
          <p className="text-xs text-red-500">{effectiveError}</p>
        ) : meta.governmentBypass ? (
          <p className="text-xs text-gray-500">Registration number is not required for Government/VIP vehicles.</p>
        ) : (
          <p className="text-xs text-gray-500">
            {meta.vintageMode
              ? "Vintage/Old Format: enter the plate as printed — a 2-letter state code (e.g. PB) is required at minimum."
              : "Format: State Code + District Number + Series + Vehicle Number (e.g., PB 91 AA 1234)"}
          </p>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label
            htmlFor={id ? `${id}-vintage` : "plate-vintage"}
            className="flex cursor-pointer items-center gap-2 text-xs text-gray-700"
          >
            <Checkbox
              id={id ? `${id}-vintage` : "plate-vintage"}
              checked={meta.vintageMode}
              onCheckedChange={(v) => setVintageMode(v === true)}
              disabled={disabled || meta.governmentBypass}
            />
            Vintage/Old Format
          </label>
          <label
            htmlFor={id ? `${id}-gov` : "plate-gov"}
            className="flex cursor-pointer items-center gap-2 text-xs text-gray-700"
          >
            <Checkbox
              id={id ? `${id}-gov` : "plate-gov"}
              checked={meta.governmentBypass}
              onCheckedChange={(v) => setGovernmentBypass(v === true)}
              disabled={disabled}
            />
            Government/VIP Vehicle (no registration number)
          </label>
        </div>
      </div>
    );
  }
);
NumberPlateInput.displayName = "NumberPlateInput";

export default NumberPlateInput;
