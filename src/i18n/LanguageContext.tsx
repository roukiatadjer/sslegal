import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'fr' | 'en' | 'ar';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  isRTL: boolean;
  dir: 'ltr' | 'rtl';
  locale: string;
}

const STORAGE_KEY = 'ss_legal_lang_v1';

const PAGE_TITLES: Record<Language, string> = {
  fr: 'S&S Legal Conseil — Avocats & Conseil Juridique | Alger & Montréal',
  en: 'S&S Legal Conseil — Attorneys & Legal Counsel | Algiers & Montreal',
  ar: 'S&S Legal Conseil — محامون ومستشارون قانونيون | الجزائر ومونتريال',
};

const LOCALE_MAP: Record<Language, string> = {
  fr: 'fr-FR',
  en: 'en-CA',
  ar: 'ar-DZ',
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'fr';
  });

  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = PAGE_TITLES[lang];
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      isRTL,
      dir,
      locale: LOCALE_MAP[lang],
    }),
    [lang, isRTL, dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
