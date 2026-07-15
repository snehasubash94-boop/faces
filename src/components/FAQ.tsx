"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/content";
import { motion, AnimatePresence } from "motion/react";
import Reveal from "@/components/Reveal";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="glass-panel rounded-[24px] overflow-hidden border border-white/60 hover:border-gold-accent/30 transition-all duration-300">
      <button
        onClick={onToggle}
        className="w-full text-left px-6 py-5 md:px-8 md:py-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
      >
        <span className="font-serif text-base md:text-lg text-[#2E1035] leading-tight">
          {question}
        </span>
        <div
          className={`w-8 h-8 rounded-full bg-white/70 border border-white/90 flex items-center justify-center shrink-0 shadow-sm transition-all duration-500 ${
            isOpen ? "bg-gold-accent text-white border-gold-accent" : "text-[#2E1035]/60"
          }`}
        >
          <svg
            className={`w-3.5 h-3.5 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 text-xs md:text-sm text-[#3F1B44]/75 leading-relaxed font-sans border-t border-[#3F1B44]/5">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 relative overflow-hidden bg-bg-warm/50">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gold-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <span className="text-[10px] font-bold tracking-widest text-gold-dark uppercase bg-white/60 px-4 py-1.5 rounded-full border border-white/80 shadow-sm inline-block mb-4">
              BEAUTY INQUIRIES
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl text-[#2E1035] tracking-tight mt-2">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm md:text-base text-[#3F1B44]/75 mt-4 leading-relaxed font-sans">
              Find answers to common inquiries regarding our botanical formulations, skin compatibility, and shipping details.
            </p>
          </Reveal>
        </div>

        {/* Accordions list */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <Reveal key={index} delay={0.05 * index}>
              <AccordionItem
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
