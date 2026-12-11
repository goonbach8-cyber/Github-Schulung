# GitHub Schulung – Modul 219

Interaktive, browserorientierte Schulung für Einsteiger:innen (2 × 45 Minuten).

## Lernweg
Start / Quick-Check (3 Min.), Grundlagen (12 Min.), Navigation (20 Min.), Praxis (45 Min., davon 10 Min. in Lektion 1), Navigator Challenge (10 Min.). Das Nachschlagewerk umfasst 17 Kapitel nach dem GitHub-Handbuch, Stand 20.11.2026. Das Mini-CRM ist ein optionaler statischer Lernprototyp und speichert keine Eingaben dauerhaft.

## Lokal starten
```sh
npm install
npm run dev
npm run build
```

## Medien und offene Abnahmen
- Forms: freigegebene Pre- und Abschlussquiz-URLs in src/content.ts in forms.pre und forms.final eintragen. Bis dahin laufen ausdrücklich als lokale Übungen markierte Alternativen, ohne zentrale Übermittlung; die lokale Challenge vergibt ein Übungsabzeichen ab 80 Punkten.
- Video: offizieller englischsprachiger GitHub-Ausschnitt zur Repository-Erstellung, nach Klick geladen. Vor dem Unterricht Verständlichkeit, Sprache und Einbettung prüfen.
- Navigation: klickbare, gekennzeichnete Nachbildung. Aktuelle, bereinigte Original-Screenshots mit Callouts fehlen noch; keine echten Screenshots vortäuschen.
- Mini-CRM: public/mini-crm/index.html, nach Kapitel 6.4. Ausschliesslich fiktive Daten.
- Vor Freigabe: Build, mobile Darstellung, reale GitHub-Klickpfade, CRM-Suche/Erfassung/Reload, Forms und Medien im Zielbrowser prüfen. HZ1-Ergebnisse, Expertenfeedback und Usability-Test nicht fingieren.
- Veröffentlichung: bisherige GitHub Pages Actions-Konfiguration beibehalten. Änderungen zunächst auf separatem Branch prüfen.

Die Originalunterlagen werden nicht in das öffentliche Repository hochgeladen. Fachliche Grundlage: GitHub-Benutzerdokumentation v1.0; didaktische Grundlage: M219-Planungsdokument.

## Ausführliche Fachinhalte
Die 17 Handbuchkapitel sind in `src/handbookDetails.ts` nach Unterkapiteln und Seitenangaben erschlossen. Die Kernseiten enthalten zusätzlich ausführliche Lesestrecken, während die 90-Minuten-Ziele unverändert bleiben. Kapitel 6.4 nutzt den vollständigen HTML-Prototyp als kopierbaren Quellcode und Download; Kapitel 16 nutzt die durchsuchbare Glossar-Ansicht. Bildplatzhalter aus der Vorlage werden nicht als Screenshots dargestellt.

## Geführter Lernpfad
Der Quick-Check schaltet die Grundlagen frei; jedes Kernmodul benötigt einen bestandenen Wissenscheck, die Praxis zusätzlich eine lokale Sandbox. Die Challenge benötigt mindestens 80/100. Zustände und Ergebnisse sind im Browser gespeichert; direkte Modul-URLs werden per Route Guard gesperrt. Nach Abschluss ist die Dokumentation frei zugänglich. Dies ist lokale Lernlogik, keine serverseitige Zugriffssicherung oder echte GitHub-Aktionsprüfung. `npm test` prüft die Zustandslogik.

## Lernstudio
Vier aufeinander aufbauende Lernschritte pro Kernmodul, interaktive Versionshistorie, Begriffszuordnung, Branch-Visualisierung, GitHub-Navigationsmissionen und Repository-Sandbox. Quick-Check blendet zusätzliche Einstiegserklärungen ein. Jeder absolvierte Schritt und sein Ergebnis werden im bestehenden lokalen Kurszustand gespeichert. Das Nachschlagewerk ist jederzeit als Lernhilfe zugänglich; Modul-URLs bleiben geschützt durch die Lernlogik. Die Simulation erstellt keine echten GitHub-Objekte. Die bestehenden Abschlussprüfungen bleiben verbindlich.

## GitHub Studio · Modul 219
- Die 17 Kapitel haben je ein konkretes Lernziel. Die Handbuchsuche durchsucht auch die Unterkapitel.
- Der Lernpfad vergibt fünf Abzeichen und maximal 400 Punkte. Der Quick-Check zählt als Einstieg ohne Punkte. Die drei Modulchecks bringen je 100 Punkte. Im Abschlusstest ergeben zehn Fragen je zehn Punkte, bestanden ab acht richtigen Antworten. Der beste bestandene Versuch zählt.
- Das Deployment-Labor unter #/werkstatt ist auch ohne Anmeldung erreichbar. Im Praxismodul folgt es auf die Repository-Übungen. Es simuliert Upload, Copilot, Review und Netlify lokal. Die Vorschau lädt das echte statische Mini-CRM. Die Übung startet beim Verlassen neu und ist keine weitere Freischaltbedingung.
- Im Abschluss kann ein Name für den Ausdruck eingegeben werden. Das Zertifikat ist ein lokaler Lernnachweis. Der Name wird nicht in den Kurszustand geschrieben.
- Unterrichtsvorschlag für die 45 Minuten Praxis — 15 Minuten Repository, README und Issue, 15 Minuten Mini-CRM und Deployment-Labor, 10 Minuten Transfer am freigegebenen Projekt, 5 Minuten Wissenscheck. Das externe Video eignet sich zur Vertiefung.
- Die PDF-Datei liegt unter public/GitHub-Spickzettel.pdf. Nur für die einzelne Mini-CRM-Datei gilt die Netlify-Konfiguration ohne Build-Schritt. Die Lernplattform selbst wird weiterhin mit Vite für GitHub Pages gebaut.
