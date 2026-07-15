"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { SHOWCASE_ITEMS } from "@/content";
import Reveal from "@/components/Reveal";
import { motion, AnimatePresence } from "motion/react";

// Five slides displaying one picture at a time with smooth automatic crossfade transitions
const SHIELD_SLIDES = [
  {
    title: "The Luminosity Serum",
    subtitle: "Deeply hydrates and unlocks a natural, glass-like skin glow.",
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=1200",
    label: "Formula 01 // Luminosity"
  },
  {
    title: "The Peptide Sculpting Cream",
    subtitle: "A rich, whipped cream formulated to firm, lift, and boost cell elasticity.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=1200", // Aesthetic pink cream jar
    label: "Formula 02 // Sculpting"
  },
  {
    title: "The Botanical Renewal Oil",
    subtitle: "Antioxidant-rich organic oils to soothe irritation and seal the moisture barrier.",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=1200",
    label: "Formula 03 // Renewal"
  },
  {
    title: "Vitamin C Brightening Booster",
    subtitle: "Clinical-grade antioxidants to target hyperpigmentation and even out tone.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=1200", // Vitamin C amber dropper
    label: "Formula 04 // Tone Correction"
  },
  {
    title: "Clarifying Hydro-Treatment",
    subtitle: "Cleanses pores and balances moisture levels for refined skin texture.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=1200",
    label: "Formula 05 // Clarifying"
  }
];

export default function Showcase() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const activeSlide = SHIELD_SLIDES[currentSlide];

  // Slideshow automatic skip interval (every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SHIELD_SLIDES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="showcase" className="py-28 px-6 relative overflow-hidden bg-[#2E1035] text-white">
      {/* Background ambient gold glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gold-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gold-mid/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Reveal>
            <span className="text-[10px] font-bold tracking-widest text-gold-accent uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/10 shadow-sm inline-block mb-4">
              CLINICAL ARCHIVES
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-tight mt-2">
              The Radiance Gallery
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm md:text-base text-white/60 mt-4 leading-relaxed font-sans">
              Witness the transformative power of FACES active formulations through our clinical studies and real results.
            </p>
          </Reveal>
        </div>

        {/* Automatic Skincare Slideshow (Single Image per Slide) */}
        <Reveal className="mb-24">
          <div className="max-w-4xl mx-auto glass-panel-dark p-5 md:p-8 rounded-[40px] border border-white/10 shadow-2xl relative">
            {/* Auto-updating header */}
            <div className="text-center mb-8 min-h-[76px] flex flex-col justify-center">
              <h4 className="font-serif text-2xl text-white transition-all duration-500">
                {activeSlide.title}
              </h4>
              <p className="text-xs text-gold-accent mt-1.5 uppercase tracking-wider font-semibold transition-all duration-500">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* Slider Container */}
            <div className="relative w-full h-[320px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 900px"
                    priority
                  />
                  {/* Subtle dark overlay gradient for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  
                  {/* Slide Label */}
                  <div className="absolute bottom-5 right-5 z-20 px-4 py-2 rounded-xl bg-gold-dark/80 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest text-white border border-gold-accent/20 shadow-glow-gold">
                    {activeSlide.label}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Pagination Dots */}
            <div className="flex items-center justify-center gap-2.5 mt-8">
              {SHIELD_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === currentSlide
                      ? "bg-gold-accent w-6 shadow-glow-gold"
                      : "bg-white/20 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Gallery Projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SHOWCASE_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={0.1 * index}>
              <div className="glass-panel-dark group rounded-[32px] overflow-hidden h-full flex flex-col justify-between border border-white/5 hover:border-gold-accent/30 hover:shadow-glow-gold transition-all duration-500">
                <div>
                  {/* Project Image Container - FULL BLEED at the top of the card */}
                  <div className="relative w-full h-[250px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E1035]/60 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                  </div>

                  {/* Title & Metadata */}
                  <div className="p-7 md:p-8 space-y-3">
                    <span className="text-[10px] font-bold tracking-wider text-gold-accent uppercase font-mono block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-2xl text-white group-hover:text-gold-light transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed font-sans mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="p-7 md:p-8 pt-0 border-t border-white/5 mt-4 flex items-center justify-between text-[9px] font-bold font-mono tracking-widest text-white/40 uppercase">
                  <span>Standard: Clinical Study</span>
                  <span className="text-gold-accent">Clinically Proven</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
