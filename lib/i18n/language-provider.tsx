'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Dictionary, Lang } from './types';

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang = 'fr',
  dictionaryFr,
  dictionaryEn,
}: {
  children: React.ReactNode;
  initialLang?: Lang;
  dictionaryFr: Dictionary;
  dictionaryEn: Dictionary;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const stored = window.localStorage.getItem('tsi-lang');
    if (stored === 'fr' || stored === 'en') {
      setLangState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem('tsi-lang', next);
  }, []);

  const t = lang === 'en' ? dictionaryEn : dictionaryFr;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
