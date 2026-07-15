"use client";

import { BRAND, NAV_LINKS } from "@/content";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1E0623] text-white pt-20 pb-10 px-6 relative overflow-hidden">
      {/* Decorative ambient gold glow in footer corner */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-gold-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        {/* Brand Column */}
        <div className="space-y-4 md:col-span-2">
          <span className="font-serif text-2xl tracking-wider font-semibold block">
            {BRAND.logoText}
          </span>
          <p className="text-sm text-white/50 max-w-sm leading-relaxed">
            {BRAND.tagline}
          </p>
          <div className="pt-2 text-xs font-mono text-gold-accent">
            EST. 2026 — VEGAN & CRUELTY-FREE CERTIFIED
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold text-gold-accent mb-6">Navigation</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact/Concierge Column */}
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold text-gold-accent mb-6">Concierge</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li>{BRAND.contact.phone}</li>
            <li>{BRAND.contact.email}</li>
            <li className="pt-2 text-xs leading-normal">
              {BRAND.contact.address}
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright area */}
      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 gap-4">
        <div>
          &copy; {currentYear} {BRAND.name}. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <Link href="/admin" className="hover:text-white transition-colors text-[#D4AF37]">Admin Portal</Link>
        </div>
      </div>
    </footer>
  );
}
