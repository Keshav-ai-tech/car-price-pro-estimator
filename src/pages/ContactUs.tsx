import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { MapPin, Phone, Mail, Loader2 } from "lucide-react";

const ContactUs = () => {
  useScrollToTop();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields (Name, Email, and Message)",
        variant: "destructive"
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    // Phone validation (if provided)
    if (formData.phone && formData.phone.trim()) {
      const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
      if (!phoneRegex.test(formData.phone)) {
        toast({
          title: "Invalid phone number",
          description: "Please enter a valid phone number",
          variant: "destructive"
        });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      console.log('Submitting form data:', formData);

      // Send JSON data to match Google Apps Script expectations
      const response = await fetch('https://script.google.com/macros/s/AKfycbwI_LqStuc9h-xWGxYg39w0_9HNVhCxqE1UEQyfY8dT6hGJiAVw6jEgWKpF66y9bj-3iA/exec', {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // With no-cors mode, we can't read the response content
      // If no error is thrown, assume success
      console.log('Form submitted successfully (no-cors mode)');
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for contacting us. We'll get back to you as soon as possible.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error('Form submission error:', error);
      
      // More detailed error handling
      let errorMessage = "There was an error sending your message. Please try again later.";
      if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        errorMessage = "Network error. Please check your internet connection and try again.";
      } else if (error instanceof Error) {
        errorMessage = `Error: ${error.message}`;
      }
      
      toast({
        title: "Failed to send message",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="car-container max-w-6xl">
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">Get in touch</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3 mb-10">
            Contact <span className="gradient-orange-text">Us</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="surface-2 border border-white/[0.07] rounded-2xl p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold mb-6">Send a message</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground/90 mb-1.5">
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required disabled={isSubmitting} className="bg-input border-white/10 text-foreground placeholder:text-muted-foreground/60" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground/90 mb-1.5">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required disabled={isSubmitting} className="bg-input border-white/10 text-foreground placeholder:text-muted-foreground/60" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground/90 mb-1.5">
                      Phone Number
                    </label>
                    <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" disabled={isSubmitting} className="bg-input border-white/10 text-foreground placeholder:text-muted-foreground/60" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground/90 mb-1.5">
                      Your Message <span className="text-primary">*</span>
                    </label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" rows={5} required disabled={isSubmitting} className="bg-input border-white/10 text-foreground placeholder:text-muted-foreground/60" />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gradient rounded-full px-7 py-3 font-semibold inline-flex items-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      "Submit Message"
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="surface-2 border border-white/[0.07] rounded-2xl p-6">
                <h3 className="font-heading text-lg font-bold mb-5">Contact Information</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-muted-foreground">South City, Ludhiana</p>
                      <p className="text-muted-foreground">Punjab, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <a href="tel:+919888246148" className="text-muted-foreground hover:text-foreground transition-colors">
                        +91 98882 46148
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-muted-foreground break-all">info.carpricepro555@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-2 border border-white/[0.07] rounded-2xl p-6">
                <h3 className="font-heading text-lg font-bold mb-4">Business Hours</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Monday – Sunday</span>
                  <span className="text-foreground font-medium">10:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;