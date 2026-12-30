import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { FAQS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

export const FaqSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="faq" className="relative bg-[#F5EFE6] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-[#9E7834]">
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            {t('كل ما تحتاجين معرفته', 'HELP & SUPPORT')}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#4A0E1C] sm:text-4xl">
            {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
          </h2>
        </motion.div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`overflow-hidden rounded-2xl border bg-[#FAF7F2] transition-all ${
                  isOpen
                    ? 'border-[#C5A059] shadow-warm'
                    : 'border-[#DFD3C3] hover:border-[#C5A059]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
                >
                  <span className="text-base font-extrabold text-[#4A0E1C]">
                    {lang === 'ar' ? faq.questionAr : faq.questionEn}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? 'bg-[#5E1224] text-[#E5C98B]' : 'bg-[#EDE3D2] text-[#4A0E1C]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                    >
                      <div className="border-t border-[#DFD3C3]/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#3D3532]">
                        {lang === 'ar' ? faq.answerAr : faq.answerEn}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
