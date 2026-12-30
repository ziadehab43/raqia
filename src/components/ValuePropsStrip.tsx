import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Gift, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ValuePropsStrip: React.FC = () => {
  const { isRtl, t } = useLanguage();

  const items = [
    {
      icon: Droplets,
      titleAr: 'ضد الماء تماماً',
      titleEn: '100% Waterproof',
      descAr: 'ارتديها يومياً أثناء الاستحمام أو غسل اليدين دون قلق من بهتان اللمعة.',
      descEn: 'Wear freely every day—shower and hand-wash safe without losing luster.',
    },
    {
      icon: ShieldCheck,
      titleAr: 'لا يصدأ ولا يتغير لونه',
      titleEn: 'Tarnish-Free 316L',
      descAr: 'مصنوع من استانلس ستيل 316L أصلي مقاوم للصدأ والتعرق والعطور.',
      descEn: 'Genuine 316L stainless steel resistant to rust, sweat, and perfume.',
    },
    {
      icon: HeartHandshake,
      titleAr: 'آمن على البشرة الحساسة',
      titleEn: 'Hypoallergenic',
      descAr: 'خالي تماماً من النيكل والرصاص ولا يسبب احمرار أو اخضرار الجلد.',
      descEn: 'Nickel-free & lead-free surgical metal safe for sensitive skin.',
    },
    {
      icon: Gift,
      titleAr: 'تغليف فاخر للهدايا',
      titleEn: 'Luxury Gift Packaging',
      descAr: 'تصلك كل قطعة في علبة أنيقة مع لمسة ذهبية جاهزة للإهداء فوراً.',
      descEn: 'Arrives in an elevated keepsake box ready for effortless gifting.',
    },
  ];

  const marqueeBadges = isRtl
    ? [
        'استانلس ستيل 316L أصلي',
        'ضمان ثبات اللون واللمعة',
        'شحن سريع لجميع محافظات مصر',
        'تغليف فاخر مناسب للهدايا',
        'المعاينة قبل الاستلام',
        'طلب سهل وفوري عبر واتساب',
      ]
    : [
        'Genuine 316L Stainless Steel',
        'Color-Fast Shine Guarantee',
        'Fast Shipping Across Egypt',
        'Signature Luxury Gift Box',
        'Inspect Before Delivery',
        'Instant WhatsApp Checkout',
      ];

  return (
    <section id="features" className="relative bg-[#EDE3D2] pt-14 pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#9E7834]">
            {t('لماذا RAQIA؟', 'WHY RAQIA?')}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#4A0E1C] sm:text-3xl">
            {t('جودة تدوم معكِ.. كل يوم', 'Crafted to Endure Every Moment')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.titleEn}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-[#DFD3C3] bg-[#FAF7F2] p-6 shadow-warm transition-all hover:border-[#C5A059] hover:shadow-gold"
              >
                <div className="mb-4 inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[#5E1224] p-3 text-[#E5C98B] shadow-burgundy-glow transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#4A0E1C]">
                  {t(item.titleAr, item.titleEn)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6259]">
                  {t(item.descAr, item.descEn)}
                </p>
                <div className="mt-4 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#C5A059] to-[#E5C98B] transition-all duration-300 group-hover:w-20" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Infinite Smooth Trust Marquee */}
      <div className="marquee-container mt-14 overflow-hidden border-y border-[#C5A059]/45 bg-[#5E1224] py-3.5 text-[#F5EFE6]">
        <div
          className={`marquee-track flex w-max items-center gap-8 whitespace-nowrap ${
            isRtl ? 'animate-marquee-rtl' : 'animate-marquee'
          }`}
        >
          {[...marqueeBadges, ...marqueeBadges].map((badge, index) => (
            <div key={index} className="flex items-center gap-3 text-sm font-semibold">
              <Sparkles className="h-4 w-4 shrink-0 text-[#E5C98B]" />
              <span className="text-[#F5EFE6]">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
