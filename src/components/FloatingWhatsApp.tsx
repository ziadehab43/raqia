import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { isRtl, t } = useLanguage();
  const { settings } = useStore();

  return (
    <motion.a
      href={buildGeneralWhatsAppUrl(settings.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('تواصلي معنا عبر واتساب', 'Chat with us on WhatsApp')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 320, damping: 22 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`group fixed bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E5C98B]/80 bg-[#5E1224] p-3.5 text-[#F5EFE6] shadow-burgundy-glow transition-colors hover:bg-[#7A1B31] sm:px-4 sm:py-3.5 ${
        isRtl ? 'left-5' : 'right-5'
      }`}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#C5A059] animate-pulse-soft"
        aria-hidden="true"
      />
      <MessageCircle className="relative h-6 w-6 text-[#E5C98B]" />
      <span className="relative hidden text-xs font-bold tracking-wide sm:inline">
        {t('واتساب', 'WhatsApp')}
      </span>
    </motion.a>
  );
};
