"use client";

import { useLead } from "@/lead";
import { BRAND, NAV_LINKS } from "@/content";
import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const { products, openModal, openProductDetail, activeProductDetailId, cart, setCartOpen, isCartOpen } = useLead();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [isBrandDropdownOpen, setIsBrandDropdownOpen] = useState(false);
  const [isPriceDropdownOpen, setIsPriceDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close search on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setSearchQuery("");
        setSelectedBrand(null);
        setPriceFilter("all");
        setIsBrandDropdownOpen(false);
        setIsPriceDropdownOpen(false);
      }
    }
    if (isSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Auto focus search box
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSearchOpen]);

  // Lock background scroll when search is open
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = "hidden";
      if (typeof window !== "undefined") {
        (window as any).lenis?.stop();
      }
    } else if (!activeProductDetailId) {
      document.body.style.overflow = "";
      if (typeof window !== "undefined") {
        (window as any).lenis?.start();
      }
    }
    return () => {
      if (!activeProductDetailId) {
        document.body.style.overflow = "";
        if (typeof window !== "undefined") {
          (window as any).lenis?.start();
        }
      }
    };
  }, [isSearchOpen, activeProductDetailId]);

  // Get all unique brands dynamically
  const uniqueBrands = Array.from(
    new Set(
      products
        .map((p) => p.brand)
        .filter((b): b is string => !!b)
    )
  ).sort();

  // Handle live search filter, brand filtering, and price sorting/filtering
  const rawFiltered = products.filter((product) => {
    // 1. Search Query filter
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = !query || 
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      (product.brand && product.brand.toLowerCase().includes(query));

    // 2. Brand filter
    const matchesBrand = !selectedBrand || product.brand === selectedBrand;

    // 3. Price range filter
    let matchesPrice = true;
    const priceNum = parseFloat(product.price.replace(/[^0-9.]/g, ""));
    if (priceFilter === "under-50") {
      matchesPrice = priceNum < 50;
    } else if (priceFilter === "50-100") {
      matchesPrice = priceNum >= 50 && priceNum <= 100;
    } else if (priceFilter === "over-100") {
      matchesPrice = priceNum > 100;
    }

    return matchesQuery && matchesBrand && matchesPrice;
  });

  // Apply sorting if applicable
  const filteredProducts = (() => {
    if (priceFilter === "low-to-high") {
      return [...rawFiltered].sort((a, b) => {
        const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ""));
        const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ""));
        return priceA - priceB;
      });
    } else if (priceFilter === "high-to-low") {
      return [...rawFiltered].sort((a, b) => {
        const priceA = parseFloat(a.price.replace(/[^0-9.]/g, ""));
        const priceB = parseFloat(b.price.replace(/[^0-9.]/g, ""));
        return priceB - priceA;
      });
    }
    return rawFiltered;
  })();

  const handleProductSelect = (productId: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    setSelectedBrand(null);
    setPriceFilter("all");
    setIsBrandDropdownOpen(false);
    setIsPriceDropdownOpen(false);
    openProductDetail(productId);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-5">
      <div className="max-w-6xl mx-auto relative" ref={dropdownRef}>
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-full px-8 py-3 flex items-center justify-between shadow-sm relative z-40"
        >
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif text-lg tracking-wider font-semibold text-[#2E1035] group-hover:text-gold-accent transition-colors">
              {BRAND.logoText}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-pulse" />
          </Link>

          {/* Center: Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-widest text-[#3F1B44]/70 hover:text-[#2E1035] font-medium transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (isSearchOpen) {
                  setSearchQuery("");
                  setSelectedBrand(null);
                  setPriceFilter("all");
                  setIsBrandDropdownOpen(false);
                  setIsPriceDropdownOpen(false);
                }
                setIsSearchOpen(!isSearchOpen);
              }}
              className={`transition-colors p-1 cursor-pointer ${
                isSearchOpen ? "text-gold-accent" : "text-[#3F1B44]/60 hover:text-[#2E1035]"
              }`}
              aria-label="Toggle Search"
            >
              <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Shopping Cart Icon Button */}
            <button
              onClick={() => setCartOpen(!isCartOpen)}
              className={`transition-colors p-1 cursor-pointer relative ${
                isCartOpen ? "text-gold-accent" : "text-[#3F1B44]/60 hover:text-[#2E1035]"
              }`}
              aria-label="Toggle Cart"
            >
              <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cart.reduce((sum, item) => sum + item.quantity, 0) > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-accent text-[#1B0A1E] text-[8px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
            
            <button
              onClick={openModal}
              className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-[#3F1B44] bg-white hover:bg-[#2E1035] hover:text-white border border-[#3F1B44]/10 shadow-sm transition-all duration-300 cursor-pointer"
            >
              Pre-Order
            </button>
          </div>
        </motion.nav>

        {/* Dynamic Search Dropdown Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-[115%] left-0 right-0 w-full bg-[#FAF5F8] rounded-[32px] p-6 shadow-2xl border border-[#2E1035]/15 z-30 overflow-visible"
            >
              {/* Input Area */}
              <div className="relative flex items-center border-b border-[#2E1035]/10 pb-4 mb-5">
                <svg className="absolute left-3 w-5 h-5 text-[#2E1035]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search skincare collections, peptides, serums..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/40 border border-white/80 focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors text-sm text-[#2E1035] font-sans"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedBrand(null);
                      setPriceFilter("all");
                    }}
                    className="absolute right-3 p-1 rounded-full hover:bg-[#2E1035]/5 text-[#2E1035]/40 hover:text-[#2E1035] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Filters Bar */}
              <div className="flex flex-wrap gap-3 items-center mb-5 relative z-40">
                {/* Brand Filter */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setIsBrandDropdownOpen(!isBrandDropdownOpen);
                      setIsPriceDropdownOpen(false);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer shadow-sm flex items-center gap-1.5 ${
                      selectedBrand 
                        ? "bg-[#2E1035] text-white border-transparent" 
                        : "bg-white border-[#2E1035]/10 hover:border-gold-accent hover:bg-gold-accent/5 text-[#2E1035]"
                    }`}
                  >
                    <span>Brand: {selectedBrand || "All"}</span>
                    <svg className={`w-3 h-3 transition-transform ${isBrandDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {isBrandDropdownOpen && (
                    <div className="absolute top-[115%] left-0 w-48 bg-white border border-[#2E1035]/15 rounded-2xl p-2 shadow-xl z-50 max-h-60 overflow-y-auto scrollbar-thin">
                      <button
                        onClick={() => {
                          setSelectedBrand(null);
                          setIsBrandDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                          !selectedBrand ? "bg-gold-accent/10 text-gold-dark font-bold" : "text-[#2E1035] hover:bg-[#2E1035]/5"
                        }`}
                      >
                        All Brands
                      </button>
                      {uniqueBrands.map((brand) => (
                        <button
                          key={brand}
                          onClick={() => {
                            setSelectedBrand(brand);
                            setIsBrandDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors ${
                            selectedBrand === brand ? "bg-gold-accent/10 text-gold-dark font-bold" : "text-[#2E1035] hover:bg-[#2E1035]/5"
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price Filter */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setIsPriceDropdownOpen(!isPriceDropdownOpen);
                      setIsBrandDropdownOpen(false);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer shadow-sm flex items-center gap-1.5 ${
                      priceFilter !== "all" 
                        ? "bg-[#2E1035] text-white border-transparent" 
                        : "bg-white border-[#2E1035]/10 hover:border-gold-accent hover:bg-gold-accent/5 text-[#2E1035]"
                    }`}
                  >
                    <span>
                      {priceFilter === "all" ? "Price: All" :
                       priceFilter === "under-50" ? "Price: Under $50" :
                       priceFilter === "50-100" ? "Price: $50 - $100" :
                       priceFilter === "over-100" ? "Price: Over $100" :
                       priceFilter === "low-to-high" ? "Sort: Low to High" :
                       priceFilter === "high-to-low" ? "Sort: High to Low" : "Price"}
                    </span>
                    <svg className={`w-3 h-3 transition-transform ${isPriceDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isPriceDropdownOpen && (
                    <div className="absolute top-[115%] left-0 w-48 bg-white border border-[#2E1035]/15 rounded-2xl p-2 shadow-xl z-50">
                      <div className="text-[9px] font-bold text-[#3F1B44]/55 px-3 py-1 uppercase tracking-wider border-b border-[#2E1035]/5 mb-1">
                        Filter Range
                      </div>
                      {[
                        { id: "all", label: "All Prices" },
                        { id: "under-50", label: "Under $50" },
                        { id: "50-100", label: "$50 - $100" },
                        { id: "over-100", label: "Over $100" }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setPriceFilter(opt.id);
                            setIsPriceDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-xl text-xs transition-colors ${
                            priceFilter === opt.id ? "bg-gold-accent/10 text-gold-dark font-bold" : "text-[#2E1035] hover:bg-[#2E1035]/5"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}

                      <div className="text-[9px] font-bold text-[#3F1B44]/55 px-3 py-1 uppercase tracking-wider border-y border-[#2E1035]/5 my-1 pt-2">
                        Sort Order
                      </div>
                      {[
                        { id: "low-to-high", label: "Price: Low to High" },
                        { id: "high-to-low", label: "Price: High to Low" }
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setPriceFilter(opt.id);
                            setIsPriceDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-xl text-xs transition-colors ${
                            priceFilter === opt.id ? "bg-gold-accent/10 text-gold-dark font-bold" : "text-[#2E1035] hover:bg-[#2E1035]/5"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Reset Filters */}
                {(selectedBrand || priceFilter !== "all") && (
                  <button
                    onClick={() => {
                      setSelectedBrand(null);
                      setPriceFilter("all");
                    }}
                    className="text-xs text-gold-accent hover:text-gold-dark font-semibold hover:underline cursor-pointer"
                  >
                    Clear Filters
                  </button>
                )}
              </div>

              {/* Search Suggestions (if empty input) */}
              {!searchQuery && (
                <div className="mb-4">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#3F1B44]/50 block mb-2">
                    Trending Collections
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {["Serum", "Peptide", "Moisturizer", "Botanical Oil", "Brightening"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3.5 py-1.5 rounded-full text-xs bg-white/40 hover:bg-gold-accent/15 hover:text-gold-dark hover:border-gold-accent/30 border border-[#3F1B44]/10 transition-all cursor-pointer text-[#3F1B44]/75"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Product Matches List */}
              <div 
                data-lenis-prevent
                className="max-h-[300px] overflow-y-auto pr-1 space-y-3 scrollbar-thin"
              >
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#3F1B44]/50 block mb-1">
                  Product Catalog ({filteredProducts.length})
                </span>
                
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductSelect(product.id)}
                      className="group flex items-center justify-between p-3 rounded-2xl bg-white/45 hover:bg-white/90 border border-white/40 hover:border-gold-accent/20 hover:shadow-sm transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        {/* Thumbnail */}
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/50 shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="48px"
                          />
                        </div>
                        {/* Text details */}
                        <div className="space-y-0.5 max-w-[280px] sm:max-w-[420px]">
                          <span className="text-[9px] uppercase font-bold tracking-wider text-gold-accent block">
                            {product.category}
                          </span>
                          <h4 className="font-serif text-sm font-semibold text-[#2E1035] group-hover:text-gold-dark transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-[11px] text-[#3F1B44]/60 leading-normal truncate">
                            {product.description}
                          </p>
                        </div>
                      </div>

                      {/* Pricing and Action */}
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-serif text-sm font-bold text-[#2E1035]">
                          {product.price}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleProductSelect(product.id);
                          }}
                          className="px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white bg-gold-accent group-hover:bg-gold-dark shadow-sm transition-all cursor-pointer"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-xs text-[#3F1B44]/60">
                      No beauty formulas found matching &ldquo;<span className="font-semibold">{searchQuery}</span>&rdquo;
                    </p>
                    <button
                      onClick={() => setSearchQuery("")}
                      className="mt-2 text-xs font-semibold text-gold-accent hover:underline"
                    >
                      Clear search query
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
