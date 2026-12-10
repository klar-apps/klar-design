// Erzeugt css/<name>.css und index.js aus tokens/*.json. Nie die erzeugten Dateien von Hand ändern.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { version } = JSON.parse(readFileSync(root + 'package.json', 'utf8'));

// Rolle in den Tokens → CSS-Variable. Die Namen folgen der klar. Website.
export const cssNames = {
  primary: '--green', primaryText: '--on-green', soft: '--mint', page: '--paper',
  surface: '--surface', heading: '--heading', text: '--ink', muted: '--muted',
  line: '--line', divider: '--divider', field: '--field', income: '--income',
  accent: '--accent', secondary: '--secondary',
  balance: '--balance', balanceText: '--on-balance', balanceLabel: '--green-label',
  nav: '--nav', navText: '--nav-text', navMuted: '--nav-muted', navLine: '--nav-line', navActive: '--nav-active',
  move: '--move', moveSoft: '--move-soft', sleep: '--sleep', sleepSoft: '--sleep-soft',
  food: '--food', foodSoft: '--food-soft', heart: '--heart', heartSoft: '--heart-soft',
};

const lower = (hex) => hex.toLowerCase();
/** Abgedunkelter Hintergrund hinter Sheets und Dialogen als rgba(), wie ihn React Native und CSS verstehen. */
export const rgba = ({ color, opacity }) =>
  `rgba(${[1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16)).join(', ')}, ${opacity})`;
const vars = (colors, indent) => Object.entries(cssNames)
  .map(([role, name]) => `${indent}${name}: ${lower(colors[role])};`).join('\n');

// Schriftzug «klar. <app>» als CSS-Variablen, gleich in jedem Farbsatz.
function wordmarkCss(wordmark) {
  const style = (prefix, { size, weight, letterSpacing }) =>
    `  --${prefix}-size: ${size}px;\n  --${prefix}-weight: ${weight};\n  --${prefix}-tracking: ${letterSpacing}px;`;
  return [style('wordmark', wordmark.brandStyle), style('wordmark-product', wordmark.productStyle),
    style('wordmark-large', wordmark.large.brandStyle), style('wordmark-large-product', wordmark.large.productStyle)].join('\n');
}

export function toCss(theme, wordmark = loadWordmark()) {
  const shapes = Object.entries(theme.radius).map(([key, px]) => `  --radius-${key}: ${px}px;`).join('\n');
  return `/* klar-design ${version} · ${theme.label}. Erzeugt aus tokens/${theme.name}.json, nicht von Hand ändern. */
:root {
${vars(theme.colors.light, '  ')}
  --stripe: linear-gradient(90deg, ${theme.stripe.map(lower).join(', ')});
  --backdrop: ${rgba(theme.backdrop)};
${shapes}
  --touch-min: ${theme.touch.minHeight}px;
${wordmarkCss(wordmark)}
  color-scheme: light dark;
}

/* Dunkel nach Systemeinstellung, ausser die Seite verlangt hell (data-theme="light"). */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${vars(theme.colors.dark, '    ')}
  }
}

/* Dunkel erzwingen mit <html data-theme="dark">. */
:root[data-theme="dark"] {
${vars(theme.colors.dark, '  ')}
}
`;
}

// tokens/wordmark.json ist kein Farbsatz, sondern der Schriftzug für alle Sätze.
const notThemes = ['wordmark.json'];

export function loadThemes() {
  return readdirSync(root + 'tokens').filter((file) => file.endsWith('.json') && !notThemes.includes(file)).sort()
    .map((file) => JSON.parse(readFileSync(root + 'tokens/' + file, 'utf8')));
}

export function loadWordmark() {
  return JSON.parse(readFileSync(root + 'tokens/wordmark.json', 'utf8'));
}

export function toModule(themes, wordmark = loadWordmark()) {
  const body = themes.map((theme) => `export const ${theme.name} = ${JSON.stringify(theme, null, 2)};`).join('\n\n');
  return `// klar-design ${version}. Erzeugt aus tokens/*.json, nicht von Hand ändern.\n${body}\n\nexport const themes = { ${themes.map((t) => t.name).join(', ')} };

/** Der Hintergrund hinter Sheets und Dialogen als rgba()-Text, etwa 'rgba(16, 32, 27, 0.5)'. */
export function backdropColor(theme) {
  const { color, opacity } = theme.backdrop;
  return \`rgba(\${[1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16)).join(', ')}, \${opacity})\`;
}

export const wordmark = ${JSON.stringify(wordmark, null, 2)};

/** Texte des Schriftzugs einer App: brand und product sichtbar, label für Screenreader und Fenstertitel. */
export function wordmarkFor(app) {
  const product = wordmark.apps[app];
  if (!product) throw new Error('klar-design: unbekannte App ' + app);
  return { brand: wordmark.brand, product, label: wordmark.label.replace('{app}', product) };
}
`;
}

export function outputs() {
  const themes = loadThemes();
  const wordmark = loadWordmark();
  return {
    ...Object.fromEntries(themes.map((theme) => [`css/${theme.name}.css`, toCss(theme, wordmark)])),
    'index.js': toModule(themes, wordmark),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [file, content] of Object.entries(outputs())) writeFileSync(root + file, content);
  console.log('Erzeugt:', Object.keys(outputs()).join(', '));
}
