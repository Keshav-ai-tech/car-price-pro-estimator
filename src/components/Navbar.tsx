import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/brands", label: "All Brands" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const ThemeToggle: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={`theme-toggle inline-flex items-center gap-2 rounded-full text-xs font-semibold ${className}`}
      style={{
        padding: "8px 14px",
        background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
        border: isDark ? "0.5px solid rgba(255,255,255,0.12)" : "0.5px solid rgba(0,0,0,0.12)",
        color: "hsl(var(--foreground))",
        transition: "background 0.3s ease, border-color 0.3s ease, color 0.3s ease",
      }}
    >
      {isDark ? (
        <>
          <Sun className="w-4 h-4" fill="currentColor" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4" fill="currentColor" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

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

  const navBg = isDark
    ? scrolled ? "rgba(8,8,8,0.92)" : "rgba(8,8,8,0.7)"
    : scrolled ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.85)";
  const navBorder = isDark ? "0.5px solid rgba(255,255,255,0.08)" : "0.5px solid rgba(0,0,0,0.08)";
  const navShadow = !isDark && scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none";

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50"
      style={{
        background: navBg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: navBorder,
        boxShadow: navShadow,
        transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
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

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={scrollToValuation}
              className="btn-gradient rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Get Valuation
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-foreground"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          background: isDark ? "rgba(8,8,8,0.95)" : "rgba(255,255,255,0.97)",
          borderTop: navBorder,
        }}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5"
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

