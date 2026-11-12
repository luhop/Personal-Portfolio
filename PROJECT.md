# Portfolio – Projektdokumentation

Persönliches Portfolio von Lukas Hoppenberg. Positionierung: Sales Operations und Internal Tooling bei Rehasense, mit Design-Hintergrund. Hintergrund zu allen inhaltlichen und gestalterischen Entscheidungen: [docs/BRIEF.md](docs/BRIEF.md).

## Tech-Stack

| Schicht | Technologie |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 6 (Ausgabe nach `build/`, `base: './'`) |
| Styling | Tailwind CSS v4 über `@tailwindcss/vite`, Tokens in `src/styles/globals.css` |
| Motion | GSAP (ScrollTrigger) + Lenis Smooth Scroll |
| Schrift | Space Grotesk (Display), Inter (Text), JetBrains Mono (Labels) |
| i18n | Eigener Context, Texte als `{ de, en }` direkt in den Daten |
| Routing | Hash-basiert (`#resume`, `#project/<id>`) |
| Deploy | GitHub Actions → GitHub Pages bei Push auf `main` |

## Struktur

```
src/
├── App.tsx                    Routing, Seitenwechsel, Sektions-Navigation
├── data/
│   ├── projects.ts            Alle Projekte (zweisprachig, nur belegte Fakten)
│   └── site.ts                Texte der Seite, Skills, Lebenslauf
├── components/
│   ├── Header.tsx             Navigation, DE/EN, Theme, mobiles Menü
│   ├── SiteFooter.tsx         Kontakt-Abschluss (blaue Fläche)
│   ├── ProjectPage.tsx        Projekt-Detailseite
│   ├── ResumePage.tsx         Lebenslauf + PDF über @media print
│   ├── home/                  Abschnitte der Startseite
│   ├── visuals/ProjectVisual  Projekt-Titelbilder als UI-Mockups
│   └── fx/                    DotTopo, Cursor, Magnetic, SplitWords, FadeIn
└── styles/globals.css         Tokens, Print-Styles
linkedin/                      LinkedIn-Banner, Texte, Skill-Liste
docs/BRIEF.md                  Interview-Ergebnis und Seitenkonzept
```

## Inhalte pflegen

- **Projekt hinzufügen:** Eintrag in `src/data/projects.ts`, Titelbild in `ProjectVisual.tsx` (Mockup) oder als WebP in `src/assets/`.
- **Lebenslauf / Skills:** `src/data/site.ts` (`cv`, `skills`). Die Druckansicht übernimmt alles automatisch.
- **Kennzahlen:** Nur echte Zahlen in `facts`. Ohne Zahl bleibt das Feld leer, die Seite blendet den Block dann aus.

## Befehle

```bash
npm run dev     # http://localhost:3000
npm run build   # Ausgabe in build/
```
