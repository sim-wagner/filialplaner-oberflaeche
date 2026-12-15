# Filialplaner — Oberfläche

Dieses Repo enthält **nur die Benutzeroberfläche** des Filialplaners.

- Die Mac- und iPhone-App lädt `filialplaner.html` beim Start von hier und benutzt sie ab dem
  nächsten Öffnen. So kommen Änderungen auf die Geräte, ohne dass die App neu installiert wird.
- Im Browser läuft dieselbe Seite ohne App. Dafür liegen Bibliotheken, Schriften und die Dateien
  zum Installieren daneben.

**Hier liegen keine Filial- oder Mitarbeiterdaten.** In der App bleiben sie auf dem Gerät und in
iCloud. Im Browser bleiben sie im Speicher des Browsers und, wenn gewählt, in einem
Sicherungsordner auf dem eigenen Gerät.

| Datei | Zweck |
|---|---|
| `filialplaner.html` | die Oberfläche selbst |
| `fassung.json` | Versionsstempel und SHA-256 der Datei — danach entscheidet die App, ob sie lädt |
| `test/` | die Testfassung, mit denselben Dateien |
| `termine.html` | Seite für Mitarbeiter |
| `*.js`, `*.woff2`, `fonts.css` | Bibliotheken und Schriften anderer Urheber — siehe `LIZENZEN.txt` |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `index.html` | Installieren und Start ohne Netz im Browser |

Veröffentlicht wird aus dem Projekt `filialplaner-app` heraus mit `./veroeffentlichen.sh`.
