// Maps the original (legacy) slugs stored in Sanity / static data to a
// cleaner, title-derived slug used in the public URL.
// We keep both directions so old links keep working.

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);

// Legacy slug -> Title (for building canonical title-based slug)
const LEGACY_TITLE_MAP: Record<string, string> = {
  "best-price-selling-used-car": "How to Get the Best Price When Selling Your Used Car",
  "what-affects-resale-value": "What Affects Your Cars Resale Value in India",
  "pre-purchase-inspection": "The Complete Pre-Purchase Inspection Checklist",
  "rc-transfer-guide": "RC Transfer in India A Step by Step Guide",
  "car-loan-vs-cash": "Car Loan or Cash The Smart Buyers Calculation",
  "first-car-family-guide": "Buying Your First Family Car What to Prioritise",
};

export const toPublicSlug = (legacyOrTitle: string, title?: string) => {
  if (title) return slugify(title);
  if (LEGACY_TITLE_MAP[legacyOrTitle]) return slugify(LEGACY_TITLE_MAP[legacyOrTitle]);
  return legacyOrTitle;
};

// Public (title-based) slug -> Legacy slug (used to fetch from Sanity)
export const PUBLIC_TO_LEGACY: Record<string, string> = Object.fromEntries(
  Object.entries(LEGACY_TITLE_MAP).map(([legacy, title]) => [slugify(title), legacy])
);

export const resolveLegacySlug = (publicSlug: string) =>
  PUBLIC_TO_LEGACY[publicSlug] || publicSlug;
