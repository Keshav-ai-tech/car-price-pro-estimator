import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { carMakes } from "@/utils/carData";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { Card, CardContent } from "@/components/ui/card";

const AllBrands = () => {
  useScrollToTop();

  // Brand logos mapping - using placeholder for now, can be updated with actual logos
  const getBrandLogo = (makeId: string) => {
    const logoMap: { [key: string]: string } = {
      maruti: "🚗",
      hyundai: "🚙",
      tata: "🚐",
      mahindra: "🛻",
      kia: "🚘",
      honda: "🚗",
      toyota: "🚙",
      mercedes: "🏎️",
      bmw: "🚗",
      audi: "🚘",
      volkswagen: "🚙",
      skoda: "🚗",
      renault: "🚘",
      nissan: "🚙",
      mg: "🚗",
      jeep: "🛻",
      ford: "🚘",
      citroen: "🚙",
    };
    return logoMap[makeId] || "🚗";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="car-container py-16">
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            All Car Brands
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive collection of car brands. Get accurate valuations 
            for vehicles from all major manufacturers.
          </p>
        </div>

        {/* Breadcrumb */}
        <nav className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-foreground font-medium">All Brands</li>
          </ol>
        </nav>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {carMakes.map((make, index) => (
            <Card 
              key={make.id} 
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in border-border/50 hover:border-primary/20"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardContent className="p-6 text-center">
                {/* Brand Logo */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {getBrandLogo(make.id)}
                </div>
                
                {/* Brand Name */}
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {make.name}
                </h3>
                
                {/* Hover Effect Indicator */}
                <div className="mt-3 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Click to value your car
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="bg-card p-8 rounded-lg border border-border/50 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Ready to Value Your Car?
            </h2>
            <p className="text-muted-foreground mb-6">
              Get an instant and accurate valuation for your vehicle. Our advanced 
              algorithm considers market trends, condition, and location.
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Get Car Valuation
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AllBrands;