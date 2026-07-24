import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations.js';

const STORAGE_KEY = 'senvia-lang';
export const DEFAULT_LANG = 'hr';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    if (saved && translations[saved]) setLangState(saved);
  }, []);

  const setLang = (l) => {
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch (e) {}
    setLangState(l);
  };

  const t = translations[lang] || translations[DEFAULT_LANG];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
