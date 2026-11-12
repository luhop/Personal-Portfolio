import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export type Language = 'de' | 'en';

/** Ein zweisprachiger Text. Deutsch ist die führende Sprache. */
export interface L {
  de: string;
  en: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  /** Wählt die aktive Sprache aus einem zweisprachigen Text */
  tr: (text: L) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem('language');
    if (saved === 'de' || saved === 'en') return saved;
  } catch {
    /* localStorage nicht verfügbar */
  }
  return 'de';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('language', lang);
    } catch {
      /* ignorieren */
    }
  }, []);

  const tr = useCallback((text: L) => text[language], [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, tr }}>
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
