(() => {
  'use strict';

  const body = document.body;
  if (!body.matches('body.edition-b[data-rg="gd"]')) return;

  const stage = document.querySelector('.hero.full7 .pics');
  const rings = stage && stage.querySelector('svg.rings');
  if (!stage || !rings) return;

  const scheme = Math.max(1, Math.min(7, Number(body.dataset.gd) || 1));
  const canvas = document.createElement('canvas');
  canvas.className = 'gd79-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  rings.insertAdjacentElement('afterend', canvas);

  const ctx = canvas.getContext('2d', { alpha: true });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1101px)');
  let inView = true;
  let timer = 0;
  let elapsed = 0;
  let last = 0;
  let cssWidth = 0;
  let cssHeight = 0;

  const TAU = Math.PI * 2;
  const radii = [280, 215, 150];
  const gold = { r: 255, g: 211, b: 113 };

  function resize() {
    const rect = stage.getBoundingClientRect();
    cssWidth = Math.max(1, rect.width);
    cssHeight = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    draw(reduced.matches ? 7.25 : elapsed);
  }

  function setupSpace() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sx = canvas.width / 600;
    const sy = canvas.height / 600;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.globalCompositeOperation = 'screen';
  }

  function pointOn(r, angle) {
    return { x: 300 + Math.cos(angle) * r, y: 300 + Math.sin(angle) * r };
  }

  function glowDot(x, y, radius, strength = 1, warmth = 0) {
    const s = Math.max(.08, strength);
    const halo = radius * (4.7 + warmth);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, halo);
    grad.addColorStop(0, `rgba(255,250,222,${Math.min(1, .95 * s)})`);
    grad.addColorStop(.16, `rgba(255,215,122,${Math.min(.95, .84 * s)})`);
    grad.addColorStop(.42, `rgba(246,195,90,${.38 * s})`);
    grad.addColorStop(1, 'rgba(246,195,90,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, halo, 0, TAU);
    ctx.fill();

    ctx.fillStyle = `rgba(255,245,205,${Math.min(1, .9 * s)})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(${gold.r},${gold.g},${gold.b},${Math.min(1, .9 * s)})`;
    ctx.beginPath();
    ctx.arc(x, y, radius * .64, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(255,255,242,${Math.min(1, s)})`;
    ctx.beginPath();
    ctx.arc(x - radius * .2, y - radius * .22, radius * .26, 0, TAU);
    ctx.fill();
  }

  const orbiters = [
    { ring: 0, phase: .03, period: 38, dir: 1, size: 7.2 },
    { ring: 0, phase: .39, period: 38, dir: 1, size: 6.1 },
    { ring: 0, phase: .73, period: 38, dir: 1, size: 6.7 },
    { ring: 1, phase: .17, period: 29, dir: -1, size: 7.5 },
    { ring: 1, phase: .55, period: 29, dir: -1, size: 6.3 },
    { ring: 1, phase: .86, period: 29, dir: -1, size: 6.8 },
    { ring: 2, phase: .31, period: 24, dir: 1, size: 7.8 },
    { ring: 2, phase: .78, period: 24, dir: 1, size: 6.4 }
  ];

  function drawOrbits(t) {
    const positions = orbiters.map(o => {
      const angle = TAU * (o.phase + o.dir * t / o.period) - Math.PI / 2;
      return { ...pointOn(radii[o.ring], angle), angle, o };
    });

    positions.forEach((p, i) => {
      let near = 0;
      positions.forEach((q, j) => {
        if (i === j) return;
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 56) near = Math.max(near, 1 - d / 56);
      });
      for (let k = 4; k >= 1; k--) {
        const a = p.angle - p.o.dir * k * .027;
        const tail = pointOn(radii[p.o.ring], a);
        glowDot(tail.x, tail.y, p.o.size * (.38 + (4 - k) * .08), .075 + k * .018);
      }
      glowDot(p.x, p.y, p.o.size, .86 + near * .38, .25);
    });
  }

  const fireflies = Array.from({ length: 10 }, (_, i) => ({
    angle: i / 10 * TAU + (i % 3) * .19,
    radius: [164, 205, 248, 273, 224][i % 5],
    size: [6.5, 7.4, 6.1, 7.8][i % 4],
    drift: (i % 2 ? -1 : 1) * (.011 + (i % 4) * .0017),
    phase: i * 1.47
  }));

  function drawFireflies(t) {
    fireflies.forEach((f, i) => {
      const angle = f.angle + t * f.drift + Math.sin(t * .17 + f.phase) * .075;
      const radius = f.radius + Math.sin(t * .23 + f.phase * 1.7) * 15 + Math.sin(t * .09 + i) * 8;
      const p = pointOn(radius, angle);
      const pulse = .66 + .26 * (Math.sin(t * (.62 + (i % 3) * .08) + f.phase) * .5 + .5);
      glowDot(p.x, p.y, f.size * (.92 + pulse * .08), pulse, .75);
    });
  }

  const relays = Array.from({ length: 7 }, (_, i) => ({
    base: i % 3,
    phase: i / 7 + (i % 2) * .08,
    period: 43 + (i % 3) * 6,
    cycle: 23 + (i % 3) * 3,
    offset: i * 5.9,
    size: [7.8, 6.4, 7.1][i % 3],
    dir: i % 2 ? -1 : 1
  }));
  const route = [0, 1, 2, 1];

  function smoothstep(a, b, x) {
    const v = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return v * v * (3 - 2 * v);
  }

  function drawRelays(t) {
    relays.forEach((o, i) => {
      const travel = (t + o.offset) / o.cycle;
      const step = Math.floor(travel);
      const phase = travel - step;
      const current = route[(o.base + step) % route.length];
      const next = route[(o.base + step + 1) % route.length];
      const mix = smoothstep(.48, .68, phase);
      const radius = radii[current] + (radii[next] - radii[current]) * mix;
      const angle = TAU * (o.phase + o.dir * t / o.period) - Math.PI / 2;
      const p = pointOn(radius, angle);
      const handoff = phase > .42 && phase < .74 ? Math.sin((phase - .42) / .32 * Math.PI) : 0;

      if (handoff > .02) {
        const a = pointOn(radii[current], angle);
        const b = pointOn(radii[next], angle);
        const beam = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        beam.addColorStop(0, 'rgba(255,215,122,0)');
        beam.addColorStop(.5, `rgba(255,215,122,${.19 * handoff})`);
        beam.addColorStop(1, 'rgba(255,215,122,0)');
        ctx.strokeStyle = beam;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const echo = pointOn(radius, angle - o.dir * .032);
      glowDot(echo.x, echo.y, o.size * .46, .13 + handoff * .1);
      glowDot(p.x, p.y, o.size, .82 + handoff * .32, .45);
    });
  }


  /* Claude q82：科技感光點（4 冰藍、5 白金）：清楚的白色核心＋細光圈＋沿軌道的細光跡，不用大片柔光 */
  function drawTech(t, pal) {
    const lit = `rgba(${pal},`;
    orbiters.forEach(o => {
      const r = radii[o.ring];
      const angle = TAU * (o.phase + o.dir * t / o.period) - Math.PI / 2;
      const p = pointOn(r, angle);
      const len = .62;
      const a0 = angle - o.dir * len;
      for (let k = 0; k < 18; k++) {
        const s0 = a0 + o.dir * len * k / 18, s1 = a0 + o.dir * len * (k + 1) / 18;
        ctx.strokeStyle = lit + (Math.pow((k + 1) / 18, 2) * .9).toFixed(3) + ')';
        ctx.lineWidth = 1.4 + 2.4 * (k + 1) / 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(300, 300, r, Math.min(s0, s1), Math.max(s0, s1));
        ctx.stroke();
      }
      ctx.save();
      ctx.shadowColor = lit + '1)';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(p.x, p.y, o.size * .72, 0, TAU); ctx.fill();
      ctx.restore();
      const pulse = (t / 2.4 + o.phase * 3) % 1;
      ctx.strokeStyle = lit + (.85 * (1 - pulse)).toFixed(3) + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(p.x, p.y, o.size * (1.4 + pulse * 2), 0, TAU); ctx.stroke();
      ctx.strokeStyle = lit + '.9)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, o.size * 1.35, 0, TAU); ctx.stroke();
    });
  }


  /* Claude q90「堅實後盾」：6 聚合成環（四散的光點匯聚成三道實線圓環，之後穩定發光）；7 守護脈衝（實線圓環＋錨點，由中心送出波紋依序點亮三圈） */
  const easeOut = x => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
  const seeds = [];
  (function () {
    let k = 0;
    radii.forEach((r, ri) => {
      const n = [44, 34, 24][ri];
      for (let i = 0; i < n; i++, k++) {
        const a = i / n * TAU - Math.PI / 2;
        const h = Math.sin(k * 12.9898) * 43758.5453; const rnd = h - Math.floor(h);
        const h2 = Math.sin(k * 78.233) * 12345.678; const rnd2 = h2 - Math.floor(h2);
        seeds.push({ ri, a, sx: 300 + (rnd - .5) * 760, sy: 300 + (rnd2 - .5) * 760, d: rnd * .9 });
      }
    });
  })();
  function solidRing(r, alpha, width, color) {
    ctx.save(); ctx.shadowBlur = 0; ctx.strokeStyle = `rgba(16,58,68,${(.3 * alpha).toFixed(3)})`; ctx.lineWidth = width + 3.5;
    ctx.beginPath(); ctx.arc(300, 300, r, 0, TAU); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = `rgba(${color},${alpha})`;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.arc(300, 300, r, 0, TAU); ctx.stroke();
  }
  function sheen(r, ang, alpha) {
    const len = .9;
    for (let k = 0; k < 24; k++) {
      const f = 1 - Math.abs(k - 12) / 12;
      ctx.strokeStyle = `rgba(255,236,190,${(alpha * f * f).toFixed(3)})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(300, 300, r, ang + len * k / 24, ang + len * (k + 1) / 24); ctx.stroke();
    }
  }
  function drawAssemble(t) {
    ctx.globalCompositeOperation = 'source-over';
    const form = easeOut((t - .3) / 2.6);
    seeds.forEach(p => {
      const q = easeOut((t - .2 - p.d) / 2.2);
      const tx = 300 + Math.cos(p.a) * radii[p.ri], ty = 300 + Math.sin(p.a) * radii[p.ri];
      const x = p.sx + (tx - p.sx) * q, y = p.sy + (ty - p.sy) * q;
      ctx.fillStyle = `rgba(255,255,255,${(.35 + .65 * q) * (1 - Math.max(0, (form - .85) / .15) * .6)})`;
      ctx.strokeStyle = 'rgba(16,58,68,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 4.6, 0, TAU); ctx.fill(); ctx.stroke();
    });
    if (form > .7) {
      const s = (form - .7) / .3;
      radii.forEach((r, i) => {
        ctx.save(); ctx.shadowColor = 'rgba(255,214,130,.9)'; ctx.shadowBlur = 10;
        solidRing(r, .95 * s, [4.6, 3.8, 3.2][i], '255,226,150'); ctx.restore();
      });
      radii.forEach((r, i) => sheen(r, t * [.22, -.3, .4][i] + i * 2, .95 * s));
    }
  }
  function drawGuard(t) {
    ctx.globalCompositeOperation = 'source-over';
    const period = 4.2, ph = (t % period) / period;
    const waveR = 60 + ph * 300;
    radii.forEach((r, i) => {
      const hit = Math.max(0, 1 - Math.abs(waveR - r) / 40);
      ctx.save(); ctx.shadowColor = 'rgba(255,210,120,1)'; ctx.shadowBlur = 6 + 16 * hit;
      solidRing(r, .8 + .2 * hit, [4.2, 3.6, 3][i] + 2 * hit, hit > .05 ? '255,222,140' : '255,255,255');
      ctx.restore();
      const n = [8, 6, 4][i];
      for (let k = 0; k < n; k++) {
        const a = k / n * TAU - Math.PI / 2 + i * .3;
        const x = 300 + Math.cos(a) * r, y = 300 + Math.sin(a) * r;
        ctx.save(); ctx.shadowColor = 'rgba(255,205,110,1)'; ctx.shadowBlur = 4 + 14 * hit;
        ctx.fillStyle = hit > .1 ? '#ffe3a0' : '#ffffff';
        ctx.beginPath(); ctx.arc(x, y, 4.2 + 2.2 * hit, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(30,70,80,.35)'; ctx.lineWidth = 1;
        ctx.stroke(); ctx.restore();
      }
    });
    const wa = Math.sin(ph * Math.PI) * .5;
    ctx.strokeStyle = `rgba(255,226,160,${wa.toFixed(3)})`;
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(300, 300, waveR, 0, TAU); ctx.stroke();
  }

  function draw(t) {
    if (!ctx || !canvas.width || !desktop.matches) return;
    setupSpace();
    if (scheme === 1) drawOrbits(t);
    else if (scheme === 2) drawFireflies(t);
    else if (scheme === 6) drawAssemble(t);
    else if (scheme === 7) drawGuard(t);
    else if (scheme === 4) { ctx.globalCompositeOperation = 'source-over'; drawTech(t, '70,200,255'); }
    else if (scheme === 5) { ctx.globalCompositeOperation = 'source-over'; drawTech(t, '255,190,60'); }
    else drawRelays(t);
  }

  function shouldRun() {
    return inView && desktop.matches && !reduced.matches && !document.hidden;
  }

  function tick(now) {
    if (!shouldRun()) {
      timer = 0;
      last = 0;
      return;
    }
    if (last) elapsed += Math.min(.05, (now - last) / 1000);
    last = now;
    draw(elapsed);
    timer = window.setTimeout(() => tick(performance.now()), 33);
  }

  function sync() {
    if (timer) clearTimeout(timer);
    timer = 0;
    last = 0;
    if (shouldRun()) timer = window.setTimeout(() => tick(performance.now()), 33);
    else draw(reduced.matches ? 7.25 : elapsed);
  }

  new IntersectionObserver(entries => {
    inView = entries[0] ? entries[0].isIntersecting : true;
    sync();
  }, { threshold: .04 }).observe(stage);

  new ResizeObserver(resize).observe(stage);
  reduced.addEventListener('change', sync);
  desktop.addEventListener('change', () => { resize(); sync(); });
  document.addEventListener('visibilitychange', sync);
  resize();
  sync();
})();
