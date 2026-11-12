import { useLayoutEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../contexts/LanguageContext';
import { peak } from '../../data/site';

gsap.registerPlugin(ScrollTrigger);

/** [chaotisch, aufgeräumt, ist Fehlerzelle] – erfundene Beispieldaten */
type Cell = [string, string, boolean?];
const ROWS: Cell[][] = [
  [['Rollator  4R ', 'Rollator Classic'], ['KG_07?', 'Gruppe 07'], ['129,9', '129,90 €'], ['#BEZUG!', 'Aktiv', true]],
  [['RampÃ© 2m', 'Rampe 2 m', true], ['kg 3', 'Gruppe 03'], ['189.00€', '189,00 €'], ['ok??', 'Aktiv']],
  [['greifreifen24', 'Greifreifen 24″'], ['Gr.11 / 12', 'Gruppe 11'], ['#WERT!', '74,50 €', true], ['', 'Aktiv']],
  [['Schwellenr. SET', 'Schwellenrampe Set'], ['KG-04', 'Gruppe 04'], ['64,9', '64,90 €'], ['alt', 'Auslauf']],
  [['Rollator Outd.', 'Rollator Outdoor'], ['??', 'Gruppe 07', true], ['2 49,00', '249,00 €'], ['#NV', 'Aktiv', true]],
];
const HEAD = ['Artikel', 'Gruppe', 'Preis', 'Status'];

// Deterministischer Zufall, damit das Chaos bei jedem Laden gleich aussieht
function chaos(i: number) {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x) - 0.5;
  };
  return { x: r(1) * 70, y: r(2) * 46, rotation: r(3) * 16 };
}

/**
 * Der Höhepunkt der Seite: eine chaotische Preisliste räumt sich beim
 * Scrollen auf und wird zur App-Oberfläche. Links läuft der Arbeitsweg
 * in drei Schritten mit.
 */
