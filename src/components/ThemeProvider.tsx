import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light' | 'system';

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  actualTheme: 'dark' | 'light';
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function readTheme(): Theme {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light' || saved === 'system') return saved;
  } catch {
    /* localStorage nicht verfügbar */
  }
  return 'system';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Sofort aus localStorage lesen: das Inline-Skript in index.html hat die
  // Klasse schon gesetzt, ein Zwischenzustand würde sie kurz umschalten.
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [actualTheme, setActualTheme] = useState<'dark' | 'light'>(() =>
    theme === 'system' ? (systemDark() ? 'dark' : 'light') : theme,
  );

  useEffect(() => {
    const update = () => {
      const next = theme === 'system' ? (systemDark() ? 'dark' : 'light') : theme;
      setActualTheme(next);
      document.documentElement.classList.toggle('dark', next === 'dark');
    };
    update();
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* ignorieren */
    }
    if (theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme, actualTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
