"use client";

import { useLead } from "@/lead";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { useRef, useState } from "react";

export default function Services() {
  const { products, openModal, openProductDetail, addToCart } = useLead();
  const [activeCategory, setActiveCategory] = useState<"all" | "serums" | "moisturizers" | "makeup">("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -304, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 304, behavior: "smooth" });
    }
  };

  const filteredProducts = products.filter((prod) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "serums") {
      return ["Serums & Elixirs", "Face Oils"].includes(prod.category);
    }
    if (activeCategory === "moisturizers") {
      return ["Moisturizers & Creams", "Masks & Peels", "Toners & Mists", "Cleansers & Washes"].includes(prod.category);
    }
    if (activeCategory === "makeup") {
      return ["Lip Cosmetics", "Cheek Makeup", "Face Makeup", "Eye Makeup", "Eye Care"].includes(prod.category);
    }
    return true;
  });

  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden bg-bg-sand">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-gold-mid/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-[10px] font-bold tracking-widest text-gold-dark uppercase bg-white/60 px-4 py-1.5 rounded-full border border-white/80 shadow-sm inline-block mb-4">
                EXQUISITE BOTANICAL ALCHEMY
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl text-[#2E1035] tracking-tight mt-2">
                Our Signature Collection
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-sm md:text-base text-[#3F1B44]/75 mt-4 leading-relaxed font-sans">
                Each formulation represents a meticulous combination of active dermatological science and pure botanical extracts.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.3}>
          <div className="flex flex-wrap justify-start gap-2 mb-10 border-b border-[#2E1035]/5 pb-4">
            {(
              [
                { id: "all", label: "All Formulas" },
                { id: "serums", label: "Serums & Oils" },
                { id: "moisturizers", label: "Moisturizers & Masks" },
                { id: "makeup", label: "Makeup & Eye Care" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategory(tab.id);
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                  activeCategory === tab.id
                    ? "bg-[#2E1035] text-white shadow-md"
                    : "bg-white/40 hover:bg-white/80 text-[#3F1B44]/70 border border-white/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Horizontal Slider Wrapper */}
        <div className="relative px-2">
          {/* Left Arrow Button */}
          <button
            onClick={scrollLeft}
            className="absolute left-2 md:-left-8 top-[40%] -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/80 bg-white/70 hover:bg-[#2E1035] hover:text-white flex items-center justify-center shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300 cursor-pointer text-[#2E1035]"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={scrollRight}
            className="absolute right-2 md:-right-8 top-[40%] -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/80 bg-white/70 hover:bg-[#2E1035] hover:text-white flex items-center justify-center shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300 cursor-pointer text-[#2E1035]"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Horizontal Scrollable Slider Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-10 scrollbar-none snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none" }}
          >
            {filteredProducts.map((service) => {
              const isFeatured = service.id === "luminosity-serum";

              return (
                <div 
                  key={service.id} 
                  className="w-[220px] sm:w-[260px] md:w-[280px] shrink-0 snap-start h-full"
                >
                  <div
                    className={`relative flex flex-col justify-between h-full rounded-[24px] p-4 md:p-5 transition-all duration-500 hover:scale-[1.01] ${
                      isFeatured
                        ? "glass-panel bg-white/70 border-gold-accent/40 shadow-glow-gold hover:shadow-glow-active"
                        : "glass-panel hover:bg-white/50 border-white/60"
                    }`}
                  >
                    {isFeatured && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[9px] font-bold tracking-widest text-white bg-gold-accent shadow-md uppercase">
                        Highly Recommended
                      </span>
                    )}

                    <div>
                      {/* Product Image Preview - Clickable */}
                      <div 
                        onClick={() => openProductDetail(service.id)}
                        className="w-full h-36 relative rounded-xl overflow-hidden mb-4 border border-[#2E1035]/5 bg-black/5 cursor-pointer group/img"
                      >
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          className="object-cover group-hover/img:scale-[1.04] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 300px"
                        />
                      </div>

                      {/* Header - Clickable */}
                      <div 
                        onClick={() => openProductDetail(service.id)}
                        className="mb-4 cursor-pointer group/title"
                      >
                        <span className="text-[9px] font-bold font-mono tracking-widest text-gold-dark/60 uppercase block mb-1">
                          {service.category}
                        </span>
                        <h3 className="font-serif text-base md:text-lg text-[#2E1035] mb-2 leading-tight min-h-[44px] flex items-center group-hover/title:text-gold-dark transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-xs text-[#3F1B44]/75 leading-relaxed min-h-[36px] line-clamp-2">
                          {service.description}
                        </p>
                      </div>

                      {/* Pricing */}
                      <div className="border-y border-[#3F1B44]/5 py-2.5 mb-4 flex items-baseline gap-2">
                        <span className="text-xl font-serif text-[#2E1035]">{service.price}</span>
                        <span className="text-[9px] uppercase tracking-wider text-[#3F1B44]/50 font-semibold">
                          / Retail price
                        </span>
                      </div>

                      {/* Features List */}
                      <ul className="space-y-1.5 mb-5">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#3F1B44]/80">
                            <span className="w-4 h-4 rounded-full bg-gold-accent/15 border border-gold-mid/30 flex items-center justify-center shrink-0 mt-0.5">
                              <svg className="w-2.5 h-2.5 text-gold-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                            <span className="font-sans leading-normal line-clamp-1">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-2">
                        {/* Add to Cart button */}
                        <button
                          onClick={() => addToCart(service)}
                          className="flex-grow py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer bg-[#D4AF37] text-[#2E1035] hover:bg-[#B3922E] flex items-center justify-center gap-1.5 font-bold"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          Add to Cart
                        </button>
                        
                        {/* Quick View Button */}
                        <button
                          onClick={() => openProductDetail(service.id)}
                          className="px-3.5 py-2.5 rounded-full bg-[#2E1035] text-white hover:bg-gold-accent hover:text-[#2E1035] transition-all duration-300 cursor-pointer flex items-center justify-center"
                          aria-label="View Product Details"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                      </div>

                      <button
                        onClick={() => openModal(`Hello FACES! I'd like to place a pre-order request for "${service.name}".`)}
                        className="w-full text-center text-[9px] uppercase font-bold tracking-widest text-[#3F1B44]/60 hover:text-gold-dark transition-colors cursor-pointer"
                      >
                        Concierge Pre-Order Request
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
