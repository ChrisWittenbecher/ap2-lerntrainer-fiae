/* Prüfungsbereich 2: Entwicklung und Umsetzung von Algorithmen
 * Eigene Übungsaufgaben im Stil der AP2 – keine Original-Prüfungsaufgaben. */
window.AP2_TOPICS = window.AP2_TOPICS || [];
window.AP2_DATASETS = window.AP2_DATASETS || {};

// ---------------------------------------------------------------------
// Beispieldatenbanken (SQLite im Browser)
// ---------------------------------------------------------------------
window.AP2_DATASETS.hofladen = {
  title: 'Hofladen (Online-Bestellungen)',
  tables: ['Kategorie', 'Produkt', 'Kunde', 'Bestellung', 'Position'],
  setup: `
CREATE TABLE Kategorie (K_ID INTEGER PRIMARY KEY, K_Name VARCHAR(40));
CREATE TABLE Produkt (P_ID INTEGER PRIMARY KEY, P_Name VARCHAR(60), P_KID INTEGER REFERENCES Kategorie(K_ID), P_Preis DECIMAL(6,2), P_Bestand INTEGER);
CREATE TABLE Kunde (KD_ID INTEGER PRIMARY KEY, KD_Vorname VARCHAR(40), KD_Nachname VARCHAR(40), KD_Ort VARCHAR(40), KD_Email VARCHAR(80));
CREATE TABLE Bestellung (B_ID INTEGER PRIMARY KEY, B_KDID INTEGER REFERENCES Kunde(KD_ID), B_Datum DATE);
CREATE TABLE Position (POS_BID INTEGER REFERENCES Bestellung(B_ID), POS_PID INTEGER REFERENCES Produkt(P_ID), POS_Menge INTEGER, POS_Einzelpreis DECIMAL(6,2), PRIMARY KEY (POS_BID, POS_PID));
INSERT INTO Kategorie VALUES (1,'Gemüse'),(2,'Obst'),(3,'Milchprodukte'),(4,'Backwaren'),(5,'Getränke');
INSERT INTO Produkt VALUES
 (1,'Kartoffeln 2 kg',1,3.49,40),(2,'Möhren 1 kg',1,1.99,25),(3,'Äpfel Elstar 1 kg',2,2.79,60),(4,'Birnen 1 kg',2,3.19,0),
 (5,'Vollmilch 1 l',3,1.29,30),(6,'Bergkäse 200 g',3,4.50,12),(7,'Joghurt 500 g',3,1.89,18),(8,'Bauernbrot',4,4.20,8),
 (9,'Dinkelbrötchen 6er',4,3.60,0),(10,'Kürbis Hokkaido',1,2.50,15);
INSERT INTO Kunde VALUES (1,'Anna','Berg','Leipzig','anna.berg@mail.example'),(2,'Ben','Kraus','Halle',NULL),(3,'Clara','Wolf','Leipzig','c.wolf@mail.example'),
 (4,'David','Nowak','Dresden',NULL),(5,'Emma','Fuchs','Halle','emma.f@mail.example'),(6,'Felix','Lang','Leipzig','felix@mail.example');
INSERT INTO Bestellung VALUES (1,1,'2026-09-02'),(2,2,'2026-09-05'),(3,1,'2026-09-20'),(4,3,'2026-10-01'),(5,4,'2026-10-03'),(6,1,'2026-10-15'),(7,5,'2026-10-20'),(8,3,'2026-11-02');
INSERT INTO Position VALUES (1,1,2,3.49),(1,5,3,1.29),(2,8,1,4.20),(2,3,2,2.79),(3,6,1,4.50),(4,3,1,2.79),(4,7,2,1.89),(4,10,1,2.50),
 (5,1,1,3.49),(6,2,2,1.99),(6,8,1,4.20),(7,6,2,4.50),(7,5,1,1.29),(8,10,2,2.50);`,
};

window.AP2_DATASETS.fuhrpark = {
  title: 'Fuhrpark eines Pflegedienstes',
  tables: ['Fahrzeugtyp', 'Fahrzeug', 'Wartung', 'Archiv_Fahrzeug'],
  setup: `
CREATE TABLE Fahrzeugtyp (T_ID INTEGER PRIMARY KEY, T_Bez VARCHAR(30));
CREATE TABLE Fahrzeug (F_ID INTEGER PRIMARY KEY, F_TID INTEGER REFERENCES Fahrzeugtyp(T_ID), F_Kennzeichen VARCHAR(12), F_Baujahr INTEGER, F_Ausgemustert DATE);
CREATE TABLE Wartung (W_ID INTEGER PRIMARY KEY, W_FID INTEGER REFERENCES Fahrzeug(F_ID), W_Datum DATE, W_Km INTEGER, W_Bemerkung VARCHAR(60));
CREATE TABLE Archiv_Fahrzeug (A_FID INTEGER PRIMARY KEY, A_Typ VARCHAR(30), A_Kennzeichen VARCHAR(12), A_Baujahr INTEGER, A_Ausgemustert DATE, A_MaxKm INTEGER);
INSERT INTO Fahrzeugtyp VALUES (1,'Kleinwagen'),(2,'Transporter'),(3,'E-Auto'),(4,'Lastenrad');
INSERT INTO Fahrzeug VALUES (101,1,'L-PD 101',2016,'2026-06-30'),(102,1,'L-PD 102',2019,NULL),(103,2,'L-PD 203',2017,'2026-09-15'),
 (104,3,'L-PD 304',2023,NULL),(105,3,'L-PD 305',2024,NULL),(106,2,'L-PD 206',2021,NULL);
INSERT INTO Wartung VALUES (1,101,'2025-05-02',98000,'Inspektion'),(2,101,'2026-04-10',112500,'Bremsen erneuert'),(3,103,'2025-11-20',154000,'Inspektion'),
 (4,103,'2026-08-01',161200,'Getriebeschaden'),(5,104,'2026-02-14',18300,'Inspektion'),(6,102,'2026-01-08',64000,'Reifenwechsel'),
 (7,106,'2026-03-03',45500,'Inspektion'),(8,105,'2026-10-05',9800,'Software-Update'),(9,102,'2026-09-22',71800,'Inspektion');
INSERT INTO Archiv_Fahrzeug VALUES (90,'Kleinwagen','L-PD 090',2012,'2023-12-31',187000),(91,'Transporter','L-PD 091',2013,'2024-05-31',203500);`,
};

// ---------------------------------------------------------------------
// Hilfsklassen für Programmieraufgaben (wie im Belegsatz: List mit add/size/get/contains)
// ---------------------------------------------------------------------
const AP2_PRELUDE_BASE = `
class List {
  constructor(arr) { this.a = arr ? arr.slice() : []; }
  add(x) { this.a.push(x); }
  size() { return this.a.length; }
  get(i) { return this.a[i]; }
  contains(x) { return this.a.some((y) => y === x || (y && typeof y.equals === 'function' && y.equals(x))); }
  toArray() { return this.a; }
  [Symbol.iterator]() { return this.a[Symbol.iterator](); }
}
class Datum {
  constructor(s) { this.s = s; this.t = Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000); }
  valueOf() { return this.t; }
  plus(n) { return new Datum(new Date((this.t + n) * 86400000).toISOString().slice(0, 10)); }
  between(a, b) { return this.t >= a.t && this.t <= b.t; }
  equals(o) { return !!o && this.t === o.t; }
  toString() { return this.s; }
}
const D = (s) => new Datum(s);
const arr = (x) => (x && typeof x.toArray === 'function' ? x.toArray() : x);
`;
const AP2_GIVEN_BASE = `// Gegeben (wie im Prüfungs-Belegsatz):
class List<T>      add(t), size(), get(i), contains(t)   // contains nutzt equals()
                   for (const x of liste) { ... }        // Iteration erlaubt
class Datum        d1 < d2, d1 <= d2 (Vergleich), d.equals(d2),
                   d.between(start, ende), d.plus(1) -> nächster Tag
D('2027-03-01')    erzeugt ein Datum`;

