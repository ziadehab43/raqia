import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const ToastNotification: React.FC = () => {
  const { toastMessage, dismissToast, openCart, isOpen } = useCart();
  const { lang, t } = useLanguage();

  return (
    <AnimatePresence>
      {toastMessage && !isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="fixed bottom-24 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#C5A059] bg-[#4A0E1C] px-4 py-3 text-[#F5EFE6] shadow-warm-lg"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E5C98B]" />
          <p className="flex-1 text-xs font-semibold leading-snug">
            {lang === 'ar' ? toastMessage.ar : toastMessage.en}
          </p>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openCart();
            }}
            className="shrink-0 rounded-full bg-gold-gradient px-3 py-1 text-[11px] font-bold text-[#231815]"
          >
            {t('عرض السلة', 'View')}
          </button>
          <button
            type="button"
            onClick={dismissToast}
            className="shrink-0 text-[#F5EFE6]/70 hover:text-[#F5EFE6]"
            aria-label={t('إغلاق', 'Dismiss')}
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
