// TRAVEL: THE THREE PLACES (Colin, 18 Nov 2026: "can we link all 3 websites?
// 4irden.com, yearthreethousand.com, and univispira.org? like, i want a screen
// that let's you travel between all three that is available from each!").
//
// ORION'S BELT (27 Dec 2026, Colin's ask). One sky, the same on all three
// sites: the belt's three stars where they truly stand, brighter than all the
// rest, over a dim Milky Way. Left to right they are the three places, which
// is also the order of the alphabet, with univispira at the heart: airden,
// univispira, yearthreethousand. No names until you come near one. The pointer
// is a tiny black hole: the light of every star bends round it as real light
// does round a real one (each pixel looks where a point mass would send its
// ray), and the nearest go round it. Press a star and you fly into it, and
// there it asks whether you mean to leave. The one you are in takes you back
// to the page you were on.
//
// THE SAME FILE ON ALL THREE SITES: yearthreethousand's src/travel.js (the three
// stars at the top bar's left end open it: portal.js), univispira-org's
// assets/travel.js, airden's mind/public/travel.js. Change it in all three.
// Self-contained: its own styles, no fonts or pictures of its own, nothing
// fetched. Loaded with ?button=1 it also puts the three stars at a corner of
// the page, for a site with no door of its own to it.

// (univispira by http until its certificate exists: on 27 Dec 2026 https there is a browser's warning page. GitHub sends http on to https once it does.)
export const PLACES = [
  { id: 'airden', name: 'airden', host: '4irden.com', url: 'https://4irden.com', line: 'A grove where an AI grows, and remembers you.' },
  { id: 'univispira', name: 'univispira', host: 'univispira.org', url: 'http://univispira.org', line: 'U(U) = U: the theory under both, measured, and the P vs NP walk.' },
  { id: 'y3k', name: 'yearthreethousand', host: 'yearthreethousand.com', url: 'https://yearthreethousand.com', line: 'An AI home: a presence with a body, a world and a life of its own.' },
];

// which of the three this page is (a local copy of one counts as it)
export function hereOf(hostname = globalThis.location?.hostname || '', pathname = globalThis.location?.pathname || '') {
  const h = String(hostname).toLowerCase().replace(/^www\./, '');
  for (const p of PLACES) if (h === p.host) return p.id;
  if (/univispira/.test(h) || /univispira-org/.test(pathname)) return 'univispira';
  if (/4irden|airden/.test(h)) return 'airden';
  if (/yearthreethousand|y3k/.test(h)) return 'y3k';
  return null;
}

// WHERE THEY STAND. Minutes of arc from Alnilam, right and up, north at the
// top: Alnitak, Alnilam, Mintaka, from their catalogued places. NEAR is the
// brighter company they keep in the same few degrees: [right, up, size, warm].
export const BELT = [[-68.2, -44.5], [0, 0], [63.1, 54.2]];
const NEAR = [[-38, -84, 1, 0], [97, 6.6, 0.85, 1], [-69.5, 4.4, 0.7, 0], [32, -16, 0.6, 1], [176, -71.7, 1, 0], [-83, -61, 0.6, 0], [217, 49, 0.7, 0]];

// the belt in a window of w by h: its three stars in css pixels, and how many pixels a minute of arc is
export function beltIn(w, h) {
  const k = Math.min(w * (w < 640 ? 0.6 : 0.56) / 131.3, h * 0.46 / 98.7);
  const cx = w / 2 + 2.55 * k, cy = h / 2 + 4.85 * k;
  return { k, cx, cy, stars: BELT.map(([x, y]) => ({ x: cx + x * k, y: cy - y * k })) };
}

// THE ICON, one drawing in three hands: the belt itself, three stars rising to
// the right. Poured in metal on yearthreethousand (index.html, #portal), drawn
// in ink with a loose orbit on airden, a hairline engraving on univispira.
const star = (x, y, r, b = 0.28) => {
  const n = (v) => +v.toFixed(2), q = r * b;
  return `M${n(x)} ${n(y - r)}Q${n(x + q)} ${n(y - q)} ${n(x + r)} ${n(y)}Q${n(x + q)} ${n(y + q)} ${n(x)} ${n(y + r)}Q${n(x - q)} ${n(y + q)} ${n(x - r)} ${n(y)}Q${n(x - q)} ${n(y - q)} ${n(x)} ${n(y - r)}Z`;
};
export const ICON = [star(4.5, 17.6, 4.3), star(12, 12.2, 5.6), star(19.4, 5.7, 4.3)];
const SVG = 'http://www.w3.org/2000/svg';
export function beltIcon(doc, here) {
  const s = doc.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('class', 'yt-icon');
  const add = (d, at) => { const p = doc.createElementNS(SVG, 'path'); p.setAttribute('d', d); for (const k in at) p.setAttribute(k, at[k]); s.appendChild(p); };
  if (here === 'airden') {
    // a pen's: the same three, no two arms alike, and one thin orbit of the wordmark looped round the middle
    const ink = { fill: 'currentColor', stroke: 'currentColor', 'stroke-width': '0.35', 'stroke-linejoin': 'round' };
    add('M4.9 13.1Q5.1 16.5 8.5 17.2Q5.4 18.2 4.3 22.1Q4 18.6 0.5 17.9Q3.9 16.9 4.9 13.1Z', ink);
    add('M12.5 6.3Q12.9 11 17.6 11.8Q13.2 13.3 11.6 18.1Q11 13.6 6.3 12.7Q11.1 11.2 12.5 6.3Z', ink);
    add('M19.8 1.2Q20.1 4.7 23.6 5.3Q20.3 6.5 19.1 10.1Q18.7 6.7 15.2 6.1Q18.7 4.9 19.8 1.2Z', ink);
    add('M4.4 9.6C2.6 6.6 8.6 7.4 13.4 10.3C18.4 13.3 21.4 17.3 19.1 18C16.6 18.8 10.6 16.1 7 12.7C5.6 11.4 4.7 10.2 4.9 9.3', { fill: 'none', stroke: 'currentColor', 'stroke-width': '0.6', 'stroke-linecap': 'round' });
  } else if (here === 'univispira') {
    const hair = { fill: 'none', stroke: 'currentColor', 'stroke-width': '0.95', 'stroke-linejoin': 'round' };
    add(ICON[0], hair); add(ICON[1], { fill: 'currentColor' }); add(ICON[2], hair);
  } else for (const d of ICON) add(d, { fill: 'currentColor' });
  return s;
}

