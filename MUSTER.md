# Bedienmuster der klar. Apps

Gilt ab klar-design 0.4.0 für klar finance, klar files, klar planner und klar health, und für jede neue klar.-App. Die Werte (Farben, Formen, Schriftzug, Hintergrund hinter Sheets) kommen aus diesem Paket; die Bauteile bleiben im Code der jeweiligen App. Weicht eine App ab, steht der Grund in ihrer README.

## Kopfzeile

- Links der Schriftzug «klar. <app>» (siehe [README](README.md#schriftzug)).
- Rechts, von innen nach aussen: das Zahnrad **Optionen**, dann das **＋**, wenn die App etwas hinzufügen lässt. Beide als Symbolknopf mit Beschriftung für Screenreader («Optionen», «Hinzufügen»).
- Die Kopfzeile sieht auf allen Seiten gleich aus. Seiteneigene Bedienelemente (etwa die Tagesauswahl in klar health) stehen unter der Kopfzeile, nicht darin.
- Auf breiten Bildschirmen stehen die Tabs in der Kopfzeile zwischen Schriftzug und Zahnrad, auf dem Handy unten.

## Tabs

- Nur Tätigkeiten, die man wöchentlich oder öfter braucht, höchstens fünf.
- Optionen sind nie ein Tab und nie ein Eintrag unter «Mehr». Ein Tab «Mehr» sammelt seltener gebrauchte Seiten.
- Die Android-Zurück-Taste schliesst zuerst, was innerhalb einer Seite offen ist (Sheet, Dialog, Editor), dann führt sie eine Seite nach oben, vom Tab zur Startseite und von dort aus der App.

## Optionen

Die Seite heisst **Optionen** (englisch **Options**) und hat immer diese Reihenfolge. Abschnitte, die eine App nicht braucht, fallen weg.

| # | Abschnitt | Inhalt |
|---|---|---|
| 1 | Darstellung | Sprache (Deutsch, English), Hell / Dunkel / System |
| 2 | App-Sperre | Schalter; Android fragt nach Fingerabdruck, Gesicht oder Gerätecode, die Vorschau im App-Wechsler bleibt leer |
| 3 | Erinnerungen | Schalter und Uhrzeiten |
| 4 | App-eigene Einstellungen | etwa Vorsorge (finance), Ladenreihenfolge (planner), Profil und Ziele (health) |
| 5 | Sicherung | Sicherung erstellen, Wiederherstellen, am PC der verschlüsselte PC-Speicher |
| 6 | Mit anderen klar-Apps | was die App mit klar files und anderen klar-Apps austauscht |
| 7 | Daten löschen | am Schluss, mit Rückfrage |
| 8 | Über die App | Version, Datenschutz-Hinweis, Lizenzen |

## Begriffe

Gleiche Sache, gleiches Wort. Die Kataloge der Apps (`mobile/src/i18n/`) verwenden diese Wörter.

| Deutsch | English | Nicht |
|---|---|---|
| Optionen | Options | Einstellungen, Settings |
| Sicherung | Backup | Datensicherung |
| Sicherung erstellen | Create backup | Exportieren |
| Wiederherstellen | Restore | Importieren (für Sicherungen) |
| Daten löschen | Delete data | Lokale Daten löschen, Alle Dateien löschen |
| App-Sperre | App lock | Sperre, PIN |
| Hinzufügen | Add | Neu, Erfassen (als Knopf in der Kopfzeile) |
| Speichern / Abbrechen / Löschen | Save / Cancel / Delete | OK, Schliessen (für Formulare) |
| Zurück zu <Seite> | Back to <page> | Zurück zur Übersicht, wenn die Seite nicht die Übersicht ist |
| Rückgängig | Undo | Widerrufen |

## Rückfragen

- Was sich nicht rückgängig machen lässt (Löschen, Wiederherstellen einer Sicherung, Daten löschen), fragt in einem **Dialogfenster**: Titel als Frage («Police löschen?»), ein Satz zur Folge, rechts der Knopf mit dem Verb («Löschen»), links «Abbrechen». Android-Zurück, Esc und ein Tipp daneben schliessen ihn wie «Abbrechen».
- Alles andere geschieht ohne Rückfrage. Wo es nützt, bietet die Meldung danach «Rückgängig».

## Sheets und Tastatur

- Ein Sheet gleitet von unten über die Seite, mit Griff, Titel und Schliessen-Symbol. Hintergrund `backdropColor(app)` (siehe [README](README.md#hintergrund-hinter-sheets-und-dialogen)).
- Öffnet sich die Bildschirmtastatur, hebt sich das Sheet um ihre Höhe, damit das aktive Feld sichtbar bleibt. Das Modal auf Android ist randlos und wird von `adjustResize` nicht verkleinert; die App misst die Tastaturhöhe selbst (Vorlage: `mobile/src/ui/sheet.tsx` in klar planner). Dialoge mit Eingabefeld ebenso.
- Ein Tipp daneben, das Schliessen-Symbol, Android-Zurück und am PC Esc schliessen das Sheet, ausser während des Speicherns.

## Meldungen

- **Erfolg** («Gespeichert», «Kopie in klar files abgelegt») als Balken unter der Kopfzeile. Antippen schliesst ihn, ein Seitenwechsel ebenso.
- **Fehler** bleiben stehen, bis der Nutzer handelt, und sind für Screenreader als Meldung markiert (`accessibilityRole="alert"`). Sie sagen, was passiert ist und was der Nutzer tun kann.
- Hinweise zu einer einzelnen Eingabe stehen direkt beim Feld.
