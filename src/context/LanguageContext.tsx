import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  t: (ar: string, en: string) => string;
  currency: string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('raqia_lang');
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('raqia_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, isRtl]);

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  return (
    <LanguageContext.Provider value={{ lang, isRtl, toggleLang, setLang, t, currency }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