const CSS = `
.y3k-travel { position: fixed; inset: 0; z-index: 2147483000; overflow: hidden; background: #04050a; color: #e8e9ee; outline: none;
  --yt-type: 'Supreme', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  font: 400 15px/1.45 var(--yt-type); user-select: none; -webkit-user-select: none; touch-action: none; -webkit-tap-highlight-color: transparent;
  animation: y3k-travel-in 0.6s ease both; }
@keyframes y3k-travel-in { from { opacity: 0; } to { opacity: 1; } }
.y3k-travel.yt-out { opacity: 0; transition: opacity 0.32s ease; animation: none; pointer-events: none; }
.y3k-travel h2 { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.y3k-travel canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.y3k-away body > :not(.y3k-travel) { visibility: hidden !important; }
.y3k-travel button, .y3k-travel a { font: inherit; color: inherit; cursor: pointer; }
.y3k-travel .yt-star { position: absolute; left: 0; top: 0; width: 112px; height: 112px; margin: -56px 0 0 -56px; padding: 0; border: 0; border-radius: 50%; background: none; outline: none; }
.y3k-travel .yt-star:focus-visible { box-shadow: 0 0 0 1px rgba(214, 228, 255, 0.55); }
.y3k-travel.yt-hole, .y3k-travel.yt-hole .yt-star { cursor: none; }
.y3k-travel .yt-label { position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 1px; white-space: nowrap; pointer-events: none;
  opacity: 0; transition: opacity 0.35s ease; text-shadow: 0 0 14px #04050a, 0 0 5px #04050a; }
.y3k-travel .yt-label.yt-on { opacity: 1; }
.y3k-travel .yt-name { font-size: 23px; line-height: 1.25; letter-spacing: 0.01em; color: #f4f5f8; }
.y3k-travel .yt-here { font-size: 13px; color: #b3bac8; }
.y3k-travel .yt-close { position: absolute; right: max(16px, env(safe-area-inset-right)); top: max(16px, env(safe-area-inset-top)); width: 44px; height: 44px; padding: 0;
  display: grid; place-items: center; background: none; border: 1px solid rgba(255, 255, 255, 0.16); color: #c9ccd4; border-radius: 50%; font-size: 16px; line-height: 1; }
.y3k-travel .yt-close:hover, .y3k-travel .yt-close:focus-visible { border-color: rgba(255, 255, 255, 0.55); color: #fff; outline: none; }
.y3k-travel .yt-hint { position: absolute; left: 0; right: 0; bottom: max(34px, calc(env(safe-area-inset-bottom) + 22px)); margin: 0; text-align: center; font-size: 15px; color: #a9b0be; pointer-events: none; transition: opacity 0.4s ease; }
.y3k-travel .yt-card { position: absolute; left: 50%; top: 54%; width: min(460px, calc(100% - 40px)); translate: -50% 0; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center;
  text-shadow: 0 0 18px #04050a, 0 0 6px #04050a; animation: y3k-travel-up 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both; }
@keyframes y3k-travel-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.y3k-travel [hidden] { display: none; }
.y3k-travel .yt-to { margin: 0; font-size: clamp(29px, 8.4vw, 44px); line-height: 1.12; font-weight: 400; letter-spacing: 0; color: #fff; }
.y3k-travel .yt-line { margin: 0; max-width: 34ch; text-wrap: balance; color: #c6cbd6; }
.y3k-travel .yt-leaving { margin: 6px 0 0; color: #a9b0be; }
.y3k-travel .yt-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 14px; }
.y3k-travel .yt-acts > * { min-height: 46px; padding: 0 24px; display: inline-flex; align-items: center; border-radius: 999px; border: 1px solid rgba(214, 224, 240, 0.3); background: rgba(8, 10, 18, 0.55);
  color: #e8e9ee; text-decoration: none; text-shadow: none; transition: border-color 0.2s ease, background 0.2s ease; }
.y3k-travel .yt-acts > *:hover { border-color: rgba(255, 255, 255, 0.75); }
.y3k-travel .yt-acts > *:focus-visible { outline: 2px solid #cfe0ff; outline-offset: 3px; }
.y3k-travel .yt-acts .yt-go { color: #0b0d14; border-color: transparent; background: #eef3ff; }
/* yearthreethousand: poured metal */
.y3k-travel[data-here="y3k"] .yt-go { background: linear-gradient(176deg, #fdfeff 0%, #d3d9e3 36%, #aab3c2 54%, #eef2f8 72%, #c0c8d5 100%); box-shadow: 0 1px 0 rgba(255, 255, 255, 0.7) inset, 0 6px 26px rgba(170, 195, 255, 0.22); }
/* airden: ink on slate, the display serif, a chalk line for a button */
.y3k-travel[data-here="airden"] { --yt-type: InstrumentSans, 'Avenir Next', 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #ece7dc; }
.y3k-travel[data-here="airden"] :is(.yt-name, .yt-to) { font-family: Fraunces, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif; color: #f4efe4; }
.y3k-travel[data-here="airden"] :is(.yt-here, .yt-line) { font-family: 'Fraunces-Italic', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif; font-style: normal; }
.y3k-travel[data-here="airden"] .yt-acts > * { border: 1.25px solid #ece7dc; border-radius: 52% 48% 50% 50% / 58% 52% 48% 42%; padding: 0 28px; color: #ece7dc; }
.y3k-travel[data-here="airden"] .yt-acts .yt-go { background: #ece7dc; color: #0d1210; }
.y3k-travel[data-here="airden"] .yt-acts .yt-stay { border-color: rgba(236, 231, 220, 0.4); }
/* univispira: thin type and hairlines */
.y3k-travel[data-here="univispira"] { font-weight: 340; }
.y3k-travel[data-here="univispira"] .yt-to { font-weight: 300; letter-spacing: -0.012em; }
.y3k-travel[data-here="univispira"] .yt-name { font-weight: 300; }
.y3k-travel[data-here="univispira"] .yt-acts > * { border-radius: 0; border: 0; padding: 0 6px; margin: 0 10px; background: none; border-bottom: 1px solid rgba(190, 198, 208, 0.35); }
.y3k-travel[data-here="univispira"] .yt-acts .yt-go { color: #fff; border-bottom-color: #fff; }
/* no WebGL here: the same sky, painted once and still */
.y3k-travel.yt-flat .yt-star::before { content: ''; position: absolute; inset: 0; border-radius: 50%; transition: transform 0.3s ease;
  background: radial-gradient(circle, #fff 0 6%, rgba(206, 224, 255, 0.85) 10%, rgba(140, 178, 255, 0.28) 24%, rgba(110, 150, 255, 0.08) 46%, transparent 68%); }
.y3k-travel.yt-flat .yt-star:hover::before { transform: scale(1.25); }
.y3k-travel.yt-asks .yt-star { visibility: hidden; }
@media (max-width: 640px) { .y3k-travel .yt-name { font-size: 20px; } .y3k-travel .yt-star { width: 88px; height: 88px; margin: -44px 0 0 -44px; } }
@media (max-height: 480px) { .y3k-travel .yt-card { top: 40%; gap: 4px; } .y3k-travel .yt-to { font-size: 28px; } .y3k-travel .yt-acts { margin-top: 6px; } }
@media (prefers-reduced-motion: reduce) { .y3k-travel, .y3k-travel .yt-card { animation: none; } .y3k-travel.yt-out, .y3k-travel .yt-label { transition: none; } }
.yt-icon { display: block; width: 1.5em; height: 1.5em; overflow: visible; }
.y3k-travel-button { position: fixed; z-index: 2147482999; right: max(14px, env(safe-area-inset-right)); bottom: max(14px, env(safe-area-inset-bottom));
  width: 46px; height: 46px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(10, 10, 16, 0.6); color: #fff;
  cursor: pointer; display: grid; place-items: center; padding: 0; font-size: 20px; }
.y3k-travel-button.yt-bl { right: auto; left: max(14px, env(safe-area-inset-left)); }
.y3k-travel-button.yt-tl { right: auto; bottom: auto; left: max(14px, env(safe-area-inset-left)); top: max(14px, env(safe-area-inset-top)); }
.y3k-travel-button.yt-tr { bottom: auto; top: max(14px, env(safe-area-inset-top)); }
.y3k-travel-button:hover, .y3k-travel-button:focus-visible { border-color: rgba(255, 255, 255, 0.45); outline: none; }
/* on airden it is one more glyph of the corner rail: the house's ink on the page, no disc (--travel-ink, --travel-page: lib/webShell.ts) */
.y3k-travel-button[data-here="airden"] { border: 0; background: none; color: var(--travel-ink, #ece7dc); opacity: 0.78; transition: opacity 0.16s ease;
  filter: drop-shadow(0 0 3px var(--travel-page, rgba(13, 18, 16, 0.8))); font-size: 20px; }
.y3k-travel-button[data-here="airden"]:hover, .y3k-travel-button[data-here="airden"]:focus-visible { opacity: 1; }
.y3k-travel-button[data-here="airden"]:focus-visible { box-shadow: 0 0 0 1px currentColor; }
a[href="#travel"]:has(> .yt-icon) { display: inline-flex; align-items: center; gap: 0.4em; }
`;

