import React, { useState } from 'react';
import { Percent, Save, Sparkles, Tag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';

interface AdminDiscountsTabProps {
  onNotify: (msg: string) => void;
}

export const AdminDiscountsTab: React.FC<AdminDiscountsTabProps> = ({ onNotify }) => {
  const { products, settings, updateProduct, updateSettings } = useStore();

  const [promoAr, setPromoAr] = useState(settings.promoBannerAr);
  const [promoEn, setPromoEn] = useState(settings.promoBannerEn);
  const [savingBanner, setSavingBanner] = useState(false);
  const [draftSalePrices, setDraftSalePrices] = useState<Record<string, string>>({});

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBanner(true);
    try {
      await updateSettings({
        promoBannerAr: promoAr.trim(),
        promoBannerEn: promoEn.trim(),
      });
      onNotify('تم تحديث شريط الإعلان الترويجي بنجاح ✨');
    } catch {
      onNotify('تعذر تحديث الشريط');
    } finally {
      setSavingBanner(false);
    }
  };

  const handleApplyDiscount = async (product: Product) => {
    const basePrice =
      product.oldPrice && product.oldPrice > product.price ? product.oldPrice : product.price;
    const raw = draftSalePrices[product.id];
    const salePrice = Number(raw);
    if (!raw || Number.isNaN(salePrice) || salePrice <= 0 || salePrice >= basePrice) {
      onNotify(`يرجى إدخال سعر خصم أقل من السعر الأساسي (${basePrice} ج.م)`);
      return;
    }

    const discountPercentage = Math.round(((basePrice - salePrice) / basePrice) * 100);
    try {
      await updateProduct(product.id, {
        price: salePrice,
        oldPrice: basePrice,
        discountPercentage,
        badge: 'sale',
      });
      setDraftSalePrices((prev) => ({ ...prev, [product.id]: '' }));
      onNotify(`تم تطبيق خصم ${discountPercentage}% على "${product.nameAr}"`);
    } catch {
      onNotify('تعذر تطبيق الخصم');
    }
  };

  const handleRemoveDiscount = async (product: Product) => {
    const originalPrice =
      product.oldPrice && product.oldPrice > product.price ? product.oldPrice : product.price;
    try {
      await updateProduct(product.id, {
        price: originalPrice,
        oldPrice: undefined,
        discountPercentage: undefined,
        badge: product.badge === 'sale' ? undefined : product.badge,
      });
      onNotify(`تم إلغاء الخصم عن "${product.nameAr}"`);
    } catch {
      onNotify('تعذر إلغاء الخصم');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-[#4A0E1C]">إدارة الخصومات والشريط الترويجي</h2>
        <p className="text-xs text-[#6E6259]">
          تحكمي في رسالة الشريط العلوي وطبّقي أو أزيلي خصومات سريعة على المنتجات.
        </p>
      </div>

      {/* Store-wide Promo Banner */}
      <form
        onSubmit={handleSaveBanner}
        className="space-y-4 rounded-3xl border border-[#C5A059]/60 bg-[#FAF7F2] p-5 shadow-warm"
      >
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#4A0E1C]">
          <Sparkles className="h-4 w-4 text-[#C5A059]" />
          <span>شريط الإعلان العلوي (Promo Banner)</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3532]">النص العربي</label>
            <input
              type="text"
              value={promoAr}
              onChange={(e) => setPromoAr(e.target.value)}
              placeholder="مثال: خصم 20% على جميع الأطقم لفترة محدودة!"
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-[#3D3532]">النص الإنجليزي</label>
            <input
              type="text"
              dir="ltr"
              value={promoEn}
              onChange={(e) => setPromoEn(e.target.value)}
              placeholder="e.g. 20% OFF all gift sets for a limited time!"
              className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingBanner}
          className="inline-flex items-center gap-2 rounded-full bg-[#5E1224] px-6 py-2.5 text-xs font-bold text-[#F5EFE6] shadow-burgundy-glow hover:bg-[#7A1B31]"
        >
          <Save className="h-4 w-4 text-[#E5C98B]" />
          <span>{savingBanner ? 'جاري الحفظ...' : 'حفظ رسالة الشريط'}</span>
        </button>
      </form>

      {/* Quick Product Discounts */}
      <div className="space-y-3">
        {products.map((product) => {
          const hasDiscount = Boolean(product.oldPrice && product.oldPrice > product.price);
          const pct = hasDiscount
            ? product.discountPercentage ??
              Math.round((((product.oldPrice ?? product.price) - product.price) / (product.oldPrice ?? product.price)) * 100)
            : 0;

          return (
            <div
              key={product.id}
              className="flex flex-col gap-3 rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] p-4 shadow-warm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <img
                  src={product.image}
                  alt={product.nameAr}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-[#231815]">{product.nameAr}</h4>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-extrabold text-[#5E1224]">{product.price} ج.م</span>
                    {hasDiscount && (
                      <>
                        <span className="text-[#6E6259] line-through">{product.oldPrice} ج.م</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#5E1224] px-2 py-0.5 text-[10px] font-bold text-[#E5C98B]">
                          <Percent className="h-2.5 w-2.5" />
                          خصم {pct}%
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={draftSalePrices[product.id] ?? ''}
                  onChange={(e) =>
                    setDraftSalePrices((prev) => ({ ...prev, [product.id]: e.target.value }))
                  }
                  placeholder="سعر بعد الخصم"
                  className="w-32 rounded-full border border-[#DFD3C3] bg-[#F5EFE6] px-3 py-1.5 text-xs focus:border-[#C5A059] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleApplyDiscount(product)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#5E1224] px-4 py-1.5 text-xs font-bold text-[#F5EFE6] hover:bg-[#7A1B31]"
                >
                  <Tag className="h-3.5 w-3.5 text-[#E5C98B]" />
                  تطبيق
                </button>
                {hasDiscount && (
                  <button
                    type="button"
                    onClick={() => handleRemoveDiscount(product)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD3C3] bg-[#EDE3D2] px-3.5 py-1.5 text-xs font-bold text-[#4A0E1C] hover:bg-[#5E1224] hover:text-[#F5EFE6]"
                  >
                    <X className="h-3.5 w-3.5" />
                    إزالة الخصم
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
