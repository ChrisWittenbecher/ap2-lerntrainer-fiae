/* App: Routing und Ansichten */
(function () {
  'use strict';
  const AP2 = window.AP2;
  const esc = AP2.esc;
  const app = document.getElementById('app');
  const chats = {}; // Tutor-Verläufe je Thema (nur für diese Sitzung)
  let cleanup = null;

  function setNav(key) {
    AP2.$$('.mainnav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === key));
  }
  function updateBadge() {
    const n = AP2.store.dueIds().length;
    const b = document.getElementById('due-badge');
    b.hidden = !n; b.textContent = n;
  }
  document.addEventListener('ap2:progress', updateBadge);

  function progressBar(pct) { return `<div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>`; }
  function areaProgress(areaId) {
    const ts = AP2.topics.filter((t) => t.area === areaId);
    let ok = 0, total = 0;
    ts.forEach((t) => { const p = AP2.store.topicProgress(t); ok += p.ok; total += p.total; });
    return { ok, total, pct: total ? Math.round((ok / total) * 100) : 0 };
  }

  // ---------------- Übersicht ----------------
  function viewHome() {
    setNav('home');
    const all = AP2.allExercises();
    const st = AP2.store.state;
    const solved = all.filter((e) => st.ex[e.id] && st.ex[e.id].last === 'ok').length;
    const tried = all.filter((e) => st.ex[e.id]).length;
    const due = AP2.store.dueIds().length;
    const lastTopicId = Object.keys(st.visited).sort((a, b) => st.visited[b] - st.visited[a])[0];
    const lastTopic = lastTopicId && AP2.topic(lastTopicId);
    const overall = all.length ? Math.round((solved / all.length) * 100) : 0;
    let html = `<section class="hero">
      <div class="card">
        <h1>Bereit für die AP2? 💪</h1>
        <p class="muted">Lerne jedes Prüfungsthema mit Erklärung, übe direkt mit interaktiven Aufgaben und simuliere die Prüfung unter Zeitdruck.</p>
        <div class="row" style="margin-top:12px">
          ${lastTopic ? `<a class="btn primary" href="#thema-${lastTopic.id}">▶ Weiter: ${esc(lastTopic.title)}</a>` : `<a class="btn primary" href="#thema-${AP2.topics[0].id}">▶ Mit dem ersten Thema starten</a>`}
          <a class="btn" href="#wiederholen">🔁 Wiederholen${due ? ` (${due})` : ''}</a>
          <a class="btn" href="#pruefung">⏱ Prüfung simulieren</a>
        </div>
      </div>
      <div class="card">
        <div class="row"><b>Gesamtfortschritt</b><span class="spacer"></span><b>${overall} %</b></div>
        <div style="margin:8px 0 14px">${progressBar(overall)}</div>
        <div class="stats">
          <div class="stat"><b>${solved}</b><span>gelöst</span></div>
          <div class="stat"><b>${tried}</b><span>bearbeitet</span></div>
          <div class="stat"><b>${all.length}</b><span>Aufgaben</span></div>
        </div>
      </div>
    </section>`;
    AP2.areas.forEach((a) => {
      const ap = areaProgress(a.id);
      html += `<section class="area ${a.cls}">
        <div class="area-head"><div class="area-num">${a.num}</div><div><h2>${esc(a.title)}</h2><span class="muted small">${a.minutes} Minuten · 100 Punkte · ${ap.ok}/${ap.total} Aufgaben gelöst</span></div>
        <span class="spacer"></span><a class="btn small" href="#pruefung-${a.id}">⏱ Simulation</a></div>
        <div class="topic-grid">`;
      AP2.topics.filter((t) => t.area === a.id && !t.original).forEach((t) => {
        const p = AP2.store.topicProgress(t);
        html += `<a class="card topic-card" href="#thema-${t.id}">
          <h3>${t.icon ? t.icon + ' ' : ''}${esc(t.title)}</h3><p>${esc(t.summary)}</p>
          ${progressBar(p.pct)}<div class="topic-meta"><span>${p.ok}/${p.total} gelöst</span><span>${t.exercises.length} Aufgaben</span></div></a>`;
      });
      html += '</div></section>';
    });
    const orig = AP2.topics.filter((t) => t.original);
    if (orig.length) {
      html += `<section class="area"><div class="area-head"><div class="area-num" style="background:var(--text);color:var(--bg)">📄</div><div><h2>Originalprüfungen</h2><span class="muted small">Echte AP2-Aufgaben mit eigenen Lösungsvorschlägen – einzeln üben oder komplett unter Zeitdruck schreiben</span></div></div>
        <div class="topic-grid">`;
      orig.forEach((t) => {
        const p = AP2.store.topicProgress(t), a = AP2.area(t.area);
        html += `<div class="card topic-card ${a.cls}" style="border-left-color:var(--${a.cls})">
          <span class="pill ${a.cls}" style="align-self:flex-start">${esc(t.term)} · ${esc(a.short)}</span>
          <h3>${esc(a.title)}</h3><p>${esc(t.summary)}</p>
          ${progressBar(p.pct)}<div class="topic-meta"><span>${p.ok}/${p.total} gelöst</span><span>${t.minutes} Min.</span></div>
          <div class="row"><a class="btn small" href="#thema-${t.id}--ueben">✏️ Üben</a><a class="btn small primary" href="#pruefung-${t.id}">⏱ Prüfung starten</a></div></div>`;
      });
      html += '</div></section>';
    }
    app.innerHTML = html;
  }

  // ---------------- Thema ----------------
  function viewTopic(id, tab) {
    const t = AP2.topic(id);
    if (!t) return viewNotFound();
    setNav('');
    AP2.store.visit(id);
    const a = AP2.area(t.area);
    tab = tab || 'erklaerung';
    const p = AP2.store.topicProgress(t);
    const siblings = AP2.topics.filter((x) => !!x.original === !!t.original);
    const idx = siblings.indexOf(t);
    const prev = siblings[idx - 1], next = siblings[idx + 1];
    app.innerHTML = `<div class="${a.cls}">
      <div class="crumbs"><a href="#start">Übersicht</a> › ${esc(a.short)}</div>
      <div class="topic-header"><div style="flex:1;min-width:240px"><h1>${t.icon ? t.icon + ' ' : ''}${esc(t.title)}</h1><p class="muted" style="margin:0">${esc(t.summary)}</p></div>
        <div style="min-width:180px"><div class="row small"><span class="pill ${a.cls}">${esc(t.original ? t.term + ' · ' + a.short : a.short)}</span><span class="spacer"></span>${p.ok}/${p.total}</div><div style="margin-top:6px">${progressBar(p.pct)}</div>
        ${t.original ? `<a class="btn small primary" style="margin-top:10px" href="#pruefung-${t.id}">⏱ Als Prüfung starten (${t.minutes} Min.)</a>` : ''}</div></div>
      <div class="tabs" role="tablist">
        <button role="tab" data-tab="erklaerung" class="${tab === 'erklaerung' ? 'active' : ''}">📖 Erklärung</button>
        <button role="tab" data-tab="ueben" class="${tab === 'ueben' ? 'active' : ''}">✏️ Üben (${t.exercises.length})</button>
        <button role="tab" data-tab="tutor" class="${tab === 'tutor' ? 'active' : ''}">🤖 Tutor fragen</button>
      </div>
      <div id="tab-body"></div>
      <hr><div class="row">${prev ? `<a class="btn ghost" href="#thema-${prev.id}">← ${esc(prev.title)}</a>` : ''}<span class="spacer"></span>${next ? `<a class="btn ghost" href="#thema-${next.id}">${esc(next.title)} →</a>` : ''}</div>
    </div>`;
    AP2.$('.tabs', app).addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      location.hash = b.dataset.tab === 'erklaerung' ? `#thema-${id}` : `#thema-${id}--${b.dataset.tab}`;
    });
    const body = AP2.$('#tab-body', app);
    if (tab === 'erklaerung') renderExplain(t, body);
    else if (tab === 'ueben') renderPractice(t, body);
    else renderTutor(t, body);
  }

  function renderExplain(t, body) {
    body.innerHTML = `<article class="explain">${t.explain}</article>
      <div class="row" style="margin-top:20px"><a class="btn primary" href="#thema-${t.id}--ueben">✏️ Jetzt üben</a><a class="btn" href="#thema-${t.id}--tutor">🤖 Noch Fragen? Tutor fragen</a></div>`;
    // eingebettete Diagramme
    AP2.$$('[data-activity]', body).forEach((el) => { el.innerHTML = AP2.diagram.activity(JSON.parse(el.dataset.activity)); });
    AP2.$$('[data-netzplan]', body).forEach((el) => { el.innerHTML = AP2.netzplan.svg(AP2.netzplan.compute(JSON.parse(el.dataset.netzplan))); });
  }

  function renderPractice(t, body) {
    body.innerHTML = `<div class="ex-toolbar">
        <label class="small">Anzeigen: <select id="ex-filter" style="width:auto"><option value="all">alle Aufgaben</option><option value="open">noch nicht gelöst</option><option value="bad">falsch / teilweise</option></select></label>
        <button class="btn small" id="ex-shuffle">🔀 Mischen</button>
        <span class="spacer"></span><span class="muted small">Fortschritt wird automatisch gespeichert.</span></div>
      <div id="ex-list"></div>`;
    let list = t.exercises.slice();
    function draw() {
      const f = AP2.$('#ex-filter', body).value;
      const st = AP2.store.state.ex;
      const shown = list.filter((e) => f === 'all' || (f === 'open' && (!st[e.id] || st[e.id].last !== 'ok')) || (f === 'bad' && st[e.id] && st[e.id].last !== 'ok'));
      const box = AP2.$('#ex-list', body);
      box.innerHTML = shown.length ? '' : '<div class="empty">🎉 Keine Aufgaben in dieser Auswahl.</div>';
      shown.forEach((ex) => { const el = document.createElement('div'); box.appendChild(el); AP2.mountExercise(ex, el, { num: t.exercises.indexOf(ex) + 1 }); });
    }
    AP2.$('#ex-filter', body).addEventListener('change', draw);
    AP2.$('#ex-shuffle', body).addEventListener('click', () => { list = AP2.shuffle(list); draw(); });
    draw();
  }

  function topicContext(t) {
    const d = document.createElement('div'); d.innerHTML = t.explain;
    return `Thema: ${t.title} (${AP2.area(t.area).title})\nKurzbeschreibung: ${t.summary}\nLernmaterial:\n${d.textContent.replace(/\s+\n/g, '\n').replace(/\n{3,}/g, '\n\n').slice(0, 7000)}`;
  }

  function renderTutor(t, body, prefill) {
    const hist = (chats[t.id] = chats[t.id] || []);
    const hasKey = AP2.tutor.hasKey();
    body.innerHTML = `<div class="card">
      ${hasKey ? '' : `<div class="box warn"><span class="box-title">KI-Tutor einrichten</span>Für den Tutor brauchst du einen eigenen API-Key der Claude API (console.anthropic.com). Trage ihn unter <a href="#einstellungen">⚙︎ Einstellungen</a> ein – er bleibt nur in deinem Browser gespeichert.</div>`}
      <div class="quick">
        ${['Erklär mir das Thema einfach – wie für Einsteiger.', 'Gib mir ein konkretes Beispiel aus einem Ausbildungsbetrieb.', 'Stell mir eine typische AP2-Prüfungsfrage dazu und bewerte danach meine Antwort.', 'Was sind die häufigsten Fehler in der Prüfung bei diesem Thema?', 'Fasse die wichtigsten Punkte als Spickzettel zusammen.']
          .map((q) => `<button class="btn small" data-q="${esc(q)}" ${hasKey ? '' : 'disabled'}>${esc(q.split(' – ')[0].replace(/\.$/, ''))}</button>`).join('')}
      </div>
      <div class="chat" id="chat" aria-live="polite">${hist.length ? '' : `<p class="muted small">Stell eine Frage zu „${esc(t.title)}“. Der Tutor kennt das Lernmaterial dieser Seite.</p>`}</div>
      <form class="chat-input" id="chat-form"><textarea id="chat-in" placeholder="Deine Frage …" ${hasKey ? '' : 'disabled'}></textarea><button class="btn primary" ${hasKey ? '' : 'disabled'}>Senden</button></form>
      <div class="row small muted" style="margin-top:6px"><span>Enter = senden, Shift+Enter = neue Zeile</span><span class="spacer"></span><button class="btn small ghost" id="chat-clear">Verlauf leeren</button></div>
    </div>`;
    const chat = AP2.$('#chat', body), input = AP2.$('#chat-in', body), form = AP2.$('#chat-form', body);
    function drawMsg(m) {
      const el = AP2.h(`<div class="msg ${m.role}"></div>`);
      el.innerHTML = m.role === 'user' ? `<p>${esc(m.content).replace(/\n/g, '<br>')}</p>` : AP2.md(m.content);
      chat.appendChild(el); chat.scrollTop = chat.scrollHeight;
      return el;
    }
    hist.forEach(drawMsg);
    let busy = false;
    async function send(text) {
      if (busy || !text.trim()) return;
      busy = true;
      const userMsg = { role: 'user', content: text.trim() };
      hist.push(userMsg); drawMsg(userMsg);
      input.value = '';
      const el = drawMsg({ role: 'assistant', content: '' });
      el.classList.add('typing');
      let acc = '';
      try {
        await AP2.tutor.chat({
          context: topicContext(t),
          messages: hist.map((m) => ({ role: m.role, content: m.content })),
          onText: (d) => { acc += d; el.innerHTML = AP2.md(acc); chat.scrollTop = chat.scrollHeight; },
        });
        hist.push({ role: 'assistant', content: acc });
      } catch (e) {
        hist.pop();
        el.innerHTML = `<p class="err">${esc(AP2.tutor.friendlyError(e))}</p>`;
      } finally { el.classList.remove('typing'); busy = false; }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); } });
    AP2.$('.quick', body).addEventListener('click', (e) => { const b = e.target.closest('[data-q]'); if (b) send(b.dataset.q); });
    AP2.$('#chat-clear', body).addEventListener('click', () => { chats[t.id] = []; renderTutor(t, body); });
    if (prefill) { input.value = prefill; input.focus(); }
  }
  AP2.openTutor = function (topicId, text) {
    location.hash = `#thema-${topicId}--tutor`;
    setTimeout(() => { const i = document.getElementById('chat-in'); if (i && text) { i.value = text; i.focus(); } }, 50);
  };

  // ---------------- Wiederholen ----------------
  function viewReview() {
    setNav('review');
    const ids = AP2.store.dueIds();
    app.innerHTML = `<h1>🔁 Wiederholen</h1>
      <p class="muted">Hier landen Aufgaben, die du falsch hattest oder die nach dem Karteikasten-Prinzip wieder dran sind (1 → 3 → 7 → 14 → 30 Tage).</p>
      <div class="row" style="margin:10px 0 18px"><button class="btn" id="mix">🎲 10 zufällige Aufgaben aus allen Themen</button>
      <button class="btn" id="mix-open">🎯 10 noch nicht gelöste Aufgaben</button></div>
      <div id="rev-list"></div>`;
    const box = AP2.$('#rev-list', app);
    function show(list, title) {
      box.innerHTML = title ? `<h2>${title}</h2>` : '';
      if (!list.length) { box.innerHTML += '<div class="empty card">✨ Gerade ist nichts zur Wiederholung fällig. Übe neue Themen oder starte eine zufällige Runde.</div>'; return; }
      list.forEach((ex, i) => { const el = document.createElement('div'); box.appendChild(el); AP2.mountExercise(ex, el, { num: i + 1, showTopic: true }); });
    }
    show(ids.map(AP2.exercise), ids.length ? `Fällig (${ids.length})` : '');
    AP2.$('#mix', app).addEventListener('click', () => show(AP2.shuffle(AP2.allExercises()).slice(0, 10), 'Zufällige Runde'));
    AP2.$('#mix-open', app).addEventListener('click', () => {
      const st = AP2.store.state.ex;
      show(AP2.shuffle(AP2.allExercises().filter((e) => !st[e.id] || st[e.id].last !== 'ok')).slice(0, 10), 'Noch nicht gelöst');
    });
  }

  // ---------------- Prüfungssimulation ----------------
  function ihkNote(pct) {
    if (pct >= 92) return '1 (sehr gut)';
    if (pct >= 81) return '2 (gut)';
    if (pct >= 67) return '3 (befriedigend)';
    if (pct >= 50) return '4 (ausreichend)';
    if (pct >= 30) return '5 (mangelhaft)';
    return '6 (ungenügend)';
  }
  function buildExam(areaId) {
    const pool = AP2.topics.filter((t) => t.area === areaId && !t.original).flatMap((t) => t.exercises);
    if (areaId === 'wiso') {
      const auto = pool.filter((e) => ['mc', 'number', 'exact', 'order', 'match'].includes(e.type));
      return AP2.shuffle(auto).slice(0, 30).map((e) => Object.assign({}, e, { pts: 100 / 30 }));
    }
    // Teil 1/2: gemischte Aufgaben bis ca. 100 Punkte, max. 2 pro Thema
    const out = []; let pts = 0; const perTopic = {};
    for (const e of AP2.shuffle(pool)) {
      if (pts >= 100) break;
      if ((perTopic[e.topic] || 0) >= 2) continue;
      if (e.type === 'netzplan' && out.some((x) => x.type === 'netzplan')) continue;
      out.push(e); pts += AP2.exPoints(e); perTopic[e.topic] = (perTopic[e.topic] || 0) + 1;
    }
    return out;
  }
  function viewExamStart() {
    setNav('exam');
    const hist = AP2.store.state.exams;
    app.innerHTML = `<h1>⏱ Prüfung simulieren</h1>
      <p class="muted">Zufällig zusammengestellte Aufgaben unter Zeitdruck – wie in der echten AP2. Auswertung erst nach dem Abgeben. Freitext- und Diagrammaufgaben bewertest du danach selbst anhand der Musterlösung.</p>
      <div class="exam-choice">${AP2.areas.map((a) => `<div class="card ${a.cls}"><div class="area-head"><div class="area-num">${a.num}</div><h3 style="margin:0">${esc(a.title)}</h3></div>
        <p class="muted small">${a.id === 'wiso' ? '30 Aufgaben (Auswahl, Rechnen, Zuordnen)' : 'ca. 100 Punkte, gemischte Aufgabentypen'} · ${a.minutes} Minuten</p>
        <a class="btn primary" href="#pruefung-${a.id}">Starten</a></div>`).join('')}</div>
      <h2>Originalprüfungen komplett schreiben</h2>
      <div class="exam-choice">${AP2.topics.filter((t) => t.original).map((t) => { const a = AP2.area(t.area); return `<div class="card ${a.cls}"><span class="pill ${a.cls}">${esc(t.term)}</span><h3 style="margin:8px 0 4px">${esc(a.title)}</h3>
        <p class="muted small">${t.exercises.length} Aufgaben · ${t.minutes} Minuten</p><a class="btn primary" href="#pruefung-${t.id}">Starten</a></div>`; }).join('')}</div>
      ${hist.length ? `<h2>Bisherige Simulationen</h2><div class="table-wrap"><table><thead><tr><th>Datum</th><th>Bereich</th><th>Ergebnis</th><th>Note (IHK-Schlüssel)</th></tr></thead><tbody>
        ${hist.map((h) => `<tr><td>${new Date(h.at).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${esc(h.title || AP2.area(h.area).short)}</td><td>${h.pct} %${h.pending ? ` <span class="muted small">(${h.pending} unbewertet)</span>` : ''}</td><td>${ihkNote(h.pct)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  }
  function viewExam(param) {
    const orig = AP2.topic(param);
    const areaId = orig && orig.original ? orig.area : param;
    const a = AP2.area(areaId);
    if (!a) return viewNotFound();
    setNav('exam');
    const set = orig && orig.original ? orig.exercises : buildExam(areaId);
    const examTitle = orig && orig.original ? orig.title : a.title;
    const minutes = orig && orig.original ? orig.minutes : a.minutes;
    const totalPts = set.reduce((s, e) => s + AP2.exPoints(e), 0);
    const results = {};
    let submitted = false, entry = null;
    let remaining = minutes * 60;
    app.innerHTML = `<div class="${a.cls}"><div class="card exam-bar"><b>${esc(examTitle)}</b><span class="spacer"></span><span class="timer" id="timer"></span>
      <button class="btn primary" id="submit">Abgeben</button></div>
      <div id="exam-result"></div>${orig && orig.original ? `<details class="card" open style="margin-bottom:14px"><summary><b>Ausgangssituation</b></summary>${(window.AP2_EXAMS.find((e) => 'pr-' + e.id === orig.id) || {}).situation || ''}</details>` : ''}<div id="exam-list"></div></div>`;
    const list = AP2.$('#exam-list', app);
    const ctrls = set.map((ex, i) => {
      const el = document.createElement('div'); list.appendChild(el);
      return AP2.mountExercise(ex, el, { num: i + 1, exam: true, onResult: (e, r) => { results[e.id] = r; if (submitted) summarize(); } });
    });
    const timerEl = AP2.$('#timer', app);
    function tick() {
      const m = Math.floor(remaining / 60), s = remaining % 60;
      timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      timerEl.classList.toggle('low', remaining < 300);
      if (remaining <= 0) { submit(); return; }
      remaining--;
    }
    tick();
    const iv = setInterval(() => { if (!submitted) tick(); }, 1000);
    cleanup = () => clearInterval(iv);
    function summarize() {
      let got = 0, pending = 0;
      set.forEach((e) => { const r = results[e.id]; if (r) got += AP2.resultFactor[r] * AP2.exPoints(e); else pending++; });
      const pct = Math.round((got / totalPts) * 100);
      AP2.$('#exam-result', app).innerHTML = `<div class="card" style="margin-bottom:16px"><div class="row"><div><div class="muted small">Ergebnis${pending ? ' (vorläufig)' : ''}</div><div class="score-big">${pct} %</div></div>
        <div><div class="muted small">Note nach IHK-Schlüssel</div><b style="font-size:1.3rem">${ihkNote(pct)}</b></div><span class="spacer"></span>
        <a class="btn" href="#pruefung">Zur Übersicht</a><a class="btn primary" href="#pruefung-${param}" id="again">${orig && orig.original ? 'Nochmal schreiben' : 'Neue Simulation'}</a></div>
        ${pending ? `<p class="small muted">Noch <b>${pending}</b> Aufgabe(n) selbst bewerten (Freitext/Diagramm) – die Note aktualisiert sich automatisch.</p>` : ''}</div>`;
      entry = Object.assign(entry || { id: Date.now(), at: Date.now(), area: areaId, title: orig && orig.original ? orig.title : '' }, { pct, pending });
      AP2.store.saveExam(entry);
    }
    async function submit() {
      if (submitted) return;
      submitted = true;
      clearInterval(iv);
      AP2.$('#submit', app).disabled = true;
      timerEl.textContent = 'abgegeben';
      for (const c of ctrls) { try { await c.check(); } catch (e) { /* weiter */ } }
      summarize();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    AP2.$('#submit', app).addEventListener('click', (e) => AP2.confirmInline(e.currentTarget, 'Jetzt abgeben?', submit));
    AP2.$('#exam-result', app).addEventListener('click', (e) => { if (e.target.id === 'again') { e.preventDefault(); route(true); } });
  }

  // ---------------- Belegsatz ----------------
  function viewRef() {
    setNav('ref');
    app.innerHTML = `<article class="explain">${window.AP2_BELEGSATZ || ''}</article>`;
    AP2.$$('[data-activity]', app).forEach((el) => { el.innerHTML = AP2.diagram.activity(JSON.parse(el.dataset.activity)); });
  }

  // ---------------- Einstellungen ----------------
  function viewSettings() {
    setNav('settings');
    const s = AP2.store.settings();
    const models = [['claude-opus-5-5', 'Claude Opus 5.5 (empfohlen)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 (schneller, günstiger)'], ['claude-haiku-5-5', 'Claude Haiku 5.5 (am günstigsten)']];
    const cur = s.model || AP2.tutor.DEFAULT_MODEL;
    app.innerHTML = `<h1>⚙︎ Einstellungen</h1>
      <div class="grid" style="max-width:720px">
      <section class="card"><h2 style="margin-top:0">🤖 KI-Tutor (optional)</h2>
        <p class="muted small">Der Tutor erklärt Themen, beantwortet Rückfragen und bewertet Freitext-Antworten. Dafür brauchst du einen API-Key von <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a> (kostenpflichtig nach Verbrauch). Der Key wird <b>nur lokal in diesem Browser</b> gespeichert und direkt an die Claude API gesendet.</p>
        <label class="block" for="key">API-Key</label>
        <div class="row"><input id="key" type="password" autocomplete="off" placeholder="sk-ant-…" value="${esc(s.apiKey || '')}" style="flex:1;min-width:220px"><button class="btn" id="key-show" type="button">👁</button></div>
        <label class="block" for="model">Modell</label>
        <select id="model">${models.map(([v, l]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${l}</option>`).join('')}${models.some(([v]) => v === cur) ? '' : `<option value="${esc(cur)}" selected>${esc(cur)}</option>`}</select>
        <div class="row" style="margin-top:12px"><button class="btn primary" id="key-save">Speichern</button><button class="btn" id="key-test">Verbindung testen</button><button class="btn ghost" id="key-del">Key löschen</button><span id="key-msg" class="small"></span></div>
      </section>
      <section class="card"><h2 style="margin-top:0">🎨 Darstellung</h2>
        <select id="theme" style="max-width:260px"><option value="">wie System</option><option value="light" ${s.theme === 'light' ? 'selected' : ''}>hell</option><option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>dunkel</option></select>
      </section>
      <section class="card"><h2 style="margin-top:0">💾 Fortschritt</h2>
        <p class="muted small">Dein Lernstand liegt im Browser (localStorage). Exportiere ihn als Datei, um ihn auf ein anderes Gerät zu übertragen.</p>
        <div class="row"><button class="btn" id="exp">Exportieren</button><label class="btn">Importieren<input type="file" id="imp" accept="application/json" hidden></label><button class="btn bad" id="reset">Fortschritt zurücksetzen</button></div>
      </section></div>`;
    const msg = AP2.$('#key-msg', app);
    AP2.$('#key-show', app).addEventListener('click', () => { const k = AP2.$('#key', app); k.type = k.type === 'password' ? 'text' : 'password'; });
    AP2.$('#key-save', app).addEventListener('click', () => {
      AP2.store.setSetting('apiKey', AP2.$('#key', app).value.trim());
      AP2.store.setSetting('model', AP2.$('#model', app).value);
      msg.textContent = '✔ gespeichert';
    });
    AP2.$('#key-del', app).addEventListener('click', () => { AP2.store.setSetting('apiKey', ''); AP2.$('#key', app).value = ''; msg.textContent = 'Key gelöscht'; });
    AP2.$('#key-test', app).addEventListener('click', async () => {
      AP2.store.setSetting('apiKey', AP2.$('#key', app).value.trim());
      AP2.store.setSetting('model', AP2.$('#model', app).value);
      msg.textContent = 'teste …';
      try {
        let out = '';
        await AP2.tutor.chat({ messages: [{ role: 'user', content: 'Antworte nur mit: Verbindung steht ✅' }], onText: (d) => { out += d; } });
        msg.textContent = out.trim().slice(0, 60) || '✔ ok';
      } catch (e) { msg.innerHTML = `<span class="err">${esc(AP2.tutor.friendlyError(e))}</span>`; }
    });
    AP2.$('#theme', app).addEventListener('change', (e) => { AP2.store.setSetting('theme', e.target.value); AP2.applyTheme(); });
    AP2.$('#exp', app).addEventListener('click', (e) => {
      const json = AP2.store.exportJSON();
      // Zusätzlich als Text anzeigen, falls Downloads blockiert sind (z. B. in eingebetteten Ansichten)
      const sec = e.currentTarget.closest('section');
      let ta = AP2.$('#exp-text', sec);
      if (!ta) { ta = AP2.h('<textarea id="exp-text" class="code" readonly aria-label="Lernstand als JSON" style="margin-top:10px;min-height:120px"></textarea>'); sec.appendChild(ta); }
      ta.value = json; ta.select();
      try { navigator.clipboard.writeText(json).then(() => AP2.toast('Lernstand in die Zwischenablage kopiert'), () => {}); } catch (err) { /* ignorieren */ }
      const blob = new Blob([json], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ap2-lernstand.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    AP2.$('#imp', app).addEventListener('change', async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { AP2.store.importJSON(await f.text()); AP2.toast('Lernstand importiert'); updateBadge(); } catch (err) { AP2.toast('Import fehlgeschlagen: ' + err.message); }
    });
    AP2.$('#reset', app).addEventListener('click', (e) => AP2.confirmInline(e.currentTarget, 'Wirklich alles löschen?', () => { AP2.store.reset(); updateBadge(); AP2.toast('Fortschritt zurückgesetzt'); }));
  }

  function viewNotFound() { app.innerHTML = '<div class="empty"><h1>Seite nicht gefunden</h1><a class="btn" href="#start">Zur Übersicht</a></div>'; }

  // ---------------- Router ----------------
  function route(force) {
    if (cleanup) { cleanup(); cleanup = null; }
    // Routen: #start, #wiederholen, #pruefung, #pruefung-<bereich>, #belegsatz, #einstellungen,
    //         #thema-<id> und #thema-<id>--ueben / --tutor   (nur Buchstaben, Ziffern, Bindestriche)
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    let m;
    if (!h || h === 'start') viewHome();
    else if ((m = h.match(/^thema-(.+?)(?:--(erklaerung|ueben|tutor))?$/))) viewTopic(m[1], m[2]);
    else if (h === 'wiederholen') viewReview();
    else if (h === 'pruefung') viewExamStart();
    else if ((m = h.match(/^pruefung-(.+)$/))) viewExam(m[1]);
    else if (h === 'belegsatz') viewRef();
    else if (h === 'einstellungen') viewSettings();
    else viewNotFound();
    if (!force || force === true) window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', () => route());
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    AP2.store.setSetting('theme', dark ? 'light' : 'dark'); AP2.applyTheme();
  });
  updateBadge();
  route();
})();
