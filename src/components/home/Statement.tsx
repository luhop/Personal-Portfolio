import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../contexts/LanguageContext';
import { statement } from '../../data/site';

gsap.registerPlugin(ScrollTrigger);

/**
 * Ein großer Absatz, dessen Wörter beim Scrollen nacheinander
 * von blass zu voller Tinte wechseln. Lesetempo = Scrolltempo.
 */
export function Statement() {
  const { tr, language } = useLanguage();
  const ref = useRef<HTMLParagraphElement>(null);
  const words = tr(statement).split(' ');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.fromTo(
        el.querySelectorAll('span'),
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, [language]);

  return (
    <section className="wrap py-24 md:py-40">
      <p ref={ref} className="font-display max-w-[62rem] text-[clamp(1.6rem,3.6vw,3.25rem)] leading-[1.14]">
        {words.map((word, i) => (
          <span key={`${language}-${i}`}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>
    </section>
  );
}
