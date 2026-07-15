"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getLiveProductDetails, ProductDetail } from "@/content";

export interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  quantity: number;
}

interface LeadContextType {
  products: ProductDetail[];
  isModalOpen: boolean;
  openModal: (message?: any) => void;
  closeModal: () => void;
  isSubmitted: boolean;
  setSubmitted: (submitted: boolean) => void;
  initialMessage: string;
  activeProductDetailId: string | null;
  openProductDetail: (id: string) => void;
  closeProductDetail: () => void;
  
  // Cart Actions & State
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const LeadContext = createContext<LeadContextType | undefined>(undefined);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductDetail[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [initialMessage, setInitialMessage] = useState("");
  const [activeProductDetailId, setActiveProductDetailId] = useState<string | null>(null);
  
  // Cart states
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load products from local/database
  useEffect(() => {
    // Initial sync load from content.ts / localstorage custom products
    setProducts(getLiveProductDetails());

    // Fetch fresh database-backed catalog from Turso endpoint
    async function loadDbProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setProducts(data);
          }
        }
      } catch (error) {
        console.error("Failed to load products from API:", error);
      }
    }
    loadDbProducts();
  }, []);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("faces_cart");
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error("Failed to parse cart storage", e);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("faces_cart", JSON.stringify(updatedCart));
  };

  const openModal = (message?: any) => {
    if (typeof message === "string") {
      setInitialMessage(message);
    } else {
      setInitialMessage("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
    setInitialMessage("");
  };

  const openProductDetail = (id: string) => {
    setActiveProductDetailId(id);
  };

  const closeProductDetail = () => {
    setActiveProductDetailId(null);
  };

  // Cart operations
  const addToCart = (product: any) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    let updatedCart = [...cart];
    
    if (existingIndex > -1) {
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart.push({
        id: product.id,
        name: product.name,
        brand: product.brand || "FACES",
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    saveCart(updatedCart);
    setIsCartOpen(true); // Auto-open cart drawer to show feedback
  };

  const removeFromCart = (productId: string) => {
    const updatedCart = cart.filter((item) => item.id !== productId);
    saveCart(updatedCart);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updatedCart = cart.map((item) => {
      if (item.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(updatedCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  return (
    <LeadContext.Provider
      value={{
        products,
        isModalOpen,
        openModal,
        closeModal,
        isSubmitted,
        setSubmitted: setIsSubmitted,
        initialMessage,
        activeProductDetailId,
        openProductDetail,
        closeProductDetail,
        
        // Cart values
        cart,
        isCartOpen,
        setCartOpen: setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLead() {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error("useLead must be used within a LeadProvider");
  }
  return context;
}
