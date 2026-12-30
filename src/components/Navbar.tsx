import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Instagram, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { TikTokIcon } from './SocialIcons';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const { totalItems, openCart } = useCart();
  const { lang, toggleLang, t } = useLanguage();
  const { settings } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: t('الرئيسية', 'Home') },
    { href: '#products', label: t('المنتجات', 'Collection') },
    { href: '#features', label: t('المميزات', 'Features') },
    { href: '#reviews', label: t('آراء العملاء', 'Reviews') },
    { href: '#faq', label: t('الأسئلة الشائعة', 'FAQ') },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 bg-[#F5EFE6]/85 backdrop-blur-md border-b ${
        scrolled
          ? 'border-[#C5A059]/60 shadow-warm py-2.5'
          : 'border-[#C5A059]/35 py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Button + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] text-[#4A0E1C] transition-colors hover:border-[#C5A059] hover:text-[#5E1224] lg:hidden"
            aria-label={t('فتح القائمة', 'Open menu')}
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="#hero"
            className="group flex flex-col items-start leading-none focus:outline-none"
          >
            <span className="font-luxury text-2xl font-bold tracking-[0.22em] text-[#4A0E1C] transition-colors group-hover:text-[#5E1224] sm:text-[28px]">
              RAQIA
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#9E7834]">
              {t('راقية للإكسسوارات', 'FINE ACCESSORIES')}
            </span>
          </a>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-semibold text-[#3D3532] transition-colors hover:text-[#5E1224]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-center scale-x-0 bg-gradient-to-r from-[#B88E44] via-[#C5A059] to-[#5E1224] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Sleek Social Icons (Desktop) */}
          <div className="hidden items-center gap-1.5 md:flex">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] text-[#4A0E1C] transition-all hover:border-[#C5A059] hover:bg-[#5E1224] hover:text-[#E5C98B]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={settings.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] text-[#4A0E1C] transition-all hover:border-[#C5A059] hover:bg-[#5E1224] hover:text-[#E5C98B]"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>

          {/* AR / EN Toggle */}
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DFD3C3] bg-[#FAF7F2] px-3 text-xs font-bold text-[#4A0E1C] transition-all hover:border-[#C5A059] hover:shadow-sm"
            aria-label={t('التبديل إلى الإنجليزية', 'Switch to Arabic')}
          >
            <Globe className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {/* Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] text-[#4A0E1C] transition-all hover:border-[#C5A059] hover:text-[#5E1224] hover:shadow-sm"
            aria-label={t('بحث عن منتج', 'Search products')}
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          {/* Cart Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={openCart}
            className="relative inline-flex h-10 items-center gap-2 rounded-full bg-[#5E1224] px-3.5 text-sm font-semibold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] sm:px-4"
            aria-label={t('فتح سلة التسوق', 'Open shopping cart')}
          >
            <ShoppingBag className="h-[18px] w-[18px] text-[#E5C98B]" />
            <span className="hidden sm:inline">{t('السلة', 'Bag')}</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-gradient px-1 text-[11px] font-bold text-[#231815]"
              >
                {totalItems}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#231815]/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className={`fixed inset-y-0 z-50 flex w-72 max-w-[82vw] flex-col bg-[#FAF7F2] shadow-warm-lg lg:hidden ${
                lang === 'ar'
                  ? 'right-0 border-l border-[#DFD3C3]'
                  : 'left-0 border-r border-[#DFD3C3]'
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#DFD3C3] bg-[#5E1224] px-5 py-4 text-[#F5EFE6]">
                <span className="font-luxury text-xl font-bold tracking-[0.2em]">RAQIA</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#4A0E1C] text-[#F5EFE6] transition-colors hover:bg-[#7A1B31]"
                  aria-label={t('إغلاق القائمة', 'Close menu')}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-semibold text-[#231815] transition-colors hover:bg-[#EDE3D2] hover:text-[#5E1224]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto border-t border-[#DFD3C3] p-5">
                <div className="mb-3 flex items-center gap-2.5">
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#4A0E1C] hover:border-[#C5A059] hover:text-[#5E1224]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#4A0E1C] hover:border-[#C5A059] hover:text-[#5E1224]"
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-[#6E6259]">
                  {t(
                    'إكسسوارات استانلس ستيل 316L أصلية ضد الماء والصدأ مع تغليف فاخر مناسب للهدايا.',
                    'Genuine 316L waterproof stainless steel jewelry with luxury gift packaging.'
                  )}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
