/* Netzplan: Berechnung (Vorwärts-/Rückwärtsrechnung), Zufallsgenerator, SVG-Darstellung */
(function (root) {
  'use strict';

  /**
   * @param {Array<{id:string,name?:string,dur:number,pred:string[]}>} acts
   * @returns {{nodes:Object, order:string[], end:number, critical:string[][]}}
   */
  function compute(acts) {
    const byId = {};
    acts.forEach((a) => { byId[a.id] = Object.assign({}, a, { pred: a.pred || [], succ: [] }); });
    acts.forEach((a) => (a.pred || []).forEach((p) => {
      if (!byId[p]) throw new Error('Unbekannter Vorgänger ' + p + ' bei ' + a.id);
      byId[p].succ.push(a.id);
    }));
    // Topologische Sortierung (Kahn)
    const indeg = {}; Object.keys(byId).forEach((id) => { indeg[id] = byId[id].pred.length; });
    const queue = acts.map((a) => a.id).filter((id) => indeg[id] === 0);
    const order = [];
    while (queue.length) {
      const id = queue.shift(); order.push(id);
      byId[id].succ.forEach((s) => { if (--indeg[s] === 0) queue.push(s); });
    }
    if (order.length !== acts.length) throw new Error('Netzplan enthält einen Zyklus');
    // Vorwärtsrechnung
    order.forEach((id) => {
      const n = byId[id];
      n.faz = n.pred.length ? Math.max.apply(null, n.pred.map((p) => byId[p].fez)) : 0;
      n.fez = n.faz + n.dur;
    });
    const end = Math.max.apply(null, order.map((id) => byId[id].fez));
    // Rückwärtsrechnung
    order.slice().reverse().forEach((id) => {
      const n = byId[id];
      n.sez = n.succ.length ? Math.min.apply(null, n.succ.map((s) => byId[s].saz)) : end;
      n.saz = n.sez - n.dur;
    });
    // Puffer
    order.forEach((id) => {
      const n = byId[id];
      n.gp = n.saz - n.faz;
      n.fp = (n.succ.length ? Math.min.apply(null, n.succ.map((s) => byId[s].faz)) : end) - n.fez;
    });
    // Kritische Pfade (alle)
    const critical = [];
    function walk(id, path) {
      const n = byId[id];
      const next = n.succ.filter((s) => byId[s].gp === 0 && byId[s].faz === n.fez);
      if (!next.length) { if (n.fez === end) critical.push(path); return; }
      next.forEach((s) => walk(s, path.concat(s)));
    }
    order.filter((id) => byId[id].pred.length === 0 && byId[id].gp === 0).forEach((id) => walk(id, [id]));
    return { nodes: byId, order, end, critical };
  }

  /** Zufälliger, prüfungsnaher Netzplan mit 7–9 Vorgängen */
  function generate(seedNames) {
    const names = seedNames || [
      'Anforderungsanalyse', 'Pflichtenheft', 'Datenbankentwurf', 'Backend entwickeln', 'Frontend entwickeln',
      'Schnittstelle (API)', 'Hardware beschaffen', 'Testkonzept', 'Integrationstest', 'Schulung', 'Abnahme',
      'Dokumentation', 'Deployment', 'Datenmigration', 'Lizenzen beschaffen', 'Angebotsvergleich',
    ];
    const pick = AP2_shuffle(names);
    const n = 7 + Math.floor(Math.random() * 3);
    const acts = [];
    for (let i = 0; i < n; i++) {
      const id = String.fromCharCode(65 + i);
      let pred = [];
      if (i === 0) pred = [];
      else if (i === n - 1) {
        // Letzter Vorgang: alle bisher "offenen" Enden zusammenführen
        const used = new Set(acts.flatMap((a) => a.pred));
        pred = acts.map((a) => a.id).filter((x) => !used.has(x));
      } else {
        const maxBack = Math.min(i, 3);
        const k = Math.random() < 0.3 && i > 1 ? 2 : 1;
        const candidates = acts.slice(Math.max(0, i - maxBack)).map((a) => a.id);
        pred = AP2_shuffle(candidates).slice(0, k).sort();
      }
      acts.push({ id, name: pick[i % pick.length], dur: 2 + Math.floor(Math.random() * 14), pred });
    }
    // Sicherstellen, dass jeder Vorgang (außer dem letzten) einen Nachfolger hat
    const last = acts[acts.length - 1];
    const used = new Set(acts.flatMap((a) => a.pred));
    acts.slice(0, -1).forEach((a) => { if (!used.has(a.id) && !last.pred.includes(a.id)) last.pred.push(a.id); });
    last.pred.sort();
    return acts;
  }
  function AP2_shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }

  /** SVG im Prüfungslayout: FAZ/FEZ oben, Kasten (Vorgang|Bezeichnung / Dauer|GP|FP), SAZ/SEZ unten */
  function svg(result, opts) {
    opts = opts || {};
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const { nodes, order } = result;
    const level = {};
    order.forEach((id) => { const n = nodes[id]; level[id] = n.pred.length ? Math.max.apply(null, n.pred.map((p) => level[p])) + 1 : 0; });
    const cols = {};
    order.forEach((id) => { (cols[level[id]] = cols[level[id]] || []).push(id); });
    const W = 190, H = 54, GX = 46, GY = 46, PAD = 18, TOP = 16;
    const maxRows = Math.max.apply(null, Object.values(cols).map((c) => c.length));
    const pos = {};
    Object.keys(cols).forEach((lv) => {
      const c = cols[lv];
      const offset = ((maxRows - c.length) * (H + GY)) / 2;
      c.forEach((id, r) => { pos[id] = { x: PAD + lv * (W + GX), y: TOP + PAD + offset + r * (H + GY) }; });
    });
    const width = PAD * 2 + Object.keys(cols).length * (W + GX) - GX;
    const height = TOP + PAD * 2 + maxRows * (H + GY) - GY + 16;
    const crit = new Set([].concat.apply([], result.critical));
    let s = `<svg class="np-svg" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Netzplan" style="max-width:${width}px;font-family:system-ui,Arial,sans-serif">`;
    s += '<defs><marker id="np-arr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="currentColor"/></marker></defs>';
    // Pfeile
    order.forEach((id) => {
      nodes[id].succ.forEach((sid) => {
        const a = pos[id], b = pos[sid];
        const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2;
        const isCrit = crit.has(id) && crit.has(sid) && nodes[id].fez === nodes[sid].faz && nodes[id].gp === 0 && nodes[sid].gp === 0;
        const mx = (x1 + x2) / 2;
        s += `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 2},${y2}" fill="none" stroke="currentColor" stroke-width="${isCrit ? 2.6 : 1.3}" opacity="${isCrit ? 1 : .55}" marker-end="url(#np-arr)" style="color:${isCrit ? 'var(--bad)' : 'var(--text)'}"/>`;
      });
    });
    order.forEach((id) => {
      const n = nodes[id], p = pos[id];
      const c = n.gp === 0 ? 'var(--bad)' : 'var(--text)';
      const hide = opts.blank;
      const v = (x) => (hide ? '' : x);
      s += `<g style="color:var(--text)">`;
      s += `<text x="${p.x}" y="${p.y - 5}" font-size="12" fill="currentColor">${v(n.faz)}</text>`;
      s += `<text x="${p.x + W}" y="${p.y - 5}" font-size="12" text-anchor="end" fill="currentColor">${v(n.fez)}</text>`;
      s += `<rect x="${p.x}" y="${p.y}" width="${W}" height="${H}" fill="var(--surface)" stroke="${c}" stroke-width="${n.gp === 0 && !hide ? 2.2 : 1.4}"/>`;
      s += `<line x1="${p.x}" y1="${p.y + H / 2}" x2="${p.x + W}" y2="${p.y + H / 2}" stroke="${c}"/>`;
      s += `<line x1="${p.x + 34}" y1="${p.y}" x2="${p.x + 34}" y2="${p.y + H}" stroke="${c}"/>`;
      s += `<line x1="${p.x + 34 + (W - 34) / 2}" y1="${p.y + H / 2}" x2="${p.x + 34 + (W - 34) / 2}" y2="${p.y + H}" stroke="${c}"/>`;
      s += `<text x="${p.x + 17}" y="${p.y + 18}" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${esc(id)}</text>`;
      const name = n.name && n.name.length > 22 ? n.name.slice(0, 21) + '…' : (n.name || '');
      s += `<text x="${p.x + 34 + (W - 34) / 2}" y="${p.y + 18}" font-size="11.5" text-anchor="middle" fill="currentColor">${esc(name)}</text>`;
      s += `<text x="${p.x + 17}" y="${p.y + H / 2 + 18}" font-size="12.5" text-anchor="middle" fill="currentColor">${n.dur}</text>`;
      s += `<text x="${p.x + 34 + (W - 34) / 4}" y="${p.y + H / 2 + 18}" font-size="12" text-anchor="middle" fill="currentColor">${v('GP ' + n.gp)}</text>`;
      s += `<text x="${p.x + 34 + 3 * (W - 34) / 4}" y="${p.y + H / 2 + 18}" font-size="12" text-anchor="middle" fill="currentColor">${v('FP ' + n.fp)}</text>`;
      s += `<text x="${p.x}" y="${p.y + H + 14}" font-size="12" fill="currentColor">${v(n.saz)}</text>`;
      s += `<text x="${p.x + W}" y="${p.y + H + 14}" font-size="12" text-anchor="end" fill="currentColor">${v(n.sez)}</text>`;
      s += '</g>';
    });
    return s + '</svg>';
  }

  const api = { compute, generate, svg };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.AP2 = root.AP2 || {}; root.AP2.netzplan = api; }
})(typeof window !== 'undefined' ? window : globalThis);
