/* Prüfungsbereich 1: Planen eines Softwareproduktes
 * Alle Aufgaben sind eigene Übungsaufgaben im Stil der AP2 – keine Original-Prüfungsaufgaben. */
window.AP2_TOPICS = window.AP2_TOPICS || [];
window.AP2_TOPICS.push(

// =====================================================================
{
  id: 'projektmanagement', area: 'planung', icon: '📋',
  title: 'Projektmanagement & Stakeholder',
  summary: 'Projektmerkmale, magisches Dreieck, Umfeld- und Stakeholderanalyse, Risiken, Lasten-/Pflichtenheft, Projektabschluss.',
  explain: `
<h2>Was ist ein Projekt?</h2>
<p>Ein Projekt ist ein <b>einmaliges</b> Vorhaben mit <b>klarem Ziel</b>, <b>begrenzten Ressourcen</b> (Zeit, Budget, Personal), einem definierten <b>Anfang und Ende</b>, eigener <b>Projektorganisation</b> und meist hoher <b>Komplexität</b> und <b>Risiko</b>.</p>
<h3>Magisches Dreieck</h3>
<p><b>Zeit – Kosten – Qualität/Leistung</b> beeinflussen sich gegenseitig: Wer mehr Leistung in kürzerer Zeit will, zahlt mehr. Projekterfolg heißt: Ergebnis <i>in time, in budget, in quality</i>.</p>
<h3>Projektphasen (klassisch)</h3>
<ol><li><b>Initialisierung</b> – Idee, Projektauftrag, Ziele (SMART: spezifisch, messbar, attraktiv/akzeptiert, realistisch, terminiert)</li>
<li><b>Definition / Analyse</b> – Ist-Analyse, Soll-Konzept, <b>Lastenheft</b> (Auftraggeber: <i>Was</i> und <i>Wofür</i>) → <b>Pflichtenheft</b> (Auftragnehmer: <i>Wie</i> und <i>Womit</i>)</li>
<li><b>Planung</b> – Projektstrukturplan (PSP), Ablauf- und Terminplan (Netzplan, Gantt), Ressourcen, Kosten, Risiken</li>
<li><b>Durchführung & Controlling</b> – Soll-Ist-Vergleich, Meilensteine, Statusberichte</li>
<li><b>Abschluss</b> – Abnahme, Übergabe, Abschlussbericht/-protokoll, Lessons Learned</li></ol>

<h2>Umfeldanalyse</h2>
<p>Welche äußeren Einflüsse wirken auf das Projekt? Typische Bereiche:</p>
<ul><li><b>Technisches Umfeld:</b> vorhandene Hard-/Software, Schnittstellen, Netzwerk/WLAN-Abdeckung, Kompatibilität, IT-Sicherheit</li>
<li><b>Rechtliches Umfeld:</b> DSGVO/BDSG, Arbeitszeitgesetz, Mitbestimmung des Betriebsrats (§ 87 BetrVG bei technischer Überwachung!), Aufbewahrungsfristen (GoBD), Barrierefreiheit (BFSG/BITV)</li>
<li><b>Wirtschaftliches Umfeld:</b> Budget, Kostendruck, Lizenzkosten</li>
<li><b>Organisatorisches / soziales Umfeld:</b> Akzeptanz der Mitarbeitenden, Schulungsbedarf, Abläufe</li></ul>

<h2>Stakeholder</h2>
<p>Stakeholder sind alle Personen/Gruppen, die am Projekt <b>beteiligt</b>, davon <b>betroffen</b> sind oder <b>Interesse</b> daran haben. Intern: Geschäftsführung, Fachabteilung, Anwender, Betriebsrat, IT-Abteilung, Datenschutzbeauftragter. Extern: Kunden, Lieferanten, Dienstleister, Behörden.</p>
<div class="box exam"><span class="box-title">So punktest du in der Prüfung</span>Bei „Stakeholder + Erwartung + Befürchtung“ immer <b>projektbezogen</b> antworten. Beispiel Betriebsrat: <i>Erwartung</i> – Entlastung der Mitarbeitenden, transparente Regeln; <i>Befürchtung</i> – Leistungs- und Verhaltenskontrolle durch das neue System.</div>

<h2>Risiken und Gegenmaßnahmen</h2>
<div class="table-wrap"><table><thead><tr><th>Risiko</th><th>Gegenmaßnahme</th></tr></thead><tbody>
<tr><td>Unklare/ändernde Anforderungen</td><td>Workshops, abgestimmtes Lasten-/Pflichtenheft, Change-Request-Verfahren</td></tr>
<tr><td>Fehlende Akzeptanz der Anwender</td><td>Frühzeitig einbinden, Schulungen, Pilotphase</td></tr>
<tr><td>Termin-/Kostenüberschreitung</td><td>Puffer einplanen, Meilensteine, regelmäßiges Controlling</td></tr>
<tr><td>Ausfall von Schlüsselpersonen</td><td>Vertretungsregeln, Dokumentation, Wissensverteilung</td></tr>
<tr><td>Technische Probleme (Schnittstellen, Kompatibilität)</td><td>Prototyp/Proof of Concept, frühe Integrationstests</td></tr>
<tr><td>Datenschutzverstöße</td><td>Datenschutzbeauftragten einbinden, Datenschutz-Folgenabschätzung</td></tr>
<tr><td>Lieferverzögerung bei Hardware</td><td>Frühzeitig bestellen, alternative Lieferanten</td></tr>
</tbody></table></div>

<h2>Projektabschluss & Erfolgskontrolle</h2>
<ul><li><b>Soll-Ist-Vergleich</b> von Zielen, Terminen und Kosten</li>
<li><b>Abnahme</b> durch den Auftraggeber (Abnahmeprotokoll, Abnahmetest gegen Pflichtenheft)</li>
<li><b>Kunden-/Anwenderzufriedenheit</b> per Befragung, Kennzahlen (z. B. weniger Bearbeitungszeit)</li>
<li><b>Lessons Learned</b> / Projektreview für zukünftige Projekte</li>
<li>Vorbereitung des <b>Abschlussprotokolls</b>: Dokumente sammeln, Ergebnisse und Abweichungen zusammenfassen, offene Punkte und Verantwortlichkeiten festhalten, Termin mit Beteiligten abstimmen</li></ul>
<div class="box tip"><span class="box-title">Merke</span>Lastenheft = <b>Auftraggeber</b> (WAS?). Pflichtenheft = <b>Auftragnehmer</b> (WIE?). Eselsbrücke: Die <b>L</b>ast trägt der Kunde.</div>`,
  exercises: [
    { type: 'mc', q: '<p>Welches Merkmal trifft auf ein <b>Projekt</b> zu?</p>', options: ['Es ist eine dauerhaft wiederkehrende Routineaufgabe.', 'Es ist einmalig, zeitlich begrenzt und hat ein definiertes Ziel.', 'Es hat kein festes Budget.', 'Es wird immer von nur einer Person bearbeitet.', 'Es benötigt keine Planung, weil es einmalig ist.'], correct: [1] },
    { type: 'match', q: '<p>Ordne die Dokumente bzw. Begriffe richtig zu.</p>', pairs: [['Beschreibt WAS der Auftraggeber fordert', 'Lastenheft'], ['Beschreibt WIE der Auftragnehmer die Anforderungen umsetzt', 'Pflichtenheft'], ['Zerlegt das Projekt hierarchisch in Teilaufgaben und Arbeitspakete', 'Projektstrukturplan'], ['Zeigt Vorgänge als Balken auf einer Zeitachse', 'Gantt-Diagramm'], ['Bestätigt formal, dass das Ergebnis den Anforderungen entspricht', 'Abnahmeprotokoll']] },
    { type: 'text', q: '<p>Ein Hotel lässt eine App zur digitalen Zimmerreinigungs-Planung entwickeln. Beschreiben Sie <b>zwei Aspekte</b>, wie nach Projektende der <b>Projekterfolg</b> geprüft werden kann. <span class="muted">(4 Punkte)</span></p>',
      keywords: [['Soll-Ist', 'soll ist', 'Vergleich'], ['Abnahme', 'Abnahmetest'], ['Zufriedenheit', 'Befragung', 'Umfrage', 'Feedback'], ['Budget', 'Kosten', 'Termin', 'Zeit'], ['Kennzahl', 'KPI', 'messbar']],
      solution: '<ul><li><b>Soll-Ist-Vergleich</b>: Wurden die im Projektauftrag/Pflichtenheft festgelegten Ziele, der Termin und das Budget eingehalten?</li><li><b>Abnahme</b> durch den Auftraggeber anhand von Abnahmetests/Abnahmekriterien.</li><li><b>Anwenderzufriedenheit</b> per Befragung der Reinigungskräfte und der Hausdame.</li><li><b>Messbare Kennzahlen</b> vor/nach dem Projekt, z. B. Zeit für die Tagesplanung, Anzahl vergessener Zimmer.</li></ul><p class="muted small">Zwei sinnvoll beschriebene Aspekte genügen.</p>' },
    { type: 'text', q: '<p>Für das Projekt „Digitale Urlaubsplanung“ eines Logistikunternehmens ist als Risiko bereits „Verzögerung durch unklare Anforderungen“ bekannt. Nennen Sie <b>zwei weitere Risiken</b> und jeweils eine <b>Gegenmaßnahme</b>. <span class="muted">(8 Punkte)</span></p>',
      keywords: [['Akzeptanz', 'Widerstand'], ['Schulung', 'einbinden', 'Einbindung'], ['Datenschutz', 'DSGVO'], ['Ausfall', 'Krankheit', 'Personal'], ['Budget', 'Kosten'], ['Schnittstelle', 'Kompatib', 'technisch']],
      solution: '<div class="table-wrap"><table><tr><th>Risiko</th><th>Gegenmaßnahme</th></tr><tr><td>Mitarbeitende lehnen das neue System ab (fehlende Akzeptanz)</td><td>Frühzeitige Einbindung, Schulungen, Pilotgruppe</td></tr><tr><td>Datenschutzverstoß (Urlaubs- und Krankheitsdaten sind personenbezogen)</td><td>Datenschutzbeauftragten einbinden, Rollen- und Rechtekonzept</td></tr><tr><td>Schnittstelle zur Lohnbuchhaltung funktioniert nicht</td><td>Früher Prototyp/Integrationstest, Abstimmung mit dem Hersteller</td></tr><tr><td>Ausfall des einzigen Entwicklers</td><td>Vertretung, Dokumentation, Code-Reviews</td></tr></table></div>' },
    { type: 'text', q: '<p>Ein Fitnessstudio-Betreiber führt eine Mitglieder-App mit Check-in per QR-Code ein. Nennen Sie <b>zwei Stakeholder</b> und beschreiben Sie jeweils eine <b>Erwartung</b> und eine <b>Befürchtung</b>. <span class="muted">(8 Punkte)</span></p>',
      keywords: [['Mitglied', 'Kunde'], ['Trainer', 'Mitarbeit', 'Personal', 'Theke'], ['Betriebsrat'], ['Datenschutz'], ['Geschäftsführung', 'Inhaber']],
      solution: '<div class="table-wrap"><table><tr><th>Stakeholder</th><th>Erwartung</th><th>Befürchtung</th></tr><tr><td>Mitglieder</td><td>Schneller, kontaktloser Check-in, Kursbuchung per App</td><td>Datenmissbrauch / Bewegungsprofile, App funktioniert nicht am Eingang</td></tr><tr><td>Thekenpersonal</td><td>Weniger Routinearbeit am Empfang</td><td>Wegfall von Arbeitsplätzen, Mehraufwand bei technischen Problemen</td></tr><tr><td>Geschäftsführung</td><td>Kosteneinsparung, bessere Auslastungsdaten</td><td>Projektkosten steigen, Mitglieder kündigen wegen Ärger mit der App</td></tr><tr><td>Datenschutzbeauftragter</td><td>DSGVO-konforme Umsetzung</td><td>Unzulässige Speicherung von Anwesenheitsdaten</td></tr></table></div>' },
    { type: 'text', q: '<p>Erläutern Sie für die Einführung einer digitalen Arbeitszeiterfassung in einem Pflegedienst je einen Aspekt der Umfeldanalyse aus dem <b>technischen</b> und dem <b>rechtlichen</b> Umfeld. <span class="muted">(6 Punkte)</span></p>',
      keywords: [['Netz', 'WLAN', 'Mobilfunk', 'Internet'], ['Hardware', 'Smartphone', 'Terminal', 'Geräte'], ['Schnittstelle', 'Lohn'], ['Arbeitszeitgesetz', 'ArbZG', 'Arbeitszeit'], ['Datenschutz', 'DSGVO'], ['Betriebsrat', 'Mitbestimmung', 'BetrVG']],
      solution: '<ul><li><b>Technisch:</b> Pflegekräfte sind unterwegs – ist mobile Erfassung per Smartphone möglich und gibt es überall Netzabdeckung (Offline-Fähigkeit)? Gibt es eine Schnittstelle zur vorhandenen Lohnabrechnung?</li><li><b>Rechtlich:</b> Pflicht zur Arbeitszeiterfassung (ArbZG/BAG-Urteil), Datenschutz (DSGVO, Standortdaten nur mit Rechtsgrundlage), Mitbestimmung des Betriebsrats nach § 87 Abs. 1 Nr. 6 BetrVG (technische Einrichtung zur Überwachung).</li></ul>' },
    { type: 'order', q: '<p>Bringe die klassischen Projektphasen in die richtige Reihenfolge.</p>', items: ['Projektinitialisierung (Projektauftrag)', 'Analyse / Definition (Lastenheft, Pflichtenheft)', 'Planung (PSP, Termine, Ressourcen, Kosten)', 'Durchführung und Projektcontrolling', 'Projektabschluss (Abnahme, Lessons Learned)'] },
    { type: 'mc', q: '<p>Der Auftraggeber möchte mitten im Projekt eine zusätzliche Funktion. Welche Vorgehensweise ist richtig?</p>', options: ['Die Funktion sofort einbauen, damit der Kunde zufrieden ist.', 'Die Anfrage ignorieren, weil das Pflichtenheft fest ist.', 'Einen Änderungsantrag (Change Request) erstellen und Auswirkungen auf Zeit, Kosten und Qualität bewerten.', 'Die Funktion heimlich nach Projektende nachliefern.', 'Den Projektleiter austauschen.'], correct: [2], explain: '<p>Änderungen laufen über ein <b>Änderungsmanagement</b>: bewerten, genehmigen, Pläne anpassen. So bleibt das magische Dreieck im Gleichgewicht.</p>' },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Aufgaben gehören zur Vorbereitung eines Projekt-Abschlussprotokolls?</p>', options: ['Soll-Ist-Vergleich von Terminen, Kosten und Zielen erstellen', 'Den Projektstrukturplan erstmals erstellen', 'Offene Punkte und Verantwortlichkeiten zusammenstellen', 'Das Lastenheft schreiben', 'Die Stakeholderanalyse zum ersten Mal durchführen', 'Ein neues Projektteam zusammenstellen'], correct: [0, 2] },
  ],
},

// =====================================================================
{
  id: 'netzplan', area: 'planung', icon: '🗓️',
  title: 'Netzplantechnik',
  summary: 'FAZ, FEZ, SAZ, SEZ, Gesamtpuffer, freier Puffer und kritischer Pfad – mit Netzplan-Generator.',
  explain: `
<h2>Aufbau eines Netzplanknotens (wie im IHK-Heft)</h2>
<pre><code>FAZ                       FEZ
┌────────┬────────────────────┐
│Vorgang │    Bezeichnung     │
├────────┼─────────┬──────────┤
│ Dauer  │   GP    │    FP    │
└────────┴─────────┴──────────┘
SAZ                       SEZ</code></pre>
<dl class="terms">
<dt>FAZ – frühester Anfangszeitpunkt</dt><dd>= größter FEZ aller Vorgänger (Start: 0)</dd>
<dt>FEZ – frühester Endzeitpunkt</dt><dd>= FAZ + Dauer</dd>
<dt>SEZ – spätester Endzeitpunkt</dt><dd>= kleinster SAZ aller Nachfolger (letzter Vorgang: SEZ = FEZ = Projektende)</dd>
<dt>SAZ – spätester Anfangszeitpunkt</dt><dd>= SEZ − Dauer</dd>
<dt>GP – Gesamtpuffer</dt><dd>= SAZ − FAZ (= SEZ − FEZ). So weit kann sich ein Vorgang verschieben, <b>ohne das Projektende</b> zu gefährden.</dd>
<dt>FP – freier Puffer</dt><dd>= kleinster FAZ der Nachfolger − eigener FEZ. So weit kann sich ein Vorgang verschieben, <b>ohne den frühesten Beginn eines Nachfolgers</b> zu verschieben.</dd>
</dl>
<h3>Vorgehen</h3>
<ol><li><b>Vorwärtsrechnung</b> (links → rechts): FAZ und FEZ. Bei mehreren Vorgängern das <b>Maximum</b> nehmen.</li>
<li><b>Rückwärtsrechnung</b> (rechts → links): SEZ und SAZ. Bei mehreren Nachfolgern das <b>Minimum</b> nehmen.</li>
<li><b>Puffer</b> berechnen.</li>
<li><b>Kritischer Pfad</b>: alle Vorgänge mit GP = 0 von Start bis Ende. Jede Verzögerung dort verschiebt das Projektende.</li></ol>
<h3>Beispiel</h3>
<div class="table-wrap"><table><tr><th>Vorgang</th><th>Dauer</th><th>Vorgänger</th></tr>
<tr><td>A Anforderungen</td><td>5</td><td>–</td></tr><tr><td>B Entwurf</td><td>8</td><td>A</td></tr><tr><td>C Backend</td><td>20</td><td>B</td></tr><tr><td>D Frontend</td><td>15</td><td>B</td></tr><tr><td>E Server bestellen</td><td>6</td><td>B</td></tr><tr><td>F Server einrichten</td><td>4</td><td>E</td></tr><tr><td>G Integrationstest</td><td>7</td><td>C, D, F</td></tr><tr><td>H Schulung</td><td>4</td><td>D</td></tr><tr><td>I Go-Live</td><td>2</td><td>G, H</td></tr></table></div>
<div class="np-wrap" data-netzplan='[{"id":"A","name":"Anforderungen","dur":5,"pred":[]},{"id":"B","name":"Entwurf","dur":8,"pred":["A"]},{"id":"C","name":"Backend","dur":20,"pred":["B"]},{"id":"D","name":"Frontend","dur":15,"pred":["B"]},{"id":"E","name":"Server bestellen","dur":6,"pred":["B"]},{"id":"F","name":"Server einrichten","dur":4,"pred":["E"]},{"id":"G","name":"Integrationstest","dur":7,"pred":["C","D","F"]},{"id":"H","name":"Schulung","dur":4,"pred":["D"]},{"id":"I","name":"Go-Live","dur":2,"pred":["G","H"]}]'></div>
<div class="box tip"><span class="box-title">Achtung, beliebte Falle</span>Vorgang D hat <b>GP = 5</b>, aber <b>FP = 0</b>: Verschiebt sich D, verschiebt sich sofort der Nachfolger H (FAZ 28) – das Projektende aber erst nach 5 Tagen. Der freie Puffer ist immer ≤ Gesamtpuffer.</div>
<div class="box exam"><span class="box-title">Prüfungstipp</span>Lies die Vorgangsbeschreibung genau: „<i>kann parallel zu …</i>“ heißt gleicher Vorgänger, „<i>erst wenn sowohl … als auch …</i>“ heißt mehrere Vorgänger. Kritischen Pfad als Folge der Vorgangsbuchstaben angeben, z. B. <code>A – B – C – G – I</code>.</div>`,
  exercises: [
    { type: 'netzplan', pts: 14, q: '<p>Für die Einführung eines Online-Shops einer Bäckereikette liegen folgende Vorgänge vor. Berechne alle Zeitpunkte und Puffer, gib den kritischen Pfad und die Projektdauer an.</p>',
      acts: [
        { id: 'A', name: 'Ist-Analyse', dur: 6, pred: [] },
        { id: 'B', name: 'Pflichtenheft', dur: 4, pred: ['A'] },
        { id: 'C', name: 'Shop-Backend', dur: 18, pred: ['B'] },
        { id: 'D', name: 'Design & Frontend', dur: 12, pred: ['B'] },
        { id: 'E', name: 'Zahlungsanbieter wählen', dur: 5, pred: ['B'] },
        { id: 'F', name: 'Zahlung anbinden', dur: 6, pred: ['C', 'E'] },
        { id: 'G', name: 'Produkttexte & Fotos', dur: 10, pred: ['D'] },
        { id: 'H', name: 'Abnahmetest', dur: 5, pred: ['F', 'G'] },
      ],
      explain: '<p>Vorwärts: A 0–6, B 6–10, C 10–28, D 10–22, E 10–15, F max(28,15)=28–34, G 22–32, H max(34,32)=34–39. Rückwärts ab 39. Kritischer Pfad: <b>A – B – C – F – H</b> (39 Tage). E hat GP 13 und FP 13, D hat GP 2/FP 0, G hat GP 2/FP 2.</p>' },
    { type: 'netzplan', random: true, pts: 14, q: '<p><b>Netzplan-Generator:</b> Jedes Mal ein neuer, zufälliger Netzplan. Ideal zum Trainieren, bis du sicher bist.</p>' },
    { type: 'mc', q: '<p>Was gibt der <b>freie Puffer</b> eines Vorgangs an?</p>', options: ['Um wie viele Tage sich das Projektende maximal verschieben darf', 'Um wie viele Tage der Vorgang verschoben werden kann, ohne den frühesten Anfang eines Nachfolgers zu verschieben', 'Die Dauer des längsten Vorgangs', 'Die Differenz zwischen SEZ und FAZ', 'Die Anzahl der Vorgänger'], correct: [1] },
    { type: 'text', q: '<p>Beschreiben Sie den Unterschied zwischen <b>freiem Puffer</b> und <b>Gesamtpuffer</b> einer Aktivität. <span class="muted">(2 Punkte)</span></p>', keywords: [['Projektende', 'Endtermin'], ['Nachfolger'], ['frühest']],
      solution: '<p><b>Gesamtpuffer:</b> Zeitraum, um den ein Vorgang verschoben werden kann, ohne das <b>Projektende</b> zu verschieben (SAZ − FAZ).<br><b>Freier Puffer:</b> Zeitraum, um den ein Vorgang verschoben werden kann, ohne den <b>frühesten Anfangszeitpunkt des Nachfolgers</b> zu verschieben (FAZ Nachfolger − FEZ).</p>' },
    { type: 'number', q: '<p>Vorgang X hat FAZ = 12, Dauer = 7, SEZ = 25. Wie groß ist der <b>Gesamtpuffer</b>?</p>', answer: 6, unit: 'Tage', explain: '<p>FEZ = 12 + 7 = 19. GP = SEZ − FEZ = 25 − 19 = <b>6</b>.</p>' },
    { type: 'number', q: '<p>Vorgang K endet frühestens an Tag 30 (FEZ). Seine Nachfolger haben FAZ 30, 34 und 31. Wie groß ist der <b>freie Puffer</b> von K?</p>', answer: 0, unit: 'Tage', explain: '<p>FP = kleinster FAZ der Nachfolger − FEZ = 30 − 30 = <b>0</b>.</p>' },
    { type: 'mc', q: '<p>Welche Aussagen zum <b>kritischen Pfad</b> stimmen? (2)</p>', options: ['Auf ihm haben alle Vorgänge einen Gesamtpuffer von 0.', 'Er enthält immer den Vorgang mit der längsten Einzeldauer.', 'Eine Verzögerung eines Vorgangs auf dem kritischen Pfad verschiebt das Projektende.', 'Es gibt in jedem Netzplan genau einen kritischen Pfad.', 'Vorgänge auf dem kritischen Pfad haben immer einen freien Puffer > 0.'], correct: [0, 2], explain: '<p>Es kann auch <b>mehrere</b> kritische Pfade geben.</p>' },
    { type: 'mc', q: '<p>Ein Vorgang hat <b>zwei Vorgänger</b> mit FEZ 14 und FEZ 19. Wie lautet sein FAZ?</p>', options: ['14', '19', '33', '16,5', '5'], correct: [1], explain: '<p>Ein Vorgang kann erst beginnen, wenn <b>alle</b> Vorgänger fertig sind → Maximum.</p>' },
  ],
},

// =====================================================================
{
  id: 'vorgehensmodelle', area: 'planung', icon: '🔄',
  title: 'Vorgehensmodelle (Wasserfall, V-Modell, Scrum)',
  summary: 'Klassische und agile Vorgehensmodelle, Scrum-Rollen, Artefakte und Events, Kanban.',
  explain: `
<h2>Klassische Modelle</h2>
<dl class="terms">
<dt>Wasserfallmodell</dt><dd>Phasen strikt nacheinander (Analyse → Entwurf → Implementierung → Test → Betrieb). <b>Vorteil:</b> gut planbar, klare Dokumentation. <b>Nachteil:</b> unflexibel bei Änderungen, Fehler fallen spät auf, Kunde sieht Ergebnis erst am Ende.</dd>
<dt>V-Modell</dt><dd>Erweiterung des Wasserfalls: Jeder Entwurfsphase steht eine <b>Teststufe</b> gegenüber (Anforderungen ↔ Abnahmetest, Systementwurf ↔ Systemtest, Feinentwurf ↔ Integrationstest, Implementierung ↔ Modul-/Unittest). Gut für sicherheitskritische Systeme.</dd>
<dt>Spiralmodell</dt><dd>Iterativ und <b>risikogetrieben</b>; jede Runde: Ziele → Risikoanalyse → Entwicklung → Planung der nächsten Runde.</dd>
</dl>
<h2>Agile Vorgehensmodelle</h2>
<p>Agiles Manifest: <i>Individuen und Interaktionen</i> vor Prozessen, <i>funktionierende Software</i> vor umfassender Dokumentation, <i>Zusammenarbeit mit dem Kunden</i> vor Vertragsverhandlung, <i>Reagieren auf Veränderung</i> vor Befolgen eines Plans.</p>
<h3>Scrum</h3>
<div class="table-wrap"><table><tr><th>Rollen</th><th>Artefakte</th><th>Events</th></tr>
<tr><td><b>Product Owner</b> – verantwortet Produkt & priorisiert Product Backlog<br><b>Scrum Master</b> – sorgt für Einhaltung von Scrum, beseitigt Hindernisse<br><b>Developers</b> – selbstorganisiertes Entwicklungsteam</td>
<td><b>Product Backlog</b> (priorisierte Anforderungen, oft User Stories)<br><b>Sprint Backlog</b> (Aufgaben des Sprints)<br><b>Increment</b> (lauffähiges Teilprodukt)</td>
<td><b>Sprint</b> (1–4 Wochen)<br><b>Sprint Planning</b><br><b>Daily Scrum</b> (15 Min.)<br><b>Sprint Review</b> (Ergebnis zeigen)<br><b>Sprint Retrospektive</b> (Prozess verbessern)</td></tr></table></div>
<p><b>User Story:</b> „Als <i>Rolle</i> möchte ich <i>Funktion</i>, damit <i>Nutzen</i>.“ + Akzeptanzkriterien. Aufwand oft in <b>Story Points</b> geschätzt (Planning Poker).</p>
<h3>Kanban</h3><p>Visualisierung auf einem Board (To do / In Arbeit / Erledigt), <b>WIP-Limits</b> (Work in Progress begrenzen), Pull-Prinzip, kontinuierlicher Fluss ohne feste Sprints.</p>
<div class="box exam"><span class="box-title">Typische Prüfungsfrage</span>„Begründen Sie, welches Vorgehensmodell für das Projekt geeignet ist.“ → Unklare/sich ändernde Anforderungen, Kunde will früh Ergebnisse sehen → <b>agil (Scrum)</b>. Feste, klare Anforderungen, Festpreis, hohe Dokumentationspflicht → <b>Wasserfall / V-Modell</b>.</div>`,
  exercises: [
    { type: 'match', q: '<p>Ordne die Scrum-Begriffe zu.</p>', pairs: [['Priorisiert die Anforderungen und vertritt die Kundensicht', 'Product Owner'], ['Moderiert, beseitigt Hindernisse, achtet auf Scrum-Regeln', 'Scrum Master'], ['Kurzes tägliches Abstimmungstreffen (15 Minuten)', 'Daily Scrum'], ['Das Team reflektiert seine Zusammenarbeit und verbessert den Prozess', 'Sprint Retrospektive'], ['Dem Product Owner und Stakeholdern wird das Increment vorgeführt', 'Sprint Review'], ['Geordnete Liste aller Anforderungen an das Produkt', 'Product Backlog']] },
    { type: 'mc', q: '<p>Welche Teststufe steht im <b>V-Modell</b> der Anforderungsdefinition gegenüber?</p>', options: ['Modultest', 'Integrationstest', 'Systemtest', 'Abnahmetest', 'Regressionstest'], correct: [3] },
    { type: 'mc', q: '<p>Ein Start-up weiß noch nicht genau, welche Funktionen seine App braucht, und möchte alle zwei Wochen ein nutzbares Zwischenergebnis sehen. Welches Vorgehen passt am besten?</p>', options: ['Wasserfallmodell', 'V-Modell', 'Scrum', 'Big-Bang-Einführung', 'Pflichtenheft-Modell'], correct: [2] },
    { type: 'text', q: '<p>Nennen Sie je einen <b>Vorteil</b> und einen <b>Nachteil</b> des Wasserfallmodells. <span class="muted">(4 Punkte)</span></p>', keywords: [['planbar', 'Planung', 'übersichtlich', 'klar'], ['Dokumentation'], ['unflexibel', 'Änderung'], ['spät', 'Ende']],
      solution: '<p><b>Vorteil:</b> klar strukturiert und gut planbar (Termine, Kosten), vollständige Dokumentation, Phasenergebnisse klar abgegrenzt.<br><b>Nachteil:</b> unflexibel bei geänderten Anforderungen, Fehler werden spät (erst im Test) entdeckt, Kunde sieht das Produkt erst am Ende.</p>' },
    { type: 'text', q: '<p>Formulieren Sie für eine Kantinen-App eine <b>User Story</b> mit zwei Akzeptanzkriterien. <span class="muted">(4 Punkte)</span></p>', keywords: [['Als'], ['möchte'], ['damit', 'um'], ['Akzeptanz']],
      solution: '<p><i>Als Mitarbeiterin möchte ich das Mittagessen für morgen vorbestellen, damit ich nicht in der Schlange warten muss.</i></p><p>Akzeptanzkriterien: (1) Vorbestellung ist bis 10:00 Uhr am Vortag möglich. (2) Nach der Bestellung erhalte ich eine Bestätigung mit Preis und Abholzeit. (3) Stornierung bis 10:00 Uhr möglich.</p>' },
    { type: 'mc', q: '<p>Was ist ein <b>WIP-Limit</b> im Kanban?</p>', options: ['Die maximale Sprintlänge', 'Die maximale Anzahl gleichzeitig bearbeiteter Aufgaben in einer Spalte', 'Das Budgetlimit eines Projekts', 'Die maximale Anzahl Teammitglieder', 'Die Anzahl der User Stories im Product Backlog'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'uml-aktivitaet', area: 'planung', icon: '🔀',
  title: 'UML-Aktivitätsdiagramm',
  summary: 'Start-/Endknoten, Aktionen, Entscheidungen, Parallelisierung (Teilung/Synchronisation), Schwimmbahnen.',
  explain: `
<h2>Wozu?</h2><p>Das Aktivitätsdiagramm stellt <b>Abläufe</b> (Geschäftsprozesse, Algorithmen) dar – kommt in fast jeder AP2 Teil 1 mit 14–17 Punkten vor!</p>
<h2>Notation</h2>
<div class="table-wrap"><table>
<tr><th>Element</th><th>Symbol</th><th>Bedeutung</th></tr>
<tr><td>Startknoten</td><td>● gefüllter Kreis</td><td>Beginn der Aktivität (genau einer)</td></tr>
<tr><td>Aktion</td><td>Rechteck mit abgerundeten Ecken</td><td>Ein Arbeitsschritt, Verb + Objekt: „Rechnung prüfen“</td></tr>
<tr><td>Kontrollfluss</td><td>Pfeil →</td><td>Reihenfolge</td></tr>
<tr><td>Entscheidung</td><td>◇ Raute mit 1 Eingang, n Ausgängen</td><td>Ausgänge mit <b>Bedingungen (Guards)</b> in eckigen Klammern: <code>[Betrag > 500 €]</code> / <code>[sonst]</code></td></tr>
<tr><td>Zusammenführung</td><td>◇ Raute mit n Eingängen, 1 Ausgang</td><td>Führt alternative Zweige wieder zusammen (ODER)</td></tr>
<tr><td>Teilung (Fork)</td><td>dicker Balken, 1 Eingang, n Ausgänge</td><td>Ab hier laufen Abläufe <b>parallel</b></td></tr>
<tr><td>Synchronisation (Join)</td><td>dicker Balken, n Eingänge, 1 Ausgang</td><td>Wartet, bis <b>alle</b> parallelen Zweige fertig sind (UND)</td></tr>
<tr><td>Endknoten</td><td>◉ Kreis mit Punkt</td><td>Beendet die <b>gesamte</b> Aktivität</td></tr>
<tr><td>Ablaufende</td><td>⊗ Kreis mit Kreuz</td><td>Beendet nur <b>diesen einen</b> Fluss</td></tr>
<tr><td>Schwimmbahnen</td><td>Spalten/Zeilen</td><td>Wer führt die Aktion aus (z. B. Kunde, Lager, System)?</td></tr>
</table></div>
<h2>Beispiel: Bestellfreigabe</h2>
<p>Eine Bestellanforderung wird erfasst. Parallel werden Budget und Lieferant geprüft. Ist eine Prüfung negativ, wird der Anforderer informiert und der Prozess endet. Bei mehr als 5.000 € muss die Abteilungsleitung freigeben. Danach wird bestellt und gleichzeitig der Wareneingang vorgemerkt; zum Schluss wird archiviert.</p>
<div data-activity='[{"t":"start"},{"t":"action","l":"Bestellanforderung erfassen"},{"t":"fork","b":[[{"t":"action","l":"Budget prüfen"}],[{"t":"action","l":"Lieferant prüfen"}]]},{"t":"action","l":"Prüfergebnisse auswerten"},{"t":"dec","l":"Prüfungen ok?","merge":false,"b":[{"g":"[nein]","n":[{"t":"action","l":"Anforderer informieren"},{"t":"end"}]},{"g":"[ja]","n":[]}]},{"t":"dec","b":[{"g":"[Betrag > 5.000 €]","n":[{"t":"action","l":"Freigabe Abteilungsleitung einholen"}]},{"g":"[sonst]","n":[]}]},{"t":"fork","b":[[{"t":"action","l":"Bestellung senden"}],[{"t":"action","l":"Wareneingang vormerken"}]]},{"t":"action","l":"Vorgang archivieren"},{"t":"end"}]'></div>
<div class="box exam"><span class="box-title">Punkte sichern</span><ul>
<li>Start- <b>und</b> Endknoten nicht vergessen.</li>
<li>„<b>parallel</b> / gleichzeitig“ → Teilung <b>und</b> später Synchronisation (beide Balken!).</li>
<li>„Wenn … dann …“ → Raute mit <b>Guards an jedem Ausgang</b>; Guards müssen sich ausschließen und vollständig sein (<code>[&lt; 30 %]</code> / <code>[≥ 30 %]</code>).</li>
<li>„Wird nicht weiter betrachtet / Prozess endet“ → eigener Endknoten im Zweig.</li>
<li>Optionale Aktion (z. B. Warnmeldung nur unter Bedingung) → Entscheidung + Zusammenführung, ein Zweig ohne Aktion.</li>
<li>Aktionen kurz als <b>Verb + Objekt</b> benennen.</li></ul></div>`,
  exercises: [
    { type: 'match', q: '<p>Ordne die Symbole ihrer Bedeutung zu.</p>', pairs: [['Dicker Balken mit einem Eingang und mehreren Ausgängen', 'Teilung (Fork)'], ['Dicker Balken mit mehreren Eingängen und einem Ausgang', 'Synchronisation (Join)'], ['Raute mit einem Eingang und mehreren bewachten Ausgängen', 'Entscheidung'], ['Kreis mit Kreuz', 'Ablaufende'], ['Kreis mit innenliegendem gefülltem Punkt', 'Endknoten'], ['Bedingung in eckigen Klammern an einem Pfeil', 'Guard / Bedingung']] },
    { type: 'mc', q: '<p>Was ist der Unterschied zwischen <b>Endknoten</b> und <b>Ablaufende</b>?</p>', options: ['Es gibt keinen Unterschied.', 'Der Endknoten beendet die gesamte Aktivität, das Ablaufende nur den jeweiligen Fluss.', 'Das Ablaufende beendet alle parallelen Flüsse.', 'Der Endknoten darf nur einmal pro Diagramm vorkommen.', 'Das Ablaufende ist nur in Sequenzdiagrammen erlaubt.'], correct: [1] },
    { type: 'diagram', pts: 16, q: `<p><b>Online-Terminbuchung einer Kfz-Werkstatt.</b> Erstelle ein UML-Aktivitätsdiagramm:</p><ol>
      <li>Der Kunde wählt einen Wunschtermin.</li>
      <li>Parallel prüft das System die Verfügbarkeit einer Hebebühne und die Verfügbarkeit eines Mechanikers.</li>
      <li>Sind beide Prüfungen abgeschlossen, wird ausgewertet. Ist der Termin nicht verfügbar, schlägt das System Alternativtermine vor und der Ablauf beginnt wieder beim Wählen des Termins.</li>
      <li>Ist der Termin verfügbar, wird er reserviert. Liegt der Termin weniger als 24 Stunden in der Zukunft, wird zusätzlich der Werkstattmeister benachrichtigt.</li>
      <li>Anschließend werden parallel eine Bestätigungs-E-Mail versendet und der Kalender der Werkstatt aktualisiert.</li>
      <li>Danach endet der Prozess.</li></ol>`,
      diagram: { kind: 'activity', seq: [
        { t: 'start' }, { t: 'merge', l: '① Zusammenführung (Rücksprung)' }, { t: 'action', l: 'Wunschtermin wählen' },
        { t: 'fork', b: [[{ t: 'action', l: 'Hebebühne prüfen' }], [{ t: 'action', l: 'Mechaniker prüfen' }]] },
        { t: 'action', l: 'Verfügbarkeit auswerten' },
        { t: 'dec', merge: false, b: [{ g: '[nicht verfügbar]', n: [{ t: 'action', l: 'Alternativtermine vorschlagen' }, { t: 'jump', l: 'Pfeil zurück zu ①' }] }, { g: '[verfügbar]', n: [] }] },
        { t: 'action', l: 'Termin reservieren' },
        { t: 'dec', b: [{ g: '[< 24 h]', n: [{ t: 'action', l: 'Werkstattmeister benachrichtigen' }] }, { g: '[≥ 24 h]', n: [] }] },
        { t: 'fork', b: [[{ t: 'action', l: 'Bestätigung per E-Mail senden' }], [{ t: 'action', l: 'Werkstattkalender aktualisieren' }]] },
        { t: 'end' }] },
      explain: '<p class="small muted">Der Rücksprung wird als Pfeil von „Alternativtermine vorschlagen“ zurück zur <b>Zusammenführungs-Raute ①</b> direkt vor „Wunschtermin wählen“ gezeichnet – so entsteht eine Schleife.</p>',
      criteria: ['Startknoten und Endknoten vorhanden', 'Teilung UND Synchronisation für die zwei parallelen Prüfungen', 'Entscheidung „verfügbar?“ mit zwei Guards', 'Schleife: Rücksprung über Zusammenführung vor „Termin wählen“', 'Bedingte Benachrichtigung des Meisters mit Entscheidung + Zusammenführung', 'Zweite Parallelisierung (E-Mail / Kalender) mit Teilung und Synchronisation', 'Aktionen sinnvoll benannt (Verb + Objekt)'] },
    { type: 'diagram', pts: 14, q: `<p><b>Rücksendung im Online-Shop.</b> Erstelle ein UML-Aktivitätsdiagramm:</p><ol>
      <li>Die Retoure geht im Lager ein und wird erfasst.</li>
      <li>Die Ware wird auf Beschädigung geprüft.</li>
      <li>Ist die Ware beschädigt, wird der Kunde informiert; dieser Fall wird hier nicht weiter betrachtet.</li>
      <li>Ist die Ware in Ordnung, werden gleichzeitig der Kaufpreis erstattet und die Ware wieder eingelagert.</li>
      <li>Abschließend wird die Retoure im System abgeschlossen.</li></ol>`,
      diagram: { kind: 'activity', seq: [
        { t: 'start' }, { t: 'action', l: 'Retoure erfassen' }, { t: 'action', l: 'Ware auf Beschädigung prüfen' },
        { t: 'dec', merge: false, b: [{ g: '[beschädigt]', n: [{ t: 'action', l: 'Kunde informieren' }, { t: 'end' }] }, { g: '[in Ordnung]', n: [] }] },
        { t: 'fork', b: [[{ t: 'action', l: 'Kaufpreis erstatten' }], [{ t: 'action', l: 'Ware einlagern' }]] },
        { t: 'action', l: 'Retoure abschließen' }, { t: 'end' }] },
      criteria: ['Start- und Endknoten', 'Entscheidung mit Guards [beschädigt]/[in Ordnung]', 'Eigener Endknoten im Zweig „beschädigt“', 'Teilung und Synchronisation für Erstattung/Einlagerung', 'Reihenfolge der Aktionen korrekt'] },
    { type: 'mc', q: '<p>Im Text steht: „<i>Liegt der Füllstand unter 20 %, erhält der Hausmeister eine Warnung.</i>“ Danach geht es in jedem Fall weiter. Wie modellierst du das?</p>', options: ['Teilung und Synchronisation', 'Entscheidung mit [Füllstand < 20 %] → Aktion „Warnung senden“ und [Füllstand ≥ 20 %] ohne Aktion, danach Zusammenführung', 'Nur eine Aktion „Warnung senden“ ohne Bedingung', 'Ein Ablaufende nach der Warnung', 'Ein Endknoten, weil der Prozess bei Warnung stoppt'], correct: [1] },
    { type: 'order', q: '<p>Typischer Ablauf beim Zeichnen eines Aktivitätsdiagramms in der Prüfung – sinnvolle Reihenfolge?</p>', items: ['Text in Schritte zerlegen und Signalwörter markieren (parallel, wenn, sonst, Ende)', 'Startknoten setzen', 'Aktionen in Reihenfolge zeichnen und mit Pfeilen verbinden', 'Entscheidungen mit Guards bzw. Teilungen/Synchronisationen einfügen', 'Endknoten setzen und auf Vollständigkeit prüfen'] },
  ],
},

// =====================================================================
{
  id: 'uml-weitere', area: 'planung', icon: '🧭',
  title: 'Zustands-, Sequenz- & Use-Case-Diagramm',
  summary: 'Zustände und Übergänge mit Ereignis[Bedingung]/Aktion, Lebenslinien und Nachrichten, Anwendungsfälle.',
  explain: `
<h2>UML-Zustandsdiagramm</h2>
<p>Zeigt die <b>Zustände</b> eines Objekts und die <b>Übergänge</b> (Transitionen) dazwischen.</p>
<ul><li><b>Zustand:</b> Rechteck mit abgerundeten Ecken, optional mit <code>entry/</code>, <code>do/</code>, <code>exit/</code>-Aktionen</li>
<li><b>Transition:</b> Pfeil, beschriftet mit <code>ereignis [bedingung] / aktion</code> – alle Teile optional</li>
<li><b>Zeitereignis:</b> <code>after(3 Monate)</code> · <b>Änderungsereignis:</b> <code>when(Bestand &lt; 10)</code></li>
<li>Startzustand ● und Endzustand ◉</li></ul>
<h3>Beispiel Benutzerkonto</h3>
<div class="table-wrap"><table><tr><th>Von</th><th>Transition</th><th>Nach</th></tr>
<tr><td>●</td><td>registrieren</td><td>Unbestätigt</td></tr>
<tr><td>Unbestätigt</td><td>E-Mail bestätigt</td><td>Aktiv</td></tr>
<tr><td>Aktiv</td><td>Login fehlgeschlagen [Fehlversuche = 3]</td><td>Gesperrt</td></tr>
<tr><td>Gesperrt</td><td>after(30 Minuten)</td><td>Aktiv</td></tr>
<tr><td>Aktiv</td><td>after(12 Monate ohne Login)</td><td>Inaktiv</td></tr>
<tr><td>Inaktiv</td><td>Login erfolgreich</td><td>Aktiv</td></tr>
<tr><td>Aktiv / Inaktiv</td><td>Löschantrag / Daten löschen</td><td>◉</td></tr></table></div>
<div class="box exam"><span class="box-title">Prüfungstipp</span>Erst <b>alle Zustände</b> aus dem Text sammeln, dann jede Regel als Pfeil umsetzen. Bedingungen aus Bewertungsfunktionen genau übernehmen, z. B. <code>bewerten() [Ergebnis 2..4]</code>. Regeln wie „wechselt <b>immer</b> nach …“ bedeuten: Übergang von <b>jedem</b> betroffenen Zustand aus.</div>

<h2>UML-Sequenzdiagramm</h2>
<p>Zeigt den <b>zeitlichen Ablauf von Nachrichten</b> zwischen Objekten.</p>
<ul><li><b>Lebenslinie:</b> Objekt <code>:Klasse</code> oben, gestrichelte Linie nach unten (Zeit läuft nach unten)</li>
<li><b>Aktivierungsbalken:</b> schmales Rechteck – Objekt ist gerade aktiv</li>
<li><b>Synchrone Nachricht:</b> durchgezogener Pfeil mit gefüllter Spitze → <code>methode(parameter)</code></li>
<li><b>Antwort:</b> gestrichelter Pfeil zurück mit Rückgabewert</li>
<li><b>Asynchrone Nachricht:</b> offene Pfeilspitze</li>
<li><b>Kombinierte Fragmente:</b> Rahmen mit <code>loop</code> (Schleife, z. B. <code>loop [für jedes Medikament]</code>), <code>alt</code> (Alternative mit [Bedingung] / [else]), <code>opt</code> (optional), <code>par</code> (parallel)</li></ul>
<pre><code>:UI            :Bestellservice        :Lager
 │ bestellen()       │                   │
 │──────────────────▶│ pruefeBestand(a)  │
 │                   │──────────────────▶│
 │                   │◀ ─ ─ ─ bestand ─ ─│
 │     ┌─alt─[bestand ≥ menge]───────────┐
 │     │             │ reservieren(a)    │
 │     │             │──────────────────▶│
 │     ├─[else]──────────────────────────┤
 │◀ ─ ─│─ ─ Fehlermeldung                │
 │     └─────────────────────────────────┘</code></pre>

<h2>Use-Case-Diagramm (Anwendungsfalldiagramm)</h2>
<p>Zeigt <b>Akteure</b> (Strichmännchen) und <b>Anwendungsfälle</b> (Ellipsen) innerhalb der <b>Systemgrenze</b> (Rechteck).</p>
<ul><li><code>«include»</code>: Der Basis-Use-Case enthält <b>immer</b> den anderen (Pfeil vom Basis- zum inkludierten Fall)</li>
<li><code>«extend»</code>: Erweiterung <b>unter Bedingung</b> (Pfeil vom erweiternden zum Basis-Use-Case, Extension Point)</li>
<li>Generalisierung zwischen Akteuren (z. B. Admin erbt von Benutzer)</li></ul>`,
  exercises: [
    { type: 'diagram', pts: 14, q: `<p><b>Zustandsdiagramm für Leihgeräte einer Schul-IT.</b> Folgende Regeln gelten:</p><ul>
      <li>Neu beschaffte Geräte sind im Zustand „Inventarisiert“. Nach der Einrichtung sind sie „Verfügbar“.</li>
      <li>Ein verfügbares Gerät kann ausgeliehen werden („Verliehen“). Bei Rückgabe ist es wieder „Verfügbar“.</li>
      <li>Wird ein verliehenes Gerät 14 Tage nach Fälligkeit nicht zurückgegeben, wechselt es in „Überfällig“; dabei wird eine Mahnung versendet.</li>
      <li>Wird ein Defekt gemeldet, wechselt ein Gerät aus „Verfügbar“ oder „Verliehen“ in „In Reparatur“. Nach erfolgreicher Reparatur ist es „Verfügbar“, ist die Reparatur nicht möglich, wird es ausgemustert (Ende).</li>
      <li>Ein überfälliges Gerät ist nach Rückgabe wieder verfügbar.</li></ul>`,
      diagram: { kind: 'states', states: ['Inventarisiert', 'Verfügbar', 'Verliehen', 'Überfällig', 'In Reparatur'],
        transitions: [['●', 'Inventarisiert', 'beschaffen'], ['Inventarisiert', 'Verfügbar', 'eingerichtet'], ['Verfügbar', 'Verliehen', 'ausleihen'], ['Verliehen', 'Verfügbar', 'zurückgeben'], ['Verliehen', 'Überfällig', 'after(14 Tage nach Fälligkeit) / Mahnung senden'], ['Überfällig', 'Verfügbar', 'zurückgeben'], ['Verfügbar', 'In Reparatur', 'Defekt gemeldet'], ['Verliehen', 'In Reparatur', 'Defekt gemeldet'], ['In Reparatur', 'Verfügbar', 'Reparatur [erfolgreich]'], ['In Reparatur', '◉ (Ende)', 'Reparatur [nicht möglich] / ausmustern']] },
      criteria: ['Startzustand und Endzustand vorhanden', 'Alle fünf Zustände korrekt benannt', 'Zeitereignis after(14 Tage) mit Aktion /Mahnung senden', 'Defekt-Übergänge von BEIDEN Zuständen (Verfügbar, Verliehen)', 'Reparatur mit zwei Guards [erfolgreich]/[nicht möglich]', 'Rückgabe aus Verliehen und aus Überfällig'] },
    { type: 'match', q: '<p>Ordne die Fragmente im Sequenzdiagramm zu.</p>', pairs: [['Wiederholung für jedes Element einer Liste', 'loop'], ['Entweder-oder mit [Bedingung] und [else]', 'alt'], ['Wird nur ausgeführt, wenn eine Bedingung erfüllt ist', 'opt'], ['Teilbereiche laufen gleichzeitig ab', 'par']] },
    { type: 'mc', q: '<p>Was beschreibt die Transitionsbeschriftung <code>zahlungEingegangen [Betrag ≥ Rechnungsbetrag] / Quittung senden</code>?</p>', options: ['Zustand / Ereignis / Aktion', 'Ereignis [Bedingung] / Aktion', 'Aktion [Ereignis] / Zustand', 'Methode [Rückgabewert] / Parameter', 'Akteur [Use-Case] / Beziehung'], correct: [1] },
    { type: 'mc', q: '<p>Im Use-Case-Diagramm eines Webshops gilt: Beim „Bestellen“ wird <b>immer</b> „Zahlungsart prüfen“ ausgeführt. Welche Beziehung ist richtig?</p>', options: ['«extend» von Zahlungsart prüfen zu Bestellen', '«include» von Bestellen zu Zahlungsart prüfen', 'Generalisierung', 'Assoziation zum Akteur', 'Komposition'], correct: [1] },
    { type: 'order', q: '<p>Ein Sequenzdiagramm für „Medikationsplan anzeigen“: Bringe die Nachrichten in die richtige zeitliche Reihenfolge.</p>', items: ['UI ruft <code>ladeMedikamente(patient)</code> bei Verordnungen auf', 'Verordnungen liefert die Medikamentenliste zurück', 'In einer <code>loop</code> für jedes Medikament ruft UI <code>getEinnahme(med, patient)</code> auf', '<code>alt [Einnahme leer]</code>: UI ruft <code>getStandard(med)</code> bei der Medikamenten-DB auf', 'UI ruft <code>zeigeEinnahme(text)</code> auf sich selbst auf'] },
    { type: 'text', q: '<p>Erläutern Sie, wofür <b>Aktivierungsbalken</b> und <b>gestrichelte Pfeile</b> in einem Sequenzdiagramm stehen. <span class="muted">(4 Punkte)</span></p>', keywords: [['aktiv', 'ausgeführt', 'Kontrolle'], ['Antwort', 'Rückgabe', 'return']],
      solution: '<p><b>Aktivierungsbalken:</b> Zeitraum, in dem ein Objekt aktiv ist, also eine Methode ausführt bzw. die Kontrolle hat.<br><b>Gestrichelter Pfeil:</b> Antwortnachricht (Rückgabe/return) an den Aufrufer, ggf. mit Rückgabewert.</p>' },
  ],
},

// =====================================================================
{
  id: 'rest-api', area: 'planung', icon: '🌐',
  title: 'REST-API, HTTP & OAuth2',
  summary: 'REST-Prinzipien, URL-Aufbau, HTTP-Methoden, Statuscodes, JSON, Authentifizierung mit API-Key, OAuth2 und JWT.',
  explain: `
<h2>Was ist eine REST-API?</h2>
<p><b>REST</b> (Representational State Transfer) ist ein Architekturstil für Web-Schnittstellen:</p>
<ul><li><b>Ressourcen</b> werden über eindeutige <b>URIs</b> adressiert (<code>/kunden/42</code>)</li>
<li>Zugriff über die <b>HTTP-Methoden</b> (GET, POST, PUT, PATCH, DELETE)</li>
<li><b>Zustandslos</b> (stateless): Jede Anfrage enthält alle nötigen Infos, der Server speichert keine Sitzung</li>
<li><b>Client-Server-Trennung</b>, Antworten können <b>gecacht</b> werden</li>
<li><b>Repräsentation</b> der Ressource meist als <b>JSON</b> (oder XML)</li></ul>
<h2>Aufbau einer URL</h2>
<pre><code>https://api.wetter.example/v2/forecast?city=Leipzig&amp;days=3&amp;apikey=AB12
└─┬─┘   └──────┬─────────┘└────┬─────┘ └──────────────┬──────────────┘
Protokoll     Host        Pfad (Ressource)    Query-Parameter (Schlüssel=Wert, mit &amp; getrennt)</code></pre>
<p>Ein <b>API-Key</b> identifiziert/authentifiziert den Client. Besser im HTTP-Header (z. B. <code>Authorization</code> / <code>X-Api-Key</code>) als in der URL, weil URLs in Logs und im Browserverlauf landen.</p>
<h2>HTTP-Methoden (CRUD)</h2>
<div class="table-wrap"><table><tr><th>Methode</th><th>Zweck</th><th>CRUD</th><th>idempotent?</th></tr>
<tr><td>GET</td><td>Ressource lesen</td><td>Read</td><td>ja</td></tr>
<tr><td>POST</td><td>Neue Ressource anlegen</td><td>Create</td><td>nein</td></tr>
<tr><td>PUT</td><td>Ressource vollständig ersetzen/anlegen</td><td>Update</td><td>ja</td></tr>
<tr><td>PATCH</td><td>Ressource teilweise ändern</td><td>Update</td><td>nicht garantiert</td></tr>
<tr><td>DELETE</td><td>Ressource löschen</td><td>Delete</td><td>ja</td></tr></table></div>
<p><b>Idempotent</b> = mehrfaches Ausführen hat dieselbe Wirkung wie einmaliges.</p>
<h2>Statuscodes</h2>
<div class="table-wrap"><table><tr><th>Gruppe</th><th>Bedeutung</th><th>Beispiele</th></tr>
<tr><td>1xx</td><td>Information</td><td>100 Continue</td></tr>
<tr><td>2xx</td><td><b>Erfolg</b> – Anfrage wurde erfolgreich verarbeitet</td><td>200 OK, 201 Created, 204 No Content</td></tr>
<tr><td>3xx</td><td>Umleitung</td><td>301 Moved Permanently, 304 Not Modified</td></tr>
<tr><td>4xx</td><td><b>Client-Fehler</b> – Anfrage fehlerhaft oder nicht erlaubt</td><td>400 Bad Request, 401 Unauthorized (nicht authentifiziert), 403 Forbidden (keine Berechtigung), 404 Not Found, 409 Conflict, 429 Too Many Requests</td></tr>
<tr><td>5xx</td><td><b>Server-Fehler</b></td><td>500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable</td></tr></table></div>
<h2>OAuth2 &amp; JWT</h2>
<p><b>OAuth2</b> ist ein offener Standard zur <b>Autorisierung</b>: Ein Client erhält Zugriff auf eine API, ohne dass die API selbst Passwörter verwalten muss. Ein zentraler <b>Autorisierungsserver</b> prüft die Identität (z. B. Client-ID + Client-Secret) und stellt ein zeitlich begrenztes <b>Access-Token</b> aus.</p>
<p><b>Ablauf (Client-Credentials-Flow, Maschine-zu-Maschine):</b></p>
<ol><li>Client wird registriert → erhält <b>Client-ID und Client-Secret</b></li>
<li>Zugangsdaten werden im eigenen System (z. B. ERP) konfiguriert</li>
<li>Client fordert ein Token an: <code>POST /oauth/token</code> mit ID + Secret</li>
<li>Autorisierungsserver stellt ein <b>Access-Token</b> (oft JWT) aus</li>
<li>Client ruft die API mit <code>Authorization: Bearer &lt;token&gt;</code> auf (z. B. <code>PUT /jobs/…</code>)</li>
<li>API <b>prüft die Signatur</b> und Ablaufzeit des Tokens und antwortet</li></ol>
<p><b>Ziele/Vorteile:</b> Zugangsdaten werden nicht an jede API weitergegeben, Tokens laufen ab und können eingeschränkt werden (Scopes), zentrale Benutzerverwaltung, Standard → fertige Identity-Provider (Microsoft, Google, Keycloak) nutzbar.</p>
<p><b>JWT</b> (JSON Web Token) = <code>Header.Payload.Signatur</code>, jeweils Base64URL-codiert. Die Payload enthält „Claims“ (Benutzer-ID, Rollen, Ablaufzeit <code>exp</code>). <b>Achtung:</b> Ein JWT ist <b>signiert, nicht verschlüsselt</b> – jeder kann den Inhalt lesen, aber nicht unbemerkt verändern.</p>`,
  exercises: [
    { type: 'text', q: '<p>Erläutern Sie das Konzept einer <b>REST-API</b>. <span class="muted">(3 Punkte)</span></p>', keywords: [['Ressource'], ['URI', 'URL'], ['HTTP', 'GET', 'POST'], ['zustandslos', 'stateless'], ['JSON', 'XML']],
      solution: '<p>REST ist ein Architekturstil für Webschnittstellen: Ressourcen werden über eindeutige URIs adressiert und mit den Standard-HTTP-Methoden (GET, POST, PUT, DELETE) bearbeitet. Die Kommunikation ist zustandslos (jede Anfrage enthält alle Informationen), Daten werden meist als JSON übertragen.</p>' },
    { type: 'match', q: '<p>Gegeben ist der Request<br><code>GET https://api.mensa.example/v1/menu?date=2027-03-01&amp;lang=de&amp;token=Z9X8</code><br>Ordne die Bestandteile zu.</p>', pairs: [['https', 'Protokoll (verschlüsselte Übertragung)'], ['api.mensa.example', 'Host / Server der API'], ['/v1/menu', 'Pfad: Version und abgefragte Ressource'], ['date=2027-03-01', 'Query-Parameter: gewünschter Tag'], ['lang=de', 'Query-Parameter: Sprache der Antwort'], ['token=Z9X8', 'Zugangsschlüssel zur Authentifizierung']] },
    { type: 'match', q: '<p>Ordne die HTTP-Methoden zu.</p>', pairs: [['Neue Bestellung anlegen', 'POST'], ['Alle Bestellungen eines Kunden abrufen', 'GET'], ['Bestellung vollständig durch neue Daten ersetzen', 'PUT'], ['Nur die Lieferadresse einer Bestellung ändern', 'PATCH'], ['Bestellung stornieren/entfernen', 'DELETE']] },
    { type: 'match', q: '<p>Ordne den Statuscodes ihre Gruppe zu.</p>', pairs: [['201 Created', '2xx – Erfolg'], ['204 No Content', '2xx – Erfolg'], ['401 Unauthorized', '4xx – Client-Fehler'], ['404 Not Found', '4xx – Client-Fehler'], ['503 Service Unavailable', '5xx – Server-Fehler'], ['301 Moved Permanently', '3xx – Umleitung']] },
    { type: 'mc', q: '<p>Eine API antwortet mit <b>403</b>. Was bedeutet das?</p>', options: ['Die Ressource existiert nicht.', 'Der Client ist zwar bekannt/authentifiziert, hat aber keine Berechtigung für diese Ressource.', 'Der Server ist überlastet.', 'Die Anfrage war erfolgreich, es gibt aber keinen Inhalt.', 'Die Ressource wurde verschoben.'], correct: [1], explain: '<p>401 = nicht (gültig) angemeldet, 403 = angemeldet, aber nicht berechtigt.</p>' },
    { type: 'order', q: '<p>Bringe den OAuth2-Ablauf (Client-Credentials) in die richtige Reihenfolge.</p>', items: ['Registrierung des Clients: Ausstellung von Client-ID und Client-Secret', 'Hinterlegen der Zugangsdaten in der Schnittstellenkonfiguration der eigenen Software', 'Token-Anfrage: POST /oauth/token mit Client-ID und Secret', 'Autorisierungsserver stellt ein Access-Token (JWT) aus', 'API-Aufruf mit Bearer-Token, z. B. PUT /auftraege/17', 'API prüft Signatur und Gültigkeit des Tokens'] },
    { type: 'mc', q: '<p>Welche Aussage zu einem <b>JWT</b> ist richtig?</p>', options: ['Der Inhalt ist verschlüsselt und kann nur vom Server gelesen werden.', 'Es besteht aus Header, Payload und Signatur; die Signatur schützt vor unbemerkter Veränderung.', 'Es enthält immer das Passwort des Benutzers.', 'Es ist unbegrenzt gültig.', 'Es kann nur in XML übertragen werden.'], correct: [1] },
    { type: 'text', q: '<p>Erläutern Sie ein <b>Ziel</b> und einen <b>Vorteil</b> von OAuth2. <span class="muted">(6 Punkte)</span></p>', keywords: [['Zugangsdaten', 'Passwort', 'Credentials'], ['Token'], ['zentral', 'Autorisierungsserver'], ['Standard', 'Identity', 'Provider'], ['ablauf', 'zeitlich', 'begrenzt', 'Scope']],
      solution: '<p><b>Ziel:</b> Sicherer, delegierter Zugriff auf eine API, ohne dass die Zugangsdaten (Passwort/Secret) an die API selbst weitergegeben werden. Die Authentifizierung übernimmt ein zentraler, vertrauenswürdiger Autorisierungsserver, der ein zeitlich begrenztes Token ausstellt.</p><p><b>Vorteil:</b> Weit verbreiteter Standard – vorhandene Identity-Provider (z. B. Microsoft Entra ID, Google, Keycloak) können schnell eingebunden werden; Tokens sind zeitlich begrenzt und auf Rechte (Scopes) einschränkbar; die API muss das Token nur über die Signatur prüfen, ohne den Autorisierungsserver bei jeder Anfrage zu kontaktieren.</p>' },
  ],
},

// =====================================================================
{
  id: 'it-sicherheit', area: 'planung', icon: '🔐',
  title: 'IT-Sicherheit & Kryptografie',
  summary: 'Schutzziele, symmetrisch/asymmetrisch/hybrid, RSA, Hash, Signatur, Passwort-Hashing mit Salt, TLS-Zertifikate.',
  explain: `
<h2>Schutzziele (BSI)</h2>
<dl class="terms">
<dt>Vertraulichkeit</dt><dd>Nur Berechtigte können Daten lesen. Maßnahme: Verschlüsselung, Zugriffsrechte.</dd>
<dt>Integrität</dt><dd>Daten sind <b>vollständig und unverändert</b>; Manipulationen werden erkannt. Maßnahme: Hashwerte, MAC/HMAC, digitale Signatur.</dd>
<dt>Verfügbarkeit</dt><dd>Systeme und Daten stehen bei Bedarf zur Verfügung. Maßnahme: Redundanz, Backups, USV.</dd>
<dt>(erweitert) Authentizität, Verbindlichkeit/Nichtabstreitbarkeit</dt><dd>Echtheit des Absenders; Handlung kann nicht abgestritten werden → digitale Signatur.</dd></dl>
<h2>Verschlüsselung</h2>
<div class="table-wrap"><table><tr><th></th><th>Symmetrisch</th><th>Asymmetrisch</th></tr>
<tr><td>Schlüssel</td><td>ein gemeinsamer geheimer Schlüssel</td><td>Schlüsselpaar: öffentlicher + privater Schlüssel</td></tr>
<tr><td>Beispiele</td><td>AES (128/256 Bit), ChaCha20</td><td>RSA, ECC (elliptische Kurven)</td></tr>
<tr><td>Vorteil</td><td>sehr schnell, wenig Rechenleistung</td><td>kein geheimer Schlüsselaustausch nötig</td></tr>
<tr><td>Nachteil</td><td>Schlüsselaustausch-Problem, viele Schlüssel bei vielen Partnern</td><td>langsam, rechenintensiv, lange Schlüssel</td></tr></table></div>
<h3>RSA</h3>
<p>Asymmetrisches Verfahren. Sicherheit beruht darauf, dass sich das Produkt zweier sehr großer Primzahlen praktisch nicht faktorisieren lässt. Verschlüsseln mit dem <b>öffentlichen</b> Schlüssel des Empfängers, entschlüsseln mit dessen <b>privatem</b> Schlüssel. Signieren umgekehrt: mit dem eigenen <b>privaten</b> Schlüssel. Übliche Schlüssellängen: 2048–4096 Bit.</p>
<div class="box warn"><span class="box-title">Ist RSA für kleine IoT-Sensoren sinnvoll?</span>Eher <b>nein</b>: rechen- und damit energieintensiv (Batteriebetrieb!), Chiffrat mindestens so groß wie der Schlüssel (2048 Bit = 256 Byte) – bei Funkprotokollen mit wenigen Byte Nutzlast (z. B. LoRaWAN) kaum übertragbar. Besser: symmetrische Verschlüsselung (AES-128, in LoRaWAN bereits integriert) und ein <b>MAC</b> zur Integritätssicherung. Außerdem schützt Verschlüsselung allein nicht automatisch die Integrität.</div>
<h3>Hybride Verschlüsselung (z. B. TLS)</h3>
<ol><li>Mit <b>asymmetrischen</b> Verfahren wird ein zufälliger <b>symmetrischer Sitzungsschlüssel</b> sicher ausgetauscht bzw. vereinbart (und der Server über sein Zertifikat authentifiziert).</li>
<li>Die eigentlichen Daten werden <b>symmetrisch</b> (z. B. AES) und damit schnell verschlüsselt.</li></ol>
<p>So kombiniert man den sicheren Schlüsselaustausch der asymmetrischen mit der Geschwindigkeit der symmetrischen Verschlüsselung. (In TLS 1.3 wird der Sitzungsschlüssel per Diffie-Hellman-Verfahren vereinbart.)</p>
<h2>Hash, MAC und digitale Signatur</h2>
<ul><li><b>Hashfunktion</b> (SHA-256, SHA-3): Einwegfunktion, erzeugt einen Fingerabdruck fester Länge. Kleine Änderung → völlig anderer Hash.</li>
<li><b>MAC / HMAC</b>: Hash mit gemeinsamem geheimen Schlüssel → Integrität + Authentizität (symmetrisch).</li>
<li><b>Digitale Signatur</b>: Absender bildet Hash der Nachricht und verschlüsselt ihn mit seinem <b>privaten</b> Schlüssel. Empfänger entschlüsselt mit dem <b>öffentlichen</b> Schlüssel des Absenders, bildet selbst den Hash und vergleicht → Integrität, Authentizität, Nichtabstreitbarkeit.</li></ul>
<h2>Passwörter speichern</h2>
<p>Nie im Klartext und nicht reversibel verschlüsselt, sondern <b>gehasht mit Salt</b>: Für jeden Benutzer wird ein zufälliger <b>Salt</b> erzeugt, mit dem Passwort kombiniert und durch eine <b>langsame</b> Passwort-Hashfunktion (bcrypt, scrypt, Argon2, PBKDF2) geschickt. Gespeichert werden Salt + Hash. Beim Login wird das eingegebene Passwort mit dem gespeicherten Salt erneut gehasht und verglichen. Der Salt verhindert Rainbow-Table-Angriffe und dass gleiche Passwörter gleiche Hashes ergeben. Optional zusätzlich ein geheimer <b>Pepper</b>.</p>
<h2>Zertifikate (X.509)</h2>
<ul><li><b>Subject / Common Name (CN):</b> für wen (welche Domain) das Zertifikat ausgestellt ist; <b>Subject Alternative Names</b> = weitere gültige Domains</li>
<li><b>Issuer:</b> ausstellende Zertifizierungsstelle (CA), die die Identität bestätigt und das Zertifikat signiert</li>
<li><b>Valid from / Valid until:</b> Gültigkeitszeitraum – danach wird das Zertifikat nicht mehr akzeptiert</li>
<li><b>Public Key:</b> öffentlicher Schlüssel des Servers · <b>Serial Number:</b> eindeutige Nummer (z. B. für Sperrlisten) · <b>Fingerprint:</b> Hash über das Zertifikat</li></ul>`,
  exercises: [
    { type: 'mc', q: '<p>Ein Kunde befürchtet, dass Messwerte während der Übertragung <b>unbemerkt verändert</b> werden. Welches Schutzziel ist betroffen?</p>', options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Anonymität', 'Skalierbarkeit'], correct: [1] },
    { type: 'match', q: '<p>Ordne die Maßnahmen dem primär unterstützten Schutzziel zu.</p>', pairs: [['AES-Verschlüsselung der Datenbank', 'Vertraulichkeit'], ['HMAC über jedes Datenpaket', 'Integrität'], ['Gespiegelter Server in zweitem Rechenzentrum', 'Verfügbarkeit'], ['Tägliche Backups mit Wiederherstellungstest', 'Verfügbarkeit'], ['Rollenbasierte Zugriffsrechte', 'Vertraulichkeit'], ['Prüfsumme (SHA-256) eines Downloads vergleichen', 'Integrität']] },
    { type: 'text', q: '<p>Erläutern Sie ein Verfahren, mit dem sichergestellt werden kann, dass Daten während der Übertragung <b>nicht unbemerkt manipuliert</b> werden. <span class="muted">(4 Punkte)</span></p>', keywords: [['Hash', 'Prüfsumme'], ['Signatur', 'MAC', 'HMAC'], ['privat', 'Schlüssel'], ['vergleich']],
      solution: '<p><b>Digitale Signatur:</b> Der Sender bildet einen Hashwert der Daten und verschlüsselt ihn mit seinem privaten Schlüssel (Signatur). Der Empfänger entschlüsselt die Signatur mit dem öffentlichen Schlüssel des Senders, berechnet den Hash der empfangenen Daten selbst und vergleicht beide Werte. Stimmen sie nicht überein, wurden die Daten verändert.</p><p><i>Alternativ:</i> <b>HMAC</b> – Hash über Daten + gemeinsamen geheimen Schlüssel; der Empfänger berechnet den HMAC erneut und vergleicht.</p>' },
    { type: 'text', q: '<p>Erläutern Sie das Prinzip der <b>hybriden Verschlüsselung</b>. <span class="muted">(4 Punkte)</span></p>', keywords: [['asymmetrisch'], ['symmetrisch'], ['Sitzungsschlüssel', 'Session', 'Schlüssel austauschen', 'Schlüsselaustausch'], ['schnell', 'Performance']],
      solution: '<p>Kombination aus asymmetrischer und symmetrischer Verschlüsselung: Über ein asymmetrisches Verfahren (z. B. RSA bzw. Diffie-Hellman) wird ein zufälliger symmetrischer Sitzungsschlüssel sicher ausgetauscht. Die eigentlichen Nutzdaten werden anschließend mit diesem Schlüssel symmetrisch (z. B. AES) verschlüsselt. Vorteil: sicherer Schlüsselaustausch + hohe Geschwindigkeit.</p>' },
    { type: 'text', q: '<p>In einer Datenbank sollen Benutzerpasswörter gespeichert werden. Nennen Sie eine geeignete Möglichkeit und beschreiben Sie das Verfahren. <span class="muted">(3 Punkte)</span></p>', keywords: [['Hash'], ['Salt'], ['bcrypt', 'Argon2', 'scrypt', 'PBKDF2'], ['vergleich']],
      solution: '<p><b>Hashen mit Salt</b> (z. B. bcrypt/Argon2): Pro Benutzer wird ein zufälliger Salt erzeugt, an das Passwort angehängt und daraus ein Hashwert berechnet. In der Datenbank werden nur Salt und Hash gespeichert. Beim Login wird das eingegebene Passwort mit dem gespeicherten Salt gehasht und mit dem gespeicherten Hash verglichen. Der Salt verhindert Rainbow-Table-Angriffe.</p>' },
    { type: 'text', q: '<p>Ein Kollege möchte jeden Messwert von batteriebetriebenen Funksensoren mit <b>RSA-2048</b> verschlüsseln. Begründen Sie, ob das sinnvoll ist. <span class="muted">(3 Punkte)</span></p>', keywords: [['rechen', 'Energie', 'Batterie', 'Strom'], ['groß', 'Datenmenge', 'Byte', 'Nutzlast'], ['AES', 'symmetrisch']],
      solution: '<p><b>Nicht sinnvoll:</b> RSA ist rechenintensiv und verbraucht viel Energie (Batteriebetrieb), das Chiffrat ist mind. 256 Byte groß und passt kaum in die kleinen Funkpakete. Besser ist symmetrische Verschlüsselung (z. B. AES-128, bei LoRaWAN integriert) plus MAC; RSA höchstens einmalig für Schlüsselaustausch.</p>' },
    { type: 'match', q: '<p>Ordne die Begriffe aus einem TLS-Zertifikat zu.</p>', pairs: [['Common Name (CN)', 'Domain, für die das Zertifikat ausgestellt wurde'], ['Issuer', 'Zertifizierungsstelle, die das Zertifikat signiert hat'], ['Valid until', 'Ende der Gültigkeit des Zertifikats'], ['Alternative Names', 'Weitere Domains, für die das Zertifikat gilt'], ['Key 4096 bits', 'Länge des öffentlichen Schlüssels']] },
    { type: 'mc', q: '<p>Welcher Schlüssel wird beim <b>Signieren</b> einer Nachricht verwendet?</p>', options: ['Öffentlicher Schlüssel des Empfängers', 'Privater Schlüssel des Absenders', 'Öffentlicher Schlüssel des Absenders', 'Privater Schlüssel des Empfängers', 'Ein symmetrischer Sitzungsschlüssel'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'iot-funk', area: 'planung', icon: '📡',
  title: 'IoT & Funktechnologien',
  summary: 'LoRa/LoRaWAN, NB-IoT, WLAN, Bluetooth LE, ZigBee: Reichweite, Energiebedarf, Datenrate – richtig auswählen.',
  explain: `
<h2>Auswahlkriterien</h2>
<p>Reichweite · Energiebedarf (Batterie!) · Datenrate · Kosten (Lizenz, Gebühren) · Infrastruktur · Sicherheit · Anzahl Geräte</p>
<div class="table-wrap"><table><tr><th>Technik</th><th>Reichweite</th><th>Datenrate</th><th>Energie</th><th>Typisch für</th></tr>
<tr><td><b>LoRa / LoRaWAN</b></td><td>2–5 km Stadt, 10–15+ km Land</td><td>sehr gering (0,3–50 kbit/s)</td><td>sehr gering (Jahre mit Batterie)</td><td>Sensoren auf Feldern, Smart City, Zählerstände</td></tr>
<tr><td><b>NB-IoT / LTE-M</b></td><td>Mobilfunknetz</td><td>gering</td><td>gering</td><td>Sensoren mit Mobilfunkabdeckung, SIM + Gebühren</td></tr>
<tr><td><b>WLAN</b></td><td>~50–100 m</td><td>sehr hoch</td><td>hoch</td><td>Büro, Video, große Datenmengen</td></tr>
<tr><td><b>Bluetooth LE</b></td><td>~10–50 m</td><td>mittel</td><td>gering</td><td>Wearables, Beacons</td></tr>
<tr><td><b>ZigBee</b></td><td>~10–100 m (Mesh)</td><td>gering</td><td>gering</td><td>Smart Home, Gebäudeautomation</td></tr></table></div>
<h2>LoRa / LoRaWAN</h2>
<ul><li><b>LoRa</b> (Long Range) = Funkmodulation (Chirp Spread Spectrum) im lizenzfreien <b>ISM-Band</b> (in Europa 868 MHz)</li>
<li><b>LoRaWAN</b> = Netzwerkprotokoll darüber: Endgeräte → <b>Gateways</b> → Netzwerkserver → Anwendungsserver (Stern-Topologie)</li>
<li>Sicherheit integriert: <b>AES-128</b>-Verschlüsselung und Integritätsprüfung (MIC)</li>
<li>Einschränkungen: kleine Nutzlast (wenige Dutzend bis ~240 Byte), Duty-Cycle-Begrenzung (Sendezeit max. ca. 1 %), nicht für Echtzeit/große Daten</li></ul>
<div class="box exam"><span class="box-title">Argumentieren in der Prüfung</span>Immer <b>Merkmal + Projektbezug</b>: „Große Reichweite → wenige Gateways decken die weit verteilten Felder ab, ohne dass dort WLAN nötig ist.“ – „Geringer Energieverbrauch → Sensoren ohne Stromanschluss laufen jahrelang mit Batterie.“ – „Geringe Datenrate reicht, da nur wenige Byte Messwerte (Feuchte, Temperatur) übertragen werden.“</div>`,
  exercises: [
    { type: 'mc', q: '<p>Welche <b>drei</b> Merkmale beschreiben LoRa? <span class="muted">(Wähle 3)</span></p>', options: ['Große Reichweite', 'Sehr hohe Datenrate für Videostreaming', 'Geringer Energieverbrauch', 'Nutzt lizenzfreie Frequenzbänder', 'Benötigt zwingend einen Kabelanschluss', 'Funktioniert nur innerhalb von Gebäuden'], correct: [0, 2, 3] },
    { type: 'text', q: '<p>Auf einem 40 Hektar großen Weinberg ohne Stromanschluss sollen Bodenfeuchte-Sensoren Messwerte senden. Erläutern Sie <b>zwei Gründe</b>, warum LoRaWAN geeignet ist. <span class="muted">(6 Punkte)</span></p>', keywords: [['Reichweite', 'km', 'Entfernung'], ['Energie', 'Batterie', 'Strom'], ['Datenmenge', 'Datenrate', 'kleine'], ['Kosten', 'lizenzfrei', 'Gateway']],
      solution: '<ul><li><b>Große Reichweite</b> (mehrere km): Wenige Gateways genügen, um den gesamten Weinberg abzudecken – WLAN würde dort nicht reichen.</li><li><b>Sehr geringer Energieverbrauch</b>: Da es keinen Stromanschluss gibt, können die Sensoren jahrelang mit Batterie betrieben werden.</li><li><b>Geringe Datenrate ausreichend</b>: Es werden nur wenige Byte (Feuchtewerte) in Intervallen übertragen.</li><li><b>Lizenzfreies Band</b>: keine Mobilfunkgebühren pro Sensor.</li></ul>' },
    { type: 'match', q: '<p>Welche Funktechnik passt am besten?</p>', pairs: [['Smartwatch koppelt sich mit dem Smartphone', 'Bluetooth LE'], ['Videoüberwachung im Lagerbüro mit hoher Bandbreite', 'WLAN'], ['Wasserzähler in Kellern einer ganzen Stadt, batteriebetrieben', 'LoRaWAN'], ['Vernetzte Lichtschalter im Smart Home als Mesh-Netz', 'ZigBee']] },
    { type: 'mc', q: '<p>Welche Aussage zu LoRaWAN ist <b>falsch</b>?</p>', options: ['Endgeräte senden an Gateways.', 'Die Daten werden mit AES-128 verschlüsselt.', 'Es eignet sich gut für das Streamen von HD-Videos.', 'Es arbeitet in Europa im 868-MHz-Band.', 'Sendezeit ist durch einen Duty-Cycle begrenzt.'], correct: [2] },
  ],
},

// =====================================================================
{
  id: 'qualitaet', area: 'planung', icon: '✅',
  title: 'Softwarequalität (ISO/IEC 25010)',
  summary: 'Produktqualitätsmerkmale wie Zuverlässigkeit, Benutzbarkeit, Wartbarkeit, Sicherheit – mit Teilmerkmalen und Maßnahmen.',
  explain: `
<h2>Produktqualitätsmodell nach ISO/IEC 25010</h2>
<div class="table-wrap"><table><tr><th>Merkmal</th><th>Beschreibung</th><th>Teilmerkmale (Auswahl)</th></tr>
<tr><td><b>Funktionale Eignung</b></td><td>Software erfüllt die geforderten Funktionen korrekt und vollständig.</td><td>Vollständigkeit, Korrektheit, Angemessenheit</td></tr>
<tr><td><b>Leistungseffizienz</b></td><td>Antwortzeiten und Ressourcenverbrauch im Verhältnis zur Leistung.</td><td>Zeitverhalten, Ressourcennutzung, Kapazität</td></tr>
<tr><td><b>Kompatibilität</b></td><td>Zusammenarbeit mit anderen Systemen, Datenaustausch.</td><td>Koexistenz, Interoperabilität</td></tr>
<tr><td><b>Benutzbarkeit</b> (2023: Interaktionsfähigkeit)</td><td>Software ist leicht erlernbar und effizient bedienbar.</td><td>Erlernbarkeit, Bedienbarkeit, Schutz vor Fehlbedienung, Barrierefreiheit (Zugänglichkeit), Ästhetik</td></tr>
<tr><td><b>Zuverlässigkeit</b></td><td>Software erbringt ihre Leistung unter festgelegten Bedingungen über einen Zeitraum fehlerfrei.</td><td>Reife (Fehlerfreiheit), Verfügbarkeit, Fehlertoleranz, Wiederherstellbarkeit</td></tr>
<tr><td><b>Sicherheit</b> (Security)</td><td>Schutz von Daten vor unbefugtem Zugriff.</td><td>Vertraulichkeit, Integrität, Nachweisbarkeit, Authentizität</td></tr>
<tr><td><b>Wartbarkeit</b></td><td>Software lässt sich mit geringem Aufwand ändern, korrigieren, erweitern.</td><td>Modularität, Wiederverwendbarkeit, Analysierbarkeit, Änderbarkeit, Testbarkeit</td></tr>
<tr><td><b>Übertragbarkeit</b> (2023: Flexibilität)</td><td>Software lässt sich auf andere Umgebungen übertragen.</td><td>Anpassbarkeit, Installierbarkeit, Austauschbarkeit, Skalierbarkeit</td></tr>
<tr><td><b>Betriebssicherheit</b> (Safety, neu 2023)</td><td>Keine Gefährdung von Menschen/Umwelt.</td><td>Ausfallsicherheit, Gefahrenwarnung</td></tr></table></div>
<div class="box exam"><span class="box-title">Formulierungshilfe</span><b>Zuverlässigkeit:</b> „Die App soll unter den festgelegten Bedingungen über einen bestimmten Zeitraum fehlerfrei funktionieren, auch bei Fehlern (z. B. Funkabbruch) weiterarbeiten (Fehlertoleranz) und nach einem Ausfall schnell wieder verfügbar sein (Wiederherstellbarkeit).“</div>
<h2>Weitere Qualitätsbegriffe</h2>
<ul><li><b>Funktionale vs. nicht-funktionale Anforderungen:</b> WAS soll das System tun (z. B. „Rechnung als PDF erzeugen“) vs. WIE GUT (z. B. „Antwortzeit unter 2 Sekunden“, „99,5 % Verfügbarkeit“).</li>
<li><b>Clean Code</b>, Code-Reviews, Coding-Guidelines, statische Codeanalyse, automatisierte Tests, Continuous Integration unterstützen die Wartbarkeit.</li></ul>`,
  exercises: [
    { type: 'match', q: '<p>Ordne die Anforderungen dem ISO-25010-Merkmal zu.</p>', pairs: [['Die App startet in unter 2 Sekunden.', 'Leistungseffizienz'], ['Bei Verbindungsabbruch gehen keine Eingaben verloren.', 'Zuverlässigkeit'], ['Neue Mitarbeitende können die App ohne Schulung bedienen.', 'Benutzbarkeit'], ['Neue Zahlungsarten lassen sich mit wenig Aufwand ergänzen.', 'Wartbarkeit'], ['Die App läuft auf Android und iOS.', 'Übertragbarkeit'], ['Die App tauscht Daten mit dem vorhandenen ERP-System aus.', 'Kompatibilität'], ['Nur angemeldete Benutzer sehen Patientendaten.', 'Sicherheit']] },
    { type: 'text', q: '<p>Beschreiben Sie das Qualitätsmerkmal <b>Zuverlässigkeit</b> und nennen und beschreiben Sie ein <b>weiteres</b> Produktqualitätsmerkmal der ISO/IEC 25010. <span class="muted">(5 Punkte)</span></p>', keywords: [['fehlerfrei', 'Fehlertoleranz', 'Ausfall'], ['Verfügbar'], ['Wiederherstell'], ['Benutzbarkeit', 'Wartbarkeit', 'Effizienz', 'Sicherheit', 'Kompatibilität', 'Übertragbarkeit', 'funktionale']],
      solution: '<p><b>Zuverlässigkeit:</b> Fähigkeit der Software, ihr Leistungsniveau unter festgelegten Bedingungen über einen bestimmten Zeitraum zu bewahren: wenig Fehler (Reife), hohe Verfügbarkeit, Weiterarbeiten trotz Fehlern (Fehlertoleranz), schnelle Wiederherstellung nach Ausfällen.</p><p><b>Weiteres Merkmal, z. B. Benutzbarkeit:</b> Software ist für die Zielgruppe leicht verständlich, erlernbar und effizient bedienbar, schützt vor Fehlbedienung und ist barrierefrei.</p>' },
    { type: 'mc', q: '<p>Welche Anforderung ist <b>nicht-funktional</b>?</p>', options: ['Der Benutzer kann eine Bestellung stornieren.', 'Das System erzeugt monatlich eine Umsatzstatistik.', 'Die Suchergebnisse erscheinen innerhalb von 1 Sekunde.', 'Der Admin kann Benutzer sperren.', 'Kunden können Artikel in einen Warenkorb legen.'], correct: [2] },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Teilmerkmale gehören zur Wartbarkeit?</p>', options: ['Modularität', 'Fehlertoleranz', 'Testbarkeit', 'Erlernbarkeit', 'Zeitverhalten', 'Interoperabilität'], correct: [0, 2] },
  ],
},

// =====================================================================
{
  id: 'barrierefreiheit-ux', area: 'planung', icon: '♿',
  title: 'Barrierefreiheit, UX & Mockups',
  summary: 'WCAG-Prinzipien, BITV/BFSG, Maßnahmen für barrierefreie Software, Dialoggrundsätze, Wireframe/Mockup/Prototyp.',
  explain: `
<h2>Barrierefreie Software</h2>
<p>Software soll von <b>allen Menschen</b> genutzt werden können – auch mit Seh-, Hör-, motorischen oder kognitiven Einschränkungen. Rechtlicher Rahmen: <b>BITV 2.0</b> (öffentliche Stellen), <b>Barrierefreiheitsstärkungsgesetz (BFSG)</b> seit 28.06.2025 für viele Produkte/Dienstleistungen der Privatwirtschaft (z. B. Onlineshops, Banking-Apps). Technische Grundlage: <b>WCAG</b> mit vier Prinzipien:</p>
<div class="table-wrap"><table><tr><th>Prinzip / Anforderung</th><th>Maßnahmen</th></tr>
<tr><td><b>Wahrnehmbar</b> – Informationen müssen erkennbar sein</td><td>Alternativtexte für Bilder/Icons, ausreichender Farbkontrast (mind. 4,5:1), Information nicht nur über Farbe, Untertitel für Videos, skalierbare Schrift</td></tr>
<tr><td><b>Bedienbar</b> – alle Funktionen nutzbar</td><td>Vollständige Tastaturbedienung, sichtbarer Fokus, ausreichend große Schaltflächen (Touch-Ziele), genug Zeit, keine blinkenden Inhalte</td></tr>
<tr><td><b>Verständlich</b></td><td>Einfache Sprache, eindeutige Beschriftungen, konsistente Navigation, hilfreiche Fehlermeldungen</td></tr>
<tr><td><b>Robust</b> – kompatibel mit Hilfstechniken</td><td>Semantisches HTML, Unterstützung von Screenreadern (z. B. TalkBack/VoiceOver), ARIA-Attribute</td></tr></table></div>
<h2>Dialoggestaltung (DIN EN ISO 9241-110)</h2>
<p>Aufgabenangemessenheit · Selbstbeschreibungsfähigkeit · Erwartungskonformität · Erlernbarkeit · Steuerbarkeit · Robustheit gegen Benutzungsfehler (Fehlertoleranz) · Benutzerbindung (früher: Individualisierbarkeit)</p>
<h2>Wireframe – Mockup – Prototyp</h2>
<ul><li><b>Wireframe:</b> grobe Skizze von Layout und Struktur (Kästen, Platzhalter)</li>
<li><b>Mockup:</b> detaillierter, statischer Entwurf mit Bedienelementen, Beschriftungen, ggf. Farben</li>
<li><b>Prototyp:</b> klickbar/interaktiv, simuliert Abläufe</li></ul>
<p><b>Vorteile von Mockups:</b> frühes Feedback vom Kunden, Missverständnisse und Anforderungsfehler früh erkennen (günstig zu ändern), gemeinsame Diskussionsgrundlage für Team und Auftraggeber, Usability früh testbar, Grundlage für Entwicklung und Aufwandsschätzung.</p>
<div class="box exam"><span class="box-title">Mockup in der Prüfung skizzieren</span><ul>
<li><b>Alle geforderten Daten</b> mit Beschriftung (Label) und passendem Element: Textfeld, Datumsauswahl (Datepicker), <b>Dropdown/Combobox</b> für vorgegebene Werte (z. B. „Krankenkassen sind hinterlegt“), Radiobuttons, Checkbox</li>
<li>Pflichtfelder kennzeichnen (*), Buttons „Speichern“ und „Abbrechen“</li>
<li>Für Daten im Zeitverlauf: <b>Diagramm</b> (Linien-/Balkendiagramm) + Datumsauswahl „von – bis“; für Füllstand: Fortschrittsbalken/Tankgrafik mit Prozentwert</li>
<li>Navigation (Zurück-Pfeil, Titel) nicht vergessen</li></ul></div>`,
  exercises: [
    { type: 'text', q: '<p>Eine Vereins-App soll barrierefrei werden. Beschreiben Sie <b>zwei Anforderungen</b> an barrierefreie Software und jeweils eine geeignete <b>Maßnahme</b>. <span class="muted">(8 Punkte)</span></p>', keywords: [['wahrnehmbar', 'Kontrast', 'Alternativtext', 'Alt-Text'], ['bedienbar', 'Tastatur', 'Touch', 'Schaltfläche'], ['verständlich', 'einfache Sprache'], ['robust', 'Screenreader'], ['Schrift', 'skalier', 'vergrößer']],
      solution: '<div class="table-wrap"><table><tr><th>Anforderung</th><th>Maßnahme</th></tr><tr><td><b>Wahrnehmbarkeit:</b> Inhalte müssen auch bei Sehschwäche erkennbar sein.</td><td>Hoher Farbkontrast, skalierbare Schriftgrößen, Alternativtexte für Bilder.</td></tr><tr><td><b>Bedienbarkeit:</b> Alle Funktionen müssen ohne Maus/präzise Gesten nutzbar sein.</td><td>Ausreichend große Touch-Flächen, vollständige Tastatur-/Sprachsteuerung.</td></tr><tr><td><b>Robustheit:</b> Kompatibilität mit Hilfstechnologien.</td><td>Unterstützung von Screenreadern durch korrekte Beschriftung aller Bedienelemente.</td></tr><tr><td><b>Verständlichkeit</b></td><td>Einfache Sprache, verständliche Fehlermeldungen mit Lösungshinweis.</td></tr></table></div>' },
    { type: 'text', q: '<p>Beschreiben Sie <b>zwei Vorteile</b>, die sich aus der Erstellung von Mockups in der App-Entwicklung ergeben. <span class="muted">(4 Punkte)</span></p>', keywords: [['Feedback', 'Kunde', 'Abstimmung'], ['früh', 'Fehler', 'Missverständnis'], ['Kosten', 'günstig', 'Aufwand'], ['Grundlage', 'Kommunikation']],
      solution: '<ul><li>Der Kunde kann früh Feedback geben; Missverständnisse in den Anforderungen werden erkannt, bevor teuer programmiert wird.</li><li>Gemeinsame, anschauliche Diskussionsgrundlage für Entwickler, Designer und Auftraggeber.</li><li>Usability kann früh mit echten Anwendern getestet werden.</li><li>Grundlage für Aufwandsschätzung und Umsetzung.</li></ul>' },
    { type: 'match', q: '<p>Welches Bedienelement passt am besten?</p>', pairs: [['Auswahl der Krankenkasse aus einer hinterlegten Liste', 'Dropdown-Liste'], ['Eingabe des Geburtsdatums', 'Datumsauswahl (Datepicker)'], ['Geschlecht: genau eine von wenigen Optionen', 'Radiobuttons'], ['Zustimmung zur Datenschutzerklärung', 'Checkbox'], ['Wasserverbrauch der letzten 30 Tage', 'Liniendiagramm'], ['Aktueller Füllstand eines Tanks in Prozent', 'Fortschrittsbalken / Füllstandsanzeige']] },
    { type: 'match', q: '<p>Ordne die Maßnahme dem WCAG-Prinzip zu.</p>', pairs: [['Alternativtext für ein Produktfoto', 'Wahrnehmbar'], ['Alle Funktionen sind per Tastatur erreichbar', 'Bedienbar'], ['Fehlermeldung erklärt, wie das Datum einzugeben ist', 'Verständlich'], ['Bedienelemente sind für Screenreader korrekt ausgezeichnet', 'Robust']] },
    { type: 'mc', q: '<p>Welcher Entwurf ist <b>interaktiv</b> und simuliert bereits Abläufe?</p>', options: ['Wireframe', 'Mockup', 'Prototyp', 'Lastenheft', 'Styleguide'], correct: [2] },
    { type: 'mc', q: '<p>Ein Formular zeigt Fehler nur durch rote Rahmen an. Welches Problem besteht?</p>', options: ['Kein Problem, Rot ist eindeutig.', 'Information wird nur über Farbe vermittelt – Menschen mit Farbsehschwäche oder Screenreader-Nutzer erkennen den Fehler nicht.', 'Die Leistungseffizienz sinkt.', 'Es verstößt gegen REST-Prinzipien.', 'Die Datenbank wird inkonsistent.'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'entwurfsmuster', area: 'planung', icon: '🧩',
  title: 'Entwurfsmuster (Design Patterns)',
  summary: 'Factory Method, Strategy, Singleton, Observer, MVC, Adapter – Zweck, Aufbau und Vorteile.',
  explain: `
<h2>Was sind Entwurfsmuster?</h2>
<p>Bewährte, wiederverwendbare <b>Lösungsschablonen</b> für typische Probleme im objektorientierten Entwurf („Gang of Four“). Arten: <b>Erzeugungsmuster</b> (Objekterzeugung), <b>Strukturmuster</b> (Zusammensetzung von Klassen), <b>Verhaltensmuster</b> (Zusammenarbeit/Algorithmen).</p>
<h3>Factory Method (Erzeugungsmuster)</h3>
<p>Eine Oberklasse definiert eine <b>Fabrikmethode</b>, die Objekte (Produkte) erzeugt, aber <b>Unterklassen entscheiden</b>, welche konkrete Klasse instanziiert wird. Statt <code>new KonkreteKlasse()</code> im Code ruft man die Fabrikmethode auf.</p>
<ul><li><b>Vorteile:</b> lose Kopplung (Client kennt nur die Schnittstelle), neue Produkte durch neue Unterklassen erweiterbar ohne bestehenden Code zu ändern (Open-Closed-Prinzip), Erzeugungslogik an einer Stelle</li>
<li><b>Einschränkung:</b> Alle Produkte brauchen eine <b>gemeinsame Basisklasse bzw. ein gemeinsames Interface</b>; der Rückgabetyp der Fabrikmethode ist dieser Basistyp. Für jedes neue Produkt ist meist auch eine neue Fabrik-Unterklasse nötig (mehr Klassen).</li></ul>
<div class="uml-row">
<div class="uml-class abstract"><div>EtikettFabrik<span class="stereo">{abstract}</span></div><div> </div><div>+ erstelleEtikett() : Etikett {abstract}</div></div>
<div class="uml-class abstract"><div>Etikett<span class="stereo">{abstract}</span></div><div># beschriftung : String</div><div>+ drucke() : void {abstract}</div></div></div>
<p class="small muted" style="text-align:center">BlutprobeFabrik ▷ EtikettFabrik erzeugt BlutprobeEtikett ▷ Etikett · HilfsmittelFabrik erzeugt HilfsmittelEtikett</p>
<h3>Strategy (Verhaltensmuster)</h3>
<p>Eine Familie austauschbarer <b>Algorithmen</b> wird hinter einem gemeinsamen <b>Interface</b> gekapselt. Das nutzende Objekt (Kontext) hält eine Referenz auf das Interface; die Strategie kann <b>zur Laufzeit gewechselt</b> werden (z. B. <code>setVersandStrategie(new Express())</code>). Vermeidet lange if/switch-Ketten.</p>
<div class="uml-row">
<div class="uml-class"><div><span class="stereo">«interface»</span>RabattStrategie</div><div> </div><div>+ berechne(betrag : double) : double</div></div>
<div class="uml-class"><div>KeinRabatt</div><div> </div><div>+ berechne(betrag : double) : double</div></div>
<div class="uml-class"><div>ProzentRabatt</div><div>- prozent : double</div><div>+ ProzentRabatt(p : double)\n+ berechne(betrag : double) : double</div></div></div>
<p class="small muted" style="text-align:center">KeinRabatt und ProzentRabatt <b>implementieren</b> RabattStrategie (gestrichelter Pfeil mit leerem Dreieck). Kunde ──&gt; RabattStrategie (gerichtete Assoziation).</p>
<h3>Weitere wichtige Muster</h3>
<dl class="terms">
<dt>Singleton</dt><dd>Von einer Klasse existiert <b>genau eine</b> Instanz mit globalem Zugriffspunkt (privater Konstruktor, statische <code>getInstance()</code>). Bsp.: Konfiguration, Logger, DB-Verbindungspool.</dd>
<dt>Observer (Beobachter)</dt><dd>Objekte (Beobachter) melden sich bei einem Subjekt an und werden bei Zustandsänderungen <b>automatisch benachrichtigt</b>. Bsp.: Benachrichtigung bei Lagerbestand, Event-Listener in GUIs.</dd>
<dt>MVC (Model-View-Controller)</dt><dd>Trennung von Daten/Logik (Model), Darstellung (View) und Steuerung/Eingabeverarbeitung (Controller) → bessere Wartbarkeit, austauschbare Oberflächen.</dd>
<dt>Adapter</dt><dd>Passt eine vorhandene Schnittstelle an eine erwartete an (wie ein Reisestecker). Bsp.: Fremdbibliothek einbinden.</dd>
<dt>Facade (Fassade)</dt><dd>Vereinfachte Schnittstelle zu einem komplexen Subsystem.</dd>
<dt>Decorator</dt><dd>Fügt Objekten dynamisch zusätzliche Funktionen hinzu, ohne Vererbung.</dd></dl>`,
  exercises: [
    { type: 'match', q: '<p>Ordne das Entwurfsmuster dem Problem zu.</p>', pairs: [['Es darf nur ein einziges Konfigurationsobjekt geben.', 'Singleton'], ['Versandkosten sollen je nach gewählter Versandart (Standard, Express) austauschbar berechnet werden.', 'Strategy'], ['Mehrere Anzeigen sollen automatisch aktualisiert werden, wenn sich ein Messwert ändert.', 'Observer'], ['Unterklassen sollen entscheiden, welches konkrete Dokumentobjekt erzeugt wird.', 'Factory Method'], ['Eine alte Schnittstelle eines Zahlungsanbieters soll an die neue eigene Schnittstelle angepasst werden.', 'Adapter'], ['Datenhaltung, Darstellung und Steuerung sollen getrennt werden.', 'MVC']] },
    { type: 'text', q: '<p>Erläutern Sie <b>zwei Aspekte</b> des Entwurfsmusters <b>Factory Method</b>. <span class="muted">(6 Punkte)</span></p>', keywords: [['Erzeugung', 'erzeugt', 'Erzeugungsmuster'], ['Unterklasse'], ['new', 'Konstruktor'], ['Interface', 'Basisklasse', 'Schnittstelle'], ['erweiter', 'lose Kopplung', 'Kopplung']],
      solution: '<ul><li>Erzeugungsmuster: Objekte werden nicht direkt mit <code>new</code> erzeugt, sondern über eine spezielle Fabrikmethode, die in einer Oberklasse deklariert ist.</li><li>Unterklassen überschreiben die Fabrikmethode und bestimmen so, welche konkrete Klasse (welches Produkt) erzeugt wird.</li><li>Der aufrufende Code arbeitet nur mit dem gemeinsamen Interface/der Basisklasse → lose Kopplung, neue Produkte können ohne Änderung des bestehenden Codes ergänzt werden.</li></ul>' },
    { type: 'text', q: '<p>Erläutern Sie eine <b>Einschränkung</b>, die beim Factory-Method-Muster bezüglich der Klassenstruktur zu beachten ist. <span class="muted">(3 Punkte)</span></p>', keywords: [['gemeinsam'], ['Basisklasse', 'Interface', 'Oberklasse', 'Schnittstelle'], ['Rückgabetyp']],
      solution: '<p>Unterschiedliche Produkte können von den Unterklassen nur zurückgegeben werden, wenn sie eine <b>gemeinsame Basisklasse oder ein gemeinsames Interface</b> haben. Die Fabrikmethode der Basisklasse muss diesen gemeinsamen Typ als Rückgabetyp deklarieren.</p>' },
    { type: 'mc', q: '<p>Ein Lieferant hat eine Referenz auf das Interface <code>SkontoStrategie</code> mit den Implementierungen <code>OhneSkonto</code> und <code>MitSkonto</code>. Welcher Aufruf ändert die Strategie eines bestehenden Lieferanten <code>lief</code> auf 2 % Skonto?</p>', options: ['lief = new MitSkonto(2)', 'lief.setSkontoStrategie(new MitSkonto(2))', 'MitSkonto.setLieferant(lief, 2)', 'lief.berechneZahlpreis(2)', 'new Lieferant(MitSkonto)'], correct: [1] },
    { type: 'text', q: '<p>Nennen Sie ein weiteres Entwurfsmuster (nicht Factory Method) und beschreiben Sie es. <span class="muted">(3 Punkte)</span></p>', keywords: [['Singleton', 'Observer', 'Strategy', 'Adapter', 'MVC', 'Facade', 'Fassade', 'Decorator', 'Builder']],
      solution: '<p>z. B. <b>Singleton</b>: Stellt sicher, dass von einer Klasse nur genau eine Instanz existiert, und bietet einen globalen Zugriffspunkt darauf (privater Konstruktor, statische Methode <code>getInstance()</code>). Einsatz z. B. für eine zentrale Konfiguration oder einen Logger.</p><p>Oder <b>Observer</b>, <b>Strategy</b>, <b>Adapter</b>, <b>MVC</b> … (siehe Erklärung).</p>' },
  ],
},

// =====================================================================
{
  id: 'wirtschaftlichkeit', area: 'planung', icon: '⚖️',
  title: 'Entscheidungen: Nutzwertanalyse, Kosten & Cloud',
  summary: 'Nutzwertanalyse, Amortisation, Make-or-Buy, Cloud-Modelle (IaaS/PaaS/SaaS), Digitalisierungspotenziale bewerten.',
  explain: `
<h2>Nutzwertanalyse</h2>
<p>Methode zum Vergleich von Alternativen anhand <b>gewichteter Kriterien</b> (auch qualitative wie Bedienbarkeit, Support).</p>
<ol><li>Kriterien festlegen</li><li>Gewichtung vergeben (Summe 100 % bzw. 1,0)</li><li>Jede Alternative je Kriterium bewerten (z. B. 1–10 Punkte)</li><li>Teilnutzen = Gewichtung × Punkte</li><li>Summe = Nutzwert → höchster Nutzwert gewinnt</li></ol>
<div class="table-wrap"><table><tr><th>Kriterium</th><th>Gewicht</th><th>Anbieter A</th><th>A gewichtet</th><th>Anbieter B</th><th>B gewichtet</th></tr>
<tr><td>Preis</td><td>40 %</td><td>6</td><td>2,4</td><td>9</td><td>3,6</td></tr>
<tr><td>Funktionsumfang</td><td>35 %</td><td>9</td><td>3,15</td><td>6</td><td>2,1</td></tr>
<tr><td>Support</td><td>25 %</td><td>8</td><td>2,0</td><td>5</td><td>1,25</td></tr>
<tr><td colspan="3"><b>Nutzwert</b></td><td><b>7,55</b></td><td></td><td><b>6,95</b></td></tr></table></div>
<h2>Amortisationsrechnung</h2>
<p><b>Amortisationszeit = Investition ÷ jährliche Einsparung (bzw. Rückfluss)</b>. Beispiel: Software kostet 24.000 €, spart 8.000 € pro Jahr → 3 Jahre.</p>
<p><b>Break-even</b> (Kostenvergleich zweier Varianten): Fixkosten₁ + variable Kosten₁ · x = Fixkosten₂ + variable Kosten₂ · x → nach x auflösen.</p>
<h2>Make or Buy</h2>
<p><b>Eigenentwicklung:</b> passgenau, Know-how bleibt im Haus, unabhängig – aber teuer, langsam, Wartung selbst. <b>Standardsoftware/Kauf:</b> schnell verfügbar, getestet, Support, oft günstiger – aber Anpassungsaufwand, Abhängigkeit vom Hersteller, Lizenzkosten.</p>
<h2>Cloud-Servicemodelle</h2>
<div class="table-wrap"><table><tr><th>Modell</th><th>Anbieter stellt bereit</th><th>Beispiel</th></tr>
<tr><td><b>IaaS</b> – Infrastructure</td><td>Server, Speicher, Netzwerk (VMs)</td><td>virtuelle Server mieten</td></tr>
<tr><td><b>PaaS</b> – Platform</td><td>+ Betriebssystem, Laufzeitumgebung, Datenbank</td><td>App-Hosting-Plattform</td></tr>
<tr><td><b>SaaS</b> – Software</td><td>komplette Anwendung</td><td>Office im Browser, CRM</td></tr></table></div>
<p><b>Bereitstellungsmodelle:</b> Public, Private, Hybrid, Community Cloud. <b>Vorteile:</b> Skalierbarkeit, keine Anschaffungskosten (Pay-per-Use), Ausfallsicherheit. <b>Nachteile/Risiken:</b> Datenschutz (Serverstandort, DSGVO, Auftragsverarbeitungsvertrag), Abhängigkeit (Vendor-Lock-in), Internetverbindung nötig.</p>
<div class="box exam"><span class="box-title">Problem → Digitalisierung (Prüfungsformat)</span>Bei „Benennen Sie Probleme des aktuellen (Papier-)Prozesses und wie Digitalisierung sie löst“: Medienbrüche/Doppelerfassung → einmalige digitale Erfassung am Tablet; Informationen nicht aktuell → Echtzeit-Zugriff aus der Datenbank; schlecht lesbare Handschrift → strukturierte Eingabe; Suche in Papierakten dauert → Volltextsuche; keine Auswertungen → automatische Statistiken.</div>`,
  exercises: [
    { type: 'number', q: '<p>Nutzwertanalyse: Kriterien Preis (50 %), Bedienbarkeit (30 %), Support (20 %). Anbieter X erhält 4, 9 und 7 Punkte. Berechne den <b>Nutzwert</b> von X.</p>', answer: 6.1, explain: '<p>0,5·4 + 0,3·9 + 0,2·7 = 2,0 + 2,7 + 1,4 = <b>6,1</b></p>' },
    { type: 'number', q: '<p>Eine Lagerverwaltungs-Software kostet einmalig 36.000 € und spart jährlich 14.400 € Personalkosten. Nach wie vielen <b>Jahren</b> hat sie sich amortisiert?</p>', answer: 2.5, unit: 'Jahre', explain: '<p>36.000 ÷ 14.400 = <b>2,5 Jahre</b></p>' },
    { type: 'number', q: '<p>Cloud-Tarif A: 50 € Grundgebühr + 0,20 € pro Benutzer-Stunde. Tarif B: 170 € Grundgebühr + 0,05 € pro Benutzer-Stunde. Ab wie vielen Benutzer-Stunden sind beide gleich teuer?</p>', answer: 800, unit: 'Stunden', explain: '<p>50 + 0,20x = 170 + 0,05x → 0,15x = 120 → x = <b>800</b></p>' },
    { type: 'match', q: '<p>Ordne die Cloud-Modelle zu.</p>', pairs: [['Ein Unternehmen mietet virtuelle Maschinen und installiert das Betriebssystem selbst.', 'IaaS'], ['Entwickler laden ihren Code hoch, Laufzeit und Datenbank stellt der Anbieter.', 'PaaS'], ['Mitarbeitende nutzen ein fertiges Ticketsystem im Browser.', 'SaaS']] },
    { type: 'text', q: '<p>In einer Arztpraxis werden Befunde handschriftlich notiert und abends abgetippt. Nennen Sie <b>zwei Probleme</b> dieses Prozesses und erläutern Sie, wie Digitalisierung sie lösen kann. <span class="muted">(8 Punkte)</span></p>', keywords: [['doppelt', 'Medienbruch', 'abtipp', 'Übertrag'], ['Fehler', 'lesbar', 'Handschrift'], ['aktuell', 'Echtzeit', 'Verzögerung'], ['Tablet', 'digital', 'direkt']],
      solution: '<div class="table-wrap"><table><tr><th>Problem</th><th>Lösung durch Digitalisierung</th></tr><tr><td>Doppelte Erfassung (Medienbruch) kostet Zeit</td><td>Direkte Eingabe am Tablet in die Patientenakte – einmalige Erfassung</td></tr><tr><td>Übertragungsfehler, unleserliche Handschrift</td><td>Strukturierte Eingabemasken mit Plausibilitätsprüfung und Auswahllisten</td></tr><tr><td>Daten sind bis zum Abend nicht im System verfügbar</td><td>Befunde sind sofort für alle Berechtigten in Echtzeit sichtbar</td></tr></table></div>' },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Aspekte sprechen eher für den <b>Kauf</b> von Standardsoftware statt Eigenentwicklung?</p>', options: ['Sehr spezielle, einzigartige Geschäftsprozesse', 'Schnelle Verfügbarkeit', 'Volle Kontrolle über den Quellcode', 'Erprobte Software mit Hersteller-Support', 'Unabhängigkeit vom Hersteller', 'Wettbewerbsvorteil durch exklusive Funktionen'], correct: [1, 3] },
  ],
}

);
