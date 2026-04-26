import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import aboutHero from "@/assets/redesign/about-hero.jpg";
import expertPortrait from "@/assets/redesign/expert-portrait.jpg";
import avatar1 from "@/assets/redesign/avatar-1.jpg";
import avatar2 from "@/assets/redesign/avatar-2.jpg";
import { ArrowRight } from "lucide-react";

const AboutUs = () => {
  useScrollToTop();
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <main className="flex-grow" style={{ paddingTop: 110 }}>
        {/* Hero */}
        <section className="car-container text-center" style={{ paddingBottom: 80, borderBottom: "1px solid #e8e4de" }}>
          <h1 className="serif-display" style={{ fontSize: "clamp(48px, 7vw, 80px)", letterSpacing: "-2px", lineHeight: 1.05, color: "#0a0a0a" }}>
            About <span className="gradient-orange-text">CarPricePro</span>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: "#666", fontWeight: 300, lineHeight: 1.7, maxWidth: 560, margin: "24px auto 0" }}>
            For over a decade, CarPricePro has helped Indian car owners buy, sell, and trade with confidence — backed by data, not guesswork.
          </p>
        </section>

        {/* Hero image */}
        <section style={{ padding: "60px 0" }}>
          <div className="car-container">
            <div className="overflow-hidden" style={{ borderRadius: 12, aspectRatio: "21/9" }}>
              <img src={aboutHero} alt="CarPricePro showroom" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section style={{ padding: "60px 0" }}>
          <div className="car-container grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="label-pill mb-4">Our Story</span>
              <h2 className="serif-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0a0a0a", lineHeight: 1.15, marginTop: 18 }}>
                Built for honest pricing
              </h2>
            </div>
            <div className="space-y-5">
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, lineHeight: 1.85 }}>
                Founded in 2020, CarPricePro emerged from a simple idea: car valuation should be transparent, accurate, and accessible to everyone. What began as a small project by a team of automotive enthusiasts and data scientists has grown into India's most trusted vehicle valuation platform.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, lineHeight: 1.85 }}>
                Our mission is to empower car buyers and sellers with precise, data-driven valuations that reflect the true market value of their vehicles, eliminating the guesswork from the process.
              </p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section style={{ background: "#f8f6f2", padding: "100px 0" }}>
          <div className="car-container">
            <div className="text-center mb-14">
              <h2 className="serif-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", color: "#0a0a0a", lineHeight: 1.1 }}>
                The Team
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { img: expertPortrait, name: "Keshav Sharma", role: "Founder & Lead Analyst" },
                { img: avatar1, name: "Arjun Patel", role: "Head of Data Science" },
                { img: avatar2, name: "Priya Mehta", role: "Customer Experience" },
              ].map((m) => (
                <div key={m.name} className="text-center">
                  <div className="overflow-hidden mx-auto" style={{ borderRadius: 8, aspectRatio: "3/4", maxWidth: 320 }}>
                    <img src={m.img} alt={m.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="serif-display" style={{ fontSize: 20, color: "#0a0a0a", marginTop: 18 }}>{m.name}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999", marginTop: 4 }}>{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section style={{ padding: "110px 0", background: "#ffffff" }}>
          <div className="car-container text-center max-w-3xl mx-auto">
            <span className="accent-line" />
            <p className="serif-display" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontStyle: "italic", color: "#0a0a0a", lineHeight: 1.45, marginTop: 28 }}>
              "Accurate pricing isn't just a number — it's the confidence to buy and sell right."
            </p>
            <Link to="/" className="btn-gradient mt-12" style={{ padding: "14px 32px" }}>
              Get Your Valuation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
