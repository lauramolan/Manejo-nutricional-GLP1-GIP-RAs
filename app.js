/* Manejo nutricional com GLP-1 e GIP — lógica do site (sem dependências) */
(function () {
  'use strict';

  var S = window.SITE, C = S.config;
  var root = document.documentElement;
  root.classList.add('js');

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICON = {
    search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    burger: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>'
  };

  /* ---------------------------------------------------------------
     Índices
     --------------------------------------------------------------- */
  var secById = {}, subById = {}, subs = [], refById = {};
  S.secoes.forEach(function (sec) {
    secById[sec.id] = sec;
    sec.itens.forEach(function (it, i) { it.secao = sec; it.idx = i; subById[it.id] = it; subs.push(it); });
  });
  S.referencias.forEach(function (r) { refById[r.id] = r; r.citadaEm = []; });
  var refPos = {};
  S.referencias.forEach(function (r, i) { refPos[r.id] = i + 1; });
  subs.forEach(function (it) { it.refs.forEach(function (id) { if (refById[id]) refById[id].citadaEm.push(it.id); }); });

  /* ---------------------------------------------------------------
     Citações em ABNT
     --------------------------------------------------------------- */
  var MESES = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
  function acesso() { var d = new Date(); return d.getDate() + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); }
  function urlDe(hash) { return C.url + (hash && C.url.charAt(0) !== '[' ? hash : ''); }
  function citarPagina(it) {
    var t = C.autorABNT + '. ' + it.id + ' ' + it.titulo + '. In: ' + C.autorABNT + '. ';
    var tail = '. ' + C.local + ': ' + C.instituicaoCurta + ', ' + C.ano + '. Disponível em: ' + urlDe('#/' + it.id) + '. Acesso em: ' + acesso() + '.';
    return {
      text: t + C.titulo + tail,
      html: esc(t) + '<strong>' + esc(C.titulo) + '</strong>' + esc(tail)
    };
  }
  function citarSite() {
    var a = C.autorABNT + '. ';
    var b = '. ' + C.local + ': ' + C.instituicaoCurta + ', ' + C.ano + '. Trabalho de Conclusão de Curso (Graduação em Nutrição) - ' + C.instituicao + '. Orientadora: ' + C.orientacao + '. Disponível em: ' + urlDe('') + '. Acesso em: ' + acesso() + '.';
    return { text: a + C.titulo + b, html: esc(a) + '<strong>' + esc(C.titulo) + '</strong>' + esc(b) };
  }
  function refABNT(r) {
    var pend = !r.titulo;
    var titulo = r.titulo ? esc(r.titulo) : '<span class="pend">[inserir título completo]</span>';
    return {
      pend: pend,
      html: esc(r.autores) + ' ' + titulo + '. <strong>' + esc(r.periodico) + '</strong>, ' +
        (pend ? '<span class="pend">[local], v., n., p., </span>' : '') + esc(r.ano) + '.'
    };
  }

  /* ---------------------------------------------------------------
     Busca inteligente
     --------------------------------------------------------------- */
  var INDEX = [];
  S.secoes.forEach(function (sec) {
    INDEX.push({ kind: 'secao', id: sec.id, href: '#/' + sec.id, titulo: sec.titulo, secTitulo: 'Seção ' + sec.id,
      f: { titulo: norm(sec.titulo), chaves: '', secao: '', escopo: norm(sec.descricao) }, chavesLista: [] });
    sec.itens.forEach(function (it) {
      INDEX.push({ kind: 'sub', id: it.id, href: '#/' + it.id, titulo: it.titulo, secTitulo: sec.titulo, ref: it,
        f: { titulo: norm(it.titulo), chaves: norm(it.chaves), secao: norm(sec.titulo), escopo: norm(it.escopo) },
        chavesLista: it.chaves.split(',').map(function (k) { return k.trim(); }).filter(Boolean) });
    });
  });

  function lev1(a, b) { // distância de edição <= 1?
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (la > lb) i++; else if (lb > la) j++; else { i++; j++; }
    }
    return d + (la - i) + (lb - j) <= 1;
  }
  var W = { titulo: 10, chaves: 6, secao: 3, escopo: 2 };
  function scoreField(text, tok) {
    if (!text) return 0;
    var words = text.split(/[^a-z0-9.]+/).filter(Boolean), best = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w === tok) best = Math.max(best, 3.4);
      else if (w.indexOf(tok) === 0) best = Math.max(best, 3);
      else if (tok.length >= 5 && w.indexOf(tok) > -1) best = Math.max(best, 1.6);
      else if (tok.length >= 5 && w.length >= 4 && lev1(w, tok)) best = Math.max(best, 1.2);
    }
    if (!best && tok.length >= 5 && text.indexOf(tok) > -1) best = 1.4;
    return best;
  }
  function search(q) {
    var toks = norm(q).split(/\s+/).filter(function (t) { return t.length > 0; });
    if (!toks.length) return [];
    var out = [];
    INDEX.forEach(function (e) {
      var total = 0, ok = true, via = null;
      for (var i = 0; i < toks.length; i++) {
        var tok = toks[i], tb = 0, tf = null;
        if (/^\d+(\.\d+)?$/.test(tok)) {
          if (e.id === tok) { tb = 40; tf = 'id'; }
          else if (e.id.indexOf(tok + '.') === 0) { tb = 8; tf = 'id'; }
        }
        for (var k in W) {
          var s = scoreField(e.f[k], tok) * W[k];
          if (s > tb) { tb = s; tf = k; }
        }
        if (tb <= 0) { ok = false; break; }
        if (!via) via = { field: tf, tok: tok };
        total += tb;
      }
      if (!ok) return;
      if (e.kind === 'secao') total *= 0.9;
      var motivo = '';
      if (via.field === 'chaves') {
        var hit = e.chavesLista.filter(function (c) { var n = norm(c); return n.indexOf(via.tok) > -1 || lev1(n, via.tok); })[0];
        motivo = hit ? 'Também conhecido como “' + hit + '”' : '';
      } else if (via.field === 'escopo') motivo = 'Citado na descrição do tópico';
      else if (via.field === 'secao') motivo = 'Da seção ' + e.secTitulo;
      out.push({ e: e, score: total, motivo: motivo, toks: toks });
    });
    out.sort(function (a, b) { return b.score - a.score || (a.e.id > b.e.id ? 1 : -1); });
    return out;
  }
  function highlight(text, toks) {
    var n = norm(text), marks = [];
    toks.forEach(function (t) {
      var i = n.indexOf(t);
      if (i > -1 && t.length > 0) marks.push([i, i + t.length]);
    });
    if (!marks.length) return esc(text);
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [marks[0]];
    for (var i = 1; i < marks.length; i++) {
      var last = merged[merged.length - 1];
      if (marks[i][0] <= last[1]) last[1] = Math.max(last[1], marks[i][1]); else merged.push(marks[i]);
    }
    var html = '', pos = 0;
    merged.forEach(function (m) {
      html += esc(text.slice(pos, m[0])) + '<mark>' + esc(text.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return html + esc(text.slice(pos));
  }
  var SUGESTOES = ['enjoo', 'proteína', 'constipação', 'massa magra', 'tirzepatida', 'hidratação', 'suplemento', 'azia'];

  function resultHTML(r, idPrefix, i) {
    var e = r.e;
    return '<li role="presentation"><a role="option" id="' + idPrefix + i + '" href="' + e.href + '" tabindex="-1">' +
      '<span class="r-num">' + esc(e.id) + '</span>' +
      '<span class="r-body"><span class="r-title">' + highlight(e.titulo, r.toks) + '</span>' +
      '<span class="r-sec">' + esc(e.kind === 'secao' ? 'Seção principal' : e.secTitulo) + (r.motivo ? ' · ' + esc(r.motivo) : '') + '</span></span>' +
      '<span class="r-go" aria-hidden="true">' + ICON.arrow + '</span></a></li>';
  }

  // Liga uma caixa de busca a uma lista de resultados.
  function attachSearch(input, list, opts) {
    opts = opts || {};
    var active = -1, current = [];
    var prefix = (input.id || 'q') + '-opt-';
    function setActive(i) {
      var items = $$('a[role=option]', list);
      items.forEach(function (a) { a.classList.remove('is-active'); a.setAttribute('aria-selected', 'false'); });
      active = i;
      if (i >= 0 && items[i]) {
        items[i].classList.add('is-active'); items[i].setAttribute('aria-selected', 'true');
        input.setAttribute('aria-activedescendant', items[i].id);
        items[i].scrollIntoView({ block: 'nearest' });
      } else input.removeAttribute('aria-activedescendant');
    }
    function render() {
      var q = input.value.trim();
      active = -1; input.removeAttribute('aria-activedescendant');
      if (!q) {
        current = [];
        list.innerHTML = opts.emptyHTML ? opts.emptyHTML : '';
        list.classList.toggle('is-open', !!opts.emptyHTML);
        input.setAttribute('aria-expanded', opts.emptyHTML ? 'true' : 'false');
        if (opts.onState) opts.onState('empty');
        return;
      }
      current = search(q);
      var shown = current.slice(0, opts.max || 8);
      if (!shown.length) {
        list.innerHTML = '<li class="r-none" role="presentation"><p>Nenhum tópico encontrado para <strong>“' + esc(q) + '”</strong>.</p><p>Tente um termo mais geral, como ' +
          SUGESTOES.slice(0, 4).map(function (s) { return '<button type="button" class="chip" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join(' ') + '</p></li>';
      } else {
        list.innerHTML = shown.map(function (r, i) { return resultHTML(r, prefix, i); }).join('') +
          (current.length > shown.length ? '<li class="r-more" role="presentation">Mostrando ' + shown.length + ' de ' + current.length + ' resultados. Refine a busca para ver outros.</li>' : '');
      }
      list.classList.add('is-open');
      input.setAttribute('aria-expanded', 'true');
      if (opts.onState) opts.onState(shown.length ? 'results' : 'none');
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (opts.openOnFocus) render(); });
    input.addEventListener('keydown', function (ev) {
      var items = $$('a[role=option]', list);
      if (ev.key === 'ArrowDown') { ev.preventDefault(); if (items.length) setActive((active + 1) % items.length); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); if (items.length) setActive(active <= 0 ? items.length - 1 : active - 1); }
      else if (ev.key === 'Enter') {
        var target = items[active] || items[0];
        if (target) { ev.preventDefault(); location.hash = target.getAttribute('href'); if (opts.onPick) opts.onPick(); }
      } else if (ev.key === 'Escape') {
        if (input.value) { input.value = ''; render(); } else { input.blur(); if (opts.onPick) opts.onPick(); }
      }
    });
    list.addEventListener('click', function (ev) {
      var chip = ev.target.closest('[data-q]');
      if (chip) { input.value = chip.getAttribute('data-q'); render(); input.focus(); return; }
      if (ev.target.closest('a')) { if (opts.onPick) opts.onPick(); }
    });
    return { render: render, input: input, list: list };
  }

  /* ---------------------------------------------------------------
     Cena do receptor celular: cada molécula é um tópico principal
     --------------------------------------------------------------- */
  // Ordem crescente da esquerda para a direita (1 a 5), cores intercaladas; a 4 é a maior
  var C_LAV = '#c9d6ea', C_ASH = '#b8c4bb', C_MAUVE = '#663f46', C_HONEY = '#f4fbf7';
  var MOL = {
    '1': { x: 56,  y: 136, r: 30, fill: C_LAV,   ink: '#3c362a', sats: [C_ASH, C_HONEY],  n: 5, fd: 15, fl: -2,  fx: 6,  fy: -8,  sd: 95 },
    '2': { x: 156, y: 96,  r: 30, fill: C_ASH,   ink: '#3c362a', sats: [C_LAV, C_HONEY],  n: 6, fd: 17, fl: -6,  fx: -6, fy: 8,   sd: -110 },
    '3': { x: 256, y: 136, r: 30, fill: C_LAV,   ink: '#3c362a', sats: [C_ASH, C_HONEY],  n: 5, fd: 14, fl: -9,  fx: 7,  fy: 7,   sd: 85 },
    '4': { x: 392, y: 112, r: 50, fill: C_MAUVE, ink: '#e8f7ee', sats: [C_LAV, C_ASH],    n: 7, fd: 19, fl: -4,  fx: 5,  fy: -7,  sd: 120 },
    '5': { x: 538, y: 136, r: 30, fill: C_ASH,   ink: '#3c362a', sats: [C_LAV, C_HONEY],  n: 6, fd: 16, fl: -11, fx: -6, fy: -6,  sd: -100 }
  };
  var POCKET = { x: 300, floor: 308 };  // centro do sítio de ligação e fundo da cavidade

  function blobPath(r, lobes, amp, phase) {
    var n = 36, pts = [], i;
    for (i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, rr = r * (1 + amp * Math.sin(lobes * a + phase));
      pts.push([rr * Math.cos(a), rr * Math.sin(a)]);
    }
    var f = function (v) { return v.toFixed(1); };
    var d = 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]);
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d + 'Z';
  }

  function molSVG(sec) {
    var m = MOL[sec.id], big = sec.id === '4', r = m.r, i;
    var orbitR = r + (big ? 26 : 14), sr = big ? 8 : 5, bonds = '', sats = '';
    for (i = 0; i < m.n; i++) {
      var ang = (i / m.n) * Math.PI * 2 + (big ? -0.5 : 0.35), c = Math.cos(ang), sn = Math.sin(ang);
      bonds += '<line class="mol-bond" x1="' + (c * r * 0.9).toFixed(1) + '" y1="' + (sn * r * 0.9).toFixed(1) + '" x2="' + (c * orbitR).toFixed(1) + '" y2="' + (sn * orbitR).toFixed(1) + '"/>';
      sats += '<circle class="mol-sat" cx="' + (c * orbitR).toFixed(1) + '" cy="' + (sn * orbitR).toFixed(1) + '" r="' + sr + '" fill="' + m.sats[i % 2] + '"/>';
    }
    var label = big
      ? '<text class="mol-num" x="0" y="-12" text-anchor="middle" dominant-baseline="central" fill="' + m.ink + '">4</text>' +
        '<text class="mol-t" x="0" y="11" text-anchor="middle" fill="' + m.ink + '">Terapia</text>' +
        '<text class="mol-t" x="0" y="28" text-anchor="middle" fill="' + m.ink + '">nutricional</text>'
      : '<text class="mol-num" x="0" y="1" text-anchor="middle" dominant-baseline="central" fill="' + m.ink + '">' + sec.id + '</text>';
    return '<a class="mol' + (big ? ' mol-big' : '') + '" href="#/' + sec.id + '" data-id="' + sec.id + '" aria-label="Seção ' + sec.id + ': ' + esc(sec.titulo) + '" transform="translate(' + m.x + ' ' + m.y + ')">' +
      '<g class="mol-dock"><g class="mol-float" style="--fd:' + m.fd + 's;--fl:' + m.fl + 's;--fx:' + m.fx + 'px;--fy:' + m.fy + 'px">' +
      '<circle r="' + (orbitR + sr + 8) + '" fill="transparent"/>' +
      (big ? '<circle class="mol-halo" r="' + (r + 14) + '"/>' : '') +
      '<g class="mol-orbit" style="--sd:' + m.sd + 's">' + bonds + sats + '</g>' +
      '<path class="mol-body" d="' + blobPath(r, big ? 6 : 5, big ? 0.045 : 0.06, sec.id * 1.3) + '" fill="' + m.fill + '"/>' +
      label + '</g></g></a>';
  }

  var SC = {
    '1': { x: 62,  y: 112, r: 26, fill: C_LAV },
    '2': { x: 166, y: 112, r: 26, fill: C_ASH },
    '3': { x: 270, y: 112, r: 26, fill: C_LAV },
    '4': { x: 398, y: 112, r: 44, fill: C_MAUVE },
    '5': { x: 520, y: 112, r: 26, fill: C_ASH }
  };
  var CUP = { x: 300, y: 292 };   // abertura do receptor
  function sceneHTML() {
    var mols = S.secoes.map(function (sec) {
      var m = SC[sec.id];
      return '<a class="mol' + (sec.id === '4' ? ' mol-big' : '') + '" data-id="' + sec.id + '" href="#/' + sec.id + '" aria-label="' + esc(sec.titulo) + '">' +
        '<g class="mol-dock"><g class="mol-float" style="--fl:' + (-sec.id * 3) + 's"><circle class="mol-hit" cx="' + m.x + '" cy="' + m.y + '" r="' + (m.r + 14) + '" fill="transparent"/>' +
        (sec.id === '4' ? '<circle class="mol-halo" cx="' + m.x + '" cy="' + m.y + '" r="' + (m.r + 12) + '"/>' : '') +
        '<circle class="mol-body" cx="' + m.x + '" cy="' + m.y + '" r="' + m.r + '" fill="' + m.fill + '"/></g></g></a>';
    }).join('');
    var rec =
      '<g class="rec2" aria-hidden="true">' +
        '<path class="rec2-fill" d="M252 354V320C252 296 206 296 190 258Q300 346 410 258C394 296 348 296 348 320V354Z"/>' +
        '<path class="rec2-line" d="M252 354V320C252 296 206 296 190 258M410 258C394 296 348 296 348 320V354"/>' +
        '<path class="rec2-mem" d="M0 330H246M354 330H600M0 354H246M354 354H600"/>' +
      '</g>';
    return '<div class="scene" id="scene">' +
      '<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Esquema: um receptor e cinco círculos, cada um representando um tópico principal do site" focusable="false">' +
      rec + mols + '</svg>' +
      '<div class="scene-cap" id="scene-cap" aria-live="polite">' +
        '<div data-state="idle" class="is-on"><p id="cap-hint">Passe o mouse sobre um círculo para ver o tópico.</p></div>' +
        '<div data-state="active"></div></div></div>';
  }

  var sceneLeaveTimer = null;
  function initScene() {
    var scene = $('#scene', main); if (!scene) return;
    var svg = $('svg', scene), cap = $('#scene-cap', main), idle = $('[data-state=idle]', cap), act = $('[data-state=active]', cap);
    var coarse = window.matchMedia && window.matchMedia('(hover: none)').matches;
    if (coarse) $('#cap-hint', main).textContent = 'Toque em um círculo para ver o tópico e toque de novo para abrir.';
    var cur = null;

    function offsetOf(dock) {
      try { var m = new DOMMatrix(getComputedStyle(dock).transform); return [m.e || 0, m.f || 0]; } catch (e) { return [0, 0]; }
    }
    function centerOf(el) {
      try {
        var r = el.getBoundingClientRect(), pt = svg.createSVGPoint();
        pt.x = r.left + r.width / 2; pt.y = r.top + r.height / 2;
        var q = pt.matrixTransform(svg.getScreenCTM().inverse());
        return [q.x, q.y];
      } catch (e) { return null; }
    }
    function show(el) {
      [idle, act].forEach(function (n) { n.classList.remove('is-on'); });
      void el.offsetWidth; el.classList.add('is-on');
    }
    function release(a) { a.classList.remove('is-active'); }
    function reset() {
      if (cur) release(cur); cur = null;
      scene.classList.remove('has-active', 'is-bound');
      show(idle);
    }
    function activate(a) {
      clearTimeout(sceneLeaveTimer);
      if (cur === a) return;
      if (cur) release(cur);
      var id = a.getAttribute('data-id'), m = SC[id], sec = secById[id], dock = $('.mol-dock', a);
      var dx = CUP.x - m.x, dy = (CUP.y + 6 - m.r - 6) - m.y;
      a.classList.add('is-active');
      dock.style.setProperty('--dx', dx.toFixed(1) + 'px'); dock.style.setProperty('--dy', dy.toFixed(1) + 'px');
      scene.classList.add('has-active', 'is-bound'); scene.style.setProperty('--bind', m.fill);
      act.innerHTML = '<p class="cap-t">' + esc(sec.titulo) + '</p><p>' + esc(sec.descricao) + '</p>' +
        '<a class="cap-go" href="#/' + id + '">Abrir a seção ' + ICON.arrow + '</a>';
      show(act);
      cur = a;
    }
    function leaveSoon() { clearTimeout(sceneLeaveTimer); sceneLeaveTimer = setTimeout(reset, 450); }

    $$('.mol', scene).forEach(function (a) {
      a.addEventListener('mouseenter', function () { if (!coarse) activate(a); });
      a.addEventListener('focus', function () { if (!coarse) activate(a); });
      a.addEventListener('blur', leaveSoon);
      a.addEventListener('click', function (ev) { if (coarse && cur !== a) { ev.preventDefault(); activate(a); } });
    });
    scene.addEventListener('mouseenter', function () { clearTimeout(sceneLeaveTimer); });
    scene.addEventListener('mouseleave', function () { if (!coarse) leaveSoon(); });
    cap.addEventListener('mouseenter', function () { clearTimeout(sceneLeaveTimer); });
    cap.addEventListener('mouseleave', function () { if (!coarse) leaveSoon(); });
    if (coarse) {
      document.addEventListener('click', function (ev) {
        if (!document.getElementById('scene') || ev.target.closest('#scene') || ev.target.closest('#scene-cap')) return;
        reset();
      });
    }
  }

  function brandMark() {
    return '<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" focusable="false"><g stroke="#3c362a" stroke-width="1.6" stroke-linecap="round">' +
      '<path d="M22 22L9 10M22 22L36 12M22 22L34 35"/><circle cx="9" cy="10" r="5" fill="#b8c4bb"/><circle cx="36" cy="12" r="5" fill="#c9d6ea"/>' +
      '<circle cx="34" cy="35" r="5" fill="#b8c4bb"/><circle cx="22" cy="22" r="13" fill="#663f46"/></g></svg>';
  }

  /* ---------------------------------------------------------------
     Árvore de seções (índice lateral e menu móvel)
     --------------------------------------------------------------- */
  function treeHTML(current) {
    var curSec = current ? (current.secao ? current.secao.id : current.id) : null;
    return '<nav class="tree" aria-label="Seções do site"><p class="tree-h">Seções</p><ul class="tree-l">' +
      S.secoes.map(function (sec) {
        var open = sec.id === curSec;
        var isSecPage = current && !current.secao && current.id === sec.id;
        return '<li class="tree-sec' + (open ? ' is-open' : '') + (open ? ' is-here' : '') + '">' +
          '<div class="tree-row"><a class="tree-sec-a' + (isSecPage ? ' is-current' : '') + '" href="#/' + sec.id + '"' + (isSecPage ? ' aria-current="page"' : '') + '><span class="tn">' + sec.id + '</span><span>' + esc(sec.titulo) + '</span></a>' +
          '<button type="button" class="tree-tg" aria-expanded="' + open + '" aria-label="' + (open ? 'Recolher' : 'Expandir') + ' ' + esc(sec.titulo) + '">' + ICON.chevron + '</button></div>' +
          '<div class="tree-sub"><ul>' + sec.itens.map(function (it) {
            var cur = current && current.id === it.id;
            return '<li><a href="#/' + it.id + '"' + (cur ? ' class="is-current" aria-current="page"' : '') + '><span>' + esc(it.titulo) + '</span></a></li>';
          }).join('') + '</ul></div></li>';
      }).join('') + '</ul></nav>';
  }
  function bindTree(scope) {
    $$('.tree-tg', scope).forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.closest('.tree-sec'), open = li.classList.toggle('is-open');
        b.setAttribute('aria-expanded', open);
      });
    });
  }

  /* ---------------------------------------------------------------
     Cabeçalho, mega menu e menu móvel
     --------------------------------------------------------------- */
  var hdr = $('#hdr'), drawer = $('#drawer'), ov = $('#ov');
  function buildHeader() {
    hdr.innerHTML =
      '<div class="hdr-in">' +
        '<a class="brand" href="#/" aria-label="Página inicial"><span class="brand-mark" aria-hidden="true">' + brandMark() + '</span>' +
        '<span class="brand-t"><strong>GLP1/GIP-RAs</strong><span>Manejo nutricional</span></span></a>' +
        '<nav class="nav" aria-label="Principal"><ul>' +
          '<li><a href="#/" data-nav="home">Página inicial</a></li>' +
          '<li class="has-mega"><button type="button" class="mega-btn" aria-expanded="false" aria-controls="mega">Tópicos principais ' + ICON.chevron + '</button></li>' +
          '<li><a href="#/metodologia" data-nav="metodologia">Metodologia</a></li>' +
          '<li><a href="#/referencias" data-nav="referencias">Referências</a></li>' +
          '<li><a href="#/sobre" data-nav="sobre">Sobre</a></li>' +
        '</ul></nav>' +
        '<div class="hdr-search" role="search"><label class="sr" for="q-hdr">Buscar no site</label>' +
          '<span class="s-ic">' + ICON.search + '</span>' +
          '<input id="q-hdr" type="search" role="combobox" aria-expanded="false" aria-controls="res-hdr" aria-autocomplete="list" autocomplete="off" placeholder="Buscar tópico ou termo" />' +
          '<ul class="results results-pop" id="res-hdr" role="listbox" aria-label="Resultados da busca"></ul></div>' +
        '<button type="button" class="burger" aria-label="Abrir menu" aria-controls="drawer" aria-expanded="false">' + ICON.burger + '</button>' +
      '</div>' +
      '<div class="mega" id="mega"><div class="mega-in">' +
        S.secoes.map(function (sec) {
          return '<div class="mega-col' + (sec.destaque ? ' is-feat' : '') + '"><a class="mega-t" href="#/' + sec.id + '"><span class="tn">' + sec.id + '</span> ' + esc(sec.titulo) + '</a><ul>' +
            sec.itens.map(function (it) { return '<li><a href="#/' + it.id + '"><span>' + esc(it.titulo) + '</span></a></li>'; }).join('') +
            '</ul></div>';
        }).join('') +
      '</div></div>';

    // mega menu: abre ao passar o mouse, ao focar ou ao clicar
    var li = $('.has-mega', hdr), btn = $('.mega-btn', hdr), mega = $('#mega'), tClose;
    function openMega() { clearTimeout(tClose); mega.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); hdr.classList.add('mega-open'); }
    function closeMega() { mega.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); hdr.classList.remove('mega-open'); }
    function later() { clearTimeout(tClose); tClose = setTimeout(closeMega, 240); }
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover) {
      li.addEventListener('mouseenter', openMega); li.addEventListener('mouseleave', later);
      mega.addEventListener('mouseenter', function () { clearTimeout(tClose); }); mega.addEventListener('mouseleave', later);
    }
    btn.addEventListener('click', function () { mega.classList.contains('is-open') ? closeMega() : openMega(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && mega.classList.contains('is-open')) { closeMega(); btn.focus(); } });
    document.addEventListener('click', function (ev) { if (!ev.target.closest('#mega') && !ev.target.closest('.has-mega')) closeMega(); });
    mega.addEventListener('click', function (ev) { if (ev.target.closest('a')) closeMega(); });
    hdr._closeMega = closeMega;

    attachSearch($('#q-hdr'), $('#res-hdr'), { max: 7, onPick: function () { $('#q-hdr').value = ''; $('#res-hdr').classList.remove('is-open'); $('#q-hdr').setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('click', function (ev) {
      if (!ev.target.closest('.hdr-search')) { $('#res-hdr').classList.remove('is-open'); $('#q-hdr').setAttribute('aria-expanded', 'false'); }
    });
    $('#q-hdr').addEventListener('focus', function () { if (this.value) { this.dispatchEvent(new Event('input')); } });

    $('.burger', hdr).addEventListener('click', openDrawer);
  }

  var lastFocus = null;
  function buildDrawer(current) {
    drawer.innerHTML =
      '<div class="drawer-top"><p class="drawer-t">Menu</p><button type="button" class="drawer-x" aria-label="Fechar menu">' + ICON.close + '</button></div>' +
      '<div class="drawer-body">' +
        '<div class="drawer-search" role="search"><label class="sr" for="q-dr">Buscar no site</label><span class="s-ic">' + ICON.search + '</span>' +
        '<input id="q-dr" type="search" role="combobox" aria-expanded="false" aria-controls="res-dr" autocomplete="off" placeholder="Buscar tópico ou termo" /></div>' +
        '<ul class="results" id="res-dr" role="listbox" aria-label="Resultados da busca"></ul>' +
        '<ul class="drawer-links"><li><a href="#/">Página inicial</a></li><li><a href="#/referencias">Referências</a></li><li><a href="#/sobre">Sobre</a></li><li><a href="#/metodologia">Metodologia</a></li></ul>' +
        treeHTML(current) +
      '</div>';
    bindTree(drawer);
    $('.drawer-x', drawer).addEventListener('click', closeDrawer);
    attachSearch($('#q-dr'), $('#res-dr'), { max: 6, onPick: closeDrawer });
  }
  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false'); root.classList.add('no-scroll');
    $('.burger', hdr).setAttribute('aria-expanded', 'true');
    setTimeout(function () { var x = $('.drawer-x', drawer); if (x) x.focus(); }, 30);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); ov.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true'); root.classList.remove('no-scroll');
    $('.burger', hdr).setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!ov.classList.contains('is-open')) ov.hidden = true; }, 540);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  ov.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    if (ev.key === 'Tab' && drawer.classList.contains('is-open')) { // mantém o foco dentro do menu
      var f = $$('a[href],button,input', drawer).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
    if (ev.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      var q = window.innerWidth > 900 ? $('#q-hdr') : null;
      if (q) { ev.preventDefault(); q.focus(); }
    }
  });

  /* ---------------------------------------------------------------
     Rodapé
     --------------------------------------------------------------- */
  function buildFooter() {
    var cit = citarSite();
    var d = new Date(C.atualizacao + 'T12:00:00');
    var dataExt = d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#foot').innerHTML =
      '<div class="foot-in">' +
        '<p class="foot-mark" aria-hidden="true">' + esc(C.titulo) + '</p>' +
        '<div class="foot-cols">' +
          '<section><h2>Como citar</h2><p class="foot-cit" id="foot-cit">' + cit.html + '</p>' +
            '<button type="button" class="btn-copy" data-copy="foot-cit">' + ICON.copy + '<span>Copiar citação</span></button></section>' +
          '<section><h2>Referências</h2><p>Todas as fontes usadas nas páginas, em ABNT, com a indicação de onde cada uma é citada.</p><a class="foot-a" href="#/referencias">Ver as ' + S.referencias.length + ' referências ' + ICON.arrow + '</a></section>' +
          '<section><h2>Metodologia</h2><p>Como as fontes foram buscadas, selecionadas e organizadas em seções.</p><a class="foot-a" href="#/metodologia">Ler a metodologia ' + ICON.arrow + '</a></section>' +
          '<section><h2>Atualização</h2><p>Última atualização em <time datetime="' + esc(C.atualizacao) + '">' + dataExt + '</time>.</p></section>' +
        '</div>' +
        '<p class="foot-note">Conteúdo destinado a profissionais da saúde. Não substitui o julgamento clínico nem as diretrizes e bulas vigentes. Produto do Trabalho de Conclusão de Curso de ' + esc(C.autorNome) + ', Nutrição, ' + esc(C.instituicaoCurta) + '.</p>' +
      '</div>';
  }

  /* ---------------------------------------------------------------
     Utilidades de página
     --------------------------------------------------------------- */
  var main = $('#main');
  var observer = null;
  function setupReveal() {
    if (observer) observer.disconnect();
    var els = $$('.reveal', main);
    if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); observer.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { observer.observe(e); });
  }
  function stagger(scope, sel, step) {
    $$(sel, scope).forEach(function (e, i) { e.style.setProperty('--d', Math.min(i * (step || 60) * 1.5, 630) + 'ms'); });
  }
  function breadcrumb(parts) {
    return '<nav class="crumbs" aria-label="Você está aqui"><ol>' + parts.map(function (p, i) {
      var last = i === parts.length - 1;
      return '<li>' + (last ? '<span aria-current="page">' + esc(p[0]) + '</span>' : '<a href="' + p[1] + '">' + esc(p[0]) + '</a>') + '</li>';
    }).join('') + '</ol></nav>';
  }
  function bindCopy(scope) {
    $$('[data-copy]', scope).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = document.getElementById(btn.getAttribute('data-copy'));
        var txt = el.textContent;
        var done = function () {
          var s = $('span', btn), old = s.textContent;
          btn.classList.add('is-done'); s.textContent = 'Citação copiada';
          setTimeout(function () { btn.classList.remove('is-done'); s.textContent = old; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); });
        else { fallbackCopy(txt); done(); }
      });
    });
  }
  function fallbackCopy(txt) {
    var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
  }
  function figureHTML(f, id) {
    if (!f) return '';
    var media = f.svg ? f.svg : '<img src="' + esc(f.src) + '" alt="' + esc(f.alt || '') + '" loading="lazy">';
    return '<figure class="fig" id="' + id + '"><div class="fig-media"' + (f.svg ? ' role="img" aria-label="' + esc(f.alt || '') + '"' : '') + '>' + media + '</div>' +
      '<figcaption><span class="fig-leg">' + esc(f.legenda || '') + '</span>' + (f.fonte ? '<span class="fig-src">Fonte: ' + esc(f.fonte) + '</span>' : '') + '</figcaption></figure>';
  }
  function pending(text) { return '<p class="pending">' + text + '</p>'; }
