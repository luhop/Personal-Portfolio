import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects, type Project } from '../data/projects';
import { nav, projectPage } from '../data/site';
import { ProjectVisual } from './visuals/ProjectVisual';
import { SplitWords } from './fx/SplitWords';
import { FadeIn } from './fx/FadeIn';

interface ProjectPageProps {
  project: Project;
  onBack: () => void;
  onProjectSelect: (id: string) => void;
}

export function ProjectPage({ project, onBack, onProjectSelect }: ProjectPageProps) {
  const { tr, language } = useLanguage();
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const isMockup = project.group === 'current';

  return (
    <main className="pt-24 md:pt-28">
      {/* Kopf */}
      <section className="wrap">
        <FadeIn trigger="mount" y={8}>
          <button
            onClick={onBack}
            className="label inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {tr(nav.back)}
          </button>
        </FadeIn>

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <FadeIn trigger="mount" delay={0.1} y={10}>
              <p className="label mb-5 text-primary">
                {project.company} · {tr(project.type)} · {project.period}
              </p>
            </FadeIn>
            <SplitWords
              key={`${project.id}-${language}`}
              as="h1"
              className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] text-balance"
              delay={0.15}
              stagger={0.06}
            >
              {tr(project.title)}
            </SplitWords>
          </div>
        </div>
        <FadeIn trigger="mount" delay={0.4} y={16}>
          <p className="mt-8 max-w-[44rem] text-[1.15rem] leading-relaxed text-muted-foreground md:text-[1.3rem]">
            {tr(project.tagline)}
          </p>
        </FadeIn>
      </section>

      {/* Titelbild */}
      <section className="wrap mt-12 md:mt-16">
        <FadeIn trigger="mount" delay={0.5} y={30}>
          <div className="overflow-hidden rounded-[1.25rem] border border-border md:rounded-[1.75rem]">
            <ProjectVisual visual={project.visual} />
          </div>
          {isMockup && <p className="label mt-3 text-muted-foreground">{tr(projectPage.sample)}</p>}
        </FadeIn>
      </section>

      {/* Fakten */}
      {project.facts.length > 0 && (
        <section className="wrap mt-16 md:mt-24">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {project.facts.map((f, i) => (
              <FadeIn key={i} delay={i * 0.06} y={20} className="bg-background">
                <div className="p-6 md:p-8">
                  <dt className="sr-only">{tr(f.label)}</dt>
                  <dd className="font-display text-[clamp(3rem,6vw,4.5rem)] leading-none text-primary">{f.value}</dd>
                  <dd className="mt-3 text-muted-foreground">{tr(f.label)}</dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </section>
      )}

      {/* Ausgangslage / Lösung */}
      <section className="wrap mt-20 grid gap-14 md:mt-32 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <h2 className="label mb-5 text-muted-foreground">{tr(projectPage.problem)}</h2>
          <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.25]">{tr(project.problem)}</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="label mb-5 text-primary">{tr(projectPage.solution)}</h2>
          <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.25]">{tr(project.solution)}</p>
        </FadeIn>
      </section>

      {/* Was gebaut wurde + Rolle */}
      <section className="wrap mt-20 grid gap-14 border-t border-border pt-14 md:mt-32 md:pt-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <FadeIn>
          <h2 className="label mb-6 text-muted-foreground">{tr(projectPage.built)}</h2>
          <ol className="border-t border-border">
            {project.built.map((b, i) => (
              <li key={i} className="flex gap-5 border-b border-border py-5">
                <span className="label pt-1 text-primary">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[1.05rem] leading-relaxed">{tr(b)}</span>
              </li>
            ))}
          </ol>
        </FadeIn>

        <FadeIn delay={0.08} className="space-y-10">
          <div>
            <h2 className="label mb-4 text-muted-foreground">{tr(projectPage.role)}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.role.map((r) => (
                <li key={r.en} className="rounded-full bg-primary/10 px-3.5 py-1.5 text-[0.9rem] text-primary">
                  {tr(r)}
                </li>
              ))}
            </ul>
          </div>
          {project.stack.length > 0 && (
            <div>
              <h2 className="label mb-4 text-muted-foreground">{tr(projectPage.stack)}</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-border px-3.5 py-1.5 font-mono text-[0.82rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </FadeIn>
      </section>

      {/* Nächstes Projekt */}
      <section className="wrap mt-24 mb-6 md:mt-36">
        <button
          onClick={() => onProjectSelect(next.id)}
          data-cursor="view"
          className="group grid w-full gap-6 rounded-[1.25rem] border border-border p-6 text-left transition-colors hover:border-primary md:grid-cols-[1fr_22rem] md:items-center md:rounded-[1.75rem] md:p-10"
        >
          <span>
            <span className="label text-muted-foreground">{tr(projectPage.next)}</span>
            <span className="font-display mt-3 flex items-center gap-4 text-[clamp(2rem,4.6vw,3.75rem)] leading-none transition-colors group-hover:text-primary">
              {tr(next.title)}
              <ArrowRight className="size-[0.6em] shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
            </span>
          </span>
          <span className="block overflow-hidden rounded-xl border border-border">
            <ProjectVisual visual={next.visual} />
          </span>
        </button>
      </section>
    </main>
  );
}
