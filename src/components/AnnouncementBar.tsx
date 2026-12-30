import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { lang } = useLanguage();
  const { settings } = useStore();

  const text =
    lang === 'ar'
      ? settings.promoBannerAr || 'استانلس ستيل أصلي ضد الماء والصدأ | شحن سريع لجميع المحافظات'
      : settings.promoBannerEn ||
        'Genuine Waterproof & Tarnish-Free Stainless Steel | Fast Nationwide Shipping';

  return (
    <div className="relative overflow-hidden bg-[#5E1224] text-[#F5EFE6] border-b border-[#C5A059]/40">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 animate-shimmer bg-gold-shimmer"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium tracking-wide sm:text-[13px]">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E5C98B]" />
        <p className="text-[#F5EFE6]">{text}</p>
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#E5C98B] sm:inline-block" />
      </div>
    </div>
  );
};
