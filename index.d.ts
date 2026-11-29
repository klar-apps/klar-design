// Typen für index.js. Neue Farbrollen hier, in beiden tokens/*.json und in cssNames (scripts/build.mjs) ergänzen.
export interface KlarPalette {
  balance: string; balanceText: string; balanceLabel: string;
  nav: string; navText: string; navMuted: string; navLine: string; navActive: string;
  primary: string; primaryText: string;
  page: string; surface: string;
  heading: string; text: string; muted: string;
  line: string; field: string; divider: string;
  accent: string; soft: string; secondary: string; income: string;
}

export interface KlarTextStyle { size: number; weight?: number; letterSpacing?: number; lineHeight?: number }

export interface KlarTheme {
  name: 'app' | 'alternativ';
  label: string;
  description: string;
  colors: { light: KlarPalette; dark: KlarPalette };
  /** Feiner Streifen oben: drei Farbstopps von links nach rechts. */
  stripe: [string, string, string];
  radius: { card: number; field: number; button: number; segmented: number; segment: number };
  type: { heading: KlarTextStyle; subheading: KlarTextStyle; label: KlarTextStyle; detail: KlarTextStyle; action: KlarTextStyle; input: KlarTextStyle };
  touch: { minHeight: number };
}

export declare const app: KlarTheme;
export declare const alternativ: KlarTheme;
export declare const themes: { app: KlarTheme; alternativ: KlarTheme };
