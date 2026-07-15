"use client";

import { useLead } from "@/lead";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { getSimilarProducts, getCategoryPlural } from "@/content";
import Image from "next/image";
import Link from "next/link";

export default function ProductDetailModal() {
  const { products, activeProductDetailId, closeProductDetail, openModal, addToCart } = useLead();
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "ingredients" | "ritual">("overview");
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Sync modal local state with global context state
  useEffect(() => {
    if (activeProductDetailId) {
      setCurrentId(activeProductDetailId);
      setActiveTab("overview");
      // Scroll content to top when product changes
      if (modalContentRef.current) {
        modalContentRef.current.scrollTop = 0;
      }
    }
  }, [activeProductDetailId]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (activeProductDetailId) {
      document.body.style.overflow = "hidden";
      if (typeof window !== "undefined") {
        (window as any).lenis?.stop();
      }
    } else {
      document.body.style.overflow = "";
      if (typeof window !== "undefined") {
        (window as any).lenis?.start();
      }
    }
    return () => {
      document.body.style.overflow = "";
      if (typeof window !== "undefined") {
        (window as any).lenis?.start();
      }
    };
  }, [activeProductDetailId]);

  const activeProduct = products.find((p) => p.id === currentId);

  if (!activeProductDetailId || !activeProduct) return null;

  const similarProducts = getSimilarProducts(activeProduct, 8);

  const handleAcquire = () => {
    closeProductDetail();
    setTimeout(() => {
      openModal(`Hello FACES! I'd like to request the formulation details and purchase the "${activeProduct.name}".`);
    }, 300);
  };



  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProductDetail}
          className="absolute inset-0 bg-[#2E1035]/50 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
          className="relative w-full max-w-4xl h-[90vh] md:h-auto md:max-h-[85vh] glass-panel bg-white/80 p-0 rounded-3xl overflow-hidden shadow-2xl border border-white/80 flex flex-col z-10"
        >
          {/* Ambient Glows */}
          <div className="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-gold-accent/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full bg-gold-mid/10 blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={closeProductDetail}
            className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full flex items-center justify-center bg-white/60 hover:bg-[#2E1035] hover:text-white border border-[#2E1035]/10 shadow-sm transition-all duration-300 cursor-pointer text-[#2E1035]"
            aria-label="Close details"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Scrollable Content wrapper */}
          <div 
            ref={modalContentRef}
            data-lenis-prevent
            className="overflow-y-auto flex-grow p-6 md:p-8 scrollbar-thin"
          >
            {/* Inner transition wrapper for changing products */}
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Product Header & Grid Info */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Left: Product Image */}
                <div className="md:col-span-5 relative aspect-square w-full rounded-2xl overflow-hidden border border-white/80 shadow-md bg-black/5 group">
                  <Image
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 350px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Right: Titles & Tab Specs */}
                <div className="md:col-span-7 space-y-5">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold tracking-widest text-gold-dark uppercase bg-gold-accent/15 px-3 py-1 rounded-full border border-gold-accent/25 inline-block">
                      {activeProduct.category}
                    </span>
                    <h2 className="font-serif text-2xl md:text-3.5xl text-[#2E1035] leading-tight">
                      {activeProduct.name}
                    </h2>
                  </div>

                  <div className="flex items-baseline gap-3 border-b border-[#2E1035]/10 pb-3">
                    <span className="font-serif text-2xl font-semibold text-[#2E1035]">
                      {activeProduct.price}
                    </span>
                    <span className="text-xs text-[#3F1B44]/50">/ Retail Price</span>
                    <span className="text-[#2E1035]/20 ml-2">|</span>
                    <span className="text-xs font-semibold text-[#3F1B44]/65 ml-2">
                      {activeProduct.size}
                    </span>
                  </div>

                  {/* Tabs Selector */}
                  <div className="flex border-b border-[#2E1035]/5 gap-6">
                    {(["overview", "ingredients", "ritual"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-2.5 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer relative ${
                          activeTab === tab 
                            ? "text-[#2E1035]" 
                            : "text-[#3F1B44]/50 hover:text-[#2E1035]"
                        }`}
                      >
                        {tab}
                        {activeTab === tab && (
                          <motion.span
                            layoutId="activeTabUnderline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-accent"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Tabs Content */}
                  <div className="min-h-[140px] pt-1 text-sm text-[#3F1B44]/80 leading-relaxed font-sans">
                    {activeTab === "overview" && (
                      <div className="space-y-4">
                        <p>{activeProduct.description}</p>
                        <div className="bg-white/40 p-3.5 rounded-xl border border-white/60 text-xs text-[#3F1B44]/75">
                          <span className="font-bold text-[#2E1035] block mb-1">SKIN TYPE COMPATIBILITY</span>
                          {activeProduct.skinType}
                        </div>
                      </div>
                    )}

                    {activeTab === "ingredients" && (
                      <div className="space-y-3">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#3F1B44]/55 block">
                          Formulated actives & pure botanicals:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {activeProduct.ingredients.map((ing, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 rounded-full text-xs bg-white/60 text-[#2E1035] border border-white/90 shadow-sm leading-none"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === "ritual" && (
                      <div className="space-y-3">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#3F1B44]/55 block">
                          Application directions:
                        </span>
                        <p className="italic text-[#2E1035]/90 font-serif">
                          &ldquo;{activeProduct.directions}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => {
                        addToCart(activeProduct);
                        closeProductDetail();
                      }}
                      className="flex-grow py-3.5 px-6 rounded-full font-semibold text-xs uppercase tracking-widest text-[#2E1035] bg-[#D4AF37] hover:bg-[#B3922E] hover:shadow-glow-active transition-all duration-300 cursor-pointer shadow-md flex items-center justify-center gap-2 font-bold"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Add to Cart
                    </button>
                    
                    <button
                      onClick={handleAcquire}
                      className="py-3.5 px-6 rounded-full font-semibold text-xs uppercase tracking-widest text-white bg-[#2E1035] hover:bg-[#3F1B44] transition-all duration-300 cursor-pointer shadow-md border border-[#2E1035]/10"
                    >
                      Request Info
                    </button>
                  </div>
                </div>

              </div>

              {/* Similar Products Section */}
              <div className="pt-8 border-t border-[#2E1035]/15">
                <h4 className="font-serif text-lg md:text-xl text-[#2E1035] mb-5">
                  Same {getCategoryPlural(activeProduct.category)} in Different Brands
                </h4>
                
                <div 
                  className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory"
                  style={{ scrollbarWidth: "thin" }}
                >
                  {similarProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/brands?name=${prod.brand || "FACES"}`}
                      onClick={() => closeProductDetail()}
                      className="w-[160px] sm:w-[180px] shrink-0 snap-start text-left p-4 rounded-2xl bg-white/40 hover:bg-white/80 border border-white/30 hover:border-gold-accent/30 transition-all duration-300 group cursor-pointer flex flex-col justify-between h-36"
                    >
                      <div>
                        {/* Brand Name - Primary visual element */}
                        <span className="text-xs font-serif font-bold uppercase tracking-widest text-[#2E1035] block mb-1 group-hover:text-gold-dark transition-colors">
                          {prod.brand || "FACES"}
                        </span>
                        {/* Product Name - Secondary */}
                        <h5 className="text-[10px] text-[#3F1B44]/70 line-clamp-2 leading-snug">
                          {prod.name}
                        </h5>
                      </div>
                      
                      {/* Bottom row with price and tiny circular product shot */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#3F1B44]/5">
                        <span className="text-xs font-bold text-[#2E1035]">
                          {prod.price}
                        </span>
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#2E1035]/15 bg-white shrink-0">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            sizes="32px"
                          />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
