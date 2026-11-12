import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLanguage } from '../contexts/LanguageContext';
import { nav } from '../data/site';
import memoji from '../assets/memoji.png';
import memojiHappy from '../assets/memoji-happy.png';

export type NavTarget = 'home' | 'work' | 'skills' | 'contact' | 'resume';

interface HeaderProps {
  currentPage: string;
  onNavigate: (target: NavTarget) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { actualTheme, setTheme } = useTheme();
  const { language, setLanguage, tr } = useLanguage();
  const [happy, setHappy] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menü offen: Seite dahinter nicht scrollen
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const items: { id: NavTarget; label: string }[] = [
    { id: 'work', label: tr(nav.work) },
    { id: 'skills', label: tr(nav.skills) },
    { id: 'resume', label: tr(nav.resume) },
    { id: 'contact', label: tr(nav.contact) },
  ];

  const go = (target: NavTarget) => {
    setOpen(false);
    onNavigate(target);
  };

  const toggles = (
    <>
      <button
        onClick={() => setLanguage(language === 'de' ? 'en' : 'de')}
        className="label h-9 rounded-full px-3 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        aria-label={language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
      >
        <span className={language === 'de' ? 'text-foreground' : ''}>DE</span>
        <span className="mx-1 opacity-40">/</span>
        <span className={language === 'en' ? 'text-foreground' : ''}>EN</span>
      </button>
      <button
        onClick={() => setTheme(actualTheme === 'dark' ? 'light' : 'dark')}
        className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        aria-label={actualTheme === 'dark' ? 'Light mode' : 'Dark mode'}
      >
        {actualTheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? 'border-b border-border bg-background/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <button onClick={() => go('home')} className="group flex items-center gap-3" aria-label="Lukas Hoppenberg, Start">
          <span className="size-9 overflow-hidden rounded-full bg-muted ring-1 ring-border">
            <img
              src={happy ? memojiHappy : memoji}
              alt=""
              width={36}
              height={36}
              className="h-full w-full object-cover"
              onMouseEnter={() => setHappy(true)}
              onMouseLeave={() => setHappy(false)}
            />
          </span>
          <span className="font-display text-[0.95rem] tracking-tight">Lukas Hoppenberg</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Hauptnavigation">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-accent hover:text-foreground ${
                currentPage === item.id ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-1 md:flex">{toggles}</div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-full md:hidden"
          aria-label={open ? tr(nav.close) : tr(nav.menu)}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobiles Menü */}
      {open && (
        <div className="wrap flex h-[calc(100dvh-4rem)] flex-col justify-between bg-background pt-6 pb-8 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile Navigation">
            {items.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="font-display border-b border-border py-5 text-left text-4xl"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center justify-between">
            <span className="label text-muted-foreground">Lemgo · DE</span>
            <div className="flex items-center gap-1">{toggles}</div>
          </div>
        </div>
      )}
    </header>
  );
}
