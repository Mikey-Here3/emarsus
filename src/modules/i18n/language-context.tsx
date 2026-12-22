'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { DICTIONARIES, type SiteDictionary } from './dictionary';
import { LANGUAGES, type LanguageCode, type LanguageOption } from './languages';
import { VISUAL_BRIEF_COPY, type VisualBriefCopy } from './visual-brief-copy';

export { LANGUAGES, type LanguageCode, type LanguageOption, type SiteDictionary, type VisualBriefCopy };

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: SiteDictionary;
  vb: VisualBriefCopy;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: DICTIONARIES.en,
  vb: VISUAL_BRIEF_COPY.en,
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
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: DICTIONARIES[lang],
        vb: VISUAL_BRIEF_COPY[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
