(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  $('print').addEventListener('click', () => print());

  // hero stack leans towards the pointer
  const hero = $('top'), stack = $('stack');
  if (!calm && matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    stack.style.setProperty('--rz', (-38 + x * 18) + 'deg'); stack.style.setProperty('--rx', (58 - y * 12) + 'deg');
  });
  hero.addEventListener('pointerleave', () => { stack.style.removeProperty('--rz'); stack.style.removeProperty('--rx'); });

  // the overlap chart draws itself when it arrives
  const g = $('gantt');
  if (!calm && 'IntersectionObserver' in window) new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { g.classList.add('in'); io.disconnect(); } }), { threshold: .4 }).observe(g);
  else g.classList.add('in');

  if (calm) return;                                   // reduced motion: the plain list is the whole story

  // ---- the tour: four constellations, read from the plain list so there is one source of truth ----
  const sec = $('tour'), pin = $('pin'), intro = null;
  const COL = { contest: '#ff8f9c', work: '#ffd76a', project: '#7ef0c4', learn: '#8ab4ff' };
  const cats = [...$('groups').children].map(el => ({ id: el.dataset.cat, name: el.dataset.name, blurb: el.querySelector('.blurb').textContent, col: COL[el.dataset.cat], short: { contest: 'Competition', work: 'Experience', project: 'Projects', learn: 'Study' }[el.dataset.cat], rows: [...el.querySelectorAll('li')].map(li => li.innerHTML) }));
  const C = cats.length, TOTAL = cats.reduce((a, c) => a + c.rows.length, 0);
  const lerp = (a, b, t) => a + (b - a) * t, ease = u => u * u * (3 - 2 * u);
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const TR = .28, TR0 = .1, ZO = .9, FH = 1.4, TW = C + ZO + FH, UNIT = 120;
  const tr = j => j ? TR : TR0;

  function map(p) {
    const a = p * TW;
    if (a < C) {
      const j = Math.floor(a), f = a - j, t = tr(j);
      if (f < t) { const u = ease(f / t); return { from: Math.max(j - 1, 0), to: j, u: j ? u : 0, fly: j > 0, card: -1, cur: -1, done: j, z: 0 }; }
      return { from: j, to: j, u: 0, card: j, cur: j, done: j, z: 0 };
    }
    const c = a - C;
    if (c < ZO) return { from: C - 1, to: C - 1, u: 0, card: -1, cur: -1, done: C, z: ease(c / ZO) };
    return { from: C - 1, to: C - 1, u: 0, card: 'final', cur: -1, done: C, z: 1 };
  }

  let S = null;
  function build() {
    if (S) pin.innerHTML = '';
    const vw = pin.clientWidth, vh = pin.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), phone = vw < 700;
    const ax = phone ? vw * .5 : vw * .73, ay = phone ? vh * .27 : vh * .55, k = phone ? .32 : 1, r = rng(9);
    const CEN = [[0, 0], [1500, -140], [1380, 1250], [-160, 1130]].map(c => [c[0] * k, c[1] * k]);
    const cl = cats.map((c, j) => { const n = c.rows.length, rad = (n === 6 ? 260 : n === 4 ? 220 : 190) * k, a0 = [-1.9, -1.2, -.6, -2.4][j]; return { c: CEN[j], rad, pts: c.rows.map((_, i) => { const th = a0 + i * Math.PI * 2 / n; return [CEN[j][0] + Math.cos(th) * rad + (r() - .5) * 26 * k, CEN[j][1] + Math.sin(th) * rad + (r() - .5) * 26 * k]; }) }; });
    const all = cl.flatMap(c => c.pts), bx0 = Math.min(...all.map(p => p[0])), bx1 = Math.max(...all.map(p => p[0])), by0 = Math.min(...all.map(p => p[1])), by1 = Math.max(...all.map(p => p[1]));
    const mid = [(bx0 + bx1) / 2, (by0 + by1) / 2];
    const fit = phone ? { cx: vw * .5, cy: vh * .31, w: vw * .84, h: vh * .26 } : { cx: vw * .72, cy: vh * .56, w: vw * .5, h: vh * .66 };
    const sFit = Math.min(fit.w / (bx1 - bx0 + 160 * k), fit.h / (by1 - by0 + 220 * k));
    let h = '<div class="stage"><canvas id="cv" aria-hidden="true"></canvas>';
    h += `<div class="hud"><div class="pills" role="group" aria-label="Jump to a group">${cats.map((c, j) => `<button type="button" class="pill" data-j="${j}" style="--c:${c.col}" aria-label="${c.name}"><i></i><span><span class="long">${c.name}</span><span class="short">${c.short}</span></span></button>`).join('')}</div><a class="skiptour" href="#list"><span class="long">Skip the tour</span><span class="short">Skip</span> ↓</a></div>`;
    h += '<div class="panel" id="panel" aria-hidden="true"></div><div class="rail"><i id="railfill"></i></div></div>';
    pin.innerHTML = h;
    const cv = $('cv'); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); cv.style.width = vw + 'px'; cv.style.height = vh + 'px';
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rr = rng(21), BG = [{ n: 90, f: .08, r: .8, a: .5 }, { n: 70, f: .2, r: 1.2, a: .7 }, { n: 40, f: .42, r: 1.9, a: .9 }].map(L => Object.assign(L, { d: Array.from({ length: L.n }, () => [rr(), rr()]) }));
    S = { vw, vh, ax, ay, k, cl, mid, sFit, fit, phone, ctx, BG, pills: [...pin.querySelectorAll('.pill')], rail: $('railfill'), panel: $('panel'), holdT: new Array(C).fill(0), on: -9, shown: -2, timer: 0 };
    S.pills.forEach(b => b.addEventListener('click', () => jump(+b.dataset.j)));
  }

  function draw(m, now) {
    const s = S, c = s.ctx, cl = s.cl;
    const cx0 = lerp(cl[m.from].c[0], cl[m.to].c[0], m.u), cy0 = lerp(cl[m.from].c[1], cl[m.to].c[1], m.u);
    const sc0 = 1 - (m.fly ? .16 * Math.sin(Math.PI * m.u) : 0);
    const camX = lerp(cx0, s.mid[0], m.z), camY = lerp(cy0, s.mid[1], m.z), sc = lerp(sc0, s.sFit, m.z);
    const ox = lerp(s.ax, s.fit.cx, m.z), oy = lerp(s.ay, s.fit.cy, m.z);
    const X = w => ox + (w[0] - camX) * sc, Y = w => oy + (w[1] - camY) * sc;
    c.clearRect(0, 0, s.vw, s.vh);
    for (const L of s.BG) {
      c.fillStyle = `rgba(214,224,255,${L.a})`; const px = camX * L.f, py = camY * L.f;
      for (const d of L.d) { const x = (((d[0] * s.vw - px) % s.vw) + s.vw) % s.vw, y = (((d[1] * s.vh - py) % s.vh) + s.vh) % s.vh; c.fillRect(x, y, L.r * 1.6, L.r * 1.6); }
    }
    let busy = false; c.lineCap = 'round';
    if (m.z > .01) {
      c.globalAlpha = m.z; c.setLineDash([3, 9]); c.lineWidth = 1.5; c.strokeStyle = 'rgba(214,224,255,.3)';
      c.beginPath(); for (const g of cl) { c.moveTo(X(g.c), Y(g.c)); c.lineTo(X(s.mid), Y(s.mid)); } c.stroke(); c.setLineDash([]);
      c.beginPath(); c.arc(X(s.mid), Y(s.mid), 9, 0, 6.2832); c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke(); c.globalAlpha = 1;
    }
    cl.forEach((g, j) => {
      const n = g.pts.length, hs = s.holdT[j];
      const lit = j < m.done ? n : j === m.cur && hs ? clamp(Math.floor((now - hs - 120) / 130) + 1, 0, n) : 0;
      if (j === m.cur && lit < n) busy = true;
      c.lineWidth = 1.5; c.setLineDash([3, 8]); c.strokeStyle = 'rgba(214,224,255,.22)';
      c.beginPath(); g.pts.forEach((p, i) => i ? c.lineTo(X(p), Y(p)) : c.moveTo(X(p), Y(p))); c.stroke(); c.setLineDash([]);
      if (lit > 1) { c.lineWidth = 2; c.strokeStyle = 'rgba(214,224,255,.6)'; c.beginPath(); for (let i = 0; i < lit; i++) i ? c.lineTo(X(g.pts[i]), Y(g.pts[i])) : c.moveTo(X(g.pts[0]), Y(g.pts[0])); c.stroke(); }
      g.pts.forEach((p, i) => {
        const x = X(p), y = Y(p), on = i < lit;
        c.beginPath(); c.arc(x, y, on ? 7 : 4, 0, 6.2832);
        if (on) { c.fillStyle = cats[j].col; c.fill(); } else { c.strokeStyle = 'rgba(214,224,255,.45)'; c.lineWidth = 1.5; c.stroke(); }
        if (on && j === m.cur) { const age = now - (hs + 120 + i * 130); if (age < 700) { busy = true; const u = clamp(age / 700); c.beginPath(); c.arc(x, y, 8 + 36 * u, 0, 6.2832); c.lineWidth = 2; c.strokeStyle = cats[j].col + Math.round((1 - u) * 200).toString(16).padStart(2, '0'); c.stroke(); } }
        if (on && m.z < .5) { const dx = p[0] - g.c[0], dy = p[1] - g.c[1], d = Math.hypot(dx, dy) || 1; c.font = '800 13px "Red Hat Display", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(i + 1, x + dx / d * 20, y + dy / d * 20); }
      });
      if (m.z > .85) { c.globalAlpha = (m.z - .85) / .15; c.font = '800 15px "Red Hat Display", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff'; c.fillText(cats[j].name, X(g.c), Y([0, g.c[1] - g.rad]) - 22); c.globalAlpha = 1; }
    });
    if (m.z > .85) { c.globalAlpha = (m.z - .85) / .15; c.font = '800 13px "Red Hat Display", sans-serif'; c.textAlign = 'center'; c.fillStyle = '#d9e0ff'; c.fillText('Next: your team', X(s.mid), Y(s.mid) + 38); c.globalAlpha = 1; }
    return busy;
  }

  function render(p, now) {
    const s = S, m = map(p), busy = draw(m, now);
    const on = m.cur >= 0 ? m.cur : m.fly ? m.to : m.done >= C ? -1 : 0;
    if (on !== s.on) { s.on = on; s.pills.forEach((b, j) => b.classList.toggle('on', j === on)); }
    s.rail.style.transform = `scaleX(${p.toFixed(4)})`;
    setCard(m.card);
    return busy;
  }

  function setCard(k) {
    const s = S; if (k === s.shown) return; s.shown = k; clearTimeout(s.timer); s.holdT.fill(0);
    s.panel.classList.remove('show');
    if (k === -1) return;
    s.timer = setTimeout(() => {
      if (k === 'final') s.panel.innerHTML = `<span class="tag">The whole sky</span><h2>${C} groups, ${TOTAL} points.</h2><p class="close">Competition, job experience, projects, and study, each joined into its own constellation. The open point in the middle is the next opportunity.</p><ul class="key">${cats.map(e => `<li style="--c:${e.col}">${e.name}</li>`).join('')}</ul><a class="btn" href="#contact" tabindex="-1">Let’s talk</a>`;
      else { const g = cats[k]; s.panel.innerHTML = `<span class="tag" style="--c:${g.col}">Group ${k + 1} of ${C}</span><h2>${g.name}</h2><p class="blurb">${g.blurb}</p><ol class="rows" style="--c:${g.col}">${g.rows.map((r, i) => `<li style="--i:${i};--n:'${i + 1}'">${r}</li>`).join('')}</ol>`; s.holdT[k] = performance.now(); kick(); }
      s.panel.querySelectorAll('a').forEach(a => a.tabIndex = -1); s.panel.classList.add('show');
    }, 220);
  }

  let cur = 0, target = 0, raf = 0;
  function progress() { const r = sec.getBoundingClientRect(); return clamp(-r.top / Math.max(r.height - innerHeight, 1)); }
  function loop(now) { raf = 0; const dd = target - cur; cur = Math.abs(dd) < .0002 ? target : cur + dd * .16; const busy = render(cur, now); if (cur !== target || busy) raf = requestAnimationFrame(loop); }
  function kick() { target = progress(); if (!raf) raf = requestAnimationFrame(loop); }
  // jump straight to a group (from the hero stack or the pills in the tour)
  function jump(j) {
    const top = sec.getBoundingClientRect().top + scrollY, span = sec.offsetHeight - innerHeight, a = j + (tr(j) + 1) / 2;
    scrollTo({ top: top + span * (a / TW) + 2, behavior: 'auto' });
  }
  function start() {
    sec.classList.add('live'); document.body.classList.add('has-tour'); document.querySelector('.tourlink').hidden = false;
    sec.style.height = `calc(${Math.round(TW * UNIT) + 100}svh)`;
    build(); cur = target = progress(); S.shown = -2; render(cur, performance.now());
  }
  start();
  document.querySelectorAll('.slab').forEach(a => a.addEventListener('click', e => { e.preventDefault(); jump(+a.dataset.j); }));
  addEventListener('scroll', kick, { passive: true });
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); cur = target = progress(); render(cur, performance.now()); }, 200); });
})();
