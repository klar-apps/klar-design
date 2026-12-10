# klar-design · Projektanweisungen für Coding-Assistenten

## Zweck

- Dieses Repository hält die Farben, Formen und den Schriftzug der klar. App-Familie. Nutzer sind `klar-apps/klar-finance`, `klar-apps/klar-files`, `klar-apps/klar-planner`, `klar-apps/klar-health` (Apps) und `klar-apps/klar-website`.
- `tokens/*.json` ist die einzige Quelle; `tokens/wordmark.json` ist der Schriftzug, kein Farbsatz. `css/*.css` und `index.js` erzeugt `npm run build`; diese Dateien nie von Hand ändern. `index.d.ts` ist von Hand gepflegt.
- `MUSTER.md` beschreibt das gemeinsame Bedienmuster der Apps (Kopfzeile, Optionen, Begriffe, Rückfragen, Sheets, Meldungen). Eine Änderung daran betrifft alle Apps und braucht das OK des Projektinhabers.
- `app` ist der aktive Farbsatz. `alternativ` ist eine Reserve: der erste Website-Entwurf, auf alle Rollen ergänzt. Ihn erhalten, bis der Projektinhaber über seinen Verbleib entscheidet.

## Änderungen

- Vor einer Übergabe `npm run build` und `npm test` ausführen. Jeder PR muss die GitHub-Prüfung (`.github/workflows/ci.yml`) bestehen, bevor er gemergt wird.
- Beide Sätze haben dieselben Rollen, hell und dunkel. Eine neue Rolle in beiden `tokens/*.json`, in `cssNames` (`scripts/build.mjs`) und in `index.d.ts` ergänzen und in der README-Tabelle beschreiben. Bestehende CSS-Variablen und Rollen nicht umbenennen oder entfernen, ohne die Hauptversion zu erhöhen.
- Text braucht mindestens 4.5:1 Kontrast, Rahmen von Eingabefeldern 3:1. Die Paare stehen in `tests/tokens.test.mjs` und entsprechen `tests/theme-contrast.test.ts` in klar-finance; beide gleich halten.
- Eine Änderung an `app` verändert die App und die Website. Sie folgt immer dem Ablauf **Neue Version** in der [README](README.md#neue-version): PR hier, Tag durch den Projektinhaber, PR in klar-finance mit Android-Test-APK, dann die CSS-Kopie in klar-website. Jeder Schritt ist ein eigener PR im jeweiligen Repository und wird erst nach ausdrücklichem OK gemergt.
- Den Tag `vX.Y.Z` setzt der Projektinhaber, nicht der Coding-Assistent. Claude-Sitzungen können keine Tags pushen. Nach dem Merge den Projektinhaber um den Tag bitten und vor dem nächsten Schritt prüfen, dass er auf den Merge-Commit zeigt.
- Keine Laufzeit-Abhängigkeiten. Das Paket muss ohne Build-Schritt bei den Nutzern funktionieren.

## Git und Veröffentlichung

- Einen Push, einen Merge, einen Tag oder eine Veröffentlichung nur nach ausdrücklichem Auftrag ausführen.
- Keine Analytics, Tracker oder externen Ressourcen. Nutzer laden die Dateien aus einem festen Tag und nie von einem CDN.
