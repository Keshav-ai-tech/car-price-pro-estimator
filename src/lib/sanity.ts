import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const SANITY_PROJECT_ID = "qbly955y";
export const SANITY_DATASET = "production";

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder(sanityClient);

type SanityImageSource = Parameters<ReturnType<typeof createImageUrlBuilder>["image"]>[0];

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type ArticleListItem = {
  _id: string;
  title: string;
  slug: { current: string };
  category: string;
  excerpt: string;
  publishedAt: string;
  readTime?: string;
  mainImage?: SanityImageSource;
};

export type ArticleFull = ArticleListItem & {
  author?: string;
  body?: unknown;
};

export const ARTICLES_LIST_QUERY = `*[_type == "article" && defined(slug.current)] | order(publishedAt desc) {
  _id, title, slug, category, excerpt, publishedAt, readTime, mainImage
}`;

export const ARTICLE_BY_SLUG_QUERY = `*[_type == "article" && slug.current == $slug][0] {
  _id, title, slug, category, excerpt, publishedAt, readTime, author, mainImage, body
}`;
