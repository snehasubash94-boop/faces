"use client";

import { useLead } from "@/lead";
import { motion, AnimatePresence } from "motion/react";
import React, { useState, useEffect } from "react";
import { BRAND } from "@/content";
import Image from "next/image";
import { submitLead } from "@/app/actions/submit-lead";

export default function BookingModal() {
  const { products, isModalOpen, closeModal, isSubmitted, setSubmitted, initialMessage } = useLead();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    skinType: "",
    packageId: "",
    notes: ""
  });

  // Prefill packageId or notes based on clicked trigger
  useEffect(() => {
    if (isModalOpen) {
      setSubmitted(false);
      
      // Look for custom formula identifiers in trigger message
      let matchedId = products[0]?.id || "";
      products.forEach((service) => {
        if (initialMessage.toLowerCase().includes(service.name.toLowerCase())) {
          matchedId = service.id;
        }
      });

      setFormData((prev) => ({
        ...prev,
        name: "",
        phone: "",
        email: "",
        skinType: "",
        packageId: matchedId || prev.packageId,
        notes: initialMessage ? `Trigger Action: ${initialMessage}` : ""
      }));
    }
  }, [isModalOpen, initialMessage, setSubmitted, products]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Read the honeypot field
    const company = (e.target as any).company?.value || "";

    // Save lead to Turso database
    try {
      await submitLead({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        skinType: formData.skinType,
        packageId: formData.packageId,
        notes: formData.notes,
        company
      });
    } catch (error) {
      console.error("Database submission failed, proceeding to WhatsApp redirect:", error);
    }

    // Open WhatsApp Chat with pre-filled message details
    const productName = selectedProduct ? selectedProduct.name : "Custom Skincare Formula";
    const messageText = `Hello FACES! My name is ${formData.name}. I would like to request the skincare formula: "${productName}" (Size: ${selectedProduct?.size || "Standard"}). My skin type is: ${formData.skinType || "Not Specified"}. Phone: ${formData.phone}. Notes: ${formData.notes || "None"}`;
    const waUrl = `https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(messageText)}`;
    
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  const selectedProduct = products.find((service) => service.id === formData.packageId);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-[#2E1035]/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-xl glass-panel p-8 rounded-3xl overflow-hidden shadow-2xl border border-white/60"
          >
            {/* Background elements */}
            <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gold-mid/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-gold-accent/5 blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center mb-6 relative z-10">
              <div>
                <h3 className="font-serif text-3xl text-[#2E1035]">Request Skincare Formula</h3>
                <p className="text-xs text-[#3F1B44]/60 uppercase tracking-widest mt-1">
                  {BRAND.name} Booking Portal
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/40 hover:bg-white/70 border border-white/80 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5 text-[#2E1035]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content Switcher */}
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-4 relative z-10"
                >
                  {/* Honeypot field for bot prevention */}
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      name="company"
                      id="company"
                      tabIndex={-1}
                      autoComplete="off"
                      placeholder="Your Company"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="name">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="skinType">
                      Skin Type / Primary Concerns
                    </label>
                    <input
                      type="text"
                      name="skinType"
                      id="skinType"
                      required
                      value={formData.skinType}
                      onChange={handleChange}
                      placeholder="e.g. Dry, sensitive skin, fine lines"
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="packageId">
                      Select Preferred Formula
                    </label>
                    <div className="relative">
                      <select
                        name="packageId"
                        id="packageId"
                        value={formData.packageId}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors appearance-none cursor-pointer"
                      >
                        {products.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} ({service.price})
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold-dark">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Selected Product Preview Card */}
                  {selectedProduct && (
                    <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/40 border border-white/70">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/50 shrink-0 bg-black/5">
                        <Image
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[8px] uppercase font-bold tracking-wider text-gold-accent block">
                          Preview Formula
                        </span>
                        <h4 className="font-serif text-sm font-semibold text-[#2E1035]">
                          {selectedProduct.name}
                        </h4>
                        <p className="text-[11px] text-[#3F1B44]/70 leading-normal line-clamp-2">
                          {selectedProduct.description}
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3F1B44]/70 mb-1" htmlFor="notes">
                      Special Considerations / Allergies / Notes
                    </label>
                    <textarea
                      name="notes"
                      id="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Specify allergies, preferences, or special requests..."
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/85 text-sm focus:outline-none focus:border-gold-accent focus:ring-1 focus:ring-gold-accent transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 mt-2 rounded-full font-semibold text-white bg-gradient-to-r from-gold-dark via-gold-accent to-gold-mid shadow-glow-gold hover:shadow-glow-active active:scale-[0.99] transition-all duration-300 cursor-pointer text-center text-sm uppercase tracking-widest relative overflow-hidden"
                  >
                    <span className="relative z-10">Submit Request</span>
                    <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-10 relative z-10 space-y-6"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-gold-accent/10 border border-gold-mid/30 flex items-center justify-center shadow-glow-gold">
                    <svg className="w-10 h-10 text-gold-accent animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-[#2E1035]">Request Received</h4>
                    <p className="text-sm text-[#3F1B44]/70 max-w-sm mx-auto">
                      Thank you, <span className="font-semibold text-[#2E1035]">{formData.name}</span>. Our skincare experts are analyzing your profile configuration (<strong>{formData.skinType}</strong>) and will contact you shortly to confirm your custom routine.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={closeModal}
                      className="px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/50 border border-white/95 hover:bg-white/85 transition-all cursor-pointer text-[#2E1035]"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
