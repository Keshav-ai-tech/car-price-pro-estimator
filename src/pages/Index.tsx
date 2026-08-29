import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarValuationForm from "@/components/CarValuationForm";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { useReveal, useCountUp } from "@/hooks/useReveal";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  FileText,
  Users,
  Star,
  ChevronDown,
  Check,
  Linkedin,
} from "lucide-react";

import heroCar from "@/assets/redesign/hero-car-portrait.webp";
import carSwift from "@/assets/redesign/car-swift.webp";
import carCreta from "@/assets/redesign/car-creta.webp";
import carNexon from "@/assets/redesign/car-nexon.webp";
import carCity from "@/assets/redesign/car-city.webp";
import carInnova from "@/assets/redesign/car-innova.webp";
import carScorpio from "@/assets/redesign/car-scorpio.webp";
import expertPortrait from "@/assets/redesign/expert-portrait.jpg";
import blog1 from "@/assets/redesign/blog-1.webp";
import blog2 from "@/assets/redesign/blog-2.webp";
import avatar1 from "@/assets/redesign/avatar-1.webp";
import avatar2 from "@/assets/redesign/avatar-2.webp";
import avatar3 from "@/assets/redesign/avatar-3.webp";
import avatar4 from "@/assets/redesign/avatar-4.webp";
import avatar5 from "@/assets/redesign/avatar-5.webp";

const scrollToValuation = () => {
  const el = document.getElementById("valuation-form");
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

/* ───────── HERO ───────── */
const Hero = () => {
  const left = useReveal<HTMLDivElement>();
  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: 70, background: "#ffffff", minHeight: "100vh" }}
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] min-h-[calc(100vh-70px)]">
        {/* LEFT */}
        <div
          ref={left.ref}
          className={`${left.className} flex flex-col justify-center`}
          style={{ padding: "60px 5% 60px 6%" }}
        >
          <span className="label-pill" style={{ alignSelf: "flex-start", marginBottom: 28 }}>
            India's #1 Car Valuation Platform
          </span>

          <h1
            className="serif-display"
            style={{
              fontSize: "clamp(44px, 6vw, 88px)",
              lineHeight: 1.0,
              letterSpacing: "-2px",
              color: "#0a0a0a",
              marginBottom: 24,
            }}
          >
            Know Your Car's
            <br />
            <span className="gradient-orange-text">True Value</span>
            <br />
            in Seconds.
          </h1>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 17,
              color: "#666",
              fontWeight: 300,
              lineHeight: 1.75,
              maxWidth: 460,
              marginBottom: 24,
            }}
          >
            Instant, accurate estimates backed by real market data, dealer network pricing, and AI-powered analysis.
          </p>

          {/* Trust strip */}
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: "#666",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
              marginBottom: 32,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Check className="w-3.5 h-3.5" style={{ color: "#FF5722" }} /> 50,000+ Cars Valued
            </span>
            <span style={{ color: "#cfc8bc" }}>·</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Check className="w-3.5 h-3.5" style={{ color: "#FF5722" }} /> 95% Accuracy
            </span>
            <span style={{ color: "#cfc8bc" }}>·</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Check className="w-3.5 h-3.5" style={{ color: "#FF5722" }} /> Free Report
            </span>
          </div>

          <button onClick={scrollToValuation} className="btn-gradient" style={{ alignSelf: "flex-start", padding: "16px 36px", fontSize: 16 }}>
            Get Instant Valuation <ArrowRight className="w-4 h-4" />
          </button>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#999", marginTop: 12 }}>
            Free · No registration required · Instant PDF report
          </p>
        </div>

        {/* RIGHT — full-bleed portrait */}
        <div className="relative hidden lg:block" style={{ minHeight: 600 }}>
          <img
            src={heroCar}
            alt="Premium SUV at golden hour in Mumbai"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: "saturate(1.05)" }}
            width={896}
            height={1344}
            fetchPriority="high"
            decoding="async"
          />
          {/* warm overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "rgba(255,140,60,0.04)" }}
          />
          {/* warm bottom glow */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at bottom, rgba(255,87,34,0.18), transparent 70%)",
            }}
          />
        </div>

        {/* Mobile car image */}
        <div className="lg:hidden relative" style={{ minHeight: 360 }}>
          <img
            src={heroCar}
            alt="Premium SUV at golden hour in Mumbai"
            className="absolute inset-0 w-full h-full object-cover"
            decoding="async"
            loading="eager"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at bottom, rgba(255,87,34,0.18), transparent 70%)",
            }}
          />
        </div>
      </div>
    </section>
  );
};

