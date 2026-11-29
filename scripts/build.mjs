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
};

const lower = (hex) => hex.toLowerCase();
const vars = (colors, indent) => Object.entries(cssNames)
  .map(([role, name]) => `${indent}${name}: ${lower(colors[role])};`).join('\n');

export function toCss(theme) {
  const shapes = Object.entries(theme.radius).map(([key, px]) => `  --radius-${key}: ${px}px;`).join('\n');
  return `/* klar-design ${version} · ${theme.label}. Erzeugt aus tokens/${theme.name}.json, nicht von Hand ändern. */
:root {
${vars(theme.colors.light, '  ')}
  --stripe: linear-gradient(90deg, ${theme.stripe.map(lower).join(', ')});
${shapes}
  --touch-min: ${theme.touch.minHeight}px;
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

export function loadThemes() {
  return readdirSync(root + 'tokens').filter((file) => file.endsWith('.json')).sort()
    .map((file) => JSON.parse(readFileSync(root + 'tokens/' + file, 'utf8')));
}

export function toModule(themes) {
  const body = themes.map((theme) => `export const ${theme.name} = ${JSON.stringify(theme, null, 2)};`).join('\n\n');
  return `// klar-design ${version}. Erzeugt aus tokens/*.json, nicht von Hand ändern.\n${body}\n\nexport const themes = { ${themes.map((t) => t.name).join(', ')} };\n`;
}

export function outputs() {
  const themes = loadThemes();
  return {
    ...Object.fromEntries(themes.map((theme) => [`css/${theme.name}.css`, toCss(theme)])),
    'index.js': toModule(themes),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [file, content] of Object.entries(outputs())) writeFileSync(root + file, content);
  console.log('Erzeugt:', Object.keys(outputs()).join(', '));
}
