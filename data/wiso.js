/* Prüfungsbereich 3: Wirtschafts- und Sozialkunde
 * Eigene Übungsaufgaben im Stil der AP2. Gesetzesstand: 2026 – Beitragssätze ändern sich jährlich! */
window.AP2_TOPICS = window.AP2_TOPICS || [];
window.AP2_TOPICS.push(

// =====================================================================
{
  id: 'ausbildung', area: 'wiso', icon: '🎓',
  title: 'Berufsausbildung (BBiG)',
  summary: 'Ausbildungsvertrag, Probezeit, Vergütung, Pflichten, nichtige Vereinbarungen, Kündigung, Ende der Ausbildung, Zeugnis.',
  explain: `
<h2>Duales System</h2><p>Ausbildung an zwei Lernorten: <b>Betrieb</b> (Ausbildungsrahmenplan, betrieblicher Ausbildungsplan) und <b>Berufsschule</b> (Rahmenlehrplan der KMK, Lehrpläne der Länder). Zuständige Stelle: <b>IHK</b> (überwacht Ausbildung, führt Verzeichnis der Ausbildungsverhältnisse, nimmt Prüfungen ab).</p>
<h2>Ausbildungsvertrag (§§ 10, 11 BBiG)</h2>
<ul><li>Schriftlich (auch elektronisch) niederzulegen – <b>unverzüglich nach Abschluss, spätestens vor Beginn</b> der Ausbildung; bei Minderjährigen unterschreiben auch die gesetzlichen Vertreter.</li>
<li>Mindestinhalte: Art, sachliche und zeitliche Gliederung (<b>Ausbildungsplan</b> des Betriebs als Anlage), Beginn und Dauer, Ausbildungsmaßnahmen außerhalb, tägliche Ausbildungszeit, <b>Probezeit</b>, Vergütung, Urlaub, <b>Kündigungsvoraussetzungen</b>, Hinweis auf Tarifverträge/Betriebsvereinbarungen, Form des Ausbildungsnachweises.</li></ul>
<div class="table-wrap"><table><tr><th>Regel</th><th>Inhalt</th></tr>
<tr><td>Probezeit (§ 20)</td><td><b>mindestens 1, höchstens 4 Monate</b></td></tr>
<tr><td>Vergütung (§§ 17, 18)</td><td>angemessen, steigt mit fortschreitender Ausbildung <b>mindestens jährlich</b>; für den laufenden Monat spätestens am <b>letzten Arbeitstag des Monats</b> zu zahlen; Mindestvergütung gesetzlich festgelegt</td></tr>
<tr><td>Ende (§ 21)</td><td>mit Ablauf der Ausbildungszeit; bei vorherigem Bestehen mit <b>Bekanntgabe des Prüfungsergebnisses</b> durch den Prüfungsausschuss. Bei Nichtbestehen auf Verlangen Verlängerung bis zur nächsten Wiederholungsprüfung, höchstens 1 Jahr</td></tr>
<tr><td>Kündigung (§ 22)</td><td>In der Probezeit <b>jederzeit ohne Frist</b> (schriftlich). Danach: aus wichtigem Grund fristlos (innerhalb 2 Wochen nach Kenntnis), durch den Azubi mit <b>4 Wochen Frist</b>, wenn er die Ausbildung aufgibt oder einen anderen Beruf erlernen will – schriftlich mit Gründen</td></tr>
<tr><td>Zeugnis (§ 16)</td><td>Bei Beendigung <b>Pflicht</b>: einfaches Zeugnis; auf Wunsch qualifiziert (mit Verhalten und Leistung)</td></tr>
<tr><td>Weiterarbeit (§ 24)</td><td>Wird der Azubi nach Ausbildungsende ohne Vereinbarung weiterbeschäftigt → <b>unbefristetes Arbeitsverhältnis</b></td></tr></table></div>
<h2>Pflichten</h2>
<div class="table-wrap"><table><tr><th>Auszubildende (§ 13)</th><th>Ausbildende (§ 14, 15)</th></tr>
<tr><td>Lernpflicht, Weisungen befolgen, Berufsschule besuchen, <b>Ausbildungsnachweis führen</b>, Betriebsordnung beachten, Werkzeuge pfleglich behandeln, <b>Stillschweigen über Betriebs- und Geschäftsgeheimnisse</b></td>
<td>Ausbildungspflicht, Ausbildungsmittel kostenlos stellen, für Berufsschule und Prüfungen <b>freistellen</b> (auch am Arbeitstag vor der schriftlichen Abschlussprüfung), Ausbildungsnachweis durchsehen, nur ausbildungsbezogene Tätigkeiten, Fürsorgepflicht, Zeugnis ausstellen</td></tr></table></div>
<h2>Nichtige Vereinbarungen (§ 12)</h2>
<p>Nichtig sind z. B.: Verpflichtung, nach der Ausbildung im Betrieb zu bleiben (Ausnahme: in den <b>letzten 6 Monaten</b> darf sich der Azubi dazu verpflichten), Zahlung einer Entschädigung für die Ausbildung (Lehrgeld), Vertragsstrafen, Ausschluss von Schadensersatz. <b>Folge:</b> Nur die einzelne Klausel ist nichtig, der restliche Vertrag bleibt gültig.</p>
<div class="box tip"><span class="box-title">Merke</span>Probezeit Azubi: max. <b>4</b> Monate (BBiG). Probezeit Arbeitnehmer: max. <b>6</b> Monate, Kündigungsfrist dann 2 Wochen (§ 622 BGB). Die IHK muss einen Vertrag mit zu langer Probezeit nicht eintragen – er muss korrigiert werden.</div>`,
  exercises: [
    { type: 'mc', q: '<p>Die 19-jährige Lena beginnt bei der NordByte GmbH eine Ausbildung. Welche Vereinbarung im Vertrag ist <b>zulässig</b>?</p>', options: ['Lena muss keinen Ausbildungsnachweis führen.', 'Die Vergütung für einen Monat wird bis zum 20. des Folgemonats gezahlt.', 'Lena verpflichtet sich zur Verschwiegenheit über Betriebs- und Geschäftsgeheimnisse.', 'Lena muss nach der Ausbildung drei Jahre im Betrieb bleiben.', 'Lena zahlt bei Abbruch der Ausbildung 2.000 € Vertragsstrafe.'], correct: [2] },
    { type: 'mc', q: '<p>Welche Rechtsfolge hat eine <b>unzulässige</b> Klausel im Ausbildungsvertrag?</p>', options: ['Der gesamte Vertrag ist nichtig.', 'Nur die betroffene Vereinbarung ist nichtig, der Rest bleibt gültig.', 'Der Vertrag gilt, wenn die IHK zustimmt.', 'Der Vertrag gilt, wenn der Azubi ausdrücklich zustimmt.', 'Der Vertrag gilt, wenn die Eltern zustimmen.'], correct: [1] },
    { type: 'mc', q: '<p>Die Ausbildung soll am 01.08.2027 beginnen. Wann muss der Vertrag <b>spätestens</b> schriftlich niedergelegt sein?</p>', options: ['Am ersten Berufsschultag', 'Vor Beginn der Ausbildung, also bis 31.07.2027', 'Bis zum Ende der Probezeit', 'Innerhalb eines Monats nach Beginn', 'Bis zur Zwischenprüfung'], correct: [1] },
    { type: 'mc', q: '<p>Welchen Vertragsinhalt muss die Ausbildungsleitung bei einer 20-jährigen Auszubildenden <b>korrigieren</b>?</p>', options: ['Die Vergütungen für alle Ausbildungsjahre sind eingetragen.', 'Die Angaben der Eltern fehlen.', 'Die Kündigungsvoraussetzungen sind aufgeführt.', 'Die Probezeit beträgt fünf Monate.', 'Die Ausbildungsdauer beträgt 36 Monate.'], correct: [3] },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Aussagen entsprechen dem BBiG?</p>', options: ['In der Probezeit gilt eine Kündigungsfrist von vier Wochen.', 'Nach der Probezeit kann der Azubi mit vier Wochen Frist kündigen, wenn er einen anderen Ausbildungsberuf erlernen will.', 'Eine Weiterbeschäftigungspflicht kann schon bei Vertragsschluss vereinbart werden.', 'Besteht der Azubi die Prüfung vor Ablauf der Ausbildungszeit, endet das Ausbildungsverhältnis mit Bekanntgabe des Ergebnisses.', 'Der Betrieb muss am Tag nach der Prüfung einen unbefristeten Arbeitsvertrag anbieten.', 'Ein Zeugnis wird nur bei sehr guten Leistungen ausgestellt.'], correct: [1, 3] },
    { type: 'mc', q: '<p>Welches Dokument ist gemäß BBiG <b>Bestandteil</b> des Ausbildungsvertrags?</p>', options: ['Der Stoffverteilungsplan der Berufsschule', 'Der Rahmenlehrplan der KMK', 'Der betriebliche Ausbildungsplan (sachliche und zeitliche Gliederung)', 'Der Pausenplan des Betriebs', 'Die Hausordnung der Berufsschule'], correct: [2] },
    { type: 'match', q: '<p>Ordne zu: Pflicht von wem?</p>', options: ['Auszubildende/r', 'Ausbildender Betrieb'], pairs: [['Ausbildungsnachweis führen', 'Auszubildende/r'], ['Ausbildungsnachweis durchsehen', 'Ausbildender Betrieb'], ['Für die Berufsschule freistellen', 'Ausbildender Betrieb'], ['Ausbildungsmittel kostenlos zur Verfügung stellen', 'Ausbildender Betrieb'], ['Weisungen im Rahmen der Ausbildung befolgen', 'Auszubildende/r'], ['Werkzeuge pfleglich behandeln', 'Auszubildende/r']] },
    { type: 'mc', q: '<p>Tim (22) fällt im Sommer durch die Abschlussprüfung. Was gilt?</p>', options: ['Das Ausbildungsverhältnis endet sofort.', 'Auf sein Verlangen verlängert es sich bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr.', 'Er muss eine neue Ausbildung beginnen.', 'Der Betrieb darf ihn fristlos kündigen.', 'Die IHK entscheidet über eine Verlängerung ohne seinen Antrag.'], correct: [1] },
    { type: 'mc', q: '<p>Ein Azubi arbeitet nach bestandener Prüfung einfach weiter, ohne dass etwas vereinbart wurde. Was entsteht?</p>', options: ['Ein befristetes Arbeitsverhältnis für 6 Monate', 'Ein unbefristetes Arbeitsverhältnis', 'Ein Praktikumsverhältnis', 'Eine verlängerte Ausbildung', 'Kein Vertragsverhältnis'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'arbeitsrecht', area: 'wiso', icon: '📄',
  title: 'Arbeitsvertrag, Kündigung & Schutzgesetze',
  summary: 'Kündigungsfristen (§ 622 BGB), Kündigungsschutz, Arbeitszeugnis, AGG, Mutterschutz, Elternzeit, Arbeitszeit, Urlaub.',
  explain: `
<h2>Kündigungsfristen (§ 622 BGB)</h2>
<ul><li><b>Grundfrist</b> (für Arbeitnehmer immer, für Arbeitgeber in den ersten 2 Jahren): <b>4 Wochen zum 15. oder zum Ende eines Kalendermonats</b></li>
<li>Verlängerte Fristen <b>nur für Kündigung durch den Arbeitgeber</b>, je nach Betriebszugehörigkeit: 2 J. → 1 Monat, 5 J. → 2 Mon., 8 J. → 3 Mon., 10 J. → 4 Mon., 12 J. → 5 Mon., 15 J. → 6 Mon., 20 J. → 7 Monate – jeweils <b>zum Ende eines Kalendermonats</b></li>
<li>Probezeit (max. 6 Monate): 2 Wochen, zu jedem Tag</li>
<li>Kündigung immer <b>schriftlich</b> (§ 623 BGB, keine E-Mail); Frist beginnt mit <b>Zugang</b></li></ul>
<div class="box exam"><span class="box-title">Rechenweg</span>Seit 01.04.2016 beschäftigt, Arbeitgeber-Kündigung geht am 20.11.2026 zu → 10 Jahre → 4 Monate zum Monatsende → 20.11. + 4 Monate = 20.03.2027 → nächstes Monatsende: <b>31.03.2027</b>.</div>
<h2>Kündigungsschutz</h2>
<p><b>KSchG</b> gilt, wenn der Betrieb <b>mehr als 10</b> Arbeitnehmer hat und das Arbeitsverhältnis <b>länger als 6 Monate</b> besteht. Kündigung muss <b>sozial gerechtfertigt</b> sein: personen-, verhaltens- (meist nach Abmahnung) oder betriebsbedingt. Bei betriebsbedingter Kündigung <b>Sozialauswahl</b>: Betriebszugehörigkeit, Lebensalter, Unterhaltspflichten, Schwerbehinderung. Der Betriebsrat ist <b>vor jeder Kündigung anzuhören</b> (§ 102 BetrVG), sonst ist sie unwirksam.</p>
<p><b>Besonderer Kündigungsschutz:</b> Schwangere und Mütter bis 4 Monate nach der Entbindung (MuSchG), Elternzeit, schwerbehinderte Menschen (Zustimmung des Integrationsamts), Betriebsrats- und JAV-Mitglieder (während der Amtszeit und 1 Jahr danach nur außerordentlich), Auszubildende nach der Probezeit.</p>
<h2>Arbeitszeugnis (§ 109 GewO)</h2><p><b>Einfaches</b> Zeugnis: Art und Dauer der Tätigkeit. <b>Qualifiziertes</b> Zeugnis (auf Verlangen): zusätzlich <b>Leistung und Verhalten</b>. Muss wahr und wohlwollend sein; Privates gehört nicht hinein.</p>
<h2>AGG – Allgemeines Gleichbehandlungsgesetz</h2><p>Verbietet Benachteiligung wegen <b>ethnischer Herkunft, Geschlecht, Religion/Weltanschauung, Behinderung, Alter, sexueller Identität</b> – bei Stellenanzeigen, Einstellung, Beförderung, Entlassung. Erlaubt sind sachliche Gründe (z. B. fehlende Qualifikation) und Fördermaßnahmen (z. B. Zusatzurlaub für Schwerbehinderte).</p>
<h2>Weitere Schutzgesetze</h2>
<div class="table-wrap"><table>
<tr><td><b>Arbeitszeitgesetz (ArbZG)</b></td><td>Werktäglich 8 h, bis 10 h bei Ausgleich (Ø 8 h in 6 Monaten). Pausen: <b>&gt; 6 h → 30 Min., &gt; 9 h → 45 Min.</b> (Blöcke ≥ 15 Min.), nie länger als 6 h ohne Pause. Ruhezeit 11 h.</td></tr>
<tr><td><b>Bundesurlaubsgesetz</b></td><td>Mindestens 24 <b>Werktage</b> (Mo–Sa) = 20 Arbeitstage bei 5-Tage-Woche</td></tr>
<tr><td><b>Mutterschutzgesetz</b></td><td>Schutzfrist <b>6 Wochen vor</b> der Entbindung (Arbeit auf ausdrücklichen Wunsch möglich) und <b>8 Wochen nach</b> der Entbindung (12 bei Früh-/Mehrlingsgeburten) – danach absolutes Beschäftigungsverbot; Kündigungsverbot; Mutterschaftsgeld</td></tr>
<tr><td><b>Elternzeit (BEEG)</b></td><td>Bis zu 3 Jahre je Kind, für beide Elternteile, Kündigungsschutz; Elterngeld als Lohnersatz (Antrag bei der Elterngeldstelle)</td></tr>
<tr><td><b>Entgeltfortzahlung</b></td><td>Bei Krankheit 6 Wochen durch den Arbeitgeber, danach Krankengeld der Krankenkasse</td></tr></table></div>`,
  exercises: [
    { type: 'exact', q: '<p>Herr Lorenz ist seit dem <b>01.04.2016</b> bei der NordByte GmbH beschäftigt. Die Arbeitgeber-Kündigung (gesetzliche Frist) geht ihm am <b>20.11.2026</b> zu. Mit Ablauf welchen Tages endet das Arbeitsverhältnis? (TT.MM.JJJJ)</p>', placeholder: 'TT.MM.JJJJ', answer: ['31.03.2027'], explain: '<p>10 Jahre → 4 Monate zum Ende eines Kalendermonats. 20.11.2026 + 4 Monate = 20.03.2027 → <b>31.03.2027</b>.</p>' },
    { type: 'exact', q: '<p>Frau Yilmaz (seit 6 Jahren im Unternehmen) kündigt <b>selbst</b>. Die Kündigung geht am <b>10.02.2027</b> zu. Wann endet das Arbeitsverhältnis frühestens? (TT.MM.JJJJ)</p>', placeholder: 'TT.MM.JJJJ', answer: ['15.03.2027'], explain: '<p>Für Arbeitnehmer gilt immer die Grundfrist: 4 Wochen zum 15. oder Monatsende. 10.02. + 28 Tage = 10.03. → nächster Termin <b>15.03.2027</b>.</p>' },
    { type: 'mc', q: '<p>Welche Aussage zum <b>qualifizierten Arbeitszeugnis</b> ist richtig?</p>', options: ['Es enthält nur Art und Dauer der Beschäftigung.', 'Es enthält zusätzlich Angaben zu Leistung und Verhalten und wird auf Verlangen ausgestellt.', 'Es wird nur bei sehr guten Leistungen ausgestellt.', 'Es darf auf Wunsch Aussagen zum Privatleben enthalten.', 'Es wird nach freiem Ermessen des Arbeitgebers ausgestellt.'], correct: [1] },
    { type: 'mc', q: '<p>Betriebsbedingte Kündigung, KSchG anwendbar. Welches Arbeitsverhältnis könnte <b>am ehesten</b> ordentlich gekündigt werden?</p>', options: ['Azubi im 2. Ausbildungsjahr', 'Fachinformatiker, 31, ledig, keine Kinder, seit 4 Jahren im Betrieb', 'Entwickler, 45, schwerbehindert, drei Kinder, seit 15 Jahren im Betrieb', 'Mitarbeiterin im 6. Monat schwanger', 'Betriebsratsmitglied, seit 2 Jahren im Amt'], correct: [1] },
    { type: 'mc', q: '<p>In welchen <b>zwei</b> Fällen liegt ein Verstoß gegen das <b>AGG</b> vor?</p>', options: ['Stellenanzeige: „Wir suchen junge Entwickler (m/w/d) bis 30 Jahre“', 'Abmahnung wegen wiederholten Rauchens im Serverraum trotz Verbot', 'Bewerber wird abgelehnt, weil er die geforderte Java-Erfahrung nicht hat', 'Bewerberin wird wegen ihres Kopftuchs abgelehnt', 'Schwerbehinderte erhalten fünf Tage Zusatzurlaub', 'Alle Mitarbeitenden machen bei 5 Stunden Arbeitszeit keine Pause'], correct: [0, 3] },
    { type: 'number', q: '<p>Ein Mitarbeiter arbeitet an einem Tag <b>9,5 Stunden</b>. Wie viele Minuten Ruhepause stehen ihm nach ArbZG mindestens zu?</p>', answer: 45, unit: 'Minuten' },
    { type: 'mc', q: '<p>Eine Auszubildende (20) ist schwanger. Welche Aussage trifft zu?</p>', options: ['Das Ausbildungsverhältnis endet mit Bekanntgabe der Schwangerschaft.', 'Es gilt ein besonderer Kündigungsschutz.', 'Sie erhält während der Schwangerschaft keine Vergütung.', 'Sie muss Elterngeld beim Arbeitgeber beantragen.', 'Sie darf bis zur Geburt keine Berufsschule besuchen.'], correct: [1] },
    { type: 'mc', q: '<p>Ein Kind wird am 30.11.2026 regulär (keine Früh-/Mehrlingsgeburt) geboren. Ab wann darf die Mutter frühestens wieder arbeiten?</p>', options: ['Sofort mit ärztlicher Bescheinigung', 'Nach 6 Wochen', 'Nach Ablauf von 8 Wochen nach der Entbindung', 'Nach 12 Wochen', 'Sobald der Arbeitgeber es erlaubt'], correct: [2] },
    { type: 'match', q: '<p>Welche Rechtsquelle regelt den Sachverhalt?</p>', pairs: [['Mindesturlaub von 24 Werktagen', 'Bundesurlaubsgesetz'], ['Kündigungsfristen im Arbeitsverhältnis', 'Bürgerliches Gesetzbuch'], ['Allgemeine Geschäftsbedingungen eines Onlineshops', 'Bürgerliches Gesetzbuch'], ['Eintragung ins Handelsregister, Prokura', 'Handelsgesetzbuch'], ['Höchstarbeitszeit und Pausen Erwachsener', 'Arbeitszeitgesetz'], ['Benachteiligungsverbot bei Bewerbungen', 'Allgemeines Gleichbehandlungsgesetz']] },
  ],
},

// =====================================================================
{
  id: 'mitbestimmung', area: 'wiso', icon: '🤝',
  title: 'Betriebsrat, JAV, Tarifvertrag & Gewerkschaft',
  summary: 'Betriebsverfassungsgesetz, Mitbestimmungsrechte, Wahl, Betriebsversammlung, Jugend- und Auszubildendenvertretung, Tarifautonomie, Streik.',
  explain: `
<h2>Betriebsrat (BetrVG)</h2>
<ul><li>Wahl in Betrieben mit mind. <b>5</b> ständigen wahlberechtigten Arbeitnehmern (davon 3 wählbar); Amtszeit <b>4 Jahre</b></li>
<li><b>Wahlberechtigt</b> (aktives Wahlrecht): Arbeitnehmer ab <b>16</b> Jahren · <b>Wählbar</b> (passives Wahlrecht): ab <b>18</b> Jahren und mind. <b>6 Monate</b> Betriebszugehörigkeit</li>
<li>Zusammenarbeit mit dem Arbeitgeber „vertrauensvoll“ zum Wohl der Arbeitnehmer und des Betriebs (§ 2)</li>
<li><b>Betriebsversammlung</b>: vierteljährlich, Teilnahme <b>aller Arbeitnehmer</b> des Betriebs, während der Arbeitszeit</li>
<li><b>Betriebsvereinbarung</b>: Vertrag zwischen Arbeitgeber und Betriebsrat</li></ul>
<h3>Beteiligungsrechte (von stark zu schwach)</h3>
<div class="table-wrap"><table><tr><th>Recht</th><th>Beispiele</th></tr>
<tr><td><b>Mitbestimmung</b> (§ 87 soziale Angelegenheiten) – ohne Zustimmung keine Maßnahme, Einigungsstelle entscheidet</td><td>Beginn und Ende der täglichen Arbeitszeit, Pausen, Urlaubsplan, <b>technische Einrichtungen zur Überwachung</b> (z. B. Zeiterfassung, Software mit Leistungsdaten), Lohngestaltung, Ordnung im Betrieb, Ausgestaltung mobiler Arbeit</td></tr>
<tr><td><b>Zustimmungsverweigerungsrecht</b> (§ 99)</td><td>Einstellung, Versetzung, Eingruppierung (in Betrieben &gt; 20 AN)</td></tr>
<tr><td><b>Anhörung</b> (§ 102)</td><td>Vor jeder Kündigung – ohne Anhörung unwirksam</td></tr>
<tr><td><b>Beratung/Unterrichtung</b></td><td>Bauvorhaben, neue Technik/Anlagen (§ 90), Personalplanung, Berufsbildungsbedarf, wirtschaftliche Lage (Wirtschaftsausschuss ab 100 AN)</td></tr></table></div>
<h2>Jugend- und Auszubildendenvertretung (JAV)</h2>
<p>Geregelt im <b>BetrVG</b>. Gewählt, wenn es einen Betriebsrat und mind. 5 Arbeitnehmer unter 18 oder Azubis unter 25 gibt; Amtszeit 2 Jahre. Die JAV <b>beantragt Maßnahmen beim Betriebsrat</b>, wacht über Einhaltung der Schutzvorschriften, darf einen Vertreter zu allen Betriebsratssitzungen schicken. Sie hat <b>kein eigenes</b> Mitbestimmungsrecht gegenüber dem Arbeitgeber.</p>
<h2>Tarifvertrag</h2>
<ul><li><b>Tarifautonomie</b> (Art. 9 Abs. 3 GG): Gewerkschaften und Arbeitgeberverbände (oder einzelne Arbeitgeber) verhandeln ohne staatliche Einmischung</li>
<li><b>Manteltarifvertrag</b> (Arbeitszeit, Urlaub, Kündigungsfristen – lange Laufzeit) · <b>Entgelttarifvertrag</b> (Löhne/Gehälter)</li>
<li><b>Friedenspflicht</b> während der Laufzeit · <b>Günstigkeitsprinzip</b>: Abweichungen nur zugunsten der Arbeitnehmer</li>
<li>Gilt für Mitglieder der Tarifparteien (Tarifbindung) bzw. bei Allgemeinverbindlichkeitserklärung</li>
<li><b>Arbeitskampf</b>: nach Ende der Friedenspflicht Warnstreiks; unbefristeter Streik nach Scheitern der Verhandlungen und <b>Urabstimmung</b> (i. d. R. 75 %); Arbeitgeber können mit <b>Aussperrung</b> reagieren; danach Schlichtung, neue Verhandlung, Urabstimmung über das Ergebnis</li></ul>
<h2>Gewerkschaften</h2><p>Koalitionsfreiheit (Art. 9 GG). Aufgaben: Tarifverhandlungen über Löhne <b>und</b> Arbeitsbedingungen, Rechtsschutz für Mitglieder vor dem Arbeitsgericht, Beratung, Mitwirkung an Betriebsratswahlen; Gewerkschaftsvertreter dürfen an Betriebsversammlungen beratend teilnehmen.</p>`,
  exercises: [
    { type: 'mc', q: '<p>In welchen <b>zwei</b> Angelegenheiten hat der Betriebsrat ein <b>Mitbestimmungsrecht</b>?</p>', options: ['Einführung einer Software, die Bearbeitungszeiten der Mitarbeitenden auswertet', 'Bau eines neuen Bürogebäudes', 'Beginn und Ende der täglichen Arbeitszeit', 'Kauf neuer Server', 'Eröffnung einer Filiale in Hamburg', 'Auswahl eines neuen Lieferanten'], correct: [0, 2] },
    { type: 'mc', q: '<p>Welche Voraussetzung muss eine Mitarbeiterin erfüllen, um <b>in den Betriebsrat gewählt</b> werden zu können?</p>', options: ['Sie muss 18 Jahre alt sein und die Ausbildung abgeschlossen haben.', 'Sie muss volljährig sein und dem Betrieb seit mindestens 6 Monaten angehören.', 'Sie muss mindestens 16 Jahre alt sein.', 'Sie muss Gewerkschaftsmitglied sein.', 'Sie darf höchstens 6 Monate im Betrieb sein.'], correct: [1] },
    { type: 'mc', q: '<p>Welches Gesetz regelt die Aufgaben der <b>Jugend- und Auszubildendenvertretung</b>?</p>', options: ['Bürgerliches Gesetzbuch', 'Arbeitsschutzgesetz', 'Berufsbildungsgesetz', 'Jugendarbeitsschutzgesetz', 'Betriebsverfassungsgesetz'], correct: [4] },
    { type: 'mc', q: '<p>Als Mitglied der JAV …</p>', options: ['darf man nur zweimal im Jahr an Betriebsratssitzungen teilnehmen.', 'kann man beim Betriebsrat Maßnahmen zugunsten der Jugendlichen und Auszubildenden beantragen.', 'verhandelt man direkt mit der Geschäftsführung über Tarifverträge.', 'muss man vor jeder Betriebsratsentscheidung zustimmen.', 'hat man in allen betrieblichen Belangen ein Mitbestimmungsrecht.'], correct: [1] },
    { type: 'mc', q: '<p>Wer darf an der <b>Betriebsversammlung</b> teilnehmen?</p>', options: ['Alle Arbeitnehmer des Betriebs', 'Nur Betriebsratsmitglieder', 'Nur Gewerkschaftsmitglieder', 'Nur Vollzeitkräfte und Führungskräfte', 'Nur Auszubildende'], correct: [0] },
    { type: 'mc', q: '<p>Welcher Bestandteil eines Arbeitsvertrags beruht auf <b>kollektivem Arbeitsrecht</b>, wenn der Arbeitgeber tarifgebunden ist?</p>', options: ['Beginn am 01.07.2027', 'Ein Tag mobiles Arbeiten nach Absprache mit der Teamleitung', 'Individuelle Zulage von 150 € monatlich', 'Einsatzort Rostock', 'Wöchentliche Arbeitszeit 38 Stunden laut Tarifvertrag'], correct: [4] },
    { type: 'mc', q: '<p>Welche Aussage zu einem <b>unbefristeten Streik</b> trifft zu?</p>', options: ['Er muss vom DGB genehmigt werden.', 'Er muss beim Bundesarbeitsministerium beantragt werden.', 'Er ist während der Laufzeit des Tarifvertrags zulässig.', 'Die Arbeitgeber können mit Aussperrung reagieren.', 'Er ersetzt die Tarifverhandlungen dauerhaft.'], correct: [3] },
    { type: 'order', q: '<p>Bringe den typischen Ablauf einer Tarifauseinandersetzung in die richtige Reihenfolge.</p>', items: ['Kündigung des alten Tarifvertrags und Forderung der Gewerkschaft', 'Tarifverhandlungen (ggf. Warnstreiks nach Ende der Friedenspflicht)', 'Scheitern der Verhandlungen, ggf. Schlichtung ohne Ergebnis', 'Urabstimmung der Gewerkschaftsmitglieder', 'Streik (ggf. Aussperrung durch Arbeitgeber)', 'Neue Verhandlungen mit Einigung und zweiter Urabstimmung', 'Neuer Tarifvertrag mit Friedenspflicht'] },
    { type: 'match', q: '<p>Ordne die Beteiligungsrechte des Betriebsrats zu.</p>', options: ['Mitbestimmung', 'Zustimmungsverweigerung', 'Anhörung', 'Unterrichtung/Beratung'], pairs: [['Festlegung des Urlaubsplans', 'Mitbestimmung'], ['Kündigung eines Mitarbeiters', 'Anhörung'], ['Einstellung eines neuen Entwicklers (Betrieb mit 80 AN)', 'Zustimmungsverweigerung'], ['Planung eines Neubaus', 'Unterrichtung/Beratung'], ['Einführung einer Videoüberwachung', 'Mitbestimmung']] },
  ],
},

// =====================================================================
{
  id: 'sozialversicherung', area: 'wiso', icon: '🦺',
  title: 'Sozialversicherung & Arbeitsschutz',
  summary: 'Fünf Säulen der Sozialversicherung, Beiträge berechnen, Arbeitsunfall, Berufsgenossenschaft, Arbeitsschutz, JArbSchG, Brandschutz.',
  explain: `
<h2>Die fünf Säulen der Sozialversicherung</h2>
<div class="table-wrap"><table><tr><th>Zweig</th><th>Träger</th><th>Beitrag (Stand 2026, jährl. prüfen!)</th><th>Finanzierung</th></tr>
<tr><td>Krankenversicherung</td><td>Krankenkassen</td><td>14,6 % + Zusatzbeitrag (Ø 2,9 %)</td><td>je zur Hälfte AG/AN (auch Zusatzbeitrag)</td></tr>
<tr><td>Pflegeversicherung</td><td>Pflegekassen (bei den KK)</td><td>3,6 % (+ 0,6 % Kinderlosenzuschlag ab 23 J., nur AN)</td><td>hälftig (Ausnahme Sachsen)</td></tr>
<tr><td>Rentenversicherung</td><td>Deutsche Rentenversicherung</td><td>18,6 %</td><td>hälftig</td></tr>
<tr><td>Arbeitslosenversicherung</td><td>Bundesagentur für Arbeit</td><td>2,6 %</td><td>hälftig</td></tr>
<tr><td>Unfallversicherung</td><td><b>Berufsgenossenschaften</b></td><td>je nach Gefahrklasse</td><td><b>allein Arbeitgeber</b></td></tr></table></div>
<p><b>Beispiel KV:</b> Brutto 3.650 €, Zusatzbeitrag 2,9 % → AN-Anteil = 3.650 € × (7,3 % + 1,45 %) = 3.650 € × 8,75 % = <b>319,38 €</b>. Beiträge nur bis zur Beitragsbemessungsgrenze. Streitigkeiten mit Sozialversicherungsträgern → <b>Sozialgericht</b>.</p>
<h2>Arbeitsunfall</h2>
<p>Unfall bei der Arbeit oder auf dem direkten <b>Arbeitsweg</b> (Wegeunfall). Zuständig: gesetzliche <b>Unfallversicherung (Berufsgenossenschaft)</b> – zahlt Heilbehandlung, <b>Reha</b>, Verletztengeld, ggf. Rente.</p>
<ol><li><b>Erste Hilfe</b> leisten, ggf. Notruf; Eintrag ins Verbandbuch</li>
<li>Bei Arbeitsunfähigkeit über den Unfalltag hinaus: Vorstellung beim <b>Durchgangsarzt (D-Arzt)</b></li>
<li><b>Unfallanzeige</b> an die Berufsgenossenschaft binnen 3 Tagen, wenn &gt; 3 Kalendertage arbeitsunfähig (spätestens, wenn der Arbeitgeber vom Befund erfährt)</li>
<li>Heilbehandlung / Reha-Maßnahme</li>
<li>Wiederaufnahme der Arbeit (ggf. stufenweise)</li></ol>
<h2>Arbeitsschutz</h2>
<ul><li><b>Arbeitsschutzgesetz</b>: Arbeitgeber ist verantwortlich, erstellt <b>Gefährdungsbeurteilung</b>, Maßnahmen nach dem <b>TOP-Prinzip</b> (technisch vor organisatorisch vor personell)</li>
<li><b>Unterweisung</b> (§ 12 ArbSchG) bei Einstellung, bei Veränderungen und <b>regelmäßig wiederholt</b> (mind. jährlich; Jugendliche halbjährlich)</li>
<li><b>Sicherheitsbeauftragte</b> (ab 20 Beschäftigten): <b>unterstützen</b> den Arbeitgeber ehrenamtlich, prüfen z. B., ob Schutzeinrichtungen vorhanden sind <b>und benutzt</b> werden – tragen aber <b>keine</b> Verantwortung; Infos und Schulungen von der <b>Berufsgenossenschaft</b></li>
<li><b>Fachkraft für Arbeitssicherheit</b> und <b>Betriebsarzt</b> beraten (ASiG); Arbeitsschutzausschuss ab 20 Beschäftigten</li>
<li>Überwachung: Gewerbeaufsicht/Arbeitsschutzbehörden und Berufsgenossenschaften</li></ul>
<h2>Jugendarbeitsschutzgesetz (unter 18)</h2>
<p>Max. 8 h/Tag, 40 h/Woche, 5-Tage-Woche · Pausen: &gt; 4,5 h → 30 Min., &gt; 6 h → 60 Min.; nie länger als 4,5 h am Stück · <b>12 h</b> Freizeit zwischen zwei Arbeitstagen · Nachtruhe 20–6 Uhr · Urlaub: 30/27/25 Werktage (zu Jahresbeginn noch nicht 16/17/18) · ärztliche Erst- und Nachuntersuchung · Schutz vor gefährlichen Arbeiten.</p>
<h2>Verhalten im Brandfall</h2>
<p>Ruhe bewahren → <b>Notruf 112</b> / Brandmelder → <b>gefährdete Personen warnen und in Sicherheit bringen</b> → Löschversuch nur ohne Eigengefährdung → Türen schließen (nicht Fenster öffnen – Sauerstoffzufuhr!) → Fluchtwege, keine Aufzüge → Sammelplatz.</p>`,
  exercises: [
    { type: 'number', q: '<p>Die Fachinformatikerin Jana Peters verdient <b>3.650,00 €</b> brutto. Ihre Krankenkasse erhebt einen Zusatzbeitrag von <b>2,9 %</b>, der allgemeine Beitragssatz beträgt 14,6 %. Wie hoch ist ihr <b>Arbeitnehmeranteil</b> zur Krankenversicherung?</p>', answer: 319.38, tol: 0.011, unit: '€', digits: 2, explain: '<p>(14,6 % + 2,9 %) ÷ 2 = 8,75 % · 3.650 € = <b>319,38 €</b></p>' },
    { type: 'number', q: '<p>Wie hoch ist bei <b>3.200 €</b> Bruttogehalt der <b>Arbeitnehmeranteil</b> zur Rentenversicherung (Beitragssatz 18,6 %)?</p>', answer: 297.6, tol: 0.011, unit: '€', digits: 2 },
    { type: 'mc', q: '<p>Welche Versicherung trägt die Kosten einer <b>Reha-Maßnahme nach einem Arbeitsunfall</b>?</p>', options: ['Gesetzliche Unfallversicherung (Berufsgenossenschaft)', 'Gesetzliche Pflegeversicherung', 'Betriebsunterbrechungsversicherung', 'Betriebshaftpflichtversicherung', 'Private Unfallversicherung des Verletzten'], correct: [0] },
    { type: 'mc', q: '<p>Der Verletzte ist mit dem Bescheid der Berufsgenossenschaft nicht einverstanden und klagt. Welches Gericht ist zuständig?</p>', options: ['Familiengericht', 'Verwaltungsgericht', 'Arbeitsgericht', 'Amtsgericht', 'Sozialgericht'], correct: [4] },
    { type: 'order', q: '<p>Ein Mitarbeiter stürzt von einer Leiter und verletzt sich schwer. Bringe die Schritte in die richtige Reihenfolge.</p>', items: ['Kollegin leistet Erste Hilfe', 'Arbeitgeber schickt den Verletzten unverzüglich zum Durchgangsarzt (Arbeitsunfähigkeit 3 Wochen)', 'Arbeitgeber erstattet nach Kenntnis des Befunds die Unfallanzeige an die Berufsgenossenschaft', 'Im Anschluss an die Arbeitsunfähigkeit stationäre Reha-Maßnahme', 'Wiederaufnahme der Arbeit'] },
    { type: 'mc', q: '<p>Welche Aufgabe hat ein <b>Sicherheitsbeauftragter</b>?</p>', options: ['Er ist allein für den Arbeitsschutz verantwortlich.', 'Er unterstützt den Arbeitgeber bei der Durchführung des Unfallschutzes.', 'Er ist ein Organ nach dem Betriebsverfassungsgesetz.', 'Er prüft nur das Vorhandensein, nicht aber die Benutzung von Schutzeinrichtungen.', 'Er ist automatisch Mitglied des Betriebsrats.'], correct: [1] },
    { type: 'mc', q: '<p>Wann müssen Beschäftigte über Unfall- und Gesundheitsgefahren <b>unterwiesen</b> werden?</p>', options: ['Nur bei Aufnahme der Beschäftigung', 'Bei Aufnahme der Beschäftigung und anschließend in regelmäßigen Abständen', 'Nach Ablauf der Probezeit', 'Bei Unterschrift des Arbeitsvertrags', 'Es besteht keine Pflicht.'], correct: [1] },
    { type: 'mc', q: '<p>An welche Einrichtung wendet sich ein neuer Sicherheitsbeauftragter am besten für Schulungen und Informationen?</p>', options: ['Gewerkschaft', 'Industrie- und Handelskammer', 'Berufsgenossenschaft', 'Handwerkskammer', 'Finanzamt'], correct: [2] },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Maßnahmen sind im Brandfall <b>sofort</b> zu ergreifen?</p>', options: ['Alle Fenster öffnen, damit der Rauch abzieht', 'Notruf absetzen', 'Zuerst die Abteilungsleitung per E-Mail informieren', 'Gefährdete Personen warnen und evakuieren', 'Mit dem Aufzug ins Erdgeschoss fahren', 'Persönliche Unterlagen einsammeln'], correct: [1, 3] },
    { type: 'mc', q: '<p>Welche Regelung steht im <b>Jugendarbeitsschutzgesetz</b>?</p>', options: ['Jugendliche dürfen höchstens 3 Stunden ohne Pause arbeiten.', 'Zwischen zwei Arbeitstagen genügen 8 Stunden Freizeit.', 'Jugendliche dürfen nicht mit Arbeiten beschäftigt werden, die ihre Gesundheit gefährden.', 'Jugendliche dürfen grundsätzlich nicht vor 8 Uhr arbeiten.', 'Jugendliche müssen zwei Tage vor der Prüfung freigestellt werden.'], correct: [2] },
    { type: 'match', q: '<p>Wer trägt den Beitrag?</p>', options: ['Arbeitgeber allein', 'Arbeitgeber und Arbeitnehmer je zur Hälfte', 'Arbeitnehmer allein'], pairs: [['Unfallversicherung', 'Arbeitgeber allein'], ['Rentenversicherung', 'Arbeitgeber und Arbeitnehmer je zur Hälfte'], ['Arbeitslosenversicherung', 'Arbeitgeber und Arbeitnehmer je zur Hälfte'], ['Kinderlosenzuschlag zur Pflegeversicherung', 'Arbeitnehmer allein'], ['Zusatzbeitrag zur Krankenversicherung', 'Arbeitgeber und Arbeitnehmer je zur Hälfte']] },
  ],
},

// =====================================================================
{
  id: 'unternehmen', area: 'wiso', icon: '🏢',
  title: 'Rechtsformen & Unternehmensverbindungen',
  summary: 'Einzelunternehmen, OHG, KG, GmbH, UG, AG; Gründung, Haftung, Gewinnverteilung; Kartell, Konzern, Fusion; Wirtschaftssektoren.',
  explain: `
<h2>Rechtsformen im Überblick</h2>
<div class="table-wrap"><table><tr><th>Rechtsform</th><th>Mindestkapital</th><th>Haftung</th><th>Geschäftsführung</th></tr>
<tr><td>Einzelunternehmen (e. K.)</td><td>–</td><td>unbeschränkt, mit Privatvermögen</td><td>Inhaber</td></tr>
<tr><td>GbR</td><td>–</td><td>Gesellschafter unbeschränkt</td><td>gemeinschaftlich</td></tr>
<tr><td>OHG</td><td>–</td><td>alle Gesellschafter unbeschränkt, unmittelbar, gesamtschuldnerisch</td><td>jeder Gesellschafter</td></tr>
<tr><td>KG</td><td>–</td><td>Komplementär unbeschränkt; Kommanditist nur mit Einlage</td><td>Komplementär</td></tr>
<tr><td><b>GmbH</b></td><td><b>25.000 € Stammkapital</b> (bei Gründung mind. 12.500 € eingezahlt)</td><td>nur Gesellschaftsvermögen; Gesellschafter riskieren nur ihre Einlage</td><td>Geschäftsführer (kann Gesellschafter oder Fremder sein)</td></tr>
<tr><td>UG (haftungsbeschränkt)</td><td>ab 1 €; 25 % des Gewinns in Rücklage</td><td>wie GmbH</td><td>Geschäftsführer</td></tr>
<tr><td>AG</td><td>50.000 € Grundkapital</td><td>Gesellschaftsvermögen</td><td>Vorstand (Kontrolle: Aufsichtsrat; Hauptversammlung)</td></tr></table></div>
<h3>GmbH-Gründung</h3>
<ol><li><b>Notariell beurkundeter</b> Gesellschaftsvertrag (mündlich reicht nicht!)</li><li>Einzahlung der Einlagen</li><li>Bestellung des Geschäftsführers</li><li>Anmeldung zum <b>Handelsregister</b> (beim Amtsgericht) – die GmbH entsteht als juristische Person erst mit der <b>Eintragung</b></li></ol>
<p><b>Gewinnverteilung GmbH:</b> ohne andere Regelung im Gesellschaftsvertrag <b>nach dem Verhältnis der Geschäftsanteile</b> (§ 29 GmbHG). Beispiel: Anteile 60.000 € und 40.000 €, Gewinn 50.000 € → 30.000 € und 20.000 €.</p>
<p><b>Firma</b> = Name, unter dem ein Kaufmann seine Geschäfte betreibt; muss den <b>Rechtsformzusatz</b> enthalten und sich von anderen Firmen am Ort deutlich unterscheiden.</p>
<h2>Unternehmensverbindungen</h2>
<div class="table-wrap"><table><tr><th>Form</th><th>Rechtliche Selbstständigkeit</th><th>Wirtschaftliche Selbstständigkeit</th><th>Beispiel</th></tr>
<tr><td><b>Kartell</b></td><td>bleibt</td><td>eingeschränkt (Absprachen)</td><td>Wettbewerber vereinbaren einheitliche Preise/Konditionen – grundsätzlich verboten (GWB, Bundeskartellamt)</td></tr>
<tr><td><b>Konzern</b></td><td>bleibt</td><td>aufgegeben – einheitliche Leitung</td><td>Mehrheitsbeteiligung; Mutter gründet Tochtergesellschaften</td></tr>
<tr><td><b>Fusion</b></td><td>mind. ein Unternehmen geht unter</td><td>aufgegeben</td><td>A und B verschmelzen zu AB</td></tr>
<tr><td><b>Arbeitsgemeinschaft / Konsortium</b></td><td>bleibt</td><td>bleibt (zeitlich begrenzt)</td><td>Mehrere Firmen führen gemeinsam einen Großauftrag aus</td></tr>
<tr><td><b>Joint Venture</b></td><td>bleibt</td><td>teilweise</td><td>Gemeinsame Tochterfirma zweier Unternehmen</td></tr></table></div>
<h2>Wirtschaftssektoren &amp; Unternehmensarten</h2>
<ul><li><b>Primär:</b> Urproduktion (Landwirtschaft, Fischerei, Bergbau)</li>
<li><b>Sekundär:</b> Verarbeitung (Industrie, Handwerk, Bau, Energie) – z. B. Akku- und Gerätebau</li>
<li><b>Tertiär:</b> Dienstleistungen (Handel, Banken, Logistik, IT-Dienstleister)</li></ul>
<p><b>Erwerbswirtschaftlich</b> (Gewinnerzielung) · <b>gemeinwirtschaftlich</b> (Bedarfsdeckung, z. B. Stadtwerke) · <b>genossenschaftlich</b> (Förderung der Mitglieder).</p>
<p><b>Arbeitsteilung:</b> <i>betrieblich</i> = Arbeitszerlegung innerhalb eines Betriebs (Prozess in Teilschritte für mehrere Mitarbeitende), <i>überbetrieblich</i> = zwischen Unternehmen (Outsourcing, Lieferketten), <i>international</i>.</p>`,
  exercises: [
    { type: 'mc', q: '<p>Welche Aussage trifft auf die <b>GmbH</b> zu?</p>', options: ['Die GmbH erzielt immer die höchste Eigenkapitalrentabilität.', 'Die GmbH gehört zu den Personengesellschaften.', 'Gesellschafter dürfen nicht gleichzeitig Geschäftsführer sein.', 'Das Stammkapital muss mindestens 50.000 € betragen.', 'Die Gesellschafter haften nur mit ihrer Einlage.'], correct: [4] },
    { type: 'mc', q: '<p>Zwei Gesellschafter wollen eine GmbH gründen. Was ist richtig?</p>', options: ['Die Eintragung erfolgt beim Arbeitsgericht.', 'Ein mündlicher Gesellschaftsvertrag genügt.', 'Ein Gesellschafter kann als Geschäftsführer eingesetzt werden.', 'Die GmbH muss nicht ins Handelsregister eingetragen werden.', 'Die Gesellschafter haften mit ihrem Privatvermögen.'], correct: [2] },
    { type: 'number', q: '<p>An einer GmbH sind Frau Kaya mit <b>90.000 €</b> und Herr Brandt mit <b>30.000 €</b> beteiligt. Der Gewinn beträgt <b>48.000 €</b>; der Gesellschaftsvertrag regelt die Verteilung nicht. Welcher Gewinnanteil entfällt auf <b>Herrn Brandt</b>?</p>', answer: 12000, tol: 0.5, unit: '€', explain: '<p>Verteilung nach Geschäftsanteilen: 30.000 ÷ 120.000 = 25 % · 48.000 € = <b>12.000 €</b></p>' },
    { type: 'match', q: '<p>Ordne die Unternehmensverbindung zu. (Eine Form kommt zweimal vor.)</p>', options: ['Fusion', 'Kartell', 'Konzern', 'Arbeitsgemeinschaft'], pairs: [['Zwei Softwarehäuser verschmelzen zur „ByteWerk GmbH“.', 'Fusion'], ['Drei IT-Firmen realisieren gemeinsam die Digitalisierung eines Flughafens und gehen danach wieder getrennte Wege.', 'Arbeitsgemeinschaft'], ['Die NordByte GmbH erwirbt die Mehrheit an der CloudCode AG.', 'Konzern'], ['Eine AG gründet Tochtergesellschaften in Köln und München.', 'Konzern'], ['Mehrere Anbieter vereinbaren einheitliche Stundensätze.', 'Kartell']] },
    { type: 'mc', q: '<p>Welches Unternehmen gehört zum <b>sekundären</b> Wirtschaftssektor?</p>', options: ['Spedition Schnell OHG', 'Lagerlogistik Peters e. K.', 'Platinenfertigung Kowalski GmbH', 'Online-Handel Pixel UG', 'Steuerberatung Sommer'], correct: [2] },
    { type: 'mc', q: '<p>Ein Konkurrent der NordByte GmbH bietet IT-Dienstleistungen an und strebt Gewinn an. Welche <b>zwei</b> Angaben treffen zu?</p>', options: ['Primärer Sektor', 'Tertiärer Sektor', 'Erwerbswirtschaftliches Unternehmen', 'Gemeinwirtschaftliches Unternehmen', 'Genossenschaft', 'Behörde'], correct: [1, 2] },
    { type: 'mc', q: '<p>In welchem Fall handelt es sich um <b>betriebliche Arbeitsteilung (Arbeitszerlegung)</b>?</p>', options: ['Die Lohnabrechnung wird an ein externes Büro ausgelagert.', 'Der Beschaffungsprozess wird in Teilprozesse gegliedert, die von verschiedenen Mitarbeitenden erledigt werden.', 'Komponenten werden von verschiedenen externen Herstellern zugekauft.', 'Lieferanten, Abteilungen und Kunden werden über eine Supply Chain vernetzt.', 'Eine Filiale wird geschlossen und von einer anderen beliefert.'], correct: [1] },
    { type: 'match', q: '<p>Ordne die Haftung zu.</p>', pairs: [['Kommanditist einer KG', 'nur mit seiner Einlage'], ['Gesellschafter einer OHG', 'unbeschränkt, auch mit Privatvermögen'], ['GmbH gegenüber Gläubigern', 'mit dem Gesellschaftsvermögen'], ['Einzelunternehmer (e. K.)', 'unbeschränkt, auch mit Privatvermögen']] },
  ],
},

// =====================================================================
{
  id: 'kennzahlen', area: 'wiso', icon: '📊',
  title: 'Ökonomisches Prinzip & Kennzahlen',
  summary: 'Maximal-/Minimalprinzip, Produktivität, Wirtschaftlichkeit, Eigen-, Gesamt- und Umsatzrentabilität, Unternehmensziele.',
  explain: `
<h2>Ökonomisches Prinzip</h2>
<ul><li><b>Maximalprinzip:</b> Mit <b>gegebenen</b> Mitteln einen <b>möglichst großen</b> Erfolg erzielen (z. B. mehr Umsatz bei gleichem Personaleinsatz).</li>
<li><b>Minimalprinzip:</b> Ein <b>gegebenes</b> Ziel mit <b>möglichst geringem</b> Mitteleinsatz erreichen (z. B. gleiche Umschlagmenge mit weniger Beschäftigten, Kosten senken bei gleicher Leistung).</li></ul>
<h2>Kennzahlen</h2>
<div class="table-wrap"><table><tr><th>Kennzahl</th><th>Formel</th></tr>
<tr><td>Produktivität</td><td>Ausbringungsmenge ÷ Einsatzmenge (z. B. Tickets pro Mitarbeiter)</td></tr>
<tr><td>Wirtschaftlichkeit</td><td>Ertrag ÷ Aufwand (bzw. Leistung ÷ Kosten); &gt; 1 = wirtschaftlich</td></tr>
<tr><td><b>Eigenkapitalrentabilität</b></td><td>Gewinn ÷ Eigenkapital × 100</td></tr>
<tr><td>Gesamtkapitalrentabilität</td><td>(Gewinn + Fremdkapitalzinsen) ÷ Gesamtkapital × 100</td></tr>
<tr><td>Umsatzrentabilität</td><td>Gewinn ÷ Umsatz × 100</td></tr>
<tr><td>Liquidität 1. Grades</td><td>flüssige Mittel ÷ kurzfristige Verbindlichkeiten × 100</td></tr></table></div>
<p><b>Beispiel:</b> Gewinn 24.860 €, Eigenkapital 220.000 € → 24.860 ÷ 220.000 × 100 = <b>11,3 %</b>.</p>
<h2>Unternehmensziele</h2>
<ul><li><b>Ökonomisch:</b> Gewinn, Umsatz, Marktanteil, Liquidität, Kostensenkung, Eigenfinanzierung</li>
<li><b>Ökologisch:</b> CO₂ senken, Ressourcen schonen, Abfall vermeiden</li>
<li><b>Sozial:</b> Arbeitsplatzsicherheit, Chancengleichheit, Gesundheit, Weiterbildung</li></ul>
<p><b>Zielharmonie</b> (ein Ziel fördert das andere, z. B. Energie sparen senkt Kosten und CO₂), <b>Zielkonflikt</b> (z. B. teure Umweltinvestition senkt kurzfristig den Gewinn), <b>Zielneutralität</b>.</p>
<p><b>Umsatz kurzfristig steigern:</b> Marketing/Werbung, Preisaktionen, Vertrieb stärken – nicht: Werbebudget kürzen, Lager vergrößern, Kosten senken (das erhöht den Gewinn, nicht den Umsatz).</p>`,
  exercises: [
    { type: 'number', q: '<p>Die NordByte GmbH erzielte einen Gewinn von <b>31.500 €</b> bei einem Eigenkapital von <b>350.000 €</b>. Berechne die <b>Eigenkapitalrentabilität</b> in %.</p>', answer: 9, unit: '%', explain: '<p>31.500 ÷ 350.000 × 100 = <b>9 %</b></p>' },
    { type: 'number', q: '<p>Gewinn 60.000 €, Fremdkapitalzinsen 15.000 €, Gesamtkapital 1.000.000 €. Wie hoch ist die <b>Gesamtkapitalrentabilität</b> in %?</p>', answer: 7.5, unit: '%' },
    { type: 'number', q: '<p>Ein Unternehmen hat 1.200.000 € Umsatz und 42.000 € Gewinn. Berechne die <b>Umsatzrentabilität</b> in %.</p>', answer: 3.5, unit: '%' },
    { type: 'number', q: '<p>Im Support bearbeiten 12 Mitarbeitende im Monat 1.440 Tickets. Wie hoch ist die <b>Arbeitsproduktivität</b> (Tickets pro Mitarbeiter und Monat)?</p>', answer: 120, unit: 'Tickets' },
    { type: 'number', q: '<p>Erträge 2.400.000 €, Aufwendungen 2.000.000 €. Wie hoch ist die <b>Wirtschaftlichkeit</b>?</p>', answer: 1.2 },
    { type: 'mc', q: '<p>In welchem Fall handelt das Unternehmen nach dem <b>Maximalprinzip</b>?</p>', options: ['Bei gleicher Umschlagmenge wird die Zahl der Lagerbeschäftigten von 7 auf 5 gesenkt.', 'Durch Rationalisierung sinken die Verwaltungskosten um 15 %.', 'Der Umsatz wird bei gleichem Personaleinsatz um 20 % gesteigert.', 'Die Kosten für den B2B-Vertrieb werden um 5 % gesenkt.', 'Durch höheres Werbebudget wird ein Umsatzrückgang gestoppt.'], correct: [2] },
    { type: 'mc', q: '<p>Welche Einzelmaßnahme ist geeignet, den <b>Umsatz kurzfristig</b> zu steigern?</p>', options: ['Verkauf der eigenen Software durch gezielte Marketingmaßnahmen fördern', 'Einen weiteren Lageristen einstellen', 'Dienstleistungen zur Senkung der Lohnkosten fremdvergeben', 'Versandlager um 20 % vergrößern', 'Werbeetat halbieren'], correct: [0] },
    { type: 'match', q: '<p>Ordne die Unternehmensziele zu.</p>', options: ['Ökonomisches Ziel', 'Ökologisches Ziel', 'Weder ökonomisch noch ökologisch'], pairs: [['Chancengleichheit von Frauen und Männern sicherstellen', 'Weder ökonomisch noch ökologisch'], ['Ausreichend Gewinne für eigenfinanzierte Investitionen erwirtschaften', 'Ökonomisches Ziel'], ['CO₂-Emissionen durch eine Photovoltaikanlage senken', 'Ökologisches Ziel'], ['Marktanteil im Cloud-Geschäft um 5 % erhöhen', 'Ökonomisches Ziel'], ['Verpackungsmüll im Versand halbieren', 'Ökologisches Ziel']] },
  ],
},

// =====================================================================
{
  id: 'volkswirtschaft', area: 'wiso', icon: '🌍',
  title: 'Wirtschaftsordnung, Markt & Konjunktur',
  summary: 'Soziale Marktwirtschaft, Marktformen, Konjunkturphasen und -politik, magisches Viereck, Globalisierung, Sozialstaat, EU.',
  explain: `
<h2>Wirtschaftsordnungen</h2>
<ul><li><b>Freie Marktwirtschaft:</b> Angebot und Nachfrage steuern alles, Staat greift nicht ein</li>
<li><b>Zentralverwaltungswirtschaft:</b> Staat plant Produktion und Preise, Produktionsmittel in Staatseigentum</li>
<li><b>Soziale Marktwirtschaft</b> (Deutschland): Marktwirtschaft + <b>sozialer Ausgleich</b>: Staat schützt die wirtschaftlich Schwächeren (Sozialversicherung, Kündigungsschutz, Wohngeld, Bürgergeld, progressive Einkommensteuer) und <b>sichert den Wettbewerb</b> (Kartellverbot, Bundeskartellamt)</li></ul>
<p><b>Sozialstaatsprinzip</b> (Art. 20 GG): z. B. Erhöhung von Wohngeld oder Kindergeld – nicht: Steuergeschenke für Kapitalerträge.</p>
<h2>Marktformen</h2>
<div class="table-wrap"><table><tr><th></th><th>ein Nachfrager</th><th>wenige Nachfrager</th><th>viele Nachfrager</th></tr>
<tr><th>ein Anbieter</th><td>zweiseitiges Monopol</td><td>beschränktes Angebotsmonopol</td><td><b>Angebotsmonopol</b></td></tr>
<tr><th>wenige Anbieter</th><td>beschränktes Nachfragemonopol</td><td>zweiseitiges Oligopol</td><td><b>Angebotsoligopol</b></td></tr>
<tr><th>viele Anbieter</th><td>Nachfragemonopol</td><td>Nachfrageoligopol</td><td><b>Polypol</b></td></tr></table></div>
<h2>Konjunktur</h2>
<div class="table-wrap"><table><tr><th>Phase</th><th>Merkmale</th></tr>
<tr><td>Aufschwung (Expansion)</td><td>BIP steigt, Investitionen und Nachfrage steigen, Arbeitslosigkeit sinkt</td></tr>
<tr><td>Hochkonjunktur (Boom)</td><td>Hohe Kapazitätsauslastung, Vollbeschäftigung, steigende Preise/Löhne</td></tr>
<tr><td><b>Abschwung (Rezession)</b></td><td>BIP sinkt (mind. 2 Quartale), Investitionen sinken, <b>Lagerbestände steigen</b>, Arbeitslosigkeit steigt</td></tr>
<tr><td>Tiefstand (Depression)</td><td>Stark sinkendes BIP, hohe Arbeitslosigkeit, Pessimismus</td></tr></table></div>
<p><b>Antizyklische Konjunkturpolitik</b> in der Rezession: <b>Staat erhöht Investitionen</b>, senkt Steuern; die EZB senkt den Leitzins (Geld wird billiger → Investitionen). Im Boom umgekehrt.</p>
<p><b>Magisches Viereck</b> (Stabilitätsgesetz): Preisniveaustabilität (~2 % Inflation), hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges und angemessenes Wachstum. Erweitert zum Sechseck: Umweltschutz, gerechte Einkommensverteilung.</p>
<h2>Globalisierung &amp; EU</h2>
<p>Weltweite Verflechtung von Märkten; gefördert durch <b>Freihandelsabkommen</b>, Abbau von Zöllen, günstigen Transport, Digitalisierung. Gehemmt durch Zölle und Handelsbarrieren. EU-Binnenmarkt mit vier Freiheiten: Waren, Personen, Dienstleistungen, Kapital. <b>Europass</b>: kostenloser EU-Dienst, mit dem Qualifikationen und Kompetenzen europaweit verständlich dargestellt werden (Lebenslauf, Mobilitätsnachweis).</p>`,
  exercises: [
    { type: 'mc', q: '<p>Welches Merkmal beschreibt die <b>soziale Marktwirtschaft</b>?</p>', options: ['Das Wirtschaftsgeschehen wird zentral vom Staat gelenkt.', 'Der Staat schützt die wirtschaftlich Schwächeren.', 'Die Produktionsmittel sind ausschließlich staatlich.', 'Es dürfen nur nachgefragte Berufe ausgebildet werden.', 'Staatliche Wettbewerbspolitik soll den Wettbewerb ausschalten.'], correct: [1] },
    { type: 'mc', q: '<p>Ein Unternehmen bringt als <b>einziger Anbieter</b> eine neuartige App auf den Markt, die von sehr vielen Käufern nachgefragt wird. Welche Marktform liegt vor?</p>', options: ['Angebotsmonopol', 'Nachfragepolypol', 'Angebotsoligopol', 'Polypol', 'Nachfrageoligopol'], correct: [0] },
    { type: 'mc', q: '<p>Indikatoren im aktuellen Jahr: BIP −1,2 %, Inflation 2,1 %, Arbeitslosenquote steigt von 6,0 % auf 6,6 %. In welcher Phase befindet sich die Wirtschaft?</p>', options: ['Stagnation', 'Aufschwung', 'Boom', 'Abschwung / Rezession', 'Expansion'], correct: [3] },
    { type: 'mc', q: '<p>Welches Merkmal ist typisch für eine <b>Rezession</b>? Zunahme …</p>', options: ['der Investitionen', 'des Bruttoinlandsprodukts', 'der gesamtwirtschaftlichen Lohnsumme', 'der Kapazitätsauslastung', 'der Lagerbestände'], correct: [4] },
    { type: 'mc', q: '<p>Welche Maßnahme <b>belebt</b> die Konjunktur?</p>', options: ['Erhöhung der staatlichen Investitionen', 'Erhöhung der Steuern', 'Erhöhung der Leitzinsen', 'Kürzung des Kindergeldes', 'Kürzung des Arbeitslosengeldes'], correct: [0] },
    { type: 'mc', q: '<p>Welche Maßnahme <b>fördert</b> die Globalisierung?</p>', options: ['Die EU erhöht Zölle auf Elektronik aus Asien.', 'Die EU schließt ein Freihandelsabkommen mit südamerikanischen Staaten.', 'Die Regierung erhöht die Steuern auf Transportleistungen.', 'Ein Unternehmen schließt seine Auslandsniederlassung.', 'Ein Konzern verlagert seine gesamte Fertigung zurück nach Deutschland.'], correct: [1] },
    { type: 'mc', q: '<p>Die Bundesrepublik ist ein sozialer Bundesstaat. Welcher Sachverhalt entspricht dem <b>Sozialstaatsprinzip</b>?</p>', options: ['Höhere Abschreibungen auf Gewerbeimmobilien', 'Höhere Freibeträge bei der Erbschaftsteuer', 'Steuerliche Förderung von Immobilienkäufen durch Kapitalgesellschaften', 'Senkung der Steuersätze auf Zinsen und Dividenden', 'Erhöhung des Wohngeldes'], correct: [4] },
    { type: 'match', q: '<p>Ordne die Ziele des magischen Vierecks zu.</p>', pairs: [['Inflationsrate von ca. 2 %', 'Preisniveaustabilität'], ['Niedrige Arbeitslosenquote', 'Hoher Beschäftigungsstand'], ['Ausgeglichene Exporte und Importe', 'Außenwirtschaftliches Gleichgewicht'], ['Moderates, dauerhaftes BIP-Wachstum', 'Stetiges und angemessenes Wachstum']] },
    { type: 'mc', q: '<p>Welche Aussage zum <b>Europass</b> trifft zu?</p>', options: ['Er ist ein kostenpflichtiger EU-Dienst.', 'Er hilft, erworbene Qualifikationen und Kompetenzen europaweit verständlich darzustellen.', 'Er ist für eine Ausbildung im Ausland verpflichtend.', 'Er ersetzt den Personalausweis.', 'Er zertifiziert Sprachkenntnisse durch eine Prüfung.'], correct: [1] },
  ],
},

// =====================================================================
{
  id: 'nachhaltigkeit', area: 'wiso', icon: '🌱',
  title: 'Umweltschutz, Nachhaltigkeit & Gesundheit',
  summary: 'Nachhaltigkeit, Emissionen, Kreislaufwirtschaft, Umweltzeichen, Green IT, betriebliche Gesundheitsförderung.',
  explain: `
<h2>Nachhaltigkeit</h2><p>Drei Dimensionen: <b>ökologisch</b> (Umwelt), <b>ökonomisch</b> (wirtschaftlicher Erfolg), <b>sozial</b> (Menschen, Arbeitsbedingungen). Unternehmen berichten darüber z. B. im Nachhaltigkeitsbericht (CSR).</p>
<h2>Emissionen</h2>
<p>Laut Bundes-Immissionsschutzgesetz: <b>Luftverunreinigungen (Abgase), Geräusche (Lärm), Erschütterungen, Licht, Wärme, Strahlen</b> (z. B. Elektrosmog). Grundsatz: <b>Vermeiden vor Vermindern</b> – höhere Schornsteine verteilen Schadstoffe nur.</p>
<h2>Kreislaufwirtschaft (Abfallhierarchie)</h2>
<ol><li>Vermeidung</li><li>Vorbereitung zur Wiederverwendung</li><li>Recycling</li><li>sonstige (z. B. energetische) Verwertung</li><li>Beseitigung</li></ol>
<p>Elektroschrott: <b>ElektroG</b> – Rücknahme durch Hersteller/Händler, nicht in den Hausmüll.</p>
<h2>Umweltzeichen</h2>
<ul><li><b>Blauer Engel</b>: Produkte sind umweltfreundlicher als vergleichbare – z. B. Papier aus 100 % Altpapier, schadstoffarm und umweltschonend hergestellt</li>
<li><b>EU Ecolabel</b> (Blume), <b>EU-Energielabel</b> (A–G), <b>Energy Star</b> (Energieeffizienz von IT-Geräten), <b>TCO Certified</b> (Nachhaltigkeit von IT-Produkten inkl. sozialer Kriterien)</li></ul>
<h2>Green IT</h2>
<p>Energieeffiziente Hardware, Virtualisierung/Konsolidierung, Abwärmenutzung im Rechenzentrum, Ökostrom, längere Nutzungsdauer, Refurbished-Geräte, papierlose Prozesse, Homeoffice spart Pendelwege.</p>
<h2>Betriebliche Gesundheitsförderung</h2>
<p>Stressreduktion durch: Workshops zu Work-Life-Balance, gutes Betriebsklima, Betriebssport, flexible Arbeitszeiten und Homeoffice, ergonomische Arbeitsplätze. <b>Kontraproduktiv:</b> öffentliches Bloßstellen von Misserfolgen, Isolation, ständige Erreichbarkeit.</p>`,
  exercises: [
    { type: 'mc', q: '<p>Welche Aussage zu <b>Emissionen</b> ist richtig?</p>', options: ['Emissionen entstehen nur durch Warentransporte.', 'Zu den Emissionen gehören neben Abgasen auch Lärm und Strahlung.', 'Höhere Schornsteine vermeiden Emissionen.', 'Für Emissionen ist ausschließlich der Sicherheitsbeauftragte zuständig.', 'Verringerung ist wichtiger als Vermeidung.'], correct: [1] },
    { type: 'mc', q: '<p>Welche <b>zwei</b> Maßnahmen sind zur Stressreduktion <b>nicht</b> geeignet?</p>', options: ['Kundenbeschwerden werden nur noch telefonisch bearbeitet und am schwarzen Brett veröffentlicht.', 'Workshops zur Work-Life-Balance', 'Eine angenehme Arbeitsatmosphäre schaffen', 'Betriebssportangebot erweitern', 'Misserfolge einzelner Mitarbeitender werden allen bekanntgegeben.', 'Homeoffice-Möglichkeiten flexibler gestalten'], correct: [0, 4] },
    { type: 'mc', q: '<p>Welches Ziel stellt ein <b>ökologisches</b> Ziel dar?</p>', options: ['Alle Produkte sollen von ökologisch zertifizierten Lieferanten bezogen werden – ohne Abstriche bei Qualität und Funktion.', 'Hohe Investitionen in Umweltschutz führen immer zu Zielharmonie.', 'Die Kundenzufriedenheit soll steigen.', 'Der Fuhrpark wird auf größere Verbrennerfahrzeuge umgestellt.', 'Der Umsatz soll durch ein größeres Sortiment steigen.'], correct: [0] },
    { type: 'mc', q: '<p>Druckerpapier trägt den „Blauen Engel“. Was bedeutet das?</p>', options: ['Es ist besonders haltbar.', 'Es ist besonders sicher in der Handhabung.', 'Es ist aus schadstoffarmen Rohstoffen und umweltschonend hergestellt.', 'Es hat mehrere Umweltpreise gewonnen.', 'Es darf nur über das Duale System entsorgt werden.'], correct: [2] },
    { type: 'order', q: '<p>Bringe die Abfallhierarchie des Kreislaufwirtschaftsgesetzes in die richtige Reihenfolge (höchste Priorität zuerst).</p>', items: ['Vermeidung', 'Vorbereitung zur Wiederverwendung', 'Recycling', 'Sonstige (energetische) Verwertung', 'Beseitigung'] },
    { type: 'match', q: '<p>Zielbeziehungen: Ordne zu.</p>', options: ['Zielharmonie', 'Zielkonflikt', 'Zielneutralität'], pairs: [['Server-Virtualisierung senkt Stromkosten und CO₂-Ausstoß.', 'Zielharmonie'], ['Teure Photovoltaikanlage senkt kurzfristig den Gewinn, aber auch Emissionen.', 'Zielkonflikt'], ['Neue Farbe des Firmenlogos hat keinen Einfluss auf den Energieverbrauch.', 'Zielneutralität']] },
    { type: 'text', q: '<p>Nennen Sie <b>drei Maßnahmen der Green IT</b>, die ein IT-Dienstleister umsetzen kann. <span class="muted">(3 Punkte)</span></p>', keywords: [['Virtualis', 'Konsolid'], ['energieeffizient', 'Energy Star', 'Stromspar'], ['Abwärme'], ['Ökostrom', 'erneuerbar'], ['Nutzungsdauer', 'Refurbished', 'länger']],
      solution: '<ul><li>Server virtualisieren/konsolidieren (weniger physische Geräte)</li><li>Energieeffiziente Hardware beschaffen (z. B. Energy Star, TCO Certified), Energiesparmodi nutzen</li><li>Ökostrom beziehen, Abwärme des Rechenzentrums nutzen</li><li>Geräte länger nutzen, reparieren, Refurbished-Hardware, fachgerechtes Recycling nach ElektroG</li><li>Papierlose Prozesse, Videokonferenzen statt Dienstreisen</li></ul>' },
  ],
}

);
