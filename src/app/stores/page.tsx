"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import SocialFloatingBubbles from "@/components/SocialFloatingBubbles";
import { BOUTIQUES, getSimilarProducts, getCategoryPlural } from "@/content";
import { useLead } from "@/lead";

export default function StoresPage() {
  const { products, openModal, addToCart } = useLead();
  const [activeTab, setActiveTab] = useState<"boutiques" | "products">("boutiques");
  
  // Boutique tab states
  const [selectedBoutiqueId, setSelectedBoutiqueId] = useState(BOUTIQUES[0].id);
  const [boutiqueSearchQuery, setBoutiqueSearchQuery] = useState("");
  
  // Product tab states
  const [selectedProductId, setSelectedProductId] = useState("");

  useEffect(() => {
    if (products.length > 0 && !selectedProductId) {
      setSelectedProductId(products[0].id);
    }
  }, [products, selectedProductId]);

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

  const activeBoutique = BOUTIQUES.find((b) => b.id === selectedBoutiqueId) || BOUTIQUES[0];
  const activeProduct = products.find((p) => p.id === selectedProductId) || products[0];

  // Filter products for boutique stock search
  const filteredBoutiqueProducts = products.filter((product) => {
    const query = boutiqueSearchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  return (
    <div className="relative min-h-screen flex flex-col justify-between pt-24 bg-bg-sand text-[#3F1B44]">
      {/* Background ambient lighting glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold-accent/5 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-40 right-10 w-[400px] h-[400px] rounded-full bg-gold-mid/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-10 w-[300px] h-[300px] rounded-full bg-gold-dark/5 blur-[100px] pointer-events-none z-0" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-12 relative z-10">
        
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-bold tracking-widest text-gold-dark uppercase bg-white/60 px-4 py-1.5 rounded-full border border-white/80 shadow-sm inline-block mb-4">
            SANCTUARIES & FORMULAS
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#2E1035] tracking-tight mt-2 leading-tight">
            Presence & Radiance
          </h1>
          <p className="text-sm md:text-base text-[#3F1B44]/75 mt-4 leading-relaxed font-sans">
            Locate a global boutique to experience custom skincare consultations, or explore our active botanical catalog details and find real-time store availability.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-1 rounded-full flex gap-1 shadow-inner">
            <button
              onClick={() => setActiveTab("boutiques")}
              className={`px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all duration-500 ${
                activeTab === "boutiques"
                  ? "bg-[#2E1035] text-white shadow-md"
                  : "text-[#3F1B44]/65 hover:text-[#2E1035] hover:bg-white/40"
              }`}
            >
              Global Boutiques
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all duration-500 ${
                activeTab === "products"
                  ? "bg-[#2E1035] text-white shadow-md"
                  : "text-[#3F1B44]/65 hover:text-[#2E1035] hover:bg-white/40"
              }`}
            >
              Botanical Details
            </button>
          </div>
        </div>

        {/* Tab content wrapper */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            
            {/* BOUTIQUES LOCATOR TAB */}
            {activeTab === "boutiques" && (
              <motion.div
                key="boutiques-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Side: Boutique List */}
                <div className="lg:col-span-4 space-y-4 max-h-[700px] overflow-y-auto pr-2 scrollbar-thin">
                  <h3 className="text-xs uppercase tracking-widest font-bold text-gold-dark/60 mb-2 px-1">
                    Boutique Directory
                  </h3>
                  {BOUTIQUES.map((boutique) => {
                    const isSelected = boutique.id === selectedBoutiqueId;
                    return (
                      <button
                        key={boutique.id}
                        onClick={() => setSelectedBoutiqueId(boutique.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "glass-panel bg-white border-gold-accent/40 shadow-glow-gold"
                            : "glass-panel bg-white/40 hover:bg-white/80 border-transparent"
                        }`}
                      >
                        <div className="flex gap-3 items-center">
                          {/* Small thumbnail */}
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#2E1035]/10">
                            <Image
                              src={boutique.image}
                              alt={boutique.name}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </div>
                          <div>
                            <span className="text-[9px] uppercase font-bold tracking-widest text-gold-accent block">
                              {boutique.city}
                            </span>
                            <h4 className="font-serif text-base font-semibold text-[#2E1035] leading-tight">
                              {boutique.name}
                            </h4>
                            <p className="text-xs text-[#3F1B44]/60 mt-1 line-clamp-1">
                              {boutique.address}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Side: Selected Boutique Detail & Availability */}
                <div className="lg:col-span-8 space-y-8">
                  <div className="glass-panel rounded-[32px] overflow-hidden p-6 md:p-8 space-y-8 bg-white/50 border border-white/60">
                    
                    {/* Boutique Header */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      {/* Image Frame */}
                      <div className="md:col-span-5 relative h-56 md:h-64 rounded-2xl overflow-hidden border border-white/80 shadow-md">
                        <Image
                          src={activeBoutique.image}
                          alt={activeBoutique.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 400px"
                          priority
                        />
                      </div>
                      
                      {/* Information Text */}
                      <div className="md:col-span-7 space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-accent bg-gold-accent/10 px-3 py-1 rounded-full">
                            {activeBoutique.city} Sanctuary
                          </span>
                          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#2E1035] pt-2">
                            {activeBoutique.name}
                          </h2>
                        </div>
                        
                        <p className="text-xs text-[#3F1B44]/80 leading-relaxed font-mono">
                          {activeBoutique.address}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#3F1B44]/5">
                          <div>
                            <span className="text-[9px] uppercase font-bold tracking-wider text-[#3F1B44]/50 block">Concierge</span>
                            <span className="text-xs font-semibold block mt-0.5">{activeBoutique.phone}</span>
                            <span className="text-[10px] text-gold-accent hover:underline block mt-0.5">{activeBoutique.email}</span>
                          </div>
                          <div>
                            <span className="text-[9px] uppercase font-bold tracking-wider text-[#3F1B44]/50 block">Operating Hours</span>
                            {activeBoutique.hours.map((hourLine, idx) => (
                              <span key={idx} className="text-[10px] text-[#3F1B44]/80 block mt-0.5 leading-normal">{hourLine}</span>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => openModal(`Hello FACES! I'd like to book a luxury Skincare Ritual and consultation session at the "${activeBoutique.name}".`)}
                          className="mt-3 px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white bg-gold-accent hover:bg-[#2E1035] shadow-md transition-all duration-300 cursor-pointer"
                        >
                          Book Skincare Ritual
                        </button>
                      </div>
                    </div>

                    {/* Stock Inventory Section */}
                    <div className="pt-6 border-t border-[#3F1B44]/10 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-[#2E1035]">
                            Boutique Inventory Availability
                          </h3>
                          <p className="text-xs text-[#3F1B44]/65">
                            Verify in-store stock levels for premium skincare and cosmetics.
                          </p>
                        </div>

                        {/* Inventory Search Input */}
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Filter boutique stock..."
                            value={boutiqueSearchQuery}
                            onChange={(e) => setBoutiqueSearchQuery(e.target.value)}
                            className="pl-8 pr-4 py-1.5 rounded-full bg-white/60 border border-white/80 focus:outline-none focus:border-gold-accent text-xs font-sans text-[#2E1035] w-full sm:w-48"
                          />
                          <svg className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#2E1035]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                      </div>

                      {/* Stock Inventory Table Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[320px] overflow-y-auto pr-1">
                        {filteredBoutiqueProducts.map((prod) => {
                          const status = activeBoutique.stockAvailability[prod.id] || "In Stock";
                          let badgeStyle = "bg-green-500/10 text-green-700 border-green-500/25";
                          let dotStyle = "bg-green-500";
                          
                          if (status === "Low Stock") {
                            badgeStyle = "bg-orange-500/10 text-orange-700 border-orange-500/25";
                            dotStyle = "bg-orange-500";
                          } else if (status === "Out of Stock") {
                            badgeStyle = "bg-red-500/10 text-red-700 border-red-500/25";
                            dotStyle = "bg-red-500";
                          }

                          return (
                            <div
                              key={prod.id}
                              className="p-3 rounded-xl bg-white/40 border border-white/70 flex items-center justify-between hover:bg-white/85 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#2E1035]/5 flex-shrink-0">
                                  <Image
                                    src={prod.image}
                                    alt={prod.name}
                                    fill
                                    className="object-cover"
                                    sizes="40px"
                                  />
                                </div>
                                <div className="space-y-0.5">
                                  <span className="text-[8px] uppercase tracking-wider font-bold text-[#3F1B44]/55 block">
                                    {prod.category}
                                  </span>
                                  <h4 className="text-xs font-semibold text-[#2E1035] line-clamp-1">
                                    {prod.name}
                                  </h4>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border flex items-center gap-1.5 ${badgeStyle}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
                                  {status}
                                </span>
                                
                                {status !== "Out of Stock" && (
                                  <button
                                    onClick={() => openModal(`Hello FACES! I'd like to reserve 1 unit of "${prod.name}" for pickup at your "${activeBoutique.name}" location.`)}
                                    className="px-2.5 py-1 rounded-full text-[8px] uppercase font-bold text-white bg-gold-dark hover:bg-gold-accent transition-colors cursor-pointer"
                                  >
                                    Reserve
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interactive World / Region Boutique Map Vector */}
                    <div className="pt-6 border-t border-[#3F1B44]/10 space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="font-serif text-sm font-semibold text-[#2E1035]">
                          Global Sanctums Network Map
                        </h4>
                        <span className="text-[9px] uppercase tracking-widest font-mono text-[#3F1B44]/50">
                          Active coordinates
                        </span>
                      </div>
                      
                      {/* Stylized vector map card */}
                      <div className="relative h-48 w-full bg-[#1E0623] rounded-2xl overflow-hidden border border-[#2E1035]/20 shadow-inner flex items-center justify-center">
                        {/* Elegant grid lines grid */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_14px]" />
                        
                        {/* Constellations / connection vectors */}
                        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
                          {BOUTIQUES.map((b, idx) => {
                            const next = BOUTIQUES[(idx + 1) % BOUTIQUES.length];
                            return (
                              <line
                                key={idx}
                                x1={`${b.coordinates.x}%`}
                                y1={`${b.coordinates.y}%`}
                                x2={`${next.coordinates.x}%`}
                                y2={`${next.coordinates.y}%`}
                                stroke="url(#gradient-line)"
                                strokeWidth="0.8"
                                strokeDasharray="3, 3"
                              />
                            );
                          })}
                          <defs>
                            <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#EC4899" />
                              <stop offset="100%" stopColor="#D946EF" />
                            </linearGradient>
                          </defs>
                        </svg>

                        {/* Interactive coordinates points */}
                        {BOUTIQUES.map((b) => {
                          const isSelected = b.id === selectedBoutiqueId;
                          return (
                            <button
                              key={b.id}
                              onClick={() => setSelectedBoutiqueId(b.id)}
                              className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                              style={{ left: `${b.coordinates.x}%`, top: `${b.coordinates.y}%` }}
                            >
                              {/* Pulsing ring */}
                              <span className={`absolute -inset-2.5 rounded-full transition-all duration-500 scale-75 ${
                                isSelected ? "bg-gold-accent/35 scale-125 animate-ping" : "group-hover:bg-gold-accent/20 group-hover:scale-100"
                              }`} />
                              {/* Central dot */}
                              <span className={`w-2.5 h-2.5 rounded-full block border transition-all duration-300 ${
                                isSelected 
                                  ? "bg-gold-accent border-white scale-125 shadow-[0_0_12px_#EC4899]"
                                  : "bg-[#2E1035] border-gold-accent/70 hover:bg-gold-accent"
                              }`} />
                              
                              {/* Tooltip on hover */}
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 rounded text-[8px] bg-[#2E1035] text-white border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                                {b.name}
                              </span>
                            </button>
                          );
                        })}

                        {/* Map Overlay Text */}
                        <div className="absolute bottom-3 left-4 text-[9px] uppercase font-mono text-white/40 tracking-widest flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-pulse" />
                          ILLUMINATING CONNECTIVITY
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* PRODUCT DETAILS CATALOG TAB */}
            {activeTab === "products" && (
              <motion.div
                key="products-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Side: Product Grid */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-4 max-h-[700px] overflow-y-auto pr-2 scrollbar-thin">
                  {products.map((product) => {
                    const isSelected = product.id === selectedProductId;
                    return (
                      <button
                        key={product.id}
                        onClick={() => setSelectedProductId(product.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "glass-panel bg-white border-gold-accent/40 shadow-glow-gold"
                            : "glass-panel bg-white/40 hover:bg-white/80 border-transparent"
                        }`}
                      >
                        <div>
                          {/* Image frame */}
                          <div className="w-full h-28 relative rounded-xl overflow-hidden border border-[#2E1035]/5 bg-black/5 mb-3">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 50vw, 200px"
                            />
                          </div>
                          <span className="text-[8px] uppercase tracking-wider font-bold text-gold-accent block mb-0.5">
                            {product.category}
                          </span>
                          <h4 className="font-serif text-sm font-semibold text-[#2E1035] leading-snug line-clamp-2">
                            {product.name}
                          </h4>
                        </div>
                        
                        <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-[#3F1B44]/5">
                          <span className="font-serif text-sm font-bold text-[#2E1035]">
                            {product.price}
                          </span>
                          <span className="text-[8px] text-[#3F1B44]/55 uppercase tracking-wider">
                            {product.size}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Side: Selected Product Detailed View */}
                <div className="lg:col-span-7 space-y-8">
                  <div className="glass-panel rounded-[32px] overflow-hidden p-6 md:p-8 space-y-6 bg-white/50 border border-white/60">
                    
                    {/* Header split view */}
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      {/* Product Image */}
                      <div className="w-full md:w-44 h-48 relative rounded-2xl overflow-hidden border border-white/80 shadow-md shrink-0 bg-black/5">
                        <Image
                          src={activeProduct.image}
                          alt={activeProduct.name}
                          fill
                          className="object-cover"
                          sizes="176px"
                          priority
                        />
                      </div>

                      {/* Product titles & brief */}
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase font-bold tracking-widest text-white bg-gold-dark px-3 py-1 rounded-full border border-gold-accent/25">
                            {activeProduct.category}
                          </span>
                          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#2E1035] pt-2">
                            {activeProduct.name}
                          </h2>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-xl font-bold text-[#2E1035]">{activeProduct.price}</span>
                          <span className="text-[#3F1B44]/30">|</span>
                          <span className="text-xs font-semibold text-[#3F1B44]/65">{activeProduct.size}</span>
                        </div>
                        <p className="text-xs text-[#3F1B44]/75 leading-relaxed font-sans">
                          {activeProduct.description}
                        </p>
                        <div className="pt-2">
                          <button
                            onClick={() => addToCart(activeProduct)}
                            className="py-2.5 px-6 rounded-full font-semibold text-xs uppercase tracking-widest text-[#2E1035] bg-[#D4AF37] hover:bg-[#B3922E] hover:shadow-glow-active transition-all duration-300 cursor-pointer shadow-md flex items-center gap-2 font-bold"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Formula Detailed specifications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#3F1B44]/10">
                      {/* Left Specs: Skin type & Directions */}
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-[#3F1B44]/55 block">
                            SKIN COMPATIBILITY
                          </span>
                          <p className="text-xs text-[#3F1B44]/80 leading-normal">
                            {activeProduct.skinType}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-[#3F1B44]/55 block">
                            APPLICATION RITUAL
                          </span>
                          <p className="text-xs text-[#3F1B44]/80 leading-normal">
                            {activeProduct.directions}
                          </p>
                        </div>
                      </div>

                      {/* Right Specs: Key active ingredients */}
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-[#3F1B44]/55 block">
                          ACTIVE BOTANICALS & INGREDIENTS
                        </span>
                        <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                          {activeProduct.ingredients.map((ing, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-full text-[9px] bg-white/60 text-[#3F1B44] border border-white/90 shadow-sm leading-none"
                            >
                              {ing}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Stock availability lookup across boutiques */}
                    <div className="pt-6 border-t border-[#3F1B44]/10 space-y-4">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-[#2E1035]">
                          Store Availability Finder
                        </h4>
                        <p className="text-[10px] text-[#3F1B44]/65">
                          Find which boutique stores currently carry the &ldquo;<span className="font-semibold">{activeProduct.name}</span>&rdquo; formula.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {BOUTIQUES.map((boutique) => {
                          const status = boutique.stockAvailability[activeProduct.id] || "In Stock";
                          let badgeText = "In Stock";
                          let ringStyle = "border-green-500/20 bg-green-500/5 text-green-700";
                          let indicatorStyle = "bg-green-500 animate-pulse";

                          if (status === "Low Stock") {
                            badgeText = "Low Stock";
                            ringStyle = "border-orange-500/20 bg-orange-500/5 text-orange-700";
                            indicatorStyle = "bg-orange-500";
                          } else if (status === "Out of Stock") {
                            badgeText = "Out of Stock";
                            ringStyle = "border-red-500/20 bg-red-500/5 text-red-700";
                            indicatorStyle = "bg-red-500";
                          }

                          return (
                            <div
                              key={boutique.id}
                              className={`p-3 rounded-xl border flex flex-col justify-between gap-3 ${ringStyle}`}
                            >
                              <div>
                                <span className="text-[8px] uppercase tracking-widest font-bold block opacity-60">
                                  {boutique.city}
                                </span>
                                <span className="text-xs font-serif font-semibold block leading-tight text-[#2E1035] mt-0.5">
                                  {boutique.name}
                                </span>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-[9px] font-bold flex items-center gap-1.5">
                                  <span className={`w-1.5 h-1.5 rounded-full ${indicatorStyle}`} />
                                  {badgeText}
                                </span>
                                
                                {status !== "Out of Stock" && (
                                  <button
                                    onClick={() => openModal(`Hello FACES! I'd like to reserve 1 unit of "${activeProduct.name}" for in-store pickup at your "${boutique.name}" sanctuary.`)}
                                    className="px-2.5 py-1 rounded-full text-[8px] uppercase font-bold text-white bg-[#2E1035] hover:bg-gold-accent transition-colors cursor-pointer"
                                  >
                                    Reserve
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Similar Formulas */}
                    <div className="pt-6 border-t border-[#3F1B44]/10 space-y-4">
                      <h4 className="font-serif text-sm font-semibold text-[#2E1035]">
                        Same {getCategoryPlural(activeProduct.category)} in Different Brands
                      </h4>
                      <div 
                        className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory"
                        style={{ scrollbarWidth: "thin" }}
                      >
                        {getSimilarProducts(activeProduct, 8).map((prod) => (
                          <Link
                            key={prod.id}
                            href={`/brands?name=${prod.brand || "FACES"}`}
                            className="w-[150px] shrink-0 snap-start text-left p-3.5 rounded-2xl bg-white/40 hover:bg-white/80 border border-white/30 hover:border-gold-accent/30 transition-all duration-300 group cursor-pointer flex flex-col justify-between h-32"
                          >
                            <div>
                              {/* Brand Name - Primary */}
                              <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-[#2E1035] block mb-1 group-hover:text-gold-dark transition-colors">
                                {prod.brand || "FACES"}
                              </span>
                              {/* Product Name - Secondary */}
                              <h5 className="text-[9px] text-[#3F1B44]/70 line-clamp-2 leading-snug">
                                {prod.name}
                              </h5>
                            </div>
                            
                            {/* Bottom row with price and tiny circular product shot */}
                            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[#3F1B44]/5 w-full">
                              <span className="text-xs font-bold text-[#2E1035]">
                                {prod.price}
                              </span>
                              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#2E1035]/15 bg-white shrink-0">
                                <Image
                                  src={prod.image}
                                  alt={prod.name}
                                  fill
                                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                                  sizes="24px"
                                />
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

      {/* Footer */}
      <Footer />

      {/* Booking Form Lead Capture Modal */}
      <BookingModal />

      {/* Product Detail Modal */}
      <ProductDetailModal />

      {/* Floating social bubbles */}
      <SocialFloatingBubbles />
    </div>
  );
}
