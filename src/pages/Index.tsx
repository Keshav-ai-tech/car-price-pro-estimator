import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarValuationForm from "@/components/CarValuationForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { CheckCircle, TrendingUp, Shield, Zap, Car, Users, Award, Clock, IndianRupee } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";

const Index = () => {
  useScrollToTop();

  const scrollToValuation = () => {
    const element = document.getElementById('valuation-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section - Full Screen Banner */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-16 scroll-mt-16 overflow-hidden">
        <img
          src={heroCar}
          alt="Premium silver sedan with dynamic blue and red light trails"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
          loading="eager"
        />
        {/* Dark gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85"></div>
        {/* Cinematic vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)",
          }}
        ></div>
        <div className="car-container relative z-10">
          <div className="text-center text-white animate-fade-in px-4 sm:px-0">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight drop-shadow-2xl">
              Know Your Car's
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-300 to-success">
                True Value
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white/95">in Seconds</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 text-white/90 max-w-4xl mx-auto font-body drop-shadow-lg">
              India's most trusted car valuation platform. Get instant, accurate estimates 
              backed by real market data and AI-powered analysis.
            </p>
            
            {/* CTA Button */}
            <Button 
              onClick={scrollToValuation}
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 sm:px-12 py-4 sm:py-6 text-base sm:text-lg rounded-full shadow-2xl hover-lift animate-glow mb-12 sm:mb-16"
            >
              Get Instant Valuation
              <Zap className="ml-2 h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 animate-scale-in">
                <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-success" />
                <div className="text-center sm:text-left">
                  <div className="font-semibold text-base sm:text-lg">Trusted by 50,000+</div>
                  <div className="text-xs sm:text-sm opacity-80">Car owners & dealers</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 animate-scale-in" style={{ animationDelay: "0.2s" }}>
                <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-success" />
                <div className="text-center sm:text-left">
                  <div className="font-semibold text-base sm:text-lg">95% Accuracy</div>
                  <div className="text-xs sm:text-sm opacity-80">Real-time market data</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 animate-scale-in" style={{ animationDelay: "0.4s" }}>
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-success" />
                <div className="text-center sm:text-left">
                  <div className="font-semibold text-base sm:text-lg">Instant Reports</div>
                  <div className="text-xs sm:text-sm opacity-80">Professional PDF reports</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Car Valuation Form Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-muted/30 scroll-mt-16" id="valuation-form">
        <div className="car-container">
          <div className="text-center mb-12 sm:mb-16 animate-slide-up px-4 sm:px-0">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              Get Your Car Valuation
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto font-body">
              Simply fill in your car details below and get an instant, accurate valuation report 
              with market comparisons and professional insights.
            </p>
          </div>
          <div className="animate-fade-in px-4 sm:px-0" style={{ animationDelay: "0.3s" }}>
            <CarValuationForm />
          </div>
        </div>
      </section>

      {/* How Our Valuation Works */}
      <section className="py-8 sm:py-12 lg:py-16 scroll-mt-16">
        <div className="car-container">
          <div className="text-center mb-12 sm:mb-16 animate-slide-up px-4 sm:px-0">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              How Our Valuation Works
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto font-body">
              Our advanced AI algorithm combines multiple data sources to deliver the most accurate 
              and reliable car valuations in the market.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
            <Card className="group hover-lift border-0 shadow-xl bg-card animate-fade-in">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Car className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-foreground mb-3 sm:mb-4">Vehicle Details Analysis</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-sm sm:text-base">
                  Advanced analysis of your car's specifications, mileage, condition, and service history 
                  to establish accurate baseline pricing.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover-lift border-0 shadow-xl bg-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-10 h-10 text-success" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">Condition & History Assessment</h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Comprehensive evaluation including accident history, ownership records, and current 
                  condition to provide precise value adjustments.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover-lift border-0 shadow-xl bg-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-10 h-10 text-accent" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">Market Trend Analysis</h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Real-time market intelligence and regional pricing data ensure your valuation 
                  reflects current market dynamics and demand patterns.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 lg:py-16 bg-muted/30 scroll-mt-16">
        <div className="car-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center px-4 sm:px-0">
            <div className="animate-fade-in">
              <div className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">50,000+</div>
              <div className="text-muted-foreground font-body text-sm sm:text-base">Cars Valued</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-2">95%</div>
              <div className="text-muted-foreground font-body text-sm sm:text-base">Accuracy Rate</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-success mb-2">24/7</div>
              <div className="text-muted-foreground font-body text-sm sm:text-base">Service Available</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-secondary mb-2">500+</div>
              <div className="text-muted-foreground font-body text-sm sm:text-base">Dealer Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 sm:py-12 lg:py-16 scroll-mt-16">
        <div className="car-container">
          <div className="text-center mb-12 sm:mb-16 animate-slide-up px-4 sm:px-0">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto font-body">
              Get answers to common questions about our premium car valuation service
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="hover-lift border-0 shadow-lg animate-fade-in">
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">How accurate are your car valuations?</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-lg">
                  Our valuations achieve 95% accuracy through advanced AI algorithms that analyze thousands of 
                  data points including recent sales, market trends, regional pricing, and vehicle condition. 
                  Typically within 3-7% of actual market value.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift border-0 shadow-lg animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">What information do I need to provide?</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-lg">
                  Simply provide your car's make, model, year, variant, fuel type, transmission type, 
                  kilometers driven, and current condition. Our smart form guides you through each step.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift border-0 shadow-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">Is the valuation service free?</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-lg">
                  Yes! Our professional car valuation service is completely free. Get instant estimates 
                  and download detailed PDF reports with market comparisons at no cost.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift border-0 shadow-lg animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">How often are valuations updated?</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-lg">
                  Our valuation models update in real-time with fresh market data from dealers, 
                  auctions, and classified platforms to ensure you always get current pricing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-8 sm:py-12 lg:py-16 premium-gradient text-white relative overflow-hidden scroll-mt-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="car-container text-center relative z-10">
          <div className="animate-fade-in px-4 sm:px-0">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 opacity-90 max-w-3xl mx-auto font-body">
              Join 50,000+ satisfied customers who trust our platform for accurate, 
              professional car valuations. Get started in seconds.
            </p>
            <Button 
              onClick={scrollToValuation}
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl rounded-full shadow-2xl hover-lift animate-glow"
            >
              Get Your Valuation Now
              <Car className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;