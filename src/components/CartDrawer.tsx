"use client";

import { useLead } from "@/lead";
import { motion, AnimatePresence } from "motion/react";
import { useEffect } from "react";
import Image from "next/image";

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, updateCartQuantity, removeFromCart, openModal } = useLead();

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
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
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  // Calculate total items and subtotal
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const priceNum = parseFloat(item.price.replace("$", ""));
    return sum + (priceNum * item.quantity);
  }, 0);

  const handleCheckout = () => {
    setCartOpen(false);
    
    // Format cart details to prefill the preorder modal
    const itemsList = cart
      .map((item) => `- ${item.quantity}x ${item.name} (${item.brand}) [${item.price} each]`)
      .join("\n");
      
    const message = `Hello FACES! I'd like to place a pre-order request for the following items:\n\n${itemsList}\n\nSubtotal: $${subtotal.toFixed(2)}`;
    
    setTimeout(() => {
      openModal(message);
    }, 400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        
        {/* Dark backdrop blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-[#2E1035]/40 backdrop-blur-sm"
        />

        {/* Drawer Container */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative w-full max-w-md h-full bg-[#1E0623] border-l border-white/10 shadow-2xl flex flex-col z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-white">Your Cart</h3>
              <p className="text-[10px] text-[#D4AF37] uppercase tracking-wider font-semibold mt-0.5">
                {totalItems} {totalItems === 1 ? "item" : "items"} selected
              </p>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items List */}
          <div 
            data-lenis-prevent
            className="flex-grow overflow-y-auto p-6 space-y-4 scrollbar-thin"
          >
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/30">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">Your cart is empty</h4>
                  <p className="text-xs text-white/40 mt-1 max-w-[200px] mx-auto leading-normal">
                    Explore our botanical cosmetic collection to add formulas.
                  </p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#2E1035] bg-white hover:bg-[#D4AF37] transition-all cursor-pointer font-bold"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 p-3 rounded-2xl bg-white/[0.02] border border-white/5 items-center justify-between"
                >
                  {/* Item Image */}
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 bg-black/10 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow space-y-1 text-left min-w-0">
                    <span className="text-[9px] uppercase font-bold text-[#D4AF37] tracking-wider font-sans block">
                      {item.brand}
                    </span>
                    <h4 className="text-xs font-semibold text-white truncate pr-2">
                      {item.name}
                    </h4>
                    <div className="text-xs font-bold text-white/80">
                      {item.price}
                    </div>
                  </div>

                  {/* Quantity & Delete Controls */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/30 hover:text-red-400 p-1 transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>

                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-white/50 hover:text-white hover:bg-white/5 transition-colors cursor-pointer font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-semibold text-white min-w-[20px] text-center font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-white/50 hover:text-white hover:bg-white/5 transition-colors cursor-pointer font-bold text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Info */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/5 space-y-4 bg-white/[0.01]">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50 font-medium">Subtotal</span>
                <span className="font-serif text-lg font-bold text-white">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-white/30 leading-normal text-left">
                * Pre-orders request formulation reservations and boutique checkout coordination.
              </p>
              
              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-widest text-[#2E1035] bg-white hover:bg-[#D4AF37] hover:shadow-glow transition-all cursor-pointer flex items-center justify-center gap-2 font-bold"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Secure Checkout Request
              </button>
            </div>
          )}

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
