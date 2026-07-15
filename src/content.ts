// Single source of truth for all content, copy, themes, and image references.

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}

export const BRAND = {
  name: "faces",
  tagline: "Luxury Skincare & Botanical Cosmetics",
  logoText: "F A C E S",
  contact: {
    phone: "+1 (555) 890-FACE",
    whatsapp: "919995175417",
    email: "concierge@facesbeauty.com",
    address: "742 Luxe Blvd, Suite 100, Beverly Hills, CA",
    hours: "Mon - Sat: 9:00 AM - 7:00 PM"
  }
};

export const NAV_LINKS: NavLink[] = [
  { label: "The Collection", href: "/#services" },
  { label: "The Ritual", href: "/#process" },
  { label: "Showcase", href: "/#showcase" },
  { label: "FAQ", href: "/#faq" },
  { label: "Boutiques", href: "/stores" }
];

export const IMAGES = {
  spotlight: "/spotlight.jpg",
  heroBg: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=2000", // Cream smear texture
  detailing1: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", // Serum dropper close-up
  detailing2: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800", // Cream textures
  detailing3: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800"  // Botanical ingredients
};

export const HERO = {
  badge: "CLINICALLY PROVEN • BOTANICALLY DRIVEN",
  title: "faces",
  subtitle: "Experience high-performance skincare formulated to illuminate your natural complexion. Cultivating radiance through advanced molecular science and active botanicals.",
  ctaPrimary: "Shop the Collection",
  ctaSecondary: "Explore Rituals"
};

export const SERVICES: ServiceItem[] = [
  {
    id: "luminosity-serum",
    name: "Luminosity Active Serum",
    description: "A multi-correctional elixir designed to restore deep hydration, target uneven tone, and ignite a radiant, youthful glow.",
    price: "$120",
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800",
    features: ["Pure Hyaluronic Acid complex", "15% stabilized Vitamin C", "Ferulic acid & Vitamin E booster", "Organic rosewater base infusion"]
  },
  {
    id: "sculpting-cream",
    name: "Sculpting Peptide Cream",
    description: "A rich, whipped moisturizing cream that firms, lifts, and restores skin elasticity using high-potency bio-peptides.",
    price: "$145",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800",
    features: ["Multi-peptide restructuring blend", "Ceramide NP barrier support", "Squalane & Shea butter infusion", "24-hour hydration lock"]
  },
  {
    id: "renewal-oil",
    name: "Botanical Renewal Oil",
    description: "A lightweight, fast-absorbing face oil packed with antioxidant-rich botanical seed oils to nourish and soothe.",
    price: "$95",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800",
    features: ["Cold-pressed Rosehip & Jojoba oil", "Squalane & Bakuchiol blend", "Soothing Jasmine absolute essence", "Non-comedogenic botanical formula"]
  },
  {
    id: "vitaminc-booster",
    name: "Vitamin C Brightening Booster",
    description: "A high-potency antioxidant serum formulated to target hyperpigmentation, brighten dark spots, and reveal a luminous complexion.",
    price: "$110",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800",
    features: ["20% stabilized L-Ascorbic Acid", "Ferulic acid & Vitamin E synergy", "Hyaluronic acid hydration base", "pH-balanced active formula"]
  },
  {
    id: "clarifying-treatment",
    name: "Clarifying Hydro-Treatment",
    description: "A pore-refining lightweight cream that balances sebum production, refines skin texture, and locks in moisture without clogging.",
    price: "$85",
    image: "https://images.unsplash.com/photo-1629732047847-50b7ecf0cbf1?auto=format&fit=crop&q=80&w=800",
    features: ["Niacinamide pore refinement", "Salicylic Acid gentle micro-exfoliation", "Squalane lightweight moisture", "Non-comedogenic pore care"]
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Pure Extraction",
    description: "We select only the highest grade botanical active ingredients, cold-pressed and steam-distilled to preserve molecular integrity."
  },
  {
    step: "02",
    title: "Synergistic Formulation",
    description: "Active ingredients are combined at optimal concentrations with clinical bio-peptides to amplify skin absorption."
  },
  {
    step: "03",
    title: "Clinical Validation",
    description: "Every batch undergoes rigorous third-party testing to ensure non-comedogenic safety and efficacy on all skin types."
  },
  {
    step: "04",
    title: "Potency Preservation",
    description: "Housed in UV-protective violet glass bottles to preserve the potency of natural active compounds from degradation."
  }
];

export interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "serum-ritual",
    title: "The Illuminating Ritual",
    category: "Hydration & Tone Correction",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1200",
    description: "A 4-week clinical study showing a 94% increase in skin radiance and 88% improvement in texture smoothness with twice daily application."
  },
  {
    id: "sculpting-results",
    title: "The Sculpting Treatment",
    category: "Elasticity & Fine Line Reduction",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=1200", // Pink cosmetic jar cream
    description: "Deeply hydrates and visibly plumps skin, restoring the moisture barrier and diminishing the appearance of fine lines in clinical tests."
  },
  {
    id: "oil-infusion",
    title: "Botanical Oil Elixir",
    category: "Skin Barrier Nourishment",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=1200",
    description: "Infused with rare botanical lipids to calm irritation, lock in hydration, and shield against environmental stress."
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Are FACES products suitable for sensitive skin?",
    answer: "Yes, all our formulas are dermatologist-tested, hypoallergenic, and free from synthetic fragrances, parabens, and sulfates, making them highly effective yet gentle for even the most sensitive skin types."
  },
  {
    question: "What makes your botanical ingredients different?",
    answer: "We source only certified organic, sustainably harvested botanicals and utilize clean extraction methods like supercritical CO2 extraction. This yields concentrated plant actives that are free of solvent residues and highly bioavailable."
  },
  {
    question: "In what order should I apply the products?",
    answer: "For optimal results, apply the Luminosity Active Serum to clean skin first. Follow with the Sculpting Peptide Cream to lock in hydration, and finish with 2-3 drops of the Botanical Renewal Oil to seal the moisture barrier."
  },
  {
    question: "Are FACES products vegan and cruelty-free?",
    answer: "Absolutely. We are fully committed to ethical beauty. All our products are 100% vegan, cruelty-free certified, and packaged in recyclable violet glass to minimize environmental footprint."
  }
];

export interface Boutique {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  hours: string[];
  image: string;
  coordinates: { x: number; y: number }; // Mock coordinates on our designer vector map
  stockAvailability: { [productId: string]: "In Stock" | "Low Stock" | "Out of Stock" };
}

