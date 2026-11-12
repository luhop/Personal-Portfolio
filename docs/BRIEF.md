# Brief: Portfolio-Rework (November 2026)

Erarbeitet im Interview (grill-me) am 12.11.2026. Methode nach scroll-craft (Journey, Gefühlskurve, ein Höhepunkt, wechselnde Mechaniken, Screenshot-Prüfung), umgesetzt im bestehenden React-Repo mit GSAP und Lenis statt der scroll-craft-Engine.

## Entscheidungen

| Thema | Entscheidung |
|---|---|
| Positionierung | „Ich übersetze manuelle Abläufe in Werkzeuge, die Teams wirklich benutzen." Design-Hintergrund als Unterscheidungsmerkmal. |
| Vertraulichkeit | Firmenname Rehasense und Projektfakten aus dem Berufsprofil ja. Keine Kunden- oder Krankenkassennamen, keine echten Daten in Bildern, keine Marken-Interna. |
| Projekte | Fünf Rehasense-Projekte als Hauptteil, Jobware Mobile Apps und bewerbung2go als frühere Arbeit. Keine unbelegten Kennzahlen. |
| Lebenslauf | Rehasense seit 04/2026, Jobware 2022 bis 03/2026 als ein Eintrag, Alber-Praktikum 2022, B.Sc. Paderborn 2018 bis 2023. Lemgo, kein Alter. |
| Look | Nah an namespace.so: Off-White, blaues Hero-Panel, Höhenlinien als Punktraster, Mono-Labels, Projekte als Tabelle. Pfeil-Cursor, Memoji, Dark Mode bleiben. |
| Höhepunkt | „Excel wird App": eine chaotische Preisliste räumt sich beim Scrollen auf und wird zur App. |
| Struktur | Lange Startseite, dazu Projektseiten und Lebenslauf-Seite mit PDF. |
| Sprache | Deutsch Standard, Englisch per Umschalter. |
| Bilder | Projekt-Titelbilder als gebaute UI-Mockups mit Beispieldaten. Higgsfield nur für LinkedIn-Hintergründe. |
| Go-live | Branch `rework`, kein Push. Lukas prüft und gibt frei. |

## Journey

1. **Wiedererkennen** (Hero): Wer bin ich, was baue ich. Blaue Fläche, große Aussage, kleine Werkzeug-Karten.
2. **Problem** (Statement): Abläufe leben in Excel, Mails und Köpfen. Der Text füllt sich beim Lesen.
3. **Wendepunkt** (Höhepunkt): Aus der Liste wird ein Werkzeug. Gepinnt, die längste Strecke der Seite.
4. **Beleg** (Projekte): Was konkret entstanden ist, als ruhige Tabelle.
5. **Werkzeugkasten** (Skills): Womit ich arbeite.
6. **Herkunft** (Werdegang): Vom Produktdesign zum Werkzeugbau.
7. **Einladung** (Kontakt): Die blaue Fläche kehrt zurück. „Welche Liste soll als Nächstes ein Werkzeug werden?"

## Gefühlskurve

| Abschnitt | Gefühl | Auslöser |
|---|---|---|
| Hero | Neugier | Große Aussage, Karten reagieren auf den Zeiger, Höhenlinien weichen aus |
| Statement | Wiedererkennen | Der eigene Arbeitsalltag in einem Satz, Wort für Wort |
| Höhepunkt | Aha | Chaos ordnet sich unter der eigenen Scrollbewegung |
| Projekte | Vertrauen | Echte Projekte, nüchtern aufgelistet |
| Skills | Überblick | Ruhiges Raster, laufendes Band |
| Werdegang | Einordnung | Kurze Zeitleiste |
| Kontakt | Einladung | Die blaue Fläche schließt die Klammer |

**Der Satz, den ein Besucher weitererzählt:** „Das ist die Seite, auf der sich beim Scrollen eine kaputte Excel-Liste in eine App verwandelt."

## Signature Move

Die Höhenlinien als Punktraster: Jeder Punkt liegt auf einem festen Raster, nur Punkte nahe einer Höhenlinie leuchten. Der Zeiger hebt das Gelände an, Scrollen verschiebt die Linien. Das Motiv zieht sich von Hero und Kontakt bis in die LinkedIn-Banner.

## Mechaniken pro Abschnitt

| Abschnitt | Mechanik |
|---|---|
| Hero | Drei Ebenen mit Parallax (Raster, Text, Karten) plus Zeiger-Tiefe |
| Statement | Scroll-gekoppelter Lesefortschritt |
| Höhepunkt | Pin mit Scrub-Timeline |
| Projekte | Zeiger-Vorschau neben der Tabelle |
| Skills | Einblenden im Raster, Laufband |
| Kontakt | Wiederkehr der Hero-Fläche |
