/* Kernfunktionen: Hilfen, Speicher (localStorage), Markdown-Renderer */
(function () {
  'use strict';
  const AP2 = (window.AP2 = window.AP2 || {});

  // ---------- Hilfen ----------
  AP2.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  AP2.$ = (sel, root) => (root || document).querySelector(sel);
  AP2.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  AP2.h = function (html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  AP2.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  AP2.parseNum = function (s) {
    if (s == null) return NaN;
    let t = String(s).trim().replace(/\s|€|%|EUR/gi, '');
    // deutsches Format: 1.234,56 -> 1234.56
    if (t.includes(',') && t.includes('.')) t = t.replace(/\./g, '').replace(',', '.');
    else if (t.includes(',')) t = t.replace(',', '.');
    return t === '' ? NaN : Number(t);
  };
  AP2.fmtNum = function (n, digits) {
    if (typeof n !== 'number' || !isFinite(n)) return String(n);
    return n.toLocaleString('de-DE', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits == null ? 4 : digits });
  };
  AP2.toast = function (msg) {
    const el = AP2.h(`<div class="toast" role="status">${AP2.esc(msg)}</div>`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  };
  AP2.norm = function (s) {
    return String(s || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9%]+/g, ' ').trim();
  };

  // ---------- Themen-Register ----------
  AP2.areas = [
    { id: 'planung', num: 1, cls: 't1', title: 'Planen eines Softwareproduktes', short: 'Teil 1 · Planen', minutes: 90 },
    { id: 'algorithmen', num: 2, cls: 't2', title: 'Entwicklung und Umsetzung von Algorithmen', short: 'Teil 2 · Algorithmen', minutes: 90 },
    { id: 'wiso', num: 3, cls: 't3', title: 'Wirtschafts- und Sozialkunde', short: 'WiSo', minutes: 60 },
  ];
  AP2.topics = [];
  AP2.datasets = window.AP2_DATASETS || {};
  (window.AP2_TOPICS || []).forEach((t) => {
    t.exercises = (t.exercises || []).map((ex, i) => Object.assign({ id: ex.id || `${t.id}-${i + 1}` }, ex, { topic: t.id }));
    AP2.topics.push(t);
  });
  // Originalprüfungen als eigene "Themen" registrieren (Übung, Fortschritt, Wiederholung, Simulation)
  const examKey = (e) => parseInt(e.id.slice(1, 3), 10) * 2 + (e.id[0] === 'w' ? 1 : 0); // s24 < s25 < s26 < w26
  (window.AP2_EXAMS || []).slice().sort((a, b) => examKey(a) - examKey(b) || a.id.localeCompare(b.id)).forEach((e) => {
    const id = 'pr-' + e.id;
    const total = e.exercises.reduce((s, x) => s + (x.pts || 0), 0);
    const overview = '<h2>Aufgabenübersicht</h2><div class="table-wrap"><table><tr><th>Aufgabe</th><th>Art</th><th>Punkte</th></tr>' +
      e.exercises.map((x) => `<tr><td>${x.label || ''}</td><td>${{ mc: 'Auswahl', number: 'Rechnen', exact: 'Eingabe', order: 'Reihenfolge', match: 'Zuordnen', text: 'Freitext', netzplan: 'Netzplan', sql: 'SQL', code: 'Pseudocode/Code', diagram: 'Diagramm/Entwurf' }[x.type] || x.type}</td><td>${Math.round((x.pts || 0) * 10) / 10}</td></tr>`).join('') +
      `<tr><th>Summe</th><th></th><th>${Math.round(total)}</th></tr></table></div>`;
    AP2.topics.push({
      id, area: e.area, original: true, term: e.term, minutes: e.minutes, icon: '📄',
      title: e.title, summary: e.summary,
      explain: (window.AP2_ORIG_NOTE || '') + '<h2>Ausgangssituation</h2>' + e.situation + overview +
        `<div class="box tip"><span class="box-title">So nutzt du diese Prüfung</span>Unter <b>Üben</b> bearbeitest du jede Aufgabe einzeln mit sofortiger Lösung. Mit <b>Als Prüfung starten</b> läuft die komplette Prüfung unter Zeitdruck (${e.minutes} Minuten) und wird erst am Ende ausgewertet.</div>`,
      exercises: e.exercises.map((ex, i) => Object.assign({ id: `${id}-${i + 1}` }, ex, { topic: id })),
    });
  });
  AP2.topic = (id) => AP2.topics.find((t) => t.id === id);
  AP2.area = (id) => AP2.areas.find((a) => a.id === id);
  AP2.allExercises = () => AP2.topics.flatMap((t) => t.exercises);
  AP2.exercise = (id) => AP2.allExercises().find((e) => e.id === id);

  // ---------- Speicher ----------
  const KEY = 'ap2-lerntrainer.v1';
  const DAY = 86400000;
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign({ ex: {}, settings: {}, exams: [], visited: {} }, JSON.parse(raw));
    } catch (e) { /* privates Fenster o. ä. */ }
    return { ex: {}, settings: {}, exams: [], visited: {} };
  }
  let state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignorieren */ }
  }
  AP2.store = {
    get state() { return state; },
    settings() { return state.settings; },
    setSetting(k, v) { state.settings[k] = v; save(); },
    exState(id) { return state.ex[id]; },
    /** result: 'ok' | 'part' | 'bad' */
    record(id, result) {
      const s = state.ex[id] || { attempts: 0, box: 0 };
      s.attempts++;
      s.last = result;
      s.at = Date.now();
      if (result === 'ok') s.box = Math.min((s.box || 0) + 1, 5);
      else if (result === 'bad') s.box = 1;
      else s.box = Math.max(s.box || 1, 1);
      s.due = Date.now() + (result === 'bad' ? 0 : BOX_DAYS[s.box] * DAY);
      state.ex[id] = s;
      save();
      document.dispatchEvent(new CustomEvent('ap2:progress'));
    },
    visit(topicId) { state.visited[topicId] = Date.now(); save(); },
    saveExam(entry) {
      const i = state.exams.findIndex((e) => e.id === entry.id);
      if (i >= 0) state.exams[i] = Object.assign({}, entry); else state.exams.unshift(Object.assign({}, entry));
      state.exams = state.exams.slice(0, 30); save();
    },
    dueIds() {
      const now = Date.now();
      return Object.keys(state.ex).filter((id) => AP2.exercise(id) && state.ex[id].due <= now);
    },
    topicProgress(topic) {
      const total = topic.exercises.length;
      let ok = 0, tried = 0;
      topic.exercises.forEach((e) => {
        const s = state.ex[e.id];
        if (s) { tried++; if (s.last === 'ok') ok++; }
      });
      return { total, ok, tried, pct: total ? Math.round((ok / total) * 100) : 0 };
    },
    reset() { state = { ex: {}, settings: state.settings, exams: [], visited: {} }; save(); },
    exportJSON() { return JSON.stringify(Object.assign({}, state, { settings: Object.assign({}, state.settings, { apiKey: undefined }) }), null, 2); },
    importJSON(txt) {
      const data = JSON.parse(txt);
      if (!data || typeof data.ex !== 'object') throw new Error('Ungültige Datei');
      state = Object.assign({ ex: {}, settings: {}, exams: [], visited: {} }, data, { settings: Object.assign({}, data.settings, { apiKey: state.settings.apiKey }) });
      save();
    },
  };

  // ---------- Minimaler Markdown-Renderer (für Tutor-Antworten) ----------
  AP2.md = function (src) {
    const esc = AP2.esc;
    const blocks = [];
    let text = String(src || '').replace(/\r\n/g, '\n');
    text = text.replace(/```(\w*)\n?([\s\S]*?)(```|$)/g, (_, lang, code) => {
      blocks.push(`<pre><code>${esc(code.replace(/\n$/, ''))}</code></pre>`);
      return `\u0000${blocks.length - 1}\u0000`;
    });
    const inline = (s) => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    const lines = text.split('\n');
    let html = '', i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const ph = line.match(/^\u0000(\d+)\u0000$/);
      if (ph) { html += blocks[+ph[1]]; i++; continue; }
      if (/^\s*$/.test(line)) { i++; continue; }
      const hm = line.match(/^(#{1,4})\s+(.*)$/);
      if (hm) { const lv = Math.min(hm[1].length + 1, 4); html += `<h${lv}>${inline(hm[2])}</h${lv}>`; i++; continue; }
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
        let t = '<div class="table-wrap"><table><thead><tr>' + cells(line).map((c) => `<th>${c}</th>`).join('') + '</tr></thead><tbody>';
        i += 2;
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { t += '<tr>' + cells(lines[i]).map((c) => `<td>${c}</td>`).join('') + '</tr>'; i++; }
        html += t + '</tbody></table></div>';
        continue;
      }
      if (/^\s*([-*•]|\d+[.)])\s+/.test(line)) {
        const ordered = /^\s*\d+[.)]/.test(line);
        let items = '';
        while (i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) {
          items += `<li>${inline(lines[i].replace(/^\s*([-*•]|\d+[.)])\s+/, ''))}</li>`; i++;
        }
        html += ordered ? `<ol>${items}</ol>` : `<ul>${items}</ul>`;
        continue;
      }
      let para = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4})\s/.test(lines[i]) && !/^\u0000\d+\u0000$/.test(lines[i]) && !/^\s*([-*•]|\d+[.)])\s+/.test(lines[i])) {
        para.push(inline(lines[i])); i++;
      }
      html += `<p>${para.join('<br>')}</p>`;
    }
    return html;
  };

  /** Bestätigung direkt im Seitenfluss statt confirm() (funktioniert auch in eingebetteten Ansichten) */
  AP2.confirmInline = function (btn, question, onYes) {
    if (btn.nextElementSibling && btn.nextElementSibling.classList.contains('confirm-inline')) return;
    const box = AP2.h(`<span class="confirm-inline row" role="group" aria-label="${AP2.esc(question)}"><b>${AP2.esc(question)}</b>
      <button type="button" class="btn small primary" data-yes>Ja</button><button type="button" class="btn small" data-no>Abbrechen</button></span>`);
    btn.hidden = true;
    btn.after(box);
    AP2.$('[data-yes]', box).focus();
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-yes]')) { box.remove(); btn.hidden = false; onYes(); }
      else if (e.target.closest('[data-no]')) { box.remove(); btn.hidden = false; btn.focus(); }
    });
  };

  // Theme
  AP2.applyTheme = function () {
    const t = state.settings.theme;
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  };
  AP2.applyTheme();

  // Skript nachladen (funktioniert auch über file://)
  const loaded = {};
  AP2.loadScript = function (src) {
    if (!loaded[src]) {
      loaded[src] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src; s.onload = resolve; s.onerror = () => { delete loaded[src]; reject(new Error('Konnte ' + src + ' nicht laden')); };
        document.head.appendChild(s);
      });
    }
    return loaded[src];
  };
})();