/* ───────── BRANDS MARQUEE ───────── */
const BrandsMarquee = () => {
  const brands = [
    "Maruti Suzuki", "Hyundai", "Tata Motors", "Honda", "Toyota", "Kia",
    "MG Motors", "Mahindra", "Skoda", "Volkswagen", "Renault", "Ford", "BMW", "Audi",
  ];
  // Duplicate for seamless loop
  const list = [...brands, ...brands];

  return (
    <section style={{ background: "#f8f6f2", borderTop: "1px solid #e8e4de", borderBottom: "1px solid #e8e4de", padding: "32px 0" }}>
      <p className="eyebrow text-center" style={{ marginBottom: 18, letterSpacing: 3 }}>
        Valuations Supported Across
      </p>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {list.map((b, i) => (
            <span key={`${b}-${i}`} className="brand-pill">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── VALUATION FORM ───────── */
const FormSection = () => {
  const r = useReveal<HTMLDivElement>();
  return (
    <section id="valuation-form" style={{ background: "#ffffff", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={r.ref} className={`${r.className} text-center max-w-2xl mx-auto mb-10`}>
          <span className="label-pill" style={{ marginBottom: 20 }}>⚡ Free Valuation Tool</span>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1, margin: "16px 0 14px" }}>
            Get Your Car's Value Now
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, lineHeight: 1.7 }}>
            Fill in the details below. Get an instant report with market comparisons.
          </p>
          <div className="accent-line mt-6" />
        </div>
        <div className="max-w-3xl mx-auto editorial-form">
          <CarValuationForm />
        </div>
      </div>
    </section>
  );
};

/* ───────── HOW IT WORKS ───────── */
const HowItWorks = () => {
  const head = useReveal<HTMLDivElement>();
  const cards = [
    { n: "01", Icon: Search, title: "Vehicle Profile",
      body: "We analyze your car's make, model, trim, year, and specifications for a baseline value." },
    { n: "02", Icon: ShieldCheck, title: "Condition Assessment",
      body: "Mileage, accident history, ownership count, and current condition are factored in." },
    { n: "03", Icon: TrendingUp, title: "Live Market Pricing",
      body: "We compare real-time prices from 500+ dealers, auctions, and classifieds across India." },
  ];
  return (
    <section id="how-it-works" style={{ background: "#f8f6f2", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} grid lg:grid-cols-2 gap-10 mb-16`}>
          <div>
            <span className="label-pill" style={{ marginBottom: 20 }}>How It Works</span>
            <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1, marginTop: 18 }}>
              How We Calculate Your<br />Car's Value
            </h2>
          </div>
          <div className="lg:pt-12">
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#666", fontWeight: 300, lineHeight: 1.8 }}>
              Three precise steps backed by real data. Our AI weighs every variable that affects market price — so the number you see reflects what buyers actually pay today.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {cards.map(({ n, Icon, title, body }) => (
            <div key={n} className="relative">
              <span
                className="serif-display absolute -top-4 right-0 select-none pointer-events-none"
                style={{ fontSize: 80, color: "#f0ece6", lineHeight: 1 }}
              >
                {n}
              </span>
              <div className="accent-line mb-4" />
              <Icon className="w-7 h-7 mb-5" style={{ color: "#FF5722", strokeWidth: 1.5 }} />
              <h3 className="serif-display" style={{ fontSize: 22, color: "#0a0a0a", marginBottom: 10 }}>
                {title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#666", fontWeight: 300, lineHeight: 1.75 }}>
                {body}
              </p>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #e8e4de" }} />
      </div>
    </section>
  );
};

/* ───────── STATS ───────── */
const StatItem = ({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) => {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="text-center">
      <div className="serif-display gradient-orange-text" style={{ fontSize: 58, lineHeight: 1 }}>
        <span ref={ref}>{v.toLocaleString("en-IN")}</span>{suffix}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", marginTop: 12 }}>
        {label}
      </div>
    </div>
  );
};

const StatsBar = () => (
  <section style={{ background: "#0f0f0d", padding: "80px 5%" }}>
    <div className="car-container">
      <div className="grid grid-cols-2 md:grid-cols-4">
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}>
          <StatItem value={50000} suffix="+" label="Cars Valued" />
        </div>
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }}>
          <StatItem value={95} suffix="%" label="Accuracy Rate" />
        </div>
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.08)" }} className="text-center">
          <div className="serif-display gradient-orange-text" style={{ fontSize: 58, lineHeight: 1 }}>24/7</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", marginTop: 12 }}>Always Available</div>
        </div>
        <div>
          <StatItem value={500} suffix="+" label="Dealer Network" />
        </div>
      </div>
    </div>
  </section>
);

/* ───────── POPULAR CARS ───────── */
const popularCars = [
  { name: "Maruti Swift", spec: "Petrol · Hatchback", price: "₹3.5L – ₹7.2L", img: carSwift },
  { name: "Hyundai Creta", spec: "Petrol · SUV", price: "₹8.5L – ₹14.5L", img: carCreta },
  { name: "Tata Nexon", spec: "Petrol · Compact SUV", price: "₹6.5L – ₹11.2L", img: carNexon },
  { name: "Honda City", spec: "Petrol · Sedan", price: "₹7.8L – ₹13.4L", img: carCity },
  { name: "Toyota Innova", spec: "Diesel · MPV", price: "₹14L – ₹22L", img: carInnova },
  { name: "Mahindra Scorpio", spec: "Diesel · SUV", price: "₹9.5L – ₹17L", img: carScorpio },
];

const PopularCars = () => {
  const head = useReveal<HTMLDivElement>();
  return (
    <section style={{ background: "#ffffff", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} grid lg:grid-cols-[1fr_auto] items-end gap-6 mb-14`}>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1 }}>
            Popular Cars We Value
          </h2>
          <Link to="/brands" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 6 }}>
            View All Brands <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {popularCars.map((c) => (
            <button
              key={c.name}
              onClick={scrollToValuation}
              className="group text-left"
              style={{ background: "transparent", border: 0, cursor: "pointer" }}
            >
              <div
                className="overflow-hidden"
                style={{ borderRadius: 8, aspectRatio: "3 / 4", background: "#f8f6f2" }}
              >
                <img
                  src={c.img}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div style={{ padding: "16px 4px" }}>
                <h3
                  className="serif-display transition-colors"
                  style={{ fontSize: 20, color: "#0a0a0a" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#0a0a0a")}
                >
                  {c.name}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999", marginTop: 4 }}>
                  {c.spec}
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500, marginTop: 6 }}>
                  {c.price}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── WHY CARPRICEPRO ───────── */
const WhySection = () => {
  const head = useReveal<HTMLDivElement>();
  const features = [
    { Icon: Sparkles, title: "AI-Powered Accuracy",
      body: "Our model analyzes thousands of real transactions to give you a valuation within 3–7% of market price." },
    { Icon: FileText, title: "Instant PDF Report",
      body: "Get a professional report with market comparisons, price history, and depreciation trends — completely free." },
    { Icon: Users, title: "500+ Dealer Network",
      body: "Our pricing is validated by real dealer data across India, not just classified listings." },
  ];
  return (
    <section style={{ background: "#f8f6f2", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto mb-14`}>
          <span className="label-pill" style={{ marginBottom: 20 }}>Why Choose Us</span>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1, marginTop: 16 }}>
            The Smarter Way to Know<br />Your Car's Worth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {features.map(({ Icon, title, body }) => (
            <div
              key={title}
              className="transition-colors"
              style={{
                background: "#ffffff",
                border: "1px solid #e8e4de",
                borderRadius: 12,
                padding: "36px 28px",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,87,34,0.3)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#e8e4de")}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: 3,
                  background: "linear-gradient(135deg, #FF5722, #FFA726)",
                }}
              />
              <Icon className="w-8 h-8 mb-5" style={{ color: "#FF5722", strokeWidth: 1.5 }} />
              <h3 className="serif-display" style={{ fontSize: 20, color: "#0a0a0a", marginBottom: 10 }}>
                {title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#666", fontWeight: 300, lineHeight: 1.75 }}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── TESTIMONIALS ───────── */
const reviews = [
  { rating: "5.0", text: "Got an accurate valuation in under 2 minutes. Spot on with what the dealer offered.",
    name: "Rahul Sharma", car: "Maruti Swift Owner", avatar: avatar1 },
  { rating: "4.9", text: "The PDF report helped me negotiate a much better price. Really professional.",
    name: "Priya Mehta", car: "Hyundai i20 Owner", avatar: avatar2 },
  { rating: "5.0", text: "Trusted the estimate and sold my Creta at the right price. Highly recommend.",
    name: "Vikram Singh", car: "Hyundai Creta Owner", avatar: avatar3 },
  { rating: "4.9", text: "Simple, fast, and accurate. The breakdown was very detailed and easy to understand.",
    name: "Anjali Nair", car: "Honda City Owner", avatar: avatar4 },
  { rating: "4.8", text: "The trade-in estimate matched exactly what the dealer offered. Was genuinely impressed.",
    name: "Rohit Kapoor", car: "Tata Nexon Owner", avatar: avatar5 },
];

const Testimonials = () => {
  const head = useReveal<HTMLDivElement>();
  return (
    <section style={{ background: "#ffffff", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto mb-12`}>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1 }}>
            What Car Owners Say
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, marginTop: 14 }}>
            From sellers, buyers, and trade-in customers across India.
          </p>
        </div>

        <div
          className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x"
          style={{ scrollbarWidth: "thin" }}
        >
          {reviews.map((r) => (
            <div
              key={r.name}
              className="flex-shrink-0 snap-start"
              style={{
                width: 340,
                background: "#ffffff",
                border: "1px solid #e8e4de",
                borderRadius: 10,
                padding: 28,
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div style={{ color: "#FF5722", letterSpacing: 1, fontSize: 14 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} className="inline w-4 h-4 fill-current" />)}
                </div>
                <span className="serif-display" style={{ fontSize: 18, color: "#0a0a0a" }}>{r.rating}</span>
              </div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 15,
                color: "#444",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.65,
                marginBottom: 24,
              }}>
                "{r.text}"
              </p>
              <div style={{ borderTop: "1px solid #f0ece6", paddingTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
                <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#0a0a0a", fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#999" }}>{r.car}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── FAQ ───────── */
const faqs = [
  { q: "How accurate is the valuation?",
    a: "Our valuations achieve 95% accuracy by analyzing thousands of real market transactions, regional pricing, and vehicle condition data. Typically within 3–7% of actual market value." },
  { q: "What details do I need to provide?",
    a: "Just your car's make, model, year, variant, fuel type, transmission, kilometers driven, and current condition. Our smart form guides you in under 3 minutes." },
  { q: "Is it completely free?",
    a: "Yes. The valuation, comparison report, and PDF download are all completely free — no registration required." },
  { q: "How often is pricing data updated?",
    a: "Our pricing engine updates in real time using data from 500+ dealers, auction results, and classified listings across India — so you always get current market prices." },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #e8e4de" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 16,
          fontWeight: 500,
          color: open ? "#FF5722" : "#0a0a0a",
        }}
      >
        <span>{q}</span>
        <ChevronDown
          className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
          style={{ color: open ? "#FF5722" : "#999", transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300"
        style={{ maxHeight: open ? 280 : 0 }}
      >
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 15,
          color: "#666",
          fontWeight: 300,
          lineHeight: 1.75,
          paddingBottom: 24,
        }}>
          {a}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const left = useReveal<HTMLDivElement>();
  return (
    <section style={{ background: "#f8f6f2", padding: "110px 0" }}>
      <div className="car-container grid lg:grid-cols-2 gap-12">
        <div ref={left.ref} className={`${left.className} lg:sticky lg:top-28 self-start`}>
          <span className="label-pill" style={{ marginBottom: 20 }}>FAQ</span>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1, marginTop: 18 }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, lineHeight: 1.8, marginTop: 18, maxWidth: 420 }}>
            Everything you need to know about getting a precise, professional car valuation in seconds.
          </p>
          <button onClick={scrollToValuation} className="btn-gradient mt-8" style={{ padding: "14px 28px" }}>
            Get Valuation <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div>
          {faqs.map((f) => <FAQItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
};

/* ───────── BLOG / JOURNAL ───────── */
const BlogSection = () => {
  const head = useReveal<HTMLDivElement>();
  const articles = [
    { date: "December 2025", title: "How to Get the Best Price When Selling Your Used Car", img: blog1 },
    { date: "November 2025", title: "What Affects Your Car's Resale Value in India?", img: blog2 },
  ];
  return (
    <section style={{ background: "#ffffff", padding: "110px 0" }}>
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} grid lg:grid-cols-[1fr_auto] items-end gap-6 mb-14`}>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#0a0a0a", lineHeight: 1.1 }}>
            From Our Journal
          </h2>
          <Link to="/articles" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 6 }}>
            Read All Articles <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {articles.map((a, idx) => (
            <Link key={a.title} to={`/articles#${idx}`} className="group block">
              <div className="overflow-hidden" style={{ aspectRatio: "4/5", background: "#f8f6f2" }}>
                <img src={a.img} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <p className="eyebrow" style={{ marginTop: 22, marginBottom: 10 }}>{a.date}</p>
              <h3
                className="serif-display transition-colors"
                style={{ fontSize: 24, color: "#0a0a0a", lineHeight: 1.25, maxWidth: 480 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#0a0a0a")}
              >
                {a.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── BOTTOM CTA ───────── */
const CTASection = () => {
  const r = useReveal<HTMLDivElement>();
  return (
    <section className="py-16 sm:py-20 lg:py-[100px] px-5 sm:px-8 lg:px-[5%]" style={{ background: "#0f0f0d" }}>
      <div ref={r.ref} className={`${r.className} car-container grid lg:grid-cols-[1.3fr_1fr] gap-10 sm:gap-12 lg:gap-14 items-center`}>
        <div>
          <span
            style={{
              display: "inline-block",
              padding: "5px 14px",
              borderRadius: 50,
              background: "rgba(255,87,34,0.15)",
              color: "#FF8A65",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            Ready To Start?
          </span>
          <h2 className="serif-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", color: "#ffffff", lineHeight: 1.1 }}>
            Know What Your Car<br />is Worth Today.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#888", fontWeight: 300, lineHeight: 1.75, marginTop: 22, maxWidth: 480 }}>
            Join 50,000+ car owners who got accurate, professional valuations — completely free.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button onClick={scrollToValuation} className="btn-gradient" style={{ padding: "16px 32px" }}>
              Start Free Valuation <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/about"
              className="inline-flex items-center gap-2"
              style={{
                padding: "14px 30px",
                borderRadius: 50,
                border: "1px solid rgba(255,255,255,0.18)",
                color: "#ffffff",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
              }}
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[380px] mx-auto lg:mr-0 lg:ml-auto">
          <div
            className="overflow-hidden w-full"
            style={{
              borderRadius: 12,
              aspectRatio: "3/4",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 30px 60px -25px rgba(0,0,0,0.7)",
              background: "linear-gradient(160deg, rgba(255,87,34,0.12), rgba(0,0,0,0))",
            }}
          >
            <img
              src={expertPortrait}
              alt="Keshav Sharma, valuation expert at CarPricePro"
              className="w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="mt-4 sm:mt-5">
            <span
              className="inline-block text-[9px] sm:text-[10px] mb-2"
              style={{
                padding: "4px 12px",
                borderRadius: 50,
                background: "rgba(255,87,34,0.15)",
                color: "#FF8A65",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Valuation Expert
            </span>
            <div className="text-[15px] sm:text-base" style={{ fontFamily: "'DM Sans', sans-serif", color: "#ffffff", fontWeight: 500 }}>
              Keshav Sharma
            </div>
            <div className="text-xs sm:text-[13px]" style={{ fontFamily: "'DM Sans', sans-serif", color: "#888" }}>
              Founder & Lead Analyst
            </div>
            <a
              href="https://www.linkedin.com/in/keshav-sharma-6aa33325b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Keshav Sharma on LinkedIn"
              className="inline-flex items-center justify-center mt-3 transition-colors"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#aaa",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#FF5722";
                e.currentTarget.style.borderColor = "#FF5722";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                e.currentTarget.style.color = "#aaa";
              }}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ───────── PAGE ───────── */
const Index = () => {
  useScrollToTop();
  useCanonical("/");
  return (
    <div className="min-h-screen" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <Hero />
      <BrandsMarquee />
      <FormSection />
      <HowItWorks />
      <StatsBar />
      <PopularCars />
      <WhySection />
      <Testimonials />
      <FAQSection />
      <BlogSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
