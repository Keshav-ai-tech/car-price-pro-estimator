
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";

const AboutUs = () => {
  useScrollToTop();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50 pt-16"> {/* Add top padding for fixed header */}
        <div className="car-container py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-carsecondary">About CarPricePro</h1>
          
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-carprimary mb-4">Our Story</h2>
            <p className="text-gray-700 mb-6">
              Founded in 2020, CarPricePro emerged from a simple idea: car valuation should be 
              transparent, accurate, and accessible to everyone. What began as a small project 
              by a team of automotive enthusiasts and data scientists has grown into India's 
              most trusted vehicle valuation platform.
            </p>
            <p className="text-gray-700">
              Our mission is to empower car buyers and sellers with precise, data-driven valuations 
              that reflect the true market value of their vehicles, eliminating the guesswork 
              from the car selling and buying process.
            </p>
          </div>
          
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-carprimary mb-4">What Sets Us Apart</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="border border-gray-200 p-4 rounded-md">
                <h3 className="font-medium text-lg mb-2">Advanced AI Technology</h3>
                <p className="text-gray-600">
                  Our proprietary valuation algorithm processes millions of data points to provide the most accurate
                  valuations in the market.
                </p>
              </div>
              <div className="border border-gray-200 p-4 rounded-md">
                <h3 className="font-medium text-lg mb-2">Local Market Expertise</h3>
                <p className="text-gray-600">
                  We factor in regional variations across India to ensure our valuations reflect local market conditions.
                </p>
              </div>
              <div className="border border-gray-200 p-4 rounded-md">
                <h3 className="font-medium text-lg mb-2">Transparent Methodology</h3>
                <p className="text-gray-600">
                  We show you exactly how we arrive at each valuation, with detailed breakdowns of all contributing factors.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-xl sm:text-2xl font-semibold text-carprimary mb-4">Our Commitment</h2>
            <p className="text-gray-700 mb-6">
              At CarPricePro, we are dedicated to providing the most accurate and reliable car valuations in India. Our team of experts continuously updates our valuation models to reflect the latest market trends, ensuring that you always receive the most current and precise valuation for your vehicle.
            </p>
            <p className="text-gray-700">
              We understand that buying or selling a car is a significant financial decision, and our goal is to provide you with the information you need to make confident choices. Whether you're looking to sell your current vehicle, buy a used car, or simply curious about your car's worth, CarPricePro is here to help with transparent, data-driven valuations you can trust.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