export const BOUTIQUES: Boutique[] = [
  {
    id: "beverly-hills",
    name: "Beverly Hills Flagship",
    city: "Beverly Hills",
    address: "742 Luxe Blvd, Suite 100, Beverly Hills, CA 90210",
    phone: "+1 (555) 890-FACE",
    email: "beverlyhills@facesbeauty.com",
    hours: [
      "Monday - Saturday: 9:00 AM - 7:00 PM",
      "Sunday: 11:00 AM - 6:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1582037928867-6e1b6f0f2951?auto=format&fit=crop&q=80&w=800", // Elegant building storefront
    coordinates: { x: 22, y: 55 },
    stockAvailability: {
      "luminosity-serum": "In Stock",
      "sculpting-cream": "In Stock",
      "renewal-oil": "In Stock",
      "vitaminc-booster": "In Stock",
      "clarifying-treatment": "In Stock",
      "velvet-lipstick": "In Stock",
      "dewy-blush": "In Stock",
      "flawless-foundation": "In Stock",
      "hydrating-toner": "In Stock",
      "lift-mascara": "In Stock",
      "charcoal-mask": "In Stock",
      "bakuchiol-serum": "In Stock",
      "matcha-cleanser": "In Stock",
      "gold-eye-patches": "In Stock",
      "plumping-lip-oil": "In Stock",
      "mineral-sun-veil": "In Stock",
      "satin-lip-creme": "In Stock",
      "berry-lip-gloss": "In Stock",
      "lip-liner": "In Stock",
      "lip-mask": "In Stock"
    }
  },
  {
    id: "soho-nyc",
    name: "Soho Atelier",
    city: "New York",
    address: "112 Prince St, New York, NY 10012",
    phone: "+1 (212) 555-8902",
    email: "soho@facesbeauty.com",
    hours: [
      "Monday - Saturday: 10:00 AM - 8:00 PM",
      "Sunday: 11:00 AM - 7:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800", // Luxury boutique interior
    coordinates: { x: 78, y: 38 },
    stockAvailability: {
      "luminosity-serum": "In Stock",
      "sculpting-cream": "In Stock",
      "renewal-oil": "In Stock",
      "vitaminc-booster": "Low Stock",
      "clarifying-treatment": "In Stock",
      "velvet-lipstick": "In Stock",
      "dewy-blush": "Low Stock",
      "flawless-foundation": "In Stock",
      "hydrating-toner": "In Stock",
      "lift-mascara": "Out of Stock",
      "charcoal-mask": "In Stock",
      "bakuchiol-serum": "In Stock",
      "matcha-cleanser": "Low Stock",
      "gold-eye-patches": "In Stock",
      "plumping-lip-oil": "In Stock",
      "mineral-sun-veil": "In Stock",
      "satin-lip-creme": "In Stock",
      "berry-lip-gloss": "In Stock",
      "lip-liner": "Low Stock",
      "lip-mask": "In Stock"
    }
  },
  {
    id: "marais-paris",
    name: "Le Marais Sanctuary",
    city: "Paris",
    address: "34 Rue des Francs Bourgeois, 75003 Paris, France",
    phone: "+33 (1) 42 555 890",
    email: "marais@facesbeauty.com",
    hours: [
      "Monday - Saturday: 10:30 AM - 7:30 PM",
      "Sunday: 12:00 PM - 6:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", // Elegant Parisian architecture interior
    coordinates: { x: 48, y: 25 },
    stockAvailability: {
      "luminosity-serum": "In Stock",
      "sculpting-cream": "Low Stock",
      "renewal-oil": "In Stock",
      "vitaminc-booster": "In Stock",
      "clarifying-treatment": "Out of Stock",
      "velvet-lipstick": "In Stock",
      "dewy-blush": "In Stock",
      "flawless-foundation": "Out of Stock",
      "hydrating-toner": "In Stock",
      "lift-mascara": "In Stock",
      "charcoal-mask": "Low Stock",
      "bakuchiol-serum": "Low Stock",
      "matcha-cleanser": "In Stock",
      "gold-eye-patches": "Out of Stock",
      "plumping-lip-oil": "In Stock",
      "mineral-sun-veil": "In Stock",
      "satin-lip-creme": "Low Stock",
      "berry-lip-gloss": "In Stock",
      "lip-liner": "In Stock",
      "lip-mask": "Out of Stock"
    }
  },
  {
    id: "ginza-tokyo",
    name: "Ginza Botanical",
    city: "Tokyo",
    address: "5-chōme-4-9 Ginza, Chuo City, Tokyo 104-0061, Japan",
    phone: "+81 (3) 5555-8904",
    email: "ginza@facesbeauty.com",
    hours: [
      "Monday - Sunday: 11:00 AM - 8:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800", // Minimalist clean retail store
    coordinates: { x: 88, y: 72 },
    stockAvailability: {
      "luminosity-serum": "In Stock",
      "sculpting-cream": "In Stock",
      "renewal-oil": "Out of Stock",
      "vitaminc-booster": "In Stock",
      "clarifying-treatment": "In Stock",
      "velvet-lipstick": "Low Stock",
      "dewy-blush": "In Stock",
      "flawless-foundation": "In Stock",
      "hydrating-toner": "Out of Stock",
      "lift-mascara": "In Stock",
      "charcoal-mask": "In Stock",
      "bakuchiol-serum": "In Stock",
      "matcha-cleanser": "In Stock",
      "gold-eye-patches": "In Stock",
      "plumping-lip-oil": "Low Stock",
      "mineral-sun-veil": "Out of Stock",
      "satin-lip-creme": "In Stock",
      "berry-lip-gloss": "Low Stock",
      "lip-liner": "In Stock",
      "lip-mask": "In Stock"
    }
  },
  {
    id: "mayfair-london",
    name: "Mayfair Salon",
    city: "London",
    address: "18 Bruton Place, London W1J 6LY, United Kingdom",
    phone: "+44 (20) 7555 8905",
    email: "mayfair@facesbeauty.com",
    hours: [
      "Monday - Saturday: 9:30 AM - 6:30 PM",
      "Sunday: Closed"
    ],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800", // High-end spa / treatment room styling
    coordinates: { x: 42, y: 35 },
    stockAvailability: {
      "luminosity-serum": "In Stock",
      "sculpting-cream": "In Stock",
      "renewal-oil": "In Stock",
      "vitaminc-booster": "In Stock",
      "clarifying-treatment": "In Stock",
      "velvet-lipstick": "In Stock",
      "dewy-blush": "In Stock",
      "flawless-foundation": "In Stock",
      "hydrating-toner": "In Stock",
      "lift-mascara": "In Stock",
      "charcoal-mask": "In Stock",
      "bakuchiol-serum": "In Stock",
      "matcha-cleanser": "In Stock",
      "gold-eye-patches": "In Stock",
      "plumping-lip-oil": "In Stock",
      "mineral-sun-veil": "In Stock",
      "satin-lip-creme": "In Stock",
      "berry-lip-gloss": "In Stock",
      "lip-liner": "In Stock",
      "lip-mask": "In Stock"
    }
  }
];

export interface ProductDetail {
  id: string;
  name: string;
  brand?: string;
  category: string;
  price: string;
  description: string;
  image: string;
  size: string;
  skinType: string;
  directions: string;
  ingredients: string[];
  features: string[];
}

export const PRODUCT_DETAILS: ProductDetail[] = [
  {
    id: "luminosity-serum",
    name: "Luminosity Active Serum",
    category: "Serums & Elixirs",
    price: "$120",
    description: "A multi-correctional elixir designed to restore deep hydration, target uneven tone, and ignite a radiant, youthful glow.",
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, including sensitive and mature skin.",
    directions: "Apply 3-4 drops onto clean, damp face and neck morning and evening. Press gently into the skin. Follow with moisturizer.",
    ingredients: [
      "Organic Rosewater Base",
      "15% Stabilized Vitamin C (L-Ascorbic Acid)",
      "Sodium Hyaluronate (Multi-molecular weight)",
      "Ferulic Acid",
      "Vitamin E (Tocopherol)",
      "Niacinamide (Vitamin B3)",
      "Organic Centella Asiatica (Gotu Kola) Extract"
    ],
    features: ["Pure Hyaluronic Acid complex", "15% stabilized Vitamin C", "Ferulic acid & Vitamin E booster", "Organic rosewater base infusion"]
  },
  {
    id: "sculpting-cream",
    name: "Sculpting Peptide Cream",
    category: "Moisturizers & Creams",
    price: "$145",
    description: "A rich, whipped moisturizing cream that firms, lifts, and restores skin elasticity using high-potency bio-peptides.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 oz.",
    skinType: "Normal, dry, and combination skin exhibiting signs of elasticity loss.",
    directions: "Warm a pea-sized amount between fingertips and smooth over face, neck, and décolletage in upward sweeping motions as the final step of your evening ritual.",
    ingredients: [
      "Pure Botanical Squalane",
      "Multi-Peptide Restructuring Blend (Palmitoyl Tripeptide-1 & 7)",
      "Ceramide NP & Ceramide AP",
      "Organic Shea Butter",
      "Algae Extract",
      "Glycerin (Plant-derived)",
      "Coenzyme Q10"
    ],
    features: ["Multi-peptide restructuring blend", "Ceramide NP barrier support", "Squalane & Shea butter infusion", "24-hour hydration lock"]
  },
  {
    id: "renewal-oil",
    name: "Botanical Renewal Oil",
    category: "Face Oils",
    price: "$95",
    description: "A lightweight, fast-absorbing face oil packed with antioxidant-rich botanical seed oils to nourish and soothe.",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "Dry, dehydrated, sensitive, or compromised skin barriers.",
    directions: "Press 2-3 drops onto clean skin, or mix into your moisturizer to boost hydration. Suitable for morning or evening use.",
    ingredients: [
      "Organic Cold-Pressed Rosehip Seed Oil",
      "Organic Jojoba Seed Oil",
      "Sugarcane Squalane",
      "Bakuchiol (1% Natural Retinol Alternative)",
      "Jasmine Absolute Flower Essence",
      "Sea Buckthorn Fruit Oil",
      "Sunflower Seed Oil"
    ],
    features: ["Cold-pressed Rosehip & Jojoba oil", "Squalane & Bakuchiol blend", "Soothing Jasmine absolute essence", "Non-comedogenic botanical formula"]
  },
  {
    id: "vitaminc-booster",
    name: "Vitamin C Brightening Booster",
    category: "Serums & Elixirs",
    price: "$110",
    description: "A high-potency antioxidant serum formulated to target hyperpigmentation, brighten dark spots, and reveal a luminous complexion.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800",
    size: "15 ml / 0.5 fl. oz.",
    skinType: "Dull skin, hyperpigmented areas, or uneven skin tone.",
    directions: "Apply 2-3 drops directly to targeted dark spots, or mix into your daily serum or moisturizer. Always apply sunscreen afterwards during the day.",
    ingredients: [
      "20% Stabilized L-Ascorbic Acid",
      "Ferulic Acid",
      "Tocopherol (Vitamin E)",
      "Hyaluronic Acid Complex",
      "Organic Orange Blossom Distillate",
      "Grapefruit Seed Extract"
    ],
    features: ["20% stabilized L-Ascorbic Acid", "Ferulic acid & Vitamin E synergy", "Hyaluronic acid hydration base", "pH-balanced active formula"]
  },
  {
    id: "clarifying-treatment",
    name: "Clarifying Hydro-Treatment",
    category: "Moisturizers & Creams",
    price: "$85",
    description: "A pore-refining lightweight cream that balances sebum production, refines skin texture, and locks in moisture without clogging.",
    image: "https://images.unsplash.com/photo-1629732047847-50b7ecf0cbf1?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 oz.",
    skinType: "Oily, combination, and acne-prone skin types.",
    directions: "Apply a light layer over the entire face after serum application. Focus on areas with larger pores or excess oil production.",
    ingredients: [
      "5% Niacinamide (Vitamin B3)",
      "0.5% Salicylic Acid (BHA)",
      "Sugarcane Squalane",
      "Organic Aloe Barbadensis Leaf Juice",
      "Witch Hazel Extract",
      "Green Tea Leaf Extract",
      "Tea Tree Essential Oil"
    ],
    features: ["Niacinamide pore refinement", "Salicylic Acid gentle micro-exfoliation", "Squalane lightweight moisture", "Non-comedogenic pore care"]
  },
  {
    id: "velvet-lipstick",
    name: "Velvet Matte Lipstick",
    brand: "Clinique",
    category: "Lip Cosmetics",
    price: "$38",
    description: "High-pigment, long-wear matte lipstick enriched with soothing oils and Vitamin E for luxurious lip comfort.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800",
    size: "3.5 g / 0.12 oz.",
    skinType: "All skin/lip types.",
    directions: "Apply directly to lips from the center outwards. Blot and repeat for built-up, velvety intense pigment.",
    ingredients: [
      "Organic Castor Seed Oil",
      "Candelilla Wax",
      "Organic Shea Butter",
      "Meadowfoam Seed Oil",
      "Tocopheryl Acetate (Vitamin E)",
      "Natural Mineral Pigments (Mica, Iron Oxides)"
    ],
    features: ["High-pigment velvety texture", "Moisturizing organic Shea butter", "Infused with protective Vitamin E", "100% natural minerals and waxes"]
  },
  {
    id: "dewy-blush",
    name: "Dewy Cream Blush",
    brand: "Fenty Beauty",
    category: "Cheek Makeup",
    price: "$42",
    description: "Lightweight, buildable cheek color that melts into the skin for a natural, flushed-from-within glow.",
    image: "https://images.unsplash.com/photo-1567894192231-d22d9c13498e?auto=format&fit=crop&q=80&w=800",
    size: "6 g / 0.21 oz.",
    skinType: "All skin types, especially dry and dull complexions.",
    directions: "Dab a small amount onto the apples of your cheeks using your fingers or a blender. Blend upwards toward the temples.",
    ingredients: [
      "Organic Jojoba Seed Oil",
      "Organic Coconut Oil",
      "Rosehip Seed Extract",
      "Carnauba Wax",
      "Kaolin Clay",
      "Vitamin E",
      "Elderberry Fruit Extract"
    ],
    features: ["Melts seamlessly into skin", "Hydrating organic Jojoba oil", "Long-lasting natural finish", "Buildable tint levels"]
  },
  {
    id: "flawless-foundation",
    name: "Flawless Radiance Foundation",
    brand: "Estée Lauder",
    category: "Face Makeup",
    price: "$58",
    description: "Medium-coverage hydrating liquid foundation formulated with pure hyaluronic acid for a seamless second-skin finish.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, ideal for dry or normal skin seeking a fresh dewy finish.",
    directions: "Shake well. Dispense 1 pump onto fingers or a foundation brush and blend outwards from the center of the face.",
    ingredients: [
      "Aqua (Water)",
      "Aloe Barbadensis Leaf Juice",
      "Sodium Hyaluronate (Hyaluronic Acid)",
      "Coco-Caprylate (Plant Emollient)",
      "Organic Argan Seed Oil",
      "Silica",
      "Natural Mineral Oxides"
    ],
    features: ["Hyaluronic acid hydrator", "Medium buildable coverage", "Natural second-skin finish", "Breathable daily formulation"]
  },
  {
    id: "hydrating-toner",
    name: "Rose & Aloe Hydrating Toner",
    category: "Toners & Mists",
    price: "$45",
    description: "A soothing mist packed with organic rosewater and cooling aloe vera extracts to balance skin pH and prep for serums.",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800",
    size: "100 ml / 3.4 fl. oz.",
    skinType: "All skin types, particularly dry, tight, or inflamed skin.",
    directions: "Mist generously over clean face and neck prior to applying serums. Can also be sprayed throughout the day to refresh makeup.",
    ingredients: [
      "Organic Rosa Damascena (Rose) Flower Water",
      "Organic Aloe Barbadensis Leaf Juice",
      "Glycerin (Vegetable)",
      "Witch Hazel (Alcohol-Free) Extract",
      "Cucumber Fruit Extract",
      "Chamomile Extract"
    ],
    features: ["Restores skin pH balance", "Soothing organic Aloe base", "Delicate natural rose scent", "Preps skin for active absorption"]
  },
  {
    id: "lift-mascara",
    name: "Length & Lift Fiber Mascara",
    brand: "Dior",
    category: "Eye Makeup",
    price: "$32",
    description: "Smudge-proof, volumizing fiber mascara that defines, lengthens, and lifts lashes for an intense, dramatic gaze.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "8 ml / 0.27 fl. oz.",
    skinType: "Sensitive eyes and contact lens wearers.",
    directions: "Wiggle the mascara brush at the root of lashes and sweep upwards to the tips. Layer for additional length and volume.",
    ingredients: [
      "Aqua (Water)",
      "Organic Carnauba Wax",
      "Stearic Acid (Plant-derived)",
      "Acacia Senegal Gum",
      "Black Iron Oxide (CI 77499)",
      "Panthenol (Vitamin B5 Pro-Vitamin)",
      "Oat Straw Extract (Strengthening)"
    ],
    features: ["Natural lengthening fibers", "Smudge-proof all-day wear", "Panthenol lash-conditioning", "Easy warm-water removal"]
  },
  {
    id: "charcoal-mask",
    name: "Purifying Bamboo Charcoal Mask",
    category: "Masks & Peels",
    price: "$52",
    description: "Deep-cleansing clay mask designed to draw out impurities, absorb oils, and refine skin texture without stripping moisture.",
    image: "https://images.unsplash.com/photo-1567894192231-d22d9c13498e?auto=format&fit=crop&q=80&w=800",
    size: "60 ml / 2.0 oz.",
    skinType: "Combination, oily, and acne-prone skin types.",
    directions: "Apply an even layer to clean skin, avoiding the eye area. Leave on for 10-15 minutes until dry, then rinse thoroughly with warm water. Use 1-2 times weekly.",
    ingredients: [
      "Kaolin Clay",
      "Bentonite Clay",
      "Activated Bamboo Charcoal",
      "Organic Aloe Vera Juice",
      "Tea Tree oil",
      "Salix Alba (Willow Bark) Extract"
    ],
    features: ["Deep pore detoxification", "Activated charcoal magnet draw", "Kaolin & Bentonite oil control", "Soothing organic Aloe hydration"]
  },
  {
    id: "bakuchiol-serum",
    name: "Bakuchiol Retinol Alternative",
    category: "Serums & Elixirs",
    price: "$115",
    description: "A natural, plant-based retinol alternative serum that reduces the appearance of fine lines and refines skin texture without irritation.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, especially sensitive skin seeking age-defying results.",
    directions: "Apply 3-4 drops to clean skin at night. Gently massage in. Follow with oil or moisturizer. Suitable for nightly use.",
    ingredients: [
      "Organic Aloe Vera Leaf Juice",
      "2% Pure Bakuchiol",
      "Sugarcane Squalane",
      "Organic Rosehip Seed Oil",
      "Coenzyme Q10",
      "Sodium Hyaluronate",
      "Rosemary Leaf Extract"
    ],
    features: ["2% pure Bakuchiol formulation", "Gentle retinol-alternative benefits", "Antioxidant Coenzyme Q10 support", "Soothing organic Aloe base"]
  },
  {
    id: "matcha-cleanser",
    name: "Matcha Gentle Gel Cleanser",
    category: "Cleansers & Washes",
    price: "$48",
    description: "A pH-balanced, non-foaming gel cleanser packed with antioxidant-rich organic matcha and green tea to purify skin without stripping.",
    image: "https://images.unsplash.com/photo-1601049676099-e7ed07d825b0?auto=format&fit=crop&q=80&w=800",
    size: "150 ml / 5.1 fl. oz.",
    skinType: "All skin types, including sensitive and acne-prone skin.",
    directions: "Massage a dime-sized amount onto damp face in circular motions. Rinse thoroughly with lukewarm water. Use morning and night.",
    ingredients: [
      "Organic Green Tea Leaf Infusion",
      "Organic Matcha Powder",
      "Coco-Glucoside (Plant-derived)",
      "Vegetable Glycerin",
      "Licorice Root Extract",
      "Panthenol (Vitamin B5)",
      "Cucumber Fruit Extract"
    ],
    features: ["Rich in Japanese Matcha antioxidants", "Sulfate-free pH-balanced formula", "Soothes redness and inflammation", "Deep botanical pore purification"]
  },
  {
    id: "gold-eye-patches",
    name: "24K Gold Hydra-Gel Eye Patches",
    category: "Eye Care",
    price: "$65",
    description: "Revitalizing hydro-gel eye patches infused with real 24K gold and hydrolyzed collagen to instantly de-puff, brighten, and firm the under-eye area.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
    size: "60 Patches / 30 Pairs",
    skinType: "All skin types showing signs of fatigue, dark circles, or fine lines.",
    directions: "Use the enclosed spatula to lift a patch. Apply under each eye on clean skin. Leave on for 15-20 minutes. Pat remaining serum into skin.",
    ingredients: [
      "Hydrolyzed Collagen",
      "Pure 24K Gold Powder",
      "Niacinamide (Vitamin B3)",
      "Sodium Hyaluronate",
      "Centella Asiatica (Gotu Kola) Extract",
      "Allantoin",
      "Irish Moss (Carrageenan) Extract"
    ],
    features: ["Infused with genuine 24K Gold", "Hydrolyzed collagen skin-plumping", "Instantly de-puffs and brightens", "Soothing hydration cooling effect"]
  },
  {
    id: "plumping-lip-oil",
    name: "Hyaluronic Plumping Lip Oil",
    brand: "Dior",
    category: "Lip Cosmetics",
    price: "$34",
    description: "A high-shine, non-sticky lip oil that combines the hydration of a lip balm with the glossy shine of a gloss, infused with hyaluronic spheres.",
    image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&q=80&w=800",
    size: "6 ml / 0.20 fl. oz.",
    skinType: "Dry, chapped, or thin lips seeking volume and hydration.",
    directions: "Glide over lips using the plush applicator. Wear alone for a natural high-shine hydration, or layer over your favorite lipstick.",
    ingredients: [
      "Organic Jojoba Seed Oil",
      "Meadowfoam Seed Oil",
      "Hyaluronic Acid Filling Spheres",
      "Organic Shea Butter",
      "Sunflower Seed Wax",
      "Vitamin E (Tocopherol)",
      "Natural Red Beet Pigment"
    ],
    features: ["Hyaluronic acid micro-spheres", "High-shine non-sticky glaze finish", "Deeply nourishing botanical oils", "Subtle natural berry tint"]
  },
  {
    id: "mineral-sun-veil",
    name: "Mineral Sun Veil SPF 50",
    category: "Moisturizers & Creams",
    price: "$62",
    description: "An ultra-lightweight, 100% mineral sunscreen that provides broad-spectrum UVA/UVB protection with a sheer, satin-like finish and zero white cast.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 fl. oz.",
    skinType: "All skin types, including sensitive, acne-prone, and post-treatment skin.",
    directions: "Shake well. Apply generously to face and neck as the final step of your morning skincare routine, 15 minutes before sun exposure.",
    ingredients: [
      "20% Zinc Oxide (Non-nano)",
      "Organic Aloe Vera Leaf Juice",
      "Sugarcane Squalane",
      "Organic Green Tea Extract",
      "Bisabolol (Chamomile-derived)",
      "Tocopheryl Acetate (Vitamin E)",
      "Natural Iron Oxides (For sheer tint)"
    ],
    features: ["100% Non-nano Zinc Oxide protection", "Zero white cast sheer mineral tint", "Squalane & Green tea antioxidant defense", "Satin finish lightweight fluid"]
  },
  {
    id: "satin-lip-creme",
    name: "Satin Lip Crème",
    brand: "Chanel",
    category: "Lip Cosmetics",
    price: "$36",
    description: "A luxurious, hydrating liquid lipstick with a creamy satin finish, enriched with organic jojoba oil and soothing rose blossom absolute.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    size: "5 ml / 0.17 fl. oz.",
    skinType: "All lip/skin types.",
    directions: "Apply directly to lips using the precision applicator. Layer for a more intense satin pigment lock.",
    ingredients: [
      "Organic Jojoba Seed Oil",
      "Meadowfoam Seed Oil",
      "Organic Shea Butter",
      "Rose Flower Wax",
      "Natural Mineral Oxides",
      "Tocopherol (Vitamin E)"
    ],
    features: ["Creamy satin liquid texture", "Enriched with Rose Flower wax", "24-hour moisture cushion", "100% natural mineral dyes"]
  },
  {
    id: "berry-lip-gloss",
    name: "High-Shine Berry Lip Gloss",
    brand: "FACES",
    category: "Lip Cosmetics",
    price: "$32",
    description: "A sheer, high-shine lip gloss that delivers cushiony softness and a reflective glaze finish with a subtle berry tint.",
    image: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?auto=format&fit=crop&q=80&w=800",
    size: "6 ml / 0.20 fl. oz.",
    skinType: "All lip/skin types.",
    directions: "Glide over lips using the applicator. Wear alone for a natural gloss shine, or layer over lipstick.",
    ingredients: [
      "Organic Castor Seed Oil",
      "Sugarcane Squalane",
      "Strawberry Seed Oil",
      "Raspberry Seed Oil",
      "Vitamin E (Tocopherol)",
      "Natural Beet Pigment"
    ],
    features: ["Reflective glaze high-shine", "Antioxidant berry oil infusion", "Cushiony soft hydration", "Subtle natural tint profile"]
  },
  {
    id: "lip-liner",
    name: "Precision Lip Definer",
    brand: "MAC",
    category: "Lip Cosmetics",
    price: "$28",
    description: "A creamy, long-wear lip liner pencil that defines and shapes lips with rich, smudge-proof mineral pigments.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "1.2 g / 0.04 oz.",
    skinType: "All lip/skin types.",
    directions: "Outline lips starting from the cupid's bow. Fill in lips slightly to create a long-lasting base for lip color.",
    ingredients: [
      "Organic Shea Butter",
      "Candelilla Wax",
      "Organic Jojoba Seed Oil",
      "Carnauba Wax",
      "Vitamin E",
      "Natural Iron Oxides"
    ],
    features: ["Creamy smudge-proof definition", "Long-wear mineral pigments", "Nourishing organic Shea butter", "Glides smoothly without pulling"]
  },
  {
    id: "lip-mask",
    name: "Nourishing Overnight Lip Mask",
    brand: "Laneige",
    category: "Lip Cosmetics",
    price: "$42",
    description: "An intensive overnight lip treatment that deeply hydrates, plumps, and restores dry, chapped lips with botanical lipids.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800",
    size: "15 g / 0.5 oz.",
    skinType: "Dry, dehydrated, or chapped lips seeking deep restoration.",
    directions: "Apply a generous layer to clean lips before sleep. Leave on overnight. Wipe off gently in the morning if desired.",
    ingredients: [
      "Organic Shea Butter",
      "Organic Coconut Oil",
      "Sugarcane Squalane",
      "Pomegranate Sterols",
      "Jasmine Absolute",
      "Vitamin E"
    ],
    features: ["Deep overnight lipid restoration", "Plumps and smooths texture", "Rich Shea & Coconut moisture", "Calming Jasmine essence fragrance"]
  },
  {
    id: "ysl-lip-vinyl",
    name: "Velvet Lip Vinyl",
    brand: "YSL",
    category: "Lip Cosmetics",
    price: "$45",
    description: "A high-coverage liquid lip color with ultimate shine, comfort, and all-day wear.",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=800",
    size: "5.5 ml / 0.18 fl. oz.",
    skinType: "All lip/skin types.",
    directions: "Apply YSL Lip Vinyl to the center of the lips and sweep outwards for a high-intensity vinyl look.",
    ingredients: [
      "Organic Rosehip Oil",
      "Sugarcane Squalane",
      "Vitamin E",
      "Mineral Pigment Complex"
    ],
    features: ["Explosive vinyl shine", "High-coverage color pay-off", "Creamy comfort formula"]
  },
  {
    id: "fenty-gloss-bomb",
    name: "Gloss Bomb Lip Luminizer",
    brand: "Fenty Beauty",
    category: "Lip Cosmetics",
    price: "$26",
    description: "The ultimate gotta-have-it lip gloss with explosive shine that feels as good as it looks.",
    image: "https://images.unsplash.com/photo-1617224908556-e414847143f2?auto=format&fit=crop&q=80&w=800",
    size: "9 ml / 0.30 fl. oz.",
    skinType: "All lip/skin types.",
    directions: "Wear alone or layer over lipstick. The wand features an extra-large applicator for full-swipe coverage.",
    ingredients: [
      "Organic Shea Butter",
      "Peach Kernel Oil",
      "Vitamin E",
      "Hydrated Silica (Gloss particles)"
    ],
    features: ["Explosive high-impact shine", "Conditioning Shea butter", "Non-sticky cushiony feel", "Peach-vanilla scent"]
  },
  {
    id: "clinique-moisture-spray",
    name: "Moisture Surge Face Mist",
    brand: "Clinique",
    category: "Toners & Mists",
    price: "$42",
    description: "A refreshing, antioxidant-packed face spray that delivers instant hydration to thirsty skin anytime, anywhere.",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800",
    size: "125 ml / 4.2 fl. oz.",
    skinType: "All skin types, especially dehydrated and dry skin.",
    directions: "Hold 10-12 inches from face. Close eyes and spray a light mist. Use in addition to daily moisturizer, under or over makeup.",
    ingredients: [
      "Activated Aloe Leaf Water",
      "Glycerin",
      "Centella Asiatica (Cica) Extract",
      "Caffeine",
      "Saccharomyces Lysate Extract"
    ],
    features: ["Instant burst of hydration", "Aloe-activated molecular water", "Calms skin redness", "Travel-friendly refresh mist"]
  },
  {
    id: "clinique-clarifying-lotion",
    name: "Clarifying Gentle Peeling Lotion",
    brand: "Clinique",
    category: "Toners & Mists",
    price: "$38",
    description: "A dermatologist-developed gentle exfoliating lotion that sweeps away dulling flakes to reveal clearer, smoother skin.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
    size: "200 ml / 6.7 fl. oz.",
    skinType: "Dry, combination, and sensitive skin types.",
    directions: "Using a cotton cotton ball, sweep gently over face and neck twice daily after cleansing. Avoid eye area and lips.",
    ingredients: [
      "Salicylic Acid (Mild BHA)",
      "Witch Hazel Extract",
      "Glycerin",
      "Sodium Hyaluronate"
    ],
    features: ["Sweeps away dulling flakes", "Unclogs and refines pores", "Preps skin for hydration", "Alcohol-free gentle formula"]
  },
  {
    id: "dior-hydra-moisturizer",
    name: "Hydra-Life Sorbet Cream",
    brand: "Dior",
    category: "Moisturizers & Creams",
    price: "$82",
    description: "A lightweight, refreshing gel-cream moisturizer that boosts skin hydration, plumps texture, and strengthens natural defenses.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 oz.",
    skinType: "Normal, combination, and dehydrated skin.",
    directions: "Apply daily morning and night to clean face and neck, massaging gently in circular motions.",
    ingredients: [
      "Mallow Extract",
      "Haberlea Leaf Extract",
      "Sodium Hyaluronate",
      "Plant-derived Squalane"
    ],
    features: ["Refreshing sorbet texture", "Deeply plumping hydration", "Strengthens skin barrier", "Natural mallow extract infusion"]
  },
  {
    id: "dior-capture-serum",
    name: "Capture Youth Plumping Serum",
    brand: "Dior",
    category: "Serums & Elixirs",
    price: "$115",
    description: "A high-performance hydration booster serum formulated with naturally derived hyaluronic acid to restore skin plumpness.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "Dehydrated skin, fine lines, or skin showing signs of fatigue.",
    directions: "Apply 2-3 drops directly to face and neck before your daily moisturizer, or mix directly into your cream.",
    ingredients: [
      "88% Naturally-derived ingredients",
      "Multi-weight Hyaluronic Acid",
      "Iris Florentina Root Extract",
      "Ferulic Acid"
    ],
    features: ["Intense plumping action", "Iris antioxidant booster", "Refines skin density", "Silky fast-absorbing fluid"]
  },
  {
    id: "chanel-sublimage-oil",
    name: "Sublimage Ultimate Face Oil",
    brand: "Chanel",
    category: "Face Oils",
    price: "$150",
    description: "An ultra-luxurious, regenerating dry oil that nourishes skin, targets signs of aging, and restores radiance.",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800",
    size: "15 ml / 0.5 fl. oz.",
    skinType: "Dry, mature, or devitalized skin requiring intense nourishment.",
    directions: "Warm a single drop between palms and press gently onto cheeks, forehead, and neck. Use morning or evening.",
    ingredients: [
      "Vanilla Planifolia Active Fruit Oil",
      "Swertia Extract",
      "Camellia Seed Oil",
      "Organic Squalane"
    ],
    features: ["Regenerates skin vitality", "High-luxury dry oil texture", "Intensely nourishing lipids", "Vanilla planifolia anti-aging"]
  },
  {
    id: "chanel-hydra-essence",
    name: "Hydra Beauty Micro-Essence",
    brand: "Chanel",
    category: "Serums & Elixirs",
    price: "$98",
    description: "The first microfluidic water essence with camellia micro-droplets that delivers continuous hydration and plumping benefits.",
    image: "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800",
    size: "150 ml / 5.0 fl. oz.",
    skinType: "All skin types, especially dehydrated skin seeking premium radiance.",
    directions: "Apply morning and evening to clean, dry skin prior to serum application. Press gently into face with palms.",
    ingredients: [
      "Camellia Alba PFA (Active extract)",
      "Ginger Blue PFA (Antioxidant)",
      "Camellia Micro-droplets",
      "Glycerin"
    ],
    features: ["Innovative microfluidic droplets", "Continuous hydration lock", "Plumps skin volume", "Reinforces cell defense"]
  },
  {
    id: "mac-fix-powder",
    name: "Studio Fix Mineral Powder",
    brand: "MAC",
    category: "Face Makeup",
    price: "$44",
    description: "A mineral-rich, double-milled finishing powder that sets foundation, controls oils, and provides a soft-focus matte finish.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "10 g / 0.35 oz.",
    skinType: "All skin types, especially oily and combination skin.",
    directions: "Dust lightly over face using a fluffy powder brush after foundation to lock in makeup and control shine.",
    ingredients: [
      "Talc",
      "Silica (Oil absorber)",
      "Tocopheryl Acetate (Vitamin E)",
      "Magnesium Myristate",
      "Iron Oxides"
    ],
    features: ["Refines pore appearance", "Controls excess sebum", "Soft-focus photo finish", "Weightless mineral blend"]
  },
  {
    id: "laneige-water-cream",
    name: "Water Bank Blue Moisturizer",
    brand: "Laneige",
    category: "Moisturizers & Creams",
    price: "$45",
    description: "A gel-cream moisturizer infused with micro-sized Blue Hyaluronic Acid to deliver deep, long-lasting hydration.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 oz.",
    skinType: "Normal, dry, or sensitive skin types.",
    directions: "Apply evenly to clean face and neck after serum morning and night. Press gently for maximum absorption.",
    ingredients: [
      "Blue Hyaluronic Acid",
      "Beta-Glucan",
      "Meadowfoam Seed Oil",
      "Mint Leaf Extract"
    ],
    features: ["Micro-sized hyaluronic acid", "48-hour hydration test", "Hypoallergenic skin safety", "Cooling barrier relief"]
  },
  {
    id: "ysl-touche-primer",
    name: "Touche Éclat Blur Primer",
    brand: "YSL",
    category: "Face Makeup",
    price: "$56",
    description: "An illuminating face primer that blurs imperfections, refines skin texture, and boosts foundation radiance.",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, including sensitive skin seeking a golden glow.",
    directions: "Apply 1 pump onto fingers and smooth over face. Let dry for 10 seconds before applying foundation.",
    ingredients: [
      "Corn Oil",
      "Apricot Kernel Oil",
      "Passiflora Seed Oil",
      "Rice Bran Oil",
      "Gold Flecks (Luminizers)"
    ],
    features: ["Blurs skin imperfections", "Infused with real gold flecks", "Smoothes skin for makeup", "Antioxidant oil nourishing"]
  },
  {
    id: "insite-red-lipstick",
    name: "Red Lipstick",
    brand: "Insite",
    category: "Lip Cosmetics",
    price: "$150",
    description: "An ultra-luxurious, highly pigmented red lipstick that delivers rich color and a velvety matte finish with comfortable all-day wear.",
    image: "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=800",
    size: "10 ml / 0.35 oz.",
    skinType: "All skin/lip types.",
    directions: "Apply directly to lips from the center outwards. Blot and repeat for a buildable, intense velvety pigment.",
    ingredients: [
      "Organic Castor Seed Oil",
      "Meadowfoam Seed Oil",
      "Organic Shea Butter",
      "Natural Mineral Pigments",
      "Vitamin E (Tocopherol)"
    ],
    features: ["High-pigment velvety texture", "Moisturizing organic Shea butter", "Infused with protective Vitamin E", "100% natural mineral dye"]
  },
  {
    id: "insite-hydra-glow",
    name: "Hydra-Glow Active Serum",
    brand: "Insite",
    category: "Serums & Elixirs",
    price: "$180",
    description: "A high-performance hydration elixir infused with active botanical lipids and micro-hyaluronic spheres for an instant glass-like radiance.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, including sensitive and dry skin.",
    directions: "Apply 3-4 drops onto clean, damp face and neck morning and evening. Press gently into skin.",
    ingredients: [
      "Organic Aloe Vera Leaf Juice",
      "Multi-weight Hyaluronic Acid",
      "Niacinamide (Vitamin B3)",
      "Centella Asiatica Extract",
      "Squalane"
    ],
    features: ["Deep micro-hyaluronic hydration", "Restores youthful glow", "Calms skin redness"]
  },
  {
    id: "insite-molecular-cream",
    name: "Advanced Molecular Cream",
    brand: "Insite",
    category: "Moisturizers & Creams",
    price: "$210",
    description: "An advanced molecular restructuring cream that targets deep wrinkles, firms facial contours, and accelerates cellular renewal.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
    size: "50 ml / 1.7 oz.",
    skinType: "Normal, dry, and combination skin exhibiting signs of aging.",
    directions: "Warm a small amount between fingertips and smooth over face and neck in upward sweeping motions.",
    ingredients: [
      "Bio-Peptide Restructuring Blend",
      "Ceramide NP & Ceramide AP",
      "Sugarcane Squalane",
      "Organic Shea Butter",
      "Coenzyme Q10"
    ],
    features: ["Firms and sculpts contours", "Accelerates cellular renewal", "Ceramide barrier repair"]
  },
  {
    id: "insite-satin-foundation",
    name: "Satin Glow Foundation",
    brand: "Insite",
    category: "Face Makeup",
    price: "$95",
    description: "A weightless fluid foundation that mimics skin's natural texture while providing buildable satin coverage and 24-hour hydration.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "All skin types, ideal for dry or normal skin seeking a fresh dewy finish.",
    directions: "Shake well. Dispense 1 pump onto fingers or a foundation brush and blend outwards from the center of the face.",
    ingredients: [
      "Aloe Barbadensis Leaf Juice",
      "Sodium Hyaluronate (Hyaluronic Acid)",
      "Organic Argan Seed Oil",
      "Natural Mineral Oxides"
    ],
    features: ["Satin second-skin finish", "Medium buildable coverage", "24-hour hydration lock"]
  },
  {
    id: "insite-obsidian-gel",
    name: "Obsidian Purifying Cleanser",
    brand: "Insite",
    category: "Cleansers & Washes",
    price: "$75",
    description: "A luxurious activated-charcoal gel cleanser that gently dissolves makeup and impurities while balancing skin pH.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
    size: "150 ml / 5.1 fl. oz.",
    skinType: "All skin types, particularly oily, combination, or congested skin.",
    directions: "Massage a small amount onto damp face in circular motions. Rinse thoroughly with lukewarm water.",
    ingredients: [
      "Activated Bamboo Charcoal",
      "Organic Green Tea Extract",
      "Licorice Root Extract",
      "Coco-Glucoside"
    ],
    features: ["Activated charcoal pore draw", "Sulfate-free pH-balanced", "Gently dissolves makeup"]
  },
  {
    id: "insite-bakuchiol-oil",
    name: "Bakuchiol Renewal Oil",
    brand: "Insite",
    category: "Face Oils",
    price: "$135",
    description: "A premium botanical oil with 1% Bakuchiol, squalane, and rosehip seed oil to seal moisture and combat fine lines.",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800",
    size: "30 ml / 1.0 fl. oz.",
    skinType: "Dry, dehydrated, sensitive, or aging skin.",
    directions: "Press 2-3 drops onto clean skin, or mix into your moisturizer to boost hydration. Suitable for morning or evening use.",
    ingredients: [
      "Organic Cold-Pressed Rosehip Seed Oil",
      "Organic Jojoba Seed Oil",
      "Sugarcane Squalane",
      "Bakuchiol (1% Natural Retinol Alternative)",
      "Tocopherol (Vitamin E)"
    ],
    features: ["1% Bakuchiol retinol-alternative", "Rich in cold-pressed lipids", "Locks in skin moisture"]
  },
  {
    id: "insite-peptide-mist",
    name: "Peptide Rose Mist",
    brand: "Insite",
    category: "Toners & Mists",
    price: "$55",
    description: "A skin-prepping mist infused with pure Damascus rosewater and peptides to refresh, hydrate, and firm the complexion.",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800",
    size: "100 ml / 3.4 fl. oz.",
    skinType: "All skin types, especially tired, dull, or dry skin.",
    directions: "Mist generously over clean face and neck prior to applying serums. Spray throughout the day to refresh.",
    ingredients: [
      "Organic Rosa Damascena Flower Water",
      "Hexapeptide-8 Complex",
      "Glycerin (Vegetable)",
      "Organic Aloe Vera Leaf Juice"
    ],
    features: ["Firms skin with Hexapeptides", "Pure Damascus rose base", "Instant refreshing hydration"]
  },
  {
    id: "insite-gold-eye-cream",
    name: "Bio-Active Gold Eye Cream",
    brand: "Insite",
    category: "Eye Care",
    price: "$90",
    description: "An intensive eye treatment containing real 24K gold particles and hydrolyzed collagen to de-puff, brighten, and firm the under-eye area.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
    size: "15 ml / 0.5 fl. oz.",
    skinType: "All skin types showing signs of fatigue, dark circles, or fine lines.",
    directions: "Gently pat a tiny amount around the orbital bone using your ring finger morning and evening.",
    ingredients: [
      "Hydrolyzed Collagen",
      "Pure 24K Gold Powder",
      "Niacinamide (Vitamin B3)",
      "Coenzyme Q10"
    ],
    features: ["Infused with 24K gold powder", "Firms delicate under-eye area", "De-puffs and brightens circles"]
  },
  {
    id: "insite-charcoal-mask",
    name: "Obsidian Clay Detox Mask",
    brand: "Insite",
    category: "Masks & Peels",
    price: "$80",
    description: "A deep-cleansing bentonite clay mask infused with activated charcoal and tea tree oil to refine pores and extract sebum.",
    image: "https://images.unsplash.com/photo-1567894192231-d22d9c13498e?auto=format&fit=crop&q=80&w=800",
    size: "60 ml / 2.0 oz.",
    skinType: "Oily, combination, and acne-prone skin types.",
    directions: "Apply an even layer to clean skin. Leave on for 10-15 minutes until dry, then rinse with warm water.",
    ingredients: [
      "Bentonite Clay",
      "Kaolin Clay",
      "Activated Bamboo Charcoal",
      "Tea Tree Essential Oil"
    ],
    features: ["Deep pore sebum extraction", "Kaolin clay texture refinement", "Soothes acne-prone skin"]
  },
  {
    id: "insite-mascara",
    name: "Obsidian Length & Lift Mascara",
    brand: "Insite",
    category: "Eye Makeup",
    price: "$45",
    description: "An intensive length and lift fiber mascara with conditioning Panthenol for smudge-proof, dramatic volume.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800",
    size: "8 ml / 0.27 fl. oz.",
    skinType: "Sensitive eyes and contact lens wearers.",
    directions: "Sweep the brush from the root of lashes upwards. Layer for extra volume.",
    ingredients: [
      "Organic Carnauba Wax",
      "Panthenol (Pro-Vitamin B5)",
      "Oat Straw Extract",
      "Mineral Iron Oxides"
    ],
    features: ["Dramatic lengthening fibers", "Conditioning Panthenol base", "All-day smudge-proof wear"]
  },
  {
    id: "insite-highlighter",
    name: "Luminous Liquid Highlighter",
    brand: "Insite",
    category: "Cheek Makeup",
    price: "$60",
    description: "A multi-dimensional liquid highlighter that provides a dewy, candlelit glow to cheeks and high points of the face.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    size: "15 ml / 0.5 fl. oz.",
    skinType: "All skin types seeking a radiant shimmer finish.",
    directions: "Dab onto cheekbones, brow bones, and Cupid's bow, and blend with fingers or a beauty blender.",
    ingredients: [
      "Sugarcane Squalane",
      "Organic Jojoba Seed Oil",
      "Gold Mica particles",
      "Vitamin E"
    ],
    features: ["Candlelit dewy shimmer", "Hydrating squalane base", "Buildable liquid formula"]
  }
];

export function getSimilarProducts(currentProduct: ProductDetail, limit = 3): ProductDetail[] {
  const liveDetails = getLiveProductDetails();

  // 1. Same category first (excluding current product)
  const sameCategory = liveDetails.filter(
    (p) => p.id !== currentProduct.id && p.category === currentProduct.category
  );

  // If the product is a Lip Cosmetic, ONLY return other Lip Cosmetics
  if (currentProduct.category === "Lip Cosmetics") {
    return sameCategory.slice(0, limit);
  }

  // Define skincare categories to determine broad types (Skincare vs. Makeup)
  const skincareCategories = [
    "Serums & Elixirs",
    "Moisturizers & Creams",
    "Face Oils",
    "Toners & Mists",
    "Masks & Peels",
    "Cleansers & Washes",
    "Eye Care"
  ];
  
  const isCurrentSkincare = skincareCategories.includes(currentProduct.category);

  // 2. Same broad type (Skincare vs. Makeup)
  const sameType = liveDetails.filter((p) => {
    if (p.id === currentProduct.id) return false;
    if (sameCategory.some((sc) => sc.id === p.id)) return false;
    const isPSkincare = skincareCategories.includes(p.category);
    return isCurrentSkincare === isPSkincare;
  });

  // Combine results
  const combined = [...sameCategory, ...sameType];
  
  // 3. Fallback to any remaining products if we have less than the limit
  if (combined.length < limit) {
    const remaining = liveDetails.filter(
      (p) => p.id !== currentProduct.id && !combined.some((c) => c.id === p.id)
    );
    combined.push(...remaining);
  }

  // Return limited similar products
  return combined.slice(0, limit);
}

export function getCategoryPlural(category: string): string {
  const c = category.toLowerCase();
  if (c.includes("lip")) return "Lipsticks";
  if (c.includes("serum")) return "Serums";
  if (c.includes("cream") || c.includes("moisturizer")) return "Creams";
  if (c.includes("oil")) return "Oils";
  if (c.includes("blush") || c.includes("cheek")) return "Blushes";
  if (c.includes("foundation") || c.includes("face makeup")) return "Foundations";
  if (c.includes("toner") || c.includes("mist")) return "Toners";
  if (c.includes("mascara") || c.includes("eye makeup")) return "Mascaras";
  if (c.includes("mask") || c.includes("peel")) return "Masks";
  if (c.includes("cleanser") || c.includes("wash")) return "Cleansers";
  if (c.includes("eye care") || c.includes("patch")) return "Eye Care Formulas";
  return "Products";
}

export function getLiveProductDetails(): ProductDetail[] {
  if (typeof window === "undefined") return PRODUCT_DETAILS;
  const stored = localStorage.getItem("faces_custom_products");
  if (stored) {
    try {
      const customProducts = JSON.parse(stored);
      return [...PRODUCT_DETAILS, ...customProducts];
    } catch (e) {
      return PRODUCT_DETAILS;
    }
  }
  return PRODUCT_DETAILS;
}
