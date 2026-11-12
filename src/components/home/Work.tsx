import { memo, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useLanguage } from '../../contexts/LanguageContext';
import { projects, initiatives, type Project } from '../../data/projects';
import { work } from '../../data/site';
import { ProjectVisual } from '../visuals/ProjectVisual';
import { FadeIn } from '../fx/FadeIn';

interface WorkProps {
  onProjectSelect: (id: string) => void;
}

interface RowProps {
  p: Project;
  onSelect: (id: string) => void;
  onHover: (p: Project | null) => void;
}

// Außerhalb von Work definiert: sonst baut jeder Hover-State die Zeile neu
// auf und ein Klick zwischen mousedown und mouseup geht verloren.
const Row = memo(function Row({ p, onSelect, onHover }: RowProps) {
  const { tr } = useLanguage();
  return (
    <li className="border-b border-border">
      <button
        onClick={() => onSelect(p.id)}
        onMouseEnter={() => onHover(p)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(p)}
        onBlur={() => onHover(null)}
        data-cursor="view"
        className="group grid w-full grid-cols-1 gap-4 py-6 text-left transition-colors md:grid-cols-[5.5rem_1fr_11rem_2.5rem] md:items-center md:gap-6 md:py-7"
      >
        <div className="overflow-hidden rounded-xl border border-border md:hidden">
          <ProjectVisual visual={p.visual} />
        </div>
        <span className="label hidden text-muted-foreground md:block">{p.period}</span>
        <span>
          <span className="font-display block text-[clamp(1.5rem,2.6vw,2.35rem)] leading-[1.05] transition-[color,transform] duration-300 group-hover:translate-x-1.5 group-hover:text-primary">
            {tr(p.title)}
          </span>
          <span className="mt-2 block max-w-[38rem] text-[0.95rem] leading-relaxed text-muted-foreground">{tr(p.tagline)}</span>
        </span>
        <span className="flex items-center justify-between md:block">
          <span className="label text-muted-foreground">{tr(p.type)}</span>
          <span className="label text-muted-foreground md:hidden">{p.period}</span>
        </span>
        <span className="hidden size-10 place-items-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:grid">
          <ArrowUpRight className="size-4" />
        </span>
      </button>
    </li>
  );
});

function Head() {
  const { tr } = useLanguage();
  return (
    <div className="label hidden grid-cols-[5.5rem_1fr_11rem_2.5rem] gap-6 border-b border-border pb-3 text-muted-foreground md:grid">
      <span>{tr(work.colYear)}</span>
      <span>{tr(work.colName)}</span>
      <span>{tr(work.colType)}</span>
      <span />
    </div>
  );
}

/**
 * Projekte als Tabelle wie ein Changelog. Auf Desktop folgt dem Zeiger
 * eine Vorschau des Titelbilds; auf Mobil steht das Bild direkt in der Zeile.
 */
export function Work({ onProjectSelect }: WorkProps) {
  const { tr } = useLanguage();
  const previewRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });
    // Die Vorschau sitzt in der freien Fläche rechts, damit sie den Titel
    // nicht verdeckt, und folgt dem Zeiger nur in der Höhe und ein wenig seitlich.
    const onMove = (e: MouseEvent) => {
      const w = el.offsetWidth || 368;
      const base = window.innerWidth - w - Math.max(150, window.innerWidth * 0.11);
      xTo(base + (e.clientX - window.innerWidth / 2) * 0.06);
      yTo(e.clientY - (el.offsetHeight || 230) / 2);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const current = projects.filter((p) => p.group === 'current');
  const earlier = projects.filter((p) => p.group === 'earlier');

  return (
    <section id="work" className="wrap scroll-mt-20 py-24 md:py-36">
      <FadeIn>
        <p className="label mb-4 text-primary">{tr(work.label)}</p>
        <h2 className="font-display max-w-[44rem] text-[clamp(2.2rem,5vw,4.5rem)] leading-[1]">{tr(work.title)}</h2>
      </FadeIn>

      <div className="mt-14 md:mt-20">
        <h3 className="label mb-5 text-foreground">{tr(work.current)}</h3>
        <Head />
        <ul>
          {current.map((p) => (
            <Row key={p.id} p={p} onSelect={onProjectSelect} onHover={setHovered} />
          ))}
        </ul>
      </div>

      <div className="mt-16 md:mt-24">
        <h3 className="label mb-5 text-foreground">{tr(work.earlier)}</h3>
        <Head />
        <ul>
          {earlier.map((p) => (
            <Row key={p.id} p={p} onSelect={onProjectSelect} onHover={setHovered} />
          ))}
        </ul>
      </div>

      <div className="mt-16 md:mt-24">
        <h3 className="label mb-5 text-foreground">{tr(work.also)}</h3>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {initiatives.map((item, i) => (
            <li key={i} className="flex flex-col justify-between gap-6 bg-background p-6">
              <span className="label text-primary">{tr(item.type)}</span>
              <span className="text-[1.02rem] leading-snug">{tr(item.title)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Zeiger-Vorschau (nur Desktop) */}
      <div ref={previewRef} className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[23rem] md:block" aria-hidden="true">
        <div
          className={`overflow-hidden rounded-2xl border border-border shadow-[0_30px_60px_-24px_rgba(20,20,70,0.45)] transition-[opacity,transform] duration-300 ${
            hovered ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          {hovered && <ProjectVisual visual={hovered.visual} />}
        </div>
      </div>
    </section>
  );
}
