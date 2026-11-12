import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider } from './components/ThemeProvider';
import { LanguageProvider } from './contexts/LanguageContext';
import { SmoothScrollProvider, useLenis } from './lib/smooth-scroll';
import { Header, type NavTarget } from './components/Header';
import { SiteFooter } from './components/SiteFooter';
import { CustomCursor } from './components/fx/CustomCursor';
import { Hero } from './components/home/Hero';
import { Statement } from './components/home/Statement';
import { ExcelToApp } from './components/home/ExcelToApp';
import { Work } from './components/home/Work';
import { Skills } from './components/home/Skills';
import { Background } from './components/home/Background';
import { ResumePage } from './components/ResumePage';
import { ProjectPage } from './components/ProjectPage';
import { projects } from './data/projects';

gsap.registerPlugin(ScrollTrigger);

type Route = { page: 'home' } | { page: 'resume' } | { page: 'project'; id: string };

function parseHash(): Route {
  const hash = window.location.hash.slice(1);
  if (hash === 'resume') return { page: 'resume' };
  if (hash.startsWith('project/')) {
    const id = hash.split('/')[1];
    if (projects.some((p) => p.id === id)) return { page: 'project', id };
  }
  return { page: 'home' };
}


function AppContent() {
  const [route, setRoute] = useState<Route>(parseHash);
  const pageRef = useRef<HTMLDivElement>(null);
  const pendingSection = useRef<string | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onPop = () => setRoute(parseHash());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.2 });
      else el.scrollIntoView({ behavior: 'smooth' });
    },
    [lenis],
  );

  // Nach einem Seitenwechsel zur gewünschten Sektion springen
  useEffect(() => {
    ScrollTrigger.refresh();
    if (pendingSection.current) {
      const id = pendingSection.current;
      pendingSection.current = null;
      requestAnimationFrame(() => scrollToSection(id));
    }
  }, [route, scrollToSection]);

  /** Sanfter Seitenwechsel: ausblenden, Route setzen, nach oben, einblenden */
  const changeRoute = useCallback(
    (next: Route, hash: string) => {
      const el = pageRef.current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const apply = () => {
        setRoute(next);
        window.history.pushState(null, '', hash);
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      };
      if (!el || reduced) {
        apply();
        return;
      }
      gsap.to(el, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          apply();
          gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' });
        },
      });
    },
    [lenis],
  );

  const navigate = (target: NavTarget) => {
    if (target === 'resume') {
      if (route.page !== 'resume') changeRoute({ page: 'resume' }, '#resume');
      return;
    }
    if (target === 'home') {
      if (route.page === 'home') {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      } else changeRoute({ page: 'home' }, '#');
      return;
    }
    // Sektionen: Kontakt gibt es auf jeder Seite, der Rest liegt auf der Startseite
    if (target === 'contact' || route.page === 'home') {
      scrollToSection(target);
    } else {
      pendingSection.current = target;
      changeRoute({ page: 'home' }, '#');
    }
  };

  const openProject = (id: string) => changeRoute({ page: 'project', id }, `#project/${id}`);
  const goHome = () => {
    pendingSection.current = 'work';
    changeRoute({ page: 'home' }, '#');
  };

  const project = route.page === 'project' ? projects.find((p) => p.id === route.id) : undefined;
  const currentNav = route.page === 'resume' ? 'resume' : '';

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#work"
        onClick={(e) => {
          e.preventDefault();
          navigate('work');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Zum Inhalt
      </a>
      <CustomCursor />
      <Header currentPage={currentNav} onNavigate={navigate} />
      <div ref={pageRef}>
        {route.page === 'home' && (
          <main>
            <Hero onNavigate={navigate} />
            <Statement />
            <ExcelToApp />
            <Work onProjectSelect={openProject} />
            <Skills />
            <Background onOpenResume={() => navigate('resume')} />
          </main>
        )}
        {route.page === 'resume' && <ResumePage />}
        {project && <ProjectPage key={project.id} project={project} onBack={goHome} onProjectSelect={openProject} />}
        <SiteFooter />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SmoothScrollProvider>
          <AppContent />
        </SmoothScrollProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

