import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { eventConfig, siteText, type Language, type SiteText } from '../config/event.config';

const STORAGE_KEY = 'qyz-uzatu-language';
const isLanguage = (value: unknown): value is Language => value === 'kk' || value === 'en';

/** Link (?lang=en) first, then the guest's earlier choice, then the default. */
function initialLanguage(): Language {
  const fromLink = new URLSearchParams(window.location.search).get('lang');
  if (isLanguage(fromLink)) return fromLink;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // Storage can be blocked in in-app browsers; the default is fine.
  }
  return eventConfig.defaultLanguage;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  text: SiteText;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const text = siteText[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${text.title} · ${text.bride}`;
  }, [language, text]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not remembered, but still switched.
    }
  };

  return <LanguageContext.Provider value={{ language, setLanguage, text }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
