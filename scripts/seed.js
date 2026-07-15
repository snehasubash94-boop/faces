const { createClient } = require("@libsql/client");
const fs = require("fs");
const path = require("path");

// Manually parse .env.local
const envPath = path.resolve(__dirname, "../.env.local");
if (!fs.existsSync(envPath)) {
  console.error(".env.local file not found. Please create it first.");
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let value = match[2] ? match[2].trim() : "";
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    env[match[1]] = value;
  }
});

const url = env.TURSO_DATABASE_URL;
const authToken = env.TURSO_AUTH_TOKEN;

if (!url || !authToken || url.includes("your-db-name")) {
  console.error("Please set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in your .env.local file.");
  process.exit(1);
}

const db = createClient({ url, authToken });

const schemaLeads = `
CREATE TABLE IF NOT EXISTS leads (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT,
  skin_type   TEXT,
  package_id  TEXT,
  notes       TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

const schemaProducts = `
CREATE TABLE IF NOT EXISTS products (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  brand       TEXT,
  category    TEXT NOT NULL,
  price       TEXT NOT NULL,
  description TEXT NOT NULL,
  image       TEXT NOT NULL,
  size        TEXT NOT NULL,
  skin_type   TEXT NOT NULL,
  directions  TEXT NOT NULL,
  ingredients TEXT NOT NULL, -- JSON array of strings
  features    TEXT NOT NULL, -- JSON array of strings
  published   INTEGER NOT NULL DEFAULT 1 -- 0/1 boolean
);
`;

// Hardcoded PRODUCT_DETAILS to seed the database
const PRODUCT_DETAILS = [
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

async function main() {
  console.log("Connecting to Turso database...");
  console.log("Database URL:", url);
  
  console.log("Setting up tables (running migrations)...");
  await db.execute(schemaLeads);
  await db.execute(schemaProducts);
  console.log("✓ Tables verified/created successfully.");

  console.log("Seeding products...");
  for (const product of PRODUCT_DETAILS) {
    try {
      await db.execute({
        sql: `INSERT OR REPLACE INTO products (id, name, brand, category, price, description, image, size, skin_type, directions, ingredients, features) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          product.id,
          product.name,
          product.brand || null,
          product.category,
          product.price,
          product.description,
          product.image,
          product.size,
          product.skinType,
          product.directions,
          JSON.stringify(product.ingredients),
          JSON.stringify(product.features)
        ]
      });
      console.log(`✓ Seeded product: ${product.name}`);
    } catch (e) {
      console.error(`✗ Failed to seed product: ${product.name}`, e);
    }
  }
  console.log("Seeding complete! Database is ready.");
}

main().catch(console.error);
