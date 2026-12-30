import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { COLOR_VARIANTS, GOVERNORATES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';
import type { CheckoutFormData } from '../types';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();
  const { lang, isRtl, t, currency } = useLanguage();
  const { settings, getShippingCost } = useStore();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    governorate: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const shippingFee = form.governorate ? getShippingCost(form.governorate) : 0;
  const grandTotal = subtotal + shippingFee;

  const validate = () => {
    const next: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = t('يرجى إدخال الاسم بالكامل', 'Please enter your full name');
    }
    if (!form.governorate.trim()) {
      next.governorate = t('يرجى اختيار المحافظة لحساب مصاريف الشحن', 'Please select your governorate');
    }
    if (!form.address.trim() || form.address.trim().length < 5) {
      next.address = t('يرجى كتابة العنوان بالتفصيل', 'Please enter a detailed address');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const url = buildWhatsAppOrderUrl(items, form, shippingFee, settings.whatsappNumber);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#231815]/60 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t('سلة التسوق', 'Shopping Cart')}
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`fixed inset-y-0 z-10 flex w-full max-w-md flex-col bg-[#FAF7F2] shadow-warm-lg ${
              isRtl ? 'left-0 border-r border-[#DFD3C3]' : 'right-0 border-l border-[#DFD3C3]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C5A059]/40 bg-[#5E1224] px-5 py-4 text-[#F5EFE6]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E5C98B]" />
                <h2 className="text-lg font-extrabold">
                  {t('سلة التسوق', 'Your Bag')}{' '}
                  <span className="text-sm font-semibold text-[#E5C98B]">({totalItems})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#4A0E1C] text-[#F5EFE6] transition-colors hover:bg-[#7A1B31]"
                aria-label={t('إغلاق السلة', 'Close cart')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[#DFD3C3] bg-[#EDE3D2] text-[#5E1224]">
                    <ShoppingBag className="h-9 w-9" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#4A0E1C]">
                    {t('سلتكِ فارغة حالياً', 'Your bag is currently empty')}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6E6259]">
                    {t(
                      'تصفحي مجموعتنا من الإكسسوارات الأصلية وأضيفي قطعكِ المفضلة.',
                      'Explore our waterproof collection and add your favorite pieces.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-6 rounded-full bg-[#5E1224] px-7 py-3 text-sm font-bold text-[#F5EFE6] transition-colors hover:bg-[#7A1B31]"
                  >
                    {t('تصفحي المنتجات', 'Browse Collection')}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Cart Items */}
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const variant = COLOR_VARIANTS[item.color];
                        const name = lang === 'ar' ? item.product.nameAr : item.product.nameEn;
                        return (
                          <motion.li
                            key={`${item.product.id}-${item.color}`}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                            className="flex gap-3.5 rounded-2xl border border-[#DFD3C3] bg-[#F5EFE6] p-3"
                          >
                            <img
                              src={item.product.image}
                              alt={name}
                              className="h-20 w-20 shrink-0 rounded-xl border border-[#DFD3C3] object-cover"
                            />
                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="truncate text-sm font-extrabold text-[#231815]">
                                    {name}
                                  </h4>
                                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#6E6259]">
                                    <span
                                      className="inline-block h-3 w-3 rounded-full border border-[#231815]/15"
                                      style={{ backgroundColor: variant.hex }}
                                    />
                                    <span>{lang === 'ar' ? variant.nameAr : variant.nameEn}</span>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.product.id, item.color)}
                                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#6E6259] transition-colors hover:bg-[#5E1224]/10 hover:text-[#5E1224]"
                                  aria-label={t('إزالة المنتج', 'Remove item')}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              <div className="mt-2 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-[#DFD3C3] bg-[#FAF7F2] p-0.5">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.color, -1)}
                                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#4A0E1C] hover:bg-[#EDE3D2]"
                                    aria-label={t('إنقاص', 'Decrease')}
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="min-w-[26px] text-center text-xs font-extrabold text-[#231815]">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.product.id, item.color, 1)}
                                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#4A0E1C] hover:bg-[#EDE3D2]"
                                    aria-label={t('زيادة', 'Increase')}
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>

                                <span className="text-sm font-extrabold text-[#4A0E1C]">
                                  {(item.product.price * item.quantity).toLocaleString('en-US')}{' '}
                                  <span className="text-[11px] font-bold text-[#9E7834]">
                                    {currency}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>

                  {/* Checkout Form */}
                  <form id="raqia-checkout-form" onSubmit={handleCheckout} className="space-y-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-[1px] flex-1 bg-[#DFD3C3]" />
                      <span className="text-xs font-extrabold text-[#4A0E1C]">
                        {t('بيانات الشحن والتوصيل', 'Delivery Details')}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#DFD3C3]" />
                    </div>

                    {/* Full Name */}
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                        {t('الاسم بالكامل', 'Full Name')} <span className="text-[#5E1224]">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, fullName: e.target.value }));
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder={t('مثال: مريم أحمد', 'e.g. Mariam Ahmed')}
                        className={`w-full rounded-xl border bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] placeholder-[#6E6259]/75 transition-colors focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none ${
                          errors.fullName ? 'border-[#5E1224]' : 'border-[#DFD3C3]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#5E1224]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Governorate Dropdown (All 27 Governorates with Live Shipping Cost) */}
                    <div>
                      <label className="mb-1 flex items-center justify-between text-xs font-bold text-[#3D3532]">
                        <span>
                          {t('المحافظة', 'Governorate')} <span className="text-[#5E1224]">*</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#9E7834]">
                          <Truck className="h-3 w-3" />
                          {t('شحن من الإسكندرية', 'Ships from Alexandria')}
                        </span>
                      </label>
                      <select
                        value={form.governorate}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, governorate: e.target.value }));
                          if (errors.governorate)
                            setErrors((p) => ({ ...p, governorate: undefined }));
                        }}
                        className={`w-full rounded-xl border bg-[#F5EFE6] px-3.5 py-2.5 text-sm font-medium text-[#231815] transition-colors focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none ${
                          errors.governorate ? 'border-[#5E1224]' : 'border-[#DFD3C3]'
                        }`}
                      >
                        <option value="">
                          {t('اختاري المحافظة لحساب الشحن...', 'Select governorate...')}
                        </option>
                        {GOVERNORATES.map((g) => {
                          const rate = getShippingCost(g.ar);
                          return (
                            <option key={g.id} value={g.ar}>
                              {lang === 'ar'
                                ? `${g.ar} — (${rate} ج.م شحن)`
                                : `${g.en} — (${rate} EGP shipping)`}
                            </option>
                          );
                        })}
                      </select>
                      {errors.governorate && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#5E1224]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.governorate}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                        {t('العنوان بالتفصيل', 'Detailed Address')}{' '}
                        <span className="text-[#5E1224]">*</span>
                      </label>
                      <textarea
                        rows={2}
                        value={form.address}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, address: e.target.value }));
                          if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
                        }}
                        placeholder={t(
                          'المنطقة، اسم الشارع، رقم العمارة والشقة...',
                          'District, street, building & apartment...'
                        )}
                        className={`w-full resize-none rounded-xl border bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] placeholder-[#6E6259]/75 transition-colors focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none ${
                          errors.address ? 'border-[#5E1224]' : 'border-[#DFD3C3]'
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#5E1224]">
                          <AlertCircle className="h-3 w-3" />
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* Notes (Optional) */}
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#3D3532]">
                        {t('ملاحظات إضافية (اختياري)', 'Additional Notes (Optional)')}
                      </label>
                      <input
                        type="text"
                        value={form.notes}
                        onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                        placeholder={t(
                          'تغليف هدية، ميعاد مناسب للتوصيل...',
                          'Gift wrap note, preferred delivery time...'
                        )}
                        className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] placeholder-[#6E6259]/75 transition-colors focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
                      />
                    </div>

                    {/* Dynamic Shipping & Grand Total Summary */}
                    <div className="space-y-2 rounded-2xl border border-[#C5A059]/55 bg-[#EDE3D2] p-4">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#3D3532]">
                        <span>{t('المجموع الفرعي', 'Subtotal')}</span>
                        <span>
                          {subtotal.toLocaleString('en-US')} {currency}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold text-[#3D3532]">
                        <span>
                          {form.governorate
                            ? t(`مصاريف الشحن (${form.governorate})`, `Shipping (${form.governorate})`)
                            : t('مصاريف الشحن', 'Shipping Fee')}
                        </span>
                        <span className="text-[#4A0E1C]">
                          {form.governorate
                            ? `${shippingFee.toLocaleString('en-US')} ${currency}`
                            : t('اختاري المحافظة', 'Select governorate')}
                        </span>
                      </div>

                      <div className="my-1 border-t border-[#C5A059]/40" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#4A0E1C]">
                          {t('الإجمالي النهائي', 'Grand Total')}
                        </span>
                        <span className="text-xl font-extrabold text-[#5E1224]">
                          {grandTotal.toLocaleString('en-US')}{' '}
                          <span className="text-xs font-bold text-[#9E7834]">{currency}</span>
                        </span>
                      </div>
                    </div>

                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 rounded-xl border border-[#C5A059] bg-[#EDE3D2] px-3 py-2 text-xs font-bold text-[#4A0E1C]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5E1224]" />
                        <span>
                          {t(
                            'تم تجهيز رسالة طلبك! اضغطي إرسال في واتساب لتأكيد الطلب.',
                            'Your order message is ready! Tap Send in WhatsApp to confirm.'
                          )}
                        </span>
                      </motion.div>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Sticky Footer Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#DFD3C3] bg-[#FAF7F2] p-4 shadow-[0_-6px_24px_rgba(74,14,28,0.06)]">
                <motion.button
                  type="submit"
                  form="raqia-checkout-form"
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#5E1224] py-4 text-sm font-extrabold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] sm:text-base"
                >
                  <MessageCircle className="h-5 w-5 text-[#E5C98B]" />
                  <span>
                    {t('إتمام الطلب عبر واتساب', 'Complete Order via WhatsApp')}
                    {form.governorate ? ` • ${grandTotal.toLocaleString('en-US')} ${currency}` : ''}
                  </span>
                </motion.button>
                <p className="mt-2 text-center text-[11px] font-medium text-[#6E6259]">
                  {t(
                    'الدفع عند الاستلام • فودافون كاش • إنستاباي',
                    'Cash on Delivery • Vodafone Cash • InstaPay'
                  )}
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
