import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const { lang, isRtl, t, currency } = useLanguage();
  const { products, categories } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) => {
      const cat = categories.find((c) => c.id === p.category);
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.descriptionAr.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        cat?.nameAr.toLowerCase().includes(q) ||
        cat?.nameEn.toLowerCase().includes(q)
      );
    });
  }, [query, products, categories]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#231815]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DFD3C3] bg-[#FAF7F2] shadow-warm-lg"
          >
            <div className="flex items-center gap-3 border-b border-[#DFD3C3] bg-[#F5EFE6] px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#5E1224]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'ابحثي عن خاتم، سلسلة، سوار، خلخال أو طقم...',
                  'Search rings, necklaces, bracelets, anklets...'
                )}
                className="w-full bg-transparent text-base font-medium text-[#231815] placeholder-[#6E6259] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] text-[#4A0E1C] transition-colors hover:bg-[#5E1224] hover:text-[#F5EFE6]"
                aria-label={t('إغلاق البحث', 'Close search')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
              <p className="mb-3 px-1 text-xs font-semibold text-[#6E6259]">
                {query.trim()
                  ? t(`النتائج (${results.length})`, `Results (${results.length})`)
                  : t('قطع مقترحة لكِ', 'Recommended for you')}
              </p>

              {results.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DFD3C3] bg-[#F5EFE6]/60 py-12 text-center">
                  <p className="text-sm font-semibold text-[#4A0E1C]">
                    {t('لم نجد منتجات مطابقة لبحثك', 'No matching products found')}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6259]">
                    {t('جرّبي كلمة بحث أخرى مثل "خاتم" أو "خلخال"', 'Try another keyword like "ring" or "anklet"')}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="group flex items-center gap-3.5 rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-2.5 text-start transition-all hover:border-[#C5A059] hover:bg-[#F5EFE6] hover:shadow-warm"
                    >
                      <img
                        src={product.image}
                        alt={lang === 'ar' ? product.nameAr : product.nameEn}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-sm font-bold text-[#231815] group-hover:text-[#5E1224]">
                          {lang === 'ar' ? product.nameAr : product.nameEn}
                        </h4>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-bold text-[#5E1224]">
                            {product.price.toLocaleString('en-US')} {currency}
                          </span>
                          {product.oldPrice && (
                            <span className="text-xs text-[#6E6259] line-through">
                              {product.oldPrice.toLocaleString('en-US')}
                            </span>
                          )}
                        </div>
                      </div>
                      {isRtl ? (
                        <ArrowLeft className="h-4 w-4 shrink-0 text-[#C5A059] transition-transform group-hover:-translate-x-1" />
                      ) : (
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#C5A059] transition-transform group-hover:translate-x-1" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
