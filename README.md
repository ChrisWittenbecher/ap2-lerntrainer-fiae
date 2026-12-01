# AP2 Lerntrainer – Fachinformatiker/in Anwendungsentwicklung

Lern-App für die **IHK-Abschlussprüfung Teil 2 (AP2)** der Fachinformatiker/innen Fachrichtung Anwendungsentwicklung.
Jedes Prüfungsthema wird **erklärt**, kann **direkt geübt** werden, und bei Fragen hilft ein optionaler **KI-Tutor**.

## Funktionen

- **29 Themen** in den drei Prüfungsbereichen
  1. *Planen eines Softwareproduktes* – Projektmanagement, Netzplan, Vorgehensmodelle, UML (Aktivitäts-, Zustands-, Sequenz-, Use-Case-Diagramm), REST/HTTP/OAuth2, IT-Sicherheit, IoT/Funk, ISO 25010, Barrierefreiheit & Mockups, Entwurfsmuster, Nutzwertanalyse & Cloud
  2. *Entwicklung und Umsetzung von Algorithmen* – Pseudocode, Algorithmen mit Listen/Objekten im Prüfungsstil, Sortieren/Suchen/Rekursion, OOP & Klassendiagramm, Softwaretest, ER-Modell & Normalisierung, SQL (Abfragen, DDL/DML/DCL), Speicherberechnung
  3. *Wirtschafts- und Sozialkunde* – Ausbildung (BBiG), Arbeitsrecht, Betriebsrat/Tarif, Sozialversicherung & Arbeitsschutz, Rechtsformen, Kennzahlen, Volkswirtschaft, Nachhaltigkeit
- **218 Übungsaufgaben** mit automatischer Auswertung und Musterlösung:
  - Auswahl-, Rechen-, Zuordnungs- und Reihenfolgeaufgaben
  - **Netzplan-Rechner** mit Feld-für-Feld-Prüfung und **Zufallsgenerator** für unbegrenzt neue Netzpläne
  - **SQL direkt im Browser** (SQLite) – eigene Abfragen ausführen, Ergebnis wird mit der Musterlösung verglichen
  - **Programmieraufgaben** im Prüfungsstil (JavaScript, mit Pseudocode-Musterlösung) und automatischen Tests
  - **Freitext- und Diagrammaufgaben** mit Erwartungshorizont, Stichwort-Check, Bewertungskriterien und Selbstbewertung
- **Prüfungssimulation** mit Timer (90 bzw. 60 Minuten), Auswertung und Note nach IHK-Notenschlüssel
- **Wiederholen** nach dem Karteikasten-Prinzip (falsche Aufgaben kommen wieder, richtige in wachsenden Abständen)
- **Belegsatz-Spickzettel** mit UML- und SQL-Notation
- **KI-Tutor (optional)**: erklärt Themen, beantwortet Rückfragen, stellt Prüfungsfragen und bewertet Freitextantworten wie ein Prüfer (Claude API, eigener API-Key)
- Hell/Dunkel-Modus, mobiltauglich, Fortschritt lokal im Browser, Export/Import des Lernstands

## Starten

Keine Installation nötig – es ist eine statische Web-App:

- **Lokal:** `index.html` im Browser öffnen (Doppelklick). Funktioniert auch offline.
- **Online:** Über GitHub Pages veröffentlichen (Repository → *Settings* → *Pages* → *Deploy from a branch* → `main` / `root`).

## KI-Tutor einrichten (optional)

1. API-Key unter [console.anthropic.com](https://console.anthropic.com) erstellen (Abrechnung nach Verbrauch).
2. In der App unter **⚙︎ Einstellungen** eintragen und „Verbindung testen“.

Der Key wird nur im `localStorage` deines Browsers gespeichert und direkt an `api.anthropic.com` gesendet – nie an einen anderen Server. Standardmodell ist Claude Opus 5.5; in den Einstellungen kannst du auch Sonnet oder Haiku (günstiger) wählen.

## Projektstruktur

```
index.html            Einstiegspunkt
css/style.css         Design (Hell/Dunkel)
js/core.js            Hilfsfunktionen, Speicher, Markdown
js/app.js             Ansichten & Routing
js/exercises.js       Übungs-Engine (alle Aufgabentypen)
js/netzplan.js        Netzplan-Berechnung, Generator, SVG
js/diagram.js         UML-Darstellung (Aktivität, Klasse, Zustand)
js/sqlrunner.js       SQL im Browser (sql.js)
js/tutor.js           KI-Tutor (Anthropic SDK)
data/teil1.js         Inhalte Prüfungsbereich 1
data/teil2.js         Inhalte Prüfungsbereich 2 + Beispieldatenbanken
data/wiso.js          Inhalte WiSo
data/belegsatz.js     Notations-Spickzettel
vendor/               sql.js (asm.js-Build) und gebündeltes Anthropic-SDK
tests/                Inhalts- und Logiktests
```

## Eigene Aufgaben ergänzen

Aufgaben stehen als einfache Objekte in `data/*.js`, z. B.:

```js
{ type: 'mc', q: '<p>Frage?</p>', options: ['A', 'B', 'C'], correct: [1], explain: '<p>Erklärung</p>' }
{ type: 'number', q: '<p>Rechne …</p>', answer: 6.1, unit: '€' }
{ type: 'sql', dataset: 'hofladen', q: '<p>…</p>', solution: 'SELECT …' }
```

Weitere Typen: `exact`, `order`, `match`, `text`, `diagram`, `netzplan`, `code`. Danach `npm test` ausführen – die Tests prüfen Struktur, alle Code-Musterlösungen, alle SQL-Lösungen und den Netzplan-Rechner.

## Entwicklung

```bash
npm install
npm test
npm run build:vendor   # nur nötig, um sql.js / Anthropic-SDK zu aktualisieren
```

## Hinweis

Alle Übungsaufgaben sind **eigene Aufgaben im Stil der AP2**. Die Original-Prüfungsaufgaben der IHK/ZPA sind urheberrechtlich geschützt und **nicht** enthalten – bitte auch keine einfügen. Rechtliche Werte (z. B. Beitragssätze) entsprechen dem Stand 2026 und ändern sich regelmäßig.
