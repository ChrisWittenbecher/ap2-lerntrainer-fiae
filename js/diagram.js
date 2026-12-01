/* Darstellung von UML-Diagrammen als HTML (Aktivitäts-, Klassen-, Zustandsdiagramm) */
(function () {
  'use strict';
  const AP2 = window.AP2;
  const esc = AP2.esc;
  const arrow = '<div class="ad-arrow"></div>';

  /*
   * Aktivitätsdiagramm aus einer Baumstruktur:
   *  {t:'start'} {t:'end'} {t:'flowend'} {t:'action', l:'Text'}
   *  {t:'fork', b:[[...],[...]]}                       Teilung + Synchronisation
   *  {t:'dec', l:'Frage?', b:[{g:'[ja]', n:[...]}, ...], merge:true}
   */
  function terminal(n) { return n && (n.t === 'end' || n.t === 'flowend' || n.t === 'jump'); }
  function node(n) {
    switch (n.t) {
      case 'start': return '<div class="ad-start" title="Startknoten"></div>';
      case 'end': return '<div class="ad-end" title="Endknoten"></div>';
      case 'flowend': return '<div class="ad-flowend" title="Ablaufende"></div>';
      case 'action': return `<div class="ad-action">${esc(n.l)}</div>`;
      case 'merge': return `<div class="ad-seq"><div class="ad-diamond" title="Zusammenführung"></div>${n.l ? `<div class="ad-note">${esc(n.l)}</div>` : ''}</div>`;
      case 'jump': return `<div class="ad-note">↩ ${esc(n.l)}</div>`;
      case 'fork': {
        const br = n.b.map((seq) => `<div class="ad-branch">${arrow}${sequence(seq)}${terminal(seq[seq.length - 1]) ? '' : arrow}</div>`).join('');
        const joins = n.b.some((seq) => !terminal(seq[seq.length - 1]));
        return `<div class="ad-seq" style="align-self:stretch"><div class="ad-bar" title="Teilung"></div><div class="ad-branches">${br}</div>${joins ? '<div class="ad-bar" title="Synchronisation"></div>' : ''}</div>`;
      }
      case 'dec': {
        const merge = n.merge !== false && n.b.some((b) => !b.n.length || !terminal(b.n[b.n.length - 1]));
        const br = n.b.map((b) => {
          const ends = b.n.length && terminal(b.n[b.n.length - 1]);
          return `<div class="ad-branch"><div class="ad-guard">${esc(b.g)}</div>${b.n.length ? arrow + sequence(b.n) : ''}${ends || !merge ? '' : arrow}</div>`;
        }).join('');
        return `<div class="ad-seq">${n.l ? `<div class="ad-dec-label">${esc(n.l)}</div>` : ''}<div class="ad-diamond" title="Entscheidung"></div><div class="ad-branches">${br}</div>${merge ? '<div class="ad-diamond" title="Zusammenführung"></div>' : ''}</div>`;
      }
      default: return '';
    }
  }
  function sequence(seq) {
    let out = '';
    for (let i = 0; i < seq.length; i++) {
      let n = seq[i];
      // Entscheidung ohne Zusammenführung: Der weiterführende Zweig übernimmt den restlichen Ablauf
      if (n.t === 'dec' && n.merge === false && i < seq.length - 1) {
        const cont = n.b.filter((b) => !b.n.length || !terminal(b.n[b.n.length - 1]));
        if (cont.length === 1) {
          const rest = seq.slice(i + 1);
          n = Object.assign({}, n, { b: n.b.map((b) => (b === cont[0] ? Object.assign({}, b, { n: b.n.concat(rest) }) : b)) });
          return out + (i > 0 ? arrow : '') + node(n);
        }
      }
      out += (i > 0 ? arrow : '') + node(n);
    }
    return out;
  }
  function activity(seq) {
    return `<div class="ad" role="img" aria-label="UML-Aktivitätsdiagramm">${sequence(seq)}</div>`;
  }

  /*
   * Klassendiagramm-Boxen: [{name, stereo:'interface'|'abstract', attrs:[...], ops:[...]}], rels:['A ◁── B : erbt']
   */
  function classes(list, rels) {
    const box = (c) => `<div class="uml-class${c.stereo === 'abstract' ? ' abstract' : ''}">
      <div>${c.stereo === 'interface' ? '<span class="stereo">«interface»</span>' : ''}${esc(c.name)}${c.stereo === 'abstract' ? '<span class="stereo">{abstract}</span>' : ''}</div>
      <div>${(c.attrs || []).map(esc).join('\n') || ' '}</div>
      <div>${(c.ops || []).map(esc).join('\n') || ' '}</div></div>`;
    return `<div class="uml-row">${list.map(box).join('')}</div>${(rels || []).map((r) => `<div class="uml-rel">${esc(r)}</div>`).join('')}`;
  }

  /* Zustandsdiagramm als Zustände + Übergangstabelle */
  function states(def) {
    const st = def.states.map((s) => `<span class="state">${esc(s)}</span>`).join('');
    const rows = def.transitions.map((t) => `<tr><td>${esc(t[0])}</td><td>${esc(t[2])}</td><td>${esc(t[1])}</td></tr>`).join('');
    return `<div class="state-list" style="margin:8px 0 10px"><span class="ad-start" title="Startzustand" style="align-self:center"></span>${st}</div>
      <div class="table-wrap"><table><thead><tr><th>Von Zustand</th><th>Ereignis [Bedingung] / Aktion</th><th>Nach Zustand</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  AP2.diagram = { activity, classes, states };
})();
