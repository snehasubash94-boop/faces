"use client";

import { PROCESS_STEPS } from "@/content";
import Reveal from "@/components/Reveal";

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 relative overflow-hidden bg-bg-warm/50">
      {/* Decorative SVG curves in the background */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none">
          <path
            d="M-100,200 C300,100 800,600 1600,400"
            stroke="var(--color-gold-accent)"
            strokeWidth="0.5"
            strokeDasharray="10 15"
          />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Reveal>
            <span className="text-[10px] font-bold tracking-widest text-gold-dark uppercase bg-white/60 px-4 py-1.5 rounded-full border border-white/80 shadow-sm inline-block mb-4">
              THE BEAUTY RITUAL
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-[#2E1035] tracking-tight mt-2">
              Our Skincare Ritual
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm md:text-base text-[#3F1B44]/75 mt-4 leading-relaxed font-sans">
              A scientific, multi-phase formulation protocol designed to nourish, balance, and illuminate your skin.
            </p>
          </Reveal>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.step} delay={0.1 * index} className="relative group">
              {/* Card Container */}
              <div className="glass-panel h-full rounded-[30px] p-8 transition-all duration-500 hover:bg-white hover:border-gold-accent/40 hover:shadow-glow-gold flex flex-col justify-between relative overflow-hidden">
                {/* Large Background Step Number */}
                <div className="absolute -right-6 -bottom-8 font-serif text-[120px] font-bold text-[#3F1B44]/5 select-none transition-colors duration-500 group-hover:text-gold-accent/10">
                  {step.step}
                </div>

                <div>
                  {/* Step Badge */}
                  <div className="w-10 h-10 rounded-full bg-white/80 border border-white/90 flex items-center justify-center font-mono text-xs font-semibold text-gold-dark mb-8 shadow-sm group-hover:bg-gold-accent group-hover:text-white group-hover:border-gold-accent transition-all duration-500">
                    {step.step}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl text-[#2E1035] mb-3 group-hover:text-gold-dark transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#3F1B44]/70 leading-relaxed pr-4 relative z-10">
                    {step.description}
                  </p>
                </div>
                
                {/* Simple spacer or line */}
                <div className="w-8 h-0.5 bg-gold-accent/20 mt-8 group-hover:w-16 group-hover:bg-gold-accent/60 transition-all duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
