# klar-design

Farben, Formen und Schriftzug der klar. App-Familie. Eine Quelle für [klar finance](https://github.com/klar-apps/klar-finance), [klar files](https://github.com/klar-apps/klar-files), [klar planner](https://github.com/klar-apps/klar-planner), [klar health](https://github.com/klar-apps/klar-health) und die [klar. Website](https://github.com/klar-apps/klar-website).

## Inhalt

| Ort | Inhalt |
|---|---|
| `tokens/app.json` | Die Farben der App: ruhiges Banking, Dunkelgrün als einzige starke Farbe. Hell und dunkel, Akzentstreifen, Rundungen, Schriftgrössen. |
| `tokens/wordmark.json` | Der Schriftzug «klar. <app>» in der Kopfzeile aller Apps: Texte, Grössen, Gewichte, Farbrollen, dazu eine grössere Variante für Start- und Entsperrseiten. Gilt für jeden Farbsatz. |
| `MUSTER.md` | Das gemeinsame Bedienmuster: Kopfzeile, Tabs, Ort und Aufbau der Optionen, Begriffe, Rückfragen, Sheets mit Tastatur, Meldungen. |
| `tokens/alternativ.json` | Erster Website-Entwurf (Grün `#164D3F`, Violett als Akzent), auf alle Rollen der App ergänzt. Reserve. |
| `css/*.css` | Daraus erzeugte CSS-Variablen für Websites. Nicht von Hand ändern. |
| `index.js`, `index.d.ts` | Daraus erzeugtes JavaScript-Modul mit Typen für die App. `index.js` nicht von Hand ändern. |
| `scripts/build.mjs` | Erzeugt `css/` und `index.js` aus `tokens/`. |
| `tests/` | Prüft Kontraste (Text 4.5:1, Eingabefelder 3:1) und ob die erzeugten Dateien aktuell sind. |

`tokens/*.json` ist die Quelle. Nach jeder Änderung `npm run build` und `npm test` ausführen und alle erzeugten Dateien mit committen.

## Verwenden

**App (React Native / TypeScript):** Abhängigkeit auf eine Version festlegen, nie auf `main`:

```json
"klar-design": "github:klar-apps/klar-design#v0.4.0"
```

```ts
import { app } from 'klar-design';
const colors = dark ? app.colors.dark : app.colors.light;
```

## Schriftzug

Jede App zeigt oben links denselben Schriftzug: «klar.» kräftig, daneben der App-Name kleiner und gedämpft, etwa **klar.** files. Screenreader und Fenstertitel lesen «klar files».

```tsx
import { app, wordmark, wordmarkFor } from 'klar-design';

const colors = dark ? app.colors.dark : app.colors.light;
const { brand, product, label } = wordmarkFor('files');   // 'klar.', 'files', 'klar files'
const style = wordmark;                                     // Kopfzeile auf colors.nav; wordmark.large auf colors.page

<Text accessibilityRole="header" accessibilityLabel={label} style={{
  fontSize: style.brandStyle.size, fontWeight: String(style.brandStyle.weight),
  letterSpacing: style.brandStyle.letterSpacing, color: colors[style.brandStyle.color] }}>
  {brand}
  <Text style={{ fontSize: style.productStyle.size, fontWeight: String(style.productStyle.weight),
    letterSpacing: style.productStyle.letterSpacing, color: colors[style.productStyle.color] }}>
    {wordmark.separator}{product}
  </Text>
</Text>
```

| Wert | Kopfzeile (`wordmark`) | Gross (`wordmark.large`) |
|---|---|---|
| Marke «klar.» | 28 px, 700, -1.5, `navText` | 32 px, 700, -1.5, `heading` |
| App-Name | 20 px, 600, -0.3, `navMuted` | 22 px, 600, -0.3, `muted` |
| Grund | `nav` | `page` |

Die Farben sind Rollen der Palette, damit hell, dunkel und beide Farbsätze stimmen. Die Kontraste prüft `tests/tokens.test.mjs`. Für die Website stehen die Grössen als `--wordmark-size`, `--wordmark-weight`, `--wordmark-tracking`, `--wordmark-product-*`, `--wordmark-large-*` und `--wordmark-large-product-*` in `css/*.css`.

Eine neue App bekommt ihren Namen in `tokens/wordmark.json` (`apps`) und in `KlarApp` (`index.d.ts`).

## Hintergrund hinter Sheets und Dialogen

`backdrop` in jedem Farbsatz: `#10201B` mit Deckkraft 0.5, hell und dunkel gleich. In der App als rgba()-Text:

```ts
import { app, backdropColor } from 'klar-design';
<View style={{ flex: 1, backgroundColor: backdropColor(app) }} />   // 'rgba(16, 32, 27, 0.5)'
```

Auf der Website als `--backdrop`. Wie Sheets und Dialoge sich sonst verhalten, steht im [Bedienmuster](MUSTER.md#sheets-und-tastatur).

## Website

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
| `move` / `sleep` / `food` / `heart` und je `…Soft` | `--move`, `--move-soft`, `--sleep`, `--sleep-soft`, `--food`, `--food-soft`, `--heart`, `--heart-soft` | Bereichsfarben von klar health (Bewegung, Schlaf, Essen, Herz): Ringe, Balken, Kennzeichen; `…Soft` als Spur dahinter. Auch als Text lesbar. |

Dazu `--wordmark-*` (Schriftzug, siehe oben), `--backdrop` (Hintergrund hinter Sheets und Dialogen), `--stripe` (Akzentstreifen als Verlauf), `--radius-card`, `--radius-field`, `--radius-button`, `--radius-segmented`, `--radius-segment` und `--touch-min` (Mindesthöhe von Bedienelementen).

## Neue Version

Eine Farbe oder Form ändern heisst, alle Nutzer nachzuziehen. Immer in dieser Reihenfolge:

| Schritt | Repository | Wer | Was |
|---|---|---|---|
| 1 | `klar-design` | Claude oder Codex | PR: `tokens/*.json` ändern, `npm run build`, `npm test`, Version in `package.json` erhöhen, CHANGELOG. Merge nach OK. |
| 2 | `klar-design` | Projektinhaber | Tag `vX.Y.Z` auf den Merge-Commit setzen (`git tag -a vX.Y.Z -m "klar-design X.Y.Z" <commit>`, `git push origin vX.Y.Z`) oder auf GitHub über **Releases → Draft a new release**. |
| 3 | `klar-finance`, `klar-files`, `klar-planner`, `klar-health` (nur Apps, die die Änderung brauchen) | Claude oder Codex | Je ein PR: in `mobile/package.json` die Abhängigkeit auf `github:klar-apps/klar-design#vX.Y.Z` heben (Lock-Datei mit npm 11), Typprüfung und Tests, Workflow **Android-Test-APK** auf dem Branch auslösen und das Ergebnis im PR festhalten. Merge nach OK. |
| 4 | `klar-website` | Claude oder Codex | PR: `css/app.css` und `css/alternativ.css` aus dem neuen Tag unverändert nach `dist/klar-design/` kopieren, hell und dunkel, breit und schmal prüfen. Merge nach OK. |

Schritt 3 und 4 sind unabhängig voneinander und können parallel laufen, beide erst nach Schritt 2. Ändert sich nur `alternativ`, entfällt Schritt 3, solange die App die Alternative nicht nutzt.

## Versionen

Jede Veröffentlichung bekommt einen Tag `vX.Y.Z`, der zur Version in `package.json` passt. Änderungen stehen im [CHANGELOG](CHANGELOG.md).
