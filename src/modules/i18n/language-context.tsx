'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DICTIONARIES, type SiteDictionary } from './dictionary';
import { LANGUAGES, type LanguageCode, type LanguageOption } from './languages';

export { LANGUAGES, type LanguageCode, type LanguageOption, type SiteDictionary };

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: SiteDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: DICTIONARIES.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('kwartier_lang') as LanguageCode | null;
      if (saved && saved in DICTIONARIES) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function setLang(code: LanguageCode) {
    setLangState(code);
    try {
      window.localStorage.setItem('kwartier_lang', code);
      document.documentElement.lang = code;
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARIES[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
