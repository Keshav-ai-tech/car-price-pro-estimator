import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { useCanonical } from "@/hooks/useCanonical";
import expertPortrait from "@/assets/redesign/expert-portrait.jpg";
import { Loader2, Linkedin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const ContactUs = () => {
  useScrollToTop();
  useCanonical("/contact");
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      toast({ title: "Missing information", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email.", variant: "destructive" });
      return;
    }
    const phoneRegex = /^[6-9]\d{9}$/;
    const phoneDigits = formData.phone.replace(/\D/g, "").slice(-10);
    if (!phoneRegex.test(phoneDigits)) {
      toast({ title: "Invalid phone", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        message: formData.message.trim(),
        status: "new",
      });
      if (error) throw error;
      toast({ title: "Message sent!", description: "We'll get back to you shortly." });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      toast({ title: "Failed to send", description: "Please try again later.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "transparent", border: "none", borderBottom: "1.5px solid #e8e4de",
    borderRadius: 0, padding: "12px 0", fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#0a0a0a", outline: "none",
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#ffffff", color: "#0a0a0a" }}>
      <Navbar />
      <main className="flex-grow" style={{ paddingTop: 130, paddingBottom: 100 }}>
        <div className="car-container">
          <h1 className="serif-display" style={{ fontSize: "clamp(44px, 6vw, 72px)", letterSpacing: "-2px", lineHeight: 1.05, color: "#0a0a0a" }}>
            Contact <span className="gradient-orange-text">CarPricePro</span>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#666", fontWeight: 300, marginTop: 18, maxWidth: 540 }}>
            Questions, feedback, or partnership inquiries — we'd love to hear from you.
          </p>

          <div className="grid lg:grid-cols-2 gap-16 mt-16">
            {/* Left — info */}
            <div>
              <div className="overflow-hidden" style={{ borderRadius: 8, aspectRatio: "3/4", maxWidth: 360 }}>
                <img src={expertPortrait} alt="Keshav Sharma" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </div>
              <div className="serif-display" style={{ fontSize: 22, color: "#0a0a0a", marginTop: 20 }}>Keshav Sharma</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#999", marginTop: 4 }}>Founder & Lead Analyst</div>
              <a
                href="https://www.linkedin.com/in/keshav-sharma-6aa33325b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Keshav Sharma on LinkedIn"
                className="inline-flex items-center justify-center mt-4"
                style={{
                  width: 36, height: 36, borderRadius: "50%", border: "1px solid #e8e4de",
                  color: "#0a0a0a", transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#FF5722"; e.currentTarget.style.color = "#FF5722"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e8e4de"; e.currentTarget.style.color = "#0a0a0a"; }}
              >
                <Linkedin size={18} />
              </a>
              <a href="tel:+919888246148" className="btn-dark mt-5 block w-fit" style={{ padding: "12px 24px", fontSize: 14 }}>
                Contact Keshav
              </a>

              <div style={{ borderTop: "1px solid #e8e4de", marginTop: 36, paddingTop: 28 }} className="space-y-4">
                {[
                  { l: "📍", t: "South City, Ludhiana, Punjab, India" },
                  { l: "📞", t: "+91 98882 46148 · +91 98881 24226" },
                  { l: "✉", t: "info.carpricepro555@gmail.com" },
                  { l: "🕐", t: "Mon–Sat, 9:00 AM – 7:00 PM" },
                ].map((row) => (
                  <div key={row.t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#666" }}>
                    <span style={{ marginRight: 12 }}>{row.l}</span>{row.t}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <form onSubmit={handleSubmit}>
              <p className="eyebrow" style={{ marginBottom: 28 }}>Send a Message</p>
              <div className="space-y-7">
                <div>
                  <label className="editorial-label">Your Name</label>
                  <input name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required disabled={isSubmitting} style={inputStyle} />
                </div>
                <div>
                  <label className="editorial-label">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required disabled={isSubmitting} style={inputStyle} />
                </div>
                <div>
                  <label className="editorial-label">Your Phone</label>
                  <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" required disabled={isSubmitting} style={inputStyle} />
                </div>
                <div>
                  <label className="editorial-label">Your Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="How can we help?" rows={4} required disabled={isSubmitting} style={{ ...inputStyle, resize: "vertical" }} />
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#999" }}>
                  Your information stays private. We'll only use it to respond to your inquiry.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2"
                  style={{
                    background: "#0a0a0a", color: "#fff", borderRadius: 8, padding: 16,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500,
                    transition: "background 0.3s ease",
                  }}
                  onMouseEnter={(e) => !isSubmitting && (e.currentTarget.style.background = "linear-gradient(135deg, #FF5722, #FFA726)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#0a0a0a")}
                >
                  {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Send Message →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
