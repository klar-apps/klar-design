import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cssNames, loadThemes, outputs } from '../scripts/build.mjs';

// WCAG 2.2: relative Leuchtdichte und Kontrastverhältnis (wie tests/theme-contrast.test.ts in klar-finance).
function luminance(hex) {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrast(foreground, background) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

// Text und der Grund, auf dem er steht: mindestens 4.5:1 (WCAG 1.4.3).
const textPairs = [
  ['text', 'page'], ['text', 'surface'], ['text', 'soft'],
  ['heading', 'page'], ['heading', 'surface'], ['heading', 'soft'],
  ['muted', 'page'], ['muted', 'surface'], ['muted', 'soft'],
  ['accent', 'page'], ['accent', 'surface'],
  ['income', 'surface'],
  ['primaryText', 'primary'],
  ['balanceText', 'balance'], ['balanceLabel', 'balance'],
  ['navText', 'nav'], ['navMuted', 'nav'], ['navText', 'navActive'],
  // Bereichsfarben dürfen auch Text sein: auf Seite, Karte und ihrer eigenen weichen Spur.
  ...['move', 'sleep', 'food', 'heart'].flatMap((area) => [[area, 'page'], [area, 'surface'], [area, area + 'Soft'], ['text', area + 'Soft']]),
];
// Rahmen von Eingabefeldern: mindestens 3:1 (WCAG 1.4.11).
const fieldPairs = [['field', 'surface'], ['field', 'page']];

const themes = loadThemes();
const hex = /^#[0-9A-F]{6}$/;

test('es gibt die Sätze app und alternativ', () => {
  assert.deepEqual(themes.map((theme) => theme.name), ['alternativ', 'app']);
});

const [reference] = themes.filter((theme) => theme.name === 'app');
const roles = Object.keys(reference.colors.light).sort();

for (const theme of themes) {
  test(`${theme.name}: gleiche Rollen und Formate wie app`, () => {
    for (const mode of ['light', 'dark']) {
      assert.deepEqual(Object.keys(theme.colors[mode]).sort(), roles, `${mode}: Farbrollen`);
      for (const [role, value] of Object.entries(theme.colors[mode])) assert.match(value, hex, `${mode}.${role}`);
    }
    assert.deepEqual(Object.keys(theme.radius), Object.keys(reference.radius));
    assert.deepEqual(Object.keys(theme.type), Object.keys(reference.type));
    assert.equal(theme.stripe.length, 3);
    for (const value of theme.stripe) assert.match(value, hex);
    assert.match(theme.backdrop.color, hex, 'backdrop.color');
    assert.ok(theme.backdrop.opacity > 0 && theme.backdrop.opacity < 1, 'backdrop.opacity zwischen 0 und 1');
  });

  for (const mode of ['light', 'dark']) {
    const palette = theme.colors[mode];
    test(`${theme.name} ${mode}: Text bleibt lesbar`, () => {
      for (const [foreground, background] of textPairs) {
        const ratio = contrast(palette[foreground], palette[background]);
        assert.ok(ratio >= 4.5, `${foreground} auf ${background}: ${ratio.toFixed(2)}:1`);
      }
    });
    test(`${theme.name} ${mode}: Eingabefelder bleiben erkennbar`, () => {
      for (const [foreground, background] of fieldPairs) {
        const ratio = contrast(palette[foreground], palette[background]);
        assert.ok(ratio >= 3, `${foreground} auf ${background}: ${ratio.toFixed(2)}:1`);
      }
    });
  }
}

test('jede Farbrolle hat eine CSS-Variable', () => {
  assert.deepEqual(Object.keys(cssNames).sort(), roles);
  assert.equal(new Set(Object.values(cssNames)).size, roles.length, 'CSS-Namen doppelt');
});

test('css/ und index.js sind aktuell (npm run build)', () => {
  for (const [file, content] of Object.entries(outputs())) {
    assert.equal(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), content, `${file} neu erzeugen`);
  }
});

test('index.js liefert dieselben Werte wie tokens/', async () => {
  const module = await import('../index.js');
  for (const theme of themes) assert.deepEqual(module[theme.name], theme);
  assert.deepEqual(Object.keys(module.themes).sort(), themes.map((theme) => theme.name));
});

test('Hintergrund hinter Sheets: rgba() in JavaScript und CSS gleich', async () => {
  const { backdropColor, app } = await import('../index.js');
  assert.equal(backdropColor(app), 'rgba(16, 32, 27, 0.5)');
  assert.ok(readFileSync(new URL('../css/app.css', import.meta.url), 'utf8').includes('--backdrop: rgba(16, 32, 27, 0.5);'));
});

test('Schriftzug: Texte, Formen und Farben passen zu allen Sätzen', async () => {
  const { wordmark, wordmarkFor } = await import('../index.js');
  assert.deepEqual(Object.keys(wordmark.apps), ['finance', 'files', 'planner', 'aktiv', 'health']);
  assert.equal(wordmarkFor('health').label, 'klar health');
  assert.deepEqual(wordmarkFor('files'), { brand: 'klar.', product: 'files', label: 'klar files' });
  assert.equal(wordmarkFor('finance').label, 'klar finance');
  assert.equal(wordmark.separator, ' ');
  assert.equal(wordmarkFor('planner').label, 'klar planner');
  assert.throws(() => wordmarkFor('unbekannt'));
  for (const [variant, background] of [[wordmark, 'nav'], [wordmark.large, 'page']]) {
    assert.ok(variant.productStyle.size < variant.brandStyle.size, 'App-Name kleiner als die Marke');
    for (const style of [variant.brandStyle, variant.productStyle]) {
      for (const key of ['size', 'weight', 'letterSpacing']) assert.equal(typeof style[key], 'number', key);
      assert.ok(textPairs.some(([foreground, ground]) => foreground === style.color && ground === background),
        `${style.color} auf ${background} muss in textPairs geprüft sein`);
    }
  }
  for (const theme of themes) assert.ok(!('wordmark' in theme.colors.light), `${theme.name}: wordmark ist kein Farbsatz`);
});
