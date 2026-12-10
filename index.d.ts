// Typen für index.js. Neue Farbrollen hier, in beiden tokens/*.json und in cssNames (scripts/build.mjs) ergänzen.
export interface KlarPalette {
  balance: string; balanceText: string; balanceLabel: string;
  nav: string; navText: string; navMuted: string; navLine: string; navActive: string;
  primary: string; primaryText: string;
  page: string; surface: string;
  heading: string; text: string; muted: string;
  line: string; field: string; divider: string;
  accent: string; soft: string; secondary: string; income: string;
  /** Bereichsfarben für Ringe, Balken und Kennzeichen (klar health): Bewegung, Schlaf, Essen, Herz, je mit weicher Spur. */
  move: string; moveSoft: string; sleep: string; sleepSoft: string;
  food: string; foodSoft: string; heart: string; heartSoft: string;
}

export interface KlarTextStyle { size: number; weight?: number; letterSpacing?: number; lineHeight?: number }

export interface KlarTheme {
  name: 'app' | 'alternativ';
  label: string;
  description: string;
  colors: { light: KlarPalette; dark: KlarPalette };
  /** Feiner Streifen oben: drei Farbstopps von links nach rechts. */
  stripe: [string, string, string];
  /** Abgedunkelter Hintergrund hinter Sheets und Dialogen, hell und dunkel gleich. In React Native als backdropColor(theme). */
  backdrop: { color: string; opacity: number };
  radius: { card: number; field: number; button: number; segmented: number; segment: number };
  type: { heading: KlarTextStyle; subheading: KlarTextStyle; label: KlarTextStyle; detail: KlarTextStyle; action: KlarTextStyle; input: KlarTextStyle };
  touch: { minHeight: number };
}

export declare const app: KlarTheme;
/** Der Hintergrund hinter Sheets und Dialogen als rgba()-Text, etwa 'rgba(16, 32, 27, 0.5)'. */
export declare function backdropColor(theme: KlarTheme): string;
export declare const alternativ: KlarTheme;
export declare const themes: { app: KlarTheme; alternativ: KlarTheme };

/** Die klar.-Apps mit eigenem Schriftzug. */
/** `aktiv` ist der frühere Name von health und bleibt für ältere Stände erhalten. */
export type KlarApp = 'finance' | 'files' | 'planner' | 'aktiv' | 'health';

export interface KlarWordmarkStyle { size: number; weight: number; letterSpacing: number; color: keyof KlarPalette }

/** Schriftzug «klar. <app>» in der Kopfzeile, gleich für jeden Farbsatz. */
export interface KlarWordmark {
  name: 'wordmark';
  description: string;
  /** Sichtbarer Markenteil, mit Punkt. */
  brand: string;
  /** Vorlage für Screenreader und Fenstertitel, {app} wird ersetzt. */
  label: string;
  apps: Record<KlarApp, string>;
  /** Zwischen Marke und App-Name, als Teil des inneren Texts: <Text>klar.<Text> files</Text></Text>. */
  separator: string;
  /** Farbe als Rolle der Palette (colors.light/dark). */
  brandStyle: KlarWordmarkStyle;
  productStyle: KlarWordmarkStyle;
  /** Grössere Variante für Start- und Entsperrseiten, auf colors.page. */
  large: { brandStyle: KlarWordmarkStyle; productStyle: KlarWordmarkStyle };
}

export declare const wordmark: KlarWordmark;
/** Texte für eine App, etwa { brand: 'klar.', product: 'files', label: 'klar files' }. */
export declare function wordmarkFor(app: KlarApp): { brand: string; product: string; label: string };
