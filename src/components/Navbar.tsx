import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import SponsorBadge from "@/components/SponsorBadge";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/brands", label: "All Brands" },
  { to: "/articles", label: "Articles" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

const Logo = ({ small = false }: { small?: boolean }) => (
  <Link to="/" className="flex items-end gap-0 group" aria-label="CarPricePro home">
    <span
      className="serif-display leading-none"
      style={{
        fontSize: small ? 22 : 26,
        color: "#0a0a0a",
        letterSpacing: "-0.04em",
      }}
    >
      CarPrice
    </span>
    <span
      className="serif-display leading-none"
      style={{
        fontSize: small ? 22 : 26,
        color: "#FF5722",
        letterSpacing: "-0.04em",
      }}
    >
      Pro
    </span>
    <sup style={{ fontSize: 9, color: "#999", marginLeft: 2, marginBottom: 6 }}>®</sup>
  </Link>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const scrollToValuation = () => {
    if (location.pathname !== "/") {
      window.location.href = "/#valuation-form";
      return;
    }
    const el = document.getElementById("valuation-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 inset-x-0 z-50"
        style={{
          height: 70,
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid #e8e4de",
          boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.06)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div className="car-container h-full flex items-center justify-between">
          <Logo />

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((l) => {
              const active = location.pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className="transition-colors"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15,
                    fontWeight: 400,
                    color: active ? "#0a0a0a" : "#666",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#0a0a0a")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = active ? "#0a0a0a" : "#666")}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <SponsorBadge className="hidden lg:inline-flex" />
            <button
              onClick={scrollToValuation}
              className="btn-gradient"
              style={{ padding: "10px 24px", fontSize: 14 }}
            >
              Get Valuation <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ color: "#0a0a0a" }}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-in overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(255,255,255,0.98)", paddingTop: 70 }}
      >
        <div className="flex flex-col items-center justify-center gap-7 mt-16">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="serif-display"
              style={{ fontSize: 32, color: "#0a0a0a" }}
            >
              {l.label}
            </Link>
          ))}
          <button onClick={scrollToValuation} className="btn-gradient mt-4">
            Get Valuation <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
