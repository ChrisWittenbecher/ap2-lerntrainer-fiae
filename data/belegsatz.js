/* Eigene Notations-Übersicht (angelehnt an die Inhalte des Prüfungs-Belegsatzes) */
window.AP2_BELEGSATZ = `
<h1>📎 Belegsatz-Spickzettel</h1>
<p class="muted">In der Prüfung bekommst du einen Belegsatz mit Notationen für UML und SQL. Diese Übersicht fasst das Wichtigste zusammen, damit du die Symbole sicher beherrschst.</p>

<h2>UML-Aktivitätsdiagramm</h2>
<div class="table-wrap"><table>
<tr><th>Symbol</th><th>Name</th><th>Bedeutung</th></tr>
<tr><td><span class="ad-start" style="display:inline-block"></span></td><td>Startknoten</td><td>Beginn</td></tr>
<tr><td><span class="ad-end" style="display:inline-grid"></span></td><td>Endknoten</td><td>beendet <b>alle</b> Aktivitäten</td></tr>
<tr><td><span class="ad-flowend" style="display:inline-block"></span></td><td>Ablaufende</td><td>beendet nur den aktuellen Fluss</td></tr>
<tr><td><span class="ad-action" style="display:inline-block">Schritt</span></td><td>Aktion</td><td>Arbeitsschritt</td></tr>
<tr><td>▬ (1 rein, n raus)</td><td>Teilung (Splitting)</td><td>Parallele Abläufe starten</td></tr>
<tr><td>▬ (n rein, 1 raus)</td><td>Synchronisation (UND)</td><td>Warten, bis alle fertig sind</td></tr>
<tr><td>◇ mit [Guards]</td><td>Entscheidung</td><td>Verzweigung mit Bedingungen, z. B. [x &lt; 0] / [x &gt;= 0]</td></tr>
<tr><td>◇ (n rein, 1 raus)</td><td>Zusammenführung (ODER)</td><td>Alternative Zweige vereinen</td></tr>
<tr><td>Spalten</td><td>Schwimmbahnen</td><td>Zuständigkeiten</td></tr></table></div>

<h2>UML-Zustandsdiagramm</h2>
<pre><code>┌──────────────────────┐
│ Zustand              │
│ entry / aktion       │   ● ──▶ Startzustand      ◉ Endzustand
│ do / aktion          │
│ exit / aktion        │   ereignis [bedingung] / verhalten   (Transition)
└──────────────────────┘   after(Zeitdauer)                   (Zeitereignis)</code></pre>

<h2>UML-Klassendiagramm</h2>
<div class="uml-row"><div class="uml-class abstract"><div>Klasse<span class="stereo">{abstract}</span></div><div>- attribut1 : Typ\n# attribut2 : Typ</div><div>+ methode1(p : Typ) : Rückgabetyp\n+ abstrakteMethode() : void {abstract}</div></div>
<div class="uml-class"><div><span class="stereo">«interface»</span>Schnittstelle</div><div> </div><div>+ methode1() : void</div></div></div>
<div class="table-wrap"><table>
<tr><th>Syntax Attribut</th><td><code>Sichtbarkeit name : Typ {Eigenschaften}</code></td></tr>
<tr><th>Syntax Methode</th><td><code>Sichtbarkeit name(param1 : Typ, …) : Rückgabetyp {Eigenschaften}</code></td></tr>
<tr><th>Sichtbarkeit</th><td><code>+</code> public · <code>-</code> private · <code>#</code> protected · <code>~</code> package</td></tr>
<tr><th>Eigenschaften</th><td><code>{static}</code>, <code>{final}</code>, <code>{abstract}</code>, <code>{readOnly}</code></td></tr>
<tr><th>Vererbung</th><td>──▷ (durchgezogen, leeres Dreieck zur Oberklasse)</td></tr>
<tr><th>Implementierung</th><td>- - -▷ (gestrichelt, leeres Dreieck zum Interface)</td></tr>
<tr><th>Assoziation</th><td>── (gerichtet: ──&gt;)</td></tr>
<tr><th>Aggregation</th><td>◇── (leere Raute beim Ganzen)</td></tr>
<tr><th>Komposition</th><td>◆── (gefüllte Raute beim Ganzen, Teil ist existenzabhängig)</td></tr>
<tr><th>Multiplizität</th><td><code>1</code> · <code>0..1</code> · <code>*</code> / <code>0..*</code> · <code>1..*</code></td></tr></table></div>

<h2>UML-Sequenzdiagramm</h2>
<pre><code>:Objekt          :Objekt2
   │  methode(p)    │       synchrone Nachricht  ────────▶ (gefüllte Spitze)
   │───────────────▶│       Antwort              ◀ ─ ─ ─ ─  (gestrichelt)
   │◀ ─ ─ rückgabe ─│       asynchron             ───────&gt;  (offene Spitze)
   │                │
 ┌─loop [für jedes Element]──┐   ┌─alt [bedingung]──┐   ┌─opt [bedingung]─┐
 └──────────────────────────┘   ├─[else]───────────┤   └─────────────────┘
                                └──────────────────┘</code></pre>

<h2>SQL-Syntax (Auszug)</h2>
<div class="table-wrap"><table>
<tr><th>Bereich</th><th>Syntax</th></tr>
<tr><td>Tabelle</td><td><code>CREATE TABLE t (spalte DATENTYP, …, PRIMARY KEY (sp), FOREIGN KEY (sp) REFERENCES t2(pk))</code><br><code>ALTER TABLE t ADD COLUMN sp TYP | DROP COLUMN sp | MODIFY COLUMN sp TYP</code><br><code>DROP TABLE t</code></td></tr>
<tr><td>Datentypen</td><td><code>CHAR(n)</code>, <code>VARCHAR(n)</code>, <code>INTEGER</code>, <code>DECIMAL</code>, <code>DOUBLE</code>, <code>DATE</code></td></tr>
<tr><td>Abfrage</td><td><code>SELECT [DISTINCT] * | sp1, sp2 FROM t [AS alias]</code><br><code>[INNER | LEFT | RIGHT] JOIN t2 ON t.fk = t2.pk</code><br><code>WHERE …  |  WHERE [NOT] EXISTS (subquery)  |  WHERE sp [NOT] IN (subquery)</code><br><code>GROUP BY sp … HAVING bedingung  ORDER BY sp [ASC | DESC]</code><br><code>SELECT … FROM (SELECT … ) AS tbl</code> (Unterabfrage als Tabelle)</td></tr>
<tr><td>Aggregat</td><td><code>COUNT(*)</code>, <code>COUNT(sp)</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code></td></tr>
<tr><td>Daten ändern</td><td><code>INSERT INTO t [(sp1, sp2)] VALUES (w1, w2)</code> oder <code>INSERT INTO t (…) SELECT …</code><br><code>UPDATE t SET sp = wert WHERE …</code><br><code>DELETE FROM t WHERE …</code></td></tr>
<tr><td>Rechte</td><td><code>GRANT SELECT, INSERT, UPDATE, DELETE ON db.tabelle TO 'user'</code><br><code>REVOKE … ON db.tabelle FROM 'user'</code></td></tr>
<tr><td>Sonstiges</td><td><code>IS NULL</code>, <code>IS NOT NULL</code>, <code>LIKE 'A%'</code>, <code>BETWEEN a AND b</code>, <code>YEAR(datum)</code>, <code>CURDATE()</code></td></tr></table></div>

<h2>Pseudocode-Konventionen</h2>
<pre><code>WENN bedingung DANN … SONST … ENDE WENN          if (…) { … } else { … }
FÜR i VON 0 BIS n-1 … ENDE FÜR                    for (int i = 0; i &lt; n; i++) { … }
FÜR JEDES x IN liste … ENDE FÜR                   for (Typ x : liste) { … }
SOLANGE bedingung … ENDE SOLANGE                  while (…) { … }
WIEDERHOLE … BIS bedingung                        do { … } while (!bedingung)
FUNKTION name(p : Typ) : Rückgabetyp … RÜCKGABE x
Liste: add(x), size(), get(i), contains(x)       Array: a[i], a.length</code></pre>
`;
