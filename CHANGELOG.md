# Changelog

Neueste Version oben.

## Unveröffentlicht

- **Ablauf für neue Versionen** in README und AGENTS.md: PR hier, Tag durch den Projektinhaber, PR in klar-finance mit Android-Test-APK, CSS-Kopie in klar-website.

## 0.1.0 (29.11.2026)

- **Erste Version.** `tokens/app.json` übernimmt die Farben aus `klar-finance/mobile/src/theme.ts` (Stand `6b311e0`), hell und dunkel, dazu Akzentstreifen, Rundungen und Schriftgrössen aus `mobile/src/shell/ui.tsx`. Maschinell gegen `theme.ts` verglichen: identisch.
- **Alternative als Reserve.** `tokens/alternativ.json` bewahrt den ersten Website-Entwurf (Grün `#164D3F`, Minze `#E7F1ED`, Violett) und ergänzt die fehlenden Rollen. Violett als Text wird `#A14EA1` (5.1:1 auf Weiss); das ursprüngliche `#AE5AAE` (4.3:1) bleibt für Balken. Den Dunkelmodus übernimmt die Alternative von der App, mit hellem Violett `#E0A8E0` als Akzent.
- **CSS-Variablen** mit den Namen der klar. Website, **JavaScript-Modul** mit Typen für die App, **Kontrasttest** für beide Sätze, **CI**.
