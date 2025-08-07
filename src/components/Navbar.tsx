import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Car, Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToValuation = () => {
    const element = document.getElementById('valuation-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };
  
  return (
    <nav className="bg-primary/95 backdrop-blur-sm text-primary-foreground fixed w-full top-0 z-50 shadow-xl">
      <div className="car-container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 font-heading text-2xl font-bold hover:text-accent transition-colors">
              <Car className="h-8 w-8 text-accent" />
              <span>CarPricePro</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="font-body font-medium hover:text-accent transition-colors duration-300 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/brands" 
              className="font-body font-medium hover:text-accent transition-colors duration-300 relative group"
            >
              All Brands
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/about" 
              className="font-body font-medium hover:text-accent transition-colors duration-300 relative group"
            >
              About Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link 
              to="/contact" 
              className="font-body font-medium hover:text-accent transition-colors duration-300 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <Button 
              onClick={scrollToValuation}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 py-2 rounded-full shadow-lg hover-lift"
            >
              Get Valuation
            </Button>
          </div>
          
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md hover:text-accent focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      <div className={`md:hidden transition-all duration-300 ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-primary`} id="mobile-menu">
        <div className="px-4 pt-4 pb-6 space-y-3">
          <Link
            to="/"
            className="block px-4 py-3 rounded-lg font-body font-medium hover:bg-accent/10 hover:text-accent transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/brands"
            className="block px-4 py-3 rounded-lg font-body font-medium hover:bg-accent/10 hover:text-accent transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            All Brands
          </Link>
          <Link
            to="/about"
            className="block px-4 py-3 rounded-lg font-body font-medium hover:bg-accent/10 hover:text-accent transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className="block px-4 py-3 rounded-lg font-body font-medium hover:bg-accent/10 hover:text-accent transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Button 
            onClick={scrollToValuation}
            className="w-full mt-4 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6 py-3 rounded-full shadow-lg"
          >
            Get Valuation
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;