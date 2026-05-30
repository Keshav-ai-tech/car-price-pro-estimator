import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { carMakes } from "@/utils/carData";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import { ArrowRight } from "lucide-react";

import marutiLogo from "@/assets/logos/maruti-logo.png";
import hyundaiLogo from "@/assets/logos/hyundai-logo.png";
import tataLogo from "@/assets/logos/tata-logo.png";
import mahindraLogo from "@/assets/logos/mahindra-logo.png";
import kiaLogo from "@/assets/logos/kia-logo.png";
import hondaLogo from "@/assets/logos/honda-logo.png";
import toyotaLogo from "@/assets/logos/toyota-logo.png";
import mercedesLogo from "@/assets/logos/mercedes-logo.png";
import bmwLogo from "@/assets/logos/bmw-logo.png";
import audiLogo from "@/assets/logos/audi-logo.png";
import volkswagenLogo from "@/assets/logos/volkswagen-logo.png";
import skodaLogo from "@/assets/logos/skoda-logo.png";
import renaultLogo from "@/assets/logos/renault-logo.png";
import nissanLogo from "@/assets/logos/nissan-logo.png";
import mgLogo from "@/assets/logos/mg-logo.png";
import jeepLogo from "@/assets/logos/jeep-logo.png";
import fordLogo from "@/assets/logos/ford-logo.png";
import citroenLogo from "@/assets/logos/citroen-logo.png";
import bydLogo from "@/assets/logos/byd-logo.png";
import volvoLogo from "@/assets/logos/volvo-logo.png";
import lexusLogo from "@/assets/logos/lexus-logo.png";
import jaguarLogo from "@/assets/logos/jaguar-logo.png";
import landroverLogo from "@/assets/logos/landrover-logo.png";
import porscheLogo from "@/assets/logos/porsche-logo.png";
import miniLogo from "@/assets/logos/mini-logo.png";
import maseratiLogo from "@/assets/logos/maserati-logo.png";
import isuzuLogo from "@/assets/logos/isuzu-logo.png";
import forceLogo from "@/assets/logos/force-logo.png";

const logoMap: Record<string, string> = {
  maruti: marutiLogo, hyundai: hyundaiLogo, tata: tataLogo, mahindra: mahindraLogo,
  kia: kiaLogo, honda: hondaLogo, toyota: toyotaLogo, mercedes: mercedesLogo,
  bmw: bmwLogo, audi: audiLogo, volkswagen: volkswagenLogo, skoda: skodaLogo,
  renault: renaultLogo, nissan: nissanLogo, mg: mgLogo, jeep: jeepLogo,
  ford: fordLogo, citroen: citroenLogo, byd: bydLogo, volvo: volvoLogo,
  lexus: lexusLogo, jaguar: jaguarLogo, landrover: landroverLogo, porsche: porscheLogo,
  mini: miniLogo, maserati: maseratiLogo, isuzu: isuzuLogo, force: forceLogo,
};

const AllBrands = () => {
  useScrollToTop();
  useCanonical("/brands");
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />

      <main className="flex-grow car-container" style={{ paddingTop: 130, paddingBottom: 100 }}>
        {/* Hero */}
        <div style={{ marginBottom: 48 }}>
          <span className="label-pill mb-4">Brand Directory</span>
          <h1 className="serif-display mt-5" style={{ fontSize: "clamp(44px, 6vw, 72px)", letterSpacing: "-2px", lineHeight: 1.05, color: "#0a0a0a" }}>
            Cars We Value
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#666", fontWeight: 300, marginTop: 18, maxWidth: 560 }}>
            Instant valuations for all major Indian and international car brands.
          </p>
        </div>

        {/* Filter pills row (visual only) */}
        <div className="flex flex-wrap gap-3 mb-12" style={{ borderBottom: "1px solid #e8e4de", paddingBottom: 24 }}>
          {["All Brands", "Hatchback", "Sedan", "SUV", "Petrol", "Diesel"].map((p, i) => (
            <span
              key={p}
              style={{
                padding: "8px 22px",
                borderRadius: 50,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                background: i === 0 ? "rgba(255,87,34,0.04)" : "#ffffff",
                border: i === 0 ? "1px solid #FF5722" : "1px solid #e8e4de",
                color: i === 0 ? "#FF5722" : "#444",
                cursor: "default",
              }}
            >
              {p}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-7">
          {carMakes.map((make) => (
            <Link to="/" key={make.id} className="group block text-center" aria-label={`Value your ${make.name}`}>
              <div
                className="overflow-hidden mx-auto flex items-center justify-center"
                style={{
                  borderRadius: 8,
                  aspectRatio: "3/4",
                  background: "#f8f6f2",
                  transition: "background 0.3s ease",
                }}
              >
                <img
                  src={logoMap[make.id] || marutiLogo}
                  alt={`${make.name} logo`}
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                  style={{ maxWidth: "55%", maxHeight: "55%" }}
                  loading="lazy"
                />
              </div>
              <h3
                className="serif-display mt-5 transition-colors"
                style={{ fontSize: 18, color: "#0a0a0a" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FF5722")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#0a0a0a")}
              >
                {make.name}
              </h3>
              <div className="flex justify-center gap-2 mt-2">
                <span style={{ padding: "3px 10px", borderRadius: 50, border: "1px solid #e8e4de", fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#666" }}>
                  Brand
                </span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#FF5722", fontWeight: 500, marginTop: 6 }}>
                Value Now →
              </p>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center" style={{ marginTop: 100, paddingTop: 60, borderTop: "1px solid #e8e4de" }}>
          <h2 className="serif-display" style={{ fontSize: "clamp(28px, 4vw, 40px)", color: "#0a0a0a", lineHeight: 1.15 }}>
            Ready to value your car?
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#666", fontWeight: 300, marginTop: 14, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
            Get an instant valuation built on real-time market trends, condition, and location data.
          </p>
          <Link to="/" className="btn-gradient mt-8" style={{ padding: "14px 32px" }}>
            Get Car Valuation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllBrands;
