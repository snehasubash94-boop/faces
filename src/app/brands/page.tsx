"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import CartDrawer from "@/components/CartDrawer";
import SocialFloatingBubbles from "@/components/SocialFloatingBubbles";
import { useLead } from "@/lead";

function BrandCollectionContent() {
  const searchParams = useSearchParams();
  const brandName = searchParams.get("name") || "Chanel";
  const { products: allProducts, addToCart, openProductDetail } = useLead();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    // Filter live product details matching the brand (case-insensitive)
    const filtered = allProducts.filter(
      (p) => p.brand?.toLowerCase() === brandName.toLowerCase()
    );
    setProducts(filtered);
  }, [brandName, allProducts]);

  // Premium background quotes/descriptions depending on brand
  const getBrandSlogan = (brand: string) => {
    switch (brand.toLowerCase()) {
      case "insite":
        return "Advanced molecular skincare and high-performance cosmetics crafted for absolute radiance.";
      case "chanel":
        return "Ultimate French refinement, where botanical luxury meets high-performance active lipids.";
      case "dior":
        return "Pioneering botanical beauty science, infusing cells with pure life-force and absolute radiance.";
      case "clinique":
        return "Dermatologist-developed solutions, clinically driven formulas to cultivate skin purity.";
      case "mac":
        return "Professional beauty formulations designed for flawless coverage and long-wearing pigment lock.";
      case "laneige":
        return "Deep moisture experts, delivering micro-hyaluronic water barrier restoration.";
      case "ysl":
        return "Audacious luxury aesthetics, igniting gold radiance and ultimate velvet comfort.";
      case "fenty beauty":
        return "Explosive multi-dimensional shine and shade-inclusive formulas made for everyone.";
      default:
        return "High-performance cosmetics and advanced molecular science.";
    }
  };
  return (
    <div className="flex-grow flex flex-col justify-between">

      {/* Hero Header */}
      <div className="pt-32 pb-16 px-6 md:px-12 text-center max-w-4xl mx-auto space-y-4">
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#E5809E]">
          Brand Showcase Collection
        </span>
        <h1 className="font-serif text-4xl md:text-6xl font-semibold uppercase tracking-wider text-[#2E1035]">
          {brandName}
        </h1>
        <p className="text-xs md:text-sm text-[#3F1B44]/70 leading-relaxed font-sans max-w-2xl mx-auto italic">
          &ldquo;{getBrandSlogan(brandName)}&rdquo;
        </p>
      </div>

      {/* Grid List */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-6 md:px-12 pb-24 text-left">
        {products.length === 0 ? (
          <div className="text-center py-16 space-y-4 bg-white/60 border border-pink-100 rounded-3xl p-6">
            <p className="text-sm text-[#3F1B44]/55">
              No beauty formulas found under the brand &ldquo;{brandName}&rdquo;.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-2.5 rounded-full bg-[#2E1035] text-white hover:bg-[#E5809E] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Return Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="backdrop-blur-md bg-white/70 border border-pink-100 p-5 rounded-3xl flex flex-col justify-between hover:border-pink-300 hover:shadow-[0_8px_30px_rgb(255,192,203,0.25)] transition-all duration-300 group"
              >
                <div>
                  {/* Image */}
                  <div
                    onClick={() => openProductDetail(product.id)}
                    className="relative w-full h-48 rounded-2xl overflow-hidden border border-pink-100 bg-pink-50 mb-4 cursor-pointer"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 350px"
                    />
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2 mb-4">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#E5809E]">
                      {product.category}
                    </span>
                    <h3
                      onClick={() => openProductDetail(product.id)}
                      className="font-serif text-lg font-semibold text-[#2E1035] leading-tight cursor-pointer hover:text-[#E5809E] transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#3F1B44]/70 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div>
                  {/* Details and Price */}
                  <div className="flex justify-between items-baseline py-2 border-t border-pink-100/50 mb-4">
                    <span className="text-lg font-serif font-bold text-[#2E1035]">
                      {product.price}
                    </span>
                    <span className="text-[10px] text-[#3F1B44]/50 font-mono">
                      {product.size}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-grow py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest bg-[#E5809E] hover:bg-[#D06C8A] text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer font-bold"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      Add to Cart
                    </button>

                    <button
                      onClick={() => openProductDetail(product.id)}
                      className="px-3.5 py-2.5 rounded-full bg-white border border-pink-200 text-[#2E1035] hover:bg-pink-50 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="View Details"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default function BrandCollectionPage() {
  return (
    <div className="min-h-screen bg-[#FFF5F7] relative overflow-hidden flex flex-col justify-between text-[#2E1035]">
      {/* Background radial gradient decoration (White & Pink Theme) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-[#FFD1DC]/40 blur-[100px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-pink-100/50 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col justify-between min-h-screen">
        <Navbar />
        <Suspense fallback={
          <div className="flex-grow flex items-center justify-center py-32">
            <p className="text-xs uppercase tracking-widest animate-pulse text-[#E5809E]">Loading Brand Sanctuary...</p>
          </div>
        }>
          <BrandCollectionContent />
        </Suspense>
        <Footer />
      </div>

      <BookingModal />
      <ProductDetailModal />
      <CartDrawer />
      <SocialFloatingBubbles />
    </div>
  );
}
