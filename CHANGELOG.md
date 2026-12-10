# Changelog

Neueste Version oben.

## 0.4.0 (Unveröffentlicht, Tag folgt nach dem Merge)

- **Bedienmuster** in `MUSTER.md`: Zahnrad «Optionen» in der Kopfzeile statt Tab oder Eintrag unter Mehr, feste Reihenfolge der Optionen, Begriffsliste Deutsch/Englisch, Rückfragen als Dialog nur für Unumkehrbares, Sheets heben sich über die Tastatur, Meldungen als Balken unter der Kopfzeile. Grundlage für die Harmonisierungsrunde aller vier Apps.
- **Hintergrund hinter Sheets und Dialogen:** neuer Wert `backdrop` (`#10201B`, Deckkraft 0.5) in beiden Farbsätzen, in JavaScript als `backdropColor(theme)`, in CSS als `--backdrop`. Übernommen aus klar planner, das ihn bisher fest eingetragen hatte.
- Bestehende Rollen und CSS-Variablen bleiben unverändert.

## 0.3.0 (07.12.2026)

- **Bereichsfarben für klar health:** neue Rollen `move` (Bewegung, Grün), `sleep` (Schlaf, Blau), `food` (Essen, Ocker), `heart` (Herz, Rosa), je mit weicher Spur `…Soft` für Ringe und Balken. Gedämpft, hell und dunkel; als Text mindestens 4.5:1 auf Seite, Karte und eigener Spur. In beiden Farbsätzen gleich. CSS: `--move`, `--move-soft` usw.
- **Schriftzug:** App `health` («klar health»). `aktiv` bleibt für ältere Stände erhalten.
- Andere Apps ändern sich nicht: Sie verwenden die neuen Rollen nicht.

## 0.2.0 (07.12.2026)

- **Schriftzug «klar. <app>»** in `tokens/wordmark.json`: Marke «klar.» 28 px/700 in `navText`, App-Name 20 px/600 in `navMuted`, getrennt durch ein Leerzeichen; grosse Variante 32/22 px in `heading`/`muted` für Start- und Entsperrseiten. Werte übernommen aus der Kopfzeile von klar planner. Screenreader-Text und Fenstertitel «klar <app>».
- **JavaScript:** `wordmark` und `wordmarkFor(app)` mit Typen (`KlarApp`, `KlarWordmark`) für finance, files, planner und aktiv.
- **CSS:** `--wordmark-*`-Variablen für die Website.
- **Test:** Schriftzug-Texte, Formen und dass beide Farbrollen auf ihrem Grund im Kontrasttest stehen.
- **Ablauf für neue Versionen** in README und AGENTS.md: PR hier, Tag durch den Projektinhaber, PR in klar-finance mit Android-Test-APK, CSS-Kopie in klar-website.

## 0.1.0 (29.11.2026)

- **Erste Version.** `tokens/app.json` übernimmt die Farben aus `klar-finance/mobile/src/theme.ts` (Stand `6b311e0`), hell und dunkel, dazu Akzentstreifen, Rundungen und Schriftgrössen aus `mobile/src/shell/ui.tsx`. Maschinell gegen `theme.ts` verglichen: identisch.
- **Alternative als Reserve.** `tokens/alternativ.json` bewahrt den ersten Website-Entwurf (Grün `#164D3F`, Minze `#E7F1ED`, Violett) und ergänzt die fehlenden Rollen. Violett als Text wird `#A14EA1` (5.1:1 auf Weiss); das ursprüngliche `#AE5AAE` (4.3:1) bleibt für Balken. Den Dunkelmodus übernimmt die Alternative von der App, mit hellem Violett `#E0A8E0` als Akzent.
- **CSS-Variablen** mit den Namen der klar. Website, **JavaScript-Modul** mit Typen für die App, **Kontrasttest** für beide Sätze, **CI**.
