import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useReveal } from "@/hooks/useReveal";
import { ArrowUpRight, Search, ArrowRight } from "lucide-react";
import { sanityClient, urlFor, ARTICLES_LIST_QUERY, type ArticleListItem } from "@/lib/sanity";
import { getArticleFallbackImage } from "@/lib/articleFallbacks";
import { toPublicSlug } from "@/lib/articleSlug";

import blog1 from "@/assets/redesign/blog-1.webp";
import blog2 from "@/assets/redesign/blog-2.webp";
import blog3 from "@/assets/redesign/blog-3.webp";
import blog4 from "@/assets/redesign/blog-4.webp";
import blog5 from "@/assets/redesign/blog-5.webp";
import blog6 from "@/assets/redesign/blog-6.webp";

type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  img: string;
  imgSrcSet?: string;
  imgFeaturedSrcSet?: string;
  external?: boolean;
};

const STATIC_ARTICLES: Article[] = [
  {
    id: "best-price-selling-used-car",
    slug: "best-price-selling-used-car",
    title: "How to Get the Best Price When Selling Your Used Car",
    excerpt:
      "From documentation to first impressions — a practical playbook to maximise your resale price in the Indian market.",
    date: "December 2025",
    readTime: "6 min read",
    category: "Selling Guide",
    img: blog1,
  },
  {
    id: "what-affects-resale-value",
    slug: "what-affects-resale-value",
    title: "What Affects Your Car's Resale Value in India?",
    excerpt:
      "Brand, segment, fuel type, ownership history — we break down the seven factors buyers actually care about.",
    date: "November 2025",
    readTime: "8 min read",
    category: "Valuation",
    img: blog2,
  },
  {
    id: "pre-purchase-inspection",
    slug: "pre-purchase-inspection",
    title: "The Complete Pre-Purchase Inspection Checklist",
    excerpt:
      "Engine, body, electronics, paperwork — the 24-point inspection every buyer should perform before paying a rupee.",
    date: "November 2025",
    readTime: "10 min read",
    category: "Buying Guide",
    img: blog3,
  },
  {
    id: "rc-transfer-guide",
    slug: "rc-transfer-guide",
    title: "RC Transfer in India: A Step-by-Step Guide",
    excerpt:
      "Forms, fees, timelines and common pitfalls when transferring ownership of a used vehicle across states.",
    date: "October 2025",
    readTime: "7 min read",
    category: "Documentation",
    img: blog4,
  },
  {
    id: "car-loan-vs-cash",
    slug: "car-loan-vs-cash",
    title: "Car Loan or Cash? The Smart Buyer's Calculation",
    excerpt:
      "EMI math, opportunity cost and the small print of dealer financing — what actually saves you money.",
    date: "October 2025",
    readTime: "9 min read",
    category: "Finance",
    img: blog5,
  },
  {
    id: "first-car-family-guide",
    slug: "first-car-family-guide",
    title: "Buying Your First Family Car: What to Prioritise",
    excerpt:
      "Safety ratings, boot space, real-world mileage and after-sales — a practical framework for first-time buyers.",
    date: "September 2025",
    readTime: "8 min read",
    category: "Buying Guide",
    img: blog6,
  },
];

const CATEGORIES = ["All", "Buying Guide", "Selling Guide", "Valuation", "Finance", "Documentation"];

const formatMonthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long" });

