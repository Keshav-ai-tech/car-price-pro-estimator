import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { carMakes } from "@/utils/carData";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { Card, CardContent } from "@/components/ui/card";

// Import car brand logos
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

const AllBrands = () => {
  useScrollToTop();

  // Brand logos mapping with actual logo images
  const getBrandLogo = (makeId: string): string => {
    const logoMap: { [key: string]: string } = {
      maruti: marutiLogo,
      hyundai: hyundaiLogo,
      tata: tataLogo,
      mahindra: mahindraLogo,
      kia: kiaLogo,
      honda: hondaLogo,
      toyota: toyotaLogo,
      mercedes: mercedesLogo,
      bmw: bmwLogo,
      audi: audiLogo,
      volkswagen: volkswagenLogo,
      skoda: skodaLogo,
      renault: renaultLogo,
      nissan: nissanLogo,
      mg: mgLogo,
      jeep: jeepLogo,
      ford: fordLogo,
      citroen: citroenLogo,
      byd: bydLogo,
      volvo: volvoLogo,
    };
    return logoMap[makeId] || marutiLogo; // fallback to Maruti logo
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="car-container pt-28 pb-20">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">Brand directory</span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold mt-3 mb-4">
            All Car <span className="gradient-orange-text">Brands</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light">
            Explore our comprehensive collection of car brands and get accurate valuations for vehicles from every major manufacturer.
          </p>
        </div>

        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li>›</li>
            <li className="text-foreground font-medium">All Brands</li>
          </ol>
        </nav>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {carMakes.map((make, index) => (
            <Link to="/" key={make.id} className="block group" aria-label={`Value your ${make.name}`}>
              <Card
                className="h-full surface-2 border border-border/10 hover:border-primary/40 hover:shadow-[0_10px_30px_-12px_rgba(255,87,34,0.35)] transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <CardContent className="p-5 flex flex-col items-center justify-center min-h-[160px] gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white grid place-items-center p-2.5 ring-1 ring-black/5 shadow-sm group-hover:scale-110 group-hover:rotate-[-2deg] transition-transform duration-300">
                    <img
                      src={getBrandLogo(make.id)}
                      alt={`${make.name} logo`}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors text-center">
                    {make.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    Get valuation →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="surface-2 border border-border/10 rounded-2xl p-8 max-w-2xl mx-auto shadow-sm">
            <h2 className="font-heading text-2xl font-bold mb-3">Ready to value your car?</h2>
            <p className="text-muted-foreground mb-6 font-light">
              Get an instant valuation built on real-time market trends, condition, and location data.
            </p>
            <Link to="/" className="btn-gradient rounded-full px-6 py-3 font-semibold inline-flex items-center gap-2">
              Get Car Valuation →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllBrands;