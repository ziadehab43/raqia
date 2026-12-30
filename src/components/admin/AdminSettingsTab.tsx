import React, { useEffect, useState } from 'react';
import { Loader2, Save, Truck } from 'lucide-react';
import { GOVERNORATES } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { cleanWhatsAppDigits } from '../../utils/whatsapp';

interface AdminSettingsTabProps {
  onNotify: (msg: string) => void;
}

export const AdminSettingsTab: React.FC<AdminSettingsTabProps> = ({ onNotify }) => {
  const { settings, updateSettings } = useStore();

  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagramUrl);
  const [tiktokUrl, setTiktokUrl] = useState(settings.tiktokUrl);
  const [shippingRates, setShippingRates] = useState<Record<string, number>>(
    settings.shippingRates
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setWhatsappNumber(settings.whatsappNumber);
    setInstagramUrl(settings.instagramUrl);
    setTiktokUrl(settings.tiktokUrl);
    setShippingRates(settings.shippingRates);
  }, [settings]);

  const handleRateChange = (govAr: string, value: string) => {
    const num = Number(value);
    setShippingRates((prev) => ({
      ...prev,
      [govAr]: Number.isNaN(num) || num < 0 ? 0 : num,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings({
        whatsappNumber: cleanWhatsAppDigits(whatsappNumber),
        instagramUrl: instagramUrl.trim(),
        tiktokUrl: tiktokUrl.trim(),
        shippingRates,
      });
      onNotify('تم حفظ الإعدادات وأسعار الشحن بنجاح وتحديث المتجر فوراً ✨');
    } catch {
      onNotify('حدث خطأ أثناء حفظ الإعدادات');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[#4A0E1C]">أسعار الشحن والإعدادات</h2>
          <p className="text-xs text-[#6E6259]">
            عدّلي رقم واتساب، روابط السوشيال ميديا، وتكلفة الشحن لكل محافظة من الإسكندرية.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#5E1224] px-6 py-2.5 text-sm font-bold text-[#F5EFE6] shadow-burgundy-glow hover:bg-[#7A1B31] disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 text-[#E5C98B]" />}
          <span>حفظ كل الإعدادات</span>
        </button>
      </div>

      {/* Contact & Social Links */}
      <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#C5A059]/50 bg-[#FAF7F2] p-5 shadow-warm md:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3532]">
            رقم واتساب (مثال: 201043142069)
          </label>
          <input
            type="text"
            dir="ltr"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm font-semibold text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3532]">رابط إنستجرام</label>
          <input
            type="url"
            dir="ltr"
            value={instagramUrl}
            onChange={(e) => setInstagramUrl(e.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#3D3532]">رابط تيك توك</label>
          <input
            type="url"
            dir="ltr"
            value={tiktokUrl}
            onChange={(e) => setTiktokUrl(e.target.value)}
            className="w-full rounded-xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5 text-sm text-[#231815] focus:border-[#C5A059] focus:bg-[#FAF7F2] focus:outline-none"
          />
        </div>
      </div>

      {/* Shipping Rates per Governorate */}
      <div className="rounded-3xl border border-[#DFD3C3] bg-[#FAF7F2] p-5 shadow-warm">
        <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#4A0E1C]">
          <Truck className="h-4 w-4 text-[#C5A059]" />
          <span>أسعار الشحن لكل محافظة (ج.م) — الشحن من الإسكندرية</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GOVERNORATES.map((gov) => (
            <div
              key={gov.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFD3C3] bg-[#F5EFE6] px-3.5 py-2.5"
            >
              <span className="text-sm font-bold text-[#3D3532]">{gov.ar}</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={0}
                  value={shippingRates[gov.ar] ?? gov.defaultShipping}
                  onChange={(e) => handleRateChange(gov.ar, e.target.value)}
                  className="w-20 rounded-lg border border-[#DFD3C3] bg-[#FAF7F2] px-2.5 py-1.5 text-center text-sm font-extrabold text-[#5E1224] focus:border-[#C5A059] focus:outline-none"
                />
                <span className="text-[11px] font-bold text-[#9E7834]">ج.م</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
};
