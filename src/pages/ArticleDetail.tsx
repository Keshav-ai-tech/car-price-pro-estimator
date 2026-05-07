import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { sanityClient, urlFor, ARTICLE_BY_SLUG_QUERY, type ArticleFull } from "@/lib/sanity";
import { getArticleFallbackImage } from "@/lib/articleFallbacks";
import { resolveLegacySlug } from "@/lib/articleSlug";
import { ArrowLeft } from "lucide-react";

const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    : "";

const ptComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const srcSet = [600, 900, 1200, 1600]
        .map((w) => `${urlFor(value).width(w).auto("format").quality(72).url()} ${w}w`)
        .join(", ");
      return (
        <img
          src={urlFor(value).width(1200).auto("format").quality(75).url()}
          srcSet={srcSet}
          sizes="(min-width: 1024px) 800px, 100vw"
          alt={value.alt || ""}
          className="my-8 w-full rounded-lg"
          loading="lazy"
          decoding="async"
        />
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="serif-display mt-12 mb-4" style={{ fontSize: 32, color: "#0a0a0a", lineHeight: 1.2 }}>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="serif-display mt-10 mb-3" style={{ fontSize: 24, color: "#0a0a0a", lineHeight: 1.3 }}>
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className="my-8 pl-6 italic"
        style={{ borderLeft: "3px solid #FF5722", color: "#444", fontSize: 19 }}
      >
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 17,
          lineHeight: 1.8,
          color: "#333",
          fontWeight: 300,
          marginBottom: 20,
        }}
      >
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul style={{ listStyle: "disc", paddingLeft: 24, marginBottom: 20, color: "#333" }}>{children}</ul>
    ),
    number: ({ children }) => (
      <ol style={{ listStyle: "decimal", paddingLeft: 24, marginBottom: 20, color: "#333" }}>{children}</ol>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#FF5722", textDecoration: "underline" }}
      >
        {children}
      </a>
    ),
    strong: ({ children }) => <strong style={{ color: "#0a0a0a" }}>{children}</strong>,
  },
};

const ArticleDetail = () => {
  useScrollToTop();
  const { slug } = useParams<{ slug: string }>();
  const legacySlug = slug ? resolveLegacySlug(slug) : undefined;

  const { data: article, isLoading, error } = useQuery({
    queryKey: ["article", legacySlug],
    queryFn: () => sanityClient.fetch<ArticleFull | null>(ARTICLE_BY_SLUG_QUERY, { slug: legacySlug }),
    enabled: !!legacySlug,
    staleTime: 5 * 60 * 1000,
  });

  // SEO: title, description, OG/Twitter, canonical, JSON-LD
  useEffect(() => {
    if (!article) return;

    const title = `${article.title} | CarPricePro`;
    const description = article.excerpt.slice(0, 160);
    const ogImage =
      article.mainImage && (article.mainImage as { asset?: unknown }).asset
        ? urlFor(article.mainImage).width(1200).height(630).fit("crop").url()
        : `${window.location.origin}${getArticleFallbackImage(article.slug?.current)}`;
    const url = window.location.href;

    document.title = title;

    const setMeta = (selector: string, attr: string, name: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage);
    setMeta('meta[property="og:type"]', "property", "og:type", "article");
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    const ldId = "article-jsonld";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = ldId;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description,
      image: [ogImage],
      datePublished: article.publishedAt,
      author: { "@type": "Person", name: article.author || "Keshav Sharma" },
      publisher: { "@type": "Organization", name: "CarPricePro" },
      mainEntityOfPage: url,
    });
    document.head.appendChild(ld);
  }, [article]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <main className="flex-grow" style={{ paddingTop: 110 }}>
        <article className="car-container" style={{ maxWidth: 760, paddingBottom: 100 }}>
          <Link
            to="/articles"
            className="flex items-center gap-2 mb-8 w-fit"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#666" }}
          >
            <ArrowLeft className="w-4 h-4" /> All articles
          </Link>

          {isLoading && (
            <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#666" }}>Loading…</div>
          )}

          {error && (
            <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#c00" }}>
              Couldn't load this article. Please try again later.
            </div>
          )}

          {!isLoading && !error && !article && (
            <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#666" }}>
              Article not found.{" "}
              <Link to="/articles" style={{ color: "#FF5722" }}>
                Back to all articles
              </Link>
            </div>
          )}

          {article && (
            <>
              <span className="eyebrow" style={{ display: "block", marginTop: 8 }}>{article.category}</span>
              <h1
                className="serif-display mt-4"
                style={{
                  fontSize: "clamp(36px, 5vw, 56px)",
                  letterSpacing: "-1px",
                  lineHeight: 1.1,
                  color: "#0a0a0a",
                }}
              >
                {article.title}
              </h1>
              <div
                className="flex items-center gap-3 mt-5"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999" }}
              >
                <span>{article.author || "Keshav Sharma"}</span>
                <span>·</span>
                <span>{formatDate(article.publishedAt)}</span>
                {article.readTime && (
                  <>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </>
                )}
              </div>

              {(() => {
                const hasCms = article.mainImage && (article.mainImage as { asset?: unknown }).asset;
                const heroSrc = hasCms
                  ? urlFor(article.mainImage).width(1400).auto("format").quality(72).url()
                  : getArticleFallbackImage(article.slug?.current);
                const heroSrcSet = hasCms
                  ? [600, 900, 1200, 1600, 2000]
                      .map((w) => `${urlFor(article.mainImage).width(w).auto("format").quality(72).url()} ${w}w`)
                      .join(", ")
                  : undefined;
                return (
                  <div
                    className="mt-10 overflow-hidden"
                    style={{ borderRadius: 12, aspectRatio: "16/9", background: "#f8f6f2" }}
                  >
                    <img
                      src={heroSrc}
                      srcSet={heroSrcSet}
                      sizes="(min-width: 1024px) 900px, 100vw"
                      alt={article.title}
                      className="w-full h-full object-cover"
                      width={1400}
                      height={788}
                      decoding="async"
                      // @ts-expect-error fetchpriority is valid
                      fetchpriority="high"
                    />
                  </div>
                );
              })()}

              <p
                className="mt-10"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 20,
                  lineHeight: 1.6,
                  color: "#444",
                  fontWeight: 300,
                }}
              >
                {article.excerpt}
              </p>

              <div className="mt-8">
                {Array.isArray(article.body) && (
                  <PortableText value={article.body as never} components={ptComponents} />
                )}
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
