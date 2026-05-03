import blog1 from "@/assets/redesign/blog-1.webp";
import blog2 from "@/assets/redesign/blog-2.webp";
import blog3 from "@/assets/redesign/blog-3.webp";
import blog4 from "@/assets/redesign/blog-4.webp";
import blog5 from "@/assets/redesign/blog-5.webp";
import blog6 from "@/assets/redesign/blog-6.webp";

// Fallback hero images for seeded Sanity articles that don't yet have a
// mainImage asset uploaded. Keyed by slug.
export const ARTICLE_FALLBACK_IMAGES: Record<string, string> = {
  "best-price-selling-used-car": blog1,
  "what-affects-resale-value": blog2,
  "pre-purchase-inspection": blog3,
  "rc-transfer-guide": blog4,
  "car-loan-vs-cash": blog5,
  "first-car-family-guide": blog6,
};

export const DEFAULT_ARTICLE_IMAGE = blog1;

export const getArticleFallbackImage = (slug?: string) =>
  (slug && ARTICLE_FALLBACK_IMAGES[slug]) || DEFAULT_ARTICLE_IMAGE;
