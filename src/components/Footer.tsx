import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={{ background: "#ffffff", borderTop: "1px solid #e8e4de" }} className="pt-16 pb-8">
      <div className="car-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-end gap-0">
              <span className="serif-display" style={{ fontSize: 28, color: "#0a0a0a", letterSpacing: "-0.04em", lineHeight: 1 }}>
                CarPrice
              </span>
              <span className="serif-display" style={{ fontSize: 28, color: "#FF5722", letterSpacing: "-0.04em", lineHeight: 1 }}>
                Pro
              </span>
              <sup style={{ fontSize: 10, color: "#999", marginLeft: 2, marginBottom: 8 }}>®</sup>
            </Link>
            <p style={{ color: "#666", fontSize: 14, maxWidth: 360, lineHeight: 1.6 }}>
              India's most trusted car valuation platform. Built for honest pricing.
            </p>
            <p style={{ color: "#999", fontSize: 13, marginTop: 8 }}>
              South City, Ludhiana, Punjab, India
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="eyebrow" style={{ marginBottom: 18 }}>Navigate</p>
            <ul className="space-y-3">
              {[
                { to: "/", l: "Home" },
                { to: "/brands", l: "All Brands" },
                { to: "/about", l: "About Us" },
                { to: "/contact", l: "Contact" },
              ].map((i) => (
                <li key={i.to}>
                  <Link
                    to={i.to}
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#666" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
                  >
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Brands */}
          <div>
            <p className="eyebrow" style={{ marginBottom: 18 }}>Top Brands</p>
            <ul className="space-y-3">
              {["Maruti Suzuki", "Hyundai", "Tata Motors", "Honda", "Toyota"].map((b) => (
                <li key={b}>
                  <Link
                    to="/brands"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#666" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
                  >
                    {b}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/brands" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500 }}>
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <p className="eyebrow" style={{ marginBottom: 18 }}>Get In Touch</p>
            <ul className="space-y-3" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#666" }}>
              <li>South City, Ludhiana, Punjab</li>
              <li>
                <a href="tel:+919888246148" className="hover:text-orange-brand transition-colors" style={{ color: "#666" }}>
                  +91 98882 46148
                </a>
              </li>
              <li className="break-all">
                <a href="mailto:info.carpricepro555@gmail.com" style={{ color: "#666" }}>
                  info.carpricepro555@gmail.com
                </a>
              </li>
              <li>Mon–Sat, 9 AM – 7 PM</li>
            </ul>
          </div>
        </div>

        <div
          style={{ borderTop: "1px solid #e8e4de", paddingTop: 24 }}
          className="flex flex-col md:flex-row justify-between items-center gap-3"
        >
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999" }}>
            © {new Date().getFullYear()} CarPricePro. All rights reserved.
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#999" }}>
            Created by Keshav Sharma · Made in India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
