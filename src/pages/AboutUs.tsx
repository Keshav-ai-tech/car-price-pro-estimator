import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { Sparkles, MapPin, ShieldCheck } from "lucide-react";

const AboutUs = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="car-container max-w-5xl">
          <span className="text-xs uppercase tracking-[0.25em] gradient-orange-text font-semibold">About</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-3 mb-10">
            About <span className="gradient-orange-text">CarPricePro</span>
          </h1>

          <section className="surface-2 border border-white/[0.07] rounded-2xl p-8 mb-6">
            <h2 className="font-heading text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-4">
              Founded in 2020, CarPricePro emerged from a simple idea: car valuation should be
              transparent, accurate, and accessible to everyone. What began as a small project by
              a team of automotive enthusiasts and data scientists has grown into India's most
              trusted vehicle valuation platform.
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              Our mission is to empower car buyers and sellers with precise, data-driven
              valuations that reflect the true market value of their vehicles, eliminating the
              guesswork from the process.
            </p>
          </section>

          <section className="surface-2 border border-white/[0.07] rounded-2xl p-8 mb-6">
            <h2 className="font-heading text-2xl font-bold mb-6">What Sets Us Apart</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { Icon: Sparkles, title: "Advanced AI Technology", body: "Our proprietary algorithm processes millions of data points to deliver the most accurate valuations." },
                { Icon: MapPin, title: "Local Market Expertise", body: "We factor in regional variations across India for valuations that match local conditions." },
                { Icon: ShieldCheck, title: "Transparent Methodology", body: "We show exactly how we arrive at each valuation, with detailed breakdowns of every factor." },
              ].map(({ Icon, title, body }) => (
                <div key={title} className="rounded-xl p-5 bg-white/[0.02] border border-white/[0.07]">
                  <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-primary/10 text-primary mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-heading font-bold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-2 border border-white/[0.07] rounded-2xl p-8">
            <h2 className="font-heading text-2xl font-bold mb-4">Our Commitment</h2>
            <p className="text-muted-foreground font-light leading-relaxed mb-4">
              At CarPricePro, we are dedicated to providing the most accurate and reliable car
              valuations in India. Our team continuously updates our valuation models to reflect
              the latest market trends, ensuring you always receive the most current valuation
              for your vehicle.
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              Whether you're looking to sell, buy, or simply curious about your car's worth,
              CarPricePro is here to help with transparent, data-driven valuations you can trust.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
