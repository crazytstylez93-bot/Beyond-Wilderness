/* One cave scene, six drawing styles. Each style is a "pen" that draws the same shapes its own way. */
const TAU = Math.PI * 2, INK = '#15100e', W = 720, H = 480, H_ = H;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(Math.max(0, Math.min(255, v + (q[i] - v) * t))).toString(16).padStart(2, '0')).join(''); };
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIRE = { x: 392, y: 408 }, TORCH = { x: 356, y: 250 };

function trace(c, p, o = {}) {
  const n = p.length / 2; c.beginPath();
  if (o.hard || n < 3) { c.moveTo(p[0], p[1]); for (let i = 1; i < n; i++) c.lineTo(p[2 * i], p[2 * i + 1]); if (!o.open) c.closePath(); return; }
  if (o.open) { c.moveTo(p[0], p[1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2; c.quadraticCurveTo(p[2 * i], p[2 * i + 1], e ? p[2 * n - 2] : (p[2 * i] + p[2 * i + 2]) / 2, e ? p[2 * n - 1] : (p[2 * i + 1] + p[2 * i + 3]) / 2); } return; }
  const l = 2 * n - 2; c.moveTo((p[l] + p[0]) / 2, (p[l + 1] + p[1]) / 2);
  for (let i = 0; i < n; i++) { const k = (i + 1) % n; c.quadraticCurveTo(p[2 * i], p[2 * i + 1], (p[2 * i] + p[2 * k]) / 2, (p[2 * i + 1] + p[2 * k + 1]) / 2); } c.closePath();
}
const ov = (x, y, rx, ry, n = 8) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + .2; p.push(x + Math.cos(a) * rx * 1.06, y + Math.sin(a) * ry * 1.06); } return p; };
const jit = (p, r, a) => p.map(v => v + (r() - .5) * 2 * a);
const bounds = p => { let a = 1e9, b = 1e9, d = -1e9, e = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); d = Math.max(d, p[i]); b = Math.min(b, p[i + 1]); e = Math.max(e, p[i + 1]); } return [a, b, d, e]; };

/* ---- the scene: s = solid shape, l = line, z = depth 0 far .. 4 near ---- */
function scene(P, f) {
  const R = rng(7), sw = [0, 1, .4][f], s = P.s, l = P.l;
  s([-30, -30, 750, -30, 750, 510, -30, 510], '#2b2228', { hard: 1, z: 3, flat: 1, lw: 0, tag: 'rock' });
  s([34, 520, 22, 300, 66, 128, 190, 48, 360, 24, 532, 40, 655, 108, 704, 260, 704, 520], '#6d5442', { z: 0, lw: 5, tag: 'wall' });
  for (let r = 0; r < 6; r++) for (let x = 20 + (r % 2) * 40; x < 700;) {
    const w = 58 + R() * 44, y = 64 + r * 53, cx = x + w / 2, cy = y + 24, tone = R();
    if (((cx - 362) / 296) ** 2 + ((cy - 372) / 318) ** 2 < 1 && !(cx > 505 && cy > 150)) s([x + 3, y + 8, x + 12, y + 1, x + w - 12, y + 2, x + w - 3, y + 10, x + w - 4, y + 38, x + w - 14, y + 47, x + 12, y + 46, x + 2, y + 38], mix('#6a5040', '#8f7055', tone), { z: 0, lw: 2, soft: 1, tag: 'stone' });
    x += w;
  }
  /* mouth of the cave and what lives outside */
  s([522, 400, 514, 268, 548, 180, 610, 152, 664, 184, 692, 276, 690, 400], '#4b3a34', { z: 1, lw: 4 });
  s([540, 398, 534, 272, 562, 200, 610, 176, 652, 204, 674, 280, 672, 398], '#123036', { z: 0, lw: 3, tag: 'night' });
  s(ov(632, 226, 13, 13), '#cfe3c4', { z: 0, lw: 0, tag: 'moon' });
  for (const [x, h, w] of [[566, 150, 8], [592, 120, 6], [648, 160, 10]]) { s([x - w, 392, x - w * .6, 392 - h * .6, x - 2, 392 - h, x + w * .5, 392 - h * .6, x + w, 392], '#0b1d20', { z: 1, lw: 0, tag: 'tree' }); l([x, 392 - h * .55, x + 12, 392 - h * .8, x + 20, 392 - h * .86], '#0b1d20', 4, { z: 1, tag: 'tree' }); l([x, 392 - h * .45, x - 12, 392 - h * .66, x - 17, 392 - h * .8], '#0b1d20', 3.4, { z: 1, tag: 'tree' }); }
  /* floor */
  s([-40, 392, 110, 378, 360, 370, 600, 380, 760, 394, 760, 540, -40, 540], '#7c6047', { z: 1, lw: 3.5, tag: 'floor' });
  for (const [x, y, r] of [[330, 462, 8], [472, 458, 11], [226, 458, 6], [642, 440, 13], [520, 396, 7]]) s(ov(x, y, r * 1.5, r * .7), '#5d4a3b', { z: 2, lw: 2 });
  /* wall things: horned skull, shelf, chalk die */
  l([110, 172, 80, 162, 64, 184, 74, 208, 92, 202], '#b9a688', 9, { z: 1 }); l([136, 172, 166, 162, 182, 184, 172, 208, 154, 202], '#b9a688', 9, { z: 1 });
  s([102, 170, 123, 160, 144, 170, 142, 194, 133, 208, 130, 230, 116, 230, 113, 208, 104, 194], '#dccdaa', { z: 1, lw: 2.8 });
  s(ov(114, 188, 5, 6), INK, { z: 1, lw: 0, tag: 'hole' }); s(ov(132, 188, 5, 6), INK, { z: 1, lw: 0, tag: 'hole' }); l([123, 204, 123, 212], INK, 2.4, { z: 1 });
  s([414, 192, 506, 190, 507, 202, 413, 204], '#8a5d35', { hard: 1, z: 1, lw: 2.6 });
  s([426, 190, 420, 172, 430, 158, 450, 158, 460, 172, 454, 190], '#a4583a', { z: 1, lw: 2.6 }); l([428, 159, 452, 159], '#c77a52', 4, { z: 1 });
  s([474, 190, 474, 170, 480, 164, 480, 154, 490, 154, 490, 164, 496, 170, 496, 190], '#5f7f74', { hard: 1, z: 1, lw: 2.6 });
  l([310, 96, 340, 113, 340, 147, 310, 164, 280, 147, 280, 113, 310, 96], '#d9ceb2', 2.6, { z: 0, hard: 1, tag: 'chalk' }); l([310, 108, 331, 143, 289, 143, 310, 108], '#d9ceb2', 2.2, { z: 0, hard: 1, tag: 'chalk' });
  for (const q of [[310, 96, 310, 108], [340, 147, 331, 143], [280, 147, 289, 143], [340, 113, 310, 108, 280, 113], [331, 143, 310, 164, 289, 143]]) l(q, '#d9ceb2', 1.8, { z: 0, hard: 1, tag: 'chalk' });
  /* bed */
  s([14, 446, 12, 404, 56, 384, 160, 382, 208, 402, 212, 440, 150, 458, 56, 460], '#a07c46', { z: 2, lw: 3.4 });
  for (let i = 0; i < 11; i++) { const x = 24 + i * 17; l([x, 440 + (i % 3) * 5, x - 8 + R() * 10, 456 + R() * 7], '#c9a25d', 2.2, { z: 2, thin: 1 }); }
  s([72, 440, 78, 400, 110, 386, 170, 384, 206, 400, 208, 424, 190, 434, 172, 428, 150, 442, 130, 432, 106, 446], '#6f4a37', { z: 2, lw: 3, fur: 1 });
  s([20, 402, 28, 380, 62, 372, 88, 384, 84, 404, 44, 412], '#cbb890', { z: 2, lw: 2.8 });
  /* vines */
  P.vine([642, 210, 668, 250, 650, 300, 676, 350, 652, 398 + sw * 2], 9, f + 1, sw);
  P.vine([660, 416, 610, 432 + sw * 3, 566, 420 - sw * 4, 524, 438 + sw * 3, 486, 432, 462, 408 - sw * 5, 474, 384 - sw * 4, 492, 388 - sw * 2], 15, f, sw);
  /* thornling */
  const ty = 366 - sw * 7, sp = []; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, q = i % 2 ? 25 : 37 + (i * 7 % 5); sp.push(600 + Math.cos(a) * q, ty + Math.sin(a) * q * .92); }
  l([590, ty + 22, 584, 398, 576, 402], '#2b3a22', 5, { z: 2 }); l([610, ty + 22, 616, 398, 624, 402], '#2b3a22', 5, { z: 2 });
  s(sp, '#3f5a2c', { hard: 1, z: 2, lw: 2.8, tag: 'thorn' }); l([584, ty - 14, 600, ty - 22, 618, ty - 12], '#7c9a4a', 3, { z: 2, tag: 'thorn' });
  P.eye(590, ty - 1, 6.5, '#ffe36b'); P.eye(608, ty - 1, 6.5, '#ffe36b'); l([586, ty + 13, 593, ty + 17, 600, ty + 12, 607, ty + 17, 613, ty + 12], INK, 2.6, { z: 2, hard: 1 });
  P.eye(569, 300, 3.4, '#c8f08a'); P.eye(580, 300, 3.4, '#c8f08a'); 
  /* fire */
  for (const [x, y] of [[352, 432], [372, 442], [400, 445], [428, 438], [438, 426]]) s(ov(x, y, 13, 8), '#85786c', { z: 2, lw: 2.6 });
  s([356, 424, 352, 414, 420, 432, 424, 442], '#5b3a24', { hard: 1, z: 2, lw: 2.8 }); s([430, 424, 434, 413, 366, 430, 362, 440], '#70492c', { hard: 1, z: 2, lw: 2.8 });
  P.flame(394, 428, 1.5, f);
  /* the wanderer */
  const b = -sw * 1.6;
  l([262, 378, 254, 418], '#3b3038', 9, { z: 3, limb: 1 }); l([284, 378, 294, 418], '#3b3038', 9, { z: 3, limb: 1 });
  s([238, 428, 240, 416, 258, 412, 264, 428], '#4d3526', { z: 3, lw: 2.8 }); s([284, 428, 286, 413, 300, 412, 314, 420, 314, 428], '#4d3526', { z: 3, lw: 2.8 });
  s([252, 312 + b, 222, 316 + b - sw * 6, 196, 306 + sw * 7, 184, 318 + sw * 8, 200, 328 + sw * 6, 224, 334 + b, 254, 324 + b], '#c33a28', { z: 3, lw: 2.8 });
  l([222, 392, 212, 322 + b], '#7b5534', 9, { z: 3, limb: 1 }); s([204, 328 + b, 198, 306 + b, 212, 296 + b, 224, 308 + b, 220, 328 + b], '#8e8478', { z: 3, lw: 2.8 });
  l([250, 330 + b, 234, 346 + b, 220, 356 + b], '#5a4733', 11, { z: 3, limb: 1 }); s(ov(219, 358 + b, 7, 6.5), '#e4d6bd', { z: 3, lw: 2.4 });
  s([234, 398, 240, 344 + b, 252, 306 + b, 290, 304 + b, 304, 342 + b, 314, 394, 298, 386, 288, 402, 272, 390, 258, 404, 248, 390], '#6b5638', { z: 3, lw: 3.2 });
  s([258, 356 + b, 282, 352 + b, 284, 374 + b, 260, 377 + b], '#8a6f45', { hard: 1, z: 3, lw: 2 }); for (const x of [262, 270, 278]) l([x, 352 + b, x + 1, 359 + b], INK, 1.8, { z: 3 });
  s([226, 292 + b, 218, 250 + b, 232, 212 + b, 256, 194 + b, 238, 176 + b, 208, 182 + b + sw * 2, 244, 156 + b, 290, 180 + b, 318, 214 + b, 326, 256 + b, 314, 294 + b, 270, 306 + b], '#5d4a35', { z: 3, lw: 3.2 });
  s(ov(281, 256 + b, 35, 35), '#e4d6bd', { z: 3, lw: 2.8 });
  s([246, 250 + b, 250, 222 + b, 282, 212 + b, 314, 226 + b, 317, 246 + b, 304, 234 + b, 298, 246 + b, 284, 232 + b, 274, 246 + b, 264, 236 + b], '#3f3133', { hard: 1, z: 3, lw: 2.4 });
  for (const x of [269, 300]) s(ov(x, 263 + b, 10.5, 12.5), '#a88f86', { z: 3, lw: 0, tag: 'ring' });
  if (f === 2 && P.blink !== 0) { l([265, 262 + b, 275, 263 + b], INK, 3, { z: 3 }); l([294, 263 + b, 304, 262 + b], INK, 3, { z: 3 }); }
  else P.pupils(270, 261 + b, 299, 261 + b);
  l([261, 249 + b, 274, 246 + b], INK, 2.6, { z: 3 }); l([293, 245 + b, 306, 249 + b], INK, 2.6, { z: 3 }); l([278, 279 + b, 285, 276 + b, 292, 279 + b], INK, 2.4, { z: 3 });
  s([238, 304 + b, 252, 292 + b, 284, 300 + b, 312, 290 + b, 314, 304 + b, 288, 318 + b, 254, 316 + b], '#d8452f', { z: 3, lw: 2.8 });
  l([356, 262 + b, 342, 318 + b], '#7b5534', 7, { z: 3, limb: 1 }); s([348, 272 + b, 349, 254 + b, 364, 254 + b, 364, 274 + b], '#4a3528', { z: 3, lw: 2.4 });
  P.flame(357, 256 + b, .8, (f + 1) % 3);
  l([296, 326 + b, 320, 330 + b, 344, 304 + b], '#5a4733', 11, { z: 3, limb: 1 }); s(ov(346, 303 + b, 7.5, 7), '#e4d6bd', { z: 3, lw: 2.4 });
  /* near rocks */
  s([-20, 500, -10, 462, 40, 452, 78, 478, 96, 510], '#3a2f33', { z: 4, lw: 3.6, tag: 'near' }); s([612, 510, 636, 470, 690, 458, 740, 476, 750, 510], '#3a2f33', { z: 4, lw: 3.6, tag: 'near' });
}

