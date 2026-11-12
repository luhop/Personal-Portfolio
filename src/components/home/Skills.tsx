import { useLanguage } from '../../contexts/LanguageContext';
import { skills } from '../../data/site';
import { FadeIn } from '../fx/FadeIn';

export function Skills() {
  const { tr } = useLanguage();
  const ticker = [...skills.ticker, ...skills.ticker];

  return (
    <section id="skills" className="scroll-mt-20 border-y border-border bg-card/40 py-24 md:py-36">
      <div className="wrap">
        <FadeIn>
          <p className="label mb-4 text-primary">{tr(skills.label)}</p>
          <h2 className="font-display max-w-[40rem] text-[clamp(2.2rem,5vw,4.5rem)] leading-[1]">{tr(skills.title)}</h2>
        </FadeIn>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {skills.groups.map((group, i) => (
            <FadeIn key={i} delay={(i % 3) * 0.06} y={24} className="bg-background">
              <div className="h-full p-6 md:p-8">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-xl">{tr(group.title)}</h3>
                  <span className="label text-muted-foreground">{String(group.items.length).padStart(2, '0')}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.en}
                      className="rounded-full border border-border px-3 py-1.5 text-[0.86rem] transition-colors hover:border-primary hover:text-primary"
                    >
                      {tr(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="mt-16 overflow-hidden md:mt-24" aria-hidden="true">
        <div className="animate-ticker flex w-max gap-10 whitespace-nowrap">
          {ticker.map((t, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-[clamp(2rem,4.5vw,4rem)] text-foreground/18">
              {t}
              <span className="size-2 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
