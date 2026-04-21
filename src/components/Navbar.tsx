import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/brands", label: "All Brands" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const scrollToValuation = () => {
    const el = document.getElementById("valuation-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(8,8,8,0.85)" : "rgba(8,8,8,0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "0.5px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="car-container">
        <div className="flex items-center justify-between" style={{ height: 68 }}>
          <Link to="/" className="flex items-center gap-2.5 font-heading">
            <span className="w-8 h-8 rounded-lg gradient-orange flex items-center justify-center shadow-[0_4px_14px_-2px_rgba(255,87,34,0.5)]">
              <span className="text-white font-extrabold text-sm">C</span>
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-foreground">Car</span>
              <span className="gradient-orange-text">PricePro</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === l.to
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              onClick={scrollToValuation}
              className="btn-gradient rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Get Valuation
            </button>
          </div>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "rgba(8,8,8,0.95)", borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5"
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={scrollToValuation}
            className="w-full mt-3 btn-gradient rounded-full px-5 py-3 text-sm font-semibold"
          >
            Get Valuation
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