/* helpers shared by pens */
const smooth = (p, step = 7) => { const q = []; const n = p.length / 2; for (let i = 0; i < n - 1; i++) { const g = k => [p[2 * Math.max(0, Math.min(n - 1, k))], p[2 * Math.max(0, Math.min(n - 1, k)) + 1]], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], m = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step)); for (let k = 0; k < m; k++) { const t = k / m, h = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); q.push([h(0), h(1)]); } } q.push([p[2 * n - 2], p[2 * n - 1]]); return q; };
function flamePts(x, y, s, k, f) { const h = 50 * s * k * [1, 1.14, .95][f], w = 15 * s * k, q = [-4, 5, 1][f] * s * k; return [x - w * .9, y - 2, x - w * 1.25, y - h * .3, x - w * .5, y - h * .55, x + q * .3 - w * .25, y - h * .8, x + q * 1.5, y - h * 1.12, x + w * .35 + q * .5, y - h * .7, x + w * .9, y - h * .5, x + w * 1.25, y - h * .22, x + w * .8, y - 1, x, y + w * .3]; }
const leaf = (x, y, a, L, fat = .5) => { const r = (u, v) => [x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v]; return [...r(0, 0), ...r(L * .45, -L * fat), ...r(L * 1.25, 0), ...r(L * .45, L * fat)]; };
function vineWith(P, p, w, seed, o = {}) {
  const q = smooth(p), n = q.length, col = o.col || '#35702f';
  for (let i = 0; i < n - 1; i += 3) P.l(q.slice(i, i + 5).flat(), col, Math.max(3, w * (1 - i / n * .75)), { z: 2, limb: 1, tag: 'vine', back: 1 });
  for (let i = 0; i < n - 1; i += 3) P.l(q.slice(i, i + 5).flat(), col, Math.max(3, w * (1 - i / n * .75)), { z: 2, tag: 'vine', top: 1 });
  for (let i = 2 + seed % 2; i < n - 2; i += 3) { const a = Math.atan2(q[i + 1][1] - q[i][1], q[i + 1][0] - q[i][0]), sd = i % 2 ? 1 : -1, r = w * (1 - i / n * .75) / 2, x = q[i][0] - Math.sin(a) * r * sd, y = q[i][1] + Math.cos(a) * r * sd;
    if (i % 4 === 0) P.s([x - Math.cos(a) * 3, y - Math.sin(a) * 3, x + Math.cos(a) * 3, y + Math.sin(a) * 3, x - Math.sin(a) * 9 * sd, y + Math.cos(a) * 9 * sd], '#d3c48a', { hard: 1, z: 2, lw: 1.6, tag: 'spike' });
    else P.s(leaf(x, y, a + sd * 1.1, 9 + w * .55, .42), i % 3 ? '#4f9238' : '#6db344', { z: 2, lw: 2, tag: 'vine' }); }
}
function lights(c, amb, warm = 1, f = 0) {
  const cv = document.createElement('canvas'); cv.width = W / 4; cv.height = H / 4; const d = cv.getContext('2d'); d.scale(.25, .25); d.fillStyle = amb; d.fillRect(0, 0, W, H); d.globalCompositeOperation = 'destination-out';
  const L = [[FIRE.x, FIRE.y - 30, 330 + f * 6], [TORCH.x, TORCH.y, 200 + f * 4], [612, 300, 90]];
  L.forEach(([x, y, r], i) => { const g = d.createRadialGradient(x, y, 0, x, y, r), a = i === 2 ? .45 : 1; g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.4, `rgba(0,0,0,${.85 * a})`); g.addColorStop(.75, `rgba(0,0,0,${.35 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.fillRect(0, 0, W, H); });
  c.drawImage(cv, 0, 0, W, H); c.globalCompositeOperation = 'lighter';
  L.slice(0, 2).forEach(([x, y, r]) => { const g = c.createRadialGradient(x, y, 0, x, y, r * .8); g.addColorStop(0, `rgba(255,140,40,${.36 * warm})`); g.addColorStop(.5, `rgba(220,90,25,${.13 * warm})`); g.addColorStop(1, 'rgba(200,60,10,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }); c.globalCompositeOperation = 'source-over';
}
const dot = (c, x, y, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); };

/* ---- A. storybook ink ---- */
function inkPen(c, f, o = {}) {
  const r = rng(40 + f * 11), J = o.j ?? 1.1, k = o.k ?? 1;
  const P = {
    s(p, col, q = {}) { const pts = jit(p, r, J * (q.soft ? 1.6 : 1)); trace(c, pts, q); c.fillStyle = col; c.fill();
      if (o.hatch !== 0 && !['hole', 'moon', 'night', 'rock', 'spike', 'tree', 'ring'].includes(q.tag)) { const [x0, y0, x1, y1] = bounds(p), w = x1 - x0, h = y1 - y0; c.save(); trace(c, pts, q); c.clip(); c.strokeStyle = 'rgba(21,14,12,.5)'; c.lineWidth = 1.3; const side = (x0 + x1) / 2 > FIRE.x ? 1 : 0, n = Math.min(30, w * .36 / 5); for (let i = 0; i < n; i++) { const x = side ? x1 - i * 5 : x0 + i * 5, len = h * (.75 - i / n * .5) * (.7 + r() * .4); c.beginPath(); c.moveTo(x + 6, y1 - len); c.quadraticCurveTo(x + r() * 3, y1 - len / 2, x - 5, y1); c.stroke(); } c.restore(); }
      if (q.lw && k) { trace(c, pts, q); c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.lineWidth = q.lw * k * (q.soft ? .85 : 1.3); c.stroke(); if (q.lw > 2.5 && !o.single) { trace(c, jit(p, r, J * 1.5), q); c.lineWidth = .9; c.stroke(); } } },
    l(p, col, w, q = {}) { const pts = jit(p, r, J * .6); c.lineCap = c.lineJoin = 'round'; if (!q.top && (q.limb || w > 6) && k) { trace(c, pts, { ...q, open: 1 }); c.strokeStyle = INK; c.lineWidth = w + 5 * k; c.stroke(); } if (q.back) return; trace(c, pts, { ...q, open: 1 }); c.strokeStyle = col; c.lineWidth = w; c.stroke(); },
    vine: (p, w, sd) => vineWith(P, p, w, sd), eye(x, y, a, col) { P.late.push(() => { dot(c, x, y, a, a, col); dot(c, x, y, a * .3, a * .7, INK); }); if (o.now) P.late.pop()(); }, late: [],
    pupils(x, y, u, v) { for (const [a, b] of [[x, y], [u, v]]) { dot(c, a, b, 6, 8.5, INK); dot(c, a + 2, b - 3, 2, 2.4, '#fff'); } },
    flame(x, y, s, g) { P.s(flamePts(x, y, s, 1, g), '#e0502a', { lw: 3, tag: 'hole' }); P.s(flamePts(x, y, s, .7, g), '#ff9d30', { lw: 0, tag: 'hole' }); P.s(flamePts(x, y, s, .4, g), '#ffe99b', { lw: 0, tag: 'hole' }); },
  };
  return P;
}
function styleInk(c, f) { const P = inkPen(c, f); scene(P, f); lights(c, 'rgba(10,8,18,.93)', .72, f); P.late.forEach(e => e()); }

/* ---- B. painted dark fantasy ---- */
function stylePaint(c, f) {
  const r = rng(90), late = [];
  const lit = (x, y) => { const d = Math.min(Math.hypot(x - FIRE.x, (y - FIRE.y + 30) * 1.1) / 330, Math.hypot(x - TORCH.x, y - TORCH.y) / 210); return Math.max(-.55, .5 - d * .95); };
  const P = {
    s(p, col, q = {}) {
      const [x0, y0, x1, y1] = bounds(p), w = x1 - x0, h = y1 - y0; c.save(); trace(c, p, q);
      const g = c.createLinearGradient(x0, y0, x1, y1), m = lit((x0 + x1) / 2, (y0 + y1) / 2); g.addColorStop(0, tint(col, lit(x0, y0))); g.addColorStop(.5, tint(col, m)); g.addColorStop(1, tint(col, lit(x1, y1) - .12)); c.fillStyle = g; c.fill();
      if (!['hole', 'moon', 'spike', 'ring'].includes(q.tag)) { c.clip(); const n = Math.min(520, 6 + w * h / 75), len = Math.min(34, 5 + Math.sqrt(w * h) * .16);
        for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h; c.globalAlpha = .3; c.strokeStyle = tint(col, lit(x, y) + (r() - .5) * .42); c.lineWidth = 2 + r() * len * .38; c.lineCap = 'round'; const a = Math.atan2(y - FIRE.y, x - FIRE.x) + 1.5 + (r() - .5); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * len * .5, y + Math.sin(a) * len * .5 + 2, x + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke(); }
        c.globalAlpha = .55; trace(c, p, q); c.lineWidth = 5; const dx = FIRE.x - (x0 + x1) / 2, dy = FIRE.y - 50 - (y0 + y1) / 2, D = Math.hypot(dx, dy) || 1; const e = c.createLinearGradient((x0 + x1) / 2 - dx / D * w / 2, (y0 + y1) / 2 - dy / D * h / 2, (x0 + x1) / 2 + dx / D * w / 2, (y0 + y1) / 2 + dy / D * h / 2); e.addColorStop(0, 'rgba(8,6,16,.75)'); e.addColorStop(.55, 'rgba(8,6,16,0)'); e.addColorStop(1, `rgba(255,176,90,${Math.max(0, m + .45)})`); c.strokeStyle = e; c.stroke(); }
      c.restore(); },
    l(p, col, w, q = {}) { if (q.back) { trace(c, p, { ...q, open: 1 }); c.strokeStyle = 'rgba(6,8,10,.5)'; c.lineWidth = w + 5; c.lineCap = 'round'; c.stroke(); return; } const [x0, y0, x1, y1] = bounds(p), m = lit((x0 + x1) / 2, (y0 + y1) / 2); trace(c, p, { ...q, open: 1 }); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = tint(col, m - .15); c.lineWidth = w * 1.1; c.stroke(); if (w > 4) { c.save(); c.translate(1, -w * .16); trace(c, p, { ...q, open: 1 }); c.strokeStyle = tint(col, m + .25); c.lineWidth = w * .45; c.globalAlpha = .7; c.stroke(); c.restore(); } },
    vine: (p, w, sd) => vineWith(P, p, w, sd), eye(x, y, a, col) { late.push(() => { const g = c.createRadialGradient(x, y, 0, x, y, a * 4); g.addColorStop(0, col); g.addColorStop(.25, col + '99'); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(x - a * 4, y - a * 4, a * 8, a * 8); dot(c, x, y, a * .7, a * .7, '#fffbe0'); }); },
    pupils(x, y, u, v) { for (const [a, b] of [[x, y], [u, v]]) { dot(c, a, b, 8.5, 10.5, 'rgba(70,40,40,.35)'); dot(c, a, b, 5.6, 8, '#1c1216'); dot(c, a + 2, b - 3, 2, 2.6, '#ffe8b8'); } },
    flame(x, y, s, g) { const cg = c.createRadialGradient(x, y - 20 * s, 0, x, y - 20 * s, 60 * s); cg.addColorStop(0, 'rgba(255,190,90,.75)'); cg.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = cg; c.fillRect(x - 90, y - 130, 180, 200); for (const [k, col, a] of [[1.1, '#d63d14', .55], [.95, '#f0661c', .8], [.72, '#ff9a2c', .9], [.5, '#ffd05a', .95], [.3, '#fff6cf', 1]]) { c.globalAlpha = a; trace(c, flamePts(x, y, s, k, g)); c.fillStyle = col; c.fill(); } c.globalAlpha = 1; },
  };
  scene(P, f); lights(c, 'rgba(8,8,24,.66)', .8, f); late.forEach(e => e());
  const q = rng(5 + f); for (let i = 0; i < 26; i++) dot(c, 330 + q() * 130, 400 - q() * 260, .8 + q() * 1.4, .8 + q() * 1.4, `rgba(255,190,90,${.3 + q() * .6})`);
}
const tint = (col, t) => t > 0 ? mix(col, '#ffbe72', Math.min(.8, t * .95)) : mix(col, '#120d22', Math.min(.85, -t * 1.35));

/* ---- C. woodcut, like an old rulebook ---- */
function styleWood(c, f, px) {
  const t = document.createElement('canvas'); t.width = W * px; t.height = H * px; const d = t.getContext('2d'); d.scale(px, px);
  const P = inkPen(d, f, { hatch: 0, k: 1.35, j: .5, now: 1, single: 1 }); scene(P, f); lights(d, 'rgba(0,0,0,.8)', .75, f);
  const A = d.getImageData(0, 0, t.width, t.height), a = A.data, w = t.width, S = px, pap = [236, 226, 203], ink = [24, 19, 17];
  for (let y = 0; y < t.height; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, R = a[i], G = a[i + 1], B = a[i + 2], L = (R * .35 + G * .5 + B * .15) / 255, X = x / S, Y = y / S;
    const ph = Math.hypot(X - FIRE.x, (Y - FIRE.y) * 1.15) + 2.4 * Math.sin(Math.atan2(Y - FIRE.y, X - FIRE.x) * 14) , fr = Math.abs(((ph / 5.2) % 1) - .5) * 2;
    const on = L * 1.95 - .13 > fr, flameC = R > 120 && R > G * 1.9 && R > B * 1.7, green = G > R * 1.12 && G > B * 1.25 && G > 46;
    const o = flameC ? [214, 62, 34] : on ? (green ? [96, 142, 62] : pap) : ink; a[i] = o[0]; a[i + 1] = o[1]; a[i + 2] = o[2];
  }
  d.putImageData(A, 0, 0); c.drawImage(t, 0, 0, W, H);
  for (const [x, y, z, g] of [[394, 428, 1.5, f], [357, 256 - [0, 1.6, .64][f], .8, (f + 1) % 3]]) for (const [k, col] of [[1.12, '#181311'], [1, '#d63e22'], [.5, '#ece2cb']]) { trace(c, flamePts(x, y, z, k, g)); c.fillStyle = col; c.fill(); }
  c.strokeStyle = '#ece2cb'; c.lineWidth = 14; c.strokeRect(0, 0, W, H); c.strokeStyle = '#181311'; c.lineWidth = 2.5; c.strokeRect(11, 11, W - 22, H - 22);
  for (const [x, y] of [[270, 261], [299, 261]]) if (f !== 2) { dot(c, x, y - [0, 1.6][f], 6, 8.5, '#181311'); dot(c, x + 2, y - 4, 2, 2.4, '#ece2cb'); }
  for (const x of [590, 608]) { const y = 365 - [0, 7, 2.8][f]; dot(c, x, y, 7, 7, '#ece2cb'); dot(c, x, y, 2, 5, '#181311'); }
}

/* ---- D. shadow theatre ---- */
function styleShadow(c, f) {
  const late = [], Z = ['#a8501f', '#5c2714', '#1d0d0e', '#0a0508', '#030204'];
  const P = {
    s(p, col, q = {}) {
      trace(c, p, q);
      if (q.tag === 'rock') { c.fillStyle = '#070406'; c.fill(); return; }
      if (q.tag === 'wall') { const g = c.createRadialGradient(FIRE.x - 10, 350, 10, FIRE.x - 10, 330, 400); g.addColorStop(0, '#ffdf8c'); g.addColorStop(.2, '#ffab45'); g.addColorStop(.5, '#c4561d'); g.addColorStop(.8, '#571d12'); g.addColorStop(1, '#1c0a0c'); c.fillStyle = g; c.fill(); return; }
      if (q.tag === 'stone') { c.strokeStyle = 'rgba(70,16,8,.22)'; c.lineWidth = 3; c.stroke(); return; }
      if (q.tag === 'night') { const g = c.createLinearGradient(0, 180, 0, 400); g.addColorStop(0, '#2b6a5c'); g.addColorStop(1, '#a9d69a'); c.fillStyle = g; c.fill(); return; }
      if (q.tag === 'moon') { dot(c, 632, 226, 14, 14, '#f3ffdc'); return; }
      if (q.tag === 'tree') { c.fillStyle = '#17403a'; c.fill(); return; }
      if (q.tag === 'floor') { const g = c.createRadialGradient(FIRE.x, 400, 5, FIRE.x, 400, 330); g.addColorStop(0, '#d9702a'); g.addColorStop(.3, '#5e2412'); g.addColorStop(1, '#0a0507'); c.fillStyle = g; c.fill(); return; }
      if (q.tag === 'hole') { c.fillStyle = '#ffb04a'; c.fill(); return; }
      if (q.tag === 'ring') return;
      c.fillStyle = Z[q.z ?? 3]; c.fill();
      if (q.z >= 2 && q.z < 4) { const [x0, y0, x1, y1] = bounds(p), s = (x0 + x1) / 2 < FIRE.x ? 1 : -1; c.save(); c.clip(); trace(c, p, q); const g = c.createLinearGradient(s > 0 ? x1 : x0, 0, s > 0 ? x0 : x1, 0); g.addColorStop(0, q.tag === 'vine' || q.tag === 'thorn' ? '#b7ef63' : '#ffb765'); g.addColorStop(.45, 'rgba(255,120,40,0)'); c.strokeStyle = g; c.lineWidth = 3.4; c.stroke(); c.restore(); }
    },
    l(p, col, w, q = {}) { if (q.back || w < 2.5 && q.z === 3) return; trace(c, p, { ...q, open: 1 }); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = q.tag === 'chalk' ? 'rgba(80,20,10,.55)' : q.tag === 'tree' ? '#17403a' : q.tag === 'vine' ? '#0b1a0c' : col === INK && q.z === 2 ? '#e7f59a' : Z[q.z ?? 3]; c.lineWidth = w; c.stroke(); },
    vine: (p, w, sd) => { vineWith(P, p, w * 1.15, sd); }, eye(x, y, a, col) { late.push(() => { const g = c.createRadialGradient(x, y, 0, x, y, a * 3.5); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(x - a * 4, y - a * 4, a * 8, a * 8); dot(c, x, y, a * .8, a * .8, '#fbffd8'); }); },
    pupils(x, y, u, v) { late.push(() => { for (const [a, b] of [[x, y], [u, v]]) dot(c, a, b, 6, 8, '#fff4cf'); }); }, blink: 1,
    flame(x, y, s, g) { const G = c.createRadialGradient(x, y - 24 * s, 0, x, y - 24 * s, 95 * s); G.addColorStop(0, 'rgba(255,230,150,.95)'); G.addColorStop(1, 'rgba(255,150,40,0)'); c.fillStyle = G; c.fillRect(x - 150, y - 180, 300, 300); trace(c, flamePts(x, y, s, 1, g)); c.fillStyle = '#fff0b0'; c.fill(); trace(c, flamePts(x, y, s, .55, g)); c.fillStyle = '#fffdf0'; c.fill(); },
  };
  scene(P, f); late.forEach(e => e());
  const v = c.createRadialGradient(FIRE.x - 20, 300, 180, FIRE.x - 20, 300, 470); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.72)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

/* ---- E. pixel art ---- */
const PAL = ['#0b0a12', '#1b1522', '#2c2230', '#453140', '#5c4038', '#7d5640', '#a27650', '#cba06a', '#efd9a6', '#fff6d2', '#0f2a30', '#1d4a45', '#23501f', '#3f7f2c', '#76b83a', '#c4e66a', '#7a1f22', '#c03a26', '#ee6a24', '#ffa632', '#ffe07a', '#6c6470', '#9a93a0'].map(hex);
function stylePixel(c, f) {
  const w = 180, h = 120, t = document.createElement('canvas'); t.width = w; t.height = h; const d = t.getContext('2d'); d.scale(w / W, h / H);
  const P = inkPen(d, f, { hatch: 0, j: .2, k: 1.5, single: 1, now: 1 }); P.pupils = (x, y, u, v) => { d.fillStyle = INK; for (const [a, b] of [[x, y], [u, v]]) d.fillRect(Math.round(a / 4) * 4 - 4, Math.round(b / 4) * 4 - 8, 8, 16); d.fillStyle = '#fff'; for (const [a, b] of [[x, y], [u, v]]) d.fillRect(Math.round(a / 4) * 4, Math.round(b / 4) * 4 - 8, 4, 4); };
  P.eye = (x, y, a, col) => { d.fillStyle = col; const s = a > 5 ? 8 : 4; d.fillRect(Math.round(x / 4) * 4 - 4, Math.round(y / 4) * 4 - 4, s, s); };
  scene(P, f); lights(d, 'rgba(11,10,26,.76)', .7, f);
  const A = d.getImageData(0, 0, w, h), a = A.data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, n = (B[(y % 4) * 4 + x % 4] / 16 - .5) * 20; let m = 1e9, b; for (const p of PAL) { const q = (a[i] + n - p[0]) ** 2 * .9 + (a[i + 1] + n - p[1]) ** 2 * 1.3 + (a[i + 2] + n - p[2]) ** 2 * .7; if (q < m) { m = q; b = p; } } a[i] = b[0]; a[i + 1] = b[1]; a[i + 2] = b[2]; a[i + 3] = 255; }
  d.putImageData(A, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(t, 0, 0, W, H); c.imageSmoothingEnabled = true;
}

/* ---- F. paper cut-out ---- */
function stylePaper(c, f, px) {
  const r = rng(12), PC = { rock: '#241c33', wall: '#7a4d57', night: '#1e6a6b', floor: '#b06f4f', near: '#1a1426', moon: '#ffe9a8', tree: '#0f4148', thorn: '#4b8a3c' };
  const cut = q => { c.shadowColor = 'rgba(12,4,20,.6)'; c.shadowBlur = (4 + (q.z ?? 2) * 3.4) * px; c.shadowOffsetX = 2 * px; c.shadowOffsetY = (2.5 + (q.z ?? 2) * 1.5) * px; };
  const vivid = col => { const [R, G, B] = hex(col), m = (R + G + B) / 3; return '#' + [R, G, B].map(v => Math.round(Math.max(0, Math.min(255, m + (v - m) * 1.25 + 20))).toString(16).padStart(2, '0')).join(''); };
  const P = {
    s(p, col, q = {}) { const F = PC[q.tag] || (q.tag === 'stone' ? mix('#8a5a60', '#a06d66', r()) : q.tag === 'hole' ? col : vivid(col)); c.save(); if (!['hole', 'tree', 'ring'].includes(q.tag)) cut(q.tag === 'stone' ? { z: 0 } : q); trace(c, q.soft ? jit(p, r, 3) : p, q.fur || q.tag === 'near' ? { hard: 1 } : q); c.fillStyle = F; c.fill(); c.restore();
      if (!['hole', 'tree', 'moon', 'ring'].includes(q.tag)) { c.save(); trace(c, p, q.fur || q.tag === 'near' ? { hard: 1 } : q); c.clip(); c.strokeStyle = 'rgba(255,240,215,.34)'; c.lineWidth = 2.4; c.translate(.8, 1.4); trace(c, p, q.fur || q.tag === 'near' ? { hard: 1 } : q); c.stroke(); c.restore(); } },
    l(p, col, w, q = {}) { if (q.top) { trace(c, p, { ...q, open: 1 }); c.strokeStyle = '#3f8f3d'; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); return; } c.save(); if (w > 4) cut(q); trace(c, p, { ...q, open: 1 }); c.lineCap = c.lineJoin = q.tag === 'chalk' ? 'butt' : 'round'; if (q.tag === 'chalk') c.lineJoin = 'miter'; c.strokeStyle = PC[q.tag] || (q.tag === 'vine' ? '#3f8f3d' : q.tag === 'chalk' ? '#e8c9a8' : col === INK ? '#2a1a2e' : vivid(col)); c.lineWidth = Math.max(2.4, w); c.stroke(); c.restore(); },
    vine: (p, w, sd) => vineWith(P, p, w, sd), eye(x, y, a, col) { dot(c, x, y, a * 1.1, a * 1.1, '#fff2b0'); dot(c, x, y, a * .4, a * .6, '#2a1a2e'); },
    pupils(x, y, u, v) { for (const [a, b] of [[x, y], [u, v]]) { dot(c, a, b, 6, 8, '#2a1a2e'); dot(c, a + 2, b - 3, 2, 2.2, '#fff'); } },
    flame(x, y, s, g) { P.s(flamePts(x, y, s, 1.05, g), '#d3401f', { z: 2 }); P.s(flamePts(x, y, s, .74, g), '#ef8a1e', { z: 1 }); P.s(flamePts(x, y, s, .44, g), '#ffe08a', { z: 0 }); },
  };
  scene(P, f); lights(c, 'rgba(24,10,44,.6)', .55, f);
  const q = rng(3); for (let i = 0; i < 2600; i++) { c.fillStyle = q() > .5 ? 'rgba(255,245,225,.05)' : 'rgba(20,5,25,.07)'; c.fillRect(q() * W, q() * H, 1 + q() * 3, 1); }
}

const STYLES = { ink: styleInk, paint: stylePaint, wood: styleWood, shadow: styleShadow, pixel: stylePixel, paper: stylePaper };
/* ---- hero designs, in ink ---- */
const HEROES = {
  lost(P, b) { const { s, l } = P;
    l([112, 232, 106, 268], '#3b3038', 9, { limb: 1 }); l([136, 232, 144, 268], '#3b3038', 9, { limb: 1 }); s([90, 278, 92, 264, 110, 262, 116, 278], '#4d3526', { lw: 2.8 }); s([134, 278, 136, 262, 152, 262, 166, 270, 166, 278], '#4d3526', { lw: 2.8 });
    s([88, 250, 94, 198 + b, 106, 160 + b, 142, 158 + b, 158, 196 + b, 166, 246, 152, 238, 140, 254, 124, 242, 110, 256, 98, 242], '#6b5638', { lw: 3.2 }); s([110, 206, 134, 204, 136, 226, 112, 228], '#8a6f45', { hard: 1, lw: 2 });
    s([78, 146 + b, 68, 100 + b, 84, 62 + b, 108, 44 + b, 86, 24 + b, 58, 34 + b, 96, 6 + b, 142, 30 + b, 170, 64 + b, 178, 106 + b, 166, 148 + b, 122, 158 + b], '#5d4a35', { lw: 3.2 }); s(ov(130, 108 + b, 35, 35), '#e4d6bd', { lw: 2.8 }); s([95, 102 + b, 100, 74 + b, 132, 64 + b, 164, 78 + b, 168, 98 + b, 154, 86 + b, 148, 98 + b, 134, 84 + b, 124, 98 + b, 114, 88 + b], '#3f3133', { hard: 1, lw: 2.4 });
    s(ov(118, 114 + b, 10, 12), '#a88f86', { lw: 0, tag: 'ring' }); s(ov(147, 114 + b, 10, 12), '#a88f86', { lw: 0, tag: 'ring' }); P.pupils(118, 113 + b, 147, 113 + b); l([126, 131 + b, 133, 128 + b, 140, 131 + b], INK, 2.4); s([88, 156 + b, 102, 144 + b, 134, 152 + b, 162, 142 + b, 164, 156 + b, 138, 170 + b, 104, 168 + b], '#d8452f', { lw: 2.8 });
    l([206, 126 + b, 190, 176 + b], '#7b5534', 7, { limb: 1 }); P.flame(207, 124 + b, .85, P.f); l([148, 180 + b, 172, 186 + b, 194, 160 + b], '#5a4733', 11, { limb: 1 }); s(ov(196, 159 + b, 7.5, 7), '#e4d6bd', { lw: 2.4 }); },
  hermit(P, b) { const { s, l } = P;
    l([196, 40 + b, 190, 276], '#6a4a30', 7, { limb: 1 }); l([196, 44 + b, 176, 34 + b, 172, 50 + b], '#6a4a30', 5, { limb: 1 }); s([160, 54 + b, 184, 54 + b, 188, 82 + b, 156, 82 + b], '#ffd98a', { hard: 1, lw: 3, tag: 'hole' }); P.flame(172, 80 + b, .4, P.f); l([160, 54 + b, 172, 46 + b, 184, 54 + b], INK, 3); l([172, 54 + b, 172, 82 + b], INK, 1.6);
    s([92, 278, 96, 268, 114, 266, 118, 278], '#33292b', { lw: 2.6 }); s([126, 278, 128, 266, 146, 266, 154, 278], '#33292b', { lw: 2.6 });
    s([82, 272, 92, 190 + b, 100, 128 + b, 142, 126 + b, 152, 190 + b, 164, 272, 148, 262, 138, 276, 124, 264, 108, 276, 96, 264], '#3f4a4d', { lw: 3.2 }); l([122, 160 + b, 122, 254], INK, 2); l([98, 196 + b, 150, 194 + b], '#8a6f45', 6, { limb: 1 });
    for (const m of [-1, 1]) { l([122 + m * 20, 52 + b, 122 + m * 36, 30 + b, 122 + m * 34, 8 + b], '#8d7a5c', 6, { limb: 1 }); l([122 + m * 33, 32 + b, 122 + m * 52, 22 + b], '#8d7a5c', 4.6, { limb: 1 }); }
    s([94, 74 + b, 100, 48 + b, 122, 40 + b, 146, 48 + b, 150, 74 + b, 146, 104 + b, 122, 116 + b, 98, 104 + b], '#d8cbb4', { lw: 2.8 }); s(ov(110, 74 + b, 9.5, 10), '#6f5a58', { lw: 0, tag: 'ring' }); s(ov(136, 74 + b, 9.5, 10), '#6f5a58', { lw: 0, tag: 'ring' }); for (const x of [110, 136]) P.eye(x, 75 + b, 4.2, '#f4ecd0'); l([100, 62 + b, 117, 66 + b], '#c9c2b4', 5, { limb: 1 }); l([129, 66 + b, 146, 62 + b], '#c9c2b4', 5, { limb: 1 }); s([122, 74 + b, 130, 90 + b, 118, 90 + b], '#c7b398', { lw: 2 });
    s([96, 92 + b, 122, 98 + b, 150, 92 + b, 148, 136 + b, 136, 168 + b, 126, 196 + b, 116, 166 + b, 98, 138 + b], '#c9c2b4', { lw: 2.8 }); for (const x of [110, 122, 134]) l([x, 108 + b, x + (122 - x) * .3, 160 + b], '#8f887c', 1.8); l([114, 103 + b, 132, 103 + b], INK, 2.4);
    l([146, 146 + b, 172, 166 + b, 192, 148 + b], '#4c585b', 11, { limb: 1 }); s(ov(194, 147 + b, 7, 7), '#d8cbb4', { lw: 2.4 }); l([96, 146 + b, 80, 176 + b, 84, 202 + b], '#4c585b', 11, { limb: 1 }); s(ov(84, 206 + b, 7, 7), '#d8cbb4', { lw: 2.4 }); },
  skull(P, b) { const { s, l } = P;
    l([106, 226, 98, 268], '#33292b', 13, { limb: 1 }); l([140, 226, 148, 268], '#33292b', 13, { limb: 1 }); s([78, 278, 82, 262, 106, 260, 112, 278], '#4d3526', { lw: 2.8 }); s([134, 278, 138, 260, 158, 262, 170, 278], '#4d3526', { lw: 2.8 });
    l([40, 246, 84, 176 + b], '#6a4a30', 8, { limb: 1 }); s([18, 268, 14, 236, 34, 222, 58, 236, 48, 252, 34, 250], '#8f979a', { lw: 3 });
    s([84, 238, 88, 180 + b, 96, 144 + b, 152, 144 + b, 160, 182 + b, 162, 238, 142, 230, 124, 242, 104, 230], '#5b3b33', { lw: 3.2 }); l([88, 206 + b, 160, 204 + b], '#b99a5c', 6, { limb: 1 }); s(ov(124, 206 + b, 9, 9), '#d3c48a', { lw: 2.6 });
    const fur = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, q = i % 2 ? 1 : 1.24; fur.push(124 + Math.cos(a) * 46 * q, 150 + b + Math.sin(a) * 19 * q); } s(fur, '#8a7a66', { hard: 1, lw: 2.8 });
    for (const m of [-1, 1]) l([124 + m * 26, 62 + b, 124 + m * 56, 50 + b, 124 + m * 66, 20 + b, 124 + m * 50, 2 + b], '#a08c6a', 11, { limb: 1 });
    s([92, 74 + b, 100, 48 + b, 124, 40 + b, 148, 48 + b, 156, 74 + b, 148, 98 + b, 140, 108 + b, 138, 138 + b, 124, 146 + b, 110, 138 + b, 108, 108 + b, 100, 98 + b], '#dccdaa', { lw: 3 }); s(ov(109, 82 + b, 10, 11), INK, { lw: 0, tag: 'hole' }); s(ov(139, 82 + b, 10, 11), INK, { lw: 0, tag: 'hole' }); P.eye(110, 83 + b, 4, '#ffb347'); P.eye(138, 83 + b, 4, '#ffb347'); s([124, 112 + b, 129, 126 + b, 119, 126 + b], INK, { hard: 1, lw: 0, tag: 'hole' }); l([124, 50 + b, 121, 62 + b, 126, 70 + b], '#7d6c50', 2);
    l([92, 160 + b, 74, 182 + b, 72, 194 + b], '#5b3b33', 14, { limb: 1 }); s(ov(72, 196 + b, 8, 8), '#e4d6bd', { lw: 2.4 }); l([210, 116 + b, 196, 168 + b], '#7b5534', 7, { limb: 1 }); P.flame(211, 114 + b, .95, P.f); l([156, 162 + b, 178, 184 + b, 198, 158 + b], '#5b3b33', 14, { limb: 1 }); s(ov(200, 156 + b, 8, 8), '#e4d6bd', { lw: 2.4 }); },
};
function heroFrame(c, name, f) {
  const g = c.createRadialGradient(150, 150, 10, 150, 150, 190); g.addColorStop(0, '#a06a3c'); g.addColorStop(.6, '#4a3230'); g.addColorStop(1, '#1b1520'); c.fillStyle = g; c.fillRect(0, 0, 300, 300); dot(c, 138, 279, 84, 11, 'rgba(10,6,10,.5)');
  const P = inkPen(c, f); P.f = f; c.save(); c.translate(24, 21); c.scale(.93, .93); HEROES[name](P, -[0, 1.6, .6][f]); P.late.forEach(e => e()); c.restore();
}

/* ---- the four wizards ---- */
/* always the Lost One: same face, hair and red scarf. The class only changes clothes, hat and weapon. */
const lostFace = (P, b, X = -8) => { const { s, l } = P, q = a => a.map((v, i) => i % 2 ? v + b : v + X); s(ov(130 + X, 108 + b, 35, 35), '#e4d6bd', { lw: 2.8 }); s(q([95, 102, 100, 74, 132, 64, 164, 78, 168, 98, 154, 86, 148, 98, 134, 84, 124, 98, 114, 88]), '#3f3133', { hard: 1, lw: 2.4 }); for (const x of [118, 147]) s(ov(x + X, 114 + b, 10, 12), '#a88f86', { lw: 0, tag: 'ring' }); P.pupils(118 + X, 113 + b, 147 + X, 113 + b); l(q([126, 131, 133, 128, 140, 131]), INK, 2.4); };
const scarf = (P, b, X = -8) => P.s([88, 156, 102, 144, 134, 152, 162, 142, 164, 156, 138, 170, 104, 168].map((v, i) => i % 2 ? v + b : v + X), '#d8452f', { lw: 2.8 });
const lostHood = (P, b, col, X = -8, tip = 1) => P.s((tip ? [78, 146, 68, 100, 84, 62, 108, 44, 86, 24, 58, 34, 96, 6, 142, 30, 170, 64, 178, 106, 166, 148, 122, 158] : [78, 146, 68, 100, 84, 62, 108, 42, 148, 42, 170, 64, 178, 106, 166, 148, 122, 158]).map((v, i) => i % 2 ? v + b : v + X), col, { lw: 3.2 });
Object.assign(HEROES, {
  ember(P, b) { const { s, l } = P;
    l([206, 74 + b, 196, 276], '#6a4a30', 7, { limb: 1 }); s([190, 74 + b, 186, 48 + b, 198, 36 + b, 218, 38 + b, 226, 52 + b, 220, 76 + b], '#4a3528', { lw: 2.8 }); P.flame(206, 72 + b, .95, P.f);
    s([72, 276, 84, 200 + b, 98, 142 + b, 142, 142 + b, 158, 200 + b, 170, 276, 146, 268, 122, 278, 98, 268], '#a63a22', { lw: 3.2 }); s([108, 146 + b, 134, 146 + b, 140, 272, 122, 276, 102, 272], '#e08a34', { lw: 2.4 }); l([90, 206 + b, 154, 206 + b], '#3f2a22', 7, { limb: 1 }); s([114, 200 + b, 128, 200 + b, 128, 213 + b, 114, 213 + b], '#d3b45a', { hard: 1, lw: 2 });
    lostFace(P, b); scarf(P, b); s([50, 86 + b, 88, 72 + b, 122, 68 + b, 160, 72 + b, 194, 84 + b, 158, 94 + b, 120, 89 + b, 86, 95 + b], '#5a2320', { lw: 3 }); s([84, 78 + b, 96, 38 + b, 92, 8 + b, 68, -2 + b, 108, -8 + b, 136, 30 + b, 160, 78 + b, 122, 84 + b], '#73291f', { lw: 3.2 }); l([88, 74 + b, 120, 79 + b, 156, 73 + b], '#e08a34', 6, { limb: 1 }); P.flame(72, 2 + b, .36, P.f);
    l([146, 164 + b, 172, 178 + b, 200, 158 + b], '#a63a22', 14, { limb: 1 }); s(ov(202, 157 + b, 8, 8), '#e4d6bd', { lw: 2.4 }); l([96, 164 + b, 72, 184 + b, 62, 200 + b], '#a63a22', 14, { limb: 1 }); s(ov(60, 203 + b, 8, 8), '#e4d6bd', { lw: 2.4 }); P.flame(56, 198 + b, .42, (P.f + 1) % 3); },
  bone(P, b) { const { s, l } = P;
    l([202, 26 + b, 192, 276], '#d3c4a0', 7, { limb: 1 }); s([204, 40 + b, 174, 16 + b, 128, 12 + b, 104, 26 + b, 146, 28 + b, 176, 40 + b, 200, 60 + b], '#8f979a', { lw: 3 });
    s([76, 276, 88, 196 + b, 98, 138 + b, 144, 138 + b, 156, 196 + b, 168, 276, 154, 264, 142, 278, 126, 264, 110, 278, 94, 264], '#3b2f4a', { lw: 3.2 }); for (const y of [168, 184, 200]) l([106, y + b, 122, y + 5 + b, 138, y + b], '#dccdaa', 4, { limb: 1 }); l([122, 160 + b, 122, 212 + b], '#dccdaa', 4, { limb: 1 });
    lostHood(P, b, '#2b2238', -8, 0); lostFace(P, b); scarf(P, b); s([88, 66 + b, 84, 42 + b, 98, 22 + b, 122, 16 + b, 146, 22 + b, 160, 42 + b, 156, 66 + b, 146, 74 + b, 138, 66 + b, 130, 76 + b, 122, 67 + b, 114, 76 + b, 106, 66 + b, 98, 74 + b], '#e9dcb8', { lw: 3 }); for (const m of [-1, 1]) s(ov(122 + m * 16, 46 + b, 9, 10), INK, { lw: 0, tag: 'hole' }); for (const m of [-1, 1]) P.eye(122 + m * 16, 47 + b, 3.4, '#a7f0c8'); s([122, 54 + b, 126, 63 + b, 118, 63 + b], INK, { hard: 1, lw: 0, tag: 'hole' });
    l([148, 162 + b, 174, 178 + b, 196, 152 + b], '#3b2f4a', 14, { limb: 1 }); s(ov(197, 151 + b, 8, 8), '#dccdaa', { lw: 2.4 }); l([98, 164 + b, 76, 184 + b, 62, 180 + b], '#3b2f4a', 14, { limb: 1 }); s(ov(58, 180 + b, 7.5, 7.5), '#dccdaa', { lw: 2.4 });
    const k = 132 - b * 3; s([24, k, 30, k - 16, 48, k - 18, 58, k - 4, 52, k + 12, 48, k + 22, 34, k + 22, 30, k + 11], '#e9dcb8', { lw: 2.8 }); P.eye(35, k + 1, 4, '#a7f0c8'); P.eye(48, k + 1, 4, '#a7f0c8'); },
  storm(P, b) { const { s, l } = P;
    l([106, 222, 98, 264], '#2a3040', 13, { limb: 1 }); l([140, 222, 150, 264], '#2a3040', 13, { limb: 1 }); s([78, 278, 82, 260, 108, 258, 112, 278], '#3f4a5c', { lw: 2.8 }); s([138, 278, 140, 258, 162, 260, 176, 278], '#3f4a5c', { lw: 2.8 });
    s([92, 146 + b, 54, 176 - b * 3, 32, 222 - b * 4, 60, 214, 72, 240, 92, 214 + b], '#5b4aa0', { lw: 2.8 });
    s([82, 236, 90, 180 + b, 98, 142 + b, 146, 142 + b, 156, 182 + b, 164, 236, 142, 226, 122, 240, 102, 226], '#35568c', { lw: 3.2 }); s([104, 146 + b, 140, 146 + b, 134, 196 + b, 122, 204 + b, 110, 196 + b], '#8f9bab', { lw: 2.6 }); l([88, 208 + b, 156, 208 + b], '#3f2a22', 7, { limb: 1 }); s([82, 158 + b, 78, 142 + b, 96, 134 + b, 108, 148 + b], '#8f9bab', { lw: 2.8 }); s([138, 148 + b, 150, 134 + b, 168, 142 + b, 164, 158 + b], '#8f9bab', { lw: 2.8 });
    lostFace(P, b); scarf(P, b); s([84, 112 + b, 78, 82 + b, 58, 74 + b, 82, 62 + b, 66, 38 + b, 96, 46 + b, 96, 12 + b, 118, 40 + b, 138, 6 + b, 144, 42 + b, 172, 32 + b, 162, 60 + b, 184, 70 + b, 166, 82 + b, 160, 110 + b, 150, 86 + b, 138, 98 + b, 126, 82 + b, 114, 96 + b, 102, 86 + b], '#3f3133', { hard: 1, lw: 2.8 }); s([122, 76 + b, 118, 48 + b, 138, 14 + b, 140, 50 + b, 134, 78 + b], '#bfe9ff', { hard: 1, lw: 2.2 }); l([88, 84 + b, 122, 74 + b, 158, 82 + b], '#5b4aa0', 7, { limb: 1 });
    s([190, 150 + b, 184, 142 + b, 212, 34 + b, 222, 24 + b, 224, 38 + b, 200, 146 + b], '#b9d4ea', { hard: 1, lw: 2.8 }); l([174, 140 + b, 210, 152 + b], '#d3b45a', 6, { limb: 1 }); l([190, 150 + b, 184, 172 + b], '#3f2a22', 7, { limb: 1 }); const z = [[0, 0], [6, -5], [-5, 5]][P.f]; l([232, 34 + b, 222 + z[0], 58 + b, 236, 74 + b, 220 + z[1], 104 + b, 230, 126 + b], '#ffe36b', 4, { hard: 1 }); l([200, 40 + b, 206 + z[1], 64 + b, 194, 82 + b, 200 + z[0], 104 + b], '#bfe9ff', 3, { hard: 1 });
    l([152, 164 + b, 172, 180 + b, 186, 164 + b], '#35568c', 14, { limb: 1 }); s(ov(187, 162 + b, 8.5, 8.5), '#8f9bab', { lw: 2.4 }); l([94, 164 + b, 78, 188 + b, 88, 206 + b], '#35568c', 14, { limb: 1 }); s(ov(89, 208 + b, 8, 8), '#8f9bab', { lw: 2.4 }); },
  moon(P, b) { const { s, l } = P;
    l([110, 226, 104, 266], '#2c3f42', 11, { limb: 1 }); l([136, 226, 142, 266], '#2c3f42', 11, { limb: 1 }); s([86, 278, 90, 262, 112, 262, 116, 278], '#4d3526', { lw: 2.8 }); s([130, 278, 132, 262, 154, 262, 164, 278], '#4d3526', { lw: 2.8 });
    s([74, 252, 86, 188 + b, 96, 142 + b, 146, 142 + b, 158, 188 + b, 170, 252, 146, 240, 122, 254, 98, 240], '#2f6a70', { lw: 3.2 }); s([106, 146 + b, 138, 146 + b, 138, 224, 122, 232, 104, 224], '#d6dfe0', { lw: 2.4 }); l([88, 200 + b, 158, 198 + b], '#3f2a22', 6, { limb: 1 }); l([100, 150 + b, 152, 196 + b], '#6a4a30', 5, { limb: 1 });
    lostHood(P, b, '#3c7f84', -8, 0); lostFace(P, b); scarf(P, b); s([88, 54 + b, 82, 28 + b, 100, 4 + b, 96, 32 + b, 122, 44 + b, 148, 32 + b, 144, 4 + b, 162, 28 + b, 156, 54 + b, 122, 64 + b], '#f4e7b4', { lw: 3 }); s([122, 46 + b, 128, 54 + b, 122, 62 + b, 116, 54 + b], '#bfe9ff', { hard: 1, lw: 2 });
    l([206, 40 + b, 228, 96 + b, 226, 160 + b, 200, 218 + b], '#8a5d35', 7, { limb: 1 }); l([206, 40 + b, 184, 130 + b, 200, 218 + b], '#eef0f2', 1.8, { hard: 1 }); l([176, 131 + b, 246, 128 + b], '#d3c48a', 4, { limb: 1 }); s([244, 120 + b, 262, 128 + b, 245, 136 + b], '#bfe9ff', { hard: 1, lw: 2.4 }); P.eye(256, 128 + b, 3, '#bfe9ff');
    l([150, 164 + b, 186, 160 + b, 224, 130 + b], '#2f6a70', 13, { limb: 1 }); s(ov(226, 130 + b, 7.5, 8), '#cfd8dc', { lw: 2.4 }); l([98, 164 + b, 84, 184 + b, 128, 172 + b, 176, 134 + b], '#2f6a70', 13, { limb: 1 }); s(ov(179, 132 + b, 7.5, 7.5), '#cfd8dc', { lw: 2.4 });
    s([44, 72 + b, 42, 52 + b, 38, 42 + b, 50, 46 + b, 66, 46 + b, 78, 42 + b, 74, 52 + b, 74, 74 + b, 68, 92 + b, 58, 96 + b, 48, 90 + b], '#a58f74', { lw: 2.8 }); l([46, 96 + b, 78, 96 + b], '#6a4a30', 5, { limb: 1 }); P.eye(52, 58 + b, 5, '#ffe36b'); P.eye(66, 58 + b, 5, '#ffe36b'); s([57, 63 + b, 61, 63 + b, 59, 69 + b], '#d9a13c', { hard: 1, lw: 1.6 }); },
});

/* ---- schematic pictures, in ink ---- */
/* u: how full the fire is, 0 to 1. More wood means more logs and a much bigger flame. */
function camp(P, x, y, on, f, k = 1, u = 0) {
  const logs = 1 + Math.round(u * 6), g = 1 + u * .5; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3; if (Math.sin(a) < .2) P.s(ov(x + Math.cos(a) * 19 * k * g, y + 5 * k + Math.sin(a) * 9 * k * g, 6 * k, 4.6 * k), '#85786c', { lw: 2 }); }
  for (let i = 0; i < logs + 1; i++) { const m = i % 2 ? 1 : -1, h = Math.floor(i / 2) * 4.6 * k, w = (11 + Math.max(0, u * 9 - i)) * k; P.l([x - m * w, y + 1 * k - h, x + m * w, y + 8 * k - h * .8], i % 3 ? '#5b3a24' : '#70492c', 5 * k, { limb: 1 }); }
  if (on) { const z = .7 * k * (1 + u * 1.9), b = y + 5 * k - u * 9 * k; if (u > .25) { P.flame(x - 15 * k * u - 5, b + 3, z * .5, (f + 1) % 3); P.flame(x + 15 * k * u + 5, b + 3, z * .55, (f + 2) % 3); } P.flame(x, b, z, f); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3; if (Math.sin(a) >= .2) P.s(ov(x + Math.cos(a) * 19 * k * g, y + 5 * k + Math.sin(a) * 9 * k * g, 6 * k, 4.6 * k), '#85786c', { lw: 2 }); }
}
const chestAt = (P, x, y, k = 1) => { P.s([x - 15 * k, y + 10 * k, x - 16 * k, y - 4 * k, x - 9 * k, y - 12 * k, x + 9 * k, y - 12 * k, x + 16 * k, y - 4 * k, x + 15 * k, y + 10 * k], '#8a5d35', { lw: 2.6 }); P.l([x - 16 * k, y - 2 * k, x + 16 * k, y - 2 * k], INK, 2); P.s(ov(x, y, 3.6 * k, 4 * k), '#ffd45e', { lw: 1.5 }); };
const bossAt = (P, x, y, k = 1) => { const q = a => a.map((v, i) => i % 2 ? y + v * k : x + v * k); for (const m of [-1, 1]) { P.l(q([m * 10, -6, m * 30, -22, m * 27, -42]), '#dccdaa', 5 * k, { limb: 1 }); P.l(q([m * 28, -24, m * 44, -32]), '#dccdaa', 4 * k, { limb: 1 }); } P.s(q([-17, -4, 0, -15, 17, -4, 12, 18, 6, 32, -6, 32, -12, 18]), '#dccdaa', { lw: 2.8 }); P.eye(x - 7 * k, y + 5 * k, 3.6 * k, '#ff6a3a'); P.eye(x + 7 * k, y + 5 * k, 3.6 * k, '#ff6a3a'); };
/* a random level with n paths: a tree grown over a grid, so every area can be reached */
function growPaths(n, seed, wide = 1000) {
  const R = rng(seed * 977 + n), cols = Math.max(2, Math.ceil((n + 1) / 3)), rows = 3, cell = (c, r) => c * rows + r, at = {}, start = cell(0, 1), E = []; at[start] = { d: 0, k: [] };
  while (E.length < n) { const ids = Object.keys(at).map(Number), a = R() < .55 ? ids[ids.length - 1] : ids[Math.floor(R() * ids.length)], c = Math.floor(a / rows), r = a % rows, nb = [[c + 1, r], [c + 1, r], [c, r + 1], [c, r - 1], [c - 1, r]].filter(([x, y]) => x >= 0 && x < cols && y >= 0 && y < rows && !at[cell(x, y)]); if (!nb.length) { const free = ids.filter(i => { const x = Math.floor(i / rows), y = i % rows; return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].some(([u, v]) => u >= 0 && u < cols && v >= 0 && v < rows && !at[cell(u, v)]); }); if (!free.length) break; const i = free[Math.floor(R() * free.length)], x = Math.floor(i / rows), y = i % rows, o = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([u, v]) => u >= 0 && u < cols && v >= 0 && v < rows && !at[cell(u, v)]), [u, v] = o[Math.floor(R() * o.length)]; at[cell(u, v)] = { d: at[i].d + 1, k: [] }; at[i].k.push(cell(u, v)); E.push([i, cell(u, v)]); continue; } const [x, y] = nb[Math.floor(R() * nb.length)], id = cell(x, y); at[id] = { d: at[a].d + 1, k: [] }; at[a].k.push(id); E.push([a, id]); }
  const cw = wide / cols, N = Object.entries(at).map(([i, v]) => ({ i: +i, ...v, x: cw * (Math.floor(i / rows) + .5) + (R() - .5) * cw * .2, y: 104 + (i % rows) * 176 + (R() - .5) * 34, r: Math.min(cw * .34, 58) + R() * 8, t: '' }));
  const by = [...N].sort((a, b) => b.d - a.d || b.x - a.x), bosses = n > 17 ? 3 : n > 13 ? 2 : 1; N.find(v => v.i === start).t = 'start'; by.slice(0, 1).forEach(v => v.t = 'boss'); by.filter(v => !v.k.length && !v.t).slice(0, bosses - 1).forEach(v => v.t = 'boss');
  const fun = n < 4 ? 0 : n < 9 ? 1 : n < 11 ? 2 : n < 16 ? 3 : 4, npc = n < 4 ? 0 : n < 12 ? 1 : 2; let ends = N.filter(v => !v.t).sort((a, b) => a.k.length - b.k.length || a.x - b.x);
  const give = (t, m) => { for (let i = 0; i < m && ends.length; i++) ends.shift().t = t; }; give('chest', Math.max(1, Math.round(n / 7))); give('fun', fun); give('npc', npc); ends = ends.sort((a, b) => a.x - b.x); const step = 2; ends.forEach((v, i) => { v.t = i % step === (n < 4 ? 0 : 1) || n < 5 ? 'camp' : 'mob'; });
  return { N, E, by: Object.fromEntries(N.map(v => [v.i, v])) };
}
function pathMap(c, n, seed, wide = 1000) {
  const G = growPaths(n, seed, wide), P = inkPen(c, 0, { j: 1.3, hatch: 0 }), { s, l } = P, R = rng(seed + 5), col = '#6d6f47', k = Math.min(1.25, Math.max(.8, 1.5 - n * .035)); c.fillStyle = '#15302a'; c.fillRect(0, 0, wide, 560);
  const mid = (a, b) => [(a.x + b.x) / 2 + (a.y - b.y) * .12, (a.y + b.y) / 2 + (b.x - a.x) * .12], W0 = Math.max(26, 44 - n);
  for (const pass of [0, 1]) { for (const [i, j] of G.E) { const a = G.by[i], b = G.by[j]; l([a.x, a.y, ...mid(a, b), b.x, b.y], pass ? col : '#0d1c18', W0 + (pass ? 0 : 9), { top: 1 }); } for (const v of G.N) { const q = v.t === 'boss' ? 1.18 : v.t === 'fun' ? 1.06 : 1; s(ov(v.x, v.y, v.r * q + (pass ? 0 : 5), v.r * .88 * q + (pass ? 0 : 5), 11), pass ? (v.t === 'fun' ? '#5c6a86' : v.t === 'boss' ? '#6e4a3c' : col) : '#0d1c18', { lw: 0 }); } }
  const seg = (x, y, a, b) => { const t = Math.max(0, Math.min(1, ((x - a.x) * (b.x - a.x) + (y - a.y) * (b.y - a.y)) / ((b.x - a.x) ** 2 + (b.y - a.y) ** 2))); return Math.hypot(x - a.x - t * (b.x - a.x), y - a.y - t * (b.y - a.y)); };
  for (let y = 16; y < 580; y += 29) for (let x = 4 + (y / 29 % 2 | 0) * 19; x < 1010; x += 38) { const X = x + R() * 13, Y = y + R() * 9; if (G.N.some(v => Math.hypot(X - v.x, Y - v.y) < v.r * 1.2 + 14) || G.E.some(([i, j]) => seg(X, Y, G.by[i], G.by[j]) < W0 * .5 + 26)) continue; l([X, Y + 13, X, Y + 4], '#3b2c24', 4.5, { limb: 1 }); s([X - 14, Y + 6, X - 10, Y - 8, X, Y - 18, X + 10, Y - 8, X + 14, Y + 6], ['#1f4a37', '#28583b', '#1a3f38'][Math.floor(R() * 3)], { lw: 2.4 }); }
  c.fillStyle = 'rgba(8,8,22,.4)'; c.fillRect(0, 0, wide, 560); const L = { start: 1, camp: 1, fun: .6, boss: .5, npc: .6 }; for (const v of G.N) if (L[v.t]) glowAt(c, v.x, v.y, v.r * 1.7, .5 * L[v.t], v.t === 'fun' ? '120,170,255' : '255,160,60');
  for (const v of G.N) { const { x, y } = v;
    if (v.t === 'start') { s([x - 26 * k, y + 20 * k, x - 24 * k, y - 10 * k, x, y - 28 * k, x + 24 * k, y - 10 * k, x + 26 * k, y + 20 * k], '#8d6c50', { lw: 3 }); s([x - 11 * k, y + 20 * k, x - 11 * k, y - 2 * k, x, y - 12 * k, x + 11 * k, y - 2 * k, x + 11 * k, y + 20 * k], '#ffb04a', { lw: 2.6 }); }
    if (v.t === 'camp') camp(P, x, y, 1, 0, k * 1.05); if (v.t === 'chest') chestAt(P, x, y, k * 1.15); if (v.t === 'boss') bossAt(P, x, y - 2, k);
    if (v.t === 'mob') for (const [a, b] of [[-17, 6], [15, 10], [0, -14]]) { const p = []; for (let i = 0; i < 16; i++) { const u = i / 16 * TAU, q = (i % 2 ? 8 : 12) * k; p.push(x + a * k + Math.cos(u) * q, y + b * k + Math.sin(u) * q); } s(p, '#3f5a2c', { hard: 1, lw: 2.2 }); P.eye(x + a * k - 3.4, y + b * k, 2.6, '#ffe36b'); P.eye(x + a * k + 3.4, y + b * k, 2.6, '#ffe36b'); }
    if (v.t === 'npc') { s([x - 17 * k, y + 22 * k, x - 12 * k, y - 4 * k, x, y - 10 * k, x + 12 * k, y - 4 * k, x + 17 * k, y + 22 * k], '#5b4aa0', { lw: 2.8 }); s(ov(x, y - 14 * k, 11 * k, 12 * k), '#e4d6bd', { lw: 2.6 }); dot(c, x - 4 * k, y - 14 * k, 1.8, 2.6, INK); dot(c, x + 4 * k, y - 14 * k, 1.8, 2.6, INK); s([x + 13 * k, y - 44 * k, x + 42 * k, y - 44 * k, x + 42 * k, y - 20 * k, x + 24 * k, y - 20 * k, x + 15 * k, y - 12 * k, x + 17 * k, y - 20 * k, x + 13 * k, y - 22 * k], '#ffe7b0', { hard: 1, lw: 2.4 }); l([x + 27.5 * k, y - 39 * k, x + 27.5 * k, y - 30 * k], INK, 3.4 * k); dot(c, x + 27.5 * k, y - 25 * k, 2 * k, 2 * k, INK); }
    if (v.t === 'fun') { s([x, y - 26 * k, x + 22 * k, y - 13 * k, x + 22 * k, y + 12 * k, x, y + 25 * k, x - 22 * k, y + 12 * k, x - 22 * k, y - 13 * k], '#e7ecf7', { hard: 1, lw: 2.8 }); l([x, y - 14 * k, x + 13 * k, y + 8 * k, x - 13 * k, y + 8 * k, x, y - 14 * k], '#3f5fa8', 2.4, { hard: 1 }); } }
  P.late.forEach(e => e()); return G;
}
/* campfire toy: fuel 0..1, embers when out */
function campScene(c, f, fuel, max, t) {
  const P = inkPen(c, f, { j: .7, hatch: 0 }), { s, l } = P, x = 500, y = 235, R = rng(9), r = fuel > 0 ? 105 + 175 * fuel : 46; c.fillStyle = '#4d5a38'; c.fillRect(0, 0, 1000, 420);
  s(ov(x, y + 6, 330, 170, 12), '#5a6540', { lw: 0 }); s(ov(x, y + 14, 150, 70, 12), '#6a6b47', { lw: 0 }); for (let i = 0; i < 40; i++) { const a = R() * 1000, b = R() * 420; l([a, b, a + 4, b - 9], '#3a4a2c', 2.4); l([a + 5, b, a + 11, b - 7], '#3a4a2c', 2.4); }
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, X = x + Math.cos(a) * (430 + R() * 60), Y = y + Math.sin(a) * (225 + R() * 30); l([X, Y + 26, X, Y + 8], '#3b2c24', 8, { limb: 1 }); s([X - 27, Y + 12, X - 19, Y - 14, X, Y - 36, X + 19, Y - 14, X + 27, Y + 12], '#1f4a37', { lw: 3 }); }
  dot(c, x - 88, y + 43, 34, 6, 'rgba(10,8,10,.45)'); chestAt(P, x + 96, y + 34, 1.3); camp(P, x, y + 20, fuel > 0, f, 1.5, fuel); if (fuel <= 0) for (const a of [-14, 0, 13]) { dot(c, x + a, y + 26, 5, 3.4, '#ff6a2a'); }
  c.save(); c.translate(x - 142, y - 74); c.scale(.42, .42); P.f = f; HEROES.lost(P, 0); c.restore();
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + .2, q = [], w = 1.02 + .1 * Math.sin(t * 1.3 + i * 2); for (let k = 0; k <= 5; k++) { const d = 560 - (560 - r * w) * k / 5, u = a + Math.sin(k * 1.7 + i + t * .5) * .09; q.push(x + Math.cos(u) * d, y + Math.sin(u) * d * .62); } P.vine(q, 13, i, 0); }
  const L = document.createElement('canvas'); L.width = 250; L.height = 105; const d = L.getContext('2d'); d.scale(.25, .25); d.fillStyle = 'rgba(6,8,20,.88)'; d.fillRect(0, 0, 1000, 420); d.globalCompositeOperation = 'destination-out'; d.translate(x, y); d.scale(1, .68); const R2 = r * 1.5 + f * 4, g = d.createRadialGradient(0, 0, 0, 0, 0, R2); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.6, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.fillRect(-R2, -R2, R2 * 2, R2 * 2); c.drawImage(L, 0, 0, 1000, 420); if (fuel > 0) glowAt(c, x, y + 10, r * 1.1, .42); P.late.forEach(e => e());
}
/* three weapon families, 1000 x 250 */
function weaponRow(c, f) {
  const g = c.createLinearGradient(0, 0, 0, 250); g.addColorStop(0, '#5b4038'); g.addColorStop(1, '#2b2028'); c.fillStyle = g; c.fillRect(0, 0, 1000, 250); const P = inkPen(c, f, { j: .8 }), { s, l } = P;
  const at = (x, fn) => { c.save(); c.translate(x, 125); c.rotate(.5); c.scale(.94, .94); fn(); P.late.splice(0).forEach(e => e()); c.restore(); }; for (let i = 0; i < 9; i++) glowAt(c, 60 + i * 107, 125, 74, .16 + (i % 3) * .1, i % 3 === 2 ? '255,200,110' : '255,170,110');
  at(60, () => { l([0, 90, 0, -30], '#d3c4a0', 11, { limb: 1 }); s([-15, -32, -20, -58, -10, -82, 10, -84, 21, -60, 15, -32], '#e9dcb8', { lw: 3 }); s(ov(-7, -62, 5, 6), INK, { lw: 0, tag: 'hole' }); s(ov(7, -62, 5, 6), INK, { lw: 0, tag: 'hole' }); });
  at(167, () => { s([-9, 36, -10, -70, 0, -92, 10, -70, 9, 36], '#8f979a', { hard: 1, lw: 3 }); for (const y of [-50, -20, 10]) { s([10, y, 24, y - 8, 10, y + 9], '#4f9238', { hard: 1, lw: 2 }); s([-10, y + 12, -24, y + 4, -10, y + 21], '#4f9238', { hard: 1, lw: 2 }); } l([-24, 40, 24, 40], '#4d3526', 8, { limb: 1 }); l([0, 44, 0, 88], '#4d3526', 9, { limb: 1 }); });
  at(274, () => { s([-11, 36, -13, -66, 0, -98, 13, -66, 11, 36], '#ffe9a8', { hard: 1, lw: 3 }); l([0, 26, 0, -74], '#ff9d30', 4); s([-34, 34, -14, 44, 14, 44, 34, 34, 24, 52, -24, 52], '#d3a03a', { lw: 3 }); l([0, 52, 0, 84], '#73291f', 9, { limb: 1 }); s(ov(0, 90, 9, 9), '#d8452f', { lw: 2.6 }); });
  at(381, () => { l([0, 96, 3, 20, -3, -60], '#7b5534', 8, { limb: 1 }); s(leaf(2, -30, -.5, 20, .4), '#6db344', { lw: 2 }); s(leaf(-2, -50, -2.4, 18, .4), '#4f9238', { lw: 2 }); s(leaf(-3, -62, -1.5, 22, .4), '#6db344', { lw: 2 }); });
  at(488, () => { l([0, 96, 0, -40], '#d3c4a0', 8, { limb: 1 }); s([-20, -52, -14, -78, 6, -86, 22, -70, 20, -48, 10, -38, -12, -38], '#e9dcb8', { lw: 3 }); P.eye(-6, -60, 5, '#a7f0c8'); P.eye(10, -60, 5, '#a7f0c8'); });
  at(595, () => { l([0, 96, 0, -34], '#4a5570', 9, { limb: 1 }); l([-2, -34, -28, -54, -20, -90], '#d3a03a', 7, { limb: 1 }); l([2, -34, 28, -54, 20, -90], '#d3a03a', 7, { limb: 1 }); s(ov(0, -66, 15, 15), '#ffe796', { lw: 3 }); P.flame(0, -56, .5, f); });
  const bow = (col, tip, w) => { l([-6, -84, 30, -44, 34, 0, 30, 44, -6, 84], col, w, { limb: 1 }); l([-6, -84, -6, 84], '#eef0f2', 1.8, { hard: 1 }); l([-34, 0, 52, 0], '#d3c48a', 4, { limb: 1 }); s([50, -9, 70, 0, 50, 9], tip, { hard: 1, lw: 2.4 }); };
  at(702, () => bow('#8a5d35', '#8f979a', 6)); at(809, () => { bow('#dccdaa', '#8f979a', 9); l([8, -70, -2, -96], '#dccdaa', 5, { limb: 1 }); l([8, 70, -2, 96], '#dccdaa', 5, { limb: 1 }); }); at(916, () => { bow('#7fa9c9', '#bfe9ff', 9); s([20, -22, 44, -24, 52, 0, 44, 24, 20, 22, 32, 0], '#f4e7b4', { lw: 2.6 }); P.eye(60, 0, 5, '#bfe9ff'); });
}
const badge = (c, x, y, n, r = 21) => { dot(c, x, y, r, r, INK); dot(c, x, y, r - 3, r - 3, '#ffe7b0'); c.fillStyle = INK; c.font = `700 ${r * 1.35}px "Alegreya Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(n, x, y + 1.5); };
function glowAt(c, x, y, r, a = .5, col = '255,160,60') { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
/* the finished cave cut open, 1000 x 600 */
function caveMap(c, f) {
  const P = inkPen(c, f, { j: 1.3 }), { s, l } = P, R = rng(4);
  const g = c.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#0d2b2e'); g.addColorStop(1, '#17443c'); c.fillStyle = g; c.fillRect(0, 0, 1000, 600);
  c.fillStyle = 'rgba(255,214,130,.13)'; c.beginPath(); c.moveTo(776, 74); c.lineTo(-40, -30); c.lineTo(-40, 170); c.closePath(); c.fill(); c.beginPath(); c.moveTo(776, 74); c.lineTo(1040, 10); c.lineTo(1040, 120); c.closePath(); c.fill();
  for (let i = 0; i < 11; i++) { const x = i * 26 - 10 + R() * 14, h = 90 + R() * 110; s([x - 9, 330, x - 4, 330 - h * .6, x, 330 - h, x + 5, 330 - h * .6, x + 10, 330], '#0c2426', { lw: 0, tag: 'tree' }); l([x, 330 - h * .5, x + 14, 330 - h * .78], '#0c2426', 3.4, { tag: 'tree' }); l([x, 330 - h * .4, x - 14, 330 - h * .7], '#0c2426', 3, { tag: 'tree' }); }
  s([-60, 640, -60, 322, 60, 318, 118, 300, 170, 226, 300, 178, 460, 190, 600, 158, 720, 148, 850, 158, 940, 214, 1060, 250, 1060, 640], '#3a3036', { lw: 5, tag: 'rock' });
  for (let i = 0; i < 60; i++) { const x = 40 + R() * 950, y = 330 + R() * 260; l([x, y, x + 9 + R() * 9, y - 3, x + 18 + R() * 12, y + 3], '#241c22', 2.4); }
  const room = (p, col = '#8d6c50') => s(p, col, { lw: 4.6, tag: 'wall' });
  l([330, 350, 400, 352], '#6d5442', 40, { limb: 1 }); l([540, 352, 610, 350], '#6d5442', 40, { limb: 1 }); l([462, 372, 420, 420, 410, 470], '#6d5442', 32, { limb: 1 }); l([720, 372, 730, 430, 736, 470], '#6d5442', 32, { limb: 1 }); l([778, 260, 780, 190, 777, 140], '#6d5442', 26, { limb: 1 });
  room([112, 384, 118, 296, 170, 254, 262, 246, 336, 280, 346, 384]); room([388, 384, 394, 302, 440, 274, 510, 278, 548, 314, 550, 384]); room([594, 386, 598, 284, 660, 236, 800, 230, 880, 272, 890, 386]); room([282, 562, 290, 476, 350, 446, 450, 446, 512, 480, 518, 562], '#5f7268'); room([612, 562, 618, 480, 680, 446, 790, 446, 850, 484, 854, 562], '#7b5b66');
  c.fillStyle = 'rgba(70,170,190,.55)'; c.beginPath(); c.ellipse(450, 556, 46, 9, 0, 0, TAU); c.fill();
  /* 1 */ s([112, 384, 112, 318, 130, 302, 148, 318, 148, 384], '#8a5d35', { hard: 1, lw: 3 }); l([124, 312, 124, 382], INK, 1.8); l([137, 312, 137, 382], INK, 1.8); s([168, 356, 218, 354, 218, 364, 168, 366], '#8a5d35', { hard: 1 }); l([176, 364, 174, 384], '#8a5d35', 5, { limb: 1 }); l([211, 364, 213, 384], '#8a5d35', 5, { limb: 1 }); s([184, 354, 186, 344, 204, 342, 210, 350, 202, 354], '#8f979a', { hard: 1 }); s([232, 386, 240, 376, 262, 376, 270, 386], '#5b3a24'); P.flame(251, 380, .8, f); s([284, 386, 284, 366, 306, 358, 336, 366, 340, 386], '#a07c46'); s([288, 366, 296, 354, 312, 358, 308, 368], '#cbb890');
  /* 2 */ s([406, 384, 404, 358, 416, 346, 446, 346, 456, 358, 454, 384], '#7a4f2c', { lw: 3 }); l([404, 362, 456, 362], INK, 2.4); s([426, 358, 434, 358, 434, 368, 426, 368], '#d3b45a', { hard: 1, lw: 2 }); l([482, 384, 502, 318, 526, 384], '#6a4a30', 4, { limb: 1 }); s([486, 366, 484, 350, 522, 350, 520, 366, 503, 376], '#4a4c52', { lw: 3 }); P.flame(503, 388, .4, f);
  s([452, 338, 452, 330, 524, 330, 524, 338], '#8a5d35', { hard: 1, lw: 2.4 }); s([462, 330, 456, 316, 464, 308, 464, 300, 472, 300, 472, 308, 480, 316, 474, 330], '#c0392f', { lw: 2.2 }); s([488, 330, 483, 318, 490, 310, 490, 303, 497, 303, 497, 310, 504, 318, 499, 330], '#3f7fc4', { lw: 2.2 }); s([508, 330, 508, 312, 520, 312, 520, 330], '#6db344', { lw: 2.2 });
  s([762, 386, 766, 352, 842, 352, 846, 386], '#7a4f2c', { hard: 1, lw: 2.8 }); s([778, 350, 780, 336, 802, 342, 824, 336, 828, 350, 802, 354], '#efe2c2', { hard: 1, lw: 2.4 }); l([802, 342, 802, 353], INK, 1.8);
  /* 3 */ s([622, 386, 620, 330, 634, 306, 662, 306, 676, 330, 674, 386], '#6b5638', { lw: 3 }); s([636, 376, 634, 336, 648, 324, 662, 336, 660, 376], '#b8493a', { lw: 2.6 }); l([736, 386, 736, 318], '#8a5d35', 9, { limb: 1 }); l([712, 338, 760, 338], '#8a5d35', 7, { limb: 1 }); s(ov(736, 312, 13, 13), '#c9a25d'); s([806, 290, 820, 282, 834, 290, 830, 312, 820, 324, 810, 312], '#dccdaa'); l([810, 294, 794, 276, 798, 262], '#b9a688', 6, { limb: 1 }); l([830, 294, 846, 276, 842, 262], '#b9a688', 6, { limb: 1 }); dot(c, 815, 300, 3, 4, INK); dot(c, 826, 300, 3, 4, INK);
  /* 4 */ for (const [x, h, k] of [[318, 30, 1], [340, 42, 1.2], [364, 26, .9]]) { l([x, 560, x + 2, 560 - h], '#d9d3bb', 6 * k, { limb: 1 }); s([x - 15 * k, 560 - h, x - 8 * k, 546 - h - 6 * k, x + 10 * k, 546 - h - 6 * k, x + 18 * k, 560 - h], '#58b4a4', { lw: 2.6 }); } s([432, 556, 430, 524, 470, 524, 468, 556], '#8f8a88', { hard: 1, lw: 3 }); l([434, 524, 434, 496], '#6a4a30', 5, { limb: 1 }); l([466, 524, 466, 496], '#6a4a30', 5, { limb: 1 }); l([426, 498, 450, 484, 474, 498], '#8a5d35', 7, { limb: 1 });
  /* 5 */ s([660, 560, 668, 530, 720, 530, 728, 560], '#8a8290', { hard: 1, lw: 3 }); s([694, 482, 714, 494, 714, 516, 694, 528, 674, 516, 674, 494], '#d8452f', { hard: 1, lw: 3 }); l([694, 490, 706, 512, 682, 512, 694, 490], '#ffe7b0', 2.2, { hard: 1 }); s([770, 560, 772, 542, 800, 536, 830, 544, 832, 560], '#a07c46', { lw: 3 }); s([782, 542, 784, 522, 780, 512, 792, 518, 806, 518, 818, 512, 816, 526, 818, 542], '#5c5266', { lw: 2.6 }); P.eye(793, 528, 3.6, '#ffe36b'); P.eye(807, 528, 3.6, '#ffe36b');
  /* 6 */ s([744, 152, 752, 96, 802, 96, 810, 152], '#8f8078', { hard: 1, lw: 3.6 }); s([740, 98, 744, 86, 810, 86, 814, 98], '#6d6260', { hard: 1, lw: 3 }); P.flame(777, 88, 1.3, f);
  c.fillStyle = 'rgba(8,5,16,.26)'; c.fillRect(0, 0, 1000, 600); for (const [x, y, r] of [[251, 356, 150], [470, 340, 110], [736, 320, 160], [400, 510, 120], [735, 510, 130], [777, 60, 170]]) glowAt(c, x, y, r, .42); P.late.forEach(e => e());
  const sw = [0, 1, .4][f]; P.vine([-10, 250, 34, 262, 60, 292, 84, 300 + sw * 3, 104, 286 - sw * 3], 14, 0, sw); P.vine([-10, 330, 50, 322, 84, 336 + sw * 3, 98, 356], 12, 1, sw); P.vine([1010, 180, 960, 190, 930, 176 - sw * 4, 906, 186, 896, 170 - sw * 3], 11, 0, sw);
  [[190, 282], [420, 306], [640, 268], [310, 486], [640, 492], [712, 84]].forEach(([x, y], i) => badge(c, x, y, i + 1));
}
/* one level from above, 1000 x 420 */
function levelMap(c, f) {
  const P = inkPen(c, f, { j: 1.4, hatch: 0 }), { s, l } = P, R = rng(21); c.fillStyle = '#15302a'; c.fillRect(0, 0, 1000, 420);
  const path = [[110, 230, 72], [318, 170, 92], [560, 262, 74], [838, 200, 138]], col = '#6d6f47';
  for (let i = 0; i < 3; i++) l([path[i][0], path[i][1], (path[i][0] + path[i + 1][0]) / 2, (path[i][1] + path[i + 1][1]) / 2 + (i % 2 ? -26 : 22), path[i + 1][0], path[i + 1][1]], '#0d1c18', 74); l([318, 170, 396, 60], '#0d1c18', 50); s(ov(410, 52, 48, 34), '#0d1c18', { lw: 0 });
  for (const [x, y, r] of path) s(ov(x, y, r + 5, r * .92 + 5, 11), '#0d1c18', { lw: 0 });
  for (let i = 0; i < 3; i++) l([path[i][0], path[i][1], (path[i][0] + path[i + 1][0]) / 2, (path[i][1] + path[i + 1][1]) / 2 + (i % 2 ? -26 : 22), path[i + 1][0], path[i + 1][1]], col, 62); l([318, 170, 396, 60], col, 40); s(ov(410, 52, 42, 28), col, { lw: 0 }); for (const [x, y, r] of path) s(ov(x, y, r, r * .92, 11), col, { lw: 0 });
  const inside = (x, y) => path.some(([a, b, r]) => Math.hypot(x - a, y - b) < r + 18) || Math.hypot(x - 410, y - 52) < 60 || [0, 1, 2].some(i => { const [a, b] = path[i], [d, e] = path[i + 1], t = Math.max(0, Math.min(1, ((x - a) * (d - a) + (y - b) * (e - b)) / ((d - a) ** 2 + (e - b) ** 2))); return Math.hypot(x - a - t * (d - a), y - b - t * (e - b)) < 64; }) || Math.abs(x - 358) < 40 && y < 130;
  for (let y = 14; y < 430; y += 30) for (let x = 6 + (y / 30 % 2) * 18; x < 1000; x += 40) { const X = x + R() * 14, Y = y + R() * 10; if (!inside(X, Y)) { l([X, Y + 14, X, Y + 4], '#3b2c24', 5, { limb: 1 }); s([X - 15, Y + 6, X - 11, Y - 9, X, Y - 20, X + 11, Y - 9, X + 15, Y + 6], ['#1f4a37', '#28583b', '#1a3f38'][Math.floor(R() * 3)], { lw: 2.6 }); } }
  const bowl = (x, y, on) => camp(P, x, y, on, f);
  bowl(110, 212, 1); bowl(318, 120, 1); bowl(560, 246, 0); bowl(764, 262, 1); bowl(912, 262, 1); bowl(838, 108, 1);
  const spiky = (x, y, r = 14) => { const p = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, q = i % 2 ? r * .7 : r; p.push(x + Math.cos(a) * q, y + Math.sin(a) * q); } s(p, '#3f5a2c', { hard: 1, lw: 2.4 }); P.eye(x - 4, y, 3, '#ffe36b'); P.eye(x + 4, y, 3, '#ffe36b'); };
  spiky(150, 252); spiky(276, 186); spiky(352, 206); spiky(370, 158); spiky(534, 294); spiky(592, 286);
  const chest = (x, y) => { s([x - 15, y + 10, x - 16, y - 4, x - 9, y - 12, x + 9, y - 12, x + 16, y - 4, x + 15, y + 10], '#8a5d35', { lw: 2.8 }); l([x - 16, y - 2, x + 16, y - 2], INK, 2.2); s(ov(x, y, 3.6, 4), '#ffd45e', { lw: 1.6 }); }; chest(412, 46); chest(938, 190);
  s([800, 226, 806, 192, 838, 178, 870, 192, 876, 226, 838, 240], '#5a4238', { lw: 3.4 }); for (const m of [-1, 1]) { l([838 + m * 12, 184, 838 + m * 34, 164, 838 + m * 30, 142], '#dccdaa', 6, { limb: 1 }); l([838 + m * 32, 162, 838 + m * 50, 154], '#dccdaa', 5, { limb: 1 }); } s([824, 186, 838, 178, 852, 186, 848, 206, 838, 218, 828, 206], '#dccdaa', { lw: 2.8 }); P.eye(832, 193, 3.4, '#ff6a3a'); P.eye(844, 193, 3.4, '#ff6a3a');
  const sw = [0, 1, .4][f]; P.vine([490, 360, 516, 330, 520, 312 + sw * 4, 540, 268 - sw * 3], 11, 0, sw); P.vine([640, 360, 622, 322, 606, 300, 588, 262 + sw * 4], 11, 1, sw); P.vine([520, 170, 548, 188, 556, 206 + sw * 3], 9, 0, sw); P.vine([700, 40, 712, 90, 738, 116 + sw * 4], 10, 1, sw); P.vine([24, 120, 50, 150, 62, 180 + sw * 3], 9, 0, sw);
  c.fillStyle = 'rgba(8,8,22,.42)'; c.fillRect(0, 0, 1000, 420); for (const [x, y, r] of [[110, 212, 125], [318, 130, 145], [764, 256, 100], [912, 256, 100], [838, 108, 120]]) glowAt(c, x, y, r, .5); P.late.forEach(e => e());
  [[66, 262], [262, 126], [518, 222], [746, 180]].forEach(([x, y], i) => badge(c, x, y, i + 1));
}

/* draws three frames of a style and flips through them while it is on screen */
function flip(cv, w, h, px, paint, still) {
  const fr = []; cv.width = w * px; cv.height = h * px; const out = cv.getContext('2d');
  const make = f => { const k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; const c = k.getContext('2d'); c.scale(px, px); paint(c, f, px); return k; };
  fr[0] = make(0); out.drawImage(fr[0], 0, 0); if (still || CALM) return;
  setTimeout(() => { fr[1] = make(1); setTimeout(() => { fr[2] = make(2); }, 40); }, 40);
  let on = false; new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  const seq = [0, 1, 0, 1, 0, 1, 0, 2]; let i = 0; setInterval(() => { if (!on || !fr[2]) return; i = (i + 1) % seq.length; out.drawImage(fr[seq[i]], 0, 0); }, 210);
}
const showStyle = (cv, name, still) => flip(cv, W, H, 1.5, STYLES[name], still);
const showHero = (cv, name, still) => flip(cv, 300, 300, 2, (c, f) => heroFrame(c, name, f), still);
