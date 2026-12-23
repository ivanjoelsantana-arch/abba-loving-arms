// backdrops.mjs: makes the section backgrounds once -> work/<slug>/photos/bg-*.webp|svg
// Everything is generated from the logo and the brand colours. No stock images.
//   silk     folded satin, lit from one side
//   relief   the logo pressed into paper / velvet, like embossed stationery (transparent, works on any colour)
//   window   late light through a window, for the phone call
//   halo     the logo's heart blurred into a soft glow, behind the opening photo
//   ribbon   engraved hairlines that follow the gold thread in "how it starts"
// Run with --force to redraw, or --force=name to redraw one.
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import config from '../../site.config.mjs';

const OUT = `work/${config.slug}/photos`;
mkdirSync(OUT, { recursive: true });
const flag = process.argv.find(a => a.startsWith('--force'));
const want = f => !existsSync(`${OUT}/${f}`) || flag === '--force' || flag === `--force=${f.replace(/^bg-|\.\w+$/g, '')}`;

/* ---------- colour: ramps are mixed in OKLab so purple never goes grey ---------- */
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lab = ([L, C, h]) => [L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)];
const rgb = ([L, a, b]) => {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]
    .map(v => 255 * clamp(v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055));
};
const ramp = stops => { // [[t, [L, C, h]], ...]
  const N = 1024, lut = new Float32Array(N * 3), st = stops.map(([t, c]) => [t, lab(c)]);
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1); let k = 0; while (k < st.length - 2 && t > st[k + 1][0]) k++;
    const f = smooth(st[k][0], st[k + 1][0], t), c = rgb(st[k][1].map((v, j) => v + (st[k + 1][1][j] - v) * f));
    lut.set(c, i * 3);
  }
  return lut;
};
let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

function save(name, w, h, px, q = 86) {
  // PAM is a plain header + RGBA bytes, so the pixels go to cwebp-ready PNG without any piping
  const tmp = `${OUT}/${name}.png`, pam = `${OUT}/${name}.pam`;
  writeFileSync(pam, Buffer.concat([Buffer.from(`P7\nWIDTH ${w}\nHEIGHT ${h}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`), Buffer.from(px.buffer)]));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', pam, '-frames:v', '1', '-update', '1', tmp]);
  rmSync(pam);
  execFileSync('cwebp', ['-quiet', '-q', String(q), '-alpha_q', '80', '-sharp_yuv', '-m', '6', tmp, '-o', `${OUT}/${name}.webp`]);
  rmSync(tmp); console.log('backdrop', name);
}

/* ---------- silk ---------- */
function silk(name, { w, h, zoom, angle, seed, stretch = 2.6, relief = 1, stops, sheen, sheenAmt = .5, shade = 1, fade, q }) {
  const H = new Float32Array(w * h), ca = Math.cos(angle), sa = Math.sin(angle);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = (x - w / 2) / h * zoom, Y = (y - h / 2) / h * zoom;
    let u = X * ca + Y * sa, v = (-X * sa + Y * ca) / stretch;
    // slow bends first, then folds that gather and release along the cloth
    u += .95 * Math.sin(v * 1.9 + seed) + .42 * Math.sin(v * 3.7 - u * .55 + seed * 2.3);
    v += .3 * Math.sin(u * 1.15 + seed * 1.7);
    u += .22 * Math.sin(v * 6.1 + u * 1.3 + seed * .6);
    const a = Math.sin(u * 2.1 + .8 * Math.sin(v * 2.2 + seed)), b = Math.sin(u * 4.7 + v * 1.8 + seed * 3.1), c = Math.sin(u * 9.3 - v * 2.6 + seed);
    H[y * w + x] = .62 * a + .2 * b * (.55 + .45 * a) + .05 * c * (.5 + .5 * b);
  }
  const lut = ramp(stops), sh = sheen && rgb(lab(sheen)), px = new Uint8ClampedArray(w * h * 4);
  const k = h / zoom * .42 * relief, l = [-.52, -.6, .61], hv = [-.29, -.335, .897];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, x0 = Math.max(0, x - 1), x1 = Math.min(w - 1, x + 1), y0 = Math.max(0, y - 1) * w, y1 = Math.min(h - 1, y + 1) * w;
    const dx = (H[y * w + x1] - H[y * w + x0]) * .5 * k, dy = (H[y1 + x] - H[y0 + x]) * .5 * k, n = 1 / Math.hypot(dx, dy, 1);
    const nx = -dx * n, ny = -dy * n, d = Math.max(0, nx * l[0] + ny * l[1] + n * l[2]), sp = Math.max(0, nx * hv[0] + ny * hv[1] + n * hv[2]);
    const t = clamp((d * .74 + sp ** 9 * .3 + (H[i] + .85) * .1 - .06) * shade), g = sheen ? sp ** 34 * sheenAmt : 0, j = Math.round(t * 1023) * 3, dz = (rnd() - .5) * 2.4;
    for (let c = 0; c < 3; c++) { const b = lut[j + c]; const v = b + (sheen ? (sh[c] - b) * g : 0); px[i * 4 + c] = (fade ? 255 + (v - 255) * fade(x / w, y / h) : v) + dz; }
    px[i * 4 + 3] = 255;
  }
  save(name, w, h, px, q);
}

