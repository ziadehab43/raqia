import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Lock, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { buildGeneralWhatsAppUrl, formatLocalEgyptPhone } from '../utils/whatsapp';
import { TikTokIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { settings } = useStore();
  const year = new Date().getFullYear();
  const displayPhone = formatLocalEgyptPhone(settings.whatsappNumber);

  const quickLinks = [
    { href: '#hero', label: t('الرئيسية', 'Home') },
    { href: '#products', label: t('جميع المنتجات', 'Collection') },
    { href: '#features', label: t('مميزات الخامة', 'Craft & Quality') },
    { href: '#reviews', label: t('آراء العملاء', 'Customer Reviews') },
    { href: '#faq', label: t('الأسئلة الشائعة', 'FAQ') },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#5E1224] text-[#F5EFE6]">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E5C98B] to-transparent" />

      <div
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#C5A059]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex flex-col leading-none">
              <span className="font-luxury text-3xl font-bold tracking-[0.24em] text-[#F5EFE6]">
                RAQIA
              </span>
              <span className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#E5C98B]">
                {t('راقية • إكسسوارات استانلس أصلية', 'FINE STAINLESS JEWELRY')}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5EFE6]/85">
              {t(
                'علامة مصرية متخصصة في إكسسوارات الاستانلس ستيل الأصلي 316L ضد الماء والصدأ. نؤمن أن الأناقة الحقيقية هي التي تدوم معكِ كل يوم دون تنازلات.',
                'An Egyptian accessories house crafting waterproof, tarnish-free 316L stainless steel jewelry designed to shine beside you every single day.'
              )}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E5C98B]/35 bg-[#4A0E1C] px-4 py-2 text-xs font-semibold text-[#E5C98B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t(BRAND_CONFIG.shippingFeeNoteAr, BRAND_CONFIG.shippingFeeNoteEn)}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-sm font-extrabold tracking-wide text-[#E5C98B]">
              {t('روابط سريعة', 'Quick Links')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F5EFE6]/85 transition-colors hover:text-[#E5C98B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social (WhatsApp + Instagram + TikTok ONLY — No Email) */}
          <div className="md:col-span-4">
            <h3 className="mb-4 text-sm font-extrabold tracking-wide text-[#E5C98B]">
              {t('تواصلي معنا', 'Connect With Us')}
            </h3>
            <p className="mb-4 text-sm text-[#F5EFE6]/85">
              {t(
                'فريقنا متاح يومياً على واتساب وإنستجرام وتيك توك لمساعدتك في اختيار القطعة المثالية.',
                'Reach us daily via WhatsApp, Instagram, and TikTok for styling help or orders.'
              )}
            </p>

            <a
              href={buildGeneralWhatsAppUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-extrabold text-[#231815] shadow-gold transition-transform hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" />
              <span dir="ltr">{displayPhone}</span>
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5C98B]/35 bg-[#4A0E1C] px-4 py-2 text-xs font-bold text-[#F5EFE6] transition-all hover:border-[#E5C98B] hover:text-[#E5C98B]"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5C98B]/35 bg-[#4A0E1C] px-4 py-2 text-xs font-bold text-[#F5EFE6] transition-all hover:border-[#E5C98B] hover:text-[#E5C98B]"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E5C98B]/20 pt-6 pb-16 text-center text-xs text-[#F5EFE6]/75 sm:flex-row sm:pb-12">
          <p>
            © {year}{' '}
            <span className="font-luxury font-bold tracking-widest text-[#E5C98B]">RAQIA</span> (راقية).{' '}
            {t('جميع الحقوق محفوظة.', 'All rights reserved.')}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#E5C98B]/90">
              {t('صُنع بشغف لتتألقي بفخامة تدوم ✨', 'Crafted with passion for timeless elegance ✨')}
            </span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 rounded-full border border-[#E5C98B]/20 px-2.5 py-1 text-[11px] text-[#F5EFE6]/55 transition-colors hover:border-[#E5C98B]/50 hover:text-[#E5C98B]"
            >
              <Lock className="h-3 w-3" />
              <span>{t('الإدارة', 'Admin')}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
