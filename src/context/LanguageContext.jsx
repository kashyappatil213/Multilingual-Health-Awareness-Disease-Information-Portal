import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from '../config/siteConfig';

const STORAGE_KEY = 'nss_health_lang';
const VALID_CODES = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));

const LanguageContext = createContext(null);

function readInitialLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang && VALID_CODES.has(urlLang)) {
      return urlLang;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && VALID_CODES.has(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readInitialLanguage);

  const setLanguage = useCallback((nextLang) => {
    if (!VALID_CODES.has(nextLang)) return;
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
    // Keep URL ?lang= in sync without resetting path or #section hash
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history API issues
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
