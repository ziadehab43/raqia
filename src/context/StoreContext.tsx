import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_PRODUCTS,
  DEFAULT_REVIEWS,
  DEFAULT_SHIPPING_RATES,
  DEFAULT_STORE_SETTINGS,
} from '../data/products';
import type { CategoryItem, Product, ReviewItem, StoreSettings } from '../types';

const LS_KEYS = {
  categories: 'raqia_store_categories_v2',
  products: 'raqia_store_products_v2',
  reviews: 'raqia_store_reviews_v2',
  settings: 'raqia_store_settings_v2',
};

function loadLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function saveLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const clean: Record<string, unknown> = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (v !== undefined) clean[k] = v;
  });
  return clean as Partial<T>;
}

interface StoreContextValue {
  isLiveFirebase: boolean;
  isLoading: boolean;
  categories: CategoryItem[];
  products: Product[];
  reviews: ReviewItem[];
  settings: StoreSettings;
  getShippingCost: (governorateAr: string) => number;
  // Category CRUD
  addCategory: (data: Omit<CategoryItem, 'id'>) => Promise<void>;
  updateCategory: (id: string, data: Partial<Omit<CategoryItem, 'id'>>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  // Product CRUD
  addProduct: (data: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, data: Partial<Omit<Product, 'id'>>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  // Review CRUD
  addReview: (data: Omit<ReviewItem, 'id'>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  // Settings update
  updateSettings: (partial: Partial<StoreSettings>) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<CategoryItem[]>(() =>
    loadLocal(LS_KEYS.categories, DEFAULT_CATEGORIES)
  );
  const [products, setProducts] = useState<Product[]>(() =>
    loadLocal(LS_KEYS.products, DEFAULT_PRODUCTS)
  );
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    loadLocal(LS_KEYS.reviews, DEFAULT_REVIEWS)
  );
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = loadLocal<Partial<StoreSettings>>(LS_KEYS.settings, {});
    return {
      ...DEFAULT_STORE_SETTINGS,
      ...saved,
      shippingRates: {
        ...DEFAULT_SHIPPING_RATES,
        ...(saved.shippingRates ?? {}),
      },
    };
  });
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(isFirebaseConfigured && db));

  // Persist local cache whenever not on live Firebase (or as instant offline mirror)
  useEffect(() => {
    saveLocal(LS_KEYS.categories, categories);
  }, [categories]);

  useEffect(() => {
    saveLocal(LS_KEYS.products, products);
  }, [products]);

  useEffect(() => {
    saveLocal(LS_KEYS.reviews, reviews);
  }, [reviews]);

  useEffect(() => {
    saveLocal(LS_KEYS.settings, settings);
  }, [settings]);

  // Real-time Firebase Firestore subscriptions when configured
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setIsLoading(false);
      return;
    }

    const firestore = db;
    let seededCategories = false;
    let seededProducts = false;
    let seededSettings = false;
    let seededReviews = false;

    const unsubCategories = onSnapshot(
      collection(firestore, 'categories'),
      async (snapshot) => {
        if (snapshot.empty && !seededCategories) {
          seededCategories = true;
          try {
            const batch = writeBatch(firestore);
            DEFAULT_CATEGORIES.forEach((cat) => {
              batch.set(doc(firestore, 'categories', cat.id), cat);
            });
            await batch.commit();
          } catch (err) {
            console.warn('RAQIA: Could not seed categories:', err);
          }
          return;
        }
        const list: CategoryItem[] = snapshot.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<CategoryItem, 'id'>) }))
          .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
        if (list.length > 0) setCategories(list);
      },
      (err) => {
        console.warn('RAQIA: categories listener error:', err);
      }
    );

    const unsubProducts = onSnapshot(
      collection(firestore, 'products'),
      async (snapshot) => {
        if (snapshot.empty && !seededProducts) {
          seededProducts = true;
          try {
            const batch = writeBatch(firestore);
            DEFAULT_PRODUCTS.forEach((prod) => {
              const { id, ...rest } = prod;
              batch.set(doc(firestore, 'products', id), stripUndefined(rest));
            });
            await batch.commit();
          } catch (err) {
            console.warn('RAQIA: Could not seed products:', err);
          }
          setIsLoading(false);
          return;
        }
        const list: Product[] = snapshot.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }))
          .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
        setProducts(list);
        setIsLoading(false);
      },
      (err) => {
        console.warn('RAQIA: products listener error:', err);
        setIsLoading(false);
      }
    );

    const unsubReviews = onSnapshot(
      collection(firestore, 'reviews'),
      async (snapshot) => {
        if (snapshot.empty && !seededReviews) {
          seededReviews = true;
          try {
            const batch = writeBatch(firestore);
            DEFAULT_REVIEWS.forEach((rev) => {
              const { id, ...rest } = rev;
              batch.set(doc(firestore, 'reviews', id), stripUndefined(rest));
            });
            await batch.commit();
          } catch (err) {
            console.warn('RAQIA: Could not seed reviews:', err);
          }
          return;
        }
        const list: ReviewItem[] = snapshot.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<ReviewItem, 'id'>) }))
          .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
        setReviews(list);
      },
      (err) => {
        console.warn('RAQIA: reviews listener error:', err);
      }
    );

    const unsubSettings = onSnapshot(
      doc(firestore, 'settings', 'store'),
      async (snap) => {
        if (!snap.exists() && !seededSettings) {
          seededSettings = true;
          try {
            await setDoc(doc(firestore, 'settings', 'store'), DEFAULT_STORE_SETTINGS);
          } catch (err) {
            console.warn('RAQIA: Could not seed settings:', err);
          }
          return;
        }
        if (snap.exists()) {
          const data = snap.data() as Partial<StoreSettings>;
          setSettings({
            ...DEFAULT_STORE_SETTINGS,
            ...data,
            shippingRates: {
              ...DEFAULT_SHIPPING_RATES,
              ...(data.shippingRates ?? {}),
            },
          });
        }
      },
      (err) => {
        console.warn('RAQIA: settings listener error:', err);
      }
    );

    return () => {
      unsubCategories();
      unsubProducts();
      unsubReviews();
      unsubSettings();
    };
  }, []);

  const getShippingCost = (governorateAr: string): number => {
    if (!governorateAr) return 0;
    const rate = settings.shippingRates[governorateAr];
    if (typeof rate === 'number' && !Number.isNaN(rate)) return rate;
    return DEFAULT_SHIPPING_RATES[governorateAr] ?? 75;
  };

  // --- Categories CRUD ---
  const addCategory = async (data: Omit<CategoryItem, 'id'>) => {
    const slug =
      data.nameEn
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `cat-${Date.now()}`;
    const id = categories.some((c) => c.id === slug) ? `${slug}-${Date.now().toString(36)}` : slug;
    const payload: CategoryItem = {
      id,
      nameAr: data.nameAr.trim(),
      nameEn: data.nameEn.trim() || data.nameAr.trim(),
      order: data.order ?? categories.length + 1,
    };

    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'categories', id), stripUndefined(payload as unknown as Record<string, unknown>));
    } else {
      setCategories((prev) => [...prev, payload]);
    }
  };

  const updateCategory = async (id: string, data: Partial<Omit<CategoryItem, 'id'>>) => {
    const clean = stripUndefined(data as Record<string, unknown>);
    if (isFirebaseConfigured && db) {
      await updateDoc(doc(db, 'categories', id), clean);
    } else {
      setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
    }
  };

  const deleteCategory = async (id: string) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'categories', id));
    } else {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  // --- Products CRUD ---
  const addProduct = async (data: Omit<Product, 'id'>) => {
    const payload = {
      ...data,
      createdAt: Date.now(),
    };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'products'), stripUndefined(payload as unknown as Record<string, unknown>));
    } else {
      const localProd: Product = {
        ...payload,
        id: `raqia-${Date.now().toString(36)}`,
      };
      setProducts((prev) => [localProd, ...prev]);
    }
  };

  const updateProduct = async (id: string, data: Partial<Omit<Product, 'id'>>) => {
    const clean = stripUndefined(data as Record<string, unknown>);
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'products', id), clean, { merge: true });
    } else {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    }
  };

  const deleteProduct = async (id: string) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'products', id));
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // --- Reviews CRUD ---
  const addReview = async (data: Omit<ReviewItem, 'id'>) => {
    const payload = {
      ...data,
      createdAt: Date.now(),
    };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'reviews'), stripUndefined(payload as unknown as Record<string, unknown>));
    } else {
      const localReview: ReviewItem = {
        ...payload,
        id: `rev-${Date.now().toString(36)}`,
      };
      setReviews((prev) => [localReview, ...prev]);
    }
  };

  const deleteReview = async (id: string) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, 'reviews', id));
    } else {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  // --- Settings Update ---
  const updateSettings = async (partial: Partial<StoreSettings>) => {
    const next: StoreSettings = {
      ...settings,
      ...partial,
      shippingRates: {
        ...settings.shippingRates,
        ...(partial.shippingRates ?? {}),
      },
    };
    if (isFirebaseConfigured && db) {
      await setDoc(doc(db, 'settings', 'store'), stripUndefined(next as unknown as Record<string, unknown>), {
        merge: true,
      });
    } else {
      setSettings(next);
    }
  };

  return (
    <StoreContext.Provider
      value={{
        isLiveFirebase: Boolean(isFirebaseConfigured && db),
        isLoading,
        categories,
        products,
        reviews,
        settings,
        getShippingCost,
        addCategory,
        updateCategory,
        deleteCategory,
        addProduct,
        updateProduct,
        deleteProduct,
        addReview,
        deleteReview,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
