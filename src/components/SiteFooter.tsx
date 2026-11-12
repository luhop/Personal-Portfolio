import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { closing, contact } from '../data/site';
import { DotTopo } from './fx/DotTopo';
import { Magnetic } from './fx/Magnetic';
import { FadeIn } from './fx/FadeIn';

/** Abschluss: die blaue Fläche aus dem Hero kehrt zurück und schließt die Klammer. */
export function SiteFooter() {
  const { tr } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Zwischenablage nicht erlaubt */
    }
  };

  return (
    <footer id="contact" className="wrap scroll-mt-20 pb-6" data-print-hide>
      <div className="relative isolate overflow-hidden rounded-[1.25rem] bg-panel text-panel-ink md:rounded-[1.75rem]">
        <div className="absolute inset-0 -z-10 opacity-70">
          <DotTopo spacing={13} />
        </div>
        <div className="flex min-h-[78svh] flex-col justify-between gap-16 p-6 sm:p-9 lg:p-14">
          <FadeIn>
            <p className="label mb-6 opacity-80">{tr(closing.label)}</p>
            <h2 className="font-display max-w-[56rem] text-[clamp(2.4rem,6.4vw,5.75rem)] leading-[0.98] text-balance">
              {tr(closing.title)}
            </h2>
            <p className="mt-8 max-w-[32rem] text-[1.05rem] leading-relaxed text-white/88">{tr(closing.text)}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 text-[1.02rem] font-medium text-[oklch(0.3_0.22_266)]"
                >
                  {contact.email}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <button
                onClick={copy}
                className="inline-flex h-14 items-center gap-2 rounded-full border border-white/45 px-5 text-[0.95rem] transition-colors hover:bg-white/12"
                aria-live="polite"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? tr(closing.copied) : 'Copy'}
              </button>
            </div>
          </FadeIn>

          <div className="label flex flex-col gap-3 border-t border-white/25 pt-6 opacity-80 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Lukas Hoppenberg · {tr(contact.location)}</span>
            <span>{tr(closing.rights)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
