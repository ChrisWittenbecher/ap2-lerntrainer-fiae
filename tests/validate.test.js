/* Prüft Inhalte und Logik der App: node --test tests/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['data/teil1.js', 'data/teil2.js', 'data/wiso.js', 'data/belegsatz.js', 'data/pruefungen-2025.js', 'data/pruefungen-2024.js', 'data/pruefungen-2026.js']) {
  vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
}
const exams = window.AP2_EXAMS;
const topics = window.AP2_TOPICS.concat(exams.map((e) => ({ id: 'pr-' + e.id, area: e.area, title: e.title, summary: e.summary, explain: e.situation, exercises: e.exercises, original: true })));
const datasets = window.AP2_DATASETS;
const netzplan = require('../js/netzplan.js');

function norm(v) {
  if (v && typeof v.toArray === 'function') v = v.toArray();
  if (typeof v === 'number') return Math.round(v * 100) / 100;
  if (Array.isArray(v)) return v.map(norm);
  if (v && typeof v === 'object') { const o = {}; Object.keys(v).sort().forEach((k) => { o[k] = norm(v[k]); }); return o; }
  return v;
}
function runCode(ex, code) {
  const body = ex.prelude + '\n' + code + '\n;return [' + ex.tests.map((t) => '(function(){ try { return { v: (' + t.expr + ') }; } catch (err) { return { e: String(err && err.message || err) }; } })()').join(',') + '];';
  // eslint-disable-next-line no-new-func
  const res = new Function('console', body)(console);
  return res.map((r, i) => ({ ok: !r.e && JSON.stringify(norm(r.v)) === JSON.stringify(norm(ex.tests[i].expect)), got: r.e || norm(r.v) }));
}

const all = topics.flatMap((t) => t.exercises.map((e, i) => Object.assign({ _id: e.id || `${t.id}-${i + 1}`, _topic: t }, e)));

test('Themen haben Pflichtfelder und gültige Bereiche', () => {
  const areas = new Set(['planung', 'algorithmen', 'wiso']);
  const ids = new Set();
  for (const t of topics) {
    assert.ok(t.id && t.title && t.summary && t.explain, `Thema unvollständig: ${t.id}`);
    assert.ok(areas.has(t.area), `Bereich ungültig: ${t.id}`);
    assert.ok(!ids.has(t.id), `Doppelte Themen-ID ${t.id}`);
    ids.add(t.id);
    assert.ok(t.exercises.length >= (t.original ? 8 : 4), `Zu wenige Aufgaben in ${t.id}`);
  }
});

test('Aufgaben sind strukturell korrekt', () => {
  for (const e of all) {
    const where = `${e._id} (${e.type})`;
    assert.ok(e.q, `Frage fehlt: ${where}`);
    switch (e.type) {
      case 'mc':
        assert.ok(e.options.length >= 2, where);
        assert.ok(e.correct.length >= 1 && e.correct.every((c) => c >= 0 && c < e.options.length), `correct ungültig: ${where}`);
        break;
      case 'number': assert.ok(typeof e.answer === 'number' || Array.isArray(e.answer), where); break;
      case 'exact': assert.ok(Array.isArray(e.answer) && e.answer.length, where); break;
      case 'order': assert.ok(e.items.length >= 3, where); break;
      case 'match':
        assert.ok(e.pairs.length >= 2, where);
        if (e.options) e.pairs.forEach((p) => assert.ok(e.options.includes(p[1]), `Option fehlt für "${p[1]}" in ${where}`));
        break;
      case 'text': assert.ok(e.solution, where); break;
      case 'diagram': assert.ok(e.diagram && e.diagram.kind, where); break;
      case 'netzplan': assert.ok(e.random || (e.acts && e.acts.length), where); break;
      case 'sql': assert.ok(datasets[e.dataset] && e.solution, where); if (e.mode === 'state') assert.ok(e.checkTables.length, where); break;
      case 'code': assert.ok(e.tests.length && e.solutionJs && e.pseudo, where); break;
      default: assert.fail(`Unbekannter Typ ${where}`);
    }
  }
});

test('Musterlösungen der Programmieraufgaben bestehen alle Tests', () => {
  for (const e of all.filter((x) => x.type === 'code')) {
    const res = runCode(Object.assign({ prelude: '' }, e), e.solutionJs);
    res.forEach((r, i) => assert.ok(r.ok, `${e._id} Test ${i + 1} (${e.tests[i].label || e.tests[i].expr}) → ${JSON.stringify(r.got)}`));
  }
});

test('Starter-Code besteht die Tests nicht (Aufgabe ist nicht schon gelöst)', () => {
  for (const e of all.filter((x) => x.type === 'code')) {
    let passAll = false;
    try { passAll = runCode(Object.assign({ prelude: '' }, e), e.starter || '').every((r) => r.ok); } catch (err) { passAll = false; }
    assert.ok(!passAll, `${e._id}: Starter löst bereits alles`);
  }
});

test('SQL-Musterlösungen laufen fehlerfrei und liefern Ergebnisse', async () => {
  const initSqlJs = require('sql.js/dist/sql-asm.js');
  const SQL = await initSqlJs();
  for (const e of all.filter((x) => x.type === 'sql')) {
    const db = new SQL.Database();
    db.exec(datasets[e.dataset].setup);
    const before = e.mode === 'state' ? e.checkTables.map((t) => JSON.stringify(db.exec(`SELECT * FROM ${t}`))) : null;
    let res;
    assert.doesNotThrow(() => { res = db.exec(e.solution); }, `${e._id}: SQL-Fehler`);
    if (e.mode === 'state') {
      const after = e.checkTables.map((t) => JSON.stringify(db.exec(`SELECT * FROM ${t}`)));
      assert.notDeepEqual(after, before, `${e._id}: Lösung verändert die Tabellen nicht`);
    } else {
      assert.ok(res.length && res[res.length - 1].values.length, `${e._id}: leeres Ergebnis`);
    }
    for (const alt of e.alt || []) { const d2 = new SQL.Database(); d2.exec(datasets[e.dataset].setup); assert.doesNotThrow(() => d2.exec(alt), `${e._id}: Alternativlösung fehlerhaft`); d2.close(); }
    db.close();
  }
});

test('SQL: erwartete Werte ausgewählter Aufgaben', async () => {
  const initSqlJs = require('sql.js/dist/sql-asm.js');
  const SQL = await initSqlJs();
  const q = (ds, sql) => { const db = new SQL.Database(); db.exec(datasets[ds].setup); const r = db.exec(sql); db.close(); return r[0].values; };
  const byQ = (needle) => all.find((x) => x.type === 'sql' && x.q.includes(needle));
  assert.deepEqual(q('hofladen', byQ('mit <b>0</b>').solution).find((r) => r[0] === 'Getränke'), ['Getränke', 0]);
  assert.deepEqual(q('hofladen', byQ('mindestens zwei').solution).map((r) => [r[0], r[3]]), [[1, 3], [3, 2]]);
  assert.deepEqual(q('hofladen', byQ('durchschnittliche Anzahl').solution), [[1.6]]);
  assert.deepEqual(q('hofladen', byQ('noch nie').solution), [['Felix', 'Lang']]);
  assert.deepEqual(q('hofladen', byQ('Milchprodukte').solution).map((r) => r[0]).sort(), ['Halle', 'Leipzig']);
  const stat = q('fuhrpark', byQ('Fahrzeugtyp').solution);
  assert.deepEqual(stat.find((r) => r[0] === 'Lastenrad'), ['Lastenrad', 0, null, null]);
  assert.deepEqual(stat.find((r) => r[0] === 'Kleinwagen'), ['Kleinwagen', 1, 71800, 2019]);
});

test('Netzplan-Berechnung stimmt mit Erklärungsbeispiel überein', () => {
  const ex = all.find((e) => e.type === 'netzplan' && e.acts);
  const r = netzplan.compute(ex.acts);
  assert.equal(r.end, 39);
  assert.deepEqual(r.critical, [['A', 'B', 'C', 'F', 'H']]);
  assert.equal(r.nodes.D.gp, 2); assert.equal(r.nodes.D.fp, 0);
  assert.equal(r.nodes.E.gp, 13); assert.equal(r.nodes.E.fp, 13);
  assert.equal(r.nodes.G.gp, 2); assert.equal(r.nodes.G.fp, 2);

  const demo = JSON.parse(topics.find((t) => t.id === 'netzplan').explain.match(/data-netzplan='([^']+)'/)[1]);
  const d = netzplan.compute(demo);
  assert.equal(d.end, 42);
  assert.deepEqual(d.critical, [['A', 'B', 'C', 'G', 'I']]);
  assert.equal(d.nodes.D.gp, 5); assert.equal(d.nodes.D.fp, 0);
  assert.equal(d.nodes.H.gp, 8); assert.equal(d.nodes.F.fp, 10);
});

test('Netzplan-Generator erzeugt immer gültige, zusammenhängende Netzpläne', () => {
  for (let i = 0; i < 300; i++) {
    const acts = netzplan.generate();
    const r = netzplan.compute(acts);
    assert.ok(r.critical.length >= 1, 'kein kritischer Pfad');
    const used = new Set(acts.flatMap((a) => a.pred));
    acts.slice(0, -1).forEach((a) => assert.ok(used.has(a.id), `Vorgang ${a.id} ohne Nachfolger`));
    Object.values(r.nodes).forEach((n) => { assert.ok(n.gp >= 0 && n.fp >= 0 && n.fp <= n.gp); });
  }
});

test('Rechenaufgaben: Kontrollrechnungen', () => {
  const tib = 1024 ** 4, gib = 1024 ** 3, mib = 1024 ** 2;
  assert.equal(Math.round((40e6 * 3 * 800 * 52) / tib * 100) / 100, 4.54);
  assert.equal(Math.round((1920 * 1080 * 3 * 25 * 600) / gib * 100) / 100, 86.9);
  assert.equal(Math.round((4 * gib * 8) / 1e8 * 10) / 10, 343.6);
  assert.equal(Math.round((44100 * 2 * 2 * 180) / mib * 100) / 100, 30.28);
  assert.equal(Math.round((2e12) / tib * 100) / 100, 1.82);
  assert.equal(Math.round(3650 * 0.0875 * 100) / 100, 319.38);
});

test('Originalprüfungen: vollständig, Punkte plausibel, WiSo mit 30 Aufgaben', () => {
  assert.equal(exams.length, 10);
  for (const e of exams) {
    const sum = e.exercises.reduce((s, x) => s + x.pts, 0);
    if (e.area === 'wiso') { assert.equal(e.exercises.length, 30, e.id); }
    else assert.ok(Math.abs(sum - 100) <= 1, `${e.id}: Punktesumme ${sum}`);
    e.exercises.forEach((x) => assert.ok(x.label, `${e.id}: Aufgabe ohne Nummer`));
  }
});

test('Originalprüfungen: SQL-Lösungen reproduzieren die Ergebnistabellen der Hefte', async () => {
  const initSqlJs = require('sql.js/dist/sql-asm.js');
  const SQL = await initSqlJs();
  const q = (ds, sql) => { const db = new SQL.Database(); db.exec(datasets[ds].setup); const r = db.exec(sql); db.close(); return r.length ? r[r.length - 1].values : []; };
  const ex = (examId, label) => exams.find((x) => x.id === examId).exercises.find((x) => x.label === label);
  assert.deepEqual(q('notaufnahme', ex('s25-t2', '4e)').solution), [[1, 'Keller', 'Paul', 4], [2, 'Fischer', 'Julia', 4], [6, 'Richter', 'Nina', 3]]);
  assert.deepEqual(q('notaufnahme', ex('s25-t2', '4f)').solution), [[2.6]]);
  assert.deepEqual(q('tierbedarf', ex('w26-t2', '4b)').solution).map((r) => [r[0], r[2]]), [['CD6532187', 2.1], ['CD6532188', 3.2], ['CD6532189', 4.3], ['DD7893516', 7.5], ['CD9365715', 11.7], ['DD9835714', 11.75], ['CC8759410', 12.1], ['CD6523841', 15.9]]);
  assert.deepEqual(q('tierbedarf', ex('w26-t2', '4c)').solution).map((r) => [r[0], r[1], r[3], r[4]]).sort(), [
    ['Huang Jouo Xiaou Limited', 'DD9835714', 0, 2.5], ['Kalkutta Electronics Co.', 'DD9835714', 0, 2.5], ['Pet Supplies Int. Limited', 'CD6532187', 1, 0.5],
    ['Pet Supplies Int. Limited', 'CD9365715', 4, 5.9], ['Transport Solutions GmbH', 'CD9365715', 4, 5.9]]);
  const stat = q('tierbestand', ex('s26-t2', '4b)').solution);
  assert.deepEqual(stat.find((r) => r[0] === 'Hühner'), ['Hühner', 0, null, null, null]);
  assert.deepEqual(stat.find((r) => r[0] === 'Kühe'), ['Kühe', 1, 344, 4, 4]);
  assert.deepEqual(stat.find((r) => r[0] === 'Schweine').slice(0, 3), ['Schweine', 3, 655]);
  const db = new SQL.Database(); db.exec(datasets.tierbestand.setup); db.exec(ex('s26-t2', '4ca)').solution);
  assert.deepEqual(db.exec('SELECT A_TBID, A_Tierkategorie, A_MaxGewicht FROM Archiv_Tierbestand WHERE A_TBID > 1000 ORDER BY 1')[0].values, [[1005, 'Schweine', 540], [1006, 'Kühe', 701]]);
  db.close();
  // Sommer 2024: Ergebnistabellen (Min/Max/Durchschnitt bzw. Jahre) aus dem Heft
  const b = q('aktien', ex('s24-t2', '4b)').solution).map((r) => [r[0], r[2], r[3], Math.round(r[4] * 1e6) / 1e6]);
  assert.deepEqual(b, [[1, 53.55, 54.19, 53.87], [2, 54, 54.21, 54.076667], [3, 53.98, 54.06, 54.02], [4, 53.99, 53.99, 53.99]]);
  assert.deepEqual(q('aktien', ex('s24-t2', '4d)').solution).map((r) => r.slice(0, 3)), [['2024', 53.55, 54.21], ['2023', 48.33, 52.09], ['2022', 48.32, 51.44]]);
  const db2 = new SQL.Database(); db2.exec(datasets.aktien.setup); db2.exec(ex('s24-t2', '4c)').solution);
  assert.equal(db2.exec("SELECT COUNT(*) FROM AktienKurs WHERE AK_DatumZeit < '2024'")[0].values[0][0], 0);
  assert.equal(db2.exec('SELECT COUNT(*) FROM AktienKursArchiv')[0].values[0][0], 9);
  db2.close();
});

test('Originalprüfungen: Netzplan Sommer 2026 und Speicherberechnung', () => {
  const np = exams.find((x) => x.id === 's26-t1').exercises.find((x) => x.type === 'netzplan');
  const r = netzplan.compute(np.acts);
  assert.equal(r.end, 101);
  assert.deepEqual(r.critical, [['A', 'B', 'D', 'G', 'I']]);
  assert.equal(r.nodes.C.gp, 5); assert.equal(r.nodes.E.fp, 0); assert.equal(r.nodes.E.gp, 30); assert.equal(r.nodes.H.gp, 10);
  assert.equal(Math.round((50e6 * 3 * 500 * 52) / 1024 ** 4 * 100) / 100, 3.55);
  assert.equal(Math.round(4200 * 0.085 * 100) / 100, 357);
  assert.equal(Math.round(24860 / 220000 * 1000) / 10, 11.3);
});

test('AP2-Lerntrainer.html (Einzeldatei) ist aktuell und vollständig', () => {
  const single = fs.readFileSync(path.join(root, 'AP2-Lerntrainer.html'), 'utf8');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const files = [...index.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).concat(['vendor/sql-asm.js', 'vendor/anthropic-sdk.js']);
  for (const f of files) {
    const b64 = Buffer.from(fs.readFileSync(path.join(root, f), 'utf8'), 'utf8').toString('base64');
    assert.ok(single.includes(b64), `${f} fehlt oder ist veraltet – bitte "npm run build:single" ausführen`);
  }
  assert.ok(single.includes(fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')), 'CSS veraltet – "npm run build:single" ausführen');
  assert.ok(!/<script src="(?!data:)/.test(single) && !/<link rel="stylesheet"/.test(single), 'Einzeldatei verweist noch auf externe Dateien');
});