/* ---------------------------------------------------------------
     Quadro-síntese (tabela)
     --------------------------------------------------------------- */
function quadroHTML(q) {
  if (!q || !q.linhas || !q.linhas.length) return '';
  var qid = q.id || 'quadro';

  // 1. Normaliza as colunas: string vira { label }, objeto mantém { label, subs }
  var cols = q.colunas.map(function (c) {
    return typeof c === 'string' ? { label: c, subs: null } : c;
  });

  // 2. Total de colunas físicas (conta subcolunas)
  var totalCols = cols.reduce(function (acc, c) {
    return acc + (c.subs ? c.subs.length : 1);
  }, 0);

  // 3. Colgroup proporcional (primeira coluna = firstColWidth; o resto divide igual)
  var firstW = parseFloat(q.firstColWidth || '18');
  var restW = ((100 - firstW) / (totalCols - 1)).toFixed(2) + '%';
  var colgroup = '<colgroup><col style="width:' + firstW + '%">';
  for (var i = 0; i < totalCols - 1; i++) {
    colgroup += '<col style="width:' + restW + '">';
  }
  colgroup += '</colgroup>';

  // 4. Cabeçalho: uma linha se não houver subcolunas; duas se houver
  var hasGrouped = cols.some(function (c) { return c.subs; });
  var thead;
  if (hasGrouped) {
    var row1 = '', row2 = '';
    cols.forEach(function (c) {
      if (c.subs) {
        row1 += '<th scope="colgroup" colspan="' + c.subs.length + '">' + esc(c.label) + '</th>';
        c.subs.forEach(function (s) {
          row2 += '<th scope="col">' + esc(s) + '</th>';
        });
      } else {
        row1 += '<th scope="col" rowspan="2">' + esc(c.label) + '</th>';
      }
    });
    thead = '<tr>' + row1 + '</tr><tr>' + row2 + '</tr>';
  } else {
    thead = '<tr>' + cols.map(function (c) {
      return '<th scope="col">' + esc(c.label) + '</th>';
    }).join('') + '</tr>';
  }

  // 5. Corpo: o "\n" vira <br> (útil para quebrar faixas dentro de uma mesma célula)
  var body = q.linhas.map(function (linha) {
    return '<tr>' + linha.map(function (celula, i) {
      var tag = i === 0 ? 'th' : 'td';
      var scope = i === 0 ? ' scope="row"' : '';
      var html = esc(celula).replace(/\n/g, '<br>');
      return '<' + tag + scope + '>' + html + '</' + tag + '>';
    }).join('') + '</tr>';
  }).join('');

  return '<section class="blk quadro reveal" id="' + esc(qid) +
    '" aria-labelledby="' + esc(qid) + '-t">' +
    '<h2 id="' + esc(qid) + '-t">' + esc(q.titulo) + '</h2>' +
    (q.intro ? '<p class="quadro-intro">' + esc(q.intro) + '</p>' : '') +
    '<div class="quadro-wrap">' +
      '<table class="quadro-tabela">' +
        '<caption class="sr">' + esc(q.titulo) + '</caption>' +
        colgroup +
        '<thead>' + thead + '</thead>' +
        '<tbody>' + body + '</tbody>' +
      '</table>' +
    '</div>' +
    (q.fonte ? '<p class="quadro-fonte">Fonte: ' + esc(q.fonte) + '</p>' : '') +
  '</section>';
}
  /* ---------------------------------------------------------------
     Páginas
     --------------------------------------------------------------- */
  function pageHome() {
    var feat = secById['4'];
    var others = ['1', '2', '3', '5'].map(function (id) { return secById[id]; });
    main.innerHTML =
      '<section class="hero" id="abertura" aria-labelledby="h-title">' +
        '<div class="hero-in">' +
          '<div class="hero-copy">' +
            '<h1 id="h-title" class="hero-h">' + esc(C.titulo) + '</h1>' +
            '<p class="hero-p">Síntese da literatura para nutricionistas e profissionais da saúde que acompanham usuários de agonistas dos receptores de GLP-1 e GIP.</p>' +
            '<div class="hero-cta"><a class="btn btn-solid" href="#topicos" data-goto="topicos">Explorar os tópicos ' + ICON.arrow + '</a><a class="btn btn-text" href="#busca" data-goto="busca">Buscar um tema</a></div>' +
          '</div>' +
          '<div class="scene-wrap">' + sceneHTML() + '</div>' +
        '</div>' +
        '<p class="hero-foot">Trabalho de Conclusão de Curso em Nutrição · ' + esc(C.instituicaoCurta) + '<br>' + esc(C.autorNome) + ' · Orientação: ' + esc(C.orientacao) + '</p>' +
        '<a class="scroll-cue" href="#topicos" data-goto="topicos" aria-label="Rolar para os tópicos principais">' + ICON.down + '</a>' +
      '</section>' +

      '<section class="topics" id="topicos" aria-labelledby="t-title"><div class="wrap">' +
        '<header class="sec-head reveal"><p class="eyebrow">Conteúdo</p><h2 id="t-title">Tópicos principais</h2></header>' +
        '<article class="feat reveal" aria-labelledby="f-title">' +
          '<div class="feat-main">' +
            '<h3 id="f-title"><a href="#/4">' + esc(feat.titulo) + '</a></h3>' +
            '<p>' + esc(feat.descricao) + '</p>' +
            '<a class="btn btn-light" href="#/4">Abrir a seção ' + ICON.arrow + '</a></div>' +
          '<ol class="feat-list">' + feat.itens.map(function (it) {
            return '<li><a href="#/' + it.id + '"><span class="fl-t"><strong>' + esc(it.titulo) + '</strong><span>' + esc(it.escopo) + '</span></span><span class="fl-go" aria-hidden="true">' + ICON.arrow + '</span></a></li>';
          }).join('') + '</ol>' +
        '</article>' +
        '<div class="cards">' + others.map(function (sec) {
        return '<article class="card reveal" data-tone="' + sec.id + '">' +
          '<a class="card-head" href="#/' + sec.id + '">' +
         '<h3>' + esc(sec.titulo) + '</h3>' +
         '<span class="card-go" aria-hidden="true">' + ICON.arrow + '</span>' +
          '</a>' +
          '<p class="card-d">' + esc(sec.descricao) + '</p>' +
         '<div class="card-subs"><ul>' + sec.itens.map(function (it, k) { 
         return '<li style="--k:' + k + '"><a href="#/' + it.id + '"><span class="sub-t">' + esc(it.titulo) + '</span><span class="sub-go" aria-hidden="true">' + ICON.arrow + '</span></a></li>'; 
         }).join('') + '</ul></div></article>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="search-sec" id="busca" aria-labelledby="b-title"><div class="wrap narrow">' +
        '<header class="reveal"><h2 id="b-title">Encontre um subtópico</h2>' +
          '<p>Digite qualquer termo, como um sintoma, um nutriente, um medicamento ou uma conduta, e veja em quais subtópicos ele aparece.</p></header>' +
        '<div class="search-big reveal" role="search"><label class="sr" for="q-home">Buscar subtópicos</label><span class="s-ic">' + ICON.search + '</span>' +
          '<input id="q-home" type="search" role="combobox" aria-expanded="false" aria-controls="res-home" aria-autocomplete="list" autocomplete="off" placeholder="Ex.: enjoo, proteína, tirzepatida, constipação" /></div>' +
        '<div class="chips reveal" id="chips" aria-label="Sugestões de busca"><span>Sugestões:</span>' + SUGESTOES.map(function (s) { return '<button type="button" class="chip" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' +
        '<ul class="results results-inline" id="res-home" role="listbox" aria-label="Resultados da busca" aria-live="polite"></ul>' +
      '</div></section>';

    stagger(main, '.card', 70);
    // busca
    var qh = $('#q-home'), rh = $('#res-home');
    var S1 = attachSearch(qh, rh, { max: 8, onState: function (st) { $('#chips').classList.toggle('is-hidden', st !== 'empty'); } });
    $('#chips').addEventListener('click', function (ev) {
      var c = ev.target.closest('[data-q]'); if (!c) return; qh.value = c.getAttribute('data-q'); S1.render(); qh.focus({ preventScroll: true });
    });
    initScene();
    document.title = C.titulo + ' · ' + C.subtitulo;
  }

  function docShell(current, inner, toc) {
    var tocBlock = toc && toc.length ? '<aside class="toc" aria-label="Nesta página"><p class="toc-h">Nesta página</p><ul>' + toc.map(function (t) {
      return '<li><a href="#/' + current.id + '" data-goto="' + t[0] + '">' + esc(t[1]) + '</a></li>'; }).join('') + '</ul></aside>' : '';
    return '<div class="doc"><aside class="side" id="side">' + treeHTML(current) + '</aside><div class="art-wrap">' + inner + '</div>' + tocBlock + '</div>';
  }
  function tocInline(current, toc) {
    return '<nav class="toc-inline" aria-label="Nesta página"><span>Nesta página</span>' + toc.map(function (t) {
      return '<a href="#/' + current.id + '" data-goto="' + t[0] + '">' + esc(t[1]) + '</a>'; }).join('') + '</nav>';
  }
  function pageNav(prev, next, prevLab, nextLab) {
    function card(it, dir, lab) {
      if (!it) return '<span class="pn-empty"></span>';
      return '<a class="pn pn-' + dir + '" href="#/' + it.id + '"><span class="pn-l">' + (dir === 'prev' ? ICON.arrowL : '') + lab + (dir === 'next' ? ICON.arrow : '') + '</span>' +
        '<span class="pn-t"> ' + esc(it.titulo) + '</span>' +
        (it.secao ? '<span class="pn-s">' + esc(it.secao.titulo) + '</span>' : '') + '</a>';
    }
    return '<nav class="pagenav" aria-label="Navegação entre páginas">' + card(prev, 'prev', prevLab || 'Anterior') + card(next, 'next', nextLab || 'Próximo') + '</nav>';
  }

  function pageSub(it) {
    var sec = it.secao, i = subs.indexOf(it), prev = subs[i - 1], next = subs[i + 1], draft = C.modoRascunho;
    var cit = citarPagina(it);
    var hasPontos = it.pontos.length > 0, hasCorpo = it.corpo.length > 0, hasLac = it.lacunas.length || it.divergencias.length;
    var toc = [];
    if (hasPontos || draft) toc.push(['pontos', 'Pontos-chave']);
    if (it.figura) toc.push(['figura', 'Ilustração']);
    if (it.quadro) toc.push([it.quadro.id, 'Quadro-síntese']);   // <— nova linha
    if (hasCorpo || draft) toc.push(['conteudo', 'Conteúdo']);
    if (hasLac || draft) toc.push(['lacunas', 'Lacunas e divergências']);
    if (it.ver.length) toc.push(['ver', 'Veja também']);
    if (it.refs.length || draft) toc.push(['refs', 'Referências da página']);
    toc.push(['citar', 'Como citar']);

    var html = breadcrumb([['Início', '#/'], [sec.id + ' ' + sec.titulo, '#/' + sec.id], [it.id + ' ' + it.titulo, '#/' + it.id]]) +
      '<article class="art' + (sec.destaque ? ' is-feat' : '') + '">' +
      '<header class="art-head reveal"><h1><span class="h-num">' + it.id + '</span>' + esc(it.titulo) + '</h1><p class="lead">' + esc(it.escopo) + '</p>' +
      (draft && !hasPontos ? '<p class="draft-note">Página em elaboração: a estrutura está pronta e os achados serão inseridos a partir da extração de dados do trabalho.</p>' : '') + '</header>' +
      tocInline(it, toc);

    if (hasPontos || draft) {
      html += '<section class="blk keypoints reveal" id="pontos" aria-labelledby="pontos-t"><h2 id="pontos-t">Pontos-chave</h2>' +
        (hasPontos ? '<ul>' + it.pontos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : pending('A preencher: de três a cinco frases curtas com os achados principais, cada uma com a sua fonte.')) + '</section>';
    }
    html += figureHTML(it.figura, 'figura');
    html += quadroHTML(it.quadro);
    if (hasCorpo || draft) {
      html += '<section class="blk prose reveal" id="conteudo" aria-labelledby="conteudo-t"><h2 id="conteudo-t">Conteúdo</h2>' +
        (hasCorpo ? it.corpo.map(function (b) { return (b.titulo ? '<h3>' + esc(b.titulo) + '</h3>' : '') + b.paragrafos.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }).join('')
          : pending('A preencher com a síntese dos achados deste subtópico. Evite repetir o que já está em outra página: use o “Veja também”.')) + '</section>';
    }
    if (hasLac || draft) {
      html += '<section class="blk gaps reveal" id="lacunas" aria-labelledby="lacunas-t"><h2 id="lacunas-t">Lacunas e divergências da literatura</h2>' +
        (hasLac ? '<div class="gaps-grid">' +
          '<div><h3>Lacunas</h3>' + (it.lacunas.length ? '<ul>' + it.lacunas.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '<p class="muted">Nenhuma lacuna registrada.</p>') + '</div>' +
          '<div><h3>Divergências</h3>' + (it.divergencias.length ? '<ul>' + it.divergencias.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '<p class="muted">Nenhuma divergência registrada.</p>') + '</div></div>'
          : pending('A preencher: o que a literatura ainda não responde e onde os estudos discordam.')) + '</section>';
    }
    if (it.ver.length) {
      html += '<section class="blk see reveal" id="ver" aria-labelledby="ver-t"><h2 id="ver-t">Veja também</h2><ul class="see-l">' + it.ver.map(function (v) {
        var t = subById[v[0]]; if (!t) return '';
        return '<li><a href="#/' + t.id + '"><span class="see-n">' + t.id + '</span><span class="see-t"><strong>' + esc(t.titulo) + '</strong><span>' + esc(v[1]) + '</span></span>' + ICON.arrow + '</a></li>';
      }).join('') + '</ul></section>';
    }
    if (it.refs.length || draft) {
      html += '<section class="blk refs reveal" id="refs" aria-labelledby="refs-t"><h2 id="refs-t">Referências da página</h2>' +
        (it.refs.length ? '<ol class="ref-l">' + it.refs.map(function (id) { var r = refById[id]; return r ? '<li value="' + refPos[id] + '">' + refABNT(r).html + '</li>' : ''; }).join('') + '</ol>' : pending('Nenhuma referência vinculada a esta página ainda.')) + '</section>';
    }
    html += '<section class="blk cite reveal" id="citar" aria-labelledby="citar-t"><h2 id="citar-t">Como citar</h2><p class="cite-t" id="cite-p">' + cit.html + '</p>' +
      '<button type="button" class="btn-copy" data-copy="cite-p">' + ICON.copy + '<span>Copiar citação</span></button></section>';
    html += pageNav(prev, next, 'Anterior', 'Próximo') + '</article>';

    main.innerHTML = docShell(it, html, toc);
    document.title = it.id + ' ' + it.titulo + ' · ' + C.titulo;
    bindTree(main); bindCopy(main); stagger(main, '.art-head,.blk,.fig', 40);
  }

  function pageSec(sec) {
    var i = S.secoes.indexOf(sec), prev = S.secoes[i - 1], next = S.secoes[i + 1];
    function sPN(x) { return x ? { id: x.id, titulo: x.titulo, secao: null } : null; }
    var toc = [];
if (sec.figura) toc.push(['figura', 'Mapa de leitura']);
if (sec.quadro) toc.push([sec.quadro.id, 'Quadro-síntese']);
toc.push(['subs', 'Subtópicos']);
    var html = breadcrumb([['Início', '#/'], [sec.id + ' ' + sec.titulo, '#/' + sec.id]]) +
      '<article class="art' + (sec.destaque ? ' is-feat' : '') + '">' +
      '<header class="art-head reveal"><h1><span class="h-num">' + sec.id + '</span>' + esc(sec.titulo) + '</h1><p class="lead">' + esc(sec.descricao) + '</p></header>' +
      figureHTML(sec.figura, 'figura') +
      quadroHTML(sec.quadro) +
      '<section class="blk reveal" id="subs" aria-labelledby="subs-t"><h2 id="subs-t">Subtópicos desta seção</h2><ul class="sublist">' +
      sec.itens.map(function (it) { return '<li><a href="#/' + it.id + '"><span class="see-n">' + it.id + '</span><span class="see-t"><strong>' + esc(it.titulo) + '</strong><span>' + esc(it.escopo) + '</span></span>' + ICON.arrow + '</a></li>'; }).join('') +
      '</ul></section>' + pageNav(sPN(prev), sPN(next), 'Seção anterior', 'Próxima seção') + '</article>';
    var cur = { id: sec.id, titulo: sec.titulo };
    main.innerHTML = docShell(cur, html, toc);
    document.title = sec.id + ' ' + sec.titulo + ' · ' + C.titulo;
    bindTree(main); stagger(main, '.art-head,.blk,.fig', 40);
  }

  function pageRefs() {
    var html = '<div class="wrap narrow page">' + breadcrumb([['Início', '#/'], ['Referências', '#/referencias']]) +
      '<header class="art-head reveal"><h1>Referências</h1><p class="lead">Fontes usadas nas páginas do site, em ABNT, com a indicação de onde cada uma é citada.</p></header>' +
      '<ol class="ref-l ref-full reveal">' + S.referencias.map(function (r) {
        var x = refABNT(r);
        return '<li id="ref-' + esc(r.id) + '"><p>' + x.html + '</p>' +
          (r.nota ? '<p class="ref-note">' + esc(r.nota) + '</p>' : '') +
          '<p class="ref-in">' + (r.citadaEm.length ? 'Citada em: ' + r.citadaEm.map(function (id) { return '<a href="#/' + id + '">' + id + '</a>'; }).join(', ') : 'Ainda não vinculada a uma página.') + '</p></li>';
      }).join('') + '</ol></div>';
    main.innerHTML = html; document.title = 'Referências · ' + C.titulo;
  }

  function pageSobre() {
    main.innerHTML = '<div class="wrap narrow page">' + breadcrumb([['Início', '#/'], ['Sobre', '#/sobre']]) +
      '<header class="art-head reveal"><h1>Sobre o projeto</h1><p class="lead">Um produto técnico do Trabalho de Conclusão de Curso em Nutrição, pensado para a rotina de quem atende usuários de agonistas de GLP-1 e GIP.</p></header>' +
      '<section class="blk prose reveal"><h2>O que é</h2><p>Este site organiza, em cinco seções, o que a literatura revisada diz sobre o manejo nutricional de adultos em uso de liraglutida, semaglutida e tirzepatida para o tratamento da obesidade. A terapia nutricional é a seção central.</p></section>' +
      '<section class="blk prose reveal"><h2>Autoria</h2><p>' + esc(C.autorNome) + ', estudante de Nutrição do ' + esc(C.instituicao) + ', em ' + esc(C.local) + '. Toda a autoria do conteúdo é da autora.</p>' +
      '<p>Orientação acadêmica: ' + esc(C.orientacao) + '.</p></section>' +
      '<section class="blk prose reveal"><h2>Contato</h2><p>' + esc(C.contato) + '</p></section></div>';
    document.title = 'Sobre · ' + C.titulo;
  }

    function pageMetodo() {
    main.innerHTML = '<div class="wrap narrow page">' + 
      breadcrumb([['Início', '#/'], ['Metodologia', '#/metodologia']]) +
      
      '<header class="art-head reveal"><h1>Metodologia</h1><p class="lead">Como o conteúdo foi levantado, selecionado e organizado para a construção deste website.</p></header>' +
      
      '<section class="blk prose reveal"><h2>Tipo de estudo</h2>' +
      '<p>Este trabalho caracteriza-se como uma pesquisa de natureza aplicada, de abordagem qualitativa e caráter exploratório. O objetivo foi reunir, analisar e sistematizar evidências científicas sobre a terapia nutricional de usuários de agonistas dos receptores de GLP-1 e GIP no tratamento da obesidade, a fim de subsidiar a criação deste website, direcionado a nutricionistas e profissionais da saúde.</p></section>' +
      
      '<section class="blk prose reveal"><h2>Seleção das fontes</h2>' +
      '<p>O levantamento bibliográfico foi realizado nas bases de dados PubMed, Research, Society and Development e no portal MDPI. Os descritores combinaram o eixo farmacológico (<em>GLP-1 receptor agonists</em>, <em>GIP/GLP-1 dual agonists</em>, <em>semaglutide</em>, <em>liraglutide</em>, <em>tirzepatide</em>), termos de nutrição (<em>nutrition</em>, <em>nutritional support</em>, <em>dietitian</em>) e a patologia (<em>obesity</em>).</p>' +
      '<p>Foram consideradas publicações entre 2021 e agosto de 2026, nos idiomas português, inglês e espanhol. A triagem ocorreu em duas etapas: leitura de títulos e resumos, seguida de leitura do texto completo. Foram incluídos consensos institucionais, revisões sistemáticas, meta-análises, ensaios clínicos randomizados, estudos observacionais e revisões de literatura. Foram excluídas publicações duplicadas, sem relação direta com o escopo, ou com caráter predominantemente comercial e sem fundamentação científica robusta.</p>' +
      '<p>Após a triagem, 21 estudos foram incluídos e suas informações foram categorizadas em cinco eixos temáticos principais: 1) Agonistas de GLP-1 e GIP; 2) Avaliação nutricional; 3) Composição corporal e massa muscular; 4) Terapia nutricional; e 5) Sintomas gastrointestinais.</p></section>' +
      
      '<section class="blk prose reveal"><h2>Extração e organização do conteúdo</h2>' +
      '<p>De cada estudo aceito, foram extraídos dados de identificação, delineamento, amostra e achados. Cada achado foi classificado em uma única seção do site, de acordo com o desfecho a que se refere. Para evitar repetições, informações que transitam entre diferentes eixos aparecem em uma página principal e são referenciadas nas demais por meio de links cruzados (recurso "Veja também").</p>' +
      '<p>As metas, condutas e recomendações descritas ao longo das páginas estão estritamente atreladas às fontes originais. As lacunas e divergências da literatura também foram registradas de forma transparente ao final de cada subtópico.</p></section>' +
      
      '<section class="blk prose reveal"><h2>Desenvolvimento do website</h2>' +
      '<p>A implementação foi realizada com as linguagens HTML5 (estrutura), CSS3 (aparência e responsividade) e JavaScript (interatividade), elaboradas no Visual Studio Code. As ilustrações foram produzidas na plataforma Canva.</p>' +
      '<p>Após o desenvolvimento, o site passou por uma etapa de verificação para assegurar o funcionamento adequado. Foram checados os links internos e externos, a navegação, a responsividade em diferentes telas, a acessibilidade dos elementos interativos e a consistência entre o conteúdo apresentado e as fontes científicas utilizadas.</p></section>' +
      
      '<section class="blk prose reveal"><h2>Uso de Inteligência Artificial</h2>' +
      '<p>Plataformas de inteligência artificial (Claude e DeepSeek) foram utilizadas como ferramentas de apoio, exclusivamente para revisão textual, formatação técnica e auxílio na correção de erros de código não solucionáveis de forma autônoma. Todas as soluções e textos gerados foram posteriormente revisados e validados pela autora.</p></section>' +
      
      '<section class="blk prose reveal"><h2>Limitações</h2>' +
      '<p>A maior parte da evidência científica reunida para compor este material consiste em revisões narrativas, consensos e estudos observacionais, e não em ensaios clínicos primários. Além disso, a escassa participação de profissionais de nutrição nos ensaios clínicos originais limita a consolidação de protocolos específicos e ferramentas de triagem validadas exclusivamente para usuários de incretinomiméticos.</p></section>' +
      
      '</div>';
    document.title = 'Metodologia · ' + C.titulo;
  }

  function page404() {
    main.innerHTML = '<div class="wrap narrow page"><header class="art-head"><h1>Página não encontrada</h1><p class="lead">O endereço não corresponde a nenhum tópico.</p></header><p><a class="btn btn-solid" href="#/">Voltar ao início ' + ICON.arrow + '</a></p></div>';
    document.title = 'Página não encontrada · ' + C.titulo;
  }

  /* ---------------------------------------------------------------
     Rolagem: ir para âncora e destacar a seção atual do índice
     --------------------------------------------------------------- */
  function goto(id) {
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-goto]');
    if (a) { ev.preventDefault(); goto(a.getAttribute('data-goto')); }
  });
  var spyTick = false;
  function spy() {
    var links = $$('.toc a[data-goto]'); if (!links.length) return;
    var cur = null, y = 140;
    links.forEach(function (l) {
      var el = document.getElementById(l.getAttribute('data-goto'));
      if (el && el.getBoundingClientRect().top <= y) cur = l;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = links[links.length - 1];
    links.forEach(function (l) { l.classList.toggle('is-current', l === cur); if (l === cur) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () {
    hdr.classList.toggle('is-scrolled', window.scrollY > 8);
    if (!spyTick) { spyTick = true; requestAnimationFrame(function () { spy(); spyTick = false; }); }
  }, { passive: true });

  /* ---------------------------------------------------------------
     Roteador (hash)
     --------------------------------------------------------------- */
  function setNav(key) {
    $$('.nav a[data-nav]', hdr).forEach(function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('is-current', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    if (hdr._closeMega) hdr._closeMega();
    if (drawer.classList.contains('is-open')) { drawer.classList.remove('is-open'); ov.classList.remove('is-open'); ov.hidden = true; drawer.setAttribute('aria-hidden', 'true'); root.classList.remove('no-scroll'); $('.burger', hdr).setAttribute('aria-expanded', 'false'); }
    var current = null, key = null;
    if (h === '' ) { pageHome(); key = 'home'; }
    else if (h === 'referencias') { pageRefs(); key = 'referencias'; }
    else if (h === 'sobre') { pageSobre(); key = 'sobre'; }
    else if (h === 'metodologia') { pageMetodo(); }
    else if (subById[h]) { current = subById[h]; pageSub(current); }
    else if (secById[h]) { current = { id: secById[h].id, titulo: secById[h].titulo }; pageSec(secById[h]); }
    else if (/^(topicos|busca|abertura)$/.test(h)) { // âncoras da página inicial usadas como rota
      pageHome(); setNav('home'); buildDrawer(null); setupReveal(); setTimeout(function () { goto(h); }, 40); return;
    } else page404();
    setNav(key);
    buildDrawer(current);
    window.scrollTo(0, 0);
    setupReveal(); spy();
    main.focus({ preventScroll: true });
  }

  buildHeader();
  buildFooter();
  bindCopy($('#foot'));
  window.addEventListener('hashchange', route);
  route();
  hdr.classList.toggle('is-scrolled', window.scrollY > 8);
})();
