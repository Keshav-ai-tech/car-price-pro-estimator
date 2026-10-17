import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from "lucide-react";
import SponsorBadge from "@/components/SponsorBadge";

const Footer = () => {
  const year = new Date().getFullYear();

  const linkStyle: React.CSSProperties = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    color: "#666",
    transition: "color 0.2s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  };

  const handleHover = (e: React.MouseEvent<HTMLElement>, on: boolean) => {
    (e.currentTarget as HTMLElement).style.color = on ? "#FF5722" : "#666";
  };

  return (
    <footer style={{ background: "#0f0f0d", color: "#fff" }} className="relative overflow-hidden">
      {/* Top accent line */}
      <div
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(255,87,34,0.5), transparent)",
        }}
      />

      {/* Big editorial CTA */}
      <section style={{ padding: "80px 0 60px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="car-container grid lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <h2
            className="serif-display"
            style={{
              fontSize: "clamp(40px, 5.5vw, 72px)",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              color: "#fff",
            }}
          >
            Know your car's<br />
            <span
              style={{
                background: "linear-gradient(135deg, #FF5722, #FFA726)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontStyle: "italic",
              }}
            >
              true value.
            </span>
          </h2>
          <div className="flex flex-col items-start lg:items-end gap-5">
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: "#aaa",
                fontWeight: 300,
                lineHeight: 1.7,
                maxWidth: 360,
              }}
            >
              Free, instant, and built specifically for the Indian market.
            </p>
            <Link
              to="/"
              onClick={() => {
                setTimeout(() => {
                  const el = document.getElementById("valuation-form");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="btn-gradient"
              style={{ padding: "14px 30px", fontSize: 14 }}
            >
              Get Free Valuation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main grid */}
      <section style={{ padding: "70px 0 50px" }}>
        <div className="car-container grid grid-cols-2 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 space-y-5">
            <Link to="/" className="flex items-end gap-0">
              <span
                className="serif-display"
                style={{ fontSize: 32, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1 }}
              >
                CarPrice
              </span>
              <span
                className="serif-display"
                style={{ fontSize: 32, color: "#FF5722", letterSpacing: "-0.04em", lineHeight: 1 }}
              >
                Pro
              </span>
              <sup style={{ fontSize: 11, color: "#888", marginLeft: 3, marginBottom: 8 }}>®</sup>
            </Link>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                color: "#888",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              India's most trusted car valuation platform. Built for honest pricing, backed by real market data.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/keshav_motor/", label: "Instagram" },
                { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { Icon: Twitter, href: "https://x.com", label: "Twitter" },
                { Icon: Linkedin, href: "https://in.linkedin.com/", label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid place-items-center transition-all"
                  style={{
                    width: 38,
                    height: 38,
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
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <p
              className="eyebrow"
              style={{ marginBottom: 22, color: "#fff", opacity: 0.6 }}
            >
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { to: "/", l: "Home" },
                { to: "/brands", l: "All Brands" },
                { to: "/articles", l: "Articles" },
                { to: "/about", l: "About Us" },
                { to: "/contact", l: "Contact" },
              ].map((i) => (
                <li key={i.to}>
                  <Link
                    to={i.to}
                    style={linkStyle}
                    onMouseEnter={(e) => handleHover(e, true)}
                    onMouseLeave={(e) => handleHover(e, false)}
                  >
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Brands */}
          <div className="md:col-span-2">
            <p className="eyebrow" style={{ marginBottom: 22, color: "#fff", opacity: 0.6 }}>
              Top Brands
            </p>
            <ul className="space-y-3">
              {["Maruti Suzuki", "Hyundai", "Tata Motors", "Honda", "Toyota"].map((b) => (
                <li key={b}>
                  <Link
                    to="/brands"
                    style={linkStyle}
                    onMouseEnter={(e) => handleHover(e, true)}
                    onMouseLeave={(e) => handleHover(e, false)}
                  >
                    {b}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/brands"
                  style={{ ...linkStyle, color: "#FF5722", fontWeight: 500 }}
                >
                  View All <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-4">
            <p className="eyebrow" style={{ marginBottom: 22, color: "#fff", opacity: 0.6 }}>
              Get In Touch
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#aaa", lineHeight: 1.6 }}>
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#FF5722" }} />
                <span>South City, Ludhiana, Punjab, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#FF5722" }} />
                <div className="flex flex-col">
                  <a
                    href="tel:+919888246148"
                    style={{ ...linkStyle, color: "#aaa" }}
                    onMouseEnter={(e) => handleHover(e, true)}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#aaa")}
                  >
                    +91 98882 46148
                  </a>
                  <a
                    href="tel:+919888124226"
                    style={{ ...linkStyle, color: "#aaa" }}
                    onMouseEnter={(e) => handleHover(e, true)}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#aaa")}
                  >
                    +91 98881 24226
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "#FF5722" }} />
                <a
                  href="mailto:info.carpricepro555@gmail.com"
                  style={{ ...linkStyle, color: "#aaa" }}
                  className="break-all"
                  onMouseEnter={(e) => handleHover(e, true)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#aaa")}
                >
                  info.carpricepro555@gmail.com
                </a>
              </li>
              <li
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: "#666",
                  paddingTop: 4,
                }}
              >
                Mon – Sat · 9 AM to 7 PM IST
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sponsor badge — centred, shown where the header has no room for it */}
      <section className="lg:hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="car-container py-7 flex justify-center">
          <SponsorBadge />
        </div>
      </section>

      {/* Bottom strip */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div
          className="car-container py-6 flex flex-col md:flex-row justify-between items-center gap-3"
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#666" }}>
            © {year} CarPricePro. All rights reserved.
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#666" }}>
            Created by{" "}
            <span style={{ color: "#fff", fontWeight: 500 }}>Keshav Sharma</span> · Made in India 🇮🇳
          </p>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