/* ---------- logo outlines ---------- */
const svg = readFileSync('../abba-logo-with-tagline-color-round-5.svg', 'utf8');
const D = [...svg.matchAll(/<path fill="[^"]+" d="([^"]+)"/g)].slice(0, 2).map(m => m[1]);
const polys = d => {
  const out = []; let cur, x = 0, y = 0;
  for (const [, c, a] of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    const n = (a.match(/-?[\d.]+/g) || []).map(Number);
    if (c === 'M') { cur = [[x, y] = n]; out.push(cur); for (let i = 2; i < n.length; i += 2) cur.push([x, y] = [n[i], n[i + 1]]); }
    if (c === 'L') for (let i = 0; i < n.length; i += 2) cur.push([x, y] = [n[i], n[i + 1]]);
    if (c === 'C') for (let i = 0; i < n.length; i += 6) {
      for (let s = 1; s <= 6; s++) { const t = s / 6, m = 1 - t; cur.push([0, 1].map(k => m ** 3 * [x, y][k] + 3 * m * m * t * n[i + k] + 3 * m * t * t * n[i + 2 + k] + t ** 3 * n[i + 4 + k])); }
      x = n[i + 4]; y = n[i + 5];
    }
  }
  return out;
};
function fill(mask, w, h, shapes, S, ox, oy) { // non-zero fill, 4x vertical and exact horizontal coverage
  const SS = 4, rows = Array.from({ length: h * SS }, () => []);
  for (const p of shapes) for (let i = 0; i < p.length; i++) {
    let [ax, ay] = p[i], [bx, by] = p[(i + 1) % p.length]; ax = ax * S + ox; bx = bx * S + ox; ay = (ay * S + oy) * SS; by = (by * S + oy) * SS;
    if (ay === by) continue; const dir = ay < by ? 1 : -1; if (dir < 0) [ax, ay, bx, by] = [bx, by, ax, ay];
    for (let r = Math.max(0, Math.ceil(ay - .5)); r < Math.min(h * SS, by - .5); r++) rows[r].push([ax + (bx - ax) * (r + .5 - ay) / (by - ay), dir]);
  }
  rows.forEach((e, r) => {
    e.sort((a, b) => a[0] - b[0]); let wn = 0; const o = Math.floor(r / SS) * w;
    for (let i = 0; i < e.length - 1; i++) {
      wn += e[i][1]; if (!wn) continue; const a = clamp(e[i][0], 0, w), b = clamp(e[i + 1][0], 0, w);
      for (let x = Math.floor(a); x < Math.min(w, Math.ceil(b)); x++) mask[o + x] = Math.min(1, mask[o + x] + (Math.min(b, x + 1) - Math.max(a, x)) / SS);
    }
  });
}
function blur(src, w, h, r) {
  let a = Float32Array.from(src), b = new Float32Array(w * h);
  const pass = (A, B, n, m, sx, sy) => { for (let j = 0; j < m; j++) { let s = 0; const o = j * sy; for (let i = -r; i <= r; i++) s += A[o + clamp(i, 0, n - 1) * sx]; for (let i = 0; i < n; i++) { B[o + i * sx] = s / (2 * r + 1); s += A[o + Math.min(n - 1, i + r + 1) * sx] - A[o + Math.max(0, i - r) * sx]; } } };
  for (let i = 0; i < 3; i++) { pass(a, b, w, h, 1, w); pass(b, a, h, w, w, 1); }
  return a;
}
function relief(name, { w, h, S, ox, oy, hi, lo, face, amt }) {
  const m = new Float32Array(w * h); for (const d of D) fill(m, w, h, polys(d), S, ox, oy);
  const a = blur(m, w, h, Math.round(S * .9)), b = blur(m, w, h, Math.round(S * 3.2)), sh = blur(m, w, h, Math.round(S * 7)), px = new Uint8ClampedArray(w * h * 4);
  const H = rgb(lab(hi)), L = rgb(lab(lo)), off = Math.round(S * 5);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x, g = (A, k) => ((A[i - 1] - A[i + 1]) * .64 + (A[i - w] - A[i + w]) * .77) * k;
    const e = -(g(a, S * .9) + g(b, S * 2.2));                                    // lit from the top left
    const cast = Math.max(0, sh[clamp(y - off, 0, h - 1) * w + clamp(x - off, 0, w - 1)] - m[i]) * .34;
    const v = clamp(e * amt + m[i] * face, -1, 1) - cast * (1 - m[i]), c = v > 0 ? H : L;
    px.set([c[0], c[1], c[2], Math.min(255, Math.abs(v) * 255)], i * 4);
  }
  save(name, w, h, px, 82);
}

