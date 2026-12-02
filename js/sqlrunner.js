/* SQL im Browser (SQLite via sql.js, asm.js-Build -> läuft auch offline über file://) */
(function () {
  'use strict';
  const AP2 = window.AP2;
  let SQL = null;

  async function init() {
    if (SQL) return SQL;
    if (!window.initSqlJs) await AP2.loadScript('vendor/sql-asm.js');
    SQL = await window.initSqlJs();
    return SQL;
  }

  async function freshDb(datasetId) {
    const S = await init();
    const db = new S.Database();
    const ds = AP2.datasets[datasetId];
    if (!ds) throw new Error('Datensatz nicht gefunden: ' + datasetId);
    db.run('PRAGMA foreign_keys = OFF;');
    db.exec(ds.setup);
    return db;
  }

  /** Führt (mehrere) Anweisungen aus und gibt das Ergebnis der letzten SELECT-Anweisung zurück */
  function run(db, sql) {
    const res = db.exec(sql);
    return res.length ? res[res.length - 1] : null;
  }

  function normVal(v) {
    if (typeof v === 'number') return Math.round(v * 100) / 100;
    if (v == null) return null;
    const n = Number(v);
    if (String(v).trim() !== '' && !isNaN(n) && /^-?\d+(\.\d+)?$/.test(String(v).trim())) return Math.round(n * 100) / 100;
    return String(v).trim();
  }
  function rowsKey(result, ordered) {
    if (!result) return '[]';
    const rows = result.values.map((r) => JSON.stringify(r.map(normVal)));
    if (!ordered) rows.sort();
    return '[' + rows.join(',') + ']';
  }

  function tableHtml(result, maxRows) {
    if (!result) return '<p class="muted small">Anweisung ausgeführt – keine Ergebnistabelle.</p>';
    maxRows = maxRows || 50;
    const head = result.columns.map((c) => `<th>${AP2.esc(c)}</th>`).join('');
    const body = result.values.slice(0, maxRows).map((r) => '<tr>' + r.map((v) => `<td>${v === null ? '<span class="muted">NULL</span>' : AP2.esc(v)}</td>`).join('') + '</tr>').join('');
    const more = result.values.length > maxRows ? `<p class="muted small">… ${result.values.length - maxRows} weitere Zeilen</p>` : '';
    return `<div class="table-wrap"><table class="result-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>${more}<p class="muted small">${result.values.length} Zeile(n)</p>`;
  }

  function schemaHtml(datasetId) {
    const ds = AP2.datasets[datasetId];
    return ds ? ds.schemaHtml || '' : '';
  }

  /**
   * Prüft eine SQL-Aufgabe.
   * ex.mode: 'query' (Ergebnisse vergleichen) | 'state' (Tabelleninhalt nach Ausführung vergleichen)
   */
  async function check(ex, userSql) {
    const dbUser = await freshDb(ex.dataset);
    const dbSol = await freshDb(ex.dataset);
    let userRes;
    try { userRes = run(dbUser, userSql); }
    catch (e) { dbUser.close(); dbSol.close(); return { ok: false, error: e.message }; }
    let solRes = run(dbSol, ex.solution);
    // Alternative, ebenfalls akzeptierte Lösungen (z. B. andere Lesart der Aufgabe)
    if (ex.mode !== 'state' && ex.alt && userRes && rowsKey(userRes, !!ex.ordered) !== rowsKey(solRes, !!ex.ordered)) {
      for (const a of ex.alt) {
        const dbA = await freshDb(ex.dataset);
        const r = run(dbA, a); dbA.close();
        if (rowsKey(userRes, !!ex.ordered) === rowsKey(r, !!ex.ordered)) { solRes = r; break; }
      }
    }
    let ok, detail = '';
    if (ex.mode === 'state') {
      ok = true;
      let dbAlt = null;
      for (const t of ex.checkTables) {
        const q = `SELECT * FROM ${t} ORDER BY 1`;
        let a, b;
        try { a = run(dbUser, q); } catch (e) { ok = false; detail = e.message; break; }
        b = run(dbSol, q);
        if (rowsKey(a, false) !== rowsKey(b, false)) {
          let altOk = false;
          for (const alt of ex.alt || []) {
            dbAlt = await freshDb(ex.dataset); run(dbAlt, alt);
            altOk = rowsKey(a, false) === rowsKey(run(dbAlt, q), false); dbAlt.close();
            if (altOk) break;
          }
          if (!altOk) { ok = false; detail = `Inhalt der Tabelle ${t} stimmt nicht mit der erwarteten Lösung überein.`; }
        }
      }
      const preview = ex.checkTables.map((t) => `<p class="small"><b>${t}</b> nach deiner Anweisung:</p>` + (() => { try { return tableHtml(run(dbUser, `SELECT * FROM ${t}`), 15); } catch (e) { return `<p class="err">${AP2.esc(e.message)}</p>`; } })()).join('');
      dbUser.close(); dbSol.close();
      return { ok, detail, html: preview };
    }
    ok = rowsKey(userRes, !!ex.ordered) === rowsKey(solRes, !!ex.ordered);
    if (!ok && userRes && solRes) {
      if (userRes.values.length !== solRes.values.length) detail = `Erwartet ${solRes.values.length} Zeile(n), dein Ergebnis hat ${userRes.values.length}.`;
      else if (userRes.columns.length !== solRes.columns.length) detail = `Erwartet ${solRes.columns.length} Spalte(n), dein Ergebnis hat ${userRes.columns.length}.`;
      else if (ex.ordered && rowsKey(userRes, false) === rowsKey(solRes, false)) detail = 'Die Zeilen stimmen, aber die Sortierung nicht.';
      else detail = 'Die Werte weichen von der erwarteten Lösung ab.';
    } else if (!ok && !userRes) detail = 'Deine Anweisung liefert keine Ergebnistabelle.';
    const html = '<p class="small"><b>Dein Ergebnis:</b></p>' + tableHtml(userRes, 25) + (ok ? '' : '<p class="small"><b>Erwartetes Ergebnis:</b></p>' + tableHtml(solRes, 25));
    dbUser.close(); dbSol.close();
    return { ok, detail, html };
  }

  AP2.sql = { init, freshDb, run, tableHtml, schemaHtml, check };
})();
