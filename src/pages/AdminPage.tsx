import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  Lock,
  LogOut,
  MessageSquareQuote,
  Package,
  Percent,
  Settings,
  ShieldCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminCategoriesTab } from '../components/admin/AdminCategoriesTab';
import { AdminDiscountsTab } from '../components/admin/AdminDiscountsTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import { AdminReviewsTab } from '../components/admin/AdminReviewsTab';

type AdminTab = 'products' | 'categories' | 'discounts' | 'settings' | 'reviews';

const ADMIN_SESSION_KEY = 'raqia_admin_unlocked';
const EXPECTED_PIN = (import.meta.env.VITE_ADMIN_PIN as string | undefined) || '1234';

export const AdminPage: React.FC = () => {
  const { isLiveFirebase, products, categories, reviews } = useStore();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [toast, setToast] = useState<string | null>(null);

  // Force Arabic RTL for the Admin Dashboard
  useEffect(() => {
    const prevDir = document.documentElement.dir;
    const prevLang = document.documentElement.lang;
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
    return () => {
      document.documentElement.dir = prevDir;
      document.documentElement.lang = prevLang;
    };
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === EXPECTED_PIN) {
      setUnlocked(true);
      setPinError('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore storage error
      }
    } else {
      setPinError('رمز الدخول غير صحيح، يرجى المحاولة مرة أخرى');
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    setPinInput('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { id: 'products', label: 'المنتجات', icon: Package, count: products.length },
    { id: 'categories', label: 'الأقسام', icon: FolderKanban, count: categories.length },
    { id: 'discounts', label: 'الخصومات', icon: Percent },
    { id: 'settings', label: 'أسعار الشحن والإعدادات', icon: Settings },
    { id: 'reviews', label: 'آراء العميلات', icon: MessageSquareQuote, count: reviews.length },
  ];

  if (!unlocked) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F5EFE6] via-[#EDE3D2] to-[#F5EFE6] px-4 py-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full max-w-md overflow-hidden rounded-[2rem] border border-[#C5A059]/60 bg-[#FAF7F2] shadow-warm-lg"
        >
          <div className="bg-[#5E1224] px-6 py-8 text-center text-[#F5EFE6]">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-[#231815] shadow-gold">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-luxury text-2xl font-bold tracking-[0.22em]">RAQIA</h1>
            <p className="mt-1 text-xs font-semibold text-[#E5C98B]">
              لوحة تحكم الإدارة المحمية
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6 sm:p-8">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#4A0E1C]">
                أدخلي رمز الدخول (PIN)
              </label>
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="••••"
                className="w-full rounded-2xl border border-[#DFD3C3] bg-[#F5EFE6] px-4 py-3.5 text-center text-2xl font-extrabold tracking-[0.5em] text-[#4A0E1C] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
              />
              {pinError && (
                <p className="mt-2 text-center text-xs font-bold text-[#5E1224]">{pinError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#5E1224] py-3.5 text-sm font-extrabold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31]"
            >
              دخول لوحة التحكم
            </button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <Link
                to="/"
                className="inline-flex items-center gap-1 font-bold text-[#9E7834] hover:text-[#5E1224]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                العودة للمتجر
              </Link>
              <span className="text-[#6E6259]">الرمز الافتراضي: 1234</span>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F5EFE6] text-[#3D3532]">
      {/* Sticky Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#C5A059]/45 bg-[#5E1224] text-[#F5EFE6] shadow-warm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-gradient text-[#231815]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-luxury text-lg font-bold tracking-[0.2em]">RAQIA</h1>
                <span className="rounded-full bg-[#4A0E1C] px-2.5 py-0.5 text-[11px] font-bold text-[#E5C98B]">
                  لوحة التحكم
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#F5EFE6]/80">
                {isLiveFirebase ? (
                  <>
                    <Wifi className="h-3 w-3 text-[#E5C98B]" />
                    <span>متصل مباشرة بـ Firebase Firestore</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3 w-3 text-[#E5C98B]" />
                    <span>وضع المعاينة المحلية (بدون مفاتيح Firebase)</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C98B]/50 bg-[#4A0E1C] px-4 py-2 text-xs font-bold text-[#F5EFE6] transition-colors hover:bg-[#7A1B31]"
            >
              <ArrowRight className="h-3.5 w-3.5 text-[#E5C98B]" />
              <span>عرض المتجر</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-3.5 py-2 text-xs font-extrabold text-[#231815]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* 5 Tabs Navigation */}
        <div className="no-scrollbar mb-7 flex items-center gap-2 overflow-x-auto rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-1.5 shadow-warm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  active ? 'text-[#F5EFE6]' : 'text-[#3D3532] hover:text-[#5E1224]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="adminActiveTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#5E1224] shadow-burgundy-glow"
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 ${active ? 'text-[#E5C98B]' : 'text-[#9E7834]'}`} />
                <span className="relative z-10">{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      active ? 'bg-[#E5C98B] text-[#231815]' : 'bg-[#EDE3D2] text-[#4A0E1C]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Tab View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {activeTab === 'products' && <AdminProductsTab onNotify={notify} />}
            {activeTab === 'categories' && <AdminCategoriesTab onNotify={notify} />}
            {activeTab === 'discounts' && <AdminDiscountsTab onNotify={notify} />}
            {activeTab === 'settings' && <AdminSettingsTab onNotify={notify} />}
            {activeTab === 'reviews' && <AdminReviewsTab onNotify={notify} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Admin Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-[#C5A059] bg-[#4A0E1C] px-4 py-3 text-xs font-bold text-[#F5EFE6] shadow-warm-lg"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5C98B]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
