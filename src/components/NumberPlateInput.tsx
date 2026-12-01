import * as React from "react";
import { Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  formatPlate,
  normalizePlate,
  PLATE_MAX_LENGTH,
  validatePlate,
  type PlateMeta,
} from "@/lib/plate";

export interface NumberPlateInputProps {
  id?: string;
  value: string;
  meta: PlateMeta;
  onChange: (raw: string, meta: PlateMeta) => void;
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
      onChange(value, {
        ...meta,
        vintageMode: on,
        category: validatePlate(value, { ...meta, vintageMode: on }).category,
      });

    const internalError = blurred && !result.valid && value.length > 0 ? result.error : undefined;
    const effectiveError = error ?? internalError;
    const showCheck = result.valid && result.category !== "vintage" && !effectiveError;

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
            disabled={disabled}
            maxLength={PLATE_MAX_LENGTH + 3}
            placeholder={placeholder ?? "e.g. PB 10 AB 1234"}
            className={cn(
              "uppercase tracking-wide pr-10 font-medium",
              effectiveError && "border-red-500",
            )}
            ref={ref}
          />
          {showCheck && (
            <Check
              className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-600"
              aria-label="Valid registration number"
            />
          )}
        </div>

        {effectiveError ? (
          <p className="text-xs text-red-500">{effectiveError}</p>
        ) : (
          <p className="text-xs text-gray-500">
            {meta.vintageMode
              ? "Vintage/Old Format: enter the plate as printed — a 2-letter state code + at least 2 characters (e.g. PB01) is required."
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
              disabled={disabled}
            />
            Vintage/Old Format
          </label>
        </div>
      </div>
    );
  },
);
NumberPlateInput.displayName = "NumberPlateInput";

export default NumberPlateInput;
