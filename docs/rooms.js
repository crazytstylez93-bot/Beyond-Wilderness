/* Rooms seen from above, one screen each, with a dense hand-drawn border.
   Two shapes around the same centre (320, 455): tall 640 x 820 for an upright phone, wide 1240 x 650 for a phone held sideways. */
let RW = 640, RH = 820, OX = 0, OY = 0, WIDE = false; const RC = { x: 320, y: 455, a: 232, b: 268, n: 3 };
function setShape(w) { WIDE = w; [RW, RH, OX, OY, RC.a, RC.b, RC.n] = w ? [1240, 650, -300, 122, 428, 178, 3.4] : [640, 820, 0, 0, 232, 268, 3]; Object.assign(GATE, { n: [320, 455 - RC.b], s: [320, 455 + RC.b], w: [320 - RC.a, 455], e: [320 + RC.a, 455] }); }
/* spread a spot made for the tall room over the current one */
const fit = (x, y) => [320 + (x - 320) * RC.a / 232, 455 + (y - 455) * RC.b / 268];
const inRoom = (x, y, m = 0) => Math.abs((x - RC.x) / (RC.a - m)) ** RC.n + Math.abs((y - RC.y) / (RC.b - m)) ** RC.n < 1;
const rim = (a, k = 1, add = 0) => { const c = Math.cos(a), s = Math.sin(a), e = 2 / RC.n; return [RC.x + Math.sign(c) * Math.abs(c) ** e * (RC.a * k + add), RC.y + Math.sign(s) * Math.abs(s) ** e * (RC.b * k + add)]; };
const GATE = { n: [320, 187], s: [320, 723], w: [88, 455], e: [552, 455] };
const THEME = {
  start: { g: ['#6f6a48', '#827b54', '#93895f'], t: ['#1b3f33', '#255540', '#33704a'], f: '#e7b45a', bark: '#3b2a24' },
  camp: { g: ['#6f6a48', '#827b54', '#93895f'], t: ['#1b3f33', '#255540', '#33704a'], f: '#e7b45a', bark: '#3b2a24' },
  mob: { g: ['#4f6340', '#5f764a', '#708857'], t: ['#16382c', '#1f5038', '#2d6b42'], f: '#e6e0b4', bark: '#33272a' },
  chest: { g: ['#7a6338', '#927747', '#a98c57'], t: ['#5a2f1f', '#824322', '#a85f2a'], f: '#ffd45e', bark: '#3a241e' },
  fun: { g: ['#3f4f7c', '#4e6296', '#6179ac'], t: ['#1b2f54', '#274872', '#356491'], f: '#9ff0e0', bark: '#262a44' },
  npc: { g: ['#5b4a6e', '#6e5b84', '#826e99'], t: ['#2b2146', '#3f3063', '#56437f'], f: '#ffb3c7', bark: '#2b2036' },
  boss: { g: ['#6a3a33', '#81483d', '#965849'], t: ['#2b1418', '#4a1f20', '#6a2d28'], f: '#ff7a4a', bark: '#1f1216' },
};
function firTree(P, x, y, k, T, R) {
  const { s, l } = P, lean = (R() - .5) * 10 * k;
  s([x - 17 * k, y + 5 * k, x - 9 * k, y - 6 * k, x - 6 * k, y - 44 * k, x + 6 * k, y - 44 * k, x + 9 * k, y - 6 * k, x + 18 * k, y + 5 * k, x + 4 * k, y + 1 * k], T.bark, { lw: 2.6 });
  if (R() < .3) { s(ov(x - 3.4 * k, y - 17 * k, 2.6 * k, 4 * k), '#0b0a0c', { lw: 0, tag: 'hole' }); s(ov(x + 4 * k, y - 17 * k, 2.6 * k, 4 * k), '#0b0a0c', { lw: 0, tag: 'hole' }); if (R() < .6) { dot(P.c, x - 3.4 * k, y - 17 * k, 1.3 * k, 1.6 * k, T.f); dot(P.c, x + 4 * k, y - 17 * k, 1.3 * k, 1.6 * k, T.f); } }
  for (let i = 0; i < 4; i++) { const w = (45 - i * 10) * k, Y = y - (25 + i * 27) * k, X = x + lean * i * .35; s([X - w, Y, X - w * .72, Y - 14 * k, X - w * .34, Y - 26 * k, X, Y - 47 * k, X + w * .34, Y - 26 * k, X + w * .72, Y - 14 * k, X + w, Y, X + w * .62, Y - 2 * k, X + w * .48, Y + 9 * k, X + w * .2, Y + 1 * k, X, Y + 10 * k, X - w * .22, Y + 1 * k, X - w * .5, Y + 9 * k, X - w * .62, Y - 2 * k], T.t[Math.min(2, i ? (i + 1) >> 1 : 0)], { lw: 2.7 }); l([X - w * .55, Y - 9 * k, X - w * .2, Y - 21 * k, X - w * .05, Y - 32 * k], mix(T.t[2], '#ffffff', .16), 1.9); }
}
function bush(P, x, y, k, T, R) {
  const { s, l } = P, c = T.t[1 + (R() < .5 ? 1 : 0)]; s([x - 34 * k, y + 8 * k, x - 38 * k, y - 10 * k, x - 24 * k, y - 24 * k, x - 10 * k, y - 22 * k, x, y - 35 * k, x + 14 * k, y - 23 * k, x + 28 * k, y - 25 * k, x + 38 * k, y - 8 * k, x + 33 * k, y + 8 * k, x, y + 13 * k], c, { lw: 2.8 });
  for (const [a, b] of [[-20, -10], [0, -20], [18, -11]]) l([x + (a - 8) * k, y + b * k, x + a * k, y + (b - 7) * k, x + (a + 8) * k, y + b * k], mix(c, '#ffffff', .2), 1.9); if (R() < .55) for (let i = 0; i < 4; i++) s(ov(x + (R() - .5) * 48 * k, y - R() * 20 * k, 3.6 * k, 3.6 * k), T.f, { lw: 1.6, tag: 'hole' });
}
function shroom(P, x, y, k, col) { P.s([x - 4 * k, y, x - 3 * k, y - 16 * k, x + 3 * k, y - 16 * k, x + 5 * k, y], '#dcd3bd', { lw: 2 }); P.s([x - 15 * k, y - 13 * k, x - 10 * k, y - 25 * k, x + 2 * k, y - 30 * k, x + 13 * k, y - 23 * k, x + 16 * k, y - 13 * k, x, y - 10 * k], col, { lw: 2.4 }); dot(P.c, x - 4 * k, y - 21 * k, 2.4 * k, 1.8 * k, '#fff3'); dot(P.c, x + 6 * k, y - 18 * k, 2 * k, 1.6 * k, '#fff5'); }
function pillar(P, x, y, T, f) { const { s, l } = P; dot(P.c, x, y + 5, 24, 8, 'rgba(8,6,10,.45)'); s([x - 19, y + 6, x - 17, y - 5, x + 17, y - 5, x + 19, y + 6], '#6f6a70', { hard: 1, lw: 2.8 }); s([x - 13, y - 5, x - 11, y - 50, x + 11, y - 50, x + 13, y - 5], '#8a8489', { hard: 1, lw: 2.8 }); l([x - 11, y - 28, x - 2, y - 24, x + 3, y - 30], INK, 1.6); s([x - 17, y - 50, x - 15, y - 58, x + 15, y - 58, x + 17, y - 50], '#a39da0', { hard: 1, lw: 2.6 }); s([x - 11, y - 60, x - 12, y - 72, x - 5, y - 80, x + 5, y - 80, x + 12, y - 72, x + 11, y - 60, x, y - 57], '#e4d6b4', { lw: 2.6 }); s(ov(x - 4.6, y - 69, 3, 4), INK, { lw: 0, tag: 'hole' }); s(ov(x + 4.6, y - 69, 3, 4), INK, { lw: 0, tag: 'hole' }); P.vine([x - 13, y + 4, x - 15, y - 14, x + 11, y - 26, x + 10, y - 40], 4, 1, 0); P.flame(x, y - 78, .42, f); }