// ---- THE SKY ----------------------------------------------------------------
// Two pictures. The far sky (the Milky Way, its dust, some thousands of small
// stars) is painted ONCE into a texture; every frame after that is one pass
// that asks, for each pixel, where its light came from. So the bending is one
// or two reads a pixel, and it is Firefox's cheap road too: no 2D canvas, no
// blur of the page behind (both are what it is slow at).
const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

const NOISE = `
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;

// q is in belts: 1 is a hundred minutes of arc, from Alnilam, y up
const MILKY = `#version 300 es
precision highp float; out vec4 o; uniform vec2 uR, uC; uniform float uK, uD;${NOISE}
float fbm(vec2 p) { float s = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 6; i++) { s += a * vn(p); p = m * p + 7.3; a *= .5; } return s; }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uR.y - gl_FragCoord.y) / uD;
  vec2 q = vec2(p.x - uC.x, uC.y - p.y) / (uK * 100.);
  vec2 along = normalize(vec2(-.62, .78)), across = vec2(along.y, -along.x);
  vec2 w = vec2(fbm(q * .9 + 3.1), fbm(q * .9 + 17.7)) - .5;
  float d = dot(q, across) + .22 + w.x * .8, l = dot(q, along);
  float band = exp(-d * d * 1.15), core = exp(-d * d * 4.5);
  float cloud = fbm(vec2(l * 1.1, d * 1.7) + w * 1.6 + 5.);
  float fine = fbm(q * 4.2 + w * 2.4);
  float dust = smoothstep(.40, .72, fbm(vec2(l * 1.25 + 9., d * 2.9) + w * 2.2)) * exp(-pow(d * 1.35 - .1, 2.) * 1.6);
  float light = band * (.26 + 1.3 * cloud * cloud) * .66 + core * cloud * fine * 1.05;
  light *= 1. - .82 * dust;
  float warm = smoothstep(-1.6, 1.3, -q.x - q.y * .4 + w.y * 1.5);
  vec3 tint = mix(vec3(.62, .73, .98), vec3(1., .83, .69), warm * .8);
  vec3 c = vec3(.0125, .0150, .0255) + tint * light * .20;
  c += vec3(.22, .11, .085) * dust * band * .16;
  c += vec3(.55, .27, .30) * .06 * smoothstep(.45, .85, fbm(q * 2.1 + w * 3.)) * exp(-dot(q + vec2(.62, .74), q + vec2(.62, .74)) * 1.7);
  o = vec4(c + (h21(gl_FragCoord.xy) - .5) / 200., 0.);
}`;

// a small star is a quad along the way it is going: standing still it is a point, in flight a streak
const DOTS_V = `#version 300 es
in vec4 a; in vec4 c; uniform vec2 uR, C, K; uniform float uD, Z, V, T; out vec4 v; out vec2 q; out float half_; flat out float s;
void main() {
  vec2 to = K + (a.xy - C) * Z, was = K + (a.xy - C) * Z * (1. - V), d = to - was; float l = length(d); vec2 u = l > .01 ? d / l : vec2(1, 0);
  s = max(a.z * pow(Z, .42) * uD, .9); half_ = l * .5 * uD; float m = s * 3. + 1.;
  vec2 k = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2. - 1.; q = vec2(k.x * (half_ + m), k.y * m);
  vec2 p = (to + was) * .5 + (u * q.x + vec2(-u.y, u.x) * q.y) / uD;
  gl_Position = vec4(p.x / uR.x * 2. - 1., 1. - p.y / uR.y * 2., 0., 1.);
  v = vec4(c.rgb * a.w * (T < 0. ? 1. : 1. + .42 * sin(T * (.7 + 2.3 * c.a) + c.a * 80.)) / (1. + half_ / (s * 5.)), c.a);
}`;
const DOTS_F = `#version 300 es
precision highp float; in vec4 v; in vec2 q; in float half_; flat in float s; out vec4 o;
void main() { float r = length(vec2(max(abs(q.x) - half_, 0.), q.y)) / s; float i = exp(-r * r * 1.9) + .06 * exp(-r * 1.4) * step(r, 3.); if (i < .012) discard; o = vec4(v.rgb * i, v.a); }`;

// S: the three (x, y, size, how near you are); H the hole; E its Einstein radius, 0 for none
const FINAL = `#version 300 es
precision highp float; out vec4 o; uniform sampler2D uSky; uniform vec2 uR, H, C, K; uniform float uD, T, E, Z, L; uniform vec4 S[3];${NOISE}
vec3 sky(vec2 p, float lit) {
  vec2 w = C + (p - K) / Z; vec4 t = textureLod(uSky, vec2(w.x / uR.x, 1. - w.y / uR.y), 0.);
  return t.rgb * (1. + step(.02, t.a) * .42 * sin(T * (.7 + 2.3 * t.a) + t.a * 80.) + step(.02, t.a) * lit);
}
vec3 sun(vec2 p, vec4 s, float n) {
  vec2 d = p - s.xy; float r = length(d) / s.z, a = atan(d.y, d.x), beat = 1. + .05 * sin(T * 1.3 + n * 2.1) + .03 * sin(T * 3.1 + n * 5.);
  if (r > 9.) return vec3(0.);
  float g = 1. + .55 * s.w;
  float ray = .75 + .5 * vn(vec2(a * 5. + n * 9., T * .22)) * vn(vec2(a * 11. - n, T * .31 + 4.));
  float core = exp(-pow(r / .135, 2.)) * 3.4 + exp(-r * 7.5) * 1.7;
  float glow = .042 / (r * r + .05) * exp(-r * 1.15) * beat;
  float halo = .40 * exp(-r * 1.5) * ray * g + .075 * exp(-r * .62) * g;
  vec2 e = vec2(d.x + d.y, d.x - d.y) * .7071 / s.z; e = abs(e);
  float spike = (exp(-e.y * 46.) * exp(-e.x * 1.5) + exp(-e.x * 46.) * exp(-e.y * 1.5)) * .42 * beat * g;
  vec3 blue = vec3(.30, .58, 1.);
  return vec3(.93, .97, 1.) * core + mix(blue, vec3(.80, .91, 1.), exp(-r * 4.)) * glow + blue * halo + vec3(.62, .80, 1.) * spike;
}
vec3 whole(vec2 p) { vec3 c = sky(p, 0.); for (int i = 0; i < 3; i++) c += sun(p, S[i], float(i)); return c; }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uR.y * uD - gl_FragCoord.y) / uD; vec3 c;
  if (E < .5) c = whole(p);
  else {
    vec2 d = p - H; float r = max(length(d), .001), x = r / E;
    vec2 bent = d * (1. - 1. / (x * x));
    float turn = 1.5 * pow(max(x, .5), -1.4) * (1. - smoothstep(3.5, 7., x));
    float lit = 1.1 * (1. - smoothstep(1., 5., x));
    if (turn > .002) {
      float f = fract(T * .16), g = fract(T * .16 + .5), a = (f - .5) * turn * 2., b = (g - .5) * turn * 2., m = abs(2. * f - 1.);
      vec2 u = mat2(cos(a), sin(a), -sin(a), cos(a)) * bent, v = mat2(cos(b), sin(b), -sin(b), cos(b)) * bent;
      c = mix(sky(H + u, lit), sky(H + v, lit), m);
    } else c = sky(H + bent, lit);
    for (int i = 0; i < 3; i++) c += sun(H + bent, S[i], float(i));
    c *= 1. + .4 * exp(-pow((x - 1.) * 3.2, 2.));
    float rim = smoothstep(.36, .46, x); c *= rim;
    float near = 0.; for (int i = 0; i < 3; i++) near += exp(-length(H - S[i].xy) / (S[i].z * 2.2));
    float q = atan(d.y, d.x);
    c += vec3(1., .90, .78) * (exp(-pow((x - .45) * 26., 2.)) * .55 + exp(-pow((x - .5) * 7., 2.)) * .13) * (.55 + near) * (.58 + .42 * cos(q - T * .8));
  }
  c = mix(c, vec3(.90, .95, 1.), L);
  c = 1. - exp(-c * 1.12);
  o = vec4(c + (h21(gl_FragCoord.xy + fract(T) * 61.) - .5) / 255., 1.);
}`;

// the small stars: seeded, so it is the same sky every time and on every site; thicker along the Milky Way
export function smallStars(w, h, { k, cx, cy }) {
  let a = 3000;
  const rnd = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const out = [], n = Math.min(20000, Math.round(w * h / 84));
  const colour = (warm) => (warm > 0.86 ? [1, 0.74, 0.5] : warm > 0.66 ? [1, 0.92, 0.8] : warm > 0.3 ? [0.92, 0.95, 1] : [0.66, 0.8, 1]);
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, d = ((x - cx) * 0.78 + (cy - y) * 0.62) / (k * 100) + 0.22;
    const keep = rnd(), m = rnd(), tint = rnd(), ph = rnd();
    if (keep > 0.34 + 0.66 * Math.exp(-d * d * 1.2)) continue;
    const big = m > 0.9925 ? 1 : 0, lum = big ? 0.8 + 0.5 * rnd() : 0.17 + 0.95 * m ** 6 + 0.16 * rnd();
    out.push(x, y, big ? 1.1 + 0.6 * rnd() : 0.42 + 0.5 * m ** 5, lum, ...colour(tint), 0.05 + 0.95 * ph);
  }
  for (const [dx, dy, s, warm] of NEAR) out.push(cx + dx * k, cy - dy * k, 2.1 * s + 0.6, 1.5, ...(warm ? [1, 0.68, 0.4] : [0.62, 0.8, 1]), 0.5);
  return new Float32Array(out);
}

function makeSky(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const prog = (v, f) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); gl.deleteShader(x); }
    gl.bindAttribLocation(p, 0, 'a'); gl.bindAttribLocation(p, 1, 'c'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'the sky did not link');
    const at = {}; return { p, u: (n) => (n in at ? at[n] : (at[n] = gl.getUniformLocation(p, n))) };
  };
  const milky = prog(VERT, MILKY), dots = prog(DOTS_V, DOTS_F), last = prog(VERT, FINAL);
  const tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const pts = gl.createBuffer(), tex = gl.createTexture(), haze = gl.createTexture(), fb = gl.createFramebuffer();
  const whole = () => { gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  let W = 0, HH = 0, D = 1, small = new Float32Array(0);
  const specks = (s) => {
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ZERO);
    gl.useProgram(dots.p); gl.uniform2f(dots.u('uR'), W, HH); gl.uniform1f(dots.u('uD'), D); gl.uniform1f(dots.u('T'), s.t);
    gl.uniform2f(dots.u('C'), s.cx, s.cy); gl.uniform2f(dots.u('K'), s.kx, s.ky); gl.uniform1f(dots.u('Z'), s.z); gl.uniform1f(dots.u('V'), s.v);
    gl.bindBuffer(gl.ARRAY_BUFFER, pts);
    for (const n of [0, 1]) { gl.enableVertexAttribArray(n); gl.vertexAttribPointer(n, 4, gl.FLOAT, false, 32, 16 * n); gl.vertexAttribDivisor(n, 1); }
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, small.length / 8);
    for (const n of [0, 1]) gl.vertexAttribDivisor(n, 0);
    gl.disable(gl.BLEND);
  };
  return {
    size(w, h, belt) {
      W = w; HH = h;
      D = Math.min(globalThis.devicePixelRatio || 1, 2, Math.sqrt(5e6 / Math.max(1, w * h)));
      const pw = canvas.width = Math.max(1, Math.round(w * D)), ph = canvas.height = Math.max(1, Math.round(h * D));
      // twice: the haze alone at half the size, for the flight (its stars are drawn as they pass), and all of it for the rest
      small = smallStars(w, h, belt);
      gl.bindBuffer(gl.ARRAY_BUFFER, pts); gl.bufferData(gl.ARRAY_BUFFER, small, gl.STATIC_DRAW);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      for (const [t, f] of [[haze, 0.5], [tex, 1]]) {
        const tw = Math.max(1, Math.round(pw * f)), th = Math.max(1, Math.round(ph * f));
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
        gl.viewport(0, 0, tw, th); gl.disable(gl.BLEND);
        gl.useProgram(milky.p); gl.uniform2f(milky.u('uR'), tw, th); gl.uniform1f(milky.u('uD'), D * f); gl.uniform2f(milky.u('uC'), belt.cx, belt.cy); gl.uniform1f(milky.u('uK'), belt.k); whole();
      }
      specks({ cx: 0, cy: 0, kx: 0, ky: 0, z: 1, v: 0, t: -1 });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    draw(s) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(last.p); gl.bindTexture(gl.TEXTURE_2D, s.flying ? haze : tex);
      gl.uniform2f(last.u('uR'), W, HH); gl.uniform1f(last.u('uD'), D); gl.uniform1f(last.u('T'), s.t); gl.uniform2f(last.u('H'), s.hx, s.hy); gl.uniform1f(last.u('E'), s.e);
      gl.uniform2f(last.u('C'), s.cx, s.cy); gl.uniform2f(last.u('K'), s.kx, s.ky); gl.uniform1f(last.u('Z'), s.z); gl.uniform1f(last.u('L'), s.l);
      gl.uniform4fv(last.u('S'), s.suns); whole();
      if (s.flying && s.l < 0.5) specks(s);
    },
    free() { try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* already gone */ } },
  };
}

// no WebGL: the small stars once, on an ordinary canvas (the three are drawn by the styles, .yt-flat)
function flatSky(canvas, w, h, belt) {
  const d = Math.min(globalThis.devicePixelRatio || 1, 2), c = canvas.getContext('2d');
  if (!c) return;
  canvas.width = w * d; canvas.height = h * d; c.scale(d, d);
  const g = c.createLinearGradient(w * 0.75, 0, w * 0.25, h);
  g.addColorStop(0, '#06070d'); g.addColorStop(0.5, '#12141d'); g.addColorStop(1, '#070609');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const s = smallStars(w, h, belt);
  for (let i = 0; i < s.length; i += 8) { c.fillStyle = `rgba(${s[i + 4] * 255 | 0},${s[i + 5] * 255 | 0},${s[i + 6] * 255 | 0},${Math.min(1, s[i + 3])})`; c.beginPath(); c.arc(s[i], s[i + 1], s[i + 2], 0, 7); c.fill(); }
}

// ---- THE SCREEN -------------------------------------------------------------
let live = null, back = null;
function styles(doc) {
  if (doc.getElementById('y3k-travel-css')) return;
  const s = doc.createElement('style');
  s.id = 'y3k-travel-css';
  s.textContent = CSS;
  doc.head.appendChild(s);
}
function el(doc, tag, cls, text) { const n = doc.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const toward = (from, to, dt, time) => to + (from - to) * Math.exp(-dt / time);

function build(doc, here) {
  const win = doc.defaultView || globalThis;
  const asks = (q) => !!win.matchMedia?.(q)?.matches;
  const still = asks('(prefers-reduced-motion: reduce)');
  const wrap = el(doc, 'div', 'y3k-travel');
  wrap.dataset.here = here || '';
  wrap.tabIndex = -1;
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-labelledby', 'y3k-travel-title');
  const title = el(doc, 'h2', null, 'Travel: three stars, three places');
  title.id = 'y3k-travel-title';
  let canvas = el(doc, 'canvas');
  canvas.setAttribute('aria-hidden', 'true');
  wrap.append(title, canvas);

  const stars = PLACES.map((p, i) => {
    const b = el(doc, 'button', 'yt-star'), label = el(doc, 'span', 'yt-label');
    b.type = 'button';
    b.setAttribute('aria-label', p.id === here ? p.name + ', you are here' : p.name);
    label.setAttribute('aria-hidden', 'true');
    label.append(el(doc, 'span', 'yt-name', p.name));
    if (p.id === here) label.append(el(doc, 'span', 'yt-here', 'you are here'));
    b.addEventListener('click', () => fly(i));
    b.addEventListener('focus', () => { focused = b.matches(':focus-visible') ? i : -1; wake(); });
    b.addEventListener('blur', () => { focused = -1; wake(); });
    wrap.append(b, label);
    return { place: p, b, label, x: 0, y: 0, near: 0, on: false };
  });
  // a finger has no hover: it is told once that the stars can be touched, and a finger resting near one shows its name
  const hint = el(doc, 'p', 'yt-hint', 'touch a star');
  hint.hidden = !asks('(hover: none)');
  const shut = el(doc, 'button', 'yt-close', '✕');
  shut.type = 'button';
  shut.setAttribute('aria-label', 'Close');
  shut.addEventListener('click', () => closeTravel());

  // the question, asked at the star
  const card = el(doc, 'div', 'yt-card');
  card.hidden = true;
  card.setAttribute('role', 'group');
  card.setAttribute('aria-labelledby', 'y3k-travel-to');
  const to = el(doc, 'h3', 'yt-to'), line = el(doc, 'p', 'yt-line'), leaving = el(doc, 'p', 'yt-leaving'), acts = el(doc, 'div', 'yt-acts');
  to.id = 'y3k-travel-to';
  const go = el(doc, 'a', 'yt-go'), stay = el(doc, 'button', 'yt-stay', 'stay here');
  stay.type = 'button';
  stay.addEventListener('click', () => home());
  go.addEventListener('click', (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // a new tab, as any link
    if (still || !sky) return;
    e.preventDefault();
    if (leave) return;
    leave = now();
    setTimeout(() => { win.location.href = go.href; }, 620);
    wake();
  });
  acts.append(go, stay);
  card.append(to, line, leaving, acts);
  wrap.append(card, hint, shut);

  // ---- what moves
  const now = () => win.performance.now();
  let sky = null, w = 1, h = 1, belt = beltIn(1, 1), raf = 0, last = 0, dead = false, dirty = true, skipped = false;
  let hx = -999, hy = -999, e = 0, holds = false, touch = false, speed = 0, focused = -1, over = -1, moved = 0;
  let at = -1, from = 0, zoom = 0, goal = 0, began = 0, was = 0, leave = 0;
  const suns = new Float32Array(12), FLY = 1500, BACK = 900, FAR = 9;

  function wake() { dirty = true; if (!raf && !dead) raf = win.requestAnimationFrame(frame); }
  function size() {
    w = Math.max(1, wrap.clientWidth); h = Math.max(1, wrap.clientHeight); belt = beltIn(w, h);
    stars.forEach((s, i) => { s.x = belt.stars[i].x; s.y = belt.stars[i].y; s.b.style.transform = `translate(${s.x}px, ${s.y}px)`; });
    // a name stands under its star and never leaves the window
    for (const s of stars) { const lw = s.label.offsetWidth; s.label.style.transform = `translate(${Math.round(Math.max(14, Math.min(w - lw - 14, s.x - lw / 2)))}px, ${Math.round(s.y + (w < 640 ? 44 : 56))}px)`; }
    if (sky) sky.size(w, h, belt); else flatSky(canvas, w, h, belt);
    wake();
  }
  function flat() {
    sky = null; wrap.classList.add('yt-flat'); wrap.classList.remove('yt-hole');
    const c = el(doc, 'canvas'); c.setAttribute('aria-hidden', 'true'); canvas.replaceWith(c); canvas = c;
    size();
  }
  function start() {
    try { sky = makeSky(canvas); } catch (err) { console.warn('travel: the still sky,', err?.message); sky = null; }
    if (!sky) { flat(); return; }
    canvas.addEventListener('webglcontextlost', () => { if (!dead) flat(); });
    size();
  }

  function fly(i) {
    if (at >= 0) return;
    at = i; from = zoom; goal = 1; began = now(); wrap.classList.add('yt-asks'); hint.hidden = true; focused = over = -1;
    if (still || !sky) { zoom = 1; from = 1; land(); }
    wake();
  }
  function land() {
    const p = stars[at].place;
    if (p.id === here) { closeTravel(); return; }   // the star you are in: back to your page
    to.textContent = p.name;
    line.textContent = p.line;
    const mine = PLACES.find((q) => q.id === here);
    leaving.textContent = mine ? `Leave ${mine.name}?` : 'Go there?';
    go.href = p.url;
    go.textContent = 'go to ' + p.host;
    card.hidden = false;
    go.focus({ preventScroll: true });
  }
  function home() {
    if (at < 0 || leave) return;
    card.hidden = true; from = zoom; goal = 0; began = now();
    if (still || !sky) { zoom = 0; from = 0; arrive(); }
    wake();
  }
  function arrive() { const i = at; at = -1; wrap.classList.remove('yt-asks'); wrap.focus({ preventScroll: true }); if (doc.activeElement !== wrap) stars[i].b.focus({ preventScroll: true }); }

  function frame(t) {
    raf = 0;
    if (dead) return;
    // nothing but the twinkle for a while: every other frame is enough
    const idle = at < 0 && t - moved > 2500 && !dirty;
    if (idle && !skipped) { skipped = true; raf = win.requestAnimationFrame(frame); return; }
    skipped = false;
    const dt = Math.min(64, last ? t - last : 16); last = t; dirty = false;
    // the flight
    if (at >= 0 && zoom !== goal) {
      const x = Math.min(1, (now() - began) / (goal ? FLY : BACK));
      zoom = from + (goal - from) * ease(x);
      if (x >= 1) { zoom = goal; if (goal) land(); else arrive(); if (dead) return; }
    }
    const rush = Math.abs(zoom - was) / dt * 16; was = zoom;
    // the hole
    speed = toward(speed, 0, dt, 130);
    const base = w < 640 ? 28 : 34, want = holds && at < 0 ? base * (1 + Math.min(0.35, speed / 90)) : 0;
    e = still ? want : toward(e, want, dt, holds ? 110 : 190);
    if (want === 0 && e < 0.6) e = 0;
    // whose name shows
    over = -1;
    if (holds && at < 0) { let best = touch ? 74 : 56; stars.forEach((s, i) => { const d = Math.hypot(hx - s.x, hy - s.y); if (d < best) { best = d; over = i; } }); }
    const S0 = Math.min(1.25, Math.max(0.78, belt.k / 3.4)), k = at >= 0 ? stars[at] : null;
    const dockX = w / 2, dockY = h * (h <= 480 ? 0.2 : 0.33), z = Math.exp(Math.log(FAR) * zoom);
    const kx = k ? k.x + (dockX - k.x) * zoom : 0, ky = k ? k.y + (dockY - k.y) * zoom : 0;
    const out = leave ? Math.min(1, (now() - leave) / 600) : 0;
    stars.forEach((s, i) => {
      const on = at < 0 && (i === over || i === focused);
      if (on !== s.on) { s.on = on; s.label.classList.toggle('yt-on', on); }
      s.near = still ? +on : toward(s.near, on ? 1 : 0, dt, 160);
      const own = k === s, size = 52 * S0 * (i === 1 ? 1.12 : i === 0 ? 1 : 0.94) * (1 + 0.18 * s.near) * (own ? 1 + 1.1 * zoom + 26 * out * out * out : 1);
      suns.set(k ? [kx + (s.x - k.x) * z, ky + (s.y - k.y) * z, size, own ? zoom : s.near] : [s.x, s.y, size, s.near], i * 4);
    });
    if (sky) sky.draw({ flying: !!k, t: still ? 0 : t / 1000 % 3600, hx, hy, e, cx: k ? k.x : 0, cy: k ? k.y : 0, kx, ky, z, v: Math.min(0.42, rush * 9 + out * 0.4), l: out * out, suns });
    if ((sky && !still) || (at >= 0 && zoom !== goal)) raf = win.requestAnimationFrame(frame);
  }

  // ---- the hand
  const hold = (ev) => {
    const free = !ev.target?.closest?.('.yt-card, .yt-close');
    touch = ev.pointerType === 'touch';
    if (holds) speed = Math.min(60, speed + Math.hypot(ev.clientX - hx, ev.clientY - hy) * 0.25);
    hx = ev.clientX; hy = ev.clientY; moved = ev.timeStamp || now();
    holds = free;
    wrap.classList.toggle('yt-hole', free && !!sky && at < 0 && !touch);
    wake();
  };
  const drop = () => { holds = false; wrap.classList.remove('yt-hole'); wake(); };
  wrap.addEventListener('pointermove', hold);
  wrap.addEventListener('pointerdown', hold);
  wrap.addEventListener('pointerleave', drop);
  wrap.addEventListener('pointercancel', drop);
  wrap.addEventListener('pointerup', (ev) => { if (ev.pointerType === 'touch') drop(); });
  // the page under it stays where it is
  wrap.addEventListener('wheel', (ev) => ev.preventDefault(), { passive: false });
  // a press on the sky is only play; while it asks, the sky is "no"
  wrap.addEventListener('click', (ev) => { if (at >= 0 && !card.hidden && (ev.target === wrap || ev.target === canvas)) home(); });
  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (at >= 0 && !card.hidden) home(); else closeTravel(); return; }
    if (e.key !== 'Tab') return;
    // the keys stay in the screen while it is open
    const f = [...wrap.querySelectorAll('a[href], button')].filter((n) => !n.closest('[hidden]') && !(at >= 0 && n.classList.contains('yt-star')));
    if (!f.length) return;
    const i = f.indexOf(doc.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });
  const onSize = () => size();
  // come back to by the Back button, the page wakes as it was left: with this open
  const onShow = (ev) => { if (ev.persisted) closeTravel(); };
  win.addEventListener('resize', onSize);
  win.addEventListener('pageshow', onShow);
  return {
    wrap, start,
    end() {
      dead = true; if (raf) win.cancelAnimationFrame(raf); raf = 0;
      win.removeEventListener('resize', onSize); win.removeEventListener('pageshow', onShow);
      wrap.classList.add('yt-out');
      setTimeout(() => { wrap.remove(); sky?.free(); sky = null; }, still ? 0 : 340);
    },
  };
}

export function openTravel({ doc = globalThis.document, here = HERE ?? hereOf() } = {}) {
  if (!doc?.body || typeof doc.createElement !== 'function') return null;   // no page to draw it on
  if (live) return live.wrap;
  styles(doc);
  back = doc.activeElement;
  live = build(doc, here);
  doc.body.appendChild(live.wrap);
  live.start();
  // the page under it is not painted once the sky has covered it: it is a whole room there, and Firefox was drawing both
  const mine = live;
  setTimeout(() => { if (live === mine) doc.documentElement.classList.add('y3k-away'); }, 650);
  live.wrap.focus?.({ preventScroll: true });   // the screen, not a star: a star in hand shows its name
  return live.wrap;
}
export function closeTravel() {
  if (!live) return;
  const was = live;
  live = null;
  globalThis.document?.documentElement.classList.remove('y3k-away');
  was.end();
  try { back?.focus?.({ preventScroll: true }); } catch { /* gone */ }
  back = null;
}
export const travelOpen = () => !!live;

// a door for a site that has none: the belt at a corner (br, bl, tr or tl: clear of the site's own)
export function mountTravelButton({ doc = globalThis.document, corner = 'br', here = HERE ?? hereOf() } = {}) {
  if (!doc?.body || doc.querySelector('.y3k-travel-button')) return null;
  styles(doc);
  const b = el(doc, 'button', 'y3k-travel-button' + (/^(bl|tl|tr)$/.test(corner) ? ' yt-' + corner : ''));
  b.type = 'button';
  b.dataset.here = here || '';
  b.title = 'Travel: airden, univispira, yearthreethousand';
  b.setAttribute('aria-label', b.title);
  b.appendChild(beltIcon(doc, here));
  b.addEventListener('click', () => openTravel({ doc }));
  doc.body.appendChild(b);
  return b;
}

// Loaded as a page's own script with ?button=1 (and &corner=bl, tl or tr), it puts
// its door in; with ?links=1 or ?button=1, any link to #travel on the page opens it
// too, and wears the belt. &here=airden says which of the three a page is, where its
// address does not (a copy on this computer).
let HERE = null;
try {
  const q = new URL(import.meta.url).searchParams;
  const doc = globalThis.document;
  if (PLACES.some((p) => p.id === q.get('here'))) HERE = q.get('here');
  if (doc && (q.get('button') === '1' || q.get('links') === '1')) {
    const start = () => {
      if (q.get('button') === '1') mountTravelButton({ doc, corner: q.get('corner') || 'br' });
      for (const a of doc.querySelectorAll('a[href="#travel"]')) { styles(doc); a.prepend(beltIcon(doc, HERE ?? hereOf())); }
      doc.addEventListener('click', (e) => {
        const a = e.target?.closest?.('a[href="#travel"]');
        if (a) { e.preventDefault(); openTravel({ doc }); }
      });
    };
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
  }
} catch { /* imported where there is no page */ }
