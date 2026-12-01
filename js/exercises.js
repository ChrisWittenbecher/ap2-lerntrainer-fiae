/* Übungs-Engine: rendert und bewertet alle Aufgabentypen */
(function () {
  'use strict';
  const AP2 = window.AP2;
  const esc = AP2.esc;

  const TYPE_LABEL = {
    mc: 'Auswahl', number: 'Rechnen', exact: 'Eingabe', order: 'Reihenfolge', match: 'Zuordnen',
    text: 'Freitext', netzplan: 'Netzplan', sql: 'SQL', code: 'Programmieren', diagram: 'Diagramm',
  };
  const DEFAULT_PTS = { mc: 3, number: 4, exact: 3, order: 4, match: 5, text: 6, netzplan: 14, sql: 8, code: 12, diagram: 14 };
  AP2.exPoints = (ex) => ex.pts || DEFAULT_PTS[ex.type] || 4;
  AP2.exTypeLabel = (t) => TYPE_LABEL[t] || t;
  const FACTOR = { ok: 1, part: 0.5, bad: 0 };
  const RESULT_TEXT = { ok: '✔ richtig', part: '◐ teilweise', bad: '✘ falsch' };

  function feedbackHtml(result, inner) {
    const head = result === 'ok' ? '<b>Richtig!</b>' : result === 'part' ? '<b>Teilweise richtig.</b>' : result === 'bad' ? '<b>Leider falsch.</b>' : '';
    return `<div class="feedback ${result || 'neutral'}">${head ? `<p>${head}</p>` : ''}${inner || ''}</div>`;
  }
  function explainHtml(ex) {
    return ex.explain ? `<div class="solution">${ex.explain}</div>` : '';
  }

  // ---------------- Typ-Implementierungen ----------------
  const TYPES = {};

  TYPES.mc = function (ex, body) {
    const multi = ex.correct.length > 1;
    const name = 'mc-' + ex.id + '-' + Math.random().toString(36).slice(2, 7);
    body.innerHTML = `${multi ? `<p class="muted small">Wähle <b>${ex.correct.length}</b> zutreffende Antworten.</p>` : ''}<div class="opts">` +
      ex.options.map((o, i) => `<label class="opt"><input type="${multi ? 'checkbox' : 'radio'}" name="${name}" value="${i}"><span><b>${i + 1}</b>&nbsp; ${o}</span></label>`).join('') + '</div>';
    return {
      check() {
        const chosen = AP2.$$('input', body).filter((i) => i.checked).map((i) => +i.value);
        if (!chosen.length) return { empty: true };
        AP2.$$('.opt', body).forEach((lab, i) => {
          const isC = ex.correct.includes(i), sel = chosen.includes(i);
          lab.classList.toggle('correct', isC && sel);
          lab.classList.toggle('wrong', !isC && sel);
          lab.classList.toggle('missed', isC && !sel);
        });
        const right = chosen.filter((c) => ex.correct.includes(c)).length;
        const wrong = chosen.length - right;
        let result = right === ex.correct.length && wrong === 0 ? 'ok' : (multi && right > 0 && wrong <= 1 ? 'part' : 'bad');
        if (!multi) result = right ? 'ok' : 'bad';
        const sol = `<p>Lösung: ${ex.correct.map((c) => `<b>${c + 1}</b>`).join(' und ')}</p>`;
        return { result, html: sol + explainHtml(ex) };
      },
      lock() { AP2.$$('input', body).forEach((i) => (i.disabled = true)); },
    };
  };

  TYPES.number = function (ex, body) {
    body.innerHTML = `<div class="num-input"><input type="text" inputmode="decimal" aria-label="Ergebnis" placeholder="Ergebnis"> ${ex.unit ? `<span>${esc(ex.unit)}</span>` : ''}</div>`;
    const inp = AP2.$('input', body);
    return {
      check() {
        if (!inp.value.trim()) return { empty: true };
        const v = AP2.parseNum(inp.value);
        const tol = ex.tol != null ? ex.tol : 0.011;
        const answers = Array.isArray(ex.answer) ? ex.answer : [ex.answer];
        const ok = answers.some((a) => Math.abs(v - a) <= tol);
        return { result: ok ? 'ok' : 'bad', html: `<p>Lösung: <b>${AP2.fmtNum(answers[0], ex.digits != null ? ex.digits : undefined)} ${esc(ex.unit || '')}</b></p>` + explainHtml(ex) };
      },
      lock() { inp.disabled = true; },
    };
  };

  TYPES.exact = function (ex, body) {
    body.innerHTML = `<div class="num-input"><input type="text" aria-label="Antwort" placeholder="${esc(ex.placeholder || 'Antwort')}"></div>`;
    const inp = AP2.$('input', body);
    return {
      check() {
        if (!inp.value.trim()) return { empty: true };
        const n = (s) => AP2.norm(s).replace(/\s/g, '');
        const ok = ex.answer.some((a) => n(a) === n(inp.value));
        return { result: ok ? 'ok' : 'bad', html: `<p>Lösung: <b>${esc(ex.answer[0])}</b></p>` + explainHtml(ex) };
      },
      lock() { inp.disabled = true; },
    };
  };

  TYPES.order = function (ex, body) {
    let items = ex.items.map((t, i) => ({ t, i }));
    do { items = AP2.shuffle(items); } while (items.length > 1 && items.every((x, k) => x.i === k));
    const ol = AP2.h('<ol class="order-list"></ol>');
    body.appendChild(AP2.h('<p class="muted small">Bringe die Schritte mit ▲/▼ in die richtige Reihenfolge.</p>'));
    body.appendChild(ol);
    let locked = false, touched = false;
    function draw() {
      ol.innerHTML = items.map((x, k) => `<li data-k="${k}"><span class="idx">${k + 1}.</span><span class="txt">${x.t}</span>
        <button class="btn small ghost" data-mv="-1" aria-label="nach oben" ${k === 0 || locked ? 'disabled' : ''}>▲</button>
        <button class="btn small ghost" data-mv="1" aria-label="nach unten" ${k === items.length - 1 || locked ? 'disabled' : ''}>▼</button></li>`).join('');
    }
    ol.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-mv]'); if (!b || locked) return;
      const k = +b.closest('li').dataset.k, d = +b.dataset.mv;
      [items[k], items[k + d]] = [items[k + d], items[k]];
      touched = true;
      draw();
      const btn = AP2.$(`li[data-k="${k + d}"] button[data-mv="${d}"]`, ol) || AP2.$(`li[data-k="${k + d}"] button`, ol);
      if (btn) btn.focus();
    });
    draw();
    return {
      check() {
        if (!touched) return { empty: true };   // nichts umsortiert = nicht bearbeitet
        const correct = items.filter((x, k) => x.i === k).length;
        AP2.$$('li', ol).forEach((li, k) => { li.classList.toggle('correct', items[k].i === k); li.classList.toggle('wrong', items[k].i !== k); });
        const result = correct === items.length ? 'ok' : correct >= items.length * 0.6 ? 'part' : 'bad';
        return { result, html: `<p>Richtige Reihenfolge:</p><ol>${ex.items.map((t) => `<li>${t}</li>`).join('')}</ol>` + explainHtml(ex) };
      },
      lock() { locked = true; draw(); },
    };
  };

  TYPES.match = function (ex, body) {
    const options = ex.options || AP2.shuffle(Array.from(new Set(ex.pairs.map((p) => p[1]).concat(ex.extra || []))));
    body.innerHTML = ex.pairs.map((p, i) => `<div class="match-row"><div>${p[0]}</div>
      <select aria-label="Zuordnung für Zeile ${i + 1}"><option value="">– wählen –</option>${options.map((o) => `<option>${esc(o)}</option>`).join('')}</select></div>`).join('');
    const sels = AP2.$$('select', body);
    return {
      check() {
        if (sels.every((s) => !s.value)) return { empty: true };
        let right = 0;
        sels.forEach((s, i) => {
          const ok = s.value === ex.pairs[i][1];
          if (ok) right++;
          s.closest('.match-row').classList.toggle('correct', ok);
          s.closest('.match-row').classList.toggle('wrong', !ok);
        });
        const result = right === sels.length ? 'ok' : right >= sels.length / 2 ? 'part' : 'bad';
        return { result, html: `<div class="table-wrap"><table><tbody>${ex.pairs.map((p) => `<tr><td>${p[0]}</td><td><b>${esc(p[1])}</b></td></tr>`).join('')}</tbody></table></div>` + explainHtml(ex) };
      },
      lock() { sels.forEach((s) => (s.disabled = true)); },
    };
  };

  TYPES.text = function (ex, body, ctx) {
    body.innerHTML = `<textarea aria-label="Deine Antwort" placeholder="Deine Antwort (Stichworte genügen meist) …"></textarea>`;
    const ta = AP2.$('textarea', body);
    return {
      check() {
        const ans = ta.value.trim();
        let kwHtml = '';
        if (ex.keywords && ex.keywords.length && ans) {
          const n = AP2.norm(ans);
          const hits = ex.keywords.map((group) => group.some((k) => n.includes(AP2.norm(k))));
          kwHtml = `<p class="small muted">Stichwort-Check (nur grober Hinweis):</p><div class="kw-list">${ex.keywords.map((g, i) => `<span class="kw ${hits[i] ? 'hit' : 'miss'}">${esc(g[0])}</span>`).join('')}</div>`;
        }
        const ai = AP2.tutor && AP2.tutor.hasKey() && ans ? '<button class="btn small" data-ai>🤖 KI-Bewertung</button> <span class="ai-out"></span>' : '';
        const html = kwHtml + `<div class="solution"><p><b>Musterlösung / Erwartungshorizont:</b></p>${ex.solution}</div>` + explainHtml(ex) +
          `<div class="selfgrade"><span class="small"><b>Wie gut war deine Antwort?</b></span>
           <button class="btn small ok" data-self="ok">Richtig</button><button class="btn small" data-self="part">Teilweise</button><button class="btn small bad" data-self="bad">Falsch</button> ${ai}</div>`;
        return { result: null, html, after(fb) {
          fb.addEventListener('click', async (e) => {
            const s = e.target.closest('[data-self]');
            if (s) { AP2.$$('[data-self]', fb).forEach((b) => (b.disabled = true)); ctx.finish(s.dataset.self); return; }
            const a = e.target.closest('[data-ai]');
            if (a) {
              const out = AP2.$('.ai-out', fb);
              a.disabled = true; out.textContent = 'bewerte …';
              try {
                const tmp = document.createElement('div'); tmp.innerHTML = ex.q;
                const sol = document.createElement('div'); sol.innerHTML = ex.solution;
                const r = await AP2.tutor.grade({ question: tmp.textContent, solution: sol.textContent, answer: ans });
                out.innerHTML = '';
                const box = AP2.h(`<div class="feedback ${r.bewertung === 'richtig' ? 'ok' : r.bewertung === 'teilweise' ? 'part' : 'bad'}" style="width:100%"><p><b>KI-Bewertung: ${r.prozent} %</b> – ${esc(r.bewertung)}</p><p>${esc(r.feedback)}</p>${r.fehlende_aspekte.length ? '<ul>' + r.fehlende_aspekte.map((x) => `<li>${esc(x)}</li>`).join('') + '</ul>' : ''}</div>`);
                a.closest('.selfgrade').after(box);
              } catch (err) { out.innerHTML = `<span class="err">${esc(AP2.tutor.friendlyError(err))}</span>`; a.disabled = false; }
            }
          });
        } };
      },
      lock() { ta.readOnly = true; },
    };
  };

  TYPES.diagram = function (ex, body, ctx) {
    body.innerHTML = '<p class="muted small">Zeichne das Diagramm auf Papier (wie in der Prüfung). Danach Lösung anzeigen und selbst bewerten.</p>';
    return {
      check() {
        const d = ex.diagram;
        let dia = '';
        if (d.kind === 'activity') dia = AP2.diagram.activity(d.seq);
        else if (d.kind === 'class') dia = AP2.diagram.classes(d.classes, d.rels);
        else if (d.kind === 'states') dia = AP2.diagram.states(d);
        else if (d.kind === 'html') dia = d.html;
        const crit = (ex.criteria || []).map((c, i) => `<label class="opt"><input type="checkbox" value="${i}"><span>${c}</span></label>`).join('');
        const html = `<div class="solution"><p><b>Musterlösung:</b></p>${dia}</div>` + explainHtml(ex) +
          (crit ? `<p><b>Bewertungskriterien</b> – hake ab, was du richtig hattest:</p><div class="opts">${crit}</div>` : '') +
          `<div class="selfgrade"><button class="btn small primary" data-take>Bewertung übernehmen</button></div>`;
        return { result: null, html, after(fb) {
          fb.addEventListener('click', (e) => {
            if (!e.target.closest('[data-take]')) return;
            const boxes = AP2.$$('input[type=checkbox]', fb);
            const frac = boxes.length ? boxes.filter((b) => b.checked).length / boxes.length : 0;
            AP2.$$('input,button', fb).forEach((b) => (b.disabled = true));
            ctx.finish(frac >= 0.9 ? 'ok' : frac >= 0.5 ? 'part' : 'bad');
          });
        } };
      },
      lock() {},
    };
  };

  TYPES.netzplan = function (ex, body) {
    let acts = ex.random ? AP2.netzplan.generate() : ex.acts;
    let sol;
    const fields = ['faz', 'fez', 'saz', 'sez', 'gp', 'fp'];
    function draw() {
      sol = AP2.netzplan.compute(acts);
      body.innerHTML = `
        <div class="table-wrap"><table><thead><tr><th>Vorgang</th><th>Bezeichnung</th><th>Dauer</th><th>Vorgänger</th></tr></thead><tbody>
        ${acts.map((a) => `<tr><td><b>${a.id}</b></td><td>${esc(a.name)}</td><td>${a.dur}</td><td>${a.pred.join(', ') || '–'}</td></tr>`).join('')}</tbody></table></div>
        <p class="small muted">Berechne FAZ, FEZ, SAZ, SEZ, Gesamtpuffer (GP) und freien Puffer (FP). Start bei 0.</p>
        <div class="table-wrap"><table class="np-table"><thead><tr><th>Vorgang</th>${fields.map((f) => `<th>${f.toUpperCase()}</th>`).join('')}</tr></thead><tbody>
        ${acts.map((a) => `<tr><td><b>${a.id}</b></td>${fields.map((f) => `<td><input type="text" inputmode="numeric" data-id="${a.id}" data-f="${f}" aria-label="${f.toUpperCase()} ${a.id}"></td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
        <label class="block">Kritischer Pfad (z. B. A-B-D-F)</label><input type="text" class="np-path" style="max-width:320px">
        <label class="block">Projektdauer</label><div class="num-input"><input type="text" class="np-end" inputmode="numeric" style="max-width:120px"> Tage</div>
        ${ex.random ? '<div class="ex-actions"><button class="btn small" data-new>🎲 Neuen Netzplan erzeugen</button></div>' : ''}`;
    }
    draw();
    body.addEventListener('click', (e) => { if (e.target.closest('[data-new]')) { acts = AP2.netzplan.generate(); draw(); body.dispatchEvent(new CustomEvent('ap2:reset', { bubbles: true })); } });
    return {
      check() {
        const inputs = AP2.$$('.np-table input', body);
        if (inputs.every((i) => !i.value.trim())) return { empty: true };
        let right = 0;
        inputs.forEach((inp) => {
          const ok = AP2.parseNum(inp.value) === sol.nodes[inp.dataset.id][inp.dataset.f];
          if (ok) right++;
          inp.parentElement.classList.toggle('ok', ok);
          inp.parentElement.classList.toggle('bad', !ok);
        });
        const pathIn = AP2.$('.np-path', body).value.toUpperCase().replace(/[^A-Z]/g, '');
        const pathOk = sol.critical.some((p) => p.join('') === pathIn);
        const endOk = AP2.parseNum(AP2.$('.np-end', body).value) === sol.end;
        const total = inputs.length + 2;
        const score = (right + (pathOk ? 1 : 0) + (endOk ? 1 : 0)) / total;
        const result = score === 1 ? 'ok' : score >= 0.7 ? 'part' : 'bad';
        const html = `<p>${right} von ${inputs.length} Feldern richtig · kritischer Pfad ${pathOk ? '✔' : '✘'} · Projektdauer ${endOk ? '✔' : '✘'}</p>
          <p>Kritischer Pfad: <b>${sol.critical.map((p) => p.join(' → ')).join(' bzw. ')}</b> · Projektdauer: <b>${sol.end} Tage</b></p>
          <div class="np-wrap">${AP2.netzplan.svg(sol)}</div>` + explainHtml(ex);
        return { result, html };
      },
      lock() { AP2.$$('input', body).forEach((i) => (i.disabled = true)); },
    };
  };

  TYPES.sql = function (ex, body) {
    const ds = AP2.datasets[ex.dataset];
    body.innerHTML = `<details class="schema" ${ex.openSchema ? 'open' : ''}><summary>Tabellen „${esc(ds ? ds.title : ex.dataset)}“ anzeigen</summary><div class="sql-schema muted small">lade …</div></details>
      <textarea class="code" spellcheck="false" aria-label="SQL-Anweisung" placeholder="SELECT …">${esc(ex.starter || '')}</textarea>
      <div class="ex-actions"><button class="btn small" data-run>▶ Ausführen (ohne Bewertung)</button></div><div class="console-out"></div>`;
    const ta = AP2.$('textarea', body), out = AP2.$('.console-out', body);
    // Schema mit Beispieldaten laden
    AP2.$('details', body).addEventListener('toggle', async function onT() {
      const box = AP2.$('.sql-schema', body);
      if (box.dataset.done) return;
      box.dataset.done = 1;
      try {
        const db = await AP2.sql.freshDb(ex.dataset);
        box.innerHTML = ds.tables.map((t) => `<p><b>${t}</b></p>` + AP2.sql.tableHtml(AP2.sql.run(db, `SELECT * FROM ${t}`), 12)).join('');
        db.close();
      } catch (e) { box.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
    });
    if (ex.openSchema) AP2.$('details', body).dispatchEvent(new Event('toggle'));
    ta.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); AP2.$('[data-run]', body).click(); } });
    AP2.$('[data-run]', body).addEventListener('click', async () => {
      out.innerHTML = '<p class="muted small">führe aus …</p>';
      try {
        const db = await AP2.sql.freshDb(ex.dataset);
        const r = AP2.sql.run(db, ta.value);
        out.innerHTML = AP2.sql.tableHtml(r, 30);
        db.close();
      } catch (e) { out.innerHTML = `<p class="err">${esc(e.message)}</p>`; }
    });
    return {
      async check() {
        if (!ta.value.trim()) return { empty: true };
        out.innerHTML = '';
        const r = await AP2.sql.check(ex, ta.value);
        if (r.error) return { result: 'bad', html: `<p class="err">${esc(r.error)}</p><div class="solution"><p><b>Musterlösung:</b></p><pre><code>${esc(ex.solution)}</code></pre></div>` + explainHtml(ex) };
        return { result: r.ok ? 'ok' : 'bad', html: (r.detail ? `<p>${esc(r.detail)}</p>` : '') + r.html + `<div class="solution"><p><b>Musterlösung${r.ok ? ' (zum Vergleich)' : ''}:</b></p><pre><code>${esc(ex.solution)}</code></pre></div>` + explainHtml(ex) };
      },
      lock() { ta.readOnly = true; },
    };
  };

  // Code wird in einem Web Worker ausgeführt (Schutz vor Endlosschleifen)
  const WORKER_SRC = `
    function norm(v){ if (v && typeof v.toArray === 'function') v = v.toArray();
      if (typeof v === 'number') return Math.round(v*100)/100;
      if (Array.isArray(v)) return v.map(norm);
      if (v && typeof v === 'object') { const o = {}; Object.keys(v).sort().forEach(k => o[k] = norm(v[k])); return o; }
      return v; }
    self.onmessage = function(e){
      const d = e.data; const logs = [];
      const console = { log: (...a) => logs.push(a.map(x => typeof x === 'object' ? JSON.stringify(norm(x)) : String(x)).join(' ')) };
      try {
        const body = d.prelude + '\\n' + d.code + '\\n;return [' + d.tests.map(t => '(function(){ try { return { v: (' + t.expr + ') }; } catch (err) { return { e: String(err && err.message || err) }; } })()').join(',') + '];';
        const res = new Function('console', body)(console);
        self.postMessage({ results: res.map((r, i) => ({ got: r.e ? null : norm(r.v), err: r.e || null, ok: !r.e && JSON.stringify(norm(r.v)) === JSON.stringify(norm(d.tests[i].expect)) })), logs });
      } catch (err) { self.postMessage({ fatal: String(err && err.message || err), logs }); }
    };`;
  let workerUrl = null;
  function runCode(payload, timeout) {
    return new Promise((resolve) => {
      let w;
      try {
        workerUrl = workerUrl || URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
        w = new Worker(workerUrl);
      } catch (e) {
        resolve({ fatal: 'Code kann in dieser Umgebung nicht ausgeführt werden (Web Worker blockiert): ' + e.message });
        return;
      }
      const t = setTimeout(() => { w.terminate(); resolve({ fatal: 'Zeitüberschreitung – Endlosschleife?' }); }, timeout || 3000);
      w.onmessage = (e) => { clearTimeout(t); w.terminate(); resolve(e.data); };
      w.onerror = (e) => { clearTimeout(t); w.terminate(); resolve({ fatal: e.message }); };
      w.postMessage(payload);
    });
  }
  AP2.runCode = runCode;

  TYPES.code = function (ex, body) {
    body.innerHTML = `${ex.given ? `<details class="schema"><summary>Gegebene Klassen &amp; Hilfsfunktionen</summary><pre><code>${esc(ex.given)}</code></pre></details>` : ''}
      <p class="muted small">Schreibe die Lösung in <b>JavaScript</b> (Syntax ähnlich Java/Pseudocode). In der Prüfung reicht Pseudocode – die Musterlösung zeigt ihn mit.</p>
      <textarea class="code" spellcheck="false" aria-label="Quelltext">${esc(ex.starter || '')}</textarea>
      <div class="ex-actions"><button class="btn small" data-run>▶ Tests ausführen</button></div><div class="console-out"></div>`;
    const ta = AP2.$('textarea', body), out = AP2.$('.console-out', body);
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); }
    });
    async function test() {
      out.innerHTML = '<p class="muted small">teste …</p>';
      const r = await runCode({ prelude: ex.prelude || '', code: ta.value, tests: ex.tests });
      if (r.fatal) { out.innerHTML = `<p class="err">Fehler: ${esc(r.fatal)}</p>`; return { pass: 0, r }; }
      const pass = r.results.filter((x) => x.ok).length;
      out.innerHTML = `<ul class="test-list">${r.results.map((x, i) => `<li class="${x.ok ? 'ok' : 'bad'}">${esc(ex.tests[i].label || ex.tests[i].expr)}${x.ok ? '' : ` → erwartet ${esc(JSON.stringify(ex.tests[i].expect))}, erhalten ${esc(x.err ? 'Fehler: ' + x.err : JSON.stringify(x.got))}`}</li>`).join('')}</ul>` +
        (r.logs && r.logs.length ? `<pre>${esc(r.logs.slice(0, 30).join('\n'))}</pre>` : '');
      return { pass, r };
    }
    AP2.$('[data-run]', body).addEventListener('click', test);
    return {
      async check() {
        if (!ta.value.trim() || ta.value.trim() === (ex.starter || '').trim()) return { empty: true };
        const { pass } = await test();
        const n = ex.tests.length;
        const result = pass === n ? 'ok' : pass >= n / 2 ? 'part' : 'bad';
        return { result, html: `<p>${pass} von ${n} Tests bestanden.</p><div class="solution"><p><b>Musterlösung (Pseudocode):</b></p><pre><code>${esc(ex.pseudo || '')}</code></pre>${ex.solutionJs ? `<details><summary>JavaScript-Lösung</summary><pre><code>${esc(ex.solutionJs)}</code></pre></details>` : ''}</div>` + explainHtml(ex) };
      },
      lock() { ta.readOnly = true; },
    };
  };

  // ---------------- Montage ----------------
  /**
   * @param ex Aufgabe
   * @param {HTMLElement} el Container
   * @param {{num?:number, exam?:boolean, onResult?:Function, showTopic?:boolean}} opts
   */
  AP2.mountExercise = function (ex, el, opts) {
    opts = opts || {};
    const st = AP2.store.exState(ex.id);
    const topic = AP2.topic(ex.topic);
    const area = topic && AP2.area(topic.area);
    el.classList.add('card', 'ex');
    el.innerHTML = `<div class="ex-head">
        ${ex.label ? `<span class="ex-num">Aufgabe ${esc(ex.label)}</span>` : opts.num ? `<span class="ex-num">Aufgabe ${opts.num}</span>` : ''}
        <span class="ex-type">${AP2.exTypeLabel(ex.type)} · ${Math.round(AP2.exPoints(ex) * 10) / 10} P.</span>
        ${opts.showTopic && topic ? `<a class="pill ${area.cls}" href="#thema-${topic.id}">${esc(topic.title)}</a>` : ''}
        <span class="ex-status ${!opts.exam && st ? st.last : ''}">${!opts.exam && st ? RESULT_TEXT[st.last] || '' : ''}</span>
      </div>
      <div class="ex-q">${ex.q}</div>
      <div class="ex-body"></div>
      <div class="ex-actions">${opts.exam ? '' : `<button class="btn primary" data-check>${ex.type === 'text' || ex.type === 'diagram' ? 'Lösung anzeigen' : 'Prüfen'}</button>`}
        ${!opts.exam && ex.hint ? '<button class="btn ghost" data-hint>💡 Tipp</button>' : ''}
        ${!opts.exam && AP2.tutor && AP2.tutor.hasKey() ? '<button class="btn ghost" data-ask>🤖 Tutor fragen</button>' : ''}
        <button class="btn ghost" data-retry hidden>↺ Nochmal</button></div>
      <div class="ex-feedback"></div>`;
    const body = AP2.$('.ex-body', el), fbBox = AP2.$('.ex-feedback', el), statusEl = AP2.$('.ex-status', el);
    let impl;
    let done = false;
    let skipRecord = false;
    const ctx = {
      finish(result) {
        if (!result) return;
        statusEl.className = 'ex-status ' + result;
        statusEl.textContent = RESULT_TEXT[result];
        if (!opts.noRecord && !skipRecord) AP2.store.record(ex.id, result);
        if (opts.onResult) opts.onResult(ex, result);
      },
    };
    function setup() {
      done = false;
      body.innerHTML = ''; fbBox.innerHTML = '';
      impl = TYPES[ex.type](ex, body, ctx);
      const c = AP2.$('[data-check]', el); if (c) c.hidden = false;
      const r = AP2.$('[data-retry]', el); if (r) r.hidden = true;
    }
    setup();
    async function check() {
      if (done) return;
      let res;
      try { res = await impl.check(); }
      catch (e) { fbBox.innerHTML = feedbackHtml(null, `<p class="err">${esc(e.message)}</p>`); return; }
      if (res.empty && !opts.exam) { AP2.toast('Bitte zuerst eine Antwort eingeben.'); return; }
      done = true;
      // In der Prüfung nicht bearbeitet: zählt 0 Punkte, landet aber nicht als „falsch“ in der Wiederholung
      skipRecord = !!res.empty;
      if (res.empty) res = { result: 'bad', html: '<p>Nicht bearbeitet.</p>' + explainHtml(ex) };
      impl.lock();
      fbBox.innerHTML = feedbackHtml(res.result, res.html);
      if (res.after) res.after(fbBox.firstElementChild);
      const c = AP2.$('[data-check]', el); if (c) c.hidden = true;
      const r = AP2.$('[data-retry]', el); if (r) r.hidden = false;
      if (res.result) ctx.finish(res.result);
      return res;
    }
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-check]')) check();
      else if (e.target.closest('[data-retry]')) setup();
      else if (e.target.closest('[data-hint]')) { fbBox.innerHTML = feedbackHtml(null, `<p>💡 ${ex.hint}</p>`); }
      else if (e.target.closest('[data-ask]')) {
        const tmp = document.createElement('div'); tmp.innerHTML = ex.q;
        AP2.openTutor && AP2.openTutor(ex.topic, `Ich bearbeite diese Übungsaufgabe und brauche Hilfe, ohne dass du mir direkt die komplette Lösung verrätst:\n\n${tmp.textContent.trim()}`);
      }
    });
    el.addEventListener('ap2:reset', () => { fbBox.innerHTML = ''; });
    return { check, ex, get done() { return done; } };
  };
  AP2.resultFactor = FACTOR;
})();
