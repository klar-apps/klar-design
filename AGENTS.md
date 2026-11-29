# klar-design · Projektanweisungen für Coding-Assistenten

## Zweck

- Dieses Repository hält die Farben und Formen der klar. App-Familie. Nutzer sind `klar-apps/klar-finance` (App) und `klar-apps/klar-website`.
- `tokens/*.json` ist die einzige Quelle. `css/*.css` und `index.js` erzeugt `npm run build`; diese Dateien nie von Hand ändern. `index.d.ts` ist von Hand gepflegt.
- `app` ist der aktive Farbsatz. `alternativ` ist eine Reserve: der erste Website-Entwurf, auf alle Rollen ergänzt. Ihn erhalten, bis der Projektinhaber über seinen Verbleib entscheidet.

## Änderungen

- Vor einer Übergabe `npm run build` und `npm test` ausführen. Jeder PR muss die GitHub-Prüfung (`.github/workflows/ci.yml`) bestehen, bevor er gemergt wird.
- Beide Sätze haben dieselben Rollen, hell und dunkel. Eine neue Rolle in beiden `tokens/*.json`, in `cssNames` (`scripts/build.mjs`) und in `index.d.ts` ergänzen und in der README-Tabelle beschreiben. Bestehende CSS-Variablen und Rollen nicht umbenennen oder entfernen, ohne die Hauptversion zu erhöhen.
- Text braucht mindestens 4.5:1 Kontrast, Rahmen von Eingabefeldern 3:1. Die Paare stehen in `tests/tokens.test.mjs` und entsprechen `tests/theme-contrast.test.ts` in klar-finance; beide gleich halten.
- Eine Änderung an `app` verändert die App. Version erhöhen (`package.json`), CHANGELOG ergänzen, nach dem Merge den Tag `vX.Y.Z` setzen. Danach in klar-finance die Abhängigkeit auf den neuen Tag heben, dort den Workflow **Android-Test-APK** auslösen und auf der Website die CSS-Datei neu kopieren.
- Keine Laufzeit-Abhängigkeiten. Das Paket muss ohne Build-Schritt bei den Nutzern funktionieren.

## Git und Veröffentlichung

- Einen Push, einen Merge, einen Tag oder eine Veröffentlichung nur nach ausdrücklichem Auftrag ausführen.
- Keine Analytics, Tracker oder externen Ressourcen. Nutzer laden die Dateien aus einem festen Tag und nie von einem CDN.
