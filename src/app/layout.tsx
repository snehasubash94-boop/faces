import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LeadProvider } from "@/lead";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "faces | Luxury Skincare & Botanical Cosmetics",
  description: "Clinically proven, botanically driven skincare formulated to illuminate your natural complexion. Explore our collection of premium serums, creams, and oils.",
  keywords: ["luxury skincare", "botanical cosmetics", "active serum", "peptide cream", "faces skincare", "natural beauty"],
  authors: [{ name: "faces team" }],
  openGraph: {
    title: "faces | Luxury Skincare & Botanical Cosmetics",
    description: "Clinically proven, botanically driven skincare formulated to illuminate your natural complexion.",
    type: "website",
    locale: "en_US",
    siteName: "faces",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-bg-sand text-[#2F2D29]">
        <LeadProvider>
          {children}
        </LeadProvider>
      </body>
    </html>
  );
}
