// THE FIGURE ON THE HOME PAGE: a thing that is its own fixed point, drawn.
//
// A logarithmic spiral is the curve that a zoom gives back unchanged: magnify it and you have only
// turned it. So every mote here flows outward along its arm without end, and the figure stays where
// it is. Press it and it comes apart; a spring on each mote (the binding) brings it back.
// An illustration of the headline, not a claim. 2D canvas, nothing fetched, still for anyone who
// asked their machine for less motion, asleep when it is off the screen.
const canvas = document.getElementById('fixed');
const g = canvas?.getContext('2d');
if (g) {
  const ARMS = 3, SPAN = 4.6, B = 0.34;              // log-radius from the heart to the rim; the arm's pitch
  const TILT = 0.62, LEAN = -0.42, FLOW = 0.075;     // seen from a little above, leaning; log-radius per second
  const TINT = [[159, 216, 195], [201, 195, 245], [240, 196, 138]]; // the site's three tiers
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const cosL = Math.cos(LEAN), sinL = Math.sin(LEAN);
  let W = 0, H = 0, R = 0, dpr = 1, motes = [], t = 0, last = 0, raf = 0, seen = true, px = -1e4, py = -1e4;

  // the same spiral every visit: a small seeded generator
  let s = 20261224;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const bell = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;

  // a soft light, once for each colour, for the few motes that glow
  const halo = TINT.map((c) => {
    const h = document.createElement('canvas'); h.width = h.height = 64;
    const k = h.getContext('2d'), r = k.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${c},0.9)`); r.addColorStop(0.25, `rgba(${c},0.28)`); r.addColorStop(1, `rgba(${c},0)`);
    k.fillStyle = r; k.fillRect(0, 0, 64, 64); return h;
  });

  function sow(n) {
    s = 20261224;
    motes = Array.from({ length: n }, (_, i) => {
      const loose = rnd() < 0.16;                     // a few that belong to no arm
      const c = TINT[i % 3], w = 0.1 + 0.6 * rnd();  // tinted toward white
      return {
        u: rnd() * SPAN, off: (i % ARMS) * (2 * Math.PI / ARMS) + (loose ? rnd() * 6.283 : bell() * 0.62),
        size: 0.9 + 2.2 * rnd() ** 4, a: (loose ? 0.4 : 1) * (0.35 + 0.65 * rnd()), glow: rnd() < 0.035,
        ink: `rgb(${c.map((v) => Math.round(v + (255 - v) * w)).join(',')})`, tier: i % 3,
        x: 0, y: 0, vx: 0, vy: 0, k: 5 + 7 * rnd(),    // where it has been pushed to, and how firmly it is held
      };
    });
  }

  function size() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; R = Math.min(W / 2, H / 2 / 0.78) * 0.98;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const n = W < 500 ? 2600 : 5200;
    if (motes.length !== n) sow(n);
    draw(0);
  }

  function draw(dt) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    const cx = W / 2, cy = H / 2, heart = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.42);
    for (let i = 0; i <= 8; i++) heart.addColorStop(i / 8, `rgba(214,200,255,${(0.34 * Math.exp(-i * 0.75) * (1 - i / 8)).toFixed(4)})`);
    g.fillStyle = heart; g.fillRect(0, 0, W, H);
    for (const m of motes) {
      const u = (m.u + t * FLOW) % SPAN, r = R * Math.exp(u - SPAN), a = m.off + u / B;
      const ex = Math.cos(a) * r, ey = Math.sin(a) * r * TILT;
      const hx = cx + ex * cosL - ey * sinL, hy = cy + ex * sinL + ey * cosL;
      if (dt) {
        const dx = hx + m.x - px, dy = hy + m.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 4900) { const f = (1 - d2 / 4900) * 420 / (Math.sqrt(d2) + 8); m.vx += dx * f * dt; m.vy += dy * f * dt; }
        m.vx += (-m.k * m.x - 2.6 * m.vx) * dt; m.vy += (-m.k * m.y - 2.6 * m.vy) * dt;
        m.x += m.vx * dt; m.y += m.vy * dt;
      }
      const edge = Math.min(1, u / 0.7) * Math.min(1, (SPAN - u) / 0.9); // born at the heart, gone at the rim
      const z = m.size * (0.45 + 0.75 * Math.exp((u - SPAN) * 0.55));
      g.globalAlpha = m.a * edge;
      if (m.glow) { const q = z * 11; g.globalAlpha = m.a * edge * 0.55; g.drawImage(halo[m.tier], hx + m.x - q / 2, hy + m.y - q / 2, q, q); g.globalAlpha = m.a * edge; }
      g.fillStyle = m.ink;
      g.fillRect(hx + m.x - z / 2, hy + m.y - z / 2, z, z);
    }
    g.globalAlpha = 1;
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now; t += dt; draw(dt); wake();
  }
  const wake = () => { if (!raf && seen && !document.hidden && !still.matches) raf = requestAnimationFrame(frame); };

  const at = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') [px, py] = at(e); });
  canvas.addEventListener('pointerleave', () => { px = py = -1e4; });
  canvas.addEventListener('click', (e) => {
    const [x, y] = at(e), cx = W / 2, cy = H / 2;
    for (const m of motes) {
      const u = (m.u + t * FLOW) % SPAN, r = R * Math.exp(u - SPAN), a = m.off + u / B;
      const ex = Math.cos(a) * r, ey = Math.sin(a) * r * TILT;
      const dx = cx + ex * cosL - ey * sinL + m.x - x, dy = cy + ex * sinL + ey * cosL + m.y - y, d = Math.hypot(dx, dy) + 14;
      const f = R * (1.1 + 1.6 * Math.random()) / (0.6 + d / R), w = Math.random() * 6.283;
      m.vx += (dx / d) * f + Math.cos(w) * R * 0.35; m.vy += (dy / d) * f + Math.sin(w) * R * 0.35;
    }
  });

  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  still.addEventListener('change', wake);
  t = 40; size(); wake();
}