export function ExcelToApp() {
  const { tr } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cells = gsap.utils.toArray<HTMLElement>('.xl-cell');
        const steps = gsap.utils.toArray<HTMLElement>('.xl-step');
        const mobile = window.innerWidth < 1024;

        cells.forEach((cell, i) => {
          const c = chaos(i);
          gsap.set(cell, mobile ? { x: c.x * 0.45, y: c.y * 0.7, rotation: c.rotation } : c);
        });
        gsap.set('[data-app-item]', { opacity: 0, y: 26 });
        gsap.set('.xl-app', { visibility: 'visible' });
        gsap.set('.xl-title-after', { opacity: 0 });

        const setStep = (index: number) => {
          steps.forEach((s, i) => s.setAttribute('data-active', String(i === index)));
        };
        setStep(0);

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: mobile ? '+=200%' : '+=260%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setStep(self.progress < 0.3 ? 0 : self.progress < 0.62 ? 1 : 2),
          },
        });

        // 1 → 2: Zellen rücken ins Raster, Fehler lösen sich auf
        tl.to(cells, { x: 0, y: 0, rotation: 0, duration: 1, stagger: { each: 0.018, from: 'random' } }, 0.25)
          .to('.xl-messy', { opacity: 0, duration: 0.25 }, 1.15)
          .to('.xl-clean', { opacity: 1, duration: 0.3 }, 1.22)
          .to('.xl-cell', { backgroundColor: 'rgba(0,0,0,0)', duration: 0.3 }, 1.15)
          // 2 → 3: Tabelle tritt zurück, die App baut sich auf
          .to('.xl-sheet', { opacity: 0, scale: 0.94, y: -14, duration: 0.45 }, 2.05)
          .to('.xl-title-before', { opacity: 0, duration: 0.2 }, 2.05)
          .to('.xl-title-after', { opacity: 1, duration: 0.2 }, 2.2)
          .to('[data-app-item]', { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out' }, 2.25)
          .to({}, { duration: 0.55 });

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const clean = ROWS.map((r) => r.map((c) => c[1]));

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-y border-border bg-card/40">
      <div className="wrap flex min-h-[100svh] flex-col justify-center gap-7 py-20 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        {/* Arbeitsweg */}
        <div>
          <p className="label mb-4 text-primary">{tr(peak.label)}</p>
          <h2 className="font-display text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.02] text-balance">{tr(peak.title)}</h2>

          <ol className="mt-6 grid lg:mt-12 lg:block lg:space-y-7">
            {peak.steps.map((step, i) => (
              <li key={i} className="xl-step motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mb-5" data-active={i === 0}>
                <div className="flex items-baseline gap-3">
                  <span className="label text-primary">{`0${i + 1}`}</span>
                  <h3 className="font-display text-xl lg:text-2xl">{tr(step.title)}</h3>
                </div>
                <p className="mt-1.5 max-w-[26rem] text-[0.95rem] leading-relaxed text-muted-foreground lg:pl-8">{tr(step.text)}</p>
                <span className="xl-bar mt-3 hidden h-px w-full max-w-[26rem] bg-primary lg:ml-8 lg:block lg:w-[calc(100%-2rem)]" />
              </li>
            ))}
          </ol>
        </div>

        {/* Bühne */}
        <div className="relative mx-auto w-full max-w-[42rem] text-[clamp(10.5px,2.9vw,15px)] lg:text-[clamp(12px,1.05vw,15.5px)]" aria-hidden="true">
          <div className="overflow-hidden rounded-[1.1em] border border-border bg-card shadow-[0_2.5em_5em_-2.5em_rgba(20,20,70,0.4)]">
            <div className="relative flex items-center gap-[0.45em] border-b border-border px-[1em] py-[0.75em]">
              <span className="size-[0.6em] rounded-full bg-foreground/15" />
              <span className="size-[0.6em] rounded-full bg-foreground/15" />
              <span className="size-[0.6em] rounded-full bg-foreground/15" />
              <span className="relative ml-[0.7em] h-[1.3em] flex-1 font-mono text-[0.78em] text-muted-foreground">
                <span className="xl-title-before absolute inset-0 truncate motion-reduce:hidden">{peak.windowBefore}</span>
                <span className="xl-title-after absolute inset-0 truncate">{peak.windowAfter}</span>
              </span>
            </div>

            <div className="relative h-[22.5em]">
              {/* Tabelle */}
              <div className="xl-sheet absolute inset-0 p-[1em] motion-reduce:hidden">
                <div className="grid grid-cols-[1.5fr_1fr_1fr_0.9fr] border-b border-border font-mono text-[0.68em] text-muted-foreground uppercase">
                  {HEAD.map((h) => (
                    <span key={h} className="px-[0.85em] py-[0.6em]">
                      {h}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-[1.5fr_1fr_1fr_0.9fr]">
                  {ROWS.flat().map((cell, i) => (
                    <div
                      key={i}
                      className={`xl-cell relative flex h-[3.1em] items-center border-b border-r border-border px-[0.6em] text-[0.86em] last:border-r-0 ${
                        cell[2] ? 'bg-destructive/12' : 'bg-card'
                      }`}
                    >
                      <span className={`xl-messy truncate font-mono text-[0.92em] ${cell[2] ? 'text-destructive' : ''}`}>{cell[0]}</span>
                      <span className="xl-clean truncate">{cell[1]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* App */}
              <div className="xl-app absolute inset-0 p-[1.2em] motion-safe:invisible">
                <div
                  data-app-item
                  className="flex items-center gap-[0.7em] rounded-[0.75em] border border-primary/60 bg-background px-[1em] py-[0.75em] shadow-[0_0_0_0.25em_color-mix(in_oklch,var(--primary)_14%,transparent)]"
                >
                  <Search className="size-[1.1em] text-primary" />
                  <span className="font-medium">Rollator</span>
                  <span className="ml-auto font-mono text-[0.72em] text-muted-foreground">2 Treffer</span>
                </div>
                <div data-app-item className="mt-[0.85em] flex flex-wrap gap-[0.45em] text-[0.76em] font-medium">
                  <span className="rounded-full bg-primary px-[0.9em] py-[0.25em] text-primary-foreground">Alle Gruppen</span>
                  <span className="rounded-full bg-primary/12 px-[0.9em] py-[0.25em] text-primary">Gruppe 07</span>
                  <span className="rounded-full bg-foreground/7 px-[0.9em] py-[0.25em] text-muted-foreground">Aktiv</span>
                  <span className="rounded-full bg-foreground/7 px-[0.9em] py-[0.25em] text-muted-foreground">Rampen</span>
                </div>
                {[clean[0], clean[4], clean[1]].map((r, i) => (
                  <div
                    key={r[0]}
                    data-app-item
                    className={`mt-[0.6em] flex items-center gap-[0.9em] rounded-[0.75em] border border-border px-[0.9em] py-[0.7em] ${
                      i === 0 ? 'bg-primary/7' : 'bg-card'
                    } ${i === 2 ? 'opacity-45' : ''}`}
                  >
                    <span className={`size-[2.3em] rounded-[0.5em] ${i === 0 ? 'bg-primary' : 'bg-foreground/9'}`} />
                    <span>
                      <span className="block text-[0.95em] font-medium">{r[0]}</span>
                      <span className="block text-[0.74em] text-muted-foreground">{r[1]}</span>
                    </span>
                    <span className="ml-auto font-mono text-[0.84em]">{r[2]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
