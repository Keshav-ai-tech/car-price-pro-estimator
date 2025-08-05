
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CarValuationForm from "@/components/CarValuationForm";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { CalendarCheck, Car, IndianRupee, Clock, Clipboard, Shield } from "lucide-react";

const Index = () => {
  useScrollToTop();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-carsecondary to-gray-900 py-12 sm:py-16 text-white">
          <div className="car-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">What's Your Car Worth?</h1>
                <p className="text-lg sm:text-xl mb-6">
                  Get an accurate valuation for your car in minutes with our professional pricing tool.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-carprimary flex-shrink-0" />
                    <span className="text-sm sm:text-base">Trusted by dealers</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-carprimary flex-shrink-0" />
                    <span className="text-sm sm:text-base">Fast & reliable</span>
                  </div>
                  <div className="flex items-center">
                    <IndianRupee className="h-5 w-5 mr-2 text-carprimary flex-shrink-0" />
                    <span className="text-sm sm:text-base">India's best rates</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 p-4 sm:p-6 rounded-lg backdrop-blur-sm">
                <h2 className="text-xl sm:text-2xl font-bold mb-4">How It Works</h2>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <span className="bg-carprimary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">1</span>
                    <span>Enter your car details and condition</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-carprimary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">2</span>
                    <span>Our AI calculates the best market value</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-carprimary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5">3</span>
                    <span>Get your detailed valuation instantly</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        
        {/* Valuation Form Section */}
        <section id="valuation-form" className="py-8 sm:py-12 bg-gray-50">
          <div className="car-container">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-carsecondary mb-2">Car Valuation Tool</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Fill in the details below to get an accurate estimate of your car's current market value based on its condition and specifications.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <CarValuationForm />
            </div>
          </div>
        </section>
        
        {/* How It Works Section */}
        <section id="how-it-works" className="py-8 sm:py-12 bg-white">
          <div className="car-container">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-carsecondary mb-2">How Our Valuation Works</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our professional valuation system uses real-time market data and advanced algorithms to determine the most accurate price for your vehicle.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <Card className="border-t-4 border-t-carprimary">
                <CardContent className="pt-6">
                  <div className="mb-4 bg-blue-100 p-3 rounded-full w-fit">
                    <Car className="h-6 w-6 text-carprimary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Vehicle Details Analysis</h3>
                  <p className="text-gray-600">
                    We analyze your car's make, model, year, variant, and specifications to establish a baseline value.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-carprimary">
                <CardContent className="pt-6">
                  <div className="mb-4 bg-blue-100 p-3 rounded-full w-fit">
                    <CalendarCheck className="h-6 w-6 text-carprimary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Condition & History Assessment</h3>
                  <p className="text-gray-600">
                    Your car's condition, mileage, service history, and ownership details are factored into the valuation.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-t-carprimary">
                <CardContent className="pt-6">
                  <div className="mb-4 bg-blue-100 p-3 rounded-full w-fit">
                    <Clipboard className="h-6 w-6 text-carprimary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Market Trend Adjustment</h3>
                  <p className="text-gray-600">
                    Current market demand, regional factors, and seasonal trends are considered for the final price estimation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="py-8 sm:py-12 bg-gray-50">
          <div className="car-container">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-carsecondary mb-2">Frequently Asked Questions</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get answers to common questions about our car valuation service.
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">How accurate is the online valuation?</h3>
                  <p className="text-gray-600">
                    Our valuation system is highly accurate and uses real-time market data specific to the Indian auto market. However, for absolute precision, we recommend following up with an in-person assessment.
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-bold mb-2">What documents do I need to sell my car?</h3>
                  <p className="text-gray-600">
                    You'll need your vehicle's Registration Certificate (RC), valid insurance, PUC certificate, and service records. All pending challans should be cleared before selling.
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-bold mb-2">How does the number of owners affect my car's value?</h3>
                  <p className="text-gray-600">
                    Generally, cars with fewer owners command higher prices. First-owner vehicles typically get the best valuations, with each ownership change potentially reducing value by 5-10%.
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-xl font-bold mb-2">Is my personal information secure?</h3>
                  <p className="text-gray-600">
                    Absolutely. We employ industry-standard security measures to protect all personal and vehicle information you provide during the valuation process.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-8 sm:py-12 bg-gradient-to-r from-carprimary to-blue-600 text-white">
          <div className="car-container text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Sell Your Car?</h2>
            <p className="text-lg sm:text-xl mb-6 max-w-2xl mx-auto">
              Get your accurate valuation now and connect with trusted dealers who will offer you the best price.
            </p>
            <a href="#valuation-form" className="inline-block bg-white text-carprimary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-200">
              Get Started Now
            </a>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
