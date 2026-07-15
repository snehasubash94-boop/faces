"use client";

import { useLead } from "@/lead";
import { HERO, BRAND, IMAGES } from "@/content";
import { motion } from "motion/react";
import Image from "next/image";

export default function Hero() {
  const { openModal } = useLead();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden bg-bg-sand">
      {/* Background Spotlight: Pink and Purple Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#FFF0F6_0%,#FDF2F8_50%,#F3E8FF_100%)] pointer-events-none" />

      {/* Decorative Mono Arch / Ring in the background */}
      <svg
        className="absolute right-0 md:right-[5%] bottom-10 md:bottom-20 w-[300px] h-[300px] text-gold-accent/10 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="100" cy="100" r="75" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* BACKGROUND 3D-STYLE SPHERES & BASES */}
      {/* Foreground Left Sphere (out of focus) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-16 -left-16 w-48 h-48 md:w-80 md:h-80 rounded-full pointer-events-none z-10 opacity-80"
        style={{
          background: "radial-gradient(circle at 35% 35%, #FFF5F7 0%, #EC4899 55%, #701A75 100%)",
          filter: "blur(4px)",
          boxShadow: "20px 30px 60px rgba(112, 26, 117, 0.12)"
        }}
      />

      {/* Midground Right Sphere resting on stone stand */}
      <div className="absolute right-[5%] bottom-[15%] w-36 h-36 md:w-44 md:h-44 pointer-events-none hidden md:block">
        {/* The Stand */}
        <div 
          className="absolute bottom-0 right-0 w-44 h-16 rounded-t-full bg-[#FAF5F8] border-t border-white/60"
          style={{ boxShadow: "inset 0 4px 10px rgba(255,255,255,0.8), 0 10px 30px rgba(112, 26, 117, 0.04)" }}
        />
        {/* The Sphere */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-16 left-6 w-28 h-28 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 35%, #FFF0F6 0%, #D946EF 55%, #581C87 100%)",
            boxShadow: "5px 15px 30px rgba(112, 26, 117, 0.1)"
          }}
        />
      </div>

      {/* Floating Small Sphere (top-left) */}
      <motion.div
        animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-10 h-10 md:w-14 md:h-14 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle at 35% 35%, #FFFFFF 0%, #FDF2F8 60%, #C084FC 100%)",
          boxShadow: "2px 8px 16px rgba(112, 26, 117, 0.08)"
        }}
      />

      {/* ORBITING GLASS PANELS */}
      <div className="absolute inset-0 max-w-6xl mx-auto pointer-events-none hidden lg:block">
        
        {/* Panel 1: Top Right - Mono Curve Panel */}
        <motion.div
          initial={{ opacity: 0, y: -40, rotate: 12 }}
          animate={{ opacity: 1, y: 0, rotate: 8 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute top-[18%] right-[12%] w-52 h-36 glass-panel rounded-2xl p-4 flex flex-col justify-between overflow-hidden shadow-lg animate-float"
        >
          {/* Pink/purple curve SVG inside */}
          <div className="absolute inset-0 flex items-center justify-center opacity-85">
            <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
              <path d="M-10,80 C30,75 60,30 110,25" stroke="#EC4899" strokeWidth="2.5" />
              <path d="M-10,88 C30,83 60,38 110,33" stroke="#D946EF" strokeWidth="1" opacity="0.5" />
            </svg>
          </div>
          <div className="relative z-10">
            <span className="text-[10px] uppercase tracking-widest text-[#3F1B44]/60 font-semibold">Hydration Level</span>
            <h5 className="font-serif text-lg text-mono-dark mt-1">98.4% Moisture</h5>
          </div>
          <p className="text-[9px] text-[#3F1B44]/60 relative z-10">Clinical dermatological moisture index.</p>
        </motion.div>

        {/* Panel 2: Center Left - Phone/Service Card (shows high-end product image) */}
        <motion.div
          initial={{ opacity: 0, x: -40, rotate: -15 }}
          animate={{ opacity: 1, x: 0, rotate: -8 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="absolute top-[28%] left-[8%] w-48 h-72 glass-panel rounded-3xl p-3 flex flex-col justify-between shadow-xl"
        >
          <div className="w-full h-40 relative rounded-2xl overflow-hidden border border-white/50">
            <Image
              src={IMAGES.heroBg}
              alt="Luxury Skin Elixir"
              fill
              className="object-cover"
              sizes="192px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E1035]/40 to-transparent" />
          </div>
          <div className="mt-2 space-y-1">
            <span className="text-[8px] uppercase tracking-widest text-mono-dark font-bold">Active Elixir</span>
            <h5 className="font-serif text-sm text-[#3F1B44]">Luminosity Serum</h5>
            <p className="text-[9px] text-[#3F1B44]/60 leading-normal">
              Concentrated botanical nutrients for deep moisture barrier protection.
            </p>
          </div>
        </motion.div>

        {/* Panel 3: Bottom Left - Speckled Granite Card with Pink/Purple Stripe */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: -5 }}
          transition={{ duration: 1.3, delay: 0.4 }}
          className="absolute bottom-[18%] left-[16%] w-56 h-36 glass-panel rounded-2xl p-4 flex flex-col justify-between overflow-hidden shadow-lg"
          style={{
            backgroundImage: "radial-gradient(rgba(112, 26, 117, 0.08) 1px, transparent 1px)",
            backgroundSize: "8px 8px"
          }}
        >
          {/* Pink/purple curve SVG */}
          <div className="absolute inset-0 flex items-center justify-center opacity-85">
            <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" preserveAspectRatio="none">
              <path d="M-10,50 C40,48 50,75 110,65" stroke="#EC4899" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="relative z-10">
            <span className="text-[9px] uppercase tracking-widest text-[#3F1B44]/60 font-semibold">Toxin Level</span>
            <h5 className="font-serif text-base text-[#3F1B44] mt-1">Zero Synthetic Toxins</h5>
          </div>
          <span className="text-[10px] font-mono text-mono-dark relative z-10">100% Organic</span>
        </motion.div>

        {/* Panel 4: Bottom Right - Pink Wired lines Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 10 }}
          animate={{ opacity: 1, y: 0, rotate: 6 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute bottom-[20%] right-[14%] w-60 h-44 glass-panel rounded-3xl p-4 flex flex-col justify-between overflow-hidden shadow-xl"
        >
          {/* Wireframe grids */}
          <div className="absolute inset-0 opacity-40">
            <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
              <line x1="10" y1="0" x2="10" y2="100" stroke="#EC4899" strokeWidth="0.5" />
              <line x1="30" y1="0" x2="30" y2="100" stroke="#EC4899" strokeWidth="0.5" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#EC4899" strokeWidth="0.5" />
              <line x1="70" y1="0" x2="70" y2="100" stroke="#EC4899" strokeWidth="0.5" />
              <line x1="90" y1="0" x2="90" y2="100" stroke="#EC4899" strokeWidth="0.5" />
              <path d="M-10,30 C30,40 70,10 110,35" stroke="#D946EF" strokeWidth="2" />
            </svg>
          </div>
          <div className="relative z-10">
            <span className="text-[9px] uppercase tracking-widest text-mono-dark font-bold">Analysis</span>
            <h5 className="font-serif text-sm text-[#3F1B44] mt-1">Dermal Barrier Scan</h5>
          </div>
          <p className="text-[9px] text-[#3F1B44]/60 leading-relaxed relative z-10">
            Multi-spectral imaging scans cell layers to calibrate active peptide concentration.
          </p>
        </motion.div>

      </div>

      {/* CENTRAL HERO CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-2xl w-full glass-panel px-8 py-12 md:px-12 md:py-16 rounded-[40px] text-center shadow-2xl border border-white/60 z-20"
      >
        {/* Glow point behind the card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gold-accent/10 blur-3xl pointer-events-none" />

        {/* Small mono locator dot */}
        <div className="absolute top-6 right-8 w-3 h-3 rounded-full border border-gold-mid flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-gold-accent" />
        </div>

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-block px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-[#701A75] bg-white/60 border border-white/90 shadow-sm uppercase mb-6"
        >
          {HERO.badge}
        </motion.span>

        {/* Brand Name: faces */}
        <h1 className="font-serif text-5xl md:text-7xl text-[#2E1035] tracking-widest leading-[1.1] mb-6 lowercase">
          {BRAND.name}
        </h1>

        {/* Value Proposition Description */}
        <p className="text-sm md:text-base text-[#3F1B44]/80 max-w-lg mx-auto font-sans leading-relaxed mb-10 font-normal">
          {HERO.subtitle}
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Main glowing booking button */}
          <button
            onClick={() => openModal("Hello FACES! I'd like to shop the luxury skincare collection.")}
            className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-gold-dark via-gold-accent to-gold-mid shadow-glow-gold hover:shadow-glow-active hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer text-xs uppercase tracking-widest relative overflow-hidden"
          >
            <span className="relative z-10">{HERO.ctaPrimary}</span>
            <span className="absolute inset-0 bg-white/15 opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </button>

          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest text-[#3F1B44]/80 hover:text-[#3F1B44] bg-white/40 hover:bg-white/70 border border-white/70 shadow-sm hover:shadow transition-all duration-300 text-center"
          >
            {HERO.ctaSecondary}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
