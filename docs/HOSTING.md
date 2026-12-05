# Plan: Portfolio kostenlos mit eigener Domain live bringen

Stand 05.12.2026. Kurzfassung: **Hosting bleibt GitHub Pages (kostenlos, läuft schon), dazu kommt nur eine Domain.**

## Ausgangslage (geprüft)

| Punkt | Stand |
|---|---|
| Repo `luhop/Personal-Portfolio` | öffentlich. Damit ist GitHub Pages im Gratis-Plan nutzbar. |
| GitHub Pages | aktiv, Deploy per GitHub Actions bei jedem Push auf `main`, HTTPS erzwungen |
| Aktuelle Adresse | https://luhop.github.io/Personal-Portfolio/ (zeigt noch die **alte** Seite) |
| Rework | liegt auf Branch `rework`, noch nicht auf `main` |
| Build | `base: './'` und Hash-Routing: dieselbe Ausgabe läuft auf dem Unterpfad und auf einer eigenen Domain, ohne Umbau |
| `hoppenberg.de` | existiert, DNS liegt bei goneo |
| `lukashoppenberg.de` | noch nicht registriert |

## Warum GitHub Pages

- Kostet nichts, ist schon eingerichtet und deployt automatisch.
- HTTPS-Zertifikat für die eigene Domain gibt es gratis dazu (Let's Encrypt, automatisch).
- Für eine statische Seite wie diese gibt es keinen Grund zu wechseln. Alternativen mit gleichem Preis wären Cloudflare Pages oder Netlify; Vorteile hätten die nur bei Formularen, Serverfunktionen oder Vorschau-Links pro Branch.

Einschränkung: Das Repo muss öffentlich bleiben (bei privaten Repos verlangt GitHub dafür einen bezahlten Plan). Im Code stehen keine Geheimnisse, das ist also unkritisch.

## Domain: zwei Wege

### Weg A: Subdomain von `hoppenberg.de` (0 €)

Zum Beispiel `lukas.hoppenberg.de`. Kostet nichts, weil die Domain schon existiert.

Voraussetzung: Du hast Zugriff auf die DNS-Einstellungen bei goneo (oder wer `hoppenberg.de` verwaltet, legt einen Eintrag für dich an). Wenn die Domain der Familie gehört, kurz abklären.

### Weg B: Eigene Domain `lukashoppenberg.de` (ca. 5 bis 15 € im Jahr)

Wirkt auf LinkedIn eigenständiger und gehört nur dir. Registrieren bei einem Anbieter, der DNS-Einträge frei bearbeiten lässt, zum Beispiel INWX, netcup, Strato oder IONOS. Achte beim Preis auf das **zweite** Jahr, viele locken mit einem günstigen ersten Jahr.

Hinweis: Cloudflare Registrar ist sonst eine gute Wahl, kann aber keine `.de`-Domains registrieren.

**Empfehlung:** Weg B, wenn dir eine eigene Adresse ein paar Euro im Jahr wert ist. Sonst Weg A, das lässt sich später jederzeit umziehen.

## Schritte

### 1. Rework live schalten (vor der Domain)

1. Rework durchsehen und freigeben.
2. `rework` nach `main` mergen und pushen. Das startet den Deploy.
3. Prüfen: https://luhop.github.io/Personal-Portfolio/ zeigt die neue Seite.

Den Merge mache ich, sobald du Bescheid gibst.

### 2. Domain registrieren (nur Weg B)

Domain beim Anbieter bestellen. Bei der Bestellung nichts mit Hosting oder Website-Baukasten dazubuchen, du brauchst nur die Domain mit DNS.

### 3. DNS-Einträge setzen

**Weg A (Subdomain):** ein einziger Eintrag bei goneo:

| Typ | Name | Wert |
|---|---|---|
| CNAME | `lukas` | `luhop.github.io` |

**Weg B (eigene Domain):** beim Registrar:

| Typ | Name | Wert |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `luhop.github.io` |

Das sind die offiziellen IP-Adressen von GitHub Pages. Vor dem Eintragen einmal mit der GitHub-Doku „Managing a custom domain for your GitHub Pages site" abgleichen. Vorhandene A-Einträge des Anbieters (Parkseite) löschen.

### 4. Domain bei GitHub verifizieren (Schutz vor Übernahme)

GitHub → Settings (des Accounts) → Pages → „Add a domain". GitHub zeigt einen TXT-Eintrag an, den trägst du beim DNS-Anbieter ein. Damit kann niemand anderes die Domain auf seine eigene GitHub-Seite zeigen lassen.

### 5. Domain im Repo eintragen

Repo → Settings → Pages → Custom domain: `lukashoppenberg.de` (bzw. `lukas.hoppenberg.de`) eintragen und speichern. Sobald GitHub das Zertifikat ausgestellt hat (Minuten bis wenige Stunden), „Enforce HTTPS" anhaken.

Eine `CNAME`-Datei im Repo braucht es nicht, weil der Deploy über GitHub Actions läuft; die Einstellung im Repo reicht.

### 6. Code an die Domain anpassen (mache ich)

In `index.html`:
- `og:image` auf die absolute Adresse setzen, z. B. `https://lukashoppenberg.de/og.png`. Ohne absolute URL zeigt LinkedIn beim Teilen kein Vorschaubild.
- `canonical`-Link und `og:url` ergänzen.

### 7. Prüfen und auf LinkedIn eintragen

1. Domain im Browser öffnen, Schloss-Symbol prüfen, `www` testen (Weg B).
2. Den Link im LinkedIn Post Inspector testen, damit LinkedIn das Vorschaubild neu lädt.
3. Link im LinkedIn-Profil unter „Kontaktinfo → Website" und im Bereich „Im Fokus" eintragen.

## Kosten

| Posten | Weg A | Weg B |
|---|---|---|
| Hosting | 0 € | 0 € |
| HTTPS | 0 € | 0 € |
| Domain | 0 € | ca. 5 bis 15 € pro Jahr |

## Was ich von dir brauche

1. Freigabe für den Merge von `rework` nach `main`.
2. Entscheidung Weg A oder B und die genaue Adresse.
3. Bei Weg A: ob du an die DNS-Einstellungen von `hoppenberg.de` kommst.
