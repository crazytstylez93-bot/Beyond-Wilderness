/* One cave scene, six drawing styles. Each style is a "pen" that draws the same shapes its own way. */
const TAU = Math.PI * 2, INK = '#15100e', W = 720, H = 480, H_ = H;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(Math.max(0, Math.min(255, v + (q[i] - v) * t))).toString(16).padStart(2, '0')).join(''); };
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
  const g = c.createRadialGradient(150, 150, 10, 150, 150, 190); g.addColorStop(0, '#a06a3c'); g.addColorStop(.6, '#4a3230'); g.addColorStop(1, '#1b1520'); c.fillStyle = g; c.fillRect(0, 0, 300, 300); dot(c, 128, 278, 84, 11, 'rgba(10,6,10,.5)');
  const P = inkPen(c, f); P.f = f; c.save(); c.translate(20, 8); HEROES[name](P, -[0, 1.6, .6][f]); P.late.forEach(e => e()); c.restore();
}

/* ---- schematic pictures, in ink ---- */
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
  /* 3 */ s([622, 386, 620, 330, 634, 306, 662, 306, 676, 330, 674, 386], '#6b5638', { lw: 3 }); s([636, 376, 634, 336, 648, 324, 662, 336, 660, 376], '#b8493a', { lw: 2.6 }); l([736, 386, 736, 318], '#8a5d35', 9, { limb: 1 }); l([712, 338, 760, 338], '#8a5d35', 7, { limb: 1 }); s(ov(736, 312, 13, 13), '#c9a25d'); s([806, 296, 820, 288, 834, 296, 830, 318, 820, 330, 810, 318], '#dccdaa'); l([810, 294, 794, 276, 798, 262], '#b9a688', 6, { limb: 1 }); l([830, 294, 846, 276, 842, 262], '#b9a688', 6, { limb: 1 }); dot(c, 815, 306, 3, 4, INK); dot(c, 826, 306, 3, 4, INK);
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
  const bowl = (x, y, on) => { s([x - 13, y - 4, x + 13, y - 4, x + 7, y + 9, x - 7, y + 9], '#7d7672', { hard: 1, lw: 2.8 }); if (on) P.flame(x, y - 3, .62, f); };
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
  fr[0] = make(0); out.drawImage(fr[0], 0, 0); if (still) return;
  setTimeout(() => { fr[1] = make(1); setTimeout(() => { fr[2] = make(2); }, 40); }, 40);
  let on = false; new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  const seq = [0, 1, 0, 1, 0, 1, 0, 2]; let i = 0; setInterval(() => { if (!on || !fr[2]) return; i = (i + 1) % seq.length; out.drawImage(fr[seq[i]], 0, 0); }, 210);
}
const showStyle = (cv, name, still) => flip(cv, W, H, 1.5, STYLES[name], still);
const showHero = (cv, name, still) => flip(cv, 300, 300, 2, (c, f) => heroFrame(c, name, f), still);
