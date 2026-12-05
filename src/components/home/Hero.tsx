import { useLayoutEffect, useRef } from 'react';
import { ArrowDownRight, Check, FileSpreadsheet, Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../contexts/LanguageContext';
import { hero } from '../../data/site';
import { DotTopo } from '../fx/DotTopo';
import { SplitWords } from '../fx/SplitWords';
import { Magnetic } from '../fx/Magnetic';
import type { NavTarget } from '../Header';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ onNavigate }: { onNavigate: (target: NavTarget) => void }) {
  const { tr, language } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Einblenden: Text zuerst, dann die Karten im Vordergrund
        gsap.from('[data-hero-fade]', { opacity: 0, y: 18, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.55 });
        // Nur opacity/scale: x und y gehören der Zeiger-Parallaxe weiter unten
        gsap.from('[data-hero-card]', { opacity: 0, scale: 0.88, duration: 1, ease: 'back.out(1.6)', stagger: 0.12, delay: 0.8 });

        // Drei Ebenen, drei Geschwindigkeiten: Raster, Text, Karten
        const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('[data-plane="back"]', { yPercent: 10, ease: 'none', scrollTrigger: scrub });
        gsap.to('[data-plane="text"]', { yPercent: -5, ease: 'none', scrollTrigger: scrub });
        gsap.to('[data-plane="front"]', { yPercent: -22, ease: 'none', scrollTrigger: scrub });
      });

      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-hero-card]');
        const movers = cards.map((card, i) => ({
          x: gsap.quickTo(card, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(card, 'y', { duration: 0.9, ease: 'power3.out' }),
          depth: 10 + i * 9,
        }));
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(-nx * m.depth);
            m.y(-ny * m.depth);
          });
        };
        window.addEventListener('mousemove', onMove, { passive: true });
        return () => window.removeEventListener('mousemove', onMove);
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="wrap pt-[4.75rem] md:pt-20">
      <div className="relative isolate overflow-hidden rounded-[1.25rem] bg-panel text-panel-ink md:rounded-[1.75rem] min-h-[calc(100svh-5.75rem)] md:min-h-[calc(100svh-6.5rem)] flex flex-col">
        <div data-plane="back" className="absolute -inset-y-[12%] inset-x-0 -z-10">
          <DotTopo />
        </div>

        {/* Text-Ebene */}
        <div data-plane="text" className="relative flex flex-1 flex-col justify-between gap-10 p-6 sm:p-9 lg:p-14">
          <div className="max-w-[58rem]">
            <p data-hero-fade className="label mb-6 opacity-80 md:mb-8">
              {tr(hero.label)}
            </p>
            <SplitWords
              key={language}
              as="h1"
              className="font-display text-[clamp(2.5rem,7.4vw,6.25rem)] leading-[0.98] text-balance"
              delay={0.15}
              stagger={0.055}
            >
              {tr(hero.title)}
            </SplitWords>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <Magnetic strength={0.25}>
                <button
                  onClick={() => onNavigate('work')}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[0.95rem] font-medium text-[oklch(0.3_0.22_266)] transition-transform active:scale-[0.98]"
                >
                  {tr(hero.ctaWork)}
                  <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>
              </Magnetic>
              <button
                onClick={() => onNavigate('resume')}
                className="inline-flex h-12 items-center rounded-full border border-white/45 px-6 text-[0.95rem] font-medium transition-colors hover:bg-white/12"
              >
                {tr(hero.ctaResume)}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p data-hero-fade className="label order-2 opacity-75 lg:order-1">
              {tr(hero.status)}
            </p>
            <p data-hero-fade className="order-1 max-w-[30rem] text-[1.02rem] leading-relaxed text-white/92 lg:order-2 lg:text-[1.1rem]">
              {tr(hero.text)}
            </p>
          </div>
        </div>

        {/* Vordergrund: kleine Werkzeug-Karten */}
        <div data-plane="front" className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
          <div
            data-hero-card
            className="absolute top-[19%] right-[5%] w-[17.5rem] rotate-[2.5deg] rounded-2xl bg-white p-4 text-[oklch(0.19_0.012_270)] shadow-[0_30px_60px_-20px_rgba(8,8,60,0.55)] xl:right-[7%]"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-black/12 px-3 py-2.5">
              <Search className="size-4 text-[oklch(0.47_0.29_266)]" />
              <span className="text-sm font-medium">{tr(hero.chipSearch)}</span>
            </div>
            <div className="mt-3 space-y-2">
              {[82, 64, 72].map((w, i) => (
                <div key={w} className="flex items-center gap-2.5">
                  <span className={`size-6 rounded-md ${i === 0 ? 'bg-[oklch(0.47_0.29_266)]' : 'bg-black/8'}`} />
                  <span className="h-2 rounded-full bg-black/10" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
            <p className="label mt-3 text-black/50">{tr(hero.chipHits)}</p>
          </div>

          <div
            data-hero-card
            className="absolute top-[47%] right-[15%] flex w-[15.5rem] -rotate-[3deg] items-center gap-3 rounded-2xl bg-[oklch(0.17_0.02_270)] p-4 text-white shadow-[0_30px_60px_-20px_rgba(8,8,60,0.6)] 2xl:right-[22%]"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-white/10">
              <FileSpreadsheet className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium">{tr(hero.chipReport)}</p>
              <p className="label mt-0.5 text-white/55">umsatz_export.csv</p>
            </div>
          </div>

          <div
            data-hero-card
            className="absolute top-[63%] right-[6%] flex rotate-[1.5deg] items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[oklch(0.19_0.012_270)] shadow-[0_20px_40px_-16px_rgba(8,8,60,0.55)]"
          >
            <span className="grid size-5 place-items-center rounded-full bg-[oklch(0.47_0.29_266)] text-white">
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className="text-sm font-medium">{tr(hero.chipCheck)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
