import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { COLOR_VARIANTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { buildQuickProductWhatsAppUrl } from '../utils/whatsapp';
import type { ColorId, Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  initialColor?: ColorId;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  initialColor,
  onClose,
}) => {
  const { lang, t, currency } = useLanguage();
  const { addItem, openCart } = useCart();
  const { settings } = useStore();
  const [selectedColor, setSelectedColor] = useState<ColorId>('gold');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(
        initialColor && product.colors.includes(initialColor)
          ? initialColor
          : product.colors[0] ?? 'gold'
      );
      setQuantity(1);
    }
  }, [product, initialColor]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const handleAddToCart = () => {
    if (!product || !product.inStock) return;
    addItem(product, selectedColor, quantity);
    onClose();
    openCart();
  };

  const discountPct =
    product?.discountPercentage && product.discountPercentage > 0
      ? product.discountPercentage
      : product?.oldPrice && product.oldPrice > product.price
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : null;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#231815]/65 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#C5A059]/50 bg-[#FAF7F2] shadow-warm-lg"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2]/95 text-[#4A0E1C] shadow-sm transition-colors hover:bg-[#5E1224] hover:text-[#F5EFE6]"
              aria-label={t('إغلاق', 'Close')}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Image Side */}
              <div className="relative bg-[#EDE3D2] md:col-span-6">
                <img
                  src={product.image}
                  alt={lang === 'ar' ? product.nameAr : product.nameEn}
                  className="aspect-square h-full w-full object-cover md:aspect-auto md:min-h-[460px]"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {product.badge && (
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md ${
                        product.badge === 'bestseller'
                          ? 'bg-[#5E1224] text-[#F5EFE6]'
                          : product.badge === 'sale'
                            ? 'bg-[#7A1B31] text-[#E5C98B]'
                            : 'bg-gold-gradient text-[#231815]'
                      }`}
                    >
                      {product.badge === 'bestseller'
                        ? t('الأكثر مبيعاً', 'Bestseller')
                        : product.badge === 'sale'
                          ? t('خصم خاص', 'Special Sale')
                          : t('وصل حديثاً', 'New Arrival')}
                    </span>
                  )}
                  {discountPct && (
                    <span className="rounded-full border border-[#C5A059]/60 bg-[#FAF7F2] px-3 py-1 text-center text-xs font-extrabold text-[#5E1224] shadow-sm">
                      {lang === 'ar' ? `خصم ${discountPct}%` : `-${discountPct}%`}
                    </span>
                  )}
                </div>
              </div>

              {/* Details Side */}
              <div className="flex flex-col p-6 sm:p-8 md:col-span-6">
                <span className="text-xs font-bold tracking-[0.18em] text-[#9E7834]">
                  {t('RAQIA • استانلس ستيل أصلي', 'RAQIA • GENUINE 316L STEEL')}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold leading-snug text-[#4A0E1C]">
                  {lang === 'ar' ? product.nameAr : product.nameEn}
                </h3>

                {/* Price */}
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#5E1224]">
                    {product.price.toLocaleString('en-US')}{' '}
                    <span className="text-sm font-bold text-[#9E7834]">{currency}</span>
                  </span>
                  {product.oldPrice && product.oldPrice > product.price && (
                    <span className="text-base text-[#6E6259] line-through">
                      {product.oldPrice.toLocaleString('en-US')} {currency}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3D3532]">
                  {lang === 'ar' ? product.descriptionAr : product.descriptionEn}
                </p>

                {/* Specs */}
                {product.specsAr && product.specsAr.length > 0 && (
                  <ul className="mt-5 grid grid-cols-1 gap-2 rounded-2xl border border-[#DFD3C3] bg-[#F5EFE6] p-4 sm:grid-cols-2">
                    {(lang === 'ar' ? product.specsAr : product.specsEn).map((spec, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-semibold text-[#3D3532]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5E1224]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Color Selector */}
                <div className="mt-5">
                  <p className="mb-2.5 text-xs font-bold text-[#4A0E1C]">
                    {t('اختاري اللون:', 'Choose Finish:')}{' '}
                    <span className="text-[#9E7834]">
                      {COLOR_VARIANTS[selectedColor]
                        ? lang === 'ar'
                          ? COLOR_VARIANTS[selectedColor].nameAr
                          : COLOR_VARIANTS[selectedColor].nameEn
                        : ''}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {product.colors.map((colorId) => {
                      const variant = COLOR_VARIANTS[colorId];
                      if (!variant) return null;
                      const active = selectedColor === colorId;
                      return (
                        <button
                          key={colorId}
                          type="button"
                          onClick={() => setSelectedColor(colorId)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                            active
                              ? 'border-[#5E1224] bg-[#EDE3D2] text-[#4A0E1C] ring-1 ring-[#C5A059]'
                              : 'border-[#DFD3C3] bg-[#FAF7F2] text-[#3D3532] hover:border-[#C5A059]'
                          }`}
                        >
                          <span
                            className="h-4 w-4 rounded-full border border-[#231815]/15"
                            style={{ backgroundColor: variant.hex }}
                          />
                          <span>{lang === 'ar' ? variant.nameAr : variant.nameEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-[#4A0E1C]">
                    {t('الكمية:', 'Quantity:')}
                  </span>
                  <div className="inline-flex items-center rounded-full border border-[#DFD3C3] bg-[#F5EFE6] p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#4A0E1C] transition-colors hover:bg-[#EDE3D2]"
                      aria-label={t('إنقاص الكمية', 'Decrease quantity')}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[36px] text-center text-sm font-extrabold text-[#231815]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#4A0E1C] transition-colors hover:bg-[#EDE3D2]"
                      aria-label={t('زيادة الكمية', 'Increase quantity')}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <motion.button
                    type="button"
                    disabled={!product.inStock}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAddToCart}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5E1224] py-3.5 text-sm font-bold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#E5C98B]" />
                    <span>
                      {product.inStock
                        ? `${t('أضف للسلة', 'Add to Bag')} • ${(
                            product.price * quantity
                          ).toLocaleString('en-US')} ${currency}`
                        : t('نفدت الكمية حالياً', 'Currently Out of Stock')}
                    </span>
                  </motion.button>

                  <a
                    href={buildQuickProductWhatsAppUrl(
                      product,
                      selectedColor,
                      quantity,
                      settings.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#C5A059] bg-[#FAF7F2] py-3 text-sm font-bold text-[#4A0E1C] transition-colors hover:bg-[#EDE3D2]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#5E1224]" />
                    <span>{t('اطلب الآن عبر واتساب', 'Instant Order via WhatsApp')}</span>
                  </a>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#6E6259]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>
                    {t(
                      'معاينة الطلب متاحة قبل الاستلام • استبدال خلال 14 يوم',
                      'Inspection upon delivery • 14-day easy exchange'
                    )}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
