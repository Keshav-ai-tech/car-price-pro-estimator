import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { sanityClient, urlFor, ARTICLE_BY_SLUG_QUERY, type ArticleFull } from "@/lib/sanity";
import { getArticleFallbackImage } from "@/lib/articleFallbacks";
import { ArrowLeft } from "lucide-react";

const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    : "";

const ptComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <img
          src={urlFor(value).width(1200).auto("format").url()}
          alt={value.alt || ""}
          className="my-8 w-full rounded-lg"
          loading="lazy"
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

  const { data: article, isLoading, error } = useQuery({
    queryKey: ["article", slug],
    queryFn: () => sanityClient.fetch<ArticleFull | null>(ARTICLE_BY_SLUG_QUERY, { slug }),
    enabled: !!slug,
  });

  // SEO
  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | CarPricePro`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", article.excerpt.slice(0, 160));
  }, [article]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <main className="flex-grow" style={{ paddingTop: 110 }}>
        <article className="car-container" style={{ maxWidth: 760, paddingBottom: 100 }}>
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 mb-8"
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
              <span className="eyebrow">{article.category}</span>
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
                const heroSrc =
                  article.mainImage && (article.mainImage as { asset?: unknown }).asset
                    ? urlFor(article.mainImage).width(1400).auto("format").url()
                    : getArticleFallbackImage(article.slug?.current);
                return (
                  <div
                    className="mt-10 overflow-hidden"
                    style={{ borderRadius: 12, aspectRatio: "16/9", background: "#f8f6f2" }}
                  >
                    <img
                      src={heroSrc}
                      alt={article.title}
                      className="w-full h-full object-cover"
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
