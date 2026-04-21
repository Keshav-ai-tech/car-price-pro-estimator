import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarValuationForm from "@/components/CarValuationForm";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useReveal, useCountUp } from "@/hooks/useReveal";
import { CheckCircle2, BarChart3, Zap, Search, Shield, TrendingUp, Star, ChevronDown, ArrowRight } from "lucide-react";
import heroSwift from "@/assets/hero-swift.jpg";

const scrollToValuation = () => {
  const el = document.getElementById("valuation-form");
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

/* ───────── Hero ───────── */
const Hero = () => {
  const left = useReveal<HTMLDivElement>();
  const right = useReveal<HTMLDivElement>();

  return (
    <section className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Dot grid backdrop */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      {/* Orange radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 70% 50%, rgba(255,87,34,0.12), transparent 60%)",
        }}
      />

      <div className="car-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left */}
          <div ref={left.ref} className={left.className}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border border-primary/30 bg-primary/5 text-foreground/90">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-orange" />
              India's #1 Car Valuation Platform
            </span>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold mt-6 leading-[1.02] tracking-[-0.04em]">
              Know Your Car's
              <br />
              <span className="gradient-orange-text">True Value</span>
              <br />
              in Seconds
            </h1>

            <p className="text-lg text-muted-foreground mt-6 max-w-xl font-light leading-relaxed">
              Instant, AI-powered valuations backed by real market data from across India.
              Get a professional report in under 60 seconds — completely free.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={scrollToValuation}
                className="btn-gradient rounded-full px-7 py-3.5 font-semibold inline-flex items-center gap-2"
              >
                Get Free Valuation <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#how-it-works"
                className="btn-ghost-line rounded-full px-7 py-3.5 font-semibold inline-flex items-center"
              >
                How It Works
              </a>
            </div>

            {/* Stat pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-10">
              {[
                { Icon: CheckCircle2, value: "50,000+", label: "Cars Valued" },
                { Icon: BarChart3, value: "95% Accuracy", label: "Real-time data" },
                { Icon: Zap, value: "Instant PDF", label: "Pro reports" },
              ].map(({ Icon, value, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 surface-2 border border-white/[0.07] rounded-2xl px-4 py-3"
                >
                  <span className="w-9 h-9 grid place-items-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground leading-tight">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: floating glass card */}
          <div ref={right.ref} className={`${right.className} relative`} style={{ transitionDelay: "120ms" }}>
            <div className="relative max-w-md mx-auto lg:ml-auto">
              {/* Top-right floating badge */}
              <div className="absolute -top-4 -right-2 z-20 surface-2 border border-white/[0.12] rounded-full px-3 py-1.5 text-xs font-semibold text-[#4ade80] shadow-xl animate-float">
                ↑ +4.2% this month
              </div>

              {/* Bottom-left floating badge */}
              <div
                className="absolute -bottom-4 -left-2 z-20 surface-2 border border-white/[0.12] rounded-full px-3 py-1.5 text-xs font-medium text-foreground shadow-xl flex items-center gap-1.5 animate-float"
                style={{ animationDelay: "1.2s" }}
              >
                <span className="text-primary">★★★★★</span>
                <span className="text-muted-foreground">4.8 · 12k+ reviews</span>
              </div>

              <div className="glass-card rounded-3xl p-6 shadow-2xl">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-black/40 mb-4 ring-1 ring-white/[0.06]">
                  <img
                    src={heroSwift}
                    alt="Maruti Swift VXi car valuation preview"
                    className="w-full h-full object-cover animate-ken-burns"
                    width={1024}
                    height={768}
                    loading="eager"
                  />
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Latest Valuation</div>
                    <div className="font-heading text-xl font-extrabold mt-1">Maruti Swift VXi</div>
                    <div className="text-xs text-muted-foreground mt-1">2021 · Petrol · 28,500 km · Manual</div>
                  </div>
                  <span className="gradient-orange text-white font-extrabold text-sm rounded-full px-4 py-2 shadow-[0_8px_24px_-8px_rgba(255,87,34,0.6)]">
                    ₹6.2L
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────── Form section ───────── */
const FormSection = () => {
  const r = useReveal<HTMLDivElement>();
  return (
    <section id="valuation-form" className="surface-1 py-16 sm:py-24 border-y border-white/[0.07]">
      <div className="car-container">
        <div ref={r.ref} className={`${r.className} text-center max-w-2xl mx-auto mb-10`}>
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">
            Free valuation tool
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3">Get Your Car Valuation</h2>
          <p className="text-muted-foreground mt-3 font-light">
            Answer a few questions and receive an accurate market estimate instantly.
          </p>
        </div>
        <div className="max-w-5xl mx-auto">
          <CarValuationForm />
        </div>
      </div>
    </section>
  );
};

/* ───────── How It Works ───────── */
const HowItWorks = () => {
  const head = useReveal<HTMLDivElement>();
  const cards = [
    { n: "01", Icon: Search, title: "Vehicle Details Analysis", body: "Tell us about your car — make, model, year, variant — and our system instantly establishes a precise baseline." },
    { n: "02", Icon: Shield, title: "Condition & History Assessment", body: "Accident history, ownership records, and current condition feed into accurate value adjustments." },
    { n: "03", Icon: TrendingUp, title: "Market Trend Analysis", body: "Real-time intelligence from dealers and auctions ensures pricing reflects today's demand." },
  ];
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="car-container">
        <div ref={head.ref} className={`${head.className} text-center max-w-2xl mx-auto mb-14`}>
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">
            The process
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3">How It Works</h2>
          <p className="text-muted-foreground mt-3 font-light">
            Three precise steps. One accurate valuation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map(({ n, Icon, title, body }, i) => {
            const r = useReveal<HTMLDivElement>();
            return (
              <div
                key={n}
                ref={r.ref}
                className={`${r.className} group relative overflow-hidden surface-2 border border-white/[0.07] rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Shimmer top edge on hover */}
                <span className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Ghost number */}
                <span className="absolute top-4 right-5 font-heading text-7xl font-extrabold text-white/[0.04] select-none">
                  {n}
                </span>
                <span className="inline-grid place-items-center w-[52px] h-[52px] rounded-2xl bg-primary/10 text-primary mb-5">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="font-heading text-xl font-extrabold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-light">{body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ───────── Stats Bar ───────── */
const StatItem = ({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) => {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="text-center">
      <div className="font-heading text-4xl sm:text-5xl font-extrabold gradient-orange-text">
        <span ref={ref}>{v.toLocaleString("en-IN")}</span>
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-2 font-light">{label}</div>
    </div>
  );
};

const StatsBar = () => (
  <section className="surface-1 border-y border-white/[0.07] py-14">
    <div className="car-container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatItem value={50} suffix="K+" label="Cars Valued" />
        <StatItem value={95} suffix="%" label="Accuracy Rate" />
        <div className="text-center">
          <div className="font-heading text-4xl sm:text-5xl font-extrabold gradient-orange-text">24/7</div>
          <div className="text-sm text-muted-foreground mt-2 font-light">Service</div>
        </div>
        <StatItem value={500} suffix="+" label="Dealer Partners" />
      </div>
    </div>
  </section>
);

/* ───────── Brands Bar ───────── */
const BrandsBar = () => {
  const r = useReveal<HTMLDivElement>();
  const brands = ["Maruti Suzuki", "Hyundai", "Tata Motors", "Honda", "Toyota", "Kia", "MG Motors", "Mahindra", "Skoda"];
  return (
    <section className="py-16">
      <div ref={r.ref} className={`${r.className} car-container text-center`}>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
          Trusted for valuations across all popular brands
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {brands.map((b) => (
            <span
              key={b}
              className="px-4 py-2 rounded-full text-sm font-medium surface-2 border border-white/[0.07] text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
            >
              {b}
            </span>
          ))}
          <span className="px-4 py-2 rounded-full text-sm font-medium surface-2 border border-white/[0.07] text-muted-foreground">
            + More
          </span>
        </div>
      </div>
    </section>
  );
};

/* ───────── FAQ ───────── */
const faqs = [
  { q: "How accurate are your car valuations?", a: "Our valuations achieve 95% accuracy through advanced algorithms that analyze thousands of data points including recent sales, market trends, regional pricing, and vehicle condition — typically within 3–7% of actual market value." },
  { q: "What information do I need to provide?", a: "Just the basics — make, model, year, variant, fuel type, transmission, kilometers driven, and current condition. The smart form guides you through each step." },
  { q: "Is the valuation service free?", a: "Yes, completely free. Get instant estimates and download a detailed PDF report with market comparisons at no cost." },
  { q: "How often are valuations updated?", a: "Our models update in real-time with fresh data from dealers, auctions, and classified platforms — so pricing always reflects today's market." },
];

const FAQItem = ({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      className={`surface-2 rounded-2xl border transition-colors ${
        open ? "border-primary/40" : "border-white/[0.07]"
      }`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-heading text-base sm:text-lg font-bold">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300"
        style={{ maxHeight: open ? 240 : 0 }}
      >
        <div className="px-6 pb-5 text-sm text-muted-foreground font-light leading-relaxed">{a}</div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const left = useReveal<HTMLDivElement>();
  return (
    <section className="py-20 sm:py-28">
      <div className="car-container grid lg:grid-cols-2 gap-12">
        <div ref={left.ref} className={`${left.className} lg:sticky lg:top-28 self-start`}>
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">FAQ</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mt-4 font-light">
            Everything you need to know about getting a precise, professional car valuation in seconds.
          </p>
          <button
            onClick={scrollToValuation}
            className="btn-gradient rounded-full px-6 py-3 font-semibold mt-6 inline-flex items-center gap-2"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────── CTA ───────── */
const CTASection = () => {
  const r = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden surface-1 border-t border-white/[0.07]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(255,87,34,0.18), transparent 70%)",
        }}
      />
      <div ref={r.ref} className={`${r.className} car-container relative text-center max-w-3xl mx-auto`}>
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05]">
          Ready to Know Your Car's
          <br />
          <span className="gradient-orange-text">True Worth?</span>
        </h2>
        <p className="text-muted-foreground mt-5 font-light max-w-xl mx-auto">
          Join 50,000+ car owners who trust CarPricePro for accurate, instant valuations.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button onClick={scrollToValuation} className="btn-gradient rounded-full px-7 py-3.5 font-semibold inline-flex items-center gap-2">
            Start Free Valuation <ArrowRight className="w-4 h-4" />
          </button>
          <a href="#how-it-works" className="btn-ghost-line rounded-full px-7 py-3.5 font-semibold">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

/* ───────── Page ───────── */
const Index = () => {
  useScrollToTop();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <FormSection />
      <HowItWorks />
      <StatsBar />
      <BrandsBar />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
