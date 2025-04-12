
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <div className="car-container py-12">
          <h1 className="text-3xl font-bold mb-8 text-carsecondary">About CarPricePro</h1>
          
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold text-carprimary mb-4">Our Story</h2>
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
          
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold text-carprimary mb-4">What Sets Us Apart</h2>
            <div className="grid md:grid-cols-3 gap-6">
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
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-carprimary mb-4">Our Team</h2>
            <p className="text-gray-700 mb-6">
              CarPricePro brings together experts from the automotive industry, data science, and customer service. 
              Our diverse team is united by a passion for creating the most reliable car valuation service in India.
            </p>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3"></div>
                <h3 className="font-medium">Rajiv Sharma</h3>
                <p className="text-gray-600 text-sm">Founder & CEO</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3"></div>
                <h3 className="font-medium">Priya Patel</h3>
                <p className="text-gray-600 text-sm">Head of Analytics</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3"></div>
                <h3 className="font-medium">Vikram Singh</h3>
                <p className="text-gray-600 text-sm">Automotive Expert</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-3"></div>
                <h3 className="font-medium">Ananya Reddy</h3>
                <p className="text-gray-600 text-sm">Customer Relations</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
