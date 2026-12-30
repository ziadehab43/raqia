import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { HERO_FALLBACK_IMAGE } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const GOLDEN_PARTICLES = [
  { id: 1, top: '14%', left: '8%', size: 6, delay: 0, duration: 5.5 },
  { id: 2, top: '28%', left: '86%', size: 8, delay: 0.9, duration: 6.2 },
  { id: 3, top: '65%', left: '12%', size: 5, delay: 1.6, duration: 4.8 },
  { id: 4, top: '76%', left: '78%', size: 7, delay: 0.4, duration: 5.9 },
  { id: 5, top: '42%', left: '48%', size: 4, delay: 2.1, duration: 5.1 },
  { id: 6, top: '18%', left: '62%', size: 5, delay: 1.2, duration: 6.6 },
  { id: 7, top: '84%', left: '34%', size: 6, delay: 0.7, duration: 5.4 },
];

export const HeroSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const { settings } = useStore();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#F5EFE6] via-[#EDE3D2] to-[#F5EFE6] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:min-h-[86vh] lg:flex lg:items-center"
    >
      {/* Dramatic Burgundy & Champagne Gold Backdrop Glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#5E1224]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-[520px] w-[520px] rounded-full bg-[#C5A059]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 luxury-dots opacity-60" aria-hidden="true" />

      {/* Subtle Floating Golden Light Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {GOLDEN_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-gradient-to-br from-[#E5C98B] to-[#C5A059] shadow-[0_0_16px_rgba(197,160,89,0.7)]"
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-start"
        >
          {/* Luxury Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#FAF7F2]/90 px-4 py-1.5 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold tracking-wide text-[#4A0E1C] sm:text-[13px]">
              {t('استانلس ستيل 316L أصلي • طلاء ذهب 18K', 'Genuine 316L Steel • 18K Gold PVD')}
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-3xl font-extrabold leading-[1.32] text-[#4A0E1C] sm:text-5xl sm:leading-[1.24] lg:text-[54px]">
            {lang === 'ar' ? (
              <>
                تألقي بفخامة تدوم..{' '}
                <span className="relative inline-block">
                  <span className="text-gold-gradient">إكسسوارات استانلس</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="mt-1 block h-[3px] w-full origin-right rounded-full bg-gradient-to-l from-[#5E1224] via-[#C5A059] to-transparent"
                  />
                </span>{' '}
                أصلية
              </>
            ) : (
              <>
                Shine With Timeless Luxury..{' '}
                <span className="text-gold-gradient">Waterproof Stainless</span> Jewelry
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#3D3532] sm:text-lg lg:mx-0">
            {t(
              'تصاميم راقية تجمع بين دفء الذهب وفخامة البرغندي، مقاومة للماء والعطور ولا يتغير لونها أبداً. آمنة تماماً على البشرة الحساسة وتصلك في تغليف فاخر مناسب للهدايا.',
              'Sculpted everyday luxury crafted to resist water, perfume, and time. Hypoallergenic 316L stainless steel delivered in signature velvet gift packaging.'
            )}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
            <motion.a
              href="#products"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#5E1224] px-8 py-4 text-base font-bold text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31]"
            >
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E5C98B]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden="true"
              />
              <span className="relative">{t('تسوقي الآن', 'Shop Collection')}</span>
              <ArrowDown className="relative h-4 w-4 text-[#E5C98B] transition-transform group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href={buildGeneralWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#C5A059] bg-[#FAF7F2] px-7 py-3.5 text-base font-bold text-[#4A0E1C] shadow-warm transition-all hover:bg-[#EDE3D2] hover:border-[#9E7834]"
            >
              <MessageCircle className="h-5 w-5 text-[#5E1224]" />
              <span>{t('تواصلي معنا واتساب', 'Chat on WhatsApp')}</span>
            </motion.a>
          </div>

          {/* Subtle Social Proof Strip */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-6 border-t border-[#DFD3C3] pt-6 lg:justify-start">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#C5A059]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#C5A059]" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#231815]">4.9/5</span>
              <span className="text-xs text-[#6E6259]">
                {t('(+1,200 عميلة سعيدة)', '(1,200+ happy customers)')}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A0E1C]">
              <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
              <span>{t('ضمان ضد الصدأ وتغير اللون', 'Tarnish-free warranty')}</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Showcase Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2 lg:col-span-6 lg:max-w-[520px]"
        >
          <div
            className="absolute -inset-3 rounded-[2.5rem] bg-burgundy-gradient opacity-95 shadow-warm-lg sm:-inset-4"
            aria-hidden="true"
          />
          <div
            className="absolute -inset-3 rounded-[2.5rem] border border-[#E5C98B]/45 sm:-inset-4"
            aria-hidden="true"
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-[#E5C98B]/70 bg-[#4A0E1C] shadow-warm-lg"
          >
            <img
              src="/images/hero-jewelry.jpg"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = HERO_FALLBACK_IMAGE;
              }}
              alt={t(
                'مجموعة إكسسوارات راقية استانلس ستيل ذهبي على مخمل برغندي وحجر ترافرتين بيج',
                'RAQIA champagne-gold stainless steel jewelry arranged on burgundy velvet and beige travertine'
              )}
              className="aspect-[4/4.2] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#350914]/55 via-transparent to-transparent" />

            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-[#E5C98B]/45 bg-[#350914]/80 px-4 py-3 text-[#F5EFE6] backdrop-blur-md">
              <div>
                <p className="font-luxury text-sm font-bold tracking-[0.22em] text-[#E5C98B]">
                  RAQIA COLLECTION
                </p>
                <p className="text-xs text-[#F5EFE6]/90">
                  {t('إصدار 2026 الفاخر • ضد الماء 100%', '2026 Signature Edition • 100% Waterproof')}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-[#231815] shadow-gold">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute -top-4 -right-2 hidden rounded-2xl border border-[#C5A059] bg-[#FAF7F2] px-4 py-2.5 shadow-warm-lg sm:block lg:-right-6"
          >
            <p className="text-[11px] font-bold text-[#9E7834]">
              {t('تغليف هدايا مجاني', 'Free Gift Box')}
            </p>
            <p className="text-xs font-extrabold text-[#4A0E1C]">
              {t('مع كل طلب من راقية ✨', 'With every RAQIA order ✨')}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
