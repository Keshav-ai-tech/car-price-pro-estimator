import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

const social = [
  { href: "#", label: "Facebook", Icon: Facebook },
  { href: "https://wa.me/919888246148", label: "WhatsApp", Icon: MessageCircle },
  { href: "https://www.instagram.com/indiamotors555?igsh=dGRob3Zvc2U4ZGJh", label: "Instagram", Icon: Instagram },
  { href: "#", label: "Twitter", Icon: Twitter },
];

const Footer = () => {
  return (
    <footer className="surface-1 text-foreground pt-16 pb-8 border-t border-white/[0.07]">
      <div className="car-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Company info — wider */}
          <div className="col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-2.5 font-heading">
              <span className="w-9 h-9 rounded-lg gradient-orange flex items-center justify-center shadow-[0_4px_14px_-2px_rgba(255,87,34,0.5)]">
                <span className="text-white font-extrabold">C</span>
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                <span className="text-foreground">Car</span>
                <span className="gradient-orange-text">PricePro</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md font-light">
              India's most trusted car valuation platform. Get professional, accurate
              estimates backed by real market data and AI-powered analysis.
            </p>
            <div className="flex gap-3">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 grid place-items-center rounded-lg surface-2 border border-white/[0.07] text-muted-foreground hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-widest text-foreground mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/", l: "Home" },
                { to: "/brands", l: "All Brands" },
                { to: "/about", l: "About Us" },
                { to: "/contact", l: "Contact" },
              ].map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="text-muted-foreground hover:text-foreground transition-colors">
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Brands */}
          <div>
            <h4 className="font-heading text-sm uppercase tracking-widest text-foreground mb-5">Popular Brands</h4>
            <ul className="space-y-3 text-sm">
              {["Maruti Suzuki", "Hyundai", "Tata Motors", "Honda", "Toyota"].map((b) => (
                <li key={b}>
                  <Link to="/brands" className="text-muted-foreground hover:text-foreground transition-colors">
                    {b}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/brands" className="gradient-orange-text font-semibold inline-flex items-center gap-1">
                  View All Brands →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-heading text-sm uppercase tracking-widest text-foreground mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>South City, Ludhiana, Punjab</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:+919888246148" className="hover:text-foreground transition-colors">+91 98882 46148</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:info.carpricepro555@gmail.com" className="hover:text-foreground transition-colors break-all">info.carpricepro555@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.07] flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CarPricePro. All rights reserved.</p>
          <p>
            Created by <span className="gradient-orange-text font-semibold">Keshav Sharma</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
