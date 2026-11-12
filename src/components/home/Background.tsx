import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { cv } from '../../data/site';
import { FadeIn } from '../fx/FadeIn';

export function Background({ onOpenResume }: { onOpenResume: () => void }) {
  const { tr } = useLanguage();
  const entries = [...cv.experience, ...cv.education.slice(0, 1)];

  return (
    <section className="wrap py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <FadeIn>
          <p className="label mb-4 text-primary">{tr(cv.label)}</p>
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.04] text-balance">{tr(cv.title)}</h2>
          <button
            onClick={onOpenResume}
            className="group mt-10 inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-[0.95rem] font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {tr(cv.full)}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </FadeIn>

        <ol className="border-t border-border">
          {entries.map((e, i) => (
            <FadeIn key={i} delay={i * 0.05} y={20}>
              <li className="grid gap-1 border-b border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <span className="label pt-1 text-muted-foreground">{tr(e.period)}</span>
                <span>
                  <span className="font-display block text-xl">{tr(e.role)}</span>
                  <span className="mt-1 block text-muted-foreground">{e.company}</span>
                </span>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
