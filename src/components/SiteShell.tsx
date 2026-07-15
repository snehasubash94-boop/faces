"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Showcase from "@/components/Showcase";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import CartDrawer from "@/components/CartDrawer";
import SocialFloatingBubbles from "@/components/SocialFloatingBubbles";

export default function SiteShell() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium easeOutExponetial
    });

    if (typeof window !== "undefined") {
      (window as any).lenis = lenis;
    }

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero />
        <Services />
        <Process />
        <Showcase />
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lead Capture Modal */}
      <BookingModal />

      {/* Product Detail Modal */}
      <ProductDetailModal />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Floating social bubbles */}
      <SocialFloatingBubbles />
    </div>
  );
}
