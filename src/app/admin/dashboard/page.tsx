"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BOUTIQUES } from "@/content";

interface PreOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  productName: string;
  brand: string;
  boutiqueName: string;
  price: string;
  status: "Pending" | "Shipped" | "Completed" | "Cancelled";
  date: string;
}

interface BoutiqueStatus {
  id: string;
  isOpen: boolean;
  activeStaff: number;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "preorders" | "boutiques" | "products" | "settings">("overview");
  const [preorders, setPreorders] = useState<PreOrder[]>([]);
  const [boutiqueStatuses, setBoutiqueStatuses] = useState<BoutiqueStatus[]>([]);
  const [customProducts, setCustomProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  
  // Settings tab states
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("faces2026");
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Product Form states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [newProdName, setNewProdName] = useState("");
  const [newProdBrand, setNewProdBrand] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Lip Cosmetics");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdSize, setNewProdSize] = useState("");
  const [newProdSkinType, setNewProdSkinType] = useState("All skin types");
  const [newProdDirections, setNewProdDirections] = useState("");
  const [newProdIngredients, setNewProdIngredients] = useState("");
  const [newProdFeatures, setNewProdFeatures] = useState("");
  const [newProdImage, setNewProdImage] = useState("");
  const [productAddedSuccess, setProductAddedSuccess] = useState(false);

  // Authenticate session check
  useEffect(() => {
    if (localStorage.getItem("faces_admin_logged_in") !== "true") {
      router.replace("/admin/login");
    }
  }, [router]);

  // Seed and load data
  useEffect(() => {
    // 1. Seed Pre-orders if not present
    const storedPreorders = localStorage.getItem("faces_preorders");
    if (storedPreorders) {
      setPreorders(JSON.parse(storedPreorders));
    } else {
      const initialPreorders: PreOrder[] = [
        {
          id: "PRE-8041",
          customerName: "Alice Johnson",
          customerEmail: "alice.j@example.com",
          productName: "Velvet Matte Lipstick",
          brand: "Clinique",
          boutiqueName: "Mayfair Salon",
          price: "$38",
          status: "Pending",
          date: "2026-07-14"
        },
        {
          id: "PRE-8042",
          customerName: "Bob Smith",
          customerEmail: "bob.s@example.com",
          productName: "Satin Lip Crème",
          brand: "Chanel",
          boutiqueName: "Ginza Botanical",
          price: "$36",
          status: "Completed",
          date: "2026-07-13"
        },
        {
          id: "PRE-8043",
          customerName: "Clara Oswald",
          customerEmail: "clara.o@example.com",
          productName: "Hyaluronic Plumping Lip Oil",
          brand: "Dior",
          boutiqueName: "Soho Atelier",
          price: "$34",
          status: "Pending",
          date: "2026-07-14"
        },
        {
          id: "PRE-8044",
          customerName: "David Miller",
          customerEmail: "d.miller@example.com",
          productName: "Precision Lip Definer",
          brand: "MAC",
          boutiqueName: "Beverly Hills Flagship",
          price: "$28",
          status: "Pending",
          date: "2026-07-12"
        },
        {
          id: "PRE-8045",
          customerName: "Emma Watson",
          customerEmail: "emma.w@example.com",
          productName: "Nourishing Overnight Lip Mask",
          brand: "Laneige",
          boutiqueName: "Le Marais Sanctuary",
          price: "$42",
          status: "Completed",
          date: "2026-07-10"
        }
      ];
      localStorage.setItem("faces_preorders", JSON.stringify(initialPreorders));
      setPreorders(initialPreorders);
    }

    // 2. Seed Boutique status states
    const storedBoutiqueStatuses = localStorage.getItem("faces_boutique_statuses");
    if (storedBoutiqueStatuses) {
      setBoutiqueStatuses(JSON.parse(storedBoutiqueStatuses));
    } else {
      const initialStatuses: BoutiqueStatus[] = BOUTIQUES.map((b, idx) => ({
        id: b.id,
        isOpen: idx !== 4, // Mayfair closed by default, others open
        activeStaff: 4 + (idx % 3)
      }));
      localStorage.setItem("faces_boutique_statuses", JSON.stringify(initialStatuses));
      setBoutiqueStatuses(initialStatuses);
    }

    // 3. Load custom products
    const storedCustom = localStorage.getItem("faces_custom_products");
    if (storedCustom) {
      setCustomProducts(JSON.parse(storedCustom));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("faces_admin_logged_in");
    router.replace("/admin/login");
  };

  const updatePreorderStatus = (id: string, newStatus: PreOrder["status"]) => {
    const updated = preorders.map((po) => {
      if (po.id === id) {
        return { ...po, status: newStatus };
      }
      return po;
    });
    localStorage.setItem("faces_preorders", JSON.stringify(updated));
    setPreorders(updated);
  };

  const deletePreorder = (id: string) => {
    const updated = preorders.filter((po) => po.id !== id);
    localStorage.setItem("faces_preorders", JSON.stringify(updated));
    setPreorders(updated);
  };

  const toggleBoutiqueOpen = (id: string) => {
    const updated = boutiqueStatuses.map((bs) => {
      if (bs.id === id) {
        return { ...bs, isOpen: !bs.isOpen };
      }
      return bs;
    });
    localStorage.setItem("faces_boutique_statuses", JSON.stringify(updated));
    setBoutiqueStatuses(updated);
  };

  const resetAllData = () => {
    localStorage.removeItem("faces_preorders");
    localStorage.removeItem("faces_boutique_statuses");
    window.location.reload();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProdImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse comma-separated ingredients and features
    const ingredientsArray = newProdIngredients
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
      
    const featuresArray = newProdFeatures
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    // Default premium fallback image depending on category
    const defaultImage = newProdCategory === "Lip Cosmetics"
      ? "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800"
      : newProdCategory.toLowerCase().includes("cream") || newProdCategory.toLowerCase().includes("moisturizer")
      ? "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800"
      : "https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800"; // serum fallback

    if (editingProductId) {
      // Update existing custom product
      const updated = customProducts.map((p) => {
        if (p.id === editingProductId) {
          return {
            ...p,
            name: newProdName,
            brand: newProdBrand || "FACES",
            category: newProdCategory,
            price: newProdPrice.startsWith("$") ? newProdPrice : `$${newProdPrice}`,
            description: newProdDesc,
            image: newProdImage || defaultImage,
            size: newProdSize || "30 ml / 1.0 fl. oz.",
            skinType: newProdSkinType,
            directions: newProdDirections || "Apply as directed by a skincare professional.",
            ingredients: ingredientsArray.length > 0 ? ingredientsArray : ["Natural botanical extracts"],
            features: featuresArray.length > 0 ? featuresArray : ["Vegan & Cruelty-Free"]
          };
        }
        return p;
      });
      localStorage.setItem("faces_custom_products", JSON.stringify(updated));
      setCustomProducts(updated);
      setEditingProductId(null);
    } else {
      // Create new product
      const newId = newProdName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const newProduct = {
        id: newId,
        name: newProdName,
        brand: newProdBrand || "FACES",
        category: newProdCategory,
        price: newProdPrice.startsWith("$") ? newProdPrice : `$${newProdPrice}`,
        description: newProdDesc,
        image: newProdImage || defaultImage,
        size: newProdSize || "30 ml / 1.0 fl. oz.",
        skinType: newProdSkinType,
        directions: newProdDirections || "Apply as directed by a skincare professional.",
        ingredients: ingredientsArray.length > 0 ? ingredientsArray : ["Natural botanical extracts"],
        features: featuresArray.length > 0 ? featuresArray : ["Vegan & Cruelty-Free"]
      };

      const updated = [...customProducts, newProduct];
      localStorage.setItem("faces_custom_products", JSON.stringify(updated));
      setCustomProducts(updated);
    }

    // Reset Form Fields
    setNewProdName("");
    setNewProdBrand("");
    setNewProdPrice("");
    setNewProdDesc("");
    setNewProdSize("");
    setNewProdSkinType("All skin types");
    setNewProdDirections("");
    setNewProdIngredients("");
    setNewProdFeatures("");
    setNewProdImage("");
    
    setProductAddedSuccess(true);
    setTimeout(() => setProductAddedSuccess(false), 3000);
  };

  const startEditProduct = (prod: any) => {
    setEditingProductId(prod.id);
    setNewProdName(prod.name);
    setNewProdBrand(prod.brand);
    setNewProdCategory(prod.category);
    setNewProdPrice(prod.price.replace("$", ""));
    setNewProdDesc(prod.description);
    setNewProdSize(prod.size);
    setNewProdSkinType(prod.skinType);
    setNewProdDirections(prod.directions);
    setNewProdIngredients(prod.ingredients.join(", "));
    setNewProdFeatures(prod.features.join(", "));
    setNewProdImage(prod.image);
    
    const element = document.getElementById("add-product-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const cancelEdit = () => {
    setEditingProductId(null);
    setNewProdName("");
    setNewProdBrand("");
    setNewProdPrice("");
    setNewProdDesc("");
    setNewProdSize("");
    setNewProdSkinType("All skin types");
    setNewProdDirections("");
    setNewProdIngredients("");
    setNewProdFeatures("");
    setNewProdImage("");
  };

  const handleDeleteCustomProduct = (id: string) => {
    const updated = customProducts.filter((p) => p.id !== id);
    localStorage.setItem("faces_custom_products", JSON.stringify(updated));
    setCustomProducts(updated);
    if (editingProductId === id) {
      cancelEdit();
    }
  };

  // Filtered preorders
  const filteredPreorders = preorders.filter((po) => {
    const matchesSearch = 
      po.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      po.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      po.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      po.id.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStatus = statusFilter === "All" || po.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculate Overview Stats
  const totalSales = preorders
    .filter((po) => po.status !== "Cancelled")
    .reduce((sum, po) => sum + parseFloat(po.price.replace("$", "")), 0);

  const pendingCount = preorders.filter((po) => po.status === "Pending").length;
  const completedCount = preorders.filter((po) => po.status === "Completed").length;
  
  // Calculate Brand pre-orders split for dashboard chart
  const brandPreorderCounts: Record<string, number> = {};
  preorders.forEach((po) => {
    if (po.status !== "Cancelled") {
      brandPreorderCounts[po.brand] = (brandPreorderCounts[po.brand] || 0) + 1;
    }
  });

  const chartBrands = ["Clinique", "Chanel", "Dior", "MAC", "Laneige", "FACES"];
  const maxBrandCount = Math.max(...chartBrands.map(b => brandPreorderCounts[b] || 0), 1);

  return (
    <div className="min-h-screen bg-[#120514] text-white flex flex-col md:flex-row">
      
      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-[#1B0A1E] border-b md:border-b-0 md:border-r border-white/5 flex flex-col shrink-0">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <Link href="/" className="font-serif text-2xl tracking-widest text-white hover:text-[#D4AF37] transition-colors">
              FACES
            </Link>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mt-1">
              Admin Suite
            </p>
          </div>
          <Link href="/" className="md:hidden text-xs text-white/50 hover:text-white">
            Exit
          </Link>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-sm font-serif font-bold text-[#D4AF37]">
            AD
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Administrator</div>
            <div className="text-[10px] text-white/40">Active Session</div>
          </div>
        </div>

        {/* Nav tabs */}
        <nav className="flex-grow p-4 space-y-1">
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer flex items-center gap-3 ${
              activeTab === "overview"
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-white/60 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>
            Overview
          </button>

          <button
            onClick={() => setActiveTab("preorders")}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer flex items-center gap-3 ${
              activeTab === "preorders"
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-white/60 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Pre-orders
            {pendingCount > 0 && (
              <span className="ml-auto bg-[#D4AF37] text-[#2E1035] text-[9px] font-bold px-2 py-0.5 rounded-full">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("boutiques")}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer flex items-center gap-3 ${
              activeTab === "boutiques"
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-white/60 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Boutiques
          </button>

          <button
            onClick={() => setActiveTab("products")}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer flex items-center gap-3 ${
              activeTab === "products"
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-white/60 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Products
          </button>

          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer flex items-center gap-3 ${
              activeTab === "settings"
                ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20"
                : "text-white/60 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </button>
        </nav>

        {/* Footer Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-xl text-xs uppercase tracking-widest font-bold text-red-400 hover:text-white hover:bg-red-500/10 border border-red-500/0 hover:border-red-500/20 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-8 overflow-y-auto max-h-screen">
        
        {/* Dynamic header title */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <div>
            <h1 className="text-xl md:text-2xl font-serif font-semibold tracking-wider uppercase text-white">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "preorders" && "Pre-order Registrations"}
              {activeTab === "boutiques" && "Boutique Operations"}
              {activeTab === "products" && "Product Catalog"}
              {activeTab === "settings" && "Portal Settings"}
            </h1>
            <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">
              {activeTab === "overview" && "Live telemetry & boutique data telemetry"}
              {activeTab === "preorders" && "Review client requests and pre-order state matches"}
              {activeTab === "boutiques" && "Manage boutique availability and telemetry settings"}
              {activeTab === "products" && "Add new formulas and inspect the live catalog"}
              {activeTab === "settings" && "Configure passwords, credentials, and data reset hooks"}
            </p>
          </div>
          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-2 text-xs text-[#D4AF37] hover:underline"
          >
            ← View Storefront
          </Link>
        </div>

        {/* Tab contents */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div className="text-[10px] uppercase font-bold tracking-wider text-white/40">Total Valued Sales</div>
                <div className="text-3xl font-serif font-bold text-white mt-2">${totalSales.toFixed(0)}</div>
                <div className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
                  <span>↑ 18.2%</span> <span className="text-white/30">since yesterday</span>
                </div>
              </div>

              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div className="text-[10px] uppercase font-bold tracking-wider text-white/40">Pending Review</div>
                <div className="text-3xl font-serif font-bold text-[#D4AF37] mt-2">{pendingCount}</div>
                <div className="text-[10px] text-[#D4AF37]/70 mt-2 flex items-center gap-1">
                  <span>Requires action</span>
                </div>
              </div>

              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div className="text-[10px] uppercase font-bold tracking-wider text-white/40">Completed Orders</div>
                <div className="text-3xl font-serif font-bold text-white mt-2">{completedCount}</div>
                <div className="text-[10px] text-white/30 mt-2">100% Client satisfaction</div>
              </div>

              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
                <div className="text-[10px] uppercase font-bold tracking-wider text-white/40">Operational Boutiques</div>
                <div className="text-3xl font-serif font-bold text-white mt-2">
                  {boutiqueStatuses.filter(b => b.isOpen).length}/5
                </div>
                <div className="text-[10px] text-white/30 mt-2 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                  <span>Systems nominal</span>
                </div>
              </div>

            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Brand stats chart */}
              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
                <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-6 text-[#D4AF37]">
                  Pre-orders By Lipstick Brand
                </h3>
                <div className="space-y-4">
                  {chartBrands.map((brand) => {
                    const count = brandPreorderCounts[brand] || 0;
                    const pct = (count / maxBrandCount) * 100;
                    return (
                      <div key={brand} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-white/80">{brand}</span>
                          <span className="font-bold text-[#D4AF37]">{count} orders</span>
                        </div>
                        <div className="w-full h-3 bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                          <div 
                            className="h-full bg-gradient-to-r from-[#D4AF37]/50 to-[#D4AF37] rounded-full transition-all duration-1000"
                            style={{ width: `${Math.max(pct, 4)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent activity logs */}
              <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
                <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-6 text-[#D4AF37]">
                  System Operation Logs
                </h3>
                <div className="space-y-4 max-h-72 overflow-y-auto pr-2 scrollbar-thin">
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#D4AF37]/60 shrink-0">11:15 AM</span>
                    <div>
                      <span className="font-semibold text-white">Boutique status check</span>: Beverly HillsFlagship report "System Nominal"
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#D4AF37]/60 shrink-0">10:48 AM</span>
                    <div>
                      <span className="font-semibold text-white">Pre-order created</span>: Client Alice Johnson placed order PRE-8041 for Clinique Velvet Matte Lipstick
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#D4AF37]/60 shrink-0">09:30 AM</span>
                    <div>
                      <span className="font-semibold text-white">Admin Authentication</span>: Successful root console sign-in from local network
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-[#D4AF37]/60 shrink-0">Yesterday</span>
                    <div>
                      <span className="font-semibold text-white">Pre-order updated</span>: Order PRE-8042 marked as <span className="text-emerald-400">Completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick summary table */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Recent Pre-orders Queue
                </h3>
                <button
                  onClick={() => setActiveTab("preorders")}
                  className="text-xs text-[#D4AF37] hover:underline"
                >
                  Manage All →
                </button>
              </div>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest text-[10px]">
                      <th className="py-3 px-4 font-semibold">ID</th>
                      <th className="py-3 px-4 font-semibold">Client</th>
                      <th className="py-3 px-4 font-semibold">Product</th>
                      <th className="py-3 px-4 font-semibold">Brand</th>
                      <th className="py-3 px-4 font-semibold">Boutique</th>
                      <th className="py-3 px-4 font-semibold text-right">Price</th>
                      <th className="py-3 px-4 font-semibold text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preorders.slice(0, 3).map((po) => (
                      <tr key={po.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                        <td className="py-3 px-4 font-semibold text-[#D4AF37]">{po.id}</td>
                        <td className="py-3 px-4">{po.customerName}</td>
                        <td className="py-3 px-4">{po.productName}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/5 uppercase text-[9px] tracking-wide font-serif">
                            {po.brand}
                          </span>
                        </td>
                        <td className="py-3 px-4">{po.boutiqueName}</td>
                        <td className="py-3 px-4 text-right font-semibold">{po.price}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-bold ${
                            po.status === "Completed" ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" :
                            po.status === "Pending" ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20" :
                            po.status === "Shipped" ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" :
                            "bg-red-500/10 text-red-300 border border-red-500/20"
                          }`}>
                            {po.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PREORDERS TAB */}
        {activeTab === "preorders" && (
          <div className="space-y-6 animate-fade-in">
            {/* Filters bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center backdrop-blur-md bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by client name, product, or ID..."
                className="w-full sm:w-80 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
              />
              
              <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                {["All", "Pending", "Shipped", "Completed", "Cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-bold shrink-0 cursor-pointer ${
                      statusFilter === status
                        ? "bg-[#D4AF37] text-[#2E1035]"
                        : "bg-white/[0.03] text-white/60 hover:text-white border border-white/5"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Preorders Queue Table */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest text-[9px]">
                      <th className="py-4 px-6 font-semibold">ID</th>
                      <th className="py-4 px-6 font-semibold">Date</th>
                      <th className="py-4 px-6 font-semibold">Client Detail</th>
                      <th className="py-4 px-6 font-semibold">Product Name</th>
                      <th className="py-4 px-6 font-semibold">Brand</th>
                      <th className="py-4 px-6 font-semibold">Selected Boutique</th>
                      <th className="py-4 px-6 font-semibold text-right">Price</th>
                      <th className="py-4 px-6 font-semibold text-center">Status</th>
                      <th className="py-4 px-6 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPreorders.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-white/30 text-xs">
                          No matching pre-orders found in queue.
                        </td>
                      </tr>
                    ) : (
                      filteredPreorders.map((po) => (
                        <tr key={po.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                          <td className="py-4 px-6 font-semibold text-[#D4AF37]">{po.id}</td>
                          <td className="py-4 px-6 text-white/50">{po.date}</td>
                          <td className="py-4 px-6">
                            <div className="font-semibold text-white">{po.customerName}</div>
                            <div className="text-[10px] text-white/40">{po.customerEmail}</div>
                          </td>
                          <td className="py-4 px-6">{po.productName}</td>
                          <td className="py-4 px-6">
                            <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/5 uppercase text-[9px] tracking-wide font-serif">
                              {po.brand}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-white/70">{po.boutiqueName}</td>
                          <td className="py-4 px-6 text-right font-semibold">{po.price}</td>
                          <td className="py-4 px-6 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-bold ${
                              po.status === "Completed" ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20" :
                              po.status === "Pending" ? "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20" :
                              po.status === "Shipped" ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" :
                              "bg-red-500/10 text-red-300 border border-red-500/20"
                            }`}>
                              {po.status}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex justify-end gap-1.5">
                              {po.status === "Pending" && (
                                <>
                                  <button
                                    onClick={() => updatePreorderStatus(po.id, "Shipped")}
                                    className="p-1.5 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/0 hover:border-blue-500/20 hover:bg-blue-500/20 transition-all cursor-pointer text-[10px] uppercase font-bold px-2.5"
                                  >
                                    Ship
                                  </button>
                                  <button
                                    onClick={() => updatePreorderStatus(po.id, "Completed")}
                                    className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/0 hover:border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer text-[10px] uppercase font-bold px-2.5"
                                  >
                                    Complete
                                  </button>
                                </>
                              )}
                              {po.status === "Shipped" && (
                                <button
                                  onClick={() => updatePreorderStatus(po.id, "Completed")}
                                  className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/0 hover:border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer text-[10px] uppercase font-bold px-2.5"
                                >
                                  Complete
                                </button>
                              )}
                              {po.status !== "Completed" && po.status !== "Cancelled" && (
                                <button
                                  onClick={() => updatePreorderStatus(po.id, "Cancelled")}
                                  className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/0 hover:border-red-500/20 hover:bg-red-500/20 transition-all cursor-pointer text-[10px] uppercase font-bold px-2.5"
                                >
                                  Cancel
                                </button>
                              )}
                              <button
                                onClick={() => deletePreorder(po.id)}
                                className="p-1.5 rounded-lg bg-white/[0.02] text-white/40 hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
                                aria-label="Delete preorder record"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* BOUTIQUES TAB */}
        {activeTab === "boutiques" && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {BOUTIQUES.map((boutique) => {
                const status = boutiqueStatuses.find((bs) => bs.id === boutique.id);
                const isOpen = status?.isOpen ?? true;
                const staff = status?.activeStaff ?? 4;
                
                return (
                  <div 
                    key={boutique.id} 
                    className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      {/* Boutique Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                            {boutique.name}
                          </h3>
                          <span className="text-[10px] text-white/50 block mt-0.5 font-serif uppercase tracking-wider">
                            {boutique.city}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleBoutiqueOpen(boutique.id)}
                          className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                            isOpen 
                              ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20" 
                              : "bg-red-500/10 text-red-300 border-red-500/20"
                          }`}
                        >
                          {isOpen ? "Open" : "Closed"}
                        </button>
                      </div>

                      {/* Contact Details */}
                      <div className="space-y-2 my-4 text-xs text-white/60">
                        <div className="flex items-center gap-2">
                          <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          <span>{boutique.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span>{boutique.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Operational telemetry */}
                    <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] text-white/40 uppercase block font-bold tracking-wider">
                          Active staff on duty
                        </span>
                        <span className="font-semibold text-white">{staff} personnel</span>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-[10px] text-white/40 uppercase block font-bold tracking-wider">
                          Lipsticks in stock
                        </span>
                        <span className="font-semibold text-white">
                          {Object.values(boutique.stockAvailability).filter(v => v === "In Stock").length} brands
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-8 animate-fade-in text-left">
            {/* Add Product Form */}
            <div id="add-product-section" className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-6 text-[#D4AF37]">
                {editingProductId ? "Edit Formula / Product Details" : "Add New Formula / Product"}
              </h3>
              
              {productAddedSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs">
                  Success! The product has been added and integrated globally into the storefront!
                </div>
              )}

              <form onSubmit={handleAddProduct} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="e.g. Ruby Glow Satin Lipstick"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Brand */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Brand *</label>
                    <input
                      type="text"
                      required
                      value={newProdBrand}
                      onChange={(e) => setNewProdBrand(e.target.value)}
                      placeholder="e.g. Chanel"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Category *</label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white focus:outline-none focus:border-[#D4AF37]/50 text-xs cursor-pointer"
                    >
                      <option className="bg-[#1B0A1E] text-white" value="Lip Cosmetics">Lip Cosmetics</option>
                      <option className="bg-[#1B0A1E] text-white" value="Serums & Elixirs">Serums & Elixirs</option>
                      <option className="bg-[#1B0A1E] text-white" value="Moisturizers & Creams">Moisturizers & Creams</option>
                      <option className="bg-[#1B0A1E] text-white" value="Face Oils">Face Oils</option>
                      <option className="bg-[#1B0A1E] text-white" value="Cheek Makeup">Cheek Makeup</option>
                      <option className="bg-[#1B0A1E] text-white" value="Face Makeup">Face Makeup</option>
                      <option className="bg-[#1B0A1E] text-white" value="Toners & Mists">Toners & Mists</option>
                      <option className="bg-[#1B0A1E] text-white" value="Eye Makeup">Eye Makeup</option>
                      <option className="bg-[#1B0A1E] text-white" value="Masks & Peels">Masks & Peels</option>
                      <option className="bg-[#1B0A1E] text-white" value="Cleansers & Washes">Cleansers & Washes</option>
                      <option className="bg-[#1B0A1E] text-white" value="Eye Care">Eye Care</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Price *</label>
                    <input
                      type="text"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      placeholder="e.g. $45 or 45"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Size */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Size / Volume</label>
                    <input
                      type="text"
                      value={newProdSize}
                      onChange={(e) => setNewProdSize(e.target.value)}
                      placeholder="e.g. 5 ml / 0.17 fl. oz."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Image Source */}
                  <div className="space-y-2 col-span-1 md:col-span-3">
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-white/50 font-sans">Product Image *</label>
                    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/[0.02] border border-white/10 p-4 rounded-xl">
                      
                      {/* Image Preview Thumbnail */}
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/10 bg-black/20 shrink-0 flex items-center justify-center">
                        {newProdImage ? (
                          <img
                            src={newProdImage}
                            alt="Preview"
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <span className="text-[10px] text-white/20 text-center px-1">No Image</span>
                        )}
                      </div>

                      {/* File selector & URL input */}
                      <div className="flex-grow space-y-2 w-full">
                        <div className="flex gap-2">
                          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-white cursor-pointer transition-all duration-300">
                            <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            Choose Photo File
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>
                          
                          {newProdImage && (
                            <button
                              type="button"
                              onClick={() => setNewProdImage("")}
                              className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 text-xs transition-colors cursor-pointer font-semibold"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={newProdImage.startsWith("data:") ? "" : newProdImage}
                          onChange={(e) => setNewProdImage(e.target.value)}
                          placeholder="Or paste external image URL..."
                          className="w-full px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                        />
                      </div>

                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Description *</label>
                  <textarea
                    required
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Provide a luxury product description..."
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                  />
                </div>

                {/* Skin Type & Directions - Under Description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Skin Type Compatibility */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 font-sans">Skin Type Compatibility</label>
                    <input
                      type="text"
                      value={newProdSkinType}
                      onChange={(e) => setNewProdSkinType(e.target.value)}
                      placeholder="e.g. All skin/lip types"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Directions */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 font-sans">Application Directions</label>
                    <input
                      type="text"
                      value={newProdDirections}
                      onChange={(e) => setNewProdDirections(e.target.value)}
                      placeholder="e.g. Glide over lips using the plush applicator"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Ingredients */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Ingredients (Comma-separated)</label>
                    <input
                      type="text"
                      value={newProdIngredients}
                      onChange={(e) => setNewProdIngredients(e.target.value)}
                      placeholder="e.g. Shea Butter, Squalane, Vitamin E"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>

                  {/* Features */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Key Features (Comma-separated)</label>
                    <input
                      type="text"
                      value={newProdFeatures}
                      onChange={(e) => setNewProdFeatures(e.target.value)}
                      placeholder="e.g. High gloss finish, Cruelty-free"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/50 text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-white text-[#2E1035] hover:bg-[#D4AF37] hover:text-[#2E1035] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {editingProductId ? "Update & Save Product" : "Create & Integrate Product"}
                  </button>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border border-white/10"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Custom Products List */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-6 text-[#D4AF37]">
                Custom Products Created ({customProducts.length})
              </h3>
              
              {customProducts.length === 0 ? (
                <p className="text-xs text-white/30 text-center py-6">
                  No custom products added yet. Use the form above to build custom additions.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {customProducts.map((prod) => (
                    <div 
                      key={prod.id} 
                      className="backdrop-blur-sm bg-white/[0.01] border border-white/5 p-4 rounded-xl flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white flex items-center gap-2">
                            <span>{prod.name}</span>
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold font-sans scale-90 origin-left">
                              Custom
                            </span>
                          </div>
                          <div className="text-[10px] text-white/40 font-mono mt-0.5">
                            {prod.brand} &middot; {prod.category} &middot; {prod.price}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={() => startEditProduct(prod)}
                          className="p-2 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/0 hover:border-blue-500/20 hover:bg-blue-500/20 transition-all cursor-pointer"
                          aria-label="Edit custom product"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        
                        <button
                          onClick={() => handleDeleteCustomProduct(prod.id)}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/0 hover:border-red-500/20 hover:bg-red-500/20 transition-all cursor-pointer"
                          aria-label="Delete custom product"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6 animate-fade-in max-w-2xl">
            
            {/* Credentials Change Card */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-6">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-6 text-[#D4AF37]">
                Administrator Account credentials
              </h3>
              
              {settingsSaved && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs">
                  Settings saved successfully. Note: Credentials updates are simulated for this session.
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Username</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37]/50 text-xs font-semibold"
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-white text-[#2E1035] hover:bg-[#D4AF37] hover:text-[#2E1035] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Save Account Settings
                </button>
              </form>
            </div>

            {/* System Factory Reset Card */}
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-6 border-red-500/10">
              <h3 className="font-serif text-sm font-semibold uppercase tracking-wider mb-2 text-red-400">
                System Reset Operations
              </h3>
              <p className="text-xs text-white/50 mb-6">
                This operation will clear all pre-orders modifications, reset boutique toggles, and restore original factory seed settings in your browser storage.
              </p>
              
              <button
                onClick={resetAllData}
                className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Database & Reset System
              </button>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
