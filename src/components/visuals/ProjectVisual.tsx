import type { ReactNode } from 'react';
import type { VisualKey } from '../../data/projects';
import jobwareApps from '../../assets/jobware-mobile-apps.webp';
import bewerbung2go from '../../assets/bewerbung2go.webp';

/**
 * Titelbilder der Projekte als gebaute UI-Mockups. Alle Inhalte sind
 * erfundene Beispieldaten. Die Mockups skalieren über Container-Query-
 * Einheiten: 1em entspricht 1.6 % der Bildbreite.
 */

function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted [container-type:inline-size]" aria-hidden="true">
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className={`absolute inset-0 text-[length:1.6cqw] leading-[1.35] text-foreground ${className}`}>{children}</div>
    </div>
  );
}

function Win({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-[0.9em] border border-border bg-card shadow-[0_1.2em_3em_-1.2em_rgba(20,20,60,0.28)] ${className}`}>
      <div className="flex items-center gap-[0.45em] border-b border-border px-[0.9em] py-[0.6em]">
        <span className="size-[0.55em] rounded-full bg-foreground/15" />
        <span className="size-[0.55em] rounded-full bg-foreground/15" />
        <span className="size-[0.55em] rounded-full bg-foreground/15" />
        <span className="ml-[0.6em] font-mono text-[0.72em] text-muted-foreground">{title}</span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

const Pill = ({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'blue' | 'solid' }) => (
  <span
    className={`inline-flex items-center rounded-full px-[0.75em] py-[0.2em] text-[0.72em] font-medium whitespace-nowrap ${
      tone === 'solid'
        ? 'bg-primary text-primary-foreground'
        : tone === 'blue'
          ? 'bg-primary/12 text-primary'
          : 'bg-foreground/7 text-muted-foreground'
    }`}
  >
    {children}
  </span>
);

function Reports() {
  const bars = [
    [5, 8, 6, 9],
    [7, 4, 8, 6],
    [3, 6, 9, 7],
    [8, 7, 5, 9],
    [6, 9, 7, 4],
    [4, 6, 8, 9],
    [9, 5, 6, 8],
    [5, 7, 9, 6],
    [7, 8, 4, 9],
  ];
  return (
    <Frame className="flex items-center gap-[2em] p-[3em]">
      <Win title="umsatz_export.csv" className="w-[30%] self-center">
        <div className="space-y-[0.5em] p-[0.9em] font-mono text-[0.66em] text-muted-foreground">
          <p>MÃ¼ller;KG_07;1.2e3</p>
          <p>Schmidt ;kg 3;980,5</p>
          <p className="text-destructive">#NAME?;;--</p>
          <p>Weber;KG-11;2140</p>
          <p>Kr&#xfffd;ger;7;1.870,00</p>
        </div>
      </Win>
      <div className="flex flex-col items-center gap-[0.5em]">
        <Pill tone="solid">Pipeline</Pill>
        <svg viewBox="0 0 60 12" className="w-[4.5em] text-primary">
          <path d="M0 6h54m-6-5 6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[0.8em]">
        {bars.map((b, i) => (
          <div key={i} className="rounded-[0.6em] border border-border bg-card p-[0.7em]">
            <div className="mb-[0.6em] flex items-center justify-between">
              <span className="font-mono text-[0.6em] text-muted-foreground">Gruppe {String(i + 1).padStart(2, '0')}</span>
              <span className="size-[0.5em] rounded-full bg-primary" />
            </div>
            <div className="flex h-[2.4em] items-end gap-[0.3em]">
              {b.map((h, k) => (
                <span key={k} className={`flex-1 rounded-[0.15em] ${k === 3 ? 'bg-primary' : 'bg-foreground/14'}`} style={{ height: `${h * 10}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Artikelfinder() {
  const rows = [
    ['Rampe 2 m, faltbar', 'Rampen', '189,00 €'],
    ['Rampe 2 m, starr', 'Rampen', '149,00 €'],
    ['Schwellenrampe 2er-Set', 'Rampen', '64,90 €'],
    ['Rampe 2,5 m, teilbar', 'Rampen', '229,00 €'],
  ];
  return (
    <Frame className="flex items-center justify-center p-[2.6em]">
      <Win title="Artikelfinder" className="h-full w-[86%]">
        <div className="p-[1.3em]">
          <div className="flex items-center gap-[0.7em] rounded-[0.7em] border border-primary/60 bg-background px-[1em] py-[0.7em] shadow-[0_0_0_0.25em_color-mix(in_oklch,var(--primary)_14%,transparent)]">
            <svg viewBox="0 0 16 16" className="size-[1em] text-primary">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="m10.5 10.5 3.5 3.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className="text-[0.95em] font-medium">Rampe 2 m</span>
            <span className="ml-auto font-mono text-[0.66em] text-muted-foreground">4 Treffer</span>
          </div>
          <div className="mt-[0.9em] flex flex-wrap gap-[0.45em]">
            <Pill tone="solid">Alle Gruppen</Pill>
            <Pill>Rollatoren</Pill>
            <Pill tone="blue">Rampen</Pill>
            <Pill>Zubehör</Pill>
            <Pill>Gruppe 04</Pill>
          </div>
          <div className="mt-[1em] divide-y divide-border rounded-[0.7em] border border-border">
            {rows.map((r, i) => (
              <div key={r[0]} className={`flex items-center gap-[1em] px-[1em] py-[0.72em] ${i === 0 ? 'bg-primary/7' : ''}`}>
                <span className="size-[1.9em] rounded-[0.4em] bg-foreground/8" />
                <span className="text-[0.86em] font-medium">{r[0]}</span>
                <span className="ml-auto text-[0.7em] text-muted-foreground">{r[1]}</span>
                <span className="w-[5.5em] text-right font-mono text-[0.76em]">{r[2]}</span>
              </div>
            ))}
          </div>
        </div>
      </Win>
    </Frame>
  );
}

function Desk() {
  const rows = [
    ['Rollator Classic', 'Sanitätshaus Nord', 'Beim Kunden', 'blue'],
    ['Greifreifen 24″', 'Reha-Zentrum West', 'Zurück', 'muted'],
    ['Rampe 2 m', 'Sanitätshaus Süd', 'Beim Kunden', 'blue'],
    ['Rollator Outdoor', 'Reha-Team Ost', 'Fällig', 'solid'],
  ] as const;
  return (
    <Frame className="p-[2.6em]">
      <Win title="Rehasense Desk" className="h-full w-[82%]">
        <div className="flex h-full">
          <div className="w-[24%] space-y-[0.4em] border-r border-border p-[0.9em] text-[0.74em]">
            <p className="rounded-[0.45em] bg-primary/10 px-[0.7em] py-[0.45em] font-medium text-primary">Demoliste</p>
            <p className="px-[0.7em] py-[0.45em] text-muted-foreground">E-Mails</p>
            <p className="px-[0.7em] py-[0.45em] text-muted-foreground">Kunden</p>
          </div>
          <div className="flex-1 p-[1.1em]">
            <p className="mb-[0.8em] text-[0.95em] font-medium">Demogeräte</p>
            <div className="divide-y divide-border">
              {rows.map((r) => (
                <div key={r[0]} className="flex items-center gap-[0.8em] py-[0.62em]">
                  <span className="w-[32%] text-[0.78em] font-medium">{r[0]}</span>
                  <span className="text-[0.7em] text-muted-foreground">{r[1]}</span>
                  <span className="ml-auto">
                    <Pill tone={r[3]}>{r[2]}</Pill>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Win>
      <div className="absolute right-[2.4em] bottom-[2.4em] w-[36%] rounded-[0.9em] border border-border bg-card p-[1.1em] shadow-[0_1.4em_3em_-1em_rgba(20,20,60,0.35)]">
        <p className="font-mono text-[0.62em] text-muted-foreground">NEUE E-MAIL</p>
        <p className="mt-[0.4em] text-[0.84em] font-medium">Zahlungserinnerung</p>
        <div className="mt-[0.7em] space-y-[0.4em]">
          <span className="block h-[0.45em] w-full rounded-full bg-foreground/10" />
          <span className="block h-[0.45em] w-[84%] rounded-full bg-foreground/10" />
          <span className="block h-[0.45em] w-[60%] rounded-full bg-foreground/10" />
        </div>
        <div className="mt-[0.9em] flex justify-end">
          <Pill tone="solid">Senden</Pill>
        </div>
      </div>
    </Frame>
  );
}

function DesignSystem() {
  return (
    <Frame className="grid grid-cols-12 grid-rows-6 gap-[0.9em] p-[2.6em]">
      <div className="col-span-5 row-span-4 flex flex-col justify-between rounded-[0.9em] border border-border bg-card p-[1.2em]">
        <span className="font-mono text-[0.62em] text-muted-foreground">TYPOGRAFIE</span>
        <span className="font-display text-[5.4em] leading-none">Aa</span>
        <div className="space-y-[0.3em] text-[0.7em] text-muted-foreground">
          <p>Display · 32 / 40</p>
          <p>Body · 16 / 24</p>
        </div>
      </div>
      <div className="col-span-7 row-span-2 rounded-[0.9em] border border-border bg-card p-[1.2em]">
        <span className="font-mono text-[0.62em] text-muted-foreground">FARBEN</span>
        <div className="mt-[0.7em] flex gap-[0.5em]">
          {['bg-primary', 'bg-primary/60', 'bg-primary/25', 'bg-foreground', 'bg-foreground/40', 'bg-foreground/12'].map((c) => (
            <span key={c} className={`h-[2.3em] flex-1 rounded-[0.45em] ${c}`} />
          ))}
        </div>
      </div>
      <div className="col-span-7 row-span-2 flex flex-col justify-between rounded-[0.9em] border border-border bg-card p-[1.2em]">
        <span className="font-mono text-[0.62em] text-muted-foreground">KOMPONENTEN</span>
        <div className="flex items-center gap-[0.6em]">
          <span className="rounded-[0.5em] bg-primary px-[1em] py-[0.5em] text-[0.74em] font-medium text-primary-foreground">Speichern</span>
          <span className="rounded-[0.5em] border border-border px-[1em] py-[0.5em] text-[0.74em] font-medium">Abbrechen</span>
          <span className="flex-1 rounded-[0.5em] border border-border px-[0.8em] py-[0.5em] text-[0.74em] text-muted-foreground">Eingabe</span>
        </div>
      </div>
      <div className="col-span-4 row-span-2 flex items-center justify-between rounded-[0.9em] border border-border bg-card p-[1.2em]">
        <span className="font-mono text-[0.62em] text-muted-foreground">RADIUS</span>
        <div className="flex gap-[0.5em]">
          <span className="size-[2em] rounded-[0.2em] border-[0.12em] border-primary" />
          <span className="size-[2em] rounded-[0.6em] border-[0.12em] border-primary" />
          <span className="size-[2em] rounded-full border-[0.12em] border-primary" />
        </div>
      </div>
      <div className="col-span-8 row-span-2 flex items-center gap-[0.8em] rounded-[0.9em] bg-primary p-[1.2em] text-primary-foreground">
        <span className="font-mono text-[0.62em] opacity-80">BUILD GUIDE</span>
        <span className="h-px flex-1 bg-current opacity-30" />
        <span className="text-[0.86em] font-medium">Ein System für alle internen Tools</span>
      </div>
    </Frame>
  );
}

function Vertragstool() {
  const lines = [70, 92, 85, 0, 96, 64, 88, 0, 90, 76, 82, 58];
  const rows = [
    ['Hilfsmittel A', 'Fallpauschale', '00,00 €'],
    ['Hilfsmittel B', 'Fallpauschale', '00,00 €'],
    ['Hilfsmittel C', 'Einzelabrechnung', 'nach Aufwand'],
  ];
  return (
    <Frame className="flex items-center gap-[1.6em] p-[2.8em]">
      <div className="h-full w-[36%] rounded-[0.7em] border border-border bg-card p-[1.3em] shadow-[0_1.2em_3em_-1.2em_rgba(20,20,60,0.28)]">
        <p className="font-mono text-[0.6em] text-muted-foreground">VERTRAG.PDF · SEITE 14</p>
        <div className="mt-[1em] space-y-[0.55em]">
          {lines.map((w, i) =>
            w === 0 ? (
              <span key={i} className="block h-[0.3em]" />
            ) : (
              <span
                key={i}
                className={`block h-[0.5em] rounded-full ${i === 4 || i === 5 || i === 9 ? 'bg-primary/55' : 'bg-foreground/10'}`}
                style={{ width: `${w}%` }}
              />
            ),
          )}
        </div>
      </div>
      <svg viewBox="0 0 40 12" className="w-[3em] shrink-0 text-primary">
        <path d="M0 6h34m-6-5 6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <Win title="auszug.xlsx" className="flex-1">
        <div className="p-[1em]">
          <div className="grid grid-cols-[1.3fr_1.2fr_1fr] gap-[0.6em] border-b border-border pb-[0.5em] font-mono text-[0.6em] text-muted-foreground">
            <span>POSITION</span>
            <span>ABRECHNUNG</span>
            <span className="text-right">BETRAG</span>
          </div>
          {rows.map((r) => (
            <div key={r[0]} className="grid grid-cols-[1.3fr_1.2fr_1fr] gap-[0.6em] border-b border-border py-[0.65em] text-[0.76em] last:border-0">
              <span className="font-medium">{r[0]}</span>
              <span className="text-muted-foreground">{r[1]}</span>
              <span className="text-right font-mono">{r[2]}</span>
            </div>
          ))}
          <div className="mt-[0.8em] flex gap-[0.45em]">
            <Pill tone="solid">Excel</Pill>
            <Pill tone="blue">PDF</Pill>
          </div>
        </div>
      </Win>
    </Frame>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

export function ProjectVisual({ visual }: { visual: VisualKey }) {
  switch (visual) {
    case 'reports':
      return <Reports />;
    case 'artikelfinder':
      return <Artikelfinder />;
    case 'desk':
      return <Desk />;
    case 'design-system':
      return <DesignSystem />;
    case 'vertragstool':
      return <Vertragstool />;
    case 'jobware-apps':
      return <Photo src={jobwareApps} alt="Jobware Mobile App, Hauptdesign 2023 bis 2025" />;
    case 'bewerbung2go':
      return <Photo src={bewerbung2go} alt="bewerbung2go, Konzept und Design 2024 bis 2025" />;
  }
}
