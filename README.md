# klar-design

Farben und Formen der klar. App-Familie. Eine Quelle für [Klar Finance](https://github.com/klar-apps/klar-finance) und die [klar. Website](https://github.com/klar-apps/klar-website).

## Inhalt

| Ort | Inhalt |
|---|---|
| `tokens/app.json` | Die Farben der App: ruhiges Banking, Dunkelgrün als einzige starke Farbe. Hell und dunkel, Akzentstreifen, Rundungen, Schriftgrössen. |
| `tokens/alternativ.json` | Erster Website-Entwurf (Grün `#164D3F`, Violett als Akzent), auf alle Rollen der App ergänzt. Reserve. |
| `css/*.css` | Daraus erzeugte CSS-Variablen für Websites. Nicht von Hand ändern. |
| `index.js`, `index.d.ts` | Daraus erzeugtes JavaScript-Modul mit Typen für die App. `index.js` nicht von Hand ändern. |
| `scripts/build.mjs` | Erzeugt `css/` und `index.js` aus `tokens/`. |
| `tests/` | Prüft Kontraste (Text 4.5:1, Eingabefelder 3:1) und ob die erzeugten Dateien aktuell sind. |

`tokens/*.json` ist die Quelle. Nach jeder Änderung `npm run build` und `npm test` ausführen und alle erzeugten Dateien mit committen.

## Verwenden

**App (React Native / TypeScript):** Abhängigkeit auf eine Version festlegen, nie auf `main`:

```json
"klar-design": "github:klar-apps/klar-design#v0.1.0"
```

```ts
import { app } from 'klar-design';
const colors = dark ? app.colors.dark : app.colors.light;
```

**Website (HTML/CSS ohne Build-Schritt):** `css/app.css` aus dem gewünschten Versions-Tag ins eigene Repository kopieren und lokal einbinden. Nicht von einem CDN laden: Die Website lädt keine fremden Ressourcen.

```html
<link rel="stylesheet" href="klar-design/app.css">
```

Dunkel folgt der Systemeinstellung. `<html data-theme="light">` oder `data-theme="dark"` erzwingt eine Variante.

## CSS-Variablen

| Rolle in `tokens/` | CSS-Variable | Verwendung |
|---|---|---|
| `primary` / `primaryText` | `--green` / `--on-green` | Hauptknöpfe und Text darauf |
| `page` / `surface` | `--paper` / `--surface` | Seitengrund / Karten |
| `heading` / `text` / `muted` | `--heading` / `--ink` / `--muted` | Überschriften / Fliesstext / Nebentext |
| `soft` | `--mint` | Weiche Flächen, Hervorhebungen |
| `line` / `divider` / `field` | `--line` / `--divider` / `--field` | Umrandung von Knöpfen / Trennlinien / Rahmen von Eingabefeldern |
| `accent` / `secondary` | `--accent` / `--secondary` | Akzenttext / Balken und Diagramme |
| `income` | `--income` | Gutschriften |
| `balance` / `balanceText` / `balanceLabel` | `--balance` / `--on-balance` / `--green-label` | Kontostand-Karte (bleibt auch dunkel grün) |
| `nav*` | `--nav`, `--nav-text`, `--nav-muted`, `--nav-line`, `--nav-active` | Kopfzeile und Navigation |

Dazu `--stripe` (Akzentstreifen als Verlauf), `--radius-card`, `--radius-field`, `--radius-button`, `--radius-segmented`, `--radius-segment` und `--touch-min` (Mindesthöhe von Bedienelementen).

## Versionen

Jede Veröffentlichung bekommt einen Tag `vX.Y.Z`, der zur Version in `package.json` passt. Änderungen stehen im [CHANGELOG](CHANGELOG.md).
