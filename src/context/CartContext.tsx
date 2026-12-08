"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";
import { Product, ProductVariant, PRODUCTS } from "@/lib/data/products";

export interface CartItem {
  id: string; // product.id-sizeMl
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (
    product: Product,
    variant: ProductVariant,
    quantity?: number,
    options?: { openDrawer?: boolean }
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotalInr: number;
  isPerkUnlocked: boolean;
  perkRemainingInr: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// v2: clears legacy demo-seeded carts; new visitors always start empty
const LOCAL_STORAGE_KEY = "nf_fragrance_bag_v2";
const EMPTY_ITEMS: CartItem[] = [];
const PERK_THRESHOLD = 5000;

/**
 * External localStorage-backed cart store.
 * useSyncExternalStore keeps SSR/hydration safe:
 * - server snapshot is always EMPTY
 * - client hydrates with EMPTY (matches server HTML)
 * - after hydration React picks up the client snapshot if it differs
 */
let cartItems: CartItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CartItem[] {
  return cartItems;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function rehydrateFromCatalog(parsed: unknown): CartItem[] {
  if (!Array.isArray(parsed)) return EMPTY_ITEMS;
  const rehydrated: CartItem[] = [];
  for (const entry of parsed) {
    const item = entry as CartItem | null;
    if (
      !item ||
      typeof item.quantity !== "number" ||
      !item.product?.id ||
      typeof item.variant?.sizeMl !== "number"
    ) {
      continue;
    }
    const product = PRODUCTS.find((p) => p.id === item.product.id);
    if (!product) continue;
    const variant = product.variants.find((v) => v.sizeMl === item.variant.sizeMl);
    if (!variant || !variant.isAvailable) continue;
    rehydrated.push({
      id: `${product.id}-${variant.sizeMl}`,
      product,
      variant,
      quantity: Math.max(1, Math.floor(item.quantity)),
    });
  }
  return rehydrated.length > 0 ? rehydrated : EMPTY_ITEMS;
}

function loadFromStorage(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return EMPTY_ITEMS;
    return rehydrateFromCatalog(JSON.parse(raw));
  } catch {
    return EMPTY_ITEMS;
  }
}

function persist(next: CartItem[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage unavailable (private mode / quota) — keep in-memory cart only
  }
}

function commit(next: CartItem[]): void {
  cartItems = next;
  persist(next);
  emitChange();
}

// Load once in the browser when this module first evaluates (before hydration).
if (typeof window !== "undefined") {
  cartItems = loadFromStorage();
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addItem = (
    product: Product,
    variant: ProductVariant,
    quantity = 1,
    options?: { openDrawer?: boolean }
  ) => {
    const itemId = `${product.id}-${variant.sizeMl}`;
    const existing = cartItems.find((item) => item.id === itemId);
    if (existing) {
      commit(
        cartItems.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        )
      );
    } else {
      commit([
        ...cartItems,
        { id: itemId, product, variant, quantity: Math.max(1, quantity) },
      ]);
    }
    if (options?.openDrawer !== false) {
      setIsOpen(true);
    }
  };

  const removeItem = (itemId: string) => {
    commit(cartItems.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    commit(
      cartItems.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => commit(EMPTY_ITEMS);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = items.reduce(
    (sum, item) => sum + item.variant.priceInr * item.quantity,
    0
  );
  const isPerkUnlocked = subtotalInr >= PERK_THRESHOLD;
  const perkRemainingInr = Math.max(0, PERK_THRESHOLD - subtotalInr);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotalInr,
        isPerkUnlocked,
        perkRemainingInr,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