/* ---------- the logo's heart, and smooth lines for the ribbon ---------- */
const HEART = 'M0 -112C-22 -158 -70 -190 -124 -190C-196 -190 -244 -138 -244 -68C-244 62 -112 176 0 256C112 176 244 62 244 -68C244 -138 196 -190 124 -190C70 -190 22 -158 0 -112Z';
const f1 = n => +n.toFixed(1);
const curve = (p, closed) => { // Catmull-Rom -> cubic
  const n = p.length, at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2); d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(f1).join(' ')}`; }
  return d + (closed ? 'Z' : '');
};
const hex = c => '#' + rgb(lab(c)).map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const write = (name, body) => { writeFileSync(`${OUT}/${name}.svg`, body); console.log('backdrop', name); };

const GOLD = [.692, .108, 79.9], GOLD_LT = [.83, .09, 84], PURPLE = [.303, .113, 303.2];

/* ================= the set ================= */
if (want('bg-silk-night.webp')) silk('bg-silk-night', { w: 2000, h: 1300, zoom: 3.1, angle: .5, seed: 1.4, relief: 1.05, stops: [[0, [.12, .05, 300]], [.35, [.175, .066, 301]], [.65, [.235, .092, 302]], [.88, [.33, .125, 303]], [1, [.43, .14, 304]]], sheen: [.62, .14, 306], sheenAmt: .22, q: 95 });
if (want('bg-silk-purple.webp')) silk('bg-silk-purple', { w: 2800, h: 1200, zoom: 2.7, angle: -.42, seed: 4.2, relief: 1.1, stops: [[0, [.17, .07, 301]], [.3, [.245, .098, 302]], [.6, [.315, .122, 303]], [.85, [.385, .138, 304]], [1, [.47, .15, 305]]], sheen: GOLD, sheenAmt: .2, q: 95 });
if (want('bg-silk-pearl.webp')) silk('bg-silk-pearl', { w: 2000, h: 1300, zoom: 3.6, angle: .7, seed: 5.3, relief: 1.05, stops: [[0, [.84, .05, 305]], [.35, [.89, .036, 305]], [.65, [.94, .02, 307]], [.88, [.975, .009, 308]], [1, [.99, .004, 310]]], sheen: [.97, .03, 88], sheenAmt: .5, q: 97,
  // fades to pure white (left and bottom) and is multiplied onto the page, so there is no CSS mask to leave streaks
  fade: (x, y) => .74 * smooth(.2, .78, x + y * .1) * (1 - smooth(.48, .78, y)) });
if (want('bg-relief-paper.webp')) relief('bg-relief-paper', { w: 1200, h: 1248, S: 2.2, ox: 600, oy: 492, hi: [.998, .002, 90], lo: [.55, .085, 303], face: .1, amt: 1.5 });
if (want('bg-relief-velvet.webp')) relief('bg-relief-velvet', { w: 1200, h: 1248, S: 2.2, ox: 600, oy: 492, hi: [.6, .15, 305], lo: [.13, .055, 301], face: .16, amt: 1.6 });

if (want('bg-window.webp')) { // four tall panes, slanted across a wall, softer the further the light travels
  const w = 1200, h = 1100, px = new Uint8ClampedArray(w * h * 4), warm = lab([.8, .1, 78]), cool = lab([.62, .13, 312]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const Y = y / h, u = (x / w - .24 - Y * .2) / (.44 + Y * .1), v = (Y - .07 - u * .13) / .74, s = .012 + .05 * clamp(v);
    let a = smooth(-s, s, u) * smooth(-s, s, 1 - u) * smooth(-s, s, v) * smooth(-s * 1.6, s * 1.6, 1 - v);
    a *= 1 - (1 - smooth(.008, .016 + s, Math.abs(u - .5))) * .92;
    for (const b of [1 / 3, 2 / 3]) a *= 1 - (1 - smooth(.005, .01 + s * .8, Math.abs(v - b))) * .88;
    a *= .86 + .14 * Math.sin(u * 26 + Math.sin(v * 5) * 1.6) * smooth(.2, .8, u);                 // sheer curtain
    const mix = clamp(v * .8 + u * .25), c = rgb(warm.map((q, k) => q + (cool[k] - q) * mix)), i = (y * w + x) * 4;
    px.set([c[0], c[1], c[2], a * (1 - v * .45) * 255], i);
  }
  save('bg-window', w, h, px, 84);
}

if (want('bg-halo.webp')) { // the logo's heart, blurred until it is only a glow
  const w = 800, h = 800, S = .92, m = new Float32Array(w * h), px = new Uint8ClampedArray(w * h * 4);
  fill(m, w, h, [polys(HEART)[0].map(([x, y]) => [x, y - 20])], S, w / 2, h / 2);
  const g = blur(m, w, h, 42), c = rgb(lab([.52, .15, 304]));
  for (let i = 0; i < w * h; i++) { const a = g[i] * .44, dz = (rnd() - .5) * 2.4; px.set([...c.map(v => 255 + (v - 255) * a + dz), 255], i * 4); }
  save('bg-halo', w, h, px, 96);
}
if (want('bg-ribbon.svg')) {
  const L = [], N = 38; // a twisted ribbon: lines cross each other the way satin turns over
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1) - .5, p = [];
    for (let x = -40; x <= 2040; x += 80) { const u = x / 2000, tw = Math.cos(u * 7.2 + .5) * 215 + 60 * Math.sin(u * 3); p.push([x, 360 + 120 * Math.sin(u * 6.6 + 1) + t * tw + 26 * Math.sin(u * 11 + t * 3.4)]); }
    L.push(`<path d="${curve(p, false)}" stroke="${hex(i % 6 === 3 ? GOLD : PURPLE)}" stroke-opacity="${(i % 6 === 3 ? .7 : .26).toFixed(2)}"/>`);
  }
  write('bg-ribbon', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 720" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke-width="1.3">${L.join('')}</g></svg>`);
}
