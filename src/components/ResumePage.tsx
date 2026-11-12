import { Download, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { contact, cv, skills, type CvEntry } from '../data/site';
import { projects } from '../data/projects';
import { FadeIn } from './fx/FadeIn';

/**
 * Lebenslauf als Seite und als PDF-Vorlage. Die Druckansicht kommt aus
 * globals.css (@media print): schlichte Sans, weiß, zwei Spalten, max. 2 Seiten.
 */
export function ResumePage() {
  const { tr } = useLanguage();
  const current = projects.filter((p) => p.group === 'current');

  const Entry = ({ e }: { e: CvEntry }) => (
    <div className="cv-entry border-b border-border py-6 first:pt-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-display text-xl">{tr(e.role)}</h3>
        <span className="cv-muted label shrink-0 text-muted-foreground">{tr(e.period)}</span>
      </div>
      <p className="cv-muted mt-1 text-muted-foreground">{e.company}</p>
      {e.points.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[0.97rem] leading-relaxed marker:text-primary">
          {e.points.map((pt, i) => (
            <li key={i}>{tr(pt)}</li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <main className="pt-24 pb-24 md:pt-32">
      <div id="resume" className="wrap max-w-[64rem]">
        <FadeIn trigger="mount" y={14}>
          <div className="cv-head flex flex-col gap-8 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] leading-none">{cv.name}</h1>
              <p className="mt-4 text-[1.15rem]">{tr(cv.headline)}</p>
              <p className="cv-muted mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" data-print-hide />
                  {tr(contact.location)}
                </span>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                  <Mail className="size-3.5" data-print-hide />
                  {contact.email}
                </a>
              </p>
            </div>
            <button
              onClick={() => window.print()}
              data-print-hide
              className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-primary px-6 font-medium text-primary-foreground transition-transform active:scale-[0.98] md:self-auto"
            >
              <Download className="size-4" />
              {tr(cv.download)}
            </button>
          </div>
          <p className="cv-section mt-8 max-w-[48rem] text-[1.05rem] leading-relaxed">{tr(cv.summary)}</p>
        </FadeIn>

        <div className="cv-grid mt-14 grid gap-14 lg:grid-cols-[1.75fr_1fr]">
          <div>
            <section className="cv-section">
              <h2 className="label mb-6 text-primary">{tr(cv.experienceTitle)}</h2>
              {cv.experience.map((e, i) => (
                <Entry key={i} e={e} />
              ))}
            </section>

            <section className="cv-section mt-12">
              <h2 className="label mb-6 text-primary">{tr(cv.projectsTitle)}</h2>
              <ul className="space-y-3">
                {current.map((p) => (
                  <li key={p.id} className="cv-entry">
                    <span className="font-medium">{tr(p.title)}</span>
                    <span className="cv-muted text-muted-foreground"> · {tr(p.tagline)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-section mt-12">
              <h2 className="label mb-6 text-primary">{tr(cv.educationTitle)}</h2>
              {cv.education.map((e, i) => (
                <Entry key={i} e={e} />
              ))}
            </section>
          </div>

          <aside>
            <section className="cv-section">
              <h2 className="label mb-6 text-primary">{tr(cv.skillsTitle)}</h2>
              <div className="space-y-6">
                {skills.groups.map((g, i) => (
                  <div key={i} className="cv-entry">
                    <h3 className="mb-2 text-[0.95rem] font-medium">{tr(g.title)}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((item) => (
                        <span key={item.en} className="cv-chip rounded-full border border-border px-2.5 py-1 text-[0.82rem]">
                          {tr(item)}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="cv-section mt-12">
              <h2 className="label mb-6 text-primary">{tr(cv.languagesTitle)}</h2>
              <ul className="space-y-2">
                {cv.languages.map((l) => (
                  <li key={l.name.en} className="flex justify-between gap-4">
                    <span>{tr(l.name)}</span>
                    <span className="cv-muted text-muted-foreground">{tr(l.level)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
