import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, ColorId, Product } from '../types';

const STORAGE_KEY = 'raqia_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, color: ColorId, quantity?: number) => void;
  removeItem: (productId: string, color: ColorId) => void;
  updateQuantity: (productId: string, color: ColorId, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  toastMessage: { ar: string; en: string } | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ ar: string; en: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = (product: Product, color: ColorId, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.color === color);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { product, color, quantity }];
    });
    setToastMessage({
      ar: `تمت إضافة "${product.nameAr}" إلى السلة`,
      en: `Added "${product.nameEn}" to your bag`,
    });
  };

  const removeItem = (productId: string, color: ColorId) => {
    setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.color === color)));
  };

  const updateQuantity = (productId: string, color: ColorId, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.product.id === productId && i.color === color) {
            return { ...i, quantity: i.quantity + delta };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, item) => ({
        totalItems: acc.totalItems + item.quantity,
        subtotal: acc.subtotal + item.product.price * item.quantity,
      }),
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        toggleCart: () => setIsOpen((p) => !p),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        toastMessage,
        dismissToast: () => setToastMessage(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