const Articles = () => {
  useScrollToTop();
  const head = useReveal<HTMLDivElement>();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const { data: cmsArticles = [], isLoading } = useQuery({
    queryKey: ["articles-list"],
    queryFn: () => sanityClient.fetch<ArticleListItem[]>(ARTICLES_LIST_QUERY),
    staleTime: 5 * 60 * 1000,
  });

  // Merge: CMS articles first (newest), then static fallback (de-dup by title-slug).
  const merged: Article[] = useMemo(() => {
    const fromCms: Article[] = cmsArticles.map((a) => ({
      id: a._id,
      slug: toPublicSlug(a.slug.current, a.title),
      title: a.title,
      excerpt: a.excerpt,
      date: formatMonthYear(a.publishedAt),
      readTime: a.readTime || "5 min read",
      category: a.category,
      img:
        a.mainImage && (a.mainImage as { asset?: unknown }).asset
          ? urlFor(a.mainImage).width(800).height(1000).fit("crop").auto("format").quality(70).url()
          : getArticleFallbackImage(a.slug.current),
      imgSrcSet:
        a.mainImage && (a.mainImage as { asset?: unknown }).asset
          ? [400, 600, 800, 1200]
              .map(
                (w) =>
                  `${urlFor(a.mainImage).width(w).height(Math.round(w * 1.25)).fit("crop").auto("format").quality(70).url()} ${w}w`,
              )
              .join(", ")
          : undefined,
      imgFeaturedSrcSet:
        a.mainImage && (a.mainImage as { asset?: unknown }).asset
          ? [600, 900, 1200, 1600]
              .map(
                (w) =>
                  `${urlFor(a.mainImage).width(w).height(Math.round(w * 0.75)).fit("crop").auto("format").quality(72).url()} ${w}w`,
              )
              .join(", ")
          : undefined,
    }));
    const cmsSlugs = new Set(fromCms.map((a) => a.slug));
    const staticOnly = STATIC_ARTICLES
      .map((a) => ({ ...a, slug: toPublicSlug(a.slug, a.title) }))
      .filter((a) => !cmsSlugs.has(a.slug));
    return [...fromCms, ...staticOnly];
  }, [cmsArticles]);

  const filtered = useMemo(() => {
    return merged.filter((a) => {
      const matchCat = active === "All" || a.category === active;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, active, merged]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <main className="flex-grow" style={{ paddingTop: 110 }}>
        {/* Hero */}
        <section
          className="car-container text-center"
          style={{ paddingBottom: 60, borderBottom: "1px solid #e8e4de" }}
        >
          <span className="label-pill mb-4">The Journal</span>
          <h1
            ref={head.ref}
            className={`serif-display ${head.className}`}
            style={{
              fontSize: "clamp(48px, 7vw, 84px)",
              letterSpacing: "-2px",
              lineHeight: 1.05,
              color: "#0a0a0a",
              marginTop: 18,
            }}
          >
            Articles & <span className="gradient-orange-text">Insights</span>
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 18,
              color: "#666",
              fontWeight: 300,
              lineHeight: 1.7,
              maxWidth: 600,
              margin: "24px auto 0",
            }}
          >
            Honest, research-backed guides on buying, selling and valuing cars in India — written by people who actually
            do this every day.
          </p>

          {/* Search */}
          <div className="mt-10 max-w-xl mx-auto">
            <div
              className="flex items-center gap-3"
              style={{
                background: "#f8f6f2",
                border: "1px solid #e8e4de",
                borderRadius: 50,
                padding: "10px 18px",
              }}
            >
              <Search className="w-4 h-4" style={{ color: "#999" }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles…"
                className="flex-1 bg-transparent outline-none"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#0a0a0a" }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((c) => {
              const isActive = active === c;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    padding: "8px 16px",
                    borderRadius: 50,
                    border: `1px solid ${isActive ? "#FF5722" : "#e8e4de"}`,
                    background: isActive ? "#FF5722" : "transparent",
                    color: isActive ? "#fff" : "#666",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        {featured && (
          <section style={{ padding: "80px 0 40px" }}>
            <div className="car-container">
              <Link
                to={`/articles/${featured.slug}`}
                className="group grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center"
              >
                <div className="overflow-hidden" style={{ borderRadius: 12, aspectRatio: "4/3", background: "#f8f6f2" }}>
                  <img
                    src={featured.img}
                    srcSet={featured.imgFeaturedSrcSet}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    width={1200}
                    height={900}
                    decoding="async"
                    loading="eager"
                    // @ts-expect-error fetchpriority is valid
                    fetchpriority="high"
                  />
                </div>
                <div>
                  <span className="eyebrow">Featured · {featured.category}</span>
                  <h2
                    className="serif-display mt-5 transition-colors"
                    style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0a0a0a", lineHeight: 1.15 }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#0a0a0a")}
                  >
                    {featured.title}
                  </h2>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 17,
                      color: "#666",
                      fontWeight: 300,
                      lineHeight: 1.75,
                      marginTop: 18,
                    }}
                  >
                    {featured.excerpt}
                  </p>
                  <div
                    className="flex items-center gap-4 mt-7"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999" }}
                  >
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <span
                    className="inline-flex items-center gap-2 mt-7"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500 }}
                  >
                    Read article <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Grid */}
        <section style={{ padding: "40px 0 100px" }}>
          <div className="car-container">
            <div
              className="flex items-baseline justify-between mb-10"
              style={{ borderTop: "1px solid #e8e4de", paddingTop: 30 }}
            >
              <span className="eyebrow">More articles</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999" }}>
                {isLoading
                  ? "Loading…"
                  : `${filtered.length} article${filtered.length === 1 ? "" : "s"}`}
              </span>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i}>
                    <div
                      style={{
                        aspectRatio: "4/5",
                        background: "#f3efe9",
                        borderRadius: 8,
                        animation: "pulse 1.5s ease-in-out infinite",
                      }}
                    />
                    <div style={{ height: 14, width: "40%", background: "#f3efe9", marginTop: 22, borderRadius: 4 }} />
                    <div style={{ height: 22, width: "85%", background: "#f3efe9", marginTop: 12, borderRadius: 4 }} />
                    <div style={{ height: 14, width: "95%", background: "#f3efe9", marginTop: 10, borderRadius: 4 }} />
                  </div>
                ))}
              </div>
            ) : rest.length === 0 && !featured ? (
              <div
                className="text-center py-20"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "#666" }}
              >
                No articles match your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
                {rest.map((a) => (
                  <Link key={a.id} to={`/articles/${a.slug}`} className="group block">
                    <div
                      className="overflow-hidden"
                      style={{ aspectRatio: "4/5", background: "#f8f6f2", borderRadius: 8 }}
                    >
                      <img
                        src={a.img}
                        srcSet={a.imgSrcSet}
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        alt={a.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={1000}
                      />
                    </div>
                    <p className="eyebrow" style={{ marginTop: 22, marginBottom: 10 }}>
                      {a.category} · {a.date}
                    </p>
                    <h3
                      className="serif-display transition-colors"
                      style={{ fontSize: 22, color: "#0a0a0a", lineHeight: 1.25 }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#0a0a0a")}
                    >
                      {a.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 14,
                        color: "#666",
                        fontWeight: 300,
                        lineHeight: 1.65,
                        marginTop: 10,
                      }}
                    >
                      {a.excerpt}
                    </p>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        color: "#999",
                        marginTop: 12,
                        display: "inline-block",
                      }}
                    >
                      {a.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "#f8f6f2", padding: "90px 0" }}>
          <div className="car-container text-center max-w-2xl mx-auto">
            <h2
              className="serif-display"
              style={{ fontSize: "clamp(28px, 3.5vw, 40px)", color: "#0a0a0a", lineHeight: 1.2 }}
            >
              Ready to know what your car is really worth?
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: "#666",
                fontWeight: 300,
                marginTop: 16,
              }}
            >
              Get an instant, data-backed valuation in under 60 seconds.
            </p>
            <Link to="/" className="btn-gradient mt-8 inline-flex" style={{ padding: "14px 32px" }}>
              Get Free Valuation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Articles;