window.AP2_TOPICS.push(

// =====================================================================
{
  id: 'pseudocode', area: 'algorithmen', icon: '📝',
  title: 'Pseudocode & Kontrollstrukturen',
  summary: 'IHK-Pseudocode schreiben, Schleifen, Verzweigungen, Arrays/Listen, Schreibtischtest.',
  explain: `
<h2>Pseudocode in der AP2</h2>
<p>Es gibt keine verbindliche Syntax – die Lösung muss <b>eindeutig, vollständig und nachvollziehbar</b> sein. Bewährt hat sich eine Java-ähnliche Schreibweise oder deutsches Struktur-Pseudocode. Wichtig: Datentypen, Schleifengrenzen und Rückgabewerte sauber angeben.</p>
<div class="table-wrap"><table><tr><th>Struktur</th><th>Deutsch</th><th>Java-ähnlich</th></tr>
<tr><td>Zuweisung</td><td><code>summe ← 0</code> / <code>summe = 0</code></td><td><code>double summe = 0;</code></td></tr>
<tr><td>Verzweigung</td><td><code>WENN x &gt; 0 DANN … SONST … ENDE WENN</code></td><td><code>if (x &gt; 0) { … } else { … }</code></td></tr>
<tr><td>Zählschleife</td><td><code>FÜR i VON 0 BIS n-1 … ENDE FÜR</code></td><td><code>for (int i = 0; i &lt; n; i++) { … }</code></td></tr>
<tr><td>Kopfgesteuert</td><td><code>SOLANGE bedingung … ENDE SOLANGE</code></td><td><code>while (bedingung) { … }</code></td></tr>
<tr><td>Fußgesteuert</td><td><code>WIEDERHOLE … BIS bedingung</code></td><td><code>do { … } while (bedingung);</code></td></tr>
<tr><td>Für jedes Element</td><td><code>FÜR JEDES p IN liste … ENDE FÜR</code></td><td><code>for (Produkt p : liste) { … }</code></td></tr>
<tr><td>Funktion</td><td><code>FUNKTION f(a : Integer) : Boolean</code></td><td><code>boolean f(int a) { … return …; }</code></td></tr></table></div>
<h2>Grundmuster, die immer wieder vorkommen</h2>
<pre><code>// Summe / Durchschnitt
summe = 0; anzahl = 0
für jedes x in liste: summe = summe + x; anzahl = anzahl + 1
wenn anzahl &gt; 0: durchschnitt = summe / anzahl      // Division durch 0 abfangen!

// Maximum
max = liste.get(0)
für i von 1 bis liste.size()-1: wenn liste.get(i) &gt; max dann max = liste.get(i)

// Zählen mit Bedingung
zaehler = 0
für jedes x in liste: wenn bedingung(x) dann zaehler = zaehler + 1

// Suchen (früher Abbruch)
für jedes x in liste: wenn x == gesucht dann return true
return false</code></pre>
<h2>Schreibtischtest (Trace-Tabelle)</h2>
<p>Variablenwerte Schritt für Schritt in einer Tabelle mitschreiben – so findest du Fehler und kannst Ausgaben vorhersagen.</p>
<div class="box warn"><span class="box-title">Typische Fehler</span><ul><li>Off-by-one: <code>i &lt;= liste.size()</code> statt <code>&lt;</code> → Zugriff außerhalb</li><li>Variable in der Schleife statt davor initialisiert (wird jedes Mal zurückgesetzt)</li><li><code>return</code> innerhalb der Schleife an der falschen Stelle (bricht zu früh ab)</li><li>Vergleich <code>=</code> statt <code>==</code>, Strings mit <code>==</code> statt <code>equals()</code> (wenn nicht ausdrücklich erlaubt)</li><li>Leere Liste / Division durch 0 nicht beachtet</li></ul></div>`,
  exercises: [
    { type: 'number', q: '<p>Welchen Wert hat <code>x</code> nach dem Ablauf?</p><pre><code>x = 0\nFÜR i VON 1 BIS 5\n   WENN i MOD 2 = 0 DANN\n      x = x + i\n   SONST\n      x = x - 1\n   ENDE WENN\nENDE FÜR</code></pre>', answer: 3, explain: '<p>i=1: −1 · i=2: 1 · i=3: 0 · i=4: 4 · i=5: <b>3</b></p>' },
    { type: 'number', q: '<p>Was wird ausgegeben?</p><pre><code>a = 84\nb = 36\nSOLANGE b ≠ 0\n   r = a MOD b\n   a = b\n   b = r\nENDE SOLANGE\nAUSGABE a</code></pre>', answer: 12, explain: '<p>Euklidischer Algorithmus (größter gemeinsamer Teiler): (84,36) → (36,12) → (12,0) → <b>12</b>.</p>' },
    { type: 'number', q: '<p>Wie oft wird <code>zaehler</code> erhöht?</p><pre><code>zaehler = 0\nFÜR i VON 0 BIS 4\n   FÜR j VON i+1 BIS 4\n      zaehler = zaehler + 1\n   ENDE FÜR\nENDE FÜR</code></pre>', answer: 10, explain: '<p>4 + 3 + 2 + 1 + 0 = <b>10</b> (alle Paare aus 5 Elementen).</p>' },
    { type: 'order', q: '<p>Bringe die Zeilen der Funktion <code>enthaelt(liste, gesucht)</code> (lineare Suche) in die richtige Reihenfolge.</p>', items: ['FUNKTION enthaelt(liste : Integer[], gesucht : Integer) : Boolean', '   FÜR i VON 0 BIS liste.laenge - 1', '      WENN liste[i] = gesucht DANN RÜCKGABE true', '   ENDE FÜR', '   RÜCKGABE false', 'ENDE FUNKTION'] },
    { type: 'mc', q: '<p>Welcher Fehler steckt in diesem Code?</p><pre><code>double durchschnitt(int[] werte) {\n   for (int i = 0; i &lt; werte.length; i++) {\n      double summe = 0;\n      summe = summe + werte[i];\n   }\n   return summe / werte.length;\n}</code></pre>', options: ['Die Schleife läuft einmal zu oft.', '<code>summe</code> wird in der Schleife jedes Mal auf 0 gesetzt und ist außerhalb nicht sichtbar.', 'Es fehlt ein <code>break</code>.', '<code>werte.length</code> ist immer 0.', 'Es gibt keinen Fehler.'], correct: [1], explain: '<p>Die Variable muss <b>vor</b> der Schleife deklariert werden. Zusätzlich sollte ein leeres Array (Division durch 0) abgefangen werden.</p>' },
    { type: 'code', pts: 6, q: '<p>Schreibe eine Funktion <code>maximum(werte)</code>, die den größten Wert eines (nicht leeren) Arrays zurückgibt – <b>ohne</b> <code>Math.max</code>.</p>', starter: 'function maximum(werte) {\n    \n}',
      tests: [{ expr: 'maximum([3, 9, 2, 7])', expect: 9 }, { expr: 'maximum([-5, -2, -9])', expect: -2 }, { expr: 'maximum([42])', expect: 42 }],
      pseudo: 'FUNKTION maximum(werte : Integer[]) : Integer\n   max ← werte[0]\n   FÜR i VON 1 BIS werte.laenge - 1\n      WENN werte[i] > max DANN max ← werte[i]\n   ENDE FÜR\n   RÜCKGABE max\nENDE FUNKTION',
      solutionJs: 'function maximum(werte) {\n    let max = werte[0];\n    for (let i = 1; i < werte.length; i++) {\n        if (werte[i] > max) max = werte[i];\n    }\n    return max;\n}' },
    { type: 'code', pts: 6, q: '<p>Schreibe <code>notenschnitt(noten)</code>: Liefert den Durchschnitt aller Noten zwischen 1 und 6 (ungültige Werte werden ignoriert). Gibt es keine gültige Note, wird <code>0</code> zurückgegeben.</p>', starter: 'function notenschnitt(noten) {\n    \n}',
      tests: [{ expr: 'notenschnitt([1, 2, 3])', expect: 2 }, { expr: 'notenschnitt([2, 9, 3, 0])', expect: 2.5 }, { expr: 'notenschnitt([])', expect: 0 }, { expr: 'notenschnitt([7, -1])', expect: 0 }],
      pseudo: 'FUNKTION notenschnitt(noten : Double[]) : Double\n   summe ← 0; anzahl ← 0\n   FÜR JEDES n IN noten\n      WENN n >= 1 UND n <= 6 DANN\n         summe ← summe + n\n         anzahl ← anzahl + 1\n      ENDE WENN\n   ENDE FÜR\n   WENN anzahl = 0 DANN RÜCKGABE 0\n   RÜCKGABE summe / anzahl\nENDE FUNKTION',
      solutionJs: 'function notenschnitt(noten) {\n    let summe = 0, anzahl = 0;\n    for (const n of noten) {\n        if (n >= 1 && n <= 6) { summe += n; anzahl++; }\n    }\n    return anzahl === 0 ? 0 : summe / anzahl;\n}' },
    { type: 'code', pts: 6, q: '<p>Schreibe <code>umkehren(werte)</code>, die ein <b>neues</b> Array in umgekehrter Reihenfolge zurückgibt – ohne <code>reverse()</code>.</p>', starter: 'function umkehren(werte) {\n    \n}',
      tests: [{ expr: 'umkehren([1, 2, 3, 4])', expect: [4, 3, 2, 1] }, { expr: 'umkehren(["a"])', expect: ['a'] }, { expr: 'umkehren([])', expect: [] }],
      pseudo: 'FUNKTION umkehren(werte : T[]) : T[]\n   ergebnis ← neues Array der Länge werte.laenge\n   FÜR i VON 0 BIS werte.laenge - 1\n      ergebnis[werte.laenge - 1 - i] ← werte[i]\n   ENDE FÜR\n   RÜCKGABE ergebnis\nENDE FUNKTION',
      solutionJs: 'function umkehren(werte) {\n    const erg = [];\n    for (let i = werte.length - 1; i >= 0; i--) erg.push(werte[i]);\n    return erg;\n}' },
  ],
},

// =====================================================================
{
  id: 'algorithmen-listen', area: 'algorithmen', icon: '🧮',
  title: 'Algorithmen mit Listen & Objekten (Prüfungsstil)',
  summary: 'Gruppieren, Summieren, Durchschnitt im Zeitraum, Duplikate erkennen, Prüfprotokolle erzeugen, Tage zählen.',
  explain: `
<h2>So sind die großen Pseudocode-Aufgaben aufgebaut</h2>
<p>Typisch (25–30 Punkte): Gegeben sind Klassen mit Gettern, eine <b>Liste/ein Array von Objekten</b> und Hilfsmethoden (z. B. <code>add</code>, <code>size</code>, <code>get</code>, <code>contains</code>, <code>date.between(start, ende)</code>). Gefordert ist eine Methode, die die Daten <b>filtert, gruppiert und aggregiert</b>.</p>
<h3>Muster 1: Eindeutige Werte sammeln (Gruppieren)</h3>
<pre><code>List&lt;KundeUmsatz&gt; erzeugeKundenliste(List&lt;Bestellung&gt; bestellungen) {
   List&lt;KundeUmsatz&gt; ergebnis = new List&lt;KundeUmsatz&gt;()
   for (int i = 0; i &lt; bestellungen.size(); i++) {
      String name = bestellungen.get(i).getKunde()
      KundeUmsatz k = new KundeUmsatz(name, 0.0)
      if (!ergebnis.contains(k)) {          // gibt es den Namen schon?
         ergebnis.add(k)
      }
   }
   return ergebnis
}</code></pre>
<h3>Muster 2: Zu jeder Gruppe aggregieren (verschachtelte Schleife)</h3>
<pre><code>for (int k = 0; k &lt; kunden.size(); k++) {
   double summe = 0; int anzahl = 0
   for (int b = 0; b &lt; bestellungen.size(); b++) {
      Bestellung best = bestellungen.get(b)
      if (best.getKunde() == kunden.get(k).getKunde()
          &amp;&amp; best.getDatum().between(start, ende)) {
         summe = summe + best.getBetrag()
         anzahl = anzahl + 1
      }
   }
   if (anzahl &gt; 0) kunden.get(k).setUmsatz(summe / anzahl)   // Durchschnitt
}</code></pre>
<h3>Muster 3: Prüfen mit frühem Abbruch und Protokoll</h3>
<pre><code>String verarbeite(Rechnung r, List&lt;Rechnung&gt; alle) {
   String kopf = r.getNummer() + ";" + r.getLieferant() + ";" + holeSystemdatum()
   if (istDuplikat(r, alle)) return kopf + ";DOPPELT;Rechnung bereits vorhanden"
   double summe = 0
   for (Position p : r.getPositionen()) {
      if (p.getMenge() * p.getEinzelpreis() != p.getGesamtpreis())
         return kopf + ";POSFEHLER;Fehler in Position " + p.getBezeichnung()
      summe = summe + p.getGesamtpreis()
   }
   if (summe != r.getNetto()) return kopf + ";SUMMENFEHLER;Nettosumme falsch"
   return kopf + ";OK;Rechnung korrekt"
}</code></pre>
<h3>Muster 4: Über einen Zeitraum Tag für Tag zählen</h3>
<pre><code>int tage = 0
Datum tag = start
while (tag &lt;= ende) {
   int belegt = 0
   for (Belegung b : belegungen)
      if (b.getStationId() == stationId &amp;&amp; b.getVon() &lt;= tag &amp;&amp; tag &lt; b.getBis())
         belegt = belegt + 1
   if (belegt / anzahlBetten &gt; 0.8) tage = tage + 1      // Achtung: Kommazahl-Division!
   tag = tag + 1
}
return tage</code></pre>
<div class="box exam"><span class="box-title">Punkte sichern</span><ul><li>Vorgegebene Zeilen (z. B. <code>return kuhData</code>) nutzen, nicht neu erfinden.</li><li>Getter verwenden, wenn Attribute privat sind.</li><li>Bedingungen exakt umsetzen: „zählt nicht als Belegungstag“ → <code>&lt;</code> statt <code>&lt;=</code>; „mehr als 80 %“ → <code>&gt;</code>.</li><li>Initialisierungen (Zähler, Summen) an der richtigen Stelle.</li><li>Auch wenn eine Teillösung nicht ganz stimmt: Struktur (Schleifen, Bedingungen) bringt Teilpunkte!</li></ul></div>`,
  exercises: [
    { type: 'code', pts: 12, q: '<p>Ein Hofladen speichert Bestellungen als <code>List&lt;Bestellung&gt;</code> (Attribute <code>datum</code>, <code>kunde</code>, <code>betrag</code> mit Gettern). Entwickle <code>erzeugeKundenliste(bestellungen)</code>, die für <b>jeden Kunden genau ein</b> Objekt <code>KundeUmsatz(kunde, 0.0)</code> erzeugt (Reihenfolge des ersten Auftretens) und die Liste zurückgibt.</p>',
      given: AP2_GIVEN_BASE + `
class Bestellung   getDatum() : Datum, getKunde() : String, getBetrag() : double
class KundeUmsatz  new KundeUmsatz(kunde : String, umsatz : double)
                   getKunde(), getUmsatz(), setUmsatz(u)
                   equals(o) -> true bei gleichem Kundennamen`,
      prelude: AP2_PRELUDE_BASE + `
class Bestellung { constructor(d, k, b) { this.datum = D(d); this.kunde = k; this.betrag = b; } getDatum() { return this.datum; } getKunde() { return this.kunde; } getBetrag() { return this.betrag; } }
class KundeUmsatz { constructor(k, u) { this.kunde = k; this.umsatz = u; } getKunde() { return this.kunde; } getUmsatz() { return this.umsatz; } setUmsatz(u) { this.umsatz = u; } equals(o) { return !!o && o.kunde === this.kunde; } }
const daten1 = () => new List([new Bestellung('2026-03-01', 'Meier', 120), new Bestellung('2026-03-01', 'Schulz', 80), new Bestellung('2026-03-02', 'Meier', 45.5), new Bestellung('2026-03-05', 'Yilmaz', 300), new Bestellung('2026-03-07', 'Schulz', 20)]);
`,
      starter: 'function erzeugeKundenliste(bestellungen) {\n    const ergebnis = new List();\n    \n    return ergebnis;\n}',
      tests: [
        { label: '5 Bestellungen von 3 Kunden', expr: 'arr(erzeugeKundenliste(daten1())).map(k => [k.getKunde(), k.getUmsatz()])', expect: [['Meier', 0], ['Schulz', 0], ['Yilmaz', 0]] },
        { label: 'leere Liste', expr: 'arr(erzeugeKundenliste(new List())).length', expect: 0 },
        { label: 'nur ein Kunde mehrfach', expr: 'arr(erzeugeKundenliste(new List([new Bestellung("2026-01-01","A",1), new Bestellung("2026-01-02","A",2)]))).length', expect: 1 }],
      pseudo: 'List<KundeUmsatz> erzeugeKundenliste(List<Bestellung> bestellungen) {\n   List<KundeUmsatz> ergebnis = new List<KundeUmsatz>()\n   for (int i = 0; i < bestellungen.size(); i++) {\n      KundeUmsatz k = new KundeUmsatz(bestellungen.get(i).getKunde(), 0.0)\n      if (!ergebnis.contains(k)) {\n         ergebnis.add(k)\n      }\n   }\n   return ergebnis\n}',
      solutionJs: 'function erzeugeKundenliste(bestellungen) {\n    const ergebnis = new List();\n    for (let i = 0; i < bestellungen.size(); i++) {\n        const k = new KundeUmsatz(bestellungen.get(i).getKunde(), 0.0);\n        if (!ergebnis.contains(k)) ergebnis.add(k);\n    }\n    return ergebnis;\n}' },
    { type: 'code', pts: 18, q: '<p>Nutze <code>erzeugeKundenliste</code> (ist vorhanden) und entwickle <code>berechneUmsatz(bestellungen, start, ende)</code>: Für jeden Kunden soll der <b>Gesamtumsatz</b> aller Bestellungen im Zeitraum <code>start</code> bis <code>ende</code> (inklusive) eingetragen werden. Kunden ohne Bestellung im Zeitraum behalten 0.0.</p>',
      given: AP2_GIVEN_BASE + `
class Bestellung   getDatum() : Datum, getKunde() : String, getBetrag() : double
class KundeUmsatz  getKunde(), getUmsatz(), setUmsatz(u)
erzeugeKundenliste(bestellungen) : List<KundeUmsatz>   // vorhanden`,
      prelude: AP2_PRELUDE_BASE + `
class Bestellung { constructor(d, k, b) { this.datum = D(d); this.kunde = k; this.betrag = b; } getDatum() { return this.datum; } getKunde() { return this.kunde; } getBetrag() { return this.betrag; } }
class KundeUmsatz { constructor(k, u) { this.kunde = k; this.umsatz = u; } getKunde() { return this.kunde; } getUmsatz() { return this.umsatz; } setUmsatz(u) { this.umsatz = u; } equals(o) { return !!o && o.kunde === this.kunde; } }
function erzeugeKundenliste(b) { const e = new List(); for (const x of b) { const k = new KundeUmsatz(x.getKunde(), 0.0); if (!e.contains(k)) e.add(k); } return e; }
const daten1 = () => new List([new Bestellung('2026-03-01', 'Meier', 120), new Bestellung('2026-03-01', 'Schulz', 80), new Bestellung('2026-03-02', 'Meier', 45.5), new Bestellung('2026-03-05', 'Yilmaz', 300), new Bestellung('2026-03-07', 'Schulz', 20)]);
`,
      starter: 'function berechneUmsatz(bestellungen, start, ende) {\n    const kunden = erzeugeKundenliste(bestellungen);\n    \n    return kunden;\n}',
      tests: [
        { label: 'Zeitraum 01.03.–05.03.', expr: 'arr(berechneUmsatz(daten1(), D("2026-03-01"), D("2026-03-05"))).map(k => [k.getKunde(), k.getUmsatz()])', expect: [['Meier', 165.5], ['Schulz', 80], ['Yilmaz', 300]] },
        { label: 'Zeitraum 06.03.–31.03.', expr: 'arr(berechneUmsatz(daten1(), D("2026-03-06"), D("2026-03-31"))).map(k => [k.getKunde(), k.getUmsatz()])', expect: [['Meier', 0], ['Schulz', 20], ['Yilmaz', 0]] },
        { label: 'Grenzen inklusive (nur 02.03.)', expr: 'arr(berechneUmsatz(daten1(), D("2026-03-02"), D("2026-03-02"))).map(k => k.getUmsatz())', expect: [45.5, 0, 0] }],
      pseudo: 'List<KundeUmsatz> berechneUmsatz(List<Bestellung> bestellungen, Datum start, Datum ende) {\n   List<KundeUmsatz> kunden = erzeugeKundenliste(bestellungen)\n   for (int k = 0; k < kunden.size(); k++) {\n      double summe = 0.0\n      for (int b = 0; b < bestellungen.size(); b++) {\n         Bestellung best = bestellungen.get(b)\n         if (best.getKunde() == kunden.get(k).getKunde()\n             && best.getDatum().between(start, ende)) {\n            summe = summe + best.getBetrag()\n         }\n      }\n      kunden.get(k).setUmsatz(summe)\n   }\n   return kunden\n}',
      solutionJs: 'function berechneUmsatz(bestellungen, start, ende) {\n    const kunden = erzeugeKundenliste(bestellungen);\n    for (const k of kunden) {\n        let summe = 0;\n        for (const b of bestellungen) {\n            if (b.getKunde() === k.getKunde() && b.getDatum().between(start, ende)) summe += b.getBetrag();\n        }\n        k.setUmsatz(summe);\n    }\n    return kunden;\n}' },
    { type: 'code', pts: 8, q: '<p>Eine Rechnung ist ein <b>Duplikat</b>, wenn in <code>vorhandene</code> bereits eine Rechnung mit gleicher <code>nummer</code>, gleichem <code>lieferant</code> <b>und</b> gleichem <code>datum</code> existiert. Entwickle <code>istDuplikat(neu, vorhandene)</code> → <code>true/false</code>.</p>',
      given: AP2_GIVEN_BASE + `
class Rechnung  nummer : String, lieferant : String, datum : Datum,
                positionen : List<Position>, netto : double  (alle public)`,
      prelude: AP2_PRELUDE_BASE + `
class Rechnung { constructor(n, l, d, pos, netto) { this.nummer = n; this.lieferant = l; this.datum = D(d); this.positionen = new List(pos || []); this.netto = netto || 0; } }
const vorhandene = () => new List([new Rechnung('R-100', 'Futterhaus Nord', '2026-10-01'), new Rechnung('R-101', 'Futterhaus Nord', '2026-10-03'), new Rechnung('R-100', 'Pet Supply AG', '2026-10-01')]);
`,
      starter: 'function istDuplikat(neu, vorhandene) {\n    \n}',
      tests: [
        { label: 'exakt gleiche Rechnung', expr: 'istDuplikat(new Rechnung("R-101","Futterhaus Nord","2026-10-03"), vorhandene())', expect: true },
        { label: 'gleiche Nummer, anderer Lieferant', expr: 'istDuplikat(new Rechnung("R-101","Pet Supply AG","2026-10-03"), vorhandene())', expect: false },
        { label: 'gleiche Nummer+Lieferant, anderes Datum', expr: 'istDuplikat(new Rechnung("R-100","Futterhaus Nord","2026-10-02"), vorhandene())', expect: false },
        { label: 'leere Liste', expr: 'istDuplikat(new Rechnung("R-1","X","2026-01-01"), new List())', expect: false }],
      pseudo: 'funktion istDuplikat(neueRechnung : Rechnung, vorhandene : List<Rechnung>) : Bool\n   für i von 0 bis vorhandene.size() - 1\n      r = vorhandene.get(i)\n      wenn r.nummer == neueRechnung.nummer\n           und r.lieferant == neueRechnung.lieferant\n           und r.datum == neueRechnung.datum dann\n         return true\n      ende wenn\n   ende für\n   return false',
      solutionJs: 'function istDuplikat(neu, vorhandene) {\n    for (const r of vorhandene) {\n        if (r.nummer === neu.nummer && r.lieferant === neu.lieferant && r.datum.equals(neu.datum)) return true;\n    }\n    return false;\n}' },
    { type: 'code', pts: 18, q: `<p>Entwickle <code>verarbeite(neu, vorhandene)</code>, die eine Rechnung prüft und ein <b>Protokoll</b> als String zurückgibt:</p>
      <p><code>&lt;nummer&gt;;&lt;lieferant&gt;;&lt;systemdatum&gt;;&lt;status&gt;;&lt;meldung&gt;</code></p>
      <div class="table-wrap"><table><tr><th>Status</th><th>Meldung</th><th>Wann?</th></tr>
      <tr><td>DOPPELT</td><td>Rechnung bereits vorhanden</td><td><code>istDuplikat</code> liefert true</td></tr>
      <tr><td>POSFEHLER</td><td>Fehler in Position &lt;bezeichnung&gt;</td><td>menge · einzelpreis ≠ gesamtpreis (erste fehlerhafte Position)</td></tr>
      <tr><td>SUMMENFEHLER</td><td>Nettosumme falsch</td><td>Summe der Positionen ≠ netto</td></tr>
      <tr><td>OK</td><td>Rechnung korrekt</td><td>sonst</td></tr></table></div>
      <p>Bei einem Fehler wird sofort abgebrochen. Zum Vergleich von Beträgen gibt es <code>gleich(a, b)</code>.</p>`,
      given: AP2_GIVEN_BASE + `
class Rechnung  nummer, lieferant, datum, positionen : List<Position>, netto
class Position  bezeichnung : String, menge : int, einzelpreis : double, gesamtpreis : double
istDuplikat(neu, vorhandene) : boolean     // vorhanden
holeSystemdatum() : String                 // liefert z. B. "2027-01-15"
gleich(a, b) : boolean                     // Betragsvergleich mit Rundungstoleranz`,
      prelude: AP2_PRELUDE_BASE + `
class Rechnung { constructor(n, l, d, pos, netto) { this.nummer = n; this.lieferant = l; this.datum = D(d); this.positionen = new List(pos || []); this.netto = netto || 0; } }
class Position { constructor(b, m, e, g) { this.bezeichnung = b; this.menge = m; this.einzelpreis = e; this.gesamtpreis = g; } }
function istDuplikat(n, v) { for (const r of v) if (r.nummer === n.nummer && r.lieferant === n.lieferant && r.datum.equals(n.datum)) return true; return false; }
const holeSystemdatum = () => '2027-01-15';
const gleich = (a, b) => Math.abs(a - b) < 0.005;
const alt = () => new List([new Rechnung('A-7', 'Katzenglück GmbH', '2026-12-01')]);
const ok = () => new Rechnung('A-8', 'Katzenglück GmbH', '2026-12-03', [new Position('Kratzbaum', 2, 39.90, 79.80), new Position('Spielmaus', 10, 1.25, 12.50)], 92.30);
`,
      starter: 'function verarbeite(neu, vorhandene) {\n    const kopf = neu.nummer + ";" + neu.lieferant + ";" + holeSystemdatum();\n    \n}',
      tests: [
        { label: 'korrekte Rechnung', expr: 'verarbeite(ok(), alt())', expect: 'A-8;Katzenglück GmbH;2027-01-15;OK;Rechnung korrekt' },
        { label: 'Duplikat', expr: 'verarbeite(new Rechnung("A-7","Katzenglück GmbH","2026-12-01",[],0), alt())', expect: 'A-7;Katzenglück GmbH;2027-01-15;DOPPELT;Rechnung bereits vorhanden' },
        { label: 'Positionsfehler (zweite Position)', expr: 'verarbeite(new Rechnung("A-9","Tierwelt","2026-12-04",[new Position("Leine",1,9.99,9.99), new Position("Napf",3,4.50,12.50)],22.49), alt())', expect: 'A-9;Tierwelt;2027-01-15;POSFEHLER;Fehler in Position Napf' },
        { label: 'Summenfehler', expr: 'verarbeite(new Rechnung("A-10","Tierwelt","2026-12-05",[new Position("Leine",2,9.99,19.98)],20.98), alt())', expect: 'A-10;Tierwelt;2027-01-15;SUMMENFEHLER;Nettosumme falsch' }],
      pseudo: 'funktion verarbeite(neu : Rechnung, vorhandene : List<Rechnung>) : String\n   kopf = neu.nummer + ";" + neu.lieferant + ";" + holeSystemdatum()\n   wenn istDuplikat(neu, vorhandene) dann\n      return kopf + ";DOPPELT;Rechnung bereits vorhanden"\n   summe = 0\n   für jede p in neu.positionen\n      wenn nicht gleich(p.menge * p.einzelpreis, p.gesamtpreis) dann\n         return kopf + ";POSFEHLER;Fehler in Position " + p.bezeichnung\n      summe = summe + p.gesamtpreis\n   ende für\n   wenn nicht gleich(summe, neu.netto) dann\n      return kopf + ";SUMMENFEHLER;Nettosumme falsch"\n   return kopf + ";OK;Rechnung korrekt"',
      solutionJs: 'function verarbeite(neu, vorhandene) {\n    const kopf = neu.nummer + ";" + neu.lieferant + ";" + holeSystemdatum();\n    if (istDuplikat(neu, vorhandene)) return kopf + ";DOPPELT;Rechnung bereits vorhanden";\n    let summe = 0;\n    for (const p of neu.positionen) {\n        if (!gleich(p.menge * p.einzelpreis, p.gesamtpreis)) return kopf + ";POSFEHLER;Fehler in Position " + p.bezeichnung;\n        summe += p.gesamtpreis;\n    }\n    if (!gleich(summe, neu.netto)) return kopf + ";SUMMENFEHLER;Nettosumme falsch";\n    return kopf + ";OK;Rechnung korrekt";\n}' },
    { type: 'code', pts: 20, q: `<p>Ein Hotel speichert Zimmerbelegungen in einem Array von <code>Belegung</code>-Objekten (<code>gastId</code>, <code>von</code> = Anreisetag, <code>bis</code> = Abreisetag – <b>zählt nicht</b> als Übernachtung, <code>etage</code>). Entwickle <code>zaehleVolleTage(belegungen, start, ende, etage, zimmerAnzahl)</code>: Ermittle, an wie vielen Tagen im Zeitraum (inkl. start und ende) die Etage zu <b>mehr als 75 %</b> belegt war.</p>`,
      given: AP2_GIVEN_BASE + `
class Belegung  getGastId(), getVon() : Datum, getBis() : Datum, getEtage() : int
Datums-Vergleich mit <, <=, >, >= ist erlaubt; tag = tag.plus(1) liefert den Folgetag`,
      prelude: AP2_PRELUDE_BASE + `
class Belegung { constructor(g, v, b, e) { this.g = g; this.v = D(v); this.b = D(b); this.e = e; } getGastId() { return this.g; } getVon() { return this.v; } getBis() { return this.b; } getEtage() { return this.e; } }
const bel = () => [
  new Belegung(1, '2027-02-01', '2027-02-04', 2), new Belegung(2, '2027-02-02', '2027-02-05', 2), new Belegung(3, '2027-02-02', '2027-02-03', 2),
  new Belegung(4, '2027-02-03', '2027-02-06', 2), new Belegung(5, '2027-02-01', '2027-02-10', 3), new Belegung(6, '2027-02-04', '2027-02-05', 2), new Belegung(7, '2027-02-03', '2027-02-04', 2)];
`,
      starter: 'function zaehleVolleTage(belegungen, start, ende, etage, zimmerAnzahl) {\n    let tage = 0;\n    \n    return tage;\n}',
      tests: [
        { label: 'Etage 2, 4 Zimmer, 01.–06.02.', expr: 'zaehleVolleTage(bel(), D("2027-02-01"), D("2027-02-06"), 2, 4)', expect: 1 },
        { label: 'Etage 2, 3 Zimmer, 01.–06.02.', expr: 'zaehleVolleTage(bel(), D("2027-02-01"), D("2027-02-06"), 2, 3)', expect: 3 },
        { label: 'Etage 3, 1 Zimmer, 05.–12.02.', expr: 'zaehleVolleTage(bel(), D("2027-02-05"), D("2027-02-12"), 3, 1)', expect: 5 },
        { label: 'leeres Array', expr: 'zaehleVolleTage([], D("2027-02-01"), D("2027-02-06"), 2, 4)', expect: 0 }],
      pseudo: 'zaehleVolleTage(belegungen : Belegung[], start : Datum, ende : Datum,\n                etage : Integer, zimmerAnzahl : Integer) : Integer\n   tage = 0\n   tag = start\n   solange tag <= ende\n      belegt = 0\n      für i von 0 bis belegungen.length - 1\n         b = belegungen[i]\n         wenn b.getEtage() == etage und b.getVon() <= tag und tag < b.getBis() dann\n            belegt = belegt + 1\n      ende für\n      wenn belegt / zimmerAnzahl > 0.75 dann      // Gleitkomma-Division!\n         tage = tage + 1\n      tag = tag + 1\n   ende solange\n   return tage',
      solutionJs: 'function zaehleVolleTage(belegungen, start, ende, etage, zimmerAnzahl) {\n    let tage = 0;\n    for (let tag = start; tag <= ende; tag = tag.plus(1)) {\n        let belegt = 0;\n        for (const b of belegungen) {\n            if (b.getEtage() === etage && b.getVon() <= tag && tag < b.getBis()) belegt++;\n        }\n        if (belegt / zimmerAnzahl > 0.75) tage++;\n    }\n    return tage;\n}' },
    { type: 'mc', q: '<p>„Der Abreisetag zählt nicht als Belegungstag.“ Welche Bedingung prüft korrekt, ob ein Gast am Tag <code>tag</code> belegt?</p>', options: ['von &lt; tag &lt; bis', 'von &lt;= tag &lt;= bis', 'von &lt;= tag &lt; bis', 'von &lt; tag &lt;= bis', 'tag == von'], correct: [2] },
    { type: 'mc', q: '<p>In Java ergibt <code>3 / 4</code> mit zwei <code>int</code>-Werten …</p>', options: ['0,75', '0', '1', 'einen Laufzeitfehler', '0,8'], correct: [1], explain: '<p>Ganzzahldivision schneidet ab → <b>0</b>. Für Prozentwerte daher z. B. <code>(double) belegt / anzahl</code> oder <code>belegt * 100 &gt; anzahl * 80</code>.</p>' },
  ],
},

// =====================================================================
{
  id: 'sortieren', area: 'algorithmen', icon: '🔢',
  title: 'Sortieren, Suchen & Rekursion',
  summary: 'Bubble Sort, Selection Sort, Insertion Sort, binäre Suche, Rekursion, Komplexität (O-Notation).',
  explain: `
<h2>Sortierverfahren</h2>
<dl class="terms"><dt>Bubble Sort</dt><dd>Benachbarte Elemente vergleichen und tauschen, wenn falsch herum. Nach jedem Durchlauf „blubbert“ das größte Element ans Ende. O(n²).</dd>
<dt>Selection Sort</dt><dd>Kleinstes Element im unsortierten Rest suchen und an die nächste Position tauschen. O(n²).</dd>
<dt>Insertion Sort</dt><dd>Elemente nacheinander an die richtige Stelle im bereits sortierten Teil einfügen (wie Spielkarten). O(n²), gut für fast sortierte Daten.</dd>
<dt>Quicksort / Mergesort</dt><dd>Teile-und-herrsche, rekursiv, im Mittel O(n · log n).</dd></dl>
<pre><code>// Bubble Sort (aufsteigend)
für i von 0 bis n-2
   für j von 0 bis n-2-i
      wenn a[j] &gt; a[j+1] dann
         temp = a[j]; a[j] = a[j+1]; a[j+1] = temp     // Dreieckstausch
</code></pre>
<h2>Suchen</h2>
<p><b>Lineare Suche:</b> Element für Element, O(n), funktioniert immer. <b>Binäre Suche:</b> nur bei <b>sortierten</b> Daten – Mitte vergleichen, dann links oder rechts weitersuchen, O(log n).</p>
<pre><code>links = 0; rechts = n-1
solange links &lt;= rechts
   mitte = (links + rechts) / 2       // ganzzahlig
   wenn a[mitte] == x: return mitte
   wenn a[mitte] &lt; x:  links = mitte + 1
   sonst:              rechts = mitte - 1
return -1</code></pre>
<h2>Rekursion</h2>
<p>Eine Funktion ruft sich selbst auf. Sie braucht eine <b>Abbruchbedingung</b> (Basisfall), sonst Stack Overflow. Beispiel: <code>fak(n) = n · fak(n−1)</code>, <code>fak(0) = 1</code>.</p>
<h2>Komplexität</h2><p>O(1) konstant · O(log n) binäre Suche · O(n) lineare Suche · O(n log n) Quicksort · O(n²) verschachtelte Schleifen / Bubble Sort.</p>`,
  exercises: [
    { type: 'exact', q: '<p>Ein Array <code>[5, 1, 4, 2, 8]</code> wird mit Bubble Sort aufsteigend sortiert. Wie sieht es nach dem <b>ersten vollständigen Durchlauf</b> aus? (Format: 1,4,2,5,8)</p>', answer: ['1,4,2,5,8', '1, 4, 2, 5, 8', '[1,4,2,5,8]'], explain: '<p>5↔1 → [1,5,4,2,8], 5↔4 → [1,4,5,2,8], 5↔2 → [1,4,2,5,8], 5&lt;8 bleibt.</p>' },
    { type: 'number', q: '<p>Wie viele Vergleiche benötigt die binäre Suche <b>höchstens</b>, um in einem sortierten Array mit 1.000 Elementen ein Element zu finden (oder festzustellen, dass es fehlt)?</p>', answer: 10, explain: '<p>2¹⁰ = 1024 ≥ 1000 → höchstens <b>10</b> Halbierungen.</p>' },
    { type: 'match', q: '<p>Ordne die Laufzeitkomplexität zu.</p>', pairs: [['Zugriff auf ein Array-Element über den Index', 'O(1)'], ['Binäre Suche in sortiertem Array', 'O(log n)'], ['Lineare Suche', 'O(n)'], ['Mergesort', 'O(n · log n)'], ['Bubble Sort (Worst Case)', 'O(n²)']] },
    { type: 'code', pts: 10, q: '<p>Implementiere <code>bubbleSort(a)</code>, das ein Zahlen-Array <b>aufsteigend</b> sortiert und zurückgibt (ohne <code>sort()</code>).</p>', starter: 'function bubbleSort(a) {\n    \n    return a;\n}',
      tests: [{ expr: 'bubbleSort([5, 1, 4, 2, 8])', expect: [1, 2, 4, 5, 8] }, { expr: 'bubbleSort([3, 3, 1])', expect: [1, 3, 3] }, { expr: 'bubbleSort([])', expect: [] }, { expr: 'bubbleSort([9, 7, 5, 3, 1, 0])', expect: [0, 1, 3, 5, 7, 9] }],
      pseudo: 'FUNKTION bubbleSort(a : Integer[]) : Integer[]\n   n ← a.laenge\n   FÜR i VON 0 BIS n - 2\n      FÜR j VON 0 BIS n - 2 - i\n         WENN a[j] > a[j+1] DANN\n            temp ← a[j]\n            a[j] ← a[j+1]\n            a[j+1] ← temp\n         ENDE WENN\n      ENDE FÜR\n   ENDE FÜR\n   RÜCKGABE a\nENDE FUNKTION',
      solutionJs: 'function bubbleSort(a) {\n    for (let i = 0; i < a.length - 1; i++) {\n        for (let j = 0; j < a.length - 1 - i; j++) {\n            if (a[j] > a[j + 1]) { const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }\n        }\n    }\n    return a;\n}' },
    { type: 'code', pts: 8, q: '<p>Implementiere die <b>binäre Suche</b> <code>binaerSuchen(a, x)</code> auf einem aufsteigend sortierten Array. Rückgabe: Index von <code>x</code> oder <code>-1</code>.</p>', starter: 'function binaerSuchen(a, x) {\n    \n}',
      tests: [{ expr: 'binaerSuchen([2, 5, 8, 12, 16, 23, 38], 23)', expect: 5 }, { expr: 'binaerSuchen([2, 5, 8, 12, 16, 23, 38], 2)', expect: 0 }, { expr: 'binaerSuchen([2, 5, 8, 12, 16, 23, 38], 7)', expect: -1 }, { expr: 'binaerSuchen([], 1)', expect: -1 }],
      pseudo: 'FUNKTION binaerSuchen(a : Integer[], x : Integer) : Integer\n   links ← 0; rechts ← a.laenge - 1\n   SOLANGE links <= rechts\n      mitte ← (links + rechts) DIV 2\n      WENN a[mitte] = x DANN RÜCKGABE mitte\n      WENN a[mitte] < x DANN links ← mitte + 1\n      SONST rechts ← mitte - 1\n   ENDE SOLANGE\n   RÜCKGABE -1',
      solutionJs: 'function binaerSuchen(a, x) {\n    let l = 0, r = a.length - 1;\n    while (l <= r) {\n        const m = Math.floor((l + r) / 2);\n        if (a[m] === x) return m;\n        if (a[m] < x) l = m + 1; else r = m - 1;\n    }\n    return -1;\n}' },
    { type: 'code', pts: 6, q: '<p>Schreibe eine <b>rekursive</b> Funktion <code>quersumme(n)</code> für natürliche Zahlen (z. B. 4711 → 13).</p>', starter: 'function quersumme(n) {\n    \n}',
      tests: [{ expr: 'quersumme(4711)', expect: 13 }, { expr: 'quersumme(0)', expect: 0 }, { expr: 'quersumme(99999)', expect: 45 }],
      pseudo: 'FUNKTION quersumme(n : Integer) : Integer\n   WENN n < 10 DANN RÜCKGABE n          // Abbruchbedingung\n   RÜCKGABE (n MOD 10) + quersumme(n DIV 10)\nENDE FUNKTION',
      solutionJs: 'function quersumme(n) {\n    if (n < 10) return n;\n    return (n % 10) + quersumme(Math.floor(n / 10));\n}' },
    { type: 'mc', q: '<p>Was passiert bei einer rekursiven Funktion <b>ohne</b> Abbruchbedingung?</p>', options: ['Sie läuft genau einmal.', 'Sie ruft sich endlos auf, bis der Aufruf-Stack überläuft (Stack Overflow).', 'Der Compiler ergänzt automatisch eine Abbruchbedingung.', 'Sie gibt immer 0 zurück.', 'Sie wird automatisch in eine Schleife umgewandelt.'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'oop', area: 'algorithmen', icon: '🏗️',
  title: 'OOP & UML-Klassendiagramm',
  summary: 'Klassen, Kapselung, Vererbung, abstrakte Klassen, Interfaces, Polymorphie, Beziehungen und Klassendiagramm-Syntax.',
  explain: `
<h2>Grundbegriffe</h2>
<dl class="terms"><dt>Klasse / Objekt</dt><dd>Bauplan mit Attributen und Methoden / konkrete Instanz der Klasse (<code>new</code>).</dd>
<dt>Konstruktor</dt><dd>Spezielle Methode, die beim Erzeugen aufgerufen wird und Attribute initialisiert (gleicher Name wie die Klasse, kein Rückgabetyp).</dd>
<dt>Kapselung</dt><dd>Attribute <code>private</code>, Zugriff nur über öffentliche Methoden (Getter/Setter) → Schutz vor ungültigen Zuständen.</dd>
<dt>Vererbung</dt><dd>Unterklasse übernimmt Attribute/Methoden der Oberklasse und erweitert/überschreibt sie („ist-ein“-Beziehung).</dd>
<dt>Abstrakte Klasse</dt><dd>Kann <b>nicht instanziiert</b> werden, kann abstrakte Methoden (ohne Rumpf) <b>und</b> implementierte Methoden, Attribute und Konstruktoren haben. Eine Klasse kann nur von einer Klasse erben (Java).</dd>
<dt>Interface</dt><dd>Definiert nur Methodensignaturen (Vertrag), keine Attribute mit Zustand. Eine Klasse kann <b>mehrere</b> Interfaces implementieren.</dd>
<dt>Polymorphie</dt><dd>Ein Aufruf über eine Referenz der Oberklasse führt zur Laufzeit die Methode der <b>tatsächlichen</b> Unterklasse aus (<b>dynamische / späte Bindung</b>, durch Überschreiben). Beispiel: <code>for (Aufgabe a : aufgaben) a.heuteAusfuehrbar()</code>.</dd>
<dt>Überladen vs. Überschreiben</dt><dd>Überladen = gleicher Name, andere Parameter (in derselben Klasse). Überschreiben = gleiche Signatur in der Unterklasse neu implementiert.</dd></dl>
<h2>Klassendiagramm-Syntax</h2>
<pre><code>Sichtbarkeit name : Typ                         - preis : double
Sichtbarkeit methode(param : Typ) : Rückgabe    + getPreis() : double
+ public   - private   # protected   ~ package   unterstrichen = static</code></pre>
<div class="uml-row">
<div class="uml-class abstract"><div>Aufgabe<span class="stereo">{abstract}</span></div><div>- beschreibung : String\n- mitarbeiterAnzahl : int</div><div>+ Aufgabe(b : String, m : int)\n+ aufgabeBeschreiben() : String\n+ heuteAusfuehrbar() : boolean {abstract}</div></div>
<div class="uml-class"><div>AufgabeFixTermin</div><div>- termin : Date</div><div>+ heuteAusfuehrbar() : boolean</div></div>
<div class="uml-class"><div>AufgabeWetter</div><div>- voraussetzung : Wetter</div><div>+ heuteAusfuehrbar() : boolean</div></div></div>
<p class="small muted" style="text-align:center">AufgabeFixTermin ──▷ Aufgabe, AufgabeWetter ──▷ Aufgabe (Vererbung: durchgezogene Linie, leeres Dreieck)</p>
<h2>Beziehungen</h2>
<div class="table-wrap"><table><tr><th>Beziehung</th><th>Notation</th><th>Bedeutung</th></tr>
<tr><td>Assoziation</td><td>Linie (ggf. Pfeil = gerichtet)</td><td>„kennt“ – Objekte stehen in Beziehung</td></tr>
<tr><td>Aggregation</td><td>leere Raute am Ganzen ◇──</td><td>„hat“ – Teil kann ohne Ganzes existieren (Verein – Mitglied)</td></tr>
<tr><td>Komposition</td><td>gefüllte Raute am Ganzen ◆──</td><td>„besteht aus“ – Teil existiert nur mit dem Ganzen (Bestellung – Bestellposition)</td></tr>
<tr><td>Vererbung</td><td>durchgezogene Linie, leeres Dreieck ──▷</td><td>„ist ein“</td></tr>
<tr><td>Realisierung</td><td>gestrichelte Linie, leeres Dreieck - - ▷</td><td>Klasse implementiert Interface</td></tr>
<tr><td>Multiplizität</td><td><code>1</code>, <code>0..1</code>, <code>*</code>, <code>1..*</code></td><td>Wie viele Objekte beteiligt sind</td></tr></table></div>
<div class="box exam"><span class="box-title">Klassendiagramm in der Prüfung</span><ul><li>Für jede Anforderung im Text: Attribut <b>mit Typ</b>, Methode <b>mit Parametern und Rückgabetyp</b>, Sichtbarkeit.</li><li>„wird beim Anlegen festgelegt“ → Konstruktor-Parameter; „kann abgefragt werden“ → Getter, aber kein Setter.</li><li>Listen als <code>- positionen : List&lt;Bestellposition&gt;</code> plus Beziehung (oft Komposition) zur Teilklasse.</li><li>„später weitere Aufgabenarten einfach hinzufügen“ → abstrakte Oberklasse/Interface + Polymorphie.</li></ul></div>`,
  exercises: [
    { type: 'match', q: '<p>Ordne die UML-Sichtbarkeiten zu.</p>', pairs: [['+', 'public'], ['-', 'private'], ['#', 'protected'], ['~', 'package']] },
    { type: 'text', q: '<p>Die Methode <code>alleAusfuehrbaren()</code> ruft für jedes Element einer <code>List&lt;Wartungsauftrag&gt;</code> die Methode <code>istFaellig()</code> auf. Erst zur Laufzeit wird entschieden, welche konkrete Implementierung (z. B. <code>AuftragNachDatum</code>, <code>AuftragNachKilometer</code>) ausgeführt wird. <b>Nennen und erklären</b> Sie den Mechanismus. <span class="muted">(4 Punkte)</span></p>', keywords: [['Polymorphie'], ['dynamische Bindung', 'späte Bindung', 'late binding', 'Laufzeit'], ['überschreib', 'override'], ['Oberklasse', 'abstrakt', 'Basisklasse']],
      solution: '<p><b>Polymorphie</b> mit <b>dynamischer (später) Bindung</b>: Die Unterklassen überschreiben die (abstrakte) Methode <code>istFaellig()</code> der Oberklasse. Die Liste enthält Referenzen vom Typ der Oberklasse; beim Aufruf wird zur Laufzeit anhand des tatsächlichen Objekttyps die passende überschriebene Methode ausgeführt.</p>' },
    { type: 'text', q: '<p>Erläutern Sie <b>zwei Merkmale</b> einer abstrakten Klasse im Vergleich zu Interfaces und gewöhnlichen Klassen. <span class="muted">(6 Punkte)</span></p>', keywords: [['instanzi', 'Objekt', 'new'], ['abstrakte Methode', 'ohne Rumpf', 'ohne Implementierung'], ['Attribut', 'Konstruktor', 'implementiert'], ['mehrere', 'Mehrfach', 'eine Oberklasse']],
      solution: '<ul><li>Von einer abstrakten Klasse können – anders als von einer gewöhnlichen Klasse – <b>keine Objekte erzeugt</b> werden; sie dient als Oberklasse.</li><li>Sie kann <b>abstrakte Methoden</b> (nur Signatur) enthalten, die Unterklassen implementieren müssen – anders als eine gewöhnliche Klasse.</li><li>Im Gegensatz zum Interface kann sie <b>Attribute, Konstruktoren und bereits implementierte Methoden</b> besitzen.</li><li>Eine Klasse kann nur von <b>einer</b> (abstrakten) Klasse erben, aber <b>mehrere</b> Interfaces implementieren.</li></ul>' },
    { type: 'mc', q: '<p>Eine Bestellung „besteht aus“ Bestellpositionen; wird die Bestellung gelöscht, existieren auch die Positionen nicht mehr. Welche Beziehung passt?</p>', options: ['Assoziation', 'Aggregation', 'Komposition', 'Vererbung', 'Realisierung'], correct: [2] },
    { type: 'diagram', pts: 13, q: `<p>Erstelle ein Klassendiagramm (Attribute, Methoden mit vollständiger Signatur, Sichtbarkeiten, Beziehungen) für folgende Anforderungen einer <b>Ticketverwaltung</b>:</p><ul>
      <li>Ein <b>Ticket</b> hat eine Ticketnummer (Text) und einen Grundpreis (Kommazahl). Beides wird beim Anlegen festgelegt und kann abgefragt werden.</li>
      <li>Es gibt <b>Stehplatztickets</b> und <b>Sitzplatztickets</b>. Sitzplatztickets haben zusätzlich Reihe und Platz (ganze Zahlen).</li>
      <li>Jede Ticketart berechnet ihren Endpreis mit einer eigenen Methode <code>berechnePreis</code>; weitere Ticketarten sollen später leicht ergänzt werden können. Es soll keine Objekte der Klasse Ticket selbst geben.</li>
      <li>Eine <b>Veranstaltung</b> hat einen Titel und verwaltet eine Liste ihrer Tickets. Mit <code>ticketHinzufuegen</code> kann ein Ticket ergänzt werden; <code>einnahmen</code> liefert die Summe aller Endpreise.</li></ul>`,
      diagram: { kind: 'class', classes: [
        { name: 'Veranstaltung', attrs: ['- titel : String', '- tickets : List<Ticket>'], ops: ['+ Veranstaltung(titel : String)', '+ ticketHinzufuegen(t : Ticket) : void', '+ einnahmen() : double'] },
        { name: 'Ticket', stereo: 'abstract', attrs: ['- nummer : String', '- grundpreis : double'], ops: ['+ Ticket(nummer : String, grundpreis : double)', '+ getNummer() : String', '+ getGrundpreis() : double', '+ berechnePreis() : double {abstract}'] },
        { name: 'Stehplatzticket', attrs: [], ops: ['+ Stehplatzticket(nummer : String, grundpreis : double)', '+ berechnePreis() : double'] },
        { name: 'Sitzplatzticket', attrs: ['- reihe : int', '- platz : int'], ops: ['+ Sitzplatzticket(nummer : String, grundpreis : double, reihe : int, platz : int)', '+ berechnePreis() : double'] }],
        rels: ['Veranstaltung ◇──── Ticket   (Aggregation, 1 zu 0..*)', 'Stehplatzticket ───▷ Ticket   ·   Sitzplatzticket ───▷ Ticket   (Vererbung)'] },
      criteria: ['Ticket ist abstrakt, berechnePreis() abstrakt', 'Attribute private mit Datentypen', 'Konstruktoren mit passenden Parametern, Getter ohne Setter', 'Beide Unterklassen erben von Ticket und überschreiben berechnePreis()', 'Sitzplatzticket hat reihe und platz', 'Veranstaltung mit Liste, ticketHinzufuegen(t : Ticket) : void und einnahmen() : double', 'Beziehung Veranstaltung – Ticket eingezeichnet'] },
    { type: 'text', q: '<p>Schreiben Sie in Pseudocode den <b>Konstruktor</b> der Klasse <code>Veranstaltung</code> (Attribute <code>titel : String</code>, <code>tickets : List&lt;Ticket&gt;</code>). Der Konstruktor legt eine leere Ticketliste an. <span class="muted">(2 Punkte)</span></p>', keywords: [['this.titel', 'titel ='], ['new List', 'neue Liste']],
      solution: '<pre><code>public Veranstaltung(String titel) {\n   this.titel = titel\n   this.tickets = new List&lt;Ticket&gt;()\n}</code></pre>' },
    { type: 'code', pts: 8, q: '<p>Gegeben sind die Klassen rechts (abstrakte Klasse <code>Wartungsauftrag</code> mit Unterklassen). Entwickle <code>faelligeAuftraege(auftraege, heute)</code>, die eine <code>List&lt;String&gt;</code> mit <code>beschreiben()</code> aller heute fälligen Aufträge liefert. Nutze Polymorphie!</p>',
      given: AP2_GIVEN_BASE + `
abstract class Wartungsauftrag  beschreiben() : String, istFaellig(heute : Datum) : boolean {abstract}
class AuftragNachDatum       extends Wartungsauftrag   // fällig, wenn heute == termin
class AuftragNachKilometer   extends Wartungsauftrag   // fällig, wenn kmStand >= grenze`,
      prelude: AP2_PRELUDE_BASE + `
class Wartungsauftrag { constructor(b, m) { this.b = b; this.m = m; } beschreiben() { return this.b + ' (' + this.m + ' MA)'; } istFaellig(heute) { throw new Error('abstrakt'); } }
class AuftragNachDatum extends Wartungsauftrag { constructor(b, m, t) { super(b, m); this.t = D(t); } istFaellig(heute) { return this.t.equals(heute); } }
class AuftragNachKilometer extends Wartungsauftrag { constructor(b, m, km, g) { super(b, m); this.km = km; this.g = g; } istFaellig(heute) { return this.km >= this.g; } }
const auftraege = () => new List([new AuftragNachDatum('TÜV Transporter', 1, '2027-03-10'), new AuftragNachKilometer('Ölwechsel Kleinwagen', 1, 30500, 30000), new AuftragNachDatum('Reifenwechsel', 2, '2027-04-01'), new AuftragNachKilometer('Inspektion E-Auto', 1, 12000, 15000)]);
`,
      starter: 'function faelligeAuftraege(auftraege, heute) {\n    const ergebnis = new List();\n    \n    return ergebnis;\n}',
      tests: [
        { label: 'am 10.03.2027', expr: 'arr(faelligeAuftraege(auftraege(), D("2027-03-10")))', expect: ['TÜV Transporter (1 MA)', 'Ölwechsel Kleinwagen (1 MA)'] },
        { label: 'am 01.04.2027', expr: 'arr(faelligeAuftraege(auftraege(), D("2027-04-01")))', expect: ['Ölwechsel Kleinwagen (1 MA)', 'Reifenwechsel (2 MA)'] }],
      pseudo: 'List<String> faelligeAuftraege(List<Wartungsauftrag> auftraege, Datum heute) {\n   List<String> ergebnis = new List<String>()\n   for (Wartungsauftrag a : auftraege) {\n      if (a.istFaellig(heute)) {        // dynamische Bindung\n         ergebnis.add(a.beschreiben())\n      }\n   }\n   return ergebnis\n}',
      solutionJs: 'function faelligeAuftraege(auftraege, heute) {\n    const ergebnis = new List();\n    for (const a of auftraege) if (a.istFaellig(heute)) ergebnis.add(a.beschreiben());\n    return ergebnis;\n}' },
    { type: 'mc', q: '<p>Welche Aussage zum <b>Überladen</b> einer Methode ist richtig?</p>', options: ['Die Unterklasse implementiert eine Methode mit identischer Signatur neu.', 'Mehrere Methoden mit gleichem Namen, aber unterschiedlicher Parameterliste.', 'Eine Methode ruft sich selbst auf.', 'Eine Methode wird als abstract deklariert.', 'Eine Methode hat zu viele Parameter.'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'testen', area: 'algorithmen', icon: '🧪',
  title: 'Softwaretest & Fehlersuche',
  summary: 'Teststufen, Black-/White-Box, Äquivalenzklassen, Grenzwerte, Überdeckungsmaße, Testprotokolle, logische Fehler finden.',
  explain: `
<h2>Teststufen</h2>
<p><b>Modul-/Unittest</b> (einzelne Methode/Klasse, Entwickler) → <b>Integrationstest</b> (Zusammenspiel von Komponenten/Schnittstellen) → <b>Systemtest</b> (Gesamtsystem gegen Anforderungen) → <b>Abnahmetest</b> (durch den Kunden). Dazu: <b>Regressionstest</b> (nach Änderungen erneut testen), Last-/Performancetest, Usability-Test.</p>
<h2>Black-Box vs. White-Box</h2>
<div class="table-wrap"><table><tr><th>Black-Box</th><th>White-Box</th></tr>
<tr><td>Quellcode <b>unbekannt</b>; Testfälle aus der <b>Spezifikation</b> (Ein-/Ausgaben)</td><td>Quellcode <b>bekannt</b>; Testfälle aus der <b>Programmstruktur</b> (Anweisungen, Zweige, Pfade)</td></tr>
<tr><td>Äquivalenzklassen, Grenzwertanalyse, Entscheidungstabellen</td><td>Überdeckungstests (Coverage)</td></tr></table></div>
<h3>Äquivalenzklassen &amp; Grenzwerte</h3>
<p>Eingabebereiche, die sich gleich verhalten, bilden eine Klasse – ein Repräsentant genügt. Zusätzlich die <b>Grenzen</b> testen (Fehler passieren oft bei <code>&lt;</code> vs. <code>&lt;=</code>). Beispiel „Dateigröße 3 KB bis 10.000 KB gültig“: gültig 3, 500, 10000 · ungültig 2, 10001, −1.</p>
<h3>Überdeckungsmaße (White-Box)</h3>
<ul><li><b>Anweisungsüberdeckung (C0):</b> jede Anweisung mind. einmal ausgeführt</li>
<li><b>Zweigüberdeckung (C1):</b> jeder Zweig (jedes if: true <b>und</b> false) mind. einmal – fordert mehr als C0, Standard für kritische Software</li>
<li><b>Bedingungsüberdeckung:</b> jede Teilbedingung einmal true/false</li>
<li><b>Pfadüberdeckung (C2):</b> alle möglichen Pfade – bei Schleifen oft unmöglich</li></ul>
<h2>Testprotokoll</h2>
<p>Spalten: Testfall-Nr. · Eingabedaten · <b>erwartetes Ergebnis</b> (aus der Anforderung!) · <b>tatsächliches Ergebnis</b> (aus dem Code!) · bestanden ja/nein. Bei Aufgaben mit fehlerhaftem Code: erwartet ≠ tatsächlich zeigt den Fehler.</p>
<h2>Robuster Code</h2>
<p>Eingaben validieren (null, leer, nur Leerzeichen → <code>trim()</code>), Ausnahmen (Exceptions) gezielt behandeln, sinnvolle Fehlermeldungen/Logging, Standardwerte nutzen (z. B. Standarddosierung, wenn Arztvorgabe leer).</p>`,
  exercises: [
    { type: 'match', q: `<p>Anforderung: <code>istPasswortGueltig(pw)</code> liefert <b>false</b>, wenn das Passwort kürzer als 8 oder länger als 64 Zeichen ist, auf der Sperrliste {"passwort1", "12345678"} steht oder <b>keine Ziffer</b> enthält – sonst true. Ordne jedem Testfall das <b>erwartete</b> Ergebnis zu.</p>`,
      options: ['true', 'false'], pairs: [['TF1: "abc1"', 'false'], ['TF2: "sommer2027"', 'true'], ['TF3: "12345678"', 'false'], ['TF4: "sonnenschein"', 'false'], ['TF5: 65 Zeichen inkl. Ziffer', 'false'], ['TF6: "Fahrrad8Tour"', 'true']] },
    { type: 'match', q: `<p>So wurde <code>istPasswortGueltig</code> implementiert:</p><pre><code> 1 boolean istPasswortGueltig(String pw) {
 2    if (pw.length() &lt; 8 &amp;&amp; pw.length() &gt; 64) {
 3       return false;
 4    }
 5    for (String v : SPERRLISTE) {      // {"passwort1", "12345678"}
 6       if (pw.equals(v)) {
 7          return true;
 8       }
 9    }
10    boolean hatZiffer = false;
11    for (char c : pw.toCharArray()) {
12       if (Character.isDigit(c)) { hatZiffer = true; }
13    }
14    return hatZiffer;
15 }</code></pre><p>Ordne jedem Testfall das <b>tatsächliche</b> Ergebnis dieses Codes zu.</p>`,
      options: ['true', 'false'], pairs: [['TF1: "abc1"', 'true'], ['TF2: "sommer2027"', 'true'], ['TF3: "12345678"', 'true'], ['TF4: "sonnenschein"', 'false'], ['TF5: 65 Zeichen inkl. Ziffer', 'true'], ['TF6: "Fahrrad8Tour"', 'true']],
      explain: '<p>Zeile 2 kann nie wahr werden (eine Länge ist nicht gleichzeitig &lt; 8 und &gt; 64), Zeile 7 gibt bei gesperrten Passwörtern fälschlich true zurück.</p>' },
    { type: 'exact', q: '<p>In welchen <b>zwei Zeilen</b> des Codes aus der vorherigen Aufgabe stecken die logischen Fehler? (Format: 2,7)</p>', answer: ['2,7', '2, 7', '7,2', '2 und 7'], explain: '<p><b>Zeile 2:</b> <code>if (pw.length() &lt; 8 || pw.length() &gt; 64)</code> – ODER statt UND.<br><b>Zeile 7:</b> <code>return false;</code> statt <code>return true;</code></p>' },
    { type: 'text', q: '<p>Beschreiben Sie, was einen <b>Whitebox-Test</b> auszeichnet. <span class="muted">(2 Punkte)</span></p>', keywords: [['Quellcode', 'Code', 'Struktur'], ['bekannt', 'Einblick', 'kennt'], ['Überdeckung', 'Zweig', 'Anweisung', 'Pfad']],
      solution: '<p>Beim Whitebox-Test ist der <b>Quellcode bekannt</b>. Die Testfälle werden aus der <b>internen Programmstruktur</b> abgeleitet, z. B. so, dass alle Anweisungen bzw. alle Zweige mindestens einmal durchlaufen werden (Überdeckungstests).</p>' },
    { type: 'text', q: '<p>Für eine Methode zur Dosierungsberechnung von Medikamenten soll ein Überdeckungstest eingesetzt werden. Nennen Sie eine geeignete Art der Testüberdeckung und begründen Sie Ihre Wahl. <span class="muted">(2 Punkte)</span></p>', keywords: [['Zweig', 'C1', 'Pfad', 'Bedingung'], ['kritisch', 'Patient', 'Sicherheit', 'alle Fälle']],
      solution: '<p><b>Zweigüberdeckung (C1)</b> (oder strenger: Bedingungs-/Pfadüberdeckung): Jeder Zweig jeder Verzweigung wird mindestens einmal durchlaufen, also z. B. sowohl der Fall „Arzt hat Dosierung vorgegeben“ als auch „Standarddosierung verwenden“. Da Fehler die Patientensicherheit gefährden, reicht die schwächere Anweisungsüberdeckung nicht aus.</p>' },
    { type: 'mc', q: '<p>Gültige Bestellmengen liegen zwischen 1 und 99 (einschließlich). Welche Werte sind bei der <b>Grenzwertanalyse</b> am wichtigsten?</p>', options: ['50', '0, 1, 99, 100', '-1000, 1000', '1, 50, 99', 'Nur 100'], correct: [1] },
    { type: 'match', q: '<p>Ordne die Teststufe zu.</p>', pairs: [['Ein Entwickler testet eine einzelne Methode automatisiert mit JUnit.', 'Modultest / Unittest'], ['Das Zusammenspiel zwischen Webshop und Zahlungs-API wird getestet.', 'Integrationstest'], ['Das komplette System wird gegen das Pflichtenheft getestet.', 'Systemtest'], ['Der Kunde prüft, ob die Software seine Anforderungen erfüllt.', 'Abnahmetest'], ['Nach einem Bugfix werden alle bisherigen Tests erneut ausgeführt.', 'Regressionstest']] },
    { type: 'text', q: '<p>Ein Kollege fragt, wie das Programm reagieren soll, wenn ein Pflichtfeld (z. B. Hinweistext) <b>nur aus Leerzeichen</b> besteht. Beschreiben Sie eine geeignete Vorgehensweise. <span class="muted">(2 Punkte)</span></p>', keywords: [['trim', 'Leerzeichen entfernen'], ['leer', 'isBlank', 'isEmpty'], ['Standard', 'Fehlermeldung', 'Hinweis', 'Default']],
      solution: '<p>Eingabe vor der Prüfung mit <code>trim()</code> bereinigen bzw. mit <code>isBlank()</code> prüfen und wie einen <b>leeren Wert</b> behandeln: z. B. Standardwert verwenden oder eine verständliche Fehlermeldung ausgeben und die Eingabe erneut anfordern; ggf. protokollieren.</p>' },
  ],
},

// =====================================================================
{
  id: 'datenmodell', area: 'algorithmen', icon: '🗂️',
  title: 'ER-Modell, Relationenmodell & Normalisierung',
  summary: 'Entitäten, Beziehungen, Kardinalitäten, Chen- und Krähenfußnotation, Überführung in Tabellen, 1.–3. Normalform.',
  explain: `
<h2>ER-Modell (Chen-Notation)</h2>
<p><b>Entitätstyp</b> = Rechteck, <b>Beziehung</b> = Raute, <b>Attribut</b> = Ellipse, <b>Primärschlüssel</b> unterstrichen. Kardinalitäten: <b>1:1</b>, <b>1:n</b>, <b>n:m</b>. Beziehungen können eigene Attribute haben (z. B. „Dosis“ an „nimmt ein“).</p>
<h2>Überführung ins Relationenmodell</h2>
<ul><li>Jeder Entitätstyp → eigene Tabelle mit Primärschlüssel (PK)</li>
<li><b>1:n</b> → Fremdschlüssel (FK) auf der <b>n-Seite</b> (z. B. <code>Feld.Bodentyp_ID</code>)</li>
<li><b>n:m</b> → <b>Zwischentabelle</b> mit beiden FKs, zusammengesetzter PK aus beiden FKs (+ Beziehungsattribute). Wenn dieselbe Kombination mehrfach vorkommen kann (z. B. mehrere Einnahmen), braucht es ein weiteres Schlüsselattribut (Zeitpunkt oder eigene ID).</li>
<li><b>1:1</b> → FK in einer der beiden Tabellen (mit UNIQUE)</li>
<li>Wertelisten (Status, Funktion, Art) → eigene Tabelle + FK (vermeidet Redundanz)</li></ul>
<h3>Krähenfußnotation</h3>
<pre><code>──||──   genau eins (1)          ──o|──   null oder eins (0..1)
──|&lt;──   eins oder viele (1..n)  ──o&lt;──   null oder viele (0..n)
Kunde ||────o&lt; Bestellung   = Ein Kunde hat 0..n Bestellungen, jede Bestellung gehört zu genau einem Kunden</code></pre>
<h3>Beispiel</h3>
<p>Kunde bestellt Artikel (n:m), der vereinbarte Verkaufspreis muss gespeichert werden:</p>
<pre><code>Kunde(<u>KundeID</u>, Vorname, Nachname, Strasse, PLZ, Ort)
Bestellung(<u>BestellID</u>, ↑KundeID, Bestelldatum)
Bestellposition(<u>↑BestellID, ↑ArtikelID</u>, Menge, Verkaufspreis)
Artikel(<u>ArtikelID</u>, Bezeichnung, Listenpreis)</code></pre>
<p>(↑ = Fremdschlüssel). Kein künstlicher <code>PositionID</code> nötig, wenn der zusammengesetzte Schlüssel eindeutig ist.</p>
<h2>Normalformen</h2>
<dl class="terms"><dt>1. NF</dt><dd>Alle Attribute sind <b>atomar</b> (keine Listen/Mehrfachwerte in einer Zelle, z. B. „Name“ in Vor- und Nachname trennen, keine Telefonnummern-Liste).</dd>
<dt>2. NF</dt><dd>1. NF + jedes Nicht-Schlüsselattribut hängt vom <b>gesamten</b> Primärschlüssel ab (relevant bei zusammengesetzten Schlüsseln; keine Teilabhängigkeit).</dd>
<dt>3. NF</dt><dd>2. NF + <b>keine transitiven Abhängigkeiten</b>: Nicht-Schlüsselattribute hängen nicht von anderen Nicht-Schlüsselattributen ab (z. B. PLZ → Ort, AbteilungsNr → Abteilungsname).</dd></dl>
<p><b>Anomalien</b> bei nicht normalisierten Tabellen: Einfüge-, Änderungs- und Löschanomalie (Redundanz → Inkonsistenz).</p>`,
  exercises: [
    { type: 'mc', q: '<p>Zwischen <b>Kurs</b> und <b>Teilnehmer</b> besteht eine <b>n:m</b>-Beziehung. Wie wird sie im Relationenmodell umgesetzt?</p>', options: ['Fremdschlüssel in Kurs', 'Fremdschlüssel in Teilnehmer', 'Zwischentabelle mit den Fremdschlüsseln beider Tabellen', 'Beide Tabellen zusammenlegen', 'Gar nicht, n:m ist nicht erlaubt'], correct: [2] },
    { type: 'match', q: '<p>Ordne die Krähenfuß-Symbole zu.</p>', pairs: [['──||──', 'genau eins'], ['──o|──', 'null oder eins'], ['──|<──', 'eins oder viele'], ['──o<──', 'null oder viele']] },
    { type: 'match', q: '<p>Welche Normalform wird verletzt?</p>', pairs: [['Spalte „Telefonnummern“ enthält „0341-123, 0176-555“', '1. NF'], ['Tabelle Kursbelegung(<u>KursID, TeilnehmerID</u>, Kursname, Note): Kursname hängt nur von KursID ab', '2. NF'], ['Tabelle Mitarbeiter(<u>MA_ID</u>, Name, AbtNr, AbtName)', '3. NF']], options: ['1. NF', '2. NF', '3. NF'] },
    { type: 'number', q: `<p>Eine Tanzschule speichert: <b>Kurse</b> (Name, Niveau), <b>Trainer</b> (Name) – jeder Kurs hat genau einen Trainer, ein Trainer leitet mehrere Kurse –, <b>Teilnehmer</b> (Name, E-Mail), die mehrere Kurse belegen können (mit Anmeldedatum), und <b>Räume</b>, in denen Kurse stattfinden (ein Kurs hat einen festen Raum). Wie viele Tabellen hat das Modell in 3. NF mindestens?</p>`, answer: 5, explain: '<p>Kurs, Trainer, Teilnehmer, Raum + Zwischentabelle <b>Belegung(KursID, TeilnehmerID, Anmeldedatum)</b> = <b>5</b>. Trainer und Raum per FK in Kurs.</p>' },
    { type: 'diagram', pts: 20, q: `<p><b>Fahrradverleih:</b> Überführe in ein relationales Modell (3. NF) mit PK, FK und Kardinalitäten:</p><ul>
      <li>Fahrräder (Rahmennummer, Modell, Typ) stehen an genau einer Station (Name, Adresse); an einer Station stehen viele Fahrräder.</li>
      <li>Kunden (Name, E-Mail) leihen Fahrräder aus; gespeichert werden Startzeit, Endzeit, Startstation und Zielstation jeder Ausleihe.</li>
      <li>Jedes Fahrrad hat einen Status (z. B. „verfügbar“, „defekt“); die möglichen Status sollen unabhängig von Fahrrädern gespeichert werden.</li></ul>`,
      diagram: { kind: 'html', html: `<div class="table-wrap"><table>
        <tr><th>Tabelle</th><th>Attribute (PK unterstrichen, ↑ = FK)</th></tr>
        <tr><td>Station</td><td><u>StationID</u>, Name, Strasse, PLZ, Ort</td></tr>
        <tr><td>Status</td><td><u>StatusID</u>, Bezeichnung</td></tr>
        <tr><td>Fahrrad</td><td><u>FahrradID</u>, Rahmennummer, Modell, Typ, ↑StationID, ↑StatusID</td></tr>
        <tr><td>Kunde</td><td><u>KundeID</u>, Vorname, Nachname, Email</td></tr>
        <tr><td>Ausleihe</td><td><u>AusleiheID</u>, ↑KundeID, ↑FahrradID, Startzeit, Endzeit, ↑StartStationID, ↑ZielStationID</td></tr></table></div>
        <p>Kardinalitäten: Station 1 : n Fahrrad · Status 1 : n Fahrrad · Kunde 1 : n Ausleihe · Fahrrad 1 : n Ausleihe · Station 1 : n Ausleihe (zweimal: Start und Ziel). Alternative PK für Ausleihe: (FahrradID, Startzeit).</p>` },
      criteria: ['Alle Tabellen vorhanden (Station, Status, Fahrrad, Kunde, Ausleihe)', 'Jede Tabelle hat einen Primärschlüssel', 'Fremdschlüssel StationID und StatusID in Fahrrad', 'Ausleihe als Beziehungstabelle mit FKs zu Kunde und Fahrrad plus Start/Ende', 'Start- und Zielstation als zwei FKs auf Station', 'Kardinalitäten angegeben', 'Atomare Attribute (z. B. Adresse aufgeteilt, Name getrennt)'] },
    { type: 'mc', q: '<p>Welche Anomalie entsteht, wenn in einer nicht normalisierten Tabelle der letzte Mitarbeiter einer Abteilung gelöscht wird und damit auch der Abteilungsname verloren geht?</p>', options: ['Einfügeanomalie', 'Änderungsanomalie', 'Löschanomalie', 'Transitivitätsanomalie', 'Redundanzanomalie'], correct: [2] },
    { type: 'mc', q: '<p>Für jede Einnahme eines Medikaments werden Dosis und Einnahmezeitpunkt gespeichert; ein Patient nimmt dasselbe Medikament mehrmals ein. Welcher Primärschlüssel ist für die Tabelle <code>Einnahme</code> geeignet?</p>', options: ['(PatientID, MedikamentID)', '(PatientID, MedikamentID, Einnahmezeitpunkt) oder eine eigene EinnahmeID', 'nur MedikamentID', 'nur Dosis', 'Es wird kein Primärschlüssel benötigt'], correct: [1], explain: '<p>(PatientID, MedikamentID) wäre bei mehreren Einnahmen nicht eindeutig.</p>' },
  ],
},

// =====================================================================
{
  id: 'sql-abfragen', area: 'algorithmen', icon: '🔍',
  title: 'SQL: Abfragen (SELECT, JOIN, GROUP BY)',
  summary: 'SELECT, WHERE, ORDER BY, JOIN, LEFT JOIN, Aggregatfunktionen, GROUP BY, HAVING, Unterabfragen – live im Browser ausführen.',
  explain: `
<h2>Grundgerüst</h2>
<pre><code>SELECT   [DISTINCT] spalten / Aggregatfunktionen [AS Alias]
FROM     tabelle1
[INNER | LEFT] JOIN tabelle2 ON tabelle1.fk = tabelle2.pk
WHERE    Bedingung für einzelne Zeilen
GROUP BY Gruppierungsspalten
HAVING   Bedingung für Gruppen (mit Aggregat)
ORDER BY spalte [ASC | DESC]</code></pre>
<p>Ausführungsreihenfolge (logisch): FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. Deshalb: <b>Aggregatbedingungen gehören in HAVING</b>, nicht in WHERE.</p>
<h2>JOINs</h2>
<ul><li><b>INNER JOIN</b>: nur Zeilen mit Partner in beiden Tabellen</li>
<li><b>LEFT JOIN</b>: <b>alle</b> Zeilen der linken Tabelle, auch ohne Partner (dann NULL) – nötig, wenn z. B. Kategorien mit 0 Produkten erscheinen sollen. Mit <code>COUNT(rechte.spalte)</code> zählen, nicht <code>COUNT(*)</code>!</li>
<li>Bedingungen für die rechte Tabelle bei LEFT JOIN in die <b>ON</b>-Klausel, sonst wird aus dem LEFT JOIN faktisch ein INNER JOIN.</li></ul>
<h2>Aggregatfunktionen</h2>
<p><code>COUNT(*)</code>, <code>COUNT(spalte)</code> (ohne NULL), <code>COUNT(DISTINCT spalte)</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>. Alle Spalten im SELECT, die nicht aggregiert sind, gehören ins <b>GROUP BY</b>.</p>
<h2>Unterabfragen</h2>
<pre><code>-- teuerstes Produkt
SELECT P_Name, P_Preis FROM Produkt WHERE P_Preis = (SELECT MAX(P_Preis) FROM Produkt);
-- Kunden ohne Bestellung
SELECT * FROM Kunde WHERE KD_ID NOT IN (SELECT B_KDID FROM Bestellung);
-- Durchschnitt über Gruppenergebnisse (Unterabfrage im FROM)
SELECT AVG(anzahl) FROM (SELECT COUNT(*) AS anzahl FROM Bestellung GROUP BY B_KDID) AS tbl;</code></pre>
<h2>NULL</h2><p>Vergleich immer mit <code>IS NULL</code> / <code>IS NOT NULL</code>, nie mit <code>= NULL</code>.</p>
<h2>Datum &amp; Alter</h2>
<p>In der Prüfung (Standard-SQL/MySQL): <code>YEAR(CURDATE()) - YEAR(GebDat)</code> oder <code>TIMESTAMPDIFF(YEAR, GebDat, CURDATE())</code>. Hier im Browser läuft <b>SQLite</b>: <code>CAST((julianday('2027-01-01') - julianday(GebDat)) / 365.25 AS INTEGER)</code>. Die Prüfer akzeptieren gängige Dialekte.</p>
<div class="box tip"><span class="box-title">Üben im Browser</span>Bei jeder SQL-Aufgabe kannst du die Tabellen aufklappen, beliebige Abfragen mit „Ausführen“ testen (Strg+Enter) und dann „Prüfen“ – dein Ergebnis wird mit dem der Musterlösung verglichen.</div>`,
  exercises: [
    { type: 'sql', dataset: 'hofladen', openSchema: true, pts: 3, q: '<p>Gib Name und Preis aller Produkte aus, die <b>nicht mehr vorrätig</b> sind (Bestand 0).</p>', solution: 'SELECT P_Name, P_Preis\nFROM Produkt\nWHERE P_Bestand = 0;' },
    { type: 'sql', dataset: 'hofladen', ordered: true, pts: 5, q: '<p>Liste alle Produkte mit <b>Kategoriename</b>, Produktname und Preis auf – absteigend nach Preis sortiert (bei gleichem Preis nach Produktname aufsteigend).</p>', solution: 'SELECT k.K_Name, p.P_Name, p.P_Preis\nFROM Produkt p\nJOIN Kategorie k ON p.P_KID = k.K_ID\nORDER BY p.P_Preis DESC, p.P_Name ASC;' },
    { type: 'sql', dataset: 'hofladen', pts: 6, q: '<p>Ermittle für <b>jede Kategorie</b> die Anzahl der Produkte – auch Kategorien ohne Produkte sollen mit <b>0</b> erscheinen. Spalten: Kategoriename, Anzahl.</p>', hint: 'LEFT JOIN und COUNT auf eine Spalte der rechten Tabelle.', solution: 'SELECT k.K_Name, COUNT(p.P_ID) AS Anzahl\nFROM Kategorie k\nLEFT JOIN Produkt p ON p.P_KID = k.K_ID\nGROUP BY k.K_ID, k.K_Name;' },
    { type: 'sql', dataset: 'hofladen', ordered: true, pts: 8, q: '<p>Gib KD_ID, Nachname, Vorname und die <b>Anzahl der Bestellungen</b> aller Kunden aus, die <b>mindestens zwei</b> Bestellungen aufgegeben haben – absteigend sortiert nach Anzahl.</p>', solution: 'SELECT k.KD_ID, k.KD_Nachname, k.KD_Vorname, COUNT(b.B_ID) AS Anzahl_Bestellungen\nFROM Kunde k\nJOIN Bestellung b ON b.B_KDID = k.KD_ID\nGROUP BY k.KD_ID, k.KD_Nachname, k.KD_Vorname\nHAVING COUNT(b.B_ID) >= 2\nORDER BY Anzahl_Bestellungen DESC;' },
    { type: 'sql', dataset: 'hofladen', pts: 6, q: '<p>Berechne für jede Bestellung den <b>Gesamtbetrag</b> (Summe aus Menge × Einzelpreis). Spalten: B_ID, Gesamtbetrag.</p>', solution: 'SELECT POS_BID AS B_ID, SUM(POS_Menge * POS_Einzelpreis) AS Gesamtbetrag\nFROM Position\nGROUP BY POS_BID;' },
    { type: 'sql', dataset: 'hofladen', pts: 5, q: '<p>Berechne die <b>durchschnittliche Anzahl an Bestellungen pro Kunde</b> (nur Kunden, die bestellt haben). Ergebnis: eine Zahl.</p>', hint: 'Erst je Kunde zählen (Unterabfrage im FROM), dann den Durchschnitt bilden.', solution: 'SELECT AVG(anzahl) AS Durchschnitt_Bestellungen_pro_Kunde\nFROM (SELECT B_KDID, COUNT(*) AS anzahl\n      FROM Bestellung\n      GROUP BY B_KDID) AS tbl;' },
    { type: 'sql', dataset: 'hofladen', pts: 4, q: '<p>Welche Kunden haben <b>noch nie</b> bestellt? Gib Vorname und Nachname aus.</p>', solution: 'SELECT KD_Vorname, KD_Nachname\nFROM Kunde\nWHERE KD_ID NOT IN (SELECT B_KDID FROM Bestellung);' },
    { type: 'sql', dataset: 'hofladen', pts: 6, q: '<p>Aus welchen <b>Orten</b> kommen Kunden, die mindestens ein Produkt der Kategorie „Milchprodukte“ gekauft haben? Jeder Ort nur einmal.</p>', solution: "SELECT DISTINCT k.KD_Ort\nFROM Kunde k\nJOIN Bestellung b ON b.B_KDID = k.KD_ID\nJOIN Position pos ON pos.POS_BID = b.B_ID\nJOIN Produkt p ON p.P_ID = pos.POS_PID\nJOIN Kategorie kat ON kat.K_ID = p.P_KID\nWHERE kat.K_Name = 'Milchprodukte';" },
    { type: 'sql', dataset: 'hofladen', pts: 4, q: '<p>Gib Name und Preis des <b>teuersten</b> Produkts aus (Unterabfrage).</p>', solution: 'SELECT P_Name, P_Preis\nFROM Produkt\nWHERE P_Preis = (SELECT MAX(P_Preis) FROM Produkt);' },
    { type: 'sql', dataset: 'fuhrpark', pts: 8, q: '<p>Erstelle für jeden <b>Fahrzeugtyp</b> eine Statistik über die <b>aktiven</b> Fahrzeuge (nicht ausgemustert): Typbezeichnung, Anzahl Fahrzeuge, höchster je gemessener Kilometerstand, ältestes Baujahr. Typen ohne aktive Fahrzeuge sollen mit 0 (bzw. NULL) erscheinen.</p>', hint: 'LEFT JOIN mit Zusatzbedingung im ON-Teil; COUNT(DISTINCT …), weil der Join mit Wartung Zeilen vervielfacht.',
      solution: 'SELECT t.T_Bez, COUNT(DISTINCT f.F_ID) AS AnzahlFahrzeuge,\n       MAX(w.W_Km) AS HoechsterKm, MIN(f.F_Baujahr) AS AeltestesBaujahr\nFROM Fahrzeugtyp t\nLEFT JOIN Fahrzeug f ON f.F_TID = t.T_ID AND f.F_Ausgemustert IS NULL\nLEFT JOIN Wartung w ON w.W_FID = f.F_ID\nGROUP BY t.T_ID, t.T_Bez;' },
    { type: 'mc', q: '<p>Warum ist <code>SELECT B_KDID, COUNT(*) FROM Bestellung WHERE COUNT(*) &gt; 2 GROUP BY B_KDID</code> falsch?</p>', options: ['COUNT(*) ist in SQL nicht erlaubt.', 'Aggregatbedingungen gehören in HAVING, da WHERE vor der Gruppierung ausgewertet wird.', 'GROUP BY muss vor WHERE stehen.', 'Es fehlt ORDER BY.', 'Es ist korrekt.'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'sql-dml', area: 'algorithmen', icon: '🛠️',
  title: 'SQL: DDL, DML & DCL',
  summary: 'CREATE/ALTER/DROP, INSERT, UPDATE, DELETE, INSERT INTO … SELECT (Archivieren), GRANT/REVOKE, CRUD-Zuordnung.',
  explain: `
<h2>Sprachbereiche</h2>
<div class="table-wrap"><table><tr><th>CRUD</th><th>DDL (Struktur)</th><th>DML (Daten)</th><th>DQL (Abfrage)</th></tr>
<tr><td>Create</td><td>CREATE (TABLE, DATABASE, INDEX)</td><td>INSERT</td><td>–</td></tr>
<tr><td>Read</td><td>–</td><td>–</td><td>SELECT</td></tr>
<tr><td>Update</td><td>ALTER</td><td>UPDATE</td><td>–</td></tr>
<tr><td>Delete</td><td>DROP (TRUNCATE)</td><td>DELETE</td><td>–</td></tr></table></div>
<p><b>DCL</b> (Data Control Language): <code>GRANT</code>, <code>REVOKE</code> – Rechte vergeben/entziehen. <b>TCL</b>: <code>COMMIT</code>, <code>ROLLBACK</code>.</p>
<h2>DDL</h2>
<pre><code>CREATE TABLE Aerzte (
   AID INTEGER NOT NULL,
   Nachname VARCHAR(50) NOT NULL,
   Fachgebiet VARCHAR(50),
   PRIMARY KEY (AID),
   FOREIGN KEY (AbtID) REFERENCES Abteilung(AbtID)
);
ALTER TABLE Aerzte ADD COLUMN Telefon VARCHAR(20);
ALTER TABLE Aerzte MODIFY COLUMN Email VARCHAR(80) NOT NULL;   -- MySQL
ALTER TABLE Aerzte ALTER COLUMN Email SET NOT NULL;            -- PostgreSQL
DROP TABLE Altdaten;</code></pre>
<h2>DML</h2>
<pre><code>INSERT INTO Kunde (KD_Vorname, KD_Nachname, KD_Ort) VALUES ('Lea', 'Kern', 'Jena');
UPDATE Produkt SET P_Preis = P_Preis * 1.05 WHERE P_KID = 2;
DELETE FROM Produkt WHERE P_Bestand = 0;
-- Archivieren: Daten aus einer Abfrage einfügen
INSERT INTO Archiv (A_ID, A_Typ, A_MaxKm)
SELECT f.F_ID, t.T_Bez, MAX(w.W_Km) FROM … GROUP BY …;</code></pre>
<div class="box warn"><span class="box-title">Achtung</span>UPDATE/DELETE <b>ohne WHERE</b> betrifft alle Zeilen! Beim Löschen abhängige Datensätze (Fremdschlüssel) <b>zuerst</b> löschen (Kindtabelle vor Elterntabelle) – oder <code>ON DELETE CASCADE</code>.</div>
<h3>Spalte nachträglich zum Pflichtfeld machen</h3>
<pre><code>UPDATE Aerzte SET Email = 'info@klinik.example' WHERE Email IS NULL;   -- erst Lücken füllen
ALTER TABLE Aerzte MODIFY Email VARCHAR(100) NOT NULL;                  -- dann NOT NULL setzen</code></pre>
<h2>DCL</h2>
<pre><code>GRANT INSERT, UPDATE, DELETE ON Notaufnahme.Verschreibungen TO 'mmuster';
REVOKE INSERT, UPDATE, DELETE ON Notaufnahme.Verschreibungen FROM 'skraus';
GRANT SELECT ON Notaufnahme.* TO 'auswertung';</code></pre>`,
  exercises: [
    { type: 'match', q: '<p>Ordne den CRUD-Operationen den passenden <b>DML</b>-Befehl zu.</p>', pairs: [['Create – Daten anlegen', 'INSERT'], ['Read – Daten lesen', 'SELECT'], ['Update – Daten ändern', 'UPDATE'], ['Delete – Daten löschen', 'DELETE']], explain: '<p>Streng genommen gehört SELECT zur DQL. DDL-Entsprechungen: CREATE, ALTER, DROP.</p>' },
    { type: 'match', q: '<p>Ordne den CRUD-Operationen den passenden <b>DDL</b>-Befehl zu.</p>', pairs: [['Create – Struktur anlegen', 'CREATE'], ['Update – Struktur ändern', 'ALTER'], ['Delete – Struktur löschen', 'DROP']], extra: ['INSERT', 'GRANT'] },
    { type: 'sql', dataset: 'hofladen', mode: 'state', checkTables: ['Kunde'], pts: 3, q: '<p>Füge die neue Kundin <b>Greta Sommer</b> aus <b>Dresden</b> mit der ID 7 und ohne E-Mail-Adresse hinzu.</p>', solution: "INSERT INTO Kunde (KD_ID, KD_Vorname, KD_Nachname, KD_Ort, KD_Email)\nVALUES (7, 'Greta', 'Sommer', 'Dresden', NULL);" },
    { type: 'sql', dataset: 'hofladen', mode: 'state', checkTables: ['Produkt'], pts: 4, q: '<p>Erhöhe die Preise aller Produkte der Kategorie <b>„Obst“</b> um <b>10 %</b>. Nutze eine Unterabfrage für die Kategorie-ID.</p>', solution: "UPDATE Produkt\nSET P_Preis = P_Preis * 1.10\nWHERE P_KID = (SELECT K_ID FROM Kategorie WHERE K_Name = 'Obst');" },
    { type: 'sql', dataset: 'hofladen', mode: 'state', checkTables: ['Kunde'], pts: 3, q: '<p>Alle Kunden ohne E-Mail-Adresse sollen die Adresse <code>info@hofladen.example</code> erhalten.</p>', solution: "UPDATE Kunde\nSET KD_Email = 'info@hofladen.example'\nWHERE KD_Email IS NULL;" },
    { type: 'sql', dataset: 'hofladen', mode: 'state', checkTables: ['Produkt'], pts: 5, q: '<p>Lösche alle Produkte, die <b>nicht vorrätig</b> sind <b>und</b> noch <b>nie bestellt</b> wurden.</p>', solution: 'DELETE FROM Produkt\nWHERE P_Bestand = 0\n  AND P_ID NOT IN (SELECT POS_PID FROM Position);' },
    { type: 'sql', dataset: 'fuhrpark', mode: 'state', checkTables: ['Archiv_Fahrzeug'], pts: 10, q: '<p>Archiviere alle <b>ausgemusterten</b> Fahrzeuge mit <b>einem</b> Befehl in <code>Archiv_Fahrzeug</code>: ID, Typbezeichnung (Text), Kennzeichen, Baujahr, Ausmusterungsdatum und den höchsten gemessenen Kilometerstand.</p>', hint: 'INSERT INTO … SELECT mit JOIN auf Fahrzeugtyp, LEFT JOIN auf Wartung, GROUP BY.',
      solution: 'INSERT INTO Archiv_Fahrzeug (A_FID, A_Typ, A_Kennzeichen, A_Baujahr, A_Ausgemustert, A_MaxKm)\nSELECT f.F_ID, t.T_Bez, f.F_Kennzeichen, f.F_Baujahr, f.F_Ausgemustert, MAX(w.W_Km)\nFROM Fahrzeug f\nJOIN Fahrzeugtyp t ON t.T_ID = f.F_TID\nLEFT JOIN Wartung w ON w.W_FID = f.F_ID\nWHERE f.F_Ausgemustert IS NOT NULL\nGROUP BY f.F_ID, t.T_Bez, f.F_Kennzeichen, f.F_Baujahr, f.F_Ausgemustert;' },
    { type: 'sql', dataset: 'fuhrpark', mode: 'state', checkTables: ['Wartung', 'Fahrzeug'], pts: 4, q: '<p>Entferne anschließend alle Daten der ausgemusterten Fahrzeuge aus den Tabellen <code>Wartung</code> und <code>Fahrzeug</code> (Reihenfolge beachten!).</p>', solution: 'DELETE FROM Wartung\nWHERE W_FID IN (SELECT F_ID FROM Fahrzeug WHERE F_Ausgemustert IS NOT NULL);\nDELETE FROM Fahrzeug\nWHERE F_Ausgemustert IS NOT NULL;' },
    { type: 'text', q: '<p>Dem bestehenden Datenbankbenutzer <code>lwagner</code> sollen <b>Schreibrechte</b> auf die Tabelle <code>Termine</code> der Datenbank <code>Praxis</code> gewährt werden; dem Benutzer <code>tkoch</code> sollen sie entzogen werden. Schreiben Sie beide SQL-Anweisungen. <span class="muted">(6 Punkte)</span></p>', keywords: [['GRANT'], ['REVOKE'], ['INSERT'], ['UPDATE'], ['DELETE']],
      solution: "<pre><code>GRANT INSERT, UPDATE, DELETE ON Praxis.Termine TO 'lwagner';\nREVOKE INSERT, UPDATE, DELETE ON Praxis.Termine FROM 'tkoch';</code></pre><p class=\"small muted\">GRANT … TO, REVOKE … FROM. „Schreibrechte“ = INSERT, UPDATE, DELETE.</p>" },
    { type: 'text', q: '<p>In der bereits gefüllten Tabelle <code>Mitarbeiter</code> soll die Spalte <code>Telefon</code> (VARCHAR(30)) zum <b>Pflichtfeld</b> werden. Fehlende Einträge sollen vorher mit „0000“ gefüllt werden. Schreiben Sie die Anweisungen. <span class="muted">(5 Punkte)</span></p>', keywords: [['UPDATE'], ['IS NULL'], ['ALTER TABLE'], ['NOT NULL']],
      solution: "<pre><code>UPDATE Mitarbeiter SET Telefon = '0000' WHERE Telefon IS NULL;\nALTER TABLE Mitarbeiter MODIFY Telefon VARCHAR(30) NOT NULL;</code></pre><p class=\"small muted\">Reihenfolge wichtig: Ohne vorheriges UPDATE schlägt NOT NULL wegen vorhandener NULL-Werte fehl.</p>" },
  ],
},

// =====================================================================
{
  id: 'speicher', area: 'algorithmen', icon: '💾',
  title: 'Speicherbedarf & Übertragungszeit',
  summary: 'Bit/Byte, dezimale vs. binäre Präfixe (MB/MiB, TB/TiB), Bild-, Video- und Audiogrößen, Übertragungsdauer berechnen.',
  explain: `
<h2>Einheiten</h2>
<p>1 Byte = 8 Bit. <b>Dezimal</b> (SI): kB = 10³, MB = 10⁶, GB = 10⁹, TB = 10¹² Byte. <b>Binär</b> (IEC): KiB = 2¹⁰ = 1024, MiB = 2²⁰, GiB = 2³⁰, TiB = 2⁴⁰ Byte.</p>
<div class="box warn"><span class="box-title">Achtung</span>Ist in TiB/GiB gefragt, durch <b>1024³ bzw. 1024⁴</b> teilen! Datenraten (Mbit/s) sind immer <b>dezimal</b> und in <b>Bit</b>.</div>
<h2>Formeln</h2>
<ul><li><b>Bild (unkomprimiert):</b> Pixel × Farbtiefe (Bit) ÷ 8 = Byte. 50 Megapixel = 50 · 10⁶ Pixel; 24 Bit = 3 Byte pro Pixel.</li>
<li><b>Video:</b> Breite × Höhe × Farbtiefe/8 × Bilder pro Sekunde × Sekunden</li>
<li><b>Audio:</b> Abtastrate × Bit/8 × Kanäle × Sekunden</li>
<li><b>Übertragungszeit</b> = Datenmenge in Bit ÷ Datenrate in Bit/s</li></ul>
<h3>Beispiel</h3>
<p>Wildkamera: 12 MP, 24 Bit Farbtiefe, 300 Bilder pro Tag, 365 Tage. Speicher in TiB?</p>
<pre><code>12.000.000 Pixel × 3 Byte = 36.000.000 Byte pro Bild
× 300 Bilder × 365 Tage   = 3.942.000.000.000 Byte
÷ 1024⁴ (1.099.511.627.776) ≈ 3,59 TiB</code></pre>
<div class="box exam"><span class="box-title">Prüfungstipp</span>Rechenweg <b>vollständig</b> angeben (gibt Teilpunkte), Einheiten mitschreiben, erst am Ende runden.</div>`,
  exercises: [
    { type: 'number', q: '<p>Eine Drohne fotografiert zweimal pro Woche je 400 Bilder im RAW-Format (40 Megapixel, 24 Bit Farbtiefe). Wie viel Speicher in <b>TiB</b> fällt in einem Jahr (52 Wochen) an? (2 Nachkommastellen)</p>', answer: 4.54, tol: 0.011, unit: 'TiB', digits: 2, explain: '<p>40·10⁶ · 3 Byte = 120·10⁶ Byte/Bild · 800 Bilder/Woche · 52 = 4,992·10¹² Byte ÷ 1024⁴ ≈ <b>4,54 TiB</b></p>' },
    { type: 'number', q: '<p>Ein unkomprimiertes Full-HD-Video (1920 × 1080, 24 Bit, 25 Bilder/s) dauert 10 Minuten. Wie groß ist es in <b>GiB</b>? (2 Nachkommastellen)</p>', answer: 86.9, tol: 0.011, unit: 'GiB', digits: 2, explain: '<p>1920·1080·3 = 6.220.800 Byte · 25 · 600 = 93.312.000.000 Byte ÷ 1024³ ≈ <b>86,90 GiB</b></p>' },
    { type: 'number', q: '<p>Eine 4-GiB-Datei wird über eine Leitung mit <b>100 Mbit/s</b> übertragen. Wie viele <b>Sekunden</b> dauert das mindestens? (1 Nachkommastelle)</p>', answer: 343.6, tol: 0.06, unit: 's', digits: 1, explain: '<p>4 · 1024³ Byte · 8 = 34.359.738.368 Bit ÷ 100.000.000 Bit/s ≈ <b>343,6 s</b> (≈ 5,7 min)</p>' },
    { type: 'number', q: '<p>Ein Audio-Mitschnitt in CD-Qualität (44,1 kHz, 16 Bit, Stereo) dauert 3 Minuten. Größe in <b>MiB</b>? (2 Nachkommastellen)</p>', answer: 30.28, tol: 0.011, unit: 'MiB', digits: 2, explain: '<p>44.100 · 2 Byte · 2 Kanäle · 180 s = 31.752.000 Byte ÷ 1024² ≈ <b>30,28 MiB</b></p>' },
    { type: 'number', q: '<p>Eine Festplatte wird mit „2 TB“ verkauft. Wie viele <b>TiB</b> zeigt das Betriebssystem an? (2 Nachkommastellen)</p>', answer: 1.82, tol: 0.011, unit: 'TiB', digits: 2, explain: '<p>2·10¹² ÷ 1024⁴ ≈ <b>1,82 TiB</b></p>' },
    { type: 'mc', q: '<p>Wie viele Byte belegt ein Pixel bei <b>32 Bit</b> Farbtiefe (RGBA)?</p>', options: ['2', '3', '4', '8', '32'], correct: [2] },
  ],
}

);
