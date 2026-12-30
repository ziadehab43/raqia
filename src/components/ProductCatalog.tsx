import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { COLOR_VARIANTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import type { ColorId, Product } from '../types';

interface ProductCatalogProps {
  onQuickView: (product: Product, color: ColorId) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onQuickView }) => {
  const { lang, t, currency } = useLanguage();
  const { addItem } = useCart();
  const { categories, products } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedColors, setSelectedColors] = useState<Record<string, ColorId>>({});

  // If the active category was deleted from admin, fall back to 'all'
  const effectiveCategory = useMemo(() => {
    if (activeCategory === 'all') return 'all';
    return categories.some((c) => c.id === activeCategory) ? activeCategory : 'all';
  }, [activeCategory, categories]);

  const filteredProducts = useMemo(() => {
    if (effectiveCategory === 'all') return products;
    return products.filter((p) => p.category === effectiveCategory);
  }, [effectiveCategory, products]);

  const allTabs = useMemo(
    () => [
      { id: 'all', nameAr: 'الكل', nameEn: 'All' },
      ...categories,
    ],
    [categories]
  );

  const getProductColor = (product: Product): ColorId => {
    const first = product.colors[0] ?? 'gold';
    return selectedColors[product.id] ?? first;
  };

  return (
    <section id="products" className="relative bg-[#F5EFE6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-[#9E7834]">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            {t('مجموعتنا المختارة', 'SIGNATURE COLLECTION')}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#4A0E1C] sm:text-4xl">
            {t('تألقي بقطع صُممت لترافقكِ طويلاً', 'Timeless Pieces Made for You')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6E6259] sm:text-base">
            {t(
              'اختاري اللون المفضل لديكِ من بين الذهبي، الفضي أو الروز جولد واطلبي مباشرة عبر السلة أو واتساب.',
              'Pick your favorite finish—Gold, Silver, or Rose Gold—and order seamlessly via bag or WhatsApp.'
            )}
          </p>
        </motion.div>

        {/* Dynamic Category Filter Tabs with shared layoutId */}
        <div className="mt-10 flex items-center justify-center">
          <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-[#DFD3C3] bg-[#FAF7F2] p-1.5 shadow-warm">
            {allTabs.map((category) => {
              const isActive = effectiveCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                    isActive ? 'text-[#F5EFE6]' : 'text-[#3D3532] hover:text-[#5E1224]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#5E1224] shadow-burgundy-glow"
                    />
                  )}
                  <span className="relative z-10">
                    {lang === 'ar' ? category.nameAr : category.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty Category State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#C5A059]/60 bg-[#FAF7F2] py-16 text-center">
            <p className="text-base font-bold text-[#4A0E1C]">
              {t('لا توجد منتجات في هذا القسم حالياً', 'No products in this category yet')}
            </p>
            <p className="mt-1 text-xs text-[#6E6259]">
              {t('سيتم إضافة قطع جديدة قريباً جداً ✨', 'New pieces will be added very soon ✨')}
            </p>
          </div>
        ) : (
          /* Products Grid */
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const activeColor = getProductColor(product);
                const title = lang === 'ar' ? product.nameAr : product.nameEn;
                const discountPct =
                  product.discountPercentage && product.discountPercentage > 0
                    ? product.discountPercentage
                    : product.oldPrice && product.oldPrice > product.price
                      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                      : null;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#DFD3C3] bg-[#FAF7F2] shadow-warm transition-all duration-300 hover:border-[#C5A059] hover:shadow-gold"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[4/4.3] overflow-hidden bg-[#EDE3D2]">
                      <img
                        src={product.image}
                        alt={title}
                        loading="lazy"
                        onClick={() => onQuickView(product, activeColor)}
                        className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#350914]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      {/* Top Badges */}
                      <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                        {product.badge ? (
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
                              product.badge === 'bestseller'
                                ? 'bg-[#5E1224] text-[#F5EFE6] border border-[#E5C98B]/40'
                                : product.badge === 'sale'
                                  ? 'bg-[#7A1B31] text-[#E5C98B] border border-[#E5C98B]/50'
                                  : 'bg-gold-gradient text-[#231815]'
                            }`}
                          >
                            {product.badge === 'bestseller'
                              ? t('الأكثر مبيعاً', 'Bestseller')
                              : product.badge === 'sale'
                                ? t('خصم', 'Sale')
                                : t('جديد', 'New')}
                          </span>
                        ) : (
                          <span />
                        )}

                        {discountPct && (
                          <span className="rounded-full bg-[#FAF7F2]/95 px-2.5 py-1 text-[11px] font-extrabold text-[#5E1224] shadow-sm border border-[#C5A059]/40">
                            {lang === 'ar' ? `خصم ${discountPct}%` : `-${discountPct}%`}
                          </span>
                        )}
                      </div>

                      {!product.inStock && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#231815]/50 backdrop-blur-[2px]">
                          <span className="rounded-full bg-[#FAF7F2] px-4 py-1.5 text-xs font-extrabold text-[#5E1224]">
                            {t('نفدت الكمية', 'Out of Stock')}
                          </span>
                        </div>
                      )}

                      {/* Slide-Up Quick Action on Hover */}
                      <div className="absolute inset-x-3 bottom-3 flex translate-y-4 items-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => onQuickView(product, activeColor)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E5C98B]/70 bg-[#FAF7F2]/95 py-2.5 text-xs font-bold text-[#4A0E1C] backdrop-blur-sm transition-colors hover:bg-[#EDE3D2]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{t('عرض التفاصيل', 'Quick View')}</span>
                        </button>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3
                        onClick={() => onQuickView(product, activeColor)}
                        className="cursor-pointer text-base font-extrabold leading-snug text-[#231815] transition-colors group-hover:text-[#5E1224]"
                      >
                        {title}
                      </h3>

                      {/* Color Dots */}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {product.colors.map((colorId) => {
                            const variant = COLOR_VARIANTS[colorId];
                            if (!variant) return null;
                            const isSelected = activeColor === colorId;
                            return (
                              <button
                                key={colorId}
                                type="button"
                                onClick={() =>
                                  setSelectedColors((prev) => ({ ...prev, [product.id]: colorId }))
                                }
                                title={lang === 'ar' ? variant.nameAr : variant.nameEn}
                                aria-label={lang === 'ar' ? variant.nameAr : variant.nameEn}
                                className={`h-5 w-5 rounded-full border transition-all ${
                                  isSelected
                                    ? 'scale-110 border-[#5E1224] ring-2 ring-[#C5A059] ring-offset-2 ring-offset-[#FAF7F2]'
                                    : 'border-[#DFD3C3] hover:scale-105'
                                }`}
                                style={{ backgroundColor: variant.hex }}
                              />
                            );
                          })}
                        </div>
                        <span className="text-[11px] font-semibold text-[#6E6259]">
                          {COLOR_VARIANTS[activeColor]
                            ? lang === 'ar'
                              ? COLOR_VARIANTS[activeColor].nameAr
                              : COLOR_VARIANTS[activeColor].nameEn
                            : ''}
                        </span>
                      </div>

                      {/* Price */}
                      <div className="mt-4 flex items-baseline gap-2.5">
                        <span className="text-xl font-extrabold text-[#4A0E1C]">
                          {product.price.toLocaleString('en-US')}{' '}
                          <span className="text-xs font-bold text-[#9E7834]">{currency}</span>
                        </span>
                        {product.oldPrice && product.oldPrice > product.price && (
                          <span className="text-sm font-medium text-[#6E6259] line-through">
                            {product.oldPrice.toLocaleString('en-US')} {currency}
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-auto pt-4 flex items-center gap-2">
                        <motion.button
                          type="button"
                          disabled={!product.inStock}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => addItem(product, activeColor, 1)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5E1224] py-2.5 px-4 text-xs font-bold text-[#F5EFE6] shadow-sm transition-colors hover:bg-[#7A1B31] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                        >
                          <ShoppingBag className="h-4 w-4 text-[#E5C98B]" />
                          <span>
                            {product.inStock
                              ? t('أضف للسلة', 'Add to Bag')
                              : t('غير متاح', 'Unavailable')}
                          </span>
                        </motion.button>
                        <button
                          type="button"
                          onClick={() => onQuickView(product, activeColor)}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] text-[#4A0E1C] transition-colors hover:border-[#C5A059] hover:text-[#5E1224] lg:hidden"
                          aria-label={t('عرض التفاصيل', 'Quick View')}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