/* type: see THEME. gates: {n,e,s,w}: false or the type of the next room */
/* A room is about 10,000 strokes. Painting them in one frame can knock out a phone, so it is painted in small steps. */
function drawRoom(...a) { for (const _ of roomSteps(...a)); }
function* roomSteps(c, type, gates, seed, f = 0) {
  const T = THEME[type] || THEME.mob, R = rng(seed * 131 + 7), P = inkPen(c, f, { j: 1.1 }), { s, l } = P; P.c = c;
  const Q = inkPen(c, f, { j: 1, hatch: 0 }); c.fillStyle = mix(T.t[0], '#05080a', .45); c.fillRect(OX, OY, RW, RH);
  for (let i = 0; i < 90; i++) dot(c, OX + R() * RW, OY + R() * RH, 20 + R() * 50, 12 + R() * 26, T.t[0] + '55');
  const open = k => gates[k], way = { n: [320, OY - 10, 320, GATE.n[1] + 43], s: [320, GATE.s[1] - 33, 320, OY + RH + 20], w: [OX - 10, 455, GATE.w[0] + 42, 455], e: [GATE.e[0] - 42, 455, OX + RW + 10, 455] };
  const blob = (k, add = 0, w = 0) => { const p = [], q = rng(seed + 3); for (let i = 0; i < 44; i++) p.push(...rim(i / 44 * TAU, k, add + (q() - .5) * w)); return p; };
  for (const k in way) if (open(k)) l(way[k], '#0b1412', 108, { top: 1 }); s(blob(1, 17, 12), '#0b1412', { lw: 0, tag: 'hole' });
  yield;
  /* tufted edge */
  for (let i = 0; i < 190; i++) { if (i % 12 === 0) yield; const a = i / 190 * TAU + R() * .02, [x, y] = rim(a, 1, 2), u = Math.atan2(y - RC.y, x - RC.x), h = 9 + R() * 11, w = 6; Q.s([x + Math.cos(u + 1.57) * w, y + Math.sin(u + 1.57) * w, x + Math.cos(u) * h, y + Math.sin(u) * h, x - Math.cos(u + 1.57) * w, y - Math.sin(u + 1.57) * w], T.g[1], { hard: 1, lw: 1.8 }); }
  for (const k in way) if (open(k)) l(way[k], T.g[0], 84, { top: 1 }); s(blob(1, 0, 10), T.g[0], { lw: 0, tag: 'hole' });
  c.save(); trace(c, blob(1, -2, 8)); c.clip(); for (let i = 0; i < (WIDE ? 130 : 90); i++) dot(c, 320 + (R() - .5) * 2 * RC.a, 455 + (R() - .5) * 2 * RC.b, 14 + R() * 40, 6 + R() * 15, (i % 3 ? T.g[1] : T.g[2]) + (i % 3 ? '66' : '40')); c.restore();
  for (const k in way) if (open(k)) { const g = GATE[k], m = [(g[0] + 320) / 2 + 14, (g[1] + 455) / 2 - 10]; l([way[k][k === 'n' || k === 'w' ? 0 : 2], way[k][k === 'n' || k === 'w' ? 1 : 3], g[0], g[1], ...m, 320, 455], mix(T.g[2], '#d8c49a', .25), 44, { top: 1 }); }
  for (let i = 0; i < (WIDE ? 48 : 30); i++) { if (i % 8 === 0) yield; const k = Object.keys(way).filter(open), g = GATE[k[i % (k.length || 1)]] || [320, 455], t = R(), x = g[0] + (320 - g[0]) * t + (R() - .5) * 40, y = g[1] + (455 - g[1]) * t + (R() - .5) * 34; Q.s(ov(x, y, 6 + R() * 7, 3.5 + R() * 3.5), mix(T.g[2], '#cfc3ab', .45), { lw: 1.7 }); }
  yield;
  /* centre pieces */
  const ring = (r, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.ellipse(320, 458, r, r * .62, 0, 0, TAU); c.stroke(); };
  if (type === 'camp' || type === 'start') { ring(82, 'rgba(30,22,18,.5)', 5); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; P.s(ov(320 + Math.cos(a) * 82, 458 + Math.sin(a) * 51, 9, 7), '#8d857f', { lw: 2.3 }); } if (type === 'camp') for (const [x, y, d] of [[205, 440, 1], [436, 470, -1]]) { P.s([x - 34, y + 8, x - 30, y - 8, x + 30, y - 10, x + 36, y + 6, x + 30, y + 14, x - 30, y + 15], '#6f4a2e', { lw: 2.8 }); P.s(ov(x + 33 * d, y + 2, 8, 10), '#b98a57', { lw: 2.2 }); l([x + 33 * d - 3, y + 2, x + 33 * d + 2, y], INK, 1.5); } }
  yield;
  if (type === 'boss') { ring(150, 'rgba(255,110,60,.5)', 5); ring(128, 'rgba(20,6,8,.6)', 7); ring(70, 'rgba(255,110,60,.35)', 4); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, x = 320 + Math.cos(a) * 139, y = 458 + Math.sin(a) * 86; l([x - 5, y - 6, x + 4, y, x - 4, y + 6], '#ff8a4c', 3, { hard: 1 }); } for (const [x, y] of [[170, 300], [470, 300], [165, 610], [475, 610]].map(q => fit(...q))) { l([x, y, x - 4, y - 44, x + 3, y - 78], '#d3c4a0', 9, { limb: 1 }); l([x, y - 44, x - 20, y - 64, x - 18, y - 82], '#d3c4a0', 6, { limb: 1 }); l([x + 2, y - 54, x + 20, y - 70, x + 18, y - 90], '#d3c4a0', 6, { limb: 1 }); P.s([x - 9, y + 6, x - 7, y - 8, x + 8, y - 8, x + 10, y + 6], '#6a4a46', { lw: 2.4 }); } }
  yield;
  if (type === 'fun') { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = (i + 1) / 6 * TAU; Q.s([320, 458, 320 + Math.cos(a) * 112, 458 + Math.sin(a) * 70, 320 + Math.cos(b) * 112, 458 + Math.sin(b) * 70], i % 2 ? '#33426e' : '#7d92c4', { hard: 1, lw: 2.6 }); } for (const [x, y, k] of [[160, 330, 1.7], [196, 350, 1], [480, 320, 1.5], [150, 600, 1.2], [486, 606, 1.8], [450, 624, 1]].map(([x, y, k]) => [...fit(x, y), k])) shroom(P, x, y, k, R() < .5 ? '#4fc2b4' : '#b56ad0'); }
  yield;
  if (type === 'npc') { P.s([222, 404, 418, 398, 430, 508, 212, 514], '#8a3440', { hard: 1, lw: 3 }); P.s([236, 416, 405, 411, 415, 497, 227, 502], '#b9505a', { hard: 1, lw: 2 }); for (let i = 0; i < 5; i++) Q.s([244 + i * 34, 456, 258 + i * 34, 440, 272 + i * 34, 456, 258 + i * 34, 472], '#e7b45a', { hard: 1, lw: 2 }); const tx = WIDE ? 150 : 0, ty = WIDE ? 40 : 0; c.save(); c.translate(tx, ty); P.s([404, 372, 440, 262, 500, 372], '#7a5a9a', { hard: 1, lw: 3.2 }); P.s([432, 372, 442, 300, 462, 372], '#241a30', { hard: 1, lw: 2.4 }); l([440, 262, 436, 246], '#6a4a30', 5, { limb: 1 }); c.restore(); for (const [x, y] of [[180, 350], [205, 338]].map(q => fit(...q))) { P.s([x - 13, y + 12, x - 13, y - 12, x + 13, y - 12, x + 13, y + 12], '#7a5230', { hard: 1, lw: 2.6 }); l([x - 13, y - 12, x + 13, y + 12], INK, 1.8); } }
  if (type === 'chest') { P.s([238, 440, 262, 412, 378, 412, 402, 440, 402, 480, 378, 504, 262, 504, 238, 480], '#857c74', { hard: 1, lw: 3.2 }); P.s([256, 446, 274, 426, 366, 426, 384, 446, 384, 474, 366, 490, 274, 490, 256, 474], '#a0968b', { hard: 1, lw: 2.2 }); for (const [x, y] of [[236, 400], [404, 400], [236, 520], [404, 520]]) { P.s([x - 6, y + 4, x - 5, y - 16, x + 5, y - 16, x + 6, y + 4], '#efe2c2', { hard: 1, lw: 2.2 }); P.flame(x, y - 15, .4, f); } }
  yield;
  if (type === 'mob') { for (const [x, y] of [[188, 356], [452, 566], [440, 330]].map(q => fit(...q))) { P.s([x - 22, y + 8, x - 18, y - 16, x - 4, y - 24, x + 14, y - 18, x + 22, y + 8, x, y + 14], '#7d7a76', { lw: 3 }); l([x - 8, y - 14, x - 2, y - 4, x - 8, y + 4], INK, 1.7); P.s([x - 19, y - 10, x - 6, y - 24, x + 12, y - 19, x + 6, y - 10, x - 6, y - 14], T.t[2], { lw: 2 }); } for (const [x, y] of [[210, 590], [350, 330]].map(q => fit(...q))) { l([x - 14, y, x + 16, y - 6], '#dccdaa', 5, { limb: 1 }); P.s(ov(x + 24, y - 10, 9, 8), '#e4d6b4', { lw: 2.3 }); dot(c, x + 22, y - 10, 2, 2.6, INK); dot(c, x + 27, y - 10, 2, 2.6, INK); } }
  yield;
  /* small life on the ground */
  for (let i = 0; i < (WIDE ? 130 : 80); i++) { if (i % 6 === 0) yield; const x = 320 + (R() - .5) * 2 * RC.a, y = 455 + (R() - .5) * 2 * RC.b; if (!inRoom(x, y, 18) || Math.hypot(x - 320, (y - 458) * 1.4) < 128) continue; const q = R(); if (q < .6) { for (const d of [-4, 0, 4]) l([x + d, y, x + d * 1.7, y - 8 - R() * 5], mix(T.g[2], '#ffffff', .12), 2.2); } else if (q < .86) { l([x, y, x, y - 9], '#2e4a2c', 2); for (let k = 0; k < 5; k++) dot(c, x + Math.cos(k * 1.26) * 3.4, y - 12 + Math.sin(k * 1.26) * 3.4, 2.4, 2.4, T.f); dot(c, x, y - 12, 1.8, 1.8, '#4a2a18'); } else shroom(P, x, y, .5, T.f); }
  yield;
  /* woven vine border with flowers */
  for (const ph of [0, Math.PI]) { let p = [], end = () => { if (p.length > 8) P.vine(p, 9, ph ? 1 : 2, 0); p = []; }; for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, [x, y] = rim(a, 1, 9 + Math.sin(a * (WIDE ? 23 : 17) + ph) * 8), near = Object.keys(GATE).some(k => open(k) && Math.hypot(x - GATE[k][0], y - GATE[k][1]) < 66); if (near) end(); else if (i % 2 === 0) p.push(x, y); } end(); }
  for (let i = 0; i < 34; i++) { yield; const [x, y] = rim(R() * TAU, 1, 9); if (Object.keys(GATE).some(k => open(k) && Math.hypot(x - GATE[k][0], y - GATE[k][1]) < 70)) continue; for (let k = 0; k < 6; k++) Q.s(ov(x + Math.cos(k * 1.05) * 6, y + Math.sin(k * 1.05) * 6, 4.6, 4.6, 6), T.f, { lw: 1.4, tag: 'hole' }); dot(c, x, y, 3.4, 3.4, '#5a2f1c'); }
  yield;
  /* wall of forest */
  const W = []; for (const [k, n, o] of WIDE ? [[1, 46, 205], [1, 46, 155], [1, 46, 102], [1, 44, 52]] : [[1.62, 30, 0], [1.4, 32, 0], [1.2, 34, 0]]) for (let i = 0; i < n; i++) { const a = (i + ((k * 10 + o * .013) % 1) + R() * .5) / n * TAU, [x, y] = rim(a, k, o); if (x < OX - 30 || x > OX + RW + 30 || y < OY + 30 || y > OY + RH + 40) continue; if (Object.keys(way).some(w => open(w) && (w === 'n' || w === 's' ? Math.abs(x - 320) < 74 && (w === 'n' ? y < 455 : y > 455) : Math.abs(y - 455 - (y > 455 ? 24 : 0)) < 82 && (w === 'w' ? x < 320 : x > 320)))) continue; W.push([x, y, Math.sin(a) < .25 && y < (WIDE ? 500 : 560)]); }
  for (let x = OX - 10; x < OX + RW + 20; x += 46) if (!open('n') || Math.abs(x - 320) > 84) W.push([x + R() * 16, GATE.n[1] - 95 + R() * 20, true], [x + 20 + R() * 14, GATE.n[1] - 45 + R() * 16, true]);
  W.sort((a, b) => a[1] - b[1]); for (const [x, y, tall] of W) { yield; if (inRoom(x, y, -26)) continue; if (tall) firTree(P, x, y, .8 + R() * .35, T, R); else bush(P, x, y, .95 + R() * .4, T, R); }
  yield;
  /* gates */
  const col = k => gates[k] === 'boss' ? '#ff5a3c' : '#ffd98a';
  const N = GATE.n[1] - 187, S = GATE.s[1] + 29, WX = GATE.w[0] - 14, EX = GATE.e[0] + 14; if (open('n')) { c.save(); c.translate(0, N); pillar(P, 262, 192, T, f); pillar(P, 378, 192, T, f); l([256, 118, 290, 92, 320, 86, 350, 92, 384, 118], '#6a4a30', 11, { limb: 1 }); for (const m of [-1, 1]) { l([320 + m * 14, 84, 320 + m * 36, 66, 320 + m * 34, 40], '#dccdaa', 7, { limb: 1 }); l([320 + m * 34, 62, 320 + m * 54, 52], '#dccdaa', 5, { limb: 1 }); } P.s([306, 84, 320, 74, 334, 84, 330, 106, 320, 120, 310, 106], '#e4d6b4', { lw: 2.8 }); dot(c, 314, 92, 3.4, 4.4, INK); dot(c, 326, 92, 3.4, 4.4, INK); if (gates.n === 'boss') { dot(c, 314, 92, 1.6, 2, col('n')); dot(c, 326, 92, 1.6, 2, col('n')); } for (const x of [284, 356]) { l([x, 100, x, 124], INK, 1.8); Q.s([x, 122, x + 7, 132, x, 143, x - 7, 132], col('n'), { hard: 1, lw: 2 }); } P.late.splice(0).forEach(e => e()); c.restore(); }
  if (open('s')) { pillar(P, 258, S, T, f); pillar(P, 382, S, T, f); } if (open('w')) { pillar(P, WX, 398, T, f); pillar(P, WX, 536, T, f); } if (open('e')) { pillar(P, EX, 398, T, f); pillar(P, EX, 536, T, f); }
  for (const [k, x, y] of [['s', 320, GATE.s[1] + 79], ['w', GATE.w[0] - 66, 455], ['e', GATE.e[0] + 66, 455]]) if (open(k)) glowAt(c, x, y, 60, .28, gates[k] === 'boss' ? '255,70,40' : '255,200,110');
  P.late.forEach(e => e());
}
/* dark leaves hanging in front of the camera, w x h */
function drawFront(c, w, h, seed = 1) {
  const R = rng(seed * 9), z = Math.max(.5, Math.min(1, h / 780)), L = (x, y, a, n, col) => { n *= z; trace(c, leaf(x, y, a, n, .3)); c.fillStyle = col; c.fill(); };
  for (let i = 0; i < 26; i++) { const x = i / 25 * w; L(x, h + 14, -1.57 + (R() - .5) * 1.1, 34 + R() * 34 + Math.abs(x / w - .5) * 50, i % 2 ? '#060d0c' : '#0a1614'); } for (const m of [0, 1]) for (let i = 0; i < 12; i++) L(m ? w + 12 : -12, h * (.02 + i / 11 * .98), (m ? 3.14 : 0) + (R() - .5) * 1.2, 26 + R() * 26, i % 2 ? '#060d0c' : '#0a1614'); for (let i = 0; i < 16; i++) L(i / 15 * w, -14, 1.57 + (R() - .5), 26 + R() * 30, '#060d0c');
}
/* a frame of twisted vines, bones and gold for maps */
function ornate(c, w, h) {
  const P = inkPen(c, 0, { j: .8, hatch: 0 }), { s, l } = P; c.strokeStyle = '#0a1211'; c.lineWidth = 46; c.strokeRect(0, 0, w, h); for (const [i, q] of [[25, 3], [31, 1.4]]) { c.strokeStyle = '#c79a4e'; c.lineWidth = q; c.strokeRect(i, i, w - 2 * i, h - 2 * i); }
  const side = (x0, y0, x1, y1, ph) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 22), p = [], nx = -(y1 - y0), ny = x1 - x0, m = Math.hypot(nx, ny); for (let i = 0; i <= n; i++) { const t = i / n, o = Math.sin(i * .95 + ph) * 6; p.push(x0 + (x1 - x0) * t + nx / m * o, y0 + (y1 - y0) * t + ny / m * o); } P.vine(p, 7, ph ? 1 : 2, 0); };
  for (const ph of [0, 3.14]) { side(30, 13, w - 30, 13, ph); side(30, h - 13, w - 30, h - 13, ph); side(13, 30, 13, h - 30, ph); side(w - 13, 30, w - 13, h - 30, ph); }
  for (const [x, y] of [[27, 27], [w - 27, 27], [27, h - 27], [w - 27, h - 27]]) { s([x, y - 24, x + 21, y - 12, x + 21, y + 12, x, y + 24, x - 21, y + 12, x - 21, y - 12], '#d8452f', { hard: 1, lw: 3 }); l([x, y - 13, x + 12, y + 8, x - 12, y + 8, x, y - 13], '#ffe7b0', 2.2, { hard: 1 }); }
}
/* cloud cover: only visited parts are clear, their neighbours show a question mark */
function fogOver(c, G, seen, w, h) {
  const k = c.getTransform().a, W = Math.round(w * k), H = Math.round(h * k), Z = fogOver.z || (fogOver.z = { base: document.createElement('canvas'), cut: document.createElement('canvas') });
  if (Z.w !== W || Z.h !== H) { Z.w = Z.base.width = Z.cut.width = W; Z.h = Z.base.height = Z.cut.height = H; const d = Z.base.getContext('2d'), R = rng(33); d.scale(k, k); d.fillStyle = '#101d22'; d.fillRect(0, 0, w, h);
  for (let y = 0; y < h + 40; y += 34) for (let x = -20 + (y / 34 % 2) * 26; x < w + 40; x += 52) { const X = x + R() * 14, Y = y + R() * 10, r = 26 + R() * 14; dot(d, X, Y, r, r * .72, ['#16282d', '#1b3036', '#203840'][Math.floor(R() * 3)]); d.strokeStyle = 'rgba(150,190,190,.16)'; d.lineWidth = 2; d.beginPath(); d.arc(X, Y, r * .74, 3.5, 5.6); d.stroke(); } }
  const F = Z.cut, d = F.getContext('2d'); d.setTransform(1, 0, 0, 1, 0, 0); d.globalCompositeOperation = 'copy'; d.drawImage(Z.base, 0, 0); d.scale(k, k);
  d.globalCompositeOperation = 'destination-out'; const hole = (x, y, r) => { const g = d.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#000'); g.addColorStop(.66, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.fillRect(x - r, y - r, r * 2, r * 2); };
  for (const v of G.N) if (seen.has(v.i)) hole(v.x, v.y, v.r * 1.75); const next = new Set(); for (const [a, b] of G.E) for (const [p, q] of [[a, b], [b, a]]) if (seen.has(p) && !seen.has(q)) { next.add(q); const A = G.by[p], B = G.by[q]; for (const t of [.35, .5, .62]) hole(A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t, 34); } else if (seen.has(p) && seen.has(q)) for (const t of [.3, .5, .7]) hole(G.by[p].x + (G.by[q].x - G.by[p].x) * t, G.by[p].y + (G.by[q].y - G.by[p].y) * t, 46);
  c.drawImage(F, 0, 0, w, h); for (const i of next) { const v = G.by[i]; badge(c, v.x, v.y, '?', 22); } return next;
}
