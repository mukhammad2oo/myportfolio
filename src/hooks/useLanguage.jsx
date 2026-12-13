import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { TRANSLATIONS, SUPPORTED_LANGUAGES } from '../translations';

const STORAGE_KEY = 'me_portfolio_v2_lang';

const LanguageContext = createContext(null);

function resolveInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'uz';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(resolveInitialLanguage);

  const setLang = (code) => {
    if (!TRANSLATIONS[code]) return;
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      languages: SUPPORTED_LANGUAGES,
      t: TRANSLATIONS[lang] || TRANSLATIONS.uz,
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
