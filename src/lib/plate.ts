/**
 * Indian vehicle registration plate normalization, validation, and display formatting.
 */
export type PlateCategory =
  | "standard"
  | "bh"
  | "vintage"
  | "defense"
  | "diplomatic"
  | "temporary";

export interface PlateMeta {
  category: PlateCategory | null;
  vintageMode: boolean;
}

export interface PlateValidationResult {
  valid: boolean;
  category: PlateCategory | null;
  normalized: string;
  error?: string;
}

export const PLATE_MAX_LENGTH = 13;

export const DEFAULT_PLATE_META: PlateMeta = {
  category: null,
  vintageMode: false,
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

export function normalizePlate(input: string): string {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, PLATE_MAX_LENGTH);
}

export function validatePlate(raw: string, meta: PlateMeta): PlateValidationResult {
  if (!raw) {
    return { valid: false, category: null, normalized: raw };
  }
  for (const pattern of STRICT_PATTERNS) {
    if (pattern.regex.test(raw)) {
      return { valid: true, category: pattern.category, normalized: raw };
    }
  }
  if (meta.vintageMode && /^[A-Z]{2}[A-Z0-9]{2,11}$/.test(raw)) {
    return { valid: true, category: "vintage", normalized: raw };
  }
  return {
    valid: false,
    category: null,
    normalized: raw,
    error: PLATE_INVALID_MESSAGE,
  };
}

export function formatPlate(raw: string): string {
  if (!raw) return "";
  const v = normalizePlate(raw);

  if (/^[0-9]/.test(v)) {
    const bh = v.match(/^([0-9]{0,2})(BH)?([0-9]{0,4})([A-Z]{0,2})$/);
    if (bh && (bh[2] || v.length <= 2)) {
      return [bh[1], bh[2], bh[3], bh[4]].filter(Boolean).join(" ");
    }
    const def = v.match(/^([0-9]{2})([A-Z])([0-9]{0,6})([A-Z]?)$/);
    if (def) {
      return [def[1], def[2], def[3], def[4]].filter(Boolean).join(" ");
    }
    const dip = v.match(/^([0-9]{0,3})((CD|CC|UN))([0-9]{0,4})$/);
    if (dip) {
      return [dip[1], dip[2], dip[4]].filter(Boolean).join(" ");
    }
    return v.replace(/(.{2})(?=.)/g, "$1 ").trim();
  }

  const m = v.match(/^([A-Z]{0,2})([0-9]{0,2})([A-Z]{0,3})([0-9]*)([A-Z]*)$/);
  if (m) {
    const [state, rto, series, digits, overflow] = m.slice(1);
    return [state, rto, series, digits + overflow].filter(Boolean).join(" ");
  }
  return v;
}
