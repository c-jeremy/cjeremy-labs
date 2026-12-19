// hormone.js: "Pip讲激素调节", 453 s. What insulin and glucagon argue about after a bowl of rice, and the thyroid's chain
// of command. A bowl of rice brings ten times the sugar already in the blood, and the level barely moves; where blood sugar
// comes from and goes; the islets, how a B cell senses glucose and fires, receptors and target cells, the glucose doors,
// glycogen, insulin's five minutes; the night: the brain's five grams an hour, glucagon and the liver, muscle glycogen that
// can't be shared, antagonism and the two cells nagging each other, the sympathetic nerve and adrenaline (synergy), the
// feedback loop; a recap; type 1 diabetes, Banting and Best (1921) and the first patient (1922), insulin resistance, one in
// eight; winter, hypothalamus → TRH → pituitary → TSH → thyroid → thyroid hormone, heat and the growing brain, the tiers that
// amplify, the brake (negative feedback), iodine and the goitre, iodised salt and the two teaspoons; a recap; the kitchen.
// See storyboards/hormone.md. Props from mrna_kit.js (MK); Pip's slapstick from pip_toon.js (TOON).
// Every time is tied to a voice line: L(i, d) = line i's start + d seconds, so a retimed line moves its pictures.
(() => {
  const K = MK;
  const Z = {
    eve: '#F2C08A', eveBlob: '#F8D9AE', wall: '#F4CF9E', table: '#D9A46C', tableDk: '#A8743F', tableTop: '#E8BC86', win: '#BFDDEE', frame: '#C99B6A', frameDk: '#996C42',
    rice: '#FBF7EE', riceDk: '#E4D9C2', bowl: '#6F9CC4', bowlDk: '#4F7BA6', bowlLt: '#A9C6E2', chop: '#B98A55', steam: '#FFF6E8',
    glu: '#F2C14E', gluDk: '#C9952A', gluO: '#E4735E', gold: '#F0A93C', goldDk: '#C27F1E', gold2: '#FFD27A',
    glass: '#E9F4F6', glassDk: '#A9C6CE', zLow: '#B9D6F0', zMid: '#BFE0B0', zHigh: '#F4B8B4', tick: '#6E8A62',
    blood: '#F3CFCB', bloodBlob: '#F9E2DF', tissue: '#F0C2BE', tissueDk: '#DE9E99', wallV: '#E39A97', wallVDk: '#C46F6C', plasma: '#F8DDD7',
    rbc: '#D9534F', rbcDk: '#B23A38', rbcLt: '#EE8A84',
    ins: '#3FA7A0', insDk: '#2B7D78', insLt: '#9ED6D0', bc: '#86CEC6', bcDk: '#57A69E',
    gcg: '#EE8A6A', gcgDk: '#C4633F', gcgLt: '#F8BCA6', ac: '#F6AA8C', acDk: '#D27A5B',
    adr: '#E9A93A', adrDk: '#B77A14',
    liver: '#C0705A', liverDk: '#8F4A36', liverLt: '#DFA08A', mus: '#E58C93', musDk: '#BD5E67', fat: '#F6E7C1', fatDk: '#D9C28A', drop: '#FCF3D6',
    amino: '#7DB86A', aminoDk: '#538F44', cell: '#F2B7A8', cellDk: '#D88C7C', grey: '#BDB5C4', greyDk: '#8E8698',
    villus: '#F4BFA0', villusDk: '#D9957A', gut: '#F6D3BA',
    panc: '#ECC6CC', pancDk: '#CB98A1', pancBg: '#F1DFE6', pancBlob: '#F8EDF1', islet: '#F9E7EA', isletDk: '#E7C3CA',
    brain: '#ECB9C9', brainDk: '#C98AA0', kidney: '#B8616A', kidneyDk: '#8E4048', urine: '#F3DE7A',
    k: '#8ED6B5', ca: '#EEF3FA', caDk: '#B3C3DB', chan: '#7FA9C9', chanDk: '#557FA3', ves: '#E7F4F2',
    A: '#E2A93B', P: '#E8826A', rib: '#E39BB0',
    night: '#3E3A5C', nightBlob: '#514C72', nightWall: '#4C4770', bed: '#8FA6CC', bedDk: '#6A80A8', sheet: '#DCE2EE', moon: '#F4EBC8',
    nBody: '#D6C6DE', nBodyBlob: '#E6DCEC', nIslet: '#E4D6EA',
    recap: '#F5EEDD', recapBlob: '#FBF6EA',
    sepia: '#EAD3AE', sepiaBlob: '#F4E4C9', sepDk: '#8E6F4E', sepMid: '#B89770', bench: '#B98E62', benchDk: '#8E6844',
    imm: '#A79CC2', immDk: '#776C96', sick: '#E3D5D3', sickBlob: '#EFE5E3',
    winter: '#D3E3F1', winterBlob: '#E6EFF8', snowSky: '#B7CDE3', frost: '#F4F8FC',
    lav: '#E8E0F0', lavBlob: '#F4EFF8', brainBg: '#EADFEE',
    trh: '#7FB6E6', trhDk: '#4F8CC4', tsh: '#B79AD8', tshDk: '#8D6DB5', pit: '#CDB8E3', pitDk: '#A68BC6',
    thy: '#D9707E', thyDk: '#B04D5C', thyLt: '#EFA7B0', trach: '#EEDDD3', trachDk: '#C9B2A3', th: '#F0B44A', thDk: '#C48A22', iod: '#7A4FB0', iodLt: '#B497D8',
    neck: '#F2CDB5', neckDk: '#D9A88C', salt: '#F7F3EA', shaker: '#9EC3D9', shakerDk: '#6F98B4', flame: '#F7A84A', flameLt: '#FFD98A',
    red: '#D2413F', sun: '#F7C64A'
  };
  const ellPts = (cx, cy, rx, ry, n = 28, j = 0, rot = 0) => {          // the engine's ellPts, but rot really turns the ellipse
    if (!rot) return globalThis.ellPts(cx, cy, rx, ry, n, j); const c = Math.cos(rot), sn = Math.sin(rot);
    return globalThis.ellPts(0, 0, rx, ry, n, j).map(([x, y]) => [cx + x * c - y * sn, cy + x * sn + y * c]); };
  const polyPts = (cx, cy, r, n, rot = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [cx + Math.cos(rot + i / n * TAU) * r, cy + Math.sin(rot + i / n * TAU) * r]);
  const L = (i, d = 0) => VO_STARTS[i - 1] + d;
  const DUR = PROJECT.duration;
  let TT = 0; const setT = t => { TT = t; K.setT(t); };
  const A_END = L(4, -1.6), B_END = L(7, -1.6), C_END = L(13, -1.6), D_END = L(19, -1.6), R1_END = L(20, -1.6),
    E_END = L(23, -1.6), F_END = L(28, -1.6), G_END = L(31, -1.6), R2_END = L(32, -1.6);
  const viewRect = (pad = 60) => { if (!CAM) return rectPts(-pad, -pad, W + 2 * pad, H + 2 * pad); const hw = 960 / CAM.zoom + pad, hh = 540 / CAM.zoom + pad; return rectPts(CAM.cx - hw, CAM.cy - hh, 2 * hw, 2 * hh); };
  const inView = (x, y, r = 0) => { if (!CAM) return x > -r && x < W + r && y > -r && y < H + r; const hw = 960 / CAM.zoom + r, hh = 540 / CAM.zoom + r; return Math.abs(x - CAM.cx) < hw && Math.abs(y - CAM.cy) < hh; };
  const near = (t, a, w = .3) => Math.exp(-Math.pow((t - a) / w, 2));
  const pulseK = (t, a, len = .7) => t > a && t < a + len ? Math.sin(seg(t, a, a + len) * Math.PI) : 0;
  const popIn = (t, a, len = .35) => backOut(seg(t, a, a + len));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const cam = (c, t, amt = 1) => camBegin(c[0] + 6 * amt * wob(t, .05), c[1] + 5 * amt * wob(t, .043, .3), c[2]);
  const camK = (t, keys) => kf(t, keys, ease);
  const fade = (t, a, b, len = .35) => seg(t, a, a + len) * (1 - seg(t, b - len, b));   // 0 → 1 → 0 over [a, b]
  const scaleAt = (x, y, k, fn) => { if (k <= .02) return; push(); translate(x, y); scale(k); translate(-x, -y); fn(); pop(); };

  // ---------- grounds and marks ----------
  function ground(col, t, o = {}) {                                  // a flat wash over the camera + soft drifting watercolour blobs
    const key = o.key || 'g', blob = o.blob || mixCol(col, PAL.cream, .5);
    boilSeed('gr' + key);
    paint(o.from != null ? rectPts(o.from, -900, 4200, 3000) : viewRect(80), { wash: col, ink: null });      // o.from: a zone that starts at world x
    const n = o.n ?? 5;
    for (let i = 0; i < n; i++) {
      const x = (o.x0 ?? 0) + hash(i + 3) * (o.sx ?? W) + 70 * wob(t, .03, i * .3), y = (o.y0 ?? 0) + hash(i + 7) * (o.sy ?? H) + 50 * wob(t, .025, i), rx = 260 + 150 * hash(i), ry = 150 + 80 * hash(i + 1);
      if (!inView(x, y, rx)) continue;
      boilSeed('grb' + i + key);
      paint(ellPts(x, y, rx, ry, 20, 8), { fill: blob, fillOp: 110, bleed: .25, tex: .5, ink: null });
    }
  }
  function host(x, y, u, t, keys, extra = {}, key = 'ph') {          // Pip the host, swimming in place (screen space)
    const o = { ...K.act(t, keys), ...extra };
    const yb = K.swim(x, y, u, t, { ...o, talk: true }, key);
    return { yb, o };
  }
  function ring(x, y, rx, ry, k, col = Z.gold, key = 'rg', w = 4) {   // a highlight ring that swells and fades
    if (k <= 0 || k >= 1) return; boilSeed('ring' + key);
    const q = 1 + .18 * easeOut(k), P = ellPts(x, y, rx * q, ry * q, 30);
    inkLine(P.concat([P[0], P[1]]), w * (1 - k * .8), col, 'ink', .5);
  }
  function holdRing(x, y, rx, ry, a, col = Z.gold, key = 'hr', w = 3) {   // a ring that stays while a > 0
    if (a <= .03) return; boilSeed('hring' + key);
    const P = ellPts(x, y, rx, ry, 30); inkLine(P.concat([P[0], P[1]]), w * a, col, 'ink', .5);
  }
  function arrow(x0, y0, x1, y1, k, col, key, w = 14) {           // a painted arrow that draws itself
    if (k <= .02) return; boilSeed('arr' + key);
    const q = ease(k), ex = lerp(x0, x1, q), ey = lerp(y0, y1, q), a = Math.atan2(y1 - y0, x1 - x0), hl = w * 1.9;
    const bx = ex - Math.cos(a) * hl, by = ey - Math.sin(a) * hl;
    if (Math.hypot(bx - x0, by - y0) > 4) paint(ribbon([[x0, y0], [lerp(x0, bx, .5), lerp(y0, by, .5) + 3], [bx, by]], w * .8, w), { wash: col, ink: PAL.ink, sw: .9 });
    const nx = -Math.sin(a), ny = Math.cos(a);
    paint([[ex, ey], [bx + nx * w * 1.2, by + ny * w * 1.2], [bx - nx * w * 1.2, by - ny * w * 1.2]], { wash: col, ink: PAL.ink, sw: .9 });
  }
  function arrowAlong(P, k, col, w, key) {                          // a fat painted arrow that draws itself along a path
    if (k <= .02) return; boilSeed('aa' + key);
    const n = P.length - 1, f = ease(k) * n, i = Math.min(n - 1, Math.floor(f)), r = f - i, Q = P.slice(0, i + 1).concat([lerp2(P[i], P[i + 1], r)]);
    const e = Q[Q.length - 1], b = Q.length > 1 ? Q[Q.length - 2] : P[0], a = Math.atan2(e[1] - b[1], e[0] - b[0]), hl = w * 1.8;
    const tip = [e[0] + Math.cos(a) * hl * .6, e[1] + Math.sin(a) * hl * .6], bs = [e[0] - Math.cos(a) * hl * .4, e[1] - Math.sin(a) * hl * .4];
    if (Q.length > 1) paint(ribbon(Q.slice(0, -1).concat([bs]), w * .7, w * .8), { wash: col, ink: PAL.ink, sw: .9 });
    const nx = -Math.sin(a), ny = Math.cos(a);
    paint([tip, [bs[0] + nx * w * 1.15, bs[1] + ny * w * 1.15], [bs[0] - nx * w * 1.15, bs[1] - ny * w * 1.15]], { wash: col, ink: PAL.ink, sw: .9 });
  }
  function dashPath(P, k, col, key, w = 2, every = 2) {             // a dashed polyline that draws itself to k
    if (k <= .02) return; boilSeed('dp' + key);
    const n = P.length - 1, m = Math.floor(n * k);
    for (let i = 0; i < m; i += every) inkLine([P[i], P[Math.min(i + 1, n)]], w, col, 'ink', 0);
  }
  const curvePts = (a, b, bend, n = 24) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1;
    const c = [mx + nx / l * bend, my + ny / l * bend], P = []; for (let i = 0; i <= n; i++) { const f = i / n; P.push([(1 - f) * (1 - f) * a[0] + 2 * f * (1 - f) * c[0] + f * f * b[0], (1 - f) * (1 - f) * a[1] + 2 * f * (1 - f) * c[1] + f * f * b[1]]); } return P; };
  const along = (P, f) => { const n = P.length - 1, x = clamp(f) * n, i = Math.min(n - 1, Math.floor(x)); return lerp2(P[i], P[i + 1], x - i); };
  function squiggle(x, y, s, k, key) {                               // an anger squiggle over a cell
    if (k <= .02) return; boilSeed('sq' + key); const q = backOut(k) * s;
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * .55, r0 = 10 * q, r1 = 26 * q; inkLine([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1 + 3 * q, y + Math.sin(a) * r1], [x + Math.cos(a) * r1 * 1.2, y + Math.sin(a) * r1 * 1.25]], 2.6, Z.red, 'ink', .4); }
  }
  function sweat(x, y, s, k, key) { if (k <= .02) return; boilSeed('sw' + key); const q = backOut(k) * s; paint([[x, y - 14 * q], [x + 7 * q, y], [x, y + 7 * q], [x - 7 * q, y]], { wash: '#BFE3F2', ink: PAL.ink, sw: .7, curv: .6 }); }

  // ---------- molecules ----------
  function glu(x, y, s, key, o = {}) {                               // glucose: a gold hexagon with its ring oxygen
    if (s <= .03) return; boilSeed('gl' + key);
    const P = polyPts(x, y, 20 * s, 6, (o.rot || 0) - Math.PI / 2), op = o.op ?? 255;
    paint(P, { wash: o.col || Z.glu, washOp: op, ink: o.ink === false ? null : PAL.ink, sw: clamp(1 * s, .5, 1.3) });
    if (s > .35 && op > 120) paint(ellPts(P[1][0], P[1][1], 5 * s, 5 * s, 8), { wash: Z.gluO, ink: null });
  }
  function chain(x, y, n, s, key, o = {}) {                          // starch: gold hexagons in a chain; o.cut 0..1 snips the links apart
    const cut = o.cut || 0, gap = 18 * s * ease(cut), P = [];
    for (let i = 0; i < n; i++) P.push([x + (i - (n - 1) / 2) * (44 * s + gap) + (o.dx ? o.dx(i) : 0), y + (o.dy ? o.dy(i) : 0) + 4 * s * Math.sin(i * 1.3) * cut]);
    boilSeed('ch' + key);
    if (cut < .5) for (let i = 0; i < n - 1; i++) inkLine([[P[i][0] + 16 * s, P[i][1]], [P[i + 1][0] - 16 * s, P[i + 1][1]]], 2 * s, PAL.ink, 'ink', 0);
    P.forEach((p, i) => glu(p[0], p[1], s, key + i));
    return P;
  }
  // glycogen: gold hexagons branched into a tree, grown to k (0..1); o.shed: the tips leave as single hexagons
  const GLY = (() => { const pts = [{ p: [0, 0], par: -1 }]; let frontier = [0];
    for (let g = 0; g < 3; g++) { const nf = []; for (const i of frontier) { const b = pts[i].p, base = Math.atan2(b[1], b[0] || .001), kids = g === 0 ? 4 : 2;
      for (let c = 0; c < kids; c++) { const a = g === 0 ? c / 4 * TAU + .4 : base + (c ? .42 : -.42) + (hash(i * 7 + c) - .5) * .3, d = 1;
        pts.push({ p: [b[0] + Math.cos(a) * d, b[1] + Math.sin(a) * d], par: i }); nf.push(pts.length - 1); } } frontier = nf; }
    return pts; })();
  function glycogen(x, y, s, k, key, o = {}) {
    if (k <= .01) return; const n = Math.round(GLY.length * clamp(k)), step = 21 * s;
    boilSeed('gy' + key);
    for (let i = 1; i < n; i++) { const a = GLY[i].p, b = GLY[GLY[i].par].p; inkLine([[x + a[0] * step, y + a[1] * step], [x + b[0] * step, y + b[1] * step]], 1.8 * s, mixCol(Z.gluDk, PAL.ink, .3), 'ink', 0); }
    for (let i = 0; i < n; i++) glu(x + GLY[i].p[0] * step, y + GLY[i].p[1] * step, s * .42, key + 'g' + i);
  }
  const TF = (x, y, ang, s) => { const c = Math.cos(ang) * s, sn = Math.sin(ang) * s; return P => P.map(([u, v]) => [x + u * c - v * sn, y + u * sn + v * c]); };
  function insulin(x, y, s, ang, key, o = {}) {                      // two short chains (A above, B below) tied by two gold bridges
    if (s <= .03) return; const cr = o.crumble || 0, T = TF(x, y, ang, s), sw = clamp(.8 * s, .5, 1.1);
    boilSeed('in' + key);
    if (cr > 0) { for (let i = 0; i < 6; i++) { const a = i * 1.7, d = 30 * ease(cr), q = T([[Math.cos(a) * d + (i - 2.5) * 6, Math.sin(a) * d]])[0]; paint(ellPts(q[0], q[1], 5 * s, 5 * s, 8), { wash: Z.insLt, washOp: 255 * (1 - cr), ink: null }); } return; }
    for (const [u, v] of [[-9, -2], [7, -2]]) { const q = T([[u, v]])[0]; paint(ellPts(q[0], q[1], 2.6 * s, 6 * s, 8, 0, ang), { wash: Z.gold, ink: null }); }
    paint(ribbon(T([[-18, -8], [-6, -12], [8, -10], [16, -5]]), 7 * s, 7 * s), { wash: Z.insLt, ink: PAL.ink, sw });
    paint(ribbon(T([[-24, 7], [-10, 11], [6, 10], [22, 5], [26, -3]]), 8 * s, 7 * s), { wash: o.lit ? mixCol(Z.ins, PAL.cream, .3) : Z.ins, ink: PAL.ink, sw });
  }
  function glucagon(x, y, s, ang, key, o = {}) {                     // one chain, coral, with a little twist
    if (s <= .03) return; const T = TF(x, y, ang, s);
    boilSeed('gc' + key);
    const P = []; for (let i = 0; i <= 8; i++) P.push([-26 + i * 6.5, 5 * Math.sin(i * 1.3)]);
    const Q = T(P); paint(ribbon(Q, 8 * s, 7 * s), { wash: Z.gcg, ink: PAL.ink, sw: clamp(.8 * s, .5, 1.1) });
    for (let i = 1; i < 8; i += 2) paint(ellPts(Q[i][0], Q[i][1], 2.4 * s, 2.4 * s, 6), { wash: Z.gcgLt, ink: null });
  }
  function adrenaline(x, y, s, key) { if (s <= .03) return; boilSeed('ad' + key); paint([[x, y - 12 * s], [x + 7 * s, y], [x, y + 7 * s], [x - 7 * s, y]], { wash: Z.adr, ink: PAL.ink, sw: .7, curv: .6 }); }
  function trh(x, y, s, ang, key) {                                  // TRH: three sky-blue beads
    if (s <= .03) return; boilSeed('tr' + key); const c = Math.cos(ang), sn = Math.sin(ang);
    for (let i = 0; i < 3; i++) { const d = (i - 1) * 13 * s; paint(ellPts(x + c * d, y + sn * d + (i === 1 ? -3 * s : 0), 7.5 * s, 7.5 * s, 10), { wash: i === 1 ? mixCol(Z.trh, PAL.cream, .25) : Z.trh, ink: PAL.ink, sw: clamp(.7 * s, .4, 1) }); }
  }
  function tsh(x, y, s, ang, key) {                                  // TSH: two lilac lobes (the α and β chains), with a sugar sprig
    if (s <= .03) return; const T = TF(x, y, ang, s), sw = clamp(.8 * s, .45, 1.1); boilSeed('ts' + key);
    const a = T([[-8, 0]])[0], b = T([[9, 2]])[0];
    paint(ellPts(a[0], a[1], 13 * s, 10 * s, 14, 0, ang), { wash: Z.tsh, ink: PAL.ink, sw }); paint(ellPts(b[0], b[1], 12 * s, 11 * s, 14, 0, ang), { wash: mixCol(Z.tsh, PAL.cream, .3), ink: PAL.ink, sw });
    inkLine(T([[2, -9], [4, -16], [8, -19]]), 1.2, Z.tshDk, 'inkfine', .4);
  }
  function thyroxine(x, y, s, ang, key, o = {}) {                    // thyroid hormone: two linked rings with four violet iodines (o.empty: none)
    if (s <= .03) return; const T = TF(x, y, ang, s), sw = clamp(.8 * s, .45, 1.1); boilSeed('t4' + key);
    inkLine(T([[-6, 0], [6, 0]]), 2, PAL.ink, 'ink', 0);
    for (const sd of [-1, 1]) { const c = T([[sd * 15, 0]])[0]; paint(polyPts(c[0], c[1], 11 * s, 6, ang), { wash: o.empty ? mixCol(Z.th, PAL.cream, .55) : Z.th, ink: PAL.ink, sw }); }
    if (!o.empty) for (const q of T([[-15, -15], [-15, 15], [15, -15], [15, 15]])) paint(ellPts(q[0], q[1], 4.6 * s, 4.6 * s, 8), { wash: Z.iod, ink: PAL.ink, sw: clamp(.5 * s, .35, .8) });
  }
  function atpTok(x, y, s, key) {                                    // a tiny ATP: an ochre head, a rose sugar and three coral beads
    boilSeed('at' + key);
    paint(polyPts(x - 10 * s, y, 7 * s, 6, 0), { wash: Z.A, ink: PAL.ink, sw: .5 });
    paint(polyPts(x, y + 3 * s, 5.5 * s, 5, -Math.PI / 2), { wash: Z.rib, ink: null });
    for (let i = 0; i < 3; i++) paint(ellPts(x + (8 + i * 6.5) * s, y + 3 * s, 3.4 * s, 3.4 * s, 7), { wash: Z.P, ink: null });
  }
  function ion(x, y, s, col, key) { boilSeed('io' + key); paint(ellPts(x, y, 7 * s, 7 * s, 10), { wash: col, ink: PAL.ink, sw: .6 }); }
  function fatDrop(x, y, s, key) { boilSeed('fd' + key); paint(ellPts(x, y, 14 * s, 12 * s, 12), { wash: Z.drop, fill: Z.fatDk, fillOp: 40, ink: PAL.ink, sw: .8 }); }
  function aminoB(x, y, s, key) { boilSeed('am' + key); paint(ellPts(x, y, 9 * s, 9 * s, 10), { wash: Z.amino, ink: PAL.ink, sw: .7 }); paint(ellPts(x + 9 * s, y - 7 * s, 5 * s, 5 * s, 8), { wash: Z.aminoDk, ink: null }); }

  // ---------- the blood-sugar gauge ----------
  // a tall glass tube with three faint zones (low, normal, high) and a gold glucose float. (x, y) = its base; lvl 0..1 (normal .36–.64)
  const LO = .36, HI = .64;
  function gauge(x, y, h, lvl, key, o = {}) {
    const w = o.w ?? 70, top = y - h, y0 = y - w * .42, y1 = top + w * .42, zy = f => lerp(y0, y1, f);
    boilSeed('gg' + key);
    paint(rrPts(x - w * .62, y - 12, w * 1.24, 18, 6), { wash: Z.frame, ink: PAL.ink, sw: 1 });
    paint(rrPts(x - w / 2, top, w, h - 8, w * .48), { wash: Z.glass, ink: PAL.ink, sw: 1.3 });
    const zw = w * .64;
    paint(rectPts(x - zw / 2, zy(LO), zw, zy(0) - zy(LO)), { wash: Z.zLow, washOp: 150, ink: null });
    paint(rectPts(x - zw / 2, zy(HI), zw, zy(LO) - zy(HI)), { wash: mixCol(Z.zMid, PAL.cream, .3 * (1 - (o.band || 0))), ink: null });
    paint(rectPts(x - zw / 2, zy(1), zw, zy(HI) - zy(1)), { wash: Z.zHigh, washOp: 150, ink: null });
    for (const f of [LO, HI]) inkLine([[x + w * .5, zy(f)], [x + w * .78, zy(f)]], 2.2, Z.tick, 'ink', 0);
    if (o.band > .02) holdRing(x, zy(.5), w * .62, (zy(LO) - zy(HI)) * .62, o.band, Z.gold, key + 'bd', 3.5);
    paint(rrPts(x - w * .34, top + 22, w * .1, h - 60, w * .05), { wash: PAL.cream, washOp: 120, ink: null });
    const fy = zy(clamp(lvl, -.04, 1.04));
    glu(x, fy, w / 46, key + 'fl');
    return { x, fy, zy, w };
  }

  // ---------- cells and organ pieces ----------
  function bcell(x, y, r, t, key, o = {}) { K.cell(x, y, r, o.dim ? Z.grey : Z.bc, o.dim ? Z.greyDk : Z.bcDk, t, { key, mood: o.mood || 'calm', seed: o.seed ?? hash(key.length) * 9, lx: o.lx || 0, ly: o.ly || 0, sq: o.sq || 0, nucleus: o.nucleus, extras: o.extras }); }
  function acell(x, y, r, t, key, o = {}) { K.cell(x, y, r, Z.ac, Z.acDk, t, { key, mood: o.mood || 'calm', seed: o.seed ?? 3 + hash(key.length) * 9, lx: o.lx || 0, ly: o.ly || 0, sq: o.sq || 0, nucleus: o.nucleus, extras: o.extras }); }
  // secretion: molecules leave a cell's surface in direction ang, one every `every` s from t0 until t1, and drift out
  function puffs(x, y, r, ang, t, t0, t1, every, kind, key, o = {}) {
    if (t < t0) return; const life = o.life ?? 1.6, dist = o.dist ?? 150, s = o.s ?? 1;
    const n0 = Math.max(0, Math.floor((t - t0 - life) / every)), n1 = Math.floor((Math.min(t, t1) - t0) / every);
    for (let i = n0; i <= n1; i++) {
      const tb = t0 + i * every, f = (t - tb) / life; if (f < 0 || f > 1 || tb > t1) continue;
      const a = ang + (hash(i * 3.7 + key.length) - .5) * (o.spread ?? 1.1), d = r + dist * easeOut(f), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, q = (1 - seg(f, .75, 1)) * backOut(seg(f, 0, .2)) * s;
      if (kind === 'ins') insulin(px, py, q, a + f * 2, key + i); else if (kind === 'gcg') glucagon(px, py, q, a + f * 2, key + i);
      else if (kind === 'adr') adrenaline(px, py, q * 1.3, key + i); else if (kind === 'trh') trh(px, py, q, a + f * 2, key + i);
      else if (kind === 'tsh') tsh(px, py, q, a + f * 2, key + i); else if (kind === 'th') thyroxine(px, py, q * .9, a + f * 2, key + i);
    }
  }
  function rbc(x, y, s, rot, key) { boilSeed('rb' + key); paint(ellPts(x, y, 26 * s, 17 * s, 16, 0, rot), { wash: Z.rbc, ink: PAL.ink, sw: .8 }); paint(ellPts(x, y, 12 * s, 7 * s, 12, 0, rot), { wash: Z.rbcLt, ink: null }); }
  // a blood vessel across [x0, x1] at y (half height hh): its two walls, red discs and whatever flows (o.items(x, y, i) draws more)
  function vessel(x0, x1, y, hh, t, key, o = {}) {
    const len = x1 - x0, v = o.v ?? 70;
    boilSeed('vs' + key);
    paint(rectPts(x0, y - hh, len, 2 * hh), { wash: o.plasma || Z.plasma, ink: null });
    for (const sd of [-1, 1]) { boilSeed('vw' + key + sd); paint(rectPts(x0, sd < 0 ? y - hh - 26 : y + hh, len, 26), { wash: o.wall || Z.wallV, fill: Z.wallVDk, fillOp: 50, tex: .4, ink: null });
      inkLine([[x0, y + sd * hh], [x1, y + sd * hh]], 1.3, PAL.ink, 'ink', 0); inkLine([[x0, y + sd * (hh + 26)], [x1, y + sd * (hh + 26)]], 1, mixCol(Z.wallVDk, PAL.ink, .3), 'ink', 0); }
    const nr = o.nr ?? Math.round(len / 150);
    for (let i = 0; i < nr; i++) { const xx = x0 + frac(hash(i * 1.7) + t * v / len) * len, yy = y + (hash(i * 3.1) - .5) * hh * 1.5 + 8 * wob(t, .2, i); if (inView(xx, yy, 40)) rbc(xx, yy, o.rs ?? 1, hash(i) * 2 + t * .3, key + 'r' + i); }
    const ng = o.ng ?? 0;
    for (let i = 0; i < ng; i++) { const xx = x0 + frac(hash(i * 5.3 + 2) + t * v * .9 / len) * len, yy = y + (hash(i * 2.3 + 1) - .5) * hh * 1.6 + 10 * wob(t, .23, i * .5); if (inView(xx, yy, 30)) glu(xx, yy, o.gs ?? .8, key + 'g' + i, { rot: t * .5 + i }); }
    if (o.items) o.items(len, v);
  }
  const flowX = (x0, len, v, t, i, sd) => x0 + frac(hash(i * 2.9 + sd) + t * v / len) * len;
  function villi(x, y, s, key) {                                      // a strip of gut lining, its finger villi hanging down; (x, y) = the strip's middle bottom
    boilSeed('vl' + key); paint(rrPts(x - 150 * s, y - 70 * s, 300 * s, 70 * s, 16 * s), { wash: Z.villus, fill: Z.villusDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1 });
    for (let i = 0; i < 4; i++) { boilSeed('vlf' + key + i); paint(rrPts(x - 120 * s + i * 66 * s, y - 20 * s, 44 * s, 110 * s + 12 * s * Math.sin(i * 1.7), 22 * s), { wash: Z.villus, fill: Z.villusDk, fillOp: 40, tex: .4, ink: PAL.ink, sw: 1 }); }
  }
  function receptor(x, y, s, ang, lit, key) {                        // an insulin receptor: a teal Y standing out of a membrane at ang
    boilSeed('rc' + key); const T = TF(x, y, ang, s), sw = clamp(.7 * s, .5, 1.1);
    const col = lit > .02 ? mixCol(Z.ins, Z.gold2, lit * .7) : Z.insDk;
    paint(ribbon(T([[0, 2], [0, -16]]), 6 * s, 6 * s), { wash: col, ink: PAL.ink, sw });
    paint(ribbon(T([[0, -14], [-9, -28]]), 6 * s, 5 * s), { wash: col, ink: PAL.ink, sw }); paint(ribbon(T([[0, -14], [9, -28]]), 6 * s, 5 * s), { wash: col, ink: PAL.ink, sw });
  }
  function door(x, y, s, ang, open, key) {                           // a glucose door (GLUT4) in a membrane; open 0..1 parts its halves
    const T = TF(x, y, ang, s), g = 7 * ease(open), sw = clamp(.8 * s, .5, 1.2); boilSeed('dr' + key);
    paint(T(rrPts(-14 - g, -20, 14, 40, 6)), { wash: Z.ins, ink: PAL.ink, sw }); paint(T(rrPts(g, -20, 14, 40, 6)), { wash: mixCol(Z.ins, PAL.cream, .2), ink: PAL.ink, sw });
  }
  function channel(x, y, s, ang, open, col, key) {                   // an ion channel with a gate on its outer mouth; open 0..1
    const T = TF(x, y, ang, s), sw = clamp(.8 * s, .5, 1.2); boilSeed('cn' + key);
    paint(T(rrPts(-20, -22, 15, 44, 6)), { wash: col, ink: PAL.ink, sw }); paint(T(rrPts(5, -22, 15, 44, 6)), { wash: mixCol(col, PAL.cream, .2), ink: PAL.ink, sw });
    const a = -1.4 * ease(open), G = rrPts(0, -5, 36, 9, 4).map(([u, v]) => [-18 + u * Math.cos(a) - v * Math.sin(a), -24 + u * Math.sin(a) + v * Math.cos(a)]);
    paint(T(G), { wash: mixCol(col, PAL.ink, .25), ink: PAL.ink, sw });
  }
  function brainIcon(x, y, s, key, o = {}) {                         // a brain from the side, folds painted on; o.dim greys it
    boilSeed('bn' + key); const col = mixCol(Z.brain, '#B8AFB8', o.dim || 0), dk = mixCol(Z.brainDk, '#8E868E', o.dim || 0);
    const P = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, b = Math.abs(Math.sin(a * 4 + .5)); P.push([x + Math.cos(a) * 110 * s * (.92 + .1 * b), y + Math.sin(a) * 78 * s * (.92 + .1 * b) * (Math.sin(a) > 0 ? .9 : 1)]); }
    paint(P, { wash: col, fill: dk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.2, curv: .3 });
    for (let i = 0; i < 4; i++) inkLine([[x - 80 * s + i * 44 * s, y - 50 * s], [x - 60 * s + i * 44 * s, y - 16 * s + 10 * s * Math.sin(i)], [x - 74 * s + i * 44 * s, y + 24 * s]], 1.2, dk, 'inkfine', .7);
    if (o.stem !== false) paint(ribbon([[x + 20 * s, y + 60 * s], [x + 30 * s, y + 110 * s]], 30 * s, 22 * s), { wash: col, ink: PAL.ink, sw: 1 });
  }
  function kidney(x, y, s, key, o = {}) {                            // a bean, with an amber adrenal cap if o.cap
    boilSeed('kd' + key);
    const P = []; for (let i = 0; i < 30; i++) { const a = i / 30 * TAU, dent = Math.cos(a) < -.6 ? .55 + .45 * (1 - (-Math.cos(a) - .6) / .4) : 1; P.push([x + Math.cos(a) * 60 * s * dent, y + Math.sin(a) * 86 * s]); }
    paint(P, { wash: Z.kidney, fill: Z.kidneyDk, fillOp: 60, tex: .4, ink: PAL.ink, sw: 1.1, curv: .4 });
    if (o.cap) paint([[x - 40 * s, y - 70 * s], [x - 8 * s, y - 118 * s], [x + 40 * s, y - 104 * s], [x + 50 * s, y - 70 * s], [x + 10 * s, y - 80 * s]], { wash: Z.adr, ink: PAL.ink, sw: 1, curv: .5 });
  }
  function clock(x, y, r, a1, key) {                                 // a wall clock; a1 = the long hand's angle
    boilSeed('ck' + key);
    paint(ellPts(x, y, r + 8, r + 8, 24), { wash: Z.frame, ink: PAL.ink, sw: 1.2 }); paint(ellPts(x, y, r, r, 24), { wash: PAL.cream, ink: PAL.ink, sw: .8 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; inkLine([[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9]], 1.4, PAL.ink, 'inkfine', 0); }
    inkLine([[x, y], [x + Math.cos(a1 - Math.PI / 2) * r * .75, y + Math.sin(a1 - Math.PI / 2) * r * .75]], 2.4, PAL.ink, 'ink', 0);
    inkLine([[x, y], [x + Math.cos(a1 / 12 - Math.PI / 2) * r * .48, y + Math.sin(a1 / 12 - Math.PI / 2) * r * .48]], 3.4, PAL.ink, 'ink', 0);
  }
  function spoon(x, y, s, key, o = {}) {                             // a teaspoon lying on the table, bowl at (x, y); o.heap 'glu' | 'iod'
    boilSeed('spn' + key);
    paint(ribbon([[x + 40 * s, y + 4 * s], [x + 130 * s, y - 6 * s], [x + 200 * s, y - 2 * s]], 10 * s, 14 * s), { wash: '#C9CED6', ink: PAL.ink, sw: .9 });
    paint(ellPts(x, y, 46 * s, 20 * s, 18), { wash: '#D9DEE6', ink: PAL.ink, sw: 1 });
    const hk = o.heapK ?? 1;
    if (o.heap === 'glu' && hk > .02) { for (let i = 0; i < 7; i++) { const a = i * 2.4, r = 22 * Math.sqrt((i + .5) / 7); glu(x + Math.cos(a) * r * s * 1.3, y - 10 * s - Math.sin(a) * r * s * .5 - (i < 2 ? 14 * s : 0), .42 * s * hk, key + 'h' + i); } }
    if (o.heap === 'iod' && hk > .02) { boilSeed('spi' + key); paint(ellPts(x, y - 6 * s, 30 * s * hk, 14 * s * hk, 14), { wash: Z.iod, fill: '#55308A', fillOp: 50, ink: PAL.ink, sw: .8 }); }
  }
  function riceBowl(x, y, s, t, key, o = {}) {                       // (x, y) = where the foot meets the table
    boilSeed('rb1' + key);
    const r = 120 * s, rim = y - 96 * s, fill = o.fill ?? 1;
    paint([[x - r, rim], [x + r, rim], [x + r * .78, rim + 50 * s], [x + r * .42, y - 12 * s], [x - r * .42, y - 12 * s], [x - r * .78, rim + 50 * s]], { wash: Z.bowl, fill: Z.bowlDk, fillOp: 50, tex: .3, ink: PAL.ink, sw: 1.3, curv: .5 });
    paint(rrPts(x - r * .42, y - 16 * s, r * .84, 16 * s, 5 * s), { wash: Z.bowlDk, ink: PAL.ink, sw: 1 });
    inkLine([[x - r * .86, rim + 22 * s], [x + r * .86, rim + 22 * s]], 3 * s, Z.bowlLt, 'ink', 0);
    if (fill > .02) { const P = []; for (let i = 0; i <= 20; i++) { const a = Math.PI + i / 20 * Math.PI; P.push([x + Math.cos(a) * r * .96, rim + Math.sin(a) * 58 * s * fill]); }
      paint(P, { wash: Z.rice, fill: Z.riceDk, fillOp: 50, tex: .5, ink: PAL.ink, sw: 1 });
      for (let i = 0; i < 10; i++) { const gx = x + (hash(i * 2.1) - .5) * r * 1.4, gy = rim - 6 * s - hash(i * 3.3) * 40 * s * fill; inkLine([[gx - 5 * s, gy], [gx + 5 * s, gy - 2 * s]], 1, Z.riceDk, 'inkfine', 0); } }
    if (o.steam !== false) for (let i = 0; i < 3; i++) { const sx = x + (i - 1) * 46 * s, ph = t * 1.3 + i * 1.1, P = []; for (let q = 0; q <= 8; q++) P.push([sx + 12 * s * Math.sin(ph + q * .8), rim - 70 * s - q * 14 * s]);
      boilSeed('stm' + key + i); inkLine(P, 3 * s, mixCol(Z.steam, PAL.cream, .2), 'ink', .6); }
  }
  function chopsticks(h, key) {                                       // a pair of thin chopsticks held at the hand h, tapering to tips by the bowl
    [[[-24, 13], [92, -7]], [[-20, 23], [95, 5]]].forEach(([b, e], i) => { boilSeed('chp' + key + i);
      paint(ribbon([[h[0] + b[0], h[1] + b[1]], [h[0] + (b[0] + e[0]) / 2, h[1] + (b[1] + e[1]) / 2], [h[0] + e[0], h[1] + e[1]]], 5.6, 2.4), { wash: i ? mixCol(Z.chop, PAL.cream, .15) : Z.chop, ink: PAL.ink, sw: .5 }); });
  }
  function lens(cx, cy, r, from, k, bg, key) {                       // a round magnifier lens with a guide line back to `from`; returns false when closed
    if (k <= .02) return false; const q = ease(k), x = lerp(from[0], cx, q), y = lerp(from[1], cy, q), rr = r * q;
    boilSeed('ln' + key); inkLine([from, [x + (from[0] - x) * rr / Math.hypot(from[0] - x, from[1] - y + .01), y + (from[1] - y) * rr / Math.hypot(from[0] - x, from[1] - y + .01)]], 1.6, PAL.ink, 'inkfine', 0);
    paint(ellPts(x, y, rr + 12, rr + 12, 40), { wash: PAL.cream, ink: PAL.ink, sw: 1.8 }); paint(ellPts(x, y, rr, rr, 40), { wash: bg, ink: null });
    return { x, y, r: rr, q };
  }
  function speed(t, a, b, key) { const k = fade(t, a, b, .2); if (k <= .02) return; for (let i = 0; i < 9; i++) { boilSeed('sp' + key + i); const y = 140 + i * 105 + 30 * hash(i), x = CAM ? CAM.cx : 960, l = 700 + 400 * hash(i + 3);
      inkLine([[x - l / 2, y], [x + l / 2, y]], 4 * k, mixCol(PAL.cream, '#FFFFFF', .3), 'ink', 0); } }

  // ================================ A: the kitchen, a bowl of rice (0 – A_END) ================================
  const TB = 830, PA = [520, TB], UA = 52, BOWL = [810, TB], GA = [1400, TB], GH = 560, SPOON = [1040, TB - 14];
  const BC_A = [1170, 640], AC_A = [1650, 300];
  function homeBg(t, key, o = {}) {                                  // the kitchen wall with a window and a table; o.night darkens, o.gold warms
    const night = o.night || 0, gold = o.gold || 0;
    const wall = mixCol(mixCol(Z.wall, Z.eve, gold), Z.nightWall, night), blob = mixCol(Z.eveBlob, Z.nightBlob, night);
    ground(wall, t, { key: key + 'w', blob, n: 4, sy: 700, sx: 2200 });
    const wx = o.wx ?? 200, wy = 110, ww = 300, wh = 250, day = o.day ?? -1;
    const sky = o.sky || mixCol(mixCol(Z.win, '#F6C79A', gold), Z.night, night);
    boilSeed(key + 'win');
    paint(rrPts(wx - 16, wy - 16, ww + 32, wh + 32, 10), { wash: Z.frame, ink: PAL.ink, sw: 1.1 });
    paint(rectPts(wx, wy, ww, wh), { wash: sky, ink: PAL.ink, sw: .9 });
    if (day >= 0) { const f = frac(day), bx = wx + 30 + f * (ww - 60), by = wy + wh - 30 - Math.sin(f * Math.PI) * (wh - 80), isMoon = frac(day * .5 + .0001) >= .5;
      boilSeed(key + 'sun' + (isMoon ? 'm' : 's')); if (!isMoon) paint(ellPts(bx, by, 28, 28, 18), { wash: '#FFD35A', ink: PAL.ink, sw: .9 }); else { paint(ellPts(bx, by, 24, 24, 18), { wash: Z.moon, ink: PAL.ink, sw: .9 }); paint(ellPts(bx + 11, by - 6, 19, 19, 16), { wash: sky, ink: null }); } }
    else if (o.moon) { paint(ellPts(wx + ww * .7, wy + 70, 26, 26, 18), { wash: Z.moon, ink: PAL.ink, sw: .9 }); paint(ellPts(wx + ww * .7 + 12, wy + 62, 21, 21, 16), { wash: sky, ink: null }); }
    if (o.snow) for (let i = 0; i < 16; i++) { const sx = wx + frac(hash(i * 1.9) + t * .03 * (1 + hash(i))) * ww, sy = wy + frac(hash(i * 3.1) + t * .12 * (.7 + .5 * hash(i + 2))) * wh; boilSeed(key + 'sn' + i); paint(ellPts(sx + 6 * Math.sin(t + i), sy, 4, 4, 8), { wash: PAL.cream, ink: null }); }
    inkLine([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 3, Z.frameDk, 'ink', 0); inkLine([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 3, Z.frameDk, 'ink', 0);
    if (o.table !== false) { boilSeed(key + 'tb'); const tc = mixCol(mixCol(Z.table, '#E9AE62', gold), Z.night, night * .7), x0 = CAM ? CAM.cx - 1500 : -400;
      paint(rectPts(x0, TB, 3000 + W, 700), { wash: tc, fill: mixCol(tc, Z.tableDk, .6), fillOp: 60, tex: .5, ink: null });
      paint(rectPts(x0, TB - 12, 3000 + W, 26), { wash: mixCol(mixCol(Z.tableTop, '#F2C57E', gold), Z.night, night * .6), ink: PAL.ink, sw: 1.1 }); }
  }
  function tugView(t, g, lvl, o) {                                    // the gauge with the two cells on their ropes. o: {bK, aK, pullB, pullA, mood*, angry}
    const G = gauge(g[0], g[1], o.h ?? GH, lvl, o.key + 'g', { band: o.band || 0, w: o.w ?? 84 });
    const fl = [G.x, G.fy], bp = o.bp, ap = o.ap, rB = o.rB ?? 88, rA = o.rA ?? 80;
    if (o.bK > .02) { const lean = .12 * (o.pullB || 0), c = lerp2(bp, fl, -lean); const e = lerp2(c, fl, rB / Math.hypot(fl[0] - c[0], fl[1] - c[1]));
      boilSeed('rpb' + o.key); inkLine(curvePts(e, fl, 18 * (1 - (o.pullB || 0)), 10), 5, Z.insDk, 'ink', .4);
      scaleAt(c[0], c[1], o.bK, () => bcell(c[0], c[1], rB, t, o.key + 'B', { mood: o.moodB || 'determined', lx: (fl[0] - c[0]) / 200, ly: -.6, sq: -.08 * (o.pullB || 0) }));
      if (o.insK > .02) insulin(c[0] - rB * .9, c[1] + rB * .9, 1.4 * popIn(t, o.insT ?? 0), -.4 + .1 * Math.sin(t * 2), o.key + 'bi'); }
    if (o.aK > .02) { const lean = .12 * (o.pullA || 0), c = lerp2(ap, fl, -lean); const e = lerp2(c, fl, rA / Math.hypot(fl[0] - c[0], fl[1] - c[1]));
      boilSeed('rpa' + o.key); inkLine(curvePts(e, fl, -18 * (1 - (o.pullA || 0)), 10), 5, Z.gcgDk, 'ink', .4);
      scaleAt(c[0], c[1], o.aK, () => acell(c[0], c[1], rA, t, o.key + 'A', { mood: o.moodA || 'determined', lx: (fl[0] - c[0]) / 200, ly: .5, sq: -.08 * (o.pullA || 0) }));
      if (o.gcgK > .02) glucagon(c[0] + rA * 1.0, c[1] - rA * .8, 1.4 * popIn(t, o.gcgT ?? 0), .3 + .1 * Math.sin(t * 2), o.key + 'ag'); }
    glu(G.x, G.fy, (o.w ?? 84) / 46, o.key + 'gfl');                  // the float again, over the ropes
    if (o.angry > .02) { squiggle(bp[0] + 40, bp[1] - 92, 1, o.angry, o.key + 'sb'); squiggle(ap[0] - 30, ap[1] - 86, 1, o.angry, o.key + 'sa'); }
    return G;
  }
  function shotA(t, lt, dur) {
    setT(t);
    const a1 = L(1), a2 = L(2), a3 = L(3);
    const c = camK(t, [[0, [780, 600, 1.12]], [a1 + 6.6, [780, 600, 1.12]], [a1 + 7.6, [900, 590, 1.08]], [a2 - 1.4, [900, 590, 1.08]], [a2 - .2, [1020, 560, .98]], [a3 - .4, [1020, 560, .98]], [a3 + .6, [1090, 530, 1.0]]]);
    cam(c, t, .5);
    homeBg(t, 'A', { gold: .3 });
    // the bowl; Pip eats; chopsticks
    riceBowl(BOWL[0], BOWL[1], .95, t, 'A', { fill: 1 - .15 * seg(t, a1, a1 + 1.4) });
    const sp = SPOON[0] + 700 * (1 - ease(seg(t, a1 + 6.8, a1 + 7.7))); if (t > a1 + 6.8) spoon(sp, SPOON[1], 1.35, 'A', { heap: 'glu' });
    const eatK = t < a1 + 1.6 ? .5 - .5 * Math.cos(seg(t, 1.2, a1 + 1.4) * TAU * 1.5) : 0;
    const at = lerp2([3.4, -1.4], [1.2, -2.5], eatK);
    const mood = K.act(t, [[0, 'happy', { lookX: 1, lookY: .4 }], [a1 + 1.6, 'calm', { lookX: -.6, lookY: -.3 }], [a1 + 7.4, 'calm', { lookX: 1, lookY: .4 }], [a1 + 8.6, 'wow', { lookX: 1, lookY: .4 }],
      [a2 + .4, 'calm', { lookX: 1, lookY: -.2 }], [a2 + 3.0, 'calm', { lookX: 1, lookY: -.5 }], [a2 + 7.9, 'confused', { lookX: 1, lookY: -.4 }], [a3 + .4, 'calm', { lookX: 1, lookY: -.4 }], [a3 + 7.8, 'worried', { lookX: 1, lookY: -.6 }], [a3 + 9.6, 'wow', { lookX: 1, lookY: -.4 }]]);
    pip(PA[0], PA[1], UA, { ...mood, armF: { at }, key: 'pA' });
    const h = K.hand(PA[0], PA[1], UA, at); chopsticks(h, 'A');
    if (eatK > .55) { boilSeed('rgr'); paint(ellPts(h[0] + 86, h[1], 13, 10, 10), { wash: Z.rice, ink: PAL.ink, sw: .8 }); }
    // the lens on the tummy: starch → glucose → into a vessel
    const lk = seg(t, a1 + 1.4, a1 + 2.0) * (1 - seg(t, a1 + 6.6, a1 + 7.2));
    const Ls = lens(330, 400, 180, [PA[0] + .3 * UA, PA[1] - 1.8 * UA], lk, Z.gut, 'Al');
    if (Ls && Ls.q > .9) { const { x, y } = Ls;
      boilSeed('Ag1'); paint(rectPts(x - 180, y + 70, 360, 110), { wash: Z.plasma, ink: null }); inkLine([[x - 190, y + 70], [x + 190, y + 70]], 1.4, PAL.ink, 'ink', 0); paint(rectPts(x - 190, y + 60, 380, 14), { wash: Z.wallV, ink: null });
      for (let i = 0; i < 3; i++) rbc(x - 150 + frac(i * .37 + t * .2) * 300, y + 128 + 14 * Math.sin(i * 2), .8, i + t * .3, 'Arb' + i);
      const cut = seg(t, a1 + 3.3, a1 + 4.6), fall = seg(t, a1 + 4.9, a1 + 6.4);
      chain(x, y - 70, 6, .85, 'As', { cut, dy: i => fall * (170 + 30 * hash(i)) * (1 - .1 * i % 2), dx: i => fall * 30 * Math.sin(i + t) });
      for (let i = 0; i < 5; i++) if (cut > 0 && cut < 1) K.burst(x + (i - 2) * 38, y - 70, 20, cut, Z.gluDk, 'Asb' + i); }
    // the gauge rises; ten heaps fly in
    const gk = popIn(t, a1 + 12.4, .5);
    const lvl = .5 + .1 * ease(seg(t, a2 + 2.5, a2 + 4.4)) - .1 * ease(seg(t, a2 + 5.4, a2 + 7.4)) + (t > a3 + 4.6 ? -.07 * pulseK(t, a3 + 4.8, 1.6) + .07 * pulseK(t, a3 + 6.4, 1.3) + .03 * Math.sin((t - a3 - 7.8) * 5) * Math.exp(-(Math.max(0, t - a3 - 7.8)) * .9) * (t > a3 + 7.8) : 0);
    if (gk > .02) scaleAt(GA[0], GA[1], gk, () => tugView(t, GA, lvl, { key: 'A', band: fade(t, a3 + 9.3, A_END + 1, .4), bp: BC_A, ap: AC_A, bK: popIn(t, a3 + 1.4, .45), aK: popIn(t, a3 + 2.9, .45),
      insK: t > a3 + 2.0 ? 1 : 0, insT: a3 + 2.0, gcgK: t > a3 + 3.4 ? 1 : 0, gcgT: a3 + 3.4, pullB: pulseK(t, a3 + 4.8, 1.6), pullA: pulseK(t, a3 + 6.4, 1.3), angry: fade(t, a3 + 7.6, a3 + 9.4, .25),
      moodB: t > a3 + 7.6 && t < a3 + 9.4 ? 'angry' : 'determined', moodA: t > a3 + 7.6 && t < a3 + 9.4 ? 'angry' : 'determined' }));
    for (let i = 0; i < 10; i++) { const t0 = a2 - .2 + i * .22, f = seg(t, t0, t0 + .8); if (f <= 0 || f >= 1) continue;
      const p = arcPt([BOWL[0] + (i - 4.5) * 14, BOWL[1] - 150], [GA[0], GA[1] - GH - 10], 220 + 20 * (i % 3), easeIn(f));
      for (let j = 0; j < 5; j++) glu(p[0] + (j - 2) * 15, p[1] - (j % 2 ? 13 : 0) - (j === 2 ? 22 : 0), .55, 'Ah' + i + j); }
    if (t > a2 + 4.9 && t < a2 + 7.9) clock(1720, 260, 70, TAU * 2.5 * ease(seg(t, a2 + 5.1, a2 + 7.4)), 'A');
    camEnd();
    if (lt < .8) { const at2 = toScreen(PA[0], PA[1] - 2.6 * UA); iris(at2[0], at2[1], lerp(0, 1900, easeIn(lt / .8))); }
    if (t > A_END - .3) brushWipe((t - (A_END - .3)) / .6, [Z.blood, Z.rbc]);
  }

  // ================================ B: where blood sugar comes from and goes (A_END – B_END) ================================
  const VY = 560, VH = 150;
  function shotB(t, lt, dur) {
    setT(t);
    const a4 = L(4), a5 = L(5), a6 = L(6);
    const c = camK(t, [[A_END, [960, 470, 1.0]], [a4 + 1.6, [960, 470, 1.0]], [a4 + 2.2, [520, 420, 1.22]], [a4 + 4.4, [520, 420, 1.22]], [a4 + 4.9, [960, 400, 1.22]], [a4 + 5.9, [960, 400, 1.22]], [a4 + 6.4, [1440, 420, 1.22]],
      [a5 - .4, [1440, 420, 1.22]], [a5 + .8, [960, 890, 1.05]], [a5 + 1.4, [520, 880, 1.22]], [a5 + 4.0, [520, 880, 1.22]], [a5 + 4.5, [960, 880, 1.22]], [a5 + 7.0, [960, 880, 1.22]], [a5 + 7.5, [1440, 880, 1.22]],
      [a6 - .8, [1440, 880, 1.22]], [a6 - .1, [3000, 560, 1.0]]]);
    cam(c, t, .5);
    ground(Z.blood, t, { key: 'B', blob: Z.bloodBlob, n: 7, sx: 3600, x0: -300 });
    if (inView(960, 540, 1100)) {
      boilSeed('Btop'); paint(rectPts(-400, -200, 2800, VY - VH - 26 + 200), { fill: Z.tissue, fillOp: 140, bleed: .1, tex: .4, ink: null });
      boilSeed('Bbot'); paint(rectPts(-400, VY + VH + 26, 2800, 600), { fill: Z.tissue, fillOp: 140, bleed: .1, tex: .4, ink: null });
      // inlets on the top wall
      villi(520, 210, 1, 'B1');
      const in1 = seg(t, a4 + 2.1, a4 + 4.6), in2 = seg(t, a4 + 4.7, a4 + 7.0), in3 = seg(t, a4 + 6.3, a4 + 9.6);
      K.cell(960, 250, 115, Z.liver, Z.liverDk, t, { key: 'Bl1', mood: in2 > 0 ? 'happy' : 'calm', seed: 2, nucleus: false, extras: () => glycogen(965, 292, 1, 1 - .6 * in2, 'Bg1') });
      K.cell(1450, 260, 105, Z.liver, Z.liverDk, t, { key: 'Bl3', mood: in3 > .2 ? 'happy' : 'calm', seed: 8 });
      const cv = seg(t, a4 + 6.0, a4 + 7.2);
      fatDrop(lerp(1240, 1400, ease(cv)), lerp(160, 270, ease(cv)), 1.6 * (1 - seg(cv, .85, 1)), 'Bf1'); aminoB(lerp(1660, 1500, ease(cv)), lerp(150, 270, ease(cv)), 1.5 * (1 - seg(cv, .85, 1)), 'Ba1');
      const inFlow = (x, y0, k, key) => { for (let i = 0; i < 4; i++) { const f = seg(k, i * .18, i * .18 + .5); if (f <= 0 || f >= 1) continue; glu(x + (i - 1.5) * 14, lerp(y0, VY - 40, easeIn(f)), .8, key + i); } };
      inFlow(524, 320, in1, 'Bi1'); inFlow(960, 360, in2, 'Bi2'); inFlow(1450, 360, in3, 'Bi3');
      arrow(600, 300, 600, 380, seg(t, a4 + 2.3, a4 + 2.8), Z.gold, 'Ba1', 12); arrow(1060, 330, 1060, 390, seg(t, a4 + 4.9, a4 + 5.4), Z.gold, 'Ba2', 12); arrow(1540, 330, 1540, 390, seg(t, a4 + 7.6, a4 + 8.1), Z.gold, 'Ba3', 12);
      vessel(-400, 2400, VY, VH, t, 'Bv', { ng: 16 + Math.round(8 * seg(t, a4 + 2, a4 + 9)) });
      // outlets on the bottom wall
      const o1 = seg(t, a5 + 1.5, a5 + 3.9), o2 = seg(t, a5 + 4.2, a5 + 6.9), o3 = seg(t, a5 + 7.2, a5 + 10.2);
      const outFlow = (x, y1, k, key) => { for (let i = 0; i < 4; i++) { const f = seg(k, i * .18, i * .18 + .5); if (f <= 0 || f >= 1) continue; glu(x + (i - 1.5) * 14, lerp(VY + 40, y1, easeIn(f)), .8, key + i); } };
      outFlow(470, 840, o1, 'Bo1'); outFlow(900, 880, o2, 'Bo2'); outFlow(1440, 860, o3, 'Bo3');
      K.cell(480, 930, 105, Z.cell, Z.cellDk, t, { key: 'Bc1', mood: o1 > .6 ? 'happy' : 'calm', seed: 4, extras: () => { for (let i = 0; i < 3; i++) K.sparkle(480 + (i - 1) * 40, 920 - 10 * i, 30, seg(t, a5 + 2.6 + i * .3, a5 + 3.4 + i * .3), Z.gold2); } });
      if (o1 > .5) for (let i = 0; i < 3; i++) atpTok(450 + i * 30, 1000 - i * 6, 1.2 * popIn(t, a5 + 3.0 + i * .2), 'Bat' + i);
      K.cell(880, 950, 110, Z.liver, Z.liverDk, t, { key: 'Bl2', mood: o2 > .5 ? 'happy' : 'calm', seed: 5, nucleus: false, extras: () => glycogen(885, 990, .9, .3 + .7 * o2, 'Bg2') });
      K.cell(1110, 940, 84, Z.mus, Z.musDk, t, { key: 'Bm2', mood: 'calm', rx: 1.5, ry: .75, seed: 6, nucleus: false, extras: () => { for (let i = 0; i < 5; i++) inkLine([[1060 + i * 24, 905], [1060 + i * 24, 975]], 1, Z.musDk, 'inkfine', 0); glycogen(1150, 955, .6, .2 + .8 * o2, 'Bg3'); } });
      K.cell(1450, 950, 110, Z.fat, Z.fatDk, t, { key: 'Bf2', mood: o3 > .5 ? 'happy' : 'calm', seed: 7, nucleus: false, extras: () => { boilSeed('Bfd'); const r = 58 + 22 * ease(o3); paint(ellPts(1440, 960, r, r * .9, 20), { wash: Z.drop, fill: Z.fatDk, fillOp: 30, ink: PAL.ink, sw: .8 }); } });
      if (o3 > .55) aminoB(1590, 880 - 40 * easeOut(seg(t, a5 + 9.0, a5 + 9.8)), 1.4 * popIn(t, a5 + 9.0), 'Bam');
    }
    // L6: the gauge, big: the band; too low (the brain dims); too high (the kidney leaks, the wall crusts)
    if (inView(3000, 560, 1100)) {
      const lvl = kf(t, [[a6, .5], [a6 + 5.0, .5], [a6 + 5.8, .14], [a6 + 7.4, .14], [a6 + 8.1, .88], [a6 + 11.4, .88], [a6 + 12.3, .5]], ease);
      gauge(3000, 980, 820, lvl, 'B6', { w: 96, band: fade(t, a6 + .4, a6 + 4.9, .3) });
      const lowK = fade(t, a6 + 5.35, a6 + 7.7, .3), dim = ease(seg(t, a6 + 5.65, a6 + 6.45)) * lowK;
      scaleAt(2600, 800, popIn(t, a6 + 5.35, .4) * (lowK > .02 ? 1 : 0), () => { push(); translate(2600, 800); rotate(.18 * dim); translate(-2600, -800); brainIcon(2600, 800, 1.25 * (1 - .08 * dim), 'B6b', { dim }); pop(); sweat(2740, 700, 1.6, seg(t, a6 + 6.1, a6 + 6.5), 'B6s'); });
      const hiK = fade(t, a6 + 7.85, a6 + 12.1, .3);
      scaleAt(3400, 300, popIn(t, a6 + 7.85, .4) * (hiK > .02 ? 1 : 0), () => { kidney(3400, 300, 1.3, 'B6k');
        const df = frac((t - a6 - 8.3) / 1.3); if (t > a6 + 8.3) { boilSeed('B6d'); const dy = 440 + 110 * easeIn(df); paint([[3400, dy - 34], [3424, dy], [3400, dy + 22], [3376, dy]], { wash: Z.urine, ink: PAL.ink, sw: .9, curv: .6 }); glu(3400, dy, .45, 'B6dg'); } });
      const crust = seg(t, a6 + 10.4, a6 + 11.5) * hiK;
      scaleAt(3420, 760, popIn(t, a6 + 10.3, .4) * (hiK > .02 ? 1 : 0), () => { boilSeed('B6v'); paint(rrPts(3220, 680, 400, 170, 40), { wash: Z.wallV, fill: Z.wallVDk, fillOp: 50, ink: PAL.ink, sw: 1.3 }); paint(rrPts(3220, 712, 400, 106, 30), { wash: Z.plasma, ink: PAL.ink, sw: 1 });
        for (let i = 0; i < 8; i++) if (crust > i / 9) { glu(3245 + i * 50, 718 + 4 * Math.sin(i * 2), .6, 'B6c' + i, { col: mixCol(Z.glu, '#A88A6A', .45) }); glu(3270 + i * 48, 812 - 4 * Math.sin(i * 3), .55, 'B6e' + i, { col: mixCol(Z.glu, '#A88A6A', .45) }); }
        rbc(3420 + 60 * Math.sin(t * .8), 765, 1, t, 'B6r'); });
    }
    speed(t, a6 - .8, a6 - .1, 'B6');
    camEnd();
    host(1740, 990, 30, t, [[A_END, 'calm', { lookX: -1, lookY: -.6 }], [a4 + 2.6, 'excited', { lookX: -1, lookY: -.7 }], [a4 + 7.8, 'wow', { lookX: -1, lookY: -.7 }], [a5 + 1.6, 'calm', { lookX: -1, lookY: -.2 }], [a5 + 4.4, 'happy', { lookX: -1, lookY: -.2 }],
      [a6 + .6, 'calm', { lookX: -1, lookY: -.5 }], [a6 + 5.9, 'worried', { lookX: -1, lookY: -.2 }], [a6 + 8.4, 'worried', { lookX: -.6, lookY: -.9 }]], {}, 'pB');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.blood, Z.rbc]);
    if (t > B_END - .5) flash(1 - Math.abs((t - B_END) / .5), PAL.cream);
  }


  // ================================ C: the islet and insulin (B_END – C_END) ================================
  const ISL = [960, 560], BPOS = [[0, 0]].concat(Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * TAU + .3) * 150, Math.sin(i / 6 * TAU + .3) * 140])),
    APOS = Array.from({ length: 7 }, (_, i) => [Math.cos(i / 7 * TAU + .1) * 292, Math.sin(i / 7 * TAU + .1) * 268]);
  // the pancreas from the front: the head in the duodenum's C, the uncinate hook under the mesenteric vessels, then the
  // neck, the body and the tail tapering to the spleen; a lobed edge, the main duct and the bile duct meeting at the papilla
  const PANC = [[455, 470], [540, 438], [630, 450], [700, 474], [770, 486], [850, 470], [960, 445], [1100, 422], [1250, 402], [1400, 380], [1520, 362], [1600, 352],
    [1652, 364], [1670, 392], [1645, 422], [1545, 452], [1400, 492], [1250, 545], [1100, 594], [960, 615], [880, 628], [845, 640], [815, 662], [812, 690], [836, 722],
    [800, 768], [690, 800], [575, 808], [470, 778], [418, 695], [415, 585]];
  const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const PANC_EDGE = (() => { const n = PANC.length, D = [];                   // a closed Catmull-Rom through PANC, scalloped outward into lobules
    for (let i = 0; i < n; i++) { const p0 = PANC[(i + n - 1) % n], p1 = PANC[i], p2 = PANC[(i + 1) % n], p3 = PANC[(i + 2) % n];
      for (let k = 0; k < 5; k++) { const u = k / 5, u2 = u * u, u3 = u2 * u; D.push([0, 1].map(d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u3))); } }
    return D.map((q, i) => { const a = D[(i + D.length - 1) % D.length], b = D[(i + 1) % D.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, o = 7 * Math.abs(Math.sin(i * Math.PI / 3)) - 2;
      return [q[0] + dy / l * o, q[1] - dx / l * o]; }); })();
  const PANC_DUCT = [[1636, 392], [1520, 412], [1400, 450], [1250, 503], [1100, 556], [960, 580], [850, 590], [720, 602], [600, 622], [500, 638], [416, 644]], PANC_CBD = [[558, 448], [528, 530], [476, 604], [418, 642]];
  const segDist = (P, x, y) => { let m = Infinity; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = bx - ax, dy = by - ay, u = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); m = Math.min(m, Math.hypot(ax + u * dx - x, ay + u * dy - y)); } return m; };
  const PANC_IS = (() => { const out = []; for (let i = 0; out.length < 44 && i < 1400; i++) { const x = 430 + hash(i * 1.37 + .2) * 1230, y = 350 + hash(i * 2.71 + .9) * 460;
      if (!inPoly(PANC, x, y) || Math.hypot(x - 1100, y - 508) < 46 || segDist(PANC_DUCT, x, y) < 24 || segDist(PANC_CBD, x, y) < 22) continue; let ok = true; for (const [dx2, dy2] of [[-22, 0], [22, 0], [0, -22], [0, 22]]) if (!inPoly(PANC, x + dx2, y + dy2)) ok = false;
      if (ok && out.every(q => Math.hypot(q[0] - x, q[1] - y) > 38)) out.push([x, y, 7 + 6 * hash(i * 5.5)]); } return out; })();
  const PANC_LB = (() => { const out = []; for (let i = 0; out.length < 16 && i < 600; i++) { const x = 440 + hash(i * 3.17 + .4) * 1200, y = 360 + hash(i * 1.93 + .7) * 450;
      if (inPoly(PANC, x - 18, y - 16) && inPoly(PANC, x + 18, y + 16) && out.every(q => Math.hypot(q[0] - x, q[1] - y) > 90)) out.push([x, y, hash(i * 7.3)]); } return out; })();
  function pancreasView(t, a, key) {                                  // the whole pancreas with its islets popping in a wave
    ground(Z.pancBg, t, { key: key + 'g', blob: Z.pancBlob, n: 6 });
    const duo = mixCol(Z.gut, Z.villusDk, .15), bile = '#9DBF7E', bileDk = '#6E9455', smv = '#7F9BCB', sma = '#D86A66';
    boilSeed(key + 'cbd'); paint(ribbon([[602, -60], [592, 180], [574, 330], [558, 446]], 16, 14), { wash: bile, ink: PAL.ink, sw: .8 });      // the bile duct comes down behind the duodenum
    boilSeed(key + 'spl'); paint(ellPts(1736, 352, 62, 118, 28, 0, -.35), { wash: '#B77089', fill: '#8E4C66', fillOp: 55, tex: .4, ink: PAL.ink, sw: 1.2 });   // the spleen at the tail's tip
    paint(ellPts(1752, 340, 14, 40, 14, 0, -.35), { wash: '#9A5A74', ink: null });
    const DUO = [[900, -60], [868, 180], [800, 352], [660, 390], [510, 396], [426, 424], [370, 520], [366, 640], [374, 756], [428, 826], [560, 842], [720, 846], [870, 830], [975, 790], [1040, 800], [1074, 880], [1090, 1160]];
    boilSeed(key + 'duo'); paint(ribbon(DUO, 74, 70), { wash: duo, fill: Z.villusDk, fillOp: 45, tex: .45, ink: PAL.ink, sw: 1.2 });            // the duodenum's C round the head
    for (let i = 0; i < 9; i++) { const q = along(DUO, .12 + i * .085), q2 = along(DUO, .12 + i * .085 + .01), dx = q2[0] - q[0], dy = q2[1] - q[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
      boilSeed(key + 'df' + i); inkLine([[q[0] - nx * 26, q[1] - ny * 26], [q[0] + nx * 4 + dx / l * 6, q[1] + ny * 4 + dy / l * 6], [q[0] + nx * 26, q[1] + ny * 26]], 1, Z.villusDk, 'inkfine', .6); }   // its circular folds
    boilSeed(key + 'pc'); paint(PANC_EDGE, { wash: Z.panc, fill: Z.pancDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.4, curv: .35 });
    PANC_LB.forEach(([x, y, h], i) => { boilSeed(key + 'lb' + i); const r = 20 + 10 * h; inkLine([[x - r, y - r * .4], [x - r * .2, y - r * .9], [x + r * .6, y - r * .5]], 1, Z.pancDk, 'inkfine', .6); });   // lobule creases
    const DUCT = PANC_DUCT;
    for (let i = 1; i < 10; i++) { const q = along(DUCT, i / 10.5), sd = i % 2 ? -1 : 1; boilSeed(key + 'tw' + i); inkLine([q, [q[0] + 18, q[1] + sd * 26]], 1, Z.pancDk, 'inkfine', 0); }   // side ducts
    boilSeed(key + 'dct'); paint(ribbon(DUCT, 7, 11), { wash: mixCol(Z.islet, PAL.cream, .5), ink: PAL.ink, sw: .7 });
    boilSeed(key + 'cb2'); paint(ribbon(PANC_CBD, 14, 11), { wash: bile, ink: PAL.ink, sw: .8 });           // ...and through the head to the papilla
    boilSeed(key + 'pap'); paint(ellPts(412, 643, 11, 13, 12), { wash: bileDk, ink: PAL.ink, sw: .8 });
    for (const [vx, w, col] of [[852, 30, smv], [892, 22, sma]]) { boilSeed(key + 'sm' + vx); const V = [[vx, 640], [vx + 4, 760], [vx + 2, 900], [vx - 4, 1140]];   // the mesenteric vessels out of the notch, over the uncinate
      paint(ribbon(V, w, w), { wash: col, ink: null }); for (const sd of [-1, 1]) inkLine(V.map(([x, y]) => [x + sd * w / 2, y]), 1.1, PAL.ink, 'ink', .4); }
    PANC_IS.forEach(([x, y, r0], i) => { const k = popIn(t, a + 1.0 + (x - 415) / 1255 * 3.0, .3); if (k <= .02) return; boilSeed(key + 'is' + i); const r = r0 * k;
      paint(ellPts(x, y, r, r * .9, 10), { wash: Z.islet, ink: PAL.ink, sw: .6 }); });
    boilSeed(key + 'ist'); paint(ellPts(1100, 508, 14, 13, 12), { wash: Z.islet, ink: PAL.ink, sw: .7 });
  }
  function isletView(t, key, o = {}) {                                // the islet: B cells inside, A cells round the rim, a capillary through it
    const [cx, cy] = ISL, grey = o.grey || 0;
    ground(mixCol(Z.pancBg, Z.nBody, o.night || 0), t, { key: key + 'g', blob: mixCol(Z.pancBlob, Z.nBodyBlob, o.night || 0), n: 6 });
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, x = cx + Math.cos(a) * 520, y = cy + Math.sin(a) * 470; boilSeed(key + 'ac' + i); paint(ellPts(x, y, 120, 90, 16, 0, a), { fill: mixCol(Z.panc, Z.nBody, o.night || 0), fillOp: 130, tex: .4, ink: null }); }
    boilSeed(key + 'il'); paint(ellPts(cx, cy, 400, 370, 40), { wash: mixCol(Z.islet, Z.nIslet, o.night || 0), ink: PAL.ink, sw: 1.2 });
    boilSeed(key + 'cap'); paint(ribbon([[cx - 520, cy + 330], [cx - 200, cy + 230], [cx + 150, cy + 300], [cx + 560, cy + 220]], 46, 46), { wash: Z.plasma, ink: PAL.ink, sw: 1 });
    for (let i = 0; i < 3; i++) rbc(cx - 300 + frac(i * .33 + t * .07) * 800, cy + 260 + 20 * Math.sin(i * 3 + t), .7, t * .4 + i, key + 'cr' + i);
    APOS.forEach(([dx, dy], i) => { if (o.aShow && !o.aShow(i)) return; acell(cx + dx, cy + dy, 64, t, key + 'a' + i, { mood: o.aMood ? o.aMood(i) : 'calm', seed: i * 1.7, lx: -dx / 300, ly: -dy / 300 }); });
    BPOS.forEach(([dx, dy], i) => { const pop = o.bPop ? o.bPop(i) : 0; if (pop >= 1) return;
      if (pop > 0) { K.burst(cx + dx, cy + dy, 80, pop, Z.bcDk, key + 'bp' + i); return; }
      bcell(cx + dx, cy + dy, 70, t, key + 'b' + i, { mood: o.bMood ? o.bMood(i) : 'calm', seed: i * 2.3, dim: grey > i / 7, lx: o.lx ?? 0 }); });
    if (o.lit) { const lk = o.lit; BPOS.forEach(([dx, dy], i) => ring(cx + dx, cy + dy, 78, 78, lk.b ? seg(t, lk.b + i * .08, lk.b + .9 + i * .08) : 0, Z.ins, key + 'rb' + i, 4));
      APOS.forEach(([dx, dy], i) => ring(cx + dx, cy + dy, 70, 70, lk.a ? seg(t, lk.a + i * .08, lk.a + .9 + i * .08) : 0, Z.gcgDk, key + 'ra' + i, 4)); }
  }
  // L8: one B cell in section
  const BB = [960, 600], BR = 330;
  function bcellBigView(t, a) {
    ground(Z.pancBg, t, { key: 'C8g', blob: Z.pancBlob, n: 6 });
    const sense = seg(t, a, a + 2.2), dIn = seg(t, a + 2.8, a + 4.3), kShut = seg(t, a + 6.5, a + 7.3), caOpen = seg(t, a + 8.0, a + 8.6), ves = seg(t, a + 9.6, a + 11.2);
    for (let i = 0; i < 26; i++) { if (i / 26 > ease(sense) + .05) continue; const an = i * 2.39996, rr = BR + 60 + 140 * hash(i * 1.9), x = BB[0] + Math.cos(an) * rr * 1.25, y = BB[1] + Math.sin(an) * rr * .95 + 8 * wob(t, .2, i);
      if (inView(x, y, 30)) glu(x, y, .8, 'C8o' + i, { rot: t * .4 + i }); }
    bcell(BB[0], BB[1], BR, t, 'C8B', { mood: t < a + 2.2 ? 'calm' : t < a + 9.4 ? 'wow' : 'happy', lx: -.3, nucleus: false, extras: () => {
      boilSeed('C8in'); paint(ellPts(BB[0] + 20, BB[1] + 60, BR * .82, BR * .72, 36), { wash: mixCol(Z.bc, PAL.cream, .45), ink: null });
      for (let i = 0; i < 5; i++) { const f = ease(ves), sx = BB[0] - 160 + i * 80, sy = BB[1] + 150 + 30 * Math.sin(i * 1.7), ex = BB[0] - 170 + i * 85, ey = BB[1] + BR - 40 - 10 * Math.abs(i - 2), x = lerp(sx, ex, f), y = lerp(sy, ey, f);
        if (seg(t, a + 11.0 + i * .2, a + 11.4 + i * .2) >= 1) continue; boilSeed('C8v' + i); paint(ellPts(x, y, 30, 30, 16), { wash: Z.ves, ink: PAL.ink, sw: .9 }); for (let j = 0; j < 3; j++) insulin(x + (j - 1) * 14, y + (j % 2 ? 8 : -6), .38, j, 'C8vi' + i + j); }
      for (let i = 0; i < 6; i++) { const k = popIn(t, a + 4.6 + i * .25, .3); if (k > .02) atpTok(BB[0] - 120 + (i % 3) * 110, BB[1] - 10 + Math.floor(i / 3) * 60, 1.6 * k, 'C8a' + i); }
      if (dIn > 0) for (let i = 0; i < 3; i++) { const f = seg(dIn, i * .2, i * .2 + .6); if (f <= 0) continue; if (f < 1) glu(lerp(BB[0] - BR - 30, BB[0] - 80, ease(f)), BB[1] - 40 + i * 40, .9, 'C8i' + i); else if (f >= 1) K.sparkle(BB[0] - 80, BB[1] - 40 + i * 40, 34, seg(t, a + 3.6 + i * .25, a + 4.4 + i * .25), Z.gold2); }
      for (let i = 0; i < 3; i++) { const f = frac((t - a) * .7 + i / 3), ok = t < a + 6.9 || f < .2; if (!ok || t < a - 1) continue; ion(BB[0] + BR * .95 + 80 * ease(f), BB[1] - 150 - 30 * Math.sin(f * 3 + i), 1.2 * (1 - seg(f, .8, 1)), Z.k, 'C8k' + i); }
      if (caOpen > 0) for (let i = 0; i < 9; i++) { const f = seg(t, a + 8.1 + i * .12, a + 8.9 + i * .12); if (f <= 0) continue; const x = lerp(BB[0] + 200 + i * 8, BB[0] + 60 + (i % 3) * 50, ease(f)), y = lerp(BB[1] + BR + 60, BB[1] + 120 + Math.floor(i / 3) * 30, ease(f)); ion(x, y, 1.1, Z.ca, 'C8c' + i); }
    } });
    door(BB[0] - BR + 4, BB[1], 2.2, Math.PI / 2, dIn > 0 ? 1 : .3, 'C8d');
    channel(BB[0] + BR * .82, BB[1] - BR * .55, 2.0, .98, 1 - ease(kShut), Z.k, 'C8kc');
    channel(BB[0] + BR * .55, BB[1] + BR * .82, 2.0, -.6 + Math.PI, ease(caOpen), Z.chan, 'C8cc');
    puffs(BB[0] - 30, BB[1] + BR - 30, 30, Math.PI / 2, t, a + 11.2, a + 15, .16, 'ins', 'C8p', { dist: 220, s: 1.5, spread: 1.8 });
  }
  // L9–L12: the stream and the cells on its bank
  function streamBg(t, key, y, o = {}) {
    ground(o.night ? Z.nBody : Z.blood, t, { key: key + 'g', blob: o.night ? Z.nBodyBlob : Z.bloodBlob, n: 6, sx: o.sx ?? W, x0: o.x0 ?? 0 });
    vessel(o.vx0 ?? -400, o.vx1 ?? 2400, y, o.vh ?? 120, t, key + 'v', { ng: o.ng ?? 8, nr: o.nr, v: o.v, items: o.items });
  }
  function streamView(t, a) {                                         // L9: insulin everywhere, only receptor cells answer
    const zk = ease(seg(t, a + 7.7, a + 9.4));
    streamBg(t, 'C9', 380, { ng: 6, vx0: -1400, vx1: 3400, items: (len) => { for (let i = 0; i < 9; i++) { const x = flowX(-1400, 4800, 110, t, i, 4), y = 380 + (hash(i * 7.1) - .5) * 160; if (inView(x, y, 40)) insulin(x, y, 1.3, t * 1.3 + i, 'C9i' + i); } } });
    const cells = [[560, 760, 'grey'], [1320, 780, 'mus']].concat(zk > .02 ? [[-180, 770, 'liv'], [2020, 760, 'fat'], [180, 110, 'mus'], [1080, 100, 'grey'], [1820, 90, 'liv'], [-240, 120, 'grey'], [860, 1150, 'fat'], [1640, 1160, 'grey'], [100, 1140, 'mus']] : []);
    cells.forEach(([x, y, kind], i) => { if (!inView(x, y, 160)) return; const r = kind === 'mus' ? 100 : 105, isR = kind !== 'grey';
      const glow = isR && zk > .5 ? .6 + .4 * Math.sin(t * 3 + i) : 0;
      if (glow > 0) ring(x, y, r * 1.35, r * 1.1, frac(t * .6 + i * .3), Z.gold, 'C9gl' + i, 5);
      if (kind === 'grey') K.cell(x, y, r, Z.grey, Z.greyDk, t, { key: 'C9c' + i, mood: 'calm', seed: i });
      else if (kind === 'mus') K.cell(x, y, r, Z.mus, Z.musDk, t, { key: 'C9c' + i, mood: i === 1 && t > a + 6.4 ? 'happy' : 'calm', rx: 1.5, ry: .75, seed: i, nucleus: false });
      else if (kind === 'liv') K.cell(x, y, r, Z.liver, Z.liverDk, t, { key: 'C9c' + i, mood: 'calm', seed: i });
      else K.cell(x, y, r, Z.fat, Z.fatDk, t, { key: 'C9c' + i, mood: 'calm', seed: i, nucleus: false });
      if (isR) { const top = y < 380 ? 1 : -1; for (let q = 0; q < 3; q++) receptor(x + (q - 1) * 52, y + top * r * (kind === 'mus' ? .74 : .98) - top * 4, 1.4, top > 0 ? Math.PI : 0, i === 1 && q === 1 ? seg(t, a + 6.2, a + 6.6) : glow * .6, 'C9r' + i + q); } });
    // one insulin bounces off the grey cell; one docks on the muscle cell
    const b1 = seg(t, a + 3.6, a + 5.0), b2 = seg(t, a + 5.0, a + 5.8);
    if (t > a + 3.6 && t < a + 6.6) { const p = b1 < 1 ? lerp2([420, 420], [540, 640], ease(b1)) : lerp2([540, 640], [380, 520], easeOut(b2)); insulin(p[0], p[1], 1.5, t * 2, 'C9b'); if (b1 >= 1) K.burst(540, 650, 40, b2, Z.greyDk, 'C9bb'); }
    K.cross(560, 600, 90, seg(t, a + 5.2, a + 5.6), 'C9x');
    if (t > a + 4.6) { const f = seg(t, a + 4.6, a + 6.2), p = lerp2([1150, 420], [1320, 692 - 30], ease(f)); insulin(p[0], p[1], 1.5, lerp(2, 0, f), 'C9d'); }
    K.check(1320, 560, 90, seg(t, a + 6.5, a + 6.9), 'C9k');
  }
  const MEM = 420;
  function memView(t, a) {                                            // L10: the muscle cell's edge: the doors come up and open
    ground(Z.blood, t, { key: 'C10g', blob: Z.bloodBlob, n: 4, sy: 420 });
    boilSeed('C10c'); paint(rectPts(-300, MEM, 2600, 900), { wash: Z.mus, fill: Z.musDk, fillOp: 50, tex: .45, ink: null });
    for (let i = 0; i < 14; i++) { boilSeed('C10s' + i); inkLine([[i * 150 - 100, MEM + 260], [i * 150 - 90, 1200]], 1.4, mixCol(Z.musDk, Z.mus, .4), 'inkfine', 0); }
    boilSeed('C10m'); paint(rectPts(-300, MEM - 12, 2600, 24), { wash: mixCol(Z.mus, PAL.cream, .45), ink: null }); inkLine([[-300, MEM - 12], [2300, MEM - 12]], 1.4, PAL.ink, 'ink', 0); inkLine([[-300, MEM + 12], [2300, MEM + 12]], 1.4, PAL.ink, 'ink', 0);
    const dock = seg(t, a + .1, a + 1.0), sig = seg(t, a + 1.0, a + 2.4), rise = seg(t, a + 2.7, a + 5.4), opn = seg(t, a + 6.6, a + 7.4), pour = seg(t, a + 8.4, a + 10.4);
    receptor(380, MEM - 12, 2.4, 0, dock >= 1 ? .6 + .4 * Math.sin(t * 6) : 0, 'C10r');
    insulin(lerp(220, 380, ease(dock)), lerp(160, MEM - 96, ease(dock)), 1.8, lerp(1.2, 0, dock), 'C10i');
    if (sig > 0) { const P = curvePts([380, MEM + 20], [760, MEM + 360], 80, 20); dashPath(P, sig, Z.gold, 'C10sg', 4, 2); }
    const DX = [760, 1000, 1240, 1480];
    DX.forEach((x, i) => { const f = ease(seg(rise, i * .09, i * .09 + .72)), y = lerp(MEM + 380 + 40 * Math.sin(i * 2), MEM + 6, f), fused = f >= 1;
      if (!fused) { boilSeed('C10v' + i); paint(ellPts(x, y + 30, 54, 50, 20), { wash: Z.ves, ink: PAL.ink, sw: 1 }); }
      door(x, fused ? MEM : y, 2.0, 0, fused ? opn : 0, 'C10d' + i); });
    for (let i = 0; i < 18; i++) { const x0 = 600 + (i % 9) * 120 + 40 * (hash(i * 3.3) - .5), y0 = 110 + Math.floor(i / 9) * 120 + 50 * (hash(i * 5.1) - .5) + 10 * wob(t, .3, i), d = DX[i % 4], f = seg(pour, (i % 6) * .1, (i % 6) * .1 + .5);
      if (f <= 0) { glu(x0, y0, 1.1, 'C10g' + i, { rot: t * .5 + i }); continue; } const p = f < .55 ? lerp2([x0, y0], [d, MEM - 30], ease(f / .55)) : lerp2([d, MEM - 30], [d + (hash(i) - .5) * 160, MEM + 120 + 200 * hash(i * 3)], ease((f - .55) / .45)); glu(p[0], p[1], 1.1, 'C10g' + i, { rot: t * .5 + i }); }
  }
  function liverView(t, a) {                                          // L11: glycogen builds; the liver stops releasing; the gauge
    ground(Z.blood, t, { key: 'C11g', blob: Z.bloodBlob, n: 6, sx: 3000 });
    const build = seg(t, a + 2.2, a + 5.8), stop = seg(t, a + 6.4, a + 7.0);
    K.cell(700, 580, 270, Z.liver, Z.liverDk, t, { key: 'C11L', mood: build > .2 ? 'happy' : 'calm', seed: 3, nucleus: false, extras: () => glycogen(720, 700, 1.9, .15 + .85 * build, 'C11y') });
    K.cell(1320, 640, 120, Z.mus, Z.musDk, t, { key: 'C11M', mood: 'calm', rx: 1.5, ry: .72, seed: 6, nucleus: false, extras: () => { for (let i = 0; i < 6; i++) inkLine([[1220 + i * 40, 595], [1220 + i * 40, 685]], 1.1, Z.musDk, 'inkfine', 0); glycogen(1340, 660, .8, .1 + .9 * build, 'C11z'); } });
    for (let i = 0; i < 5; i++) { const f = frac((t - a) * .5 + i / 5); if (t > a + 6.8 && f > .1) continue; glu(700 - 260 - 40 - 180 * ease(f), 420 - 30 * i % 3 - 120 * f, .9 * (1 - seg(f, .85, 1)), 'C11o' + i); }
    arrow(450, 470, 230, 360, 1 - seg(t, a + 7.4, a + 8.2), Z.gold, 'C11a', 13);
    K.cross(340, 410, 120, stop, 'C11x');
    if (inView(2000, 560, 700)) { const lvl = lerp(.66, .5, ease(seg(t, a + 9.4, a + 11))); gauge(2000, 960, 700, lvl, 'C11G', { w: 90, band: .5 });
      arrow(2200, 380, 2200, 760, seg(t, a + 10.0, a + 10.6), Z.ins, 'C11d', 18); holdRing(2200, 570, 70, 230, fade(t, a + 10.8, C_END + 1, .3), Z.gold, 'C11h', 4); }
  }
  function lifeView(t, a) {                                           // L12: insulin lasts minutes; the B cell keeps puffing, then lets go
    streamBg(t, 'C12', 420, { ng: 10, items: () => { for (let i = 0; i < 6; i++) { const x0 = 360 + i * 230, born = a + .8 + i * .35, cr = seg(t, a + 3.2 + i * .25, a + 4.2 + i * .25), x = x0 + 20 * Math.sin(t + i);
      insulin(x, 420 + (i % 2 ? 50 : -40), 1.6, .3 * Math.sin(t + i), 'C12i' + i, { crumble: cr });
      if (t > born && cr < .2) { const sw = seg(t, born, a + 3.2 + i * .25); boilSeed('C12c' + i); const P = []; for (let q = 0; q <= 20; q++) { const an = -Math.PI / 2 + q / 20 * TAU * sw; P.push([x + Math.cos(an) * 46, 420 + (i % 2 ? 50 : -40) + Math.sin(an) * 46]); } if (sw > .02) inkLine(P, 2.4, Z.insDk, 'inkfine', 0); } } } });
    const relax = t > a + 9.6;
    bcell(360, 820, 120, t, 'C12B', { mood: relax ? 'happy' : t > a + 6.0 ? 'determined' : 'calm', lx: .4, ly: -.6 });
    const pk = t > a + 6.0 && t < a + 9.8 ? 1 : 0; if (pk) puffs(360, 820, 120, -Math.PI / 2 + .4, t, a + 6.0, a + 9.6, BEAT, 'ins', 'C12p', { dist: 200, s: 1.4 });
    gauge(1330, 1010, 620, kf(t, [[a, .6], [a + 8.6, .6], [a + 10.4, .5]], ease), 'C12G', { w: 80 });
  }
  function shotC(t, lt, dur) {
    setT(t);
    const a7 = L(7), a8 = L(8), a9 = L(9), a10 = L(10), a11 = L(11), a12 = L(12);
    let pk = null;
    if (t < a7 + 5.9) { const z = kf(t, [[B_END, 1.0], [a7 + 4.9, 1.04], [a7 + 5.9, 5.5]], easeIn), cx = kf(t, [[B_END, 960], [a7 + 4.9, 980], [a7 + 5.9, 1100]], ease), cy = kf(t, [[B_END, 540], [a7 + 4.9, 540], [a7 + 5.9, 508]], ease);
      cam([cx, cy, z], t, .4); pancreasView(t, a7, 'C7'); camEnd(); }
    else if (t < a8 - .3) { cam(camK(t, [[a7 + 5.9, [960, 560, 1.0]], [a8 - 1.2, [960, 560, .96]], [a8 - .3, [960, 600, 1.9]]]), t, .4);
      isletView(t, 'C7i', { lit: { b: a7 + 6.6, a: a7 + 9.6 }, bMood: i => t > a7 + 6.7 ? 'happy' : 'calm', aMood: i => t > a7 + 9.7 ? 'happy' : 'calm' });
      puffs(ISL[0] + BPOS[2][0], ISL[1] + BPOS[2][1], 70, -1.0, t, a7 + 7.2, a7 + 9.0, .45, 'ins', 'C7pb', { dist: 130, s: 1.6 });
      puffs(ISL[0] + APOS[5][0], ISL[1] + APOS[5][1], 64, -1.6, t, a7 + 9.9, a7 + 12.5, .45, 'gcg', 'C7pa', { dist: 140, s: 1.6 });
      camEnd(); }
    else if (t < a9 - .4) { cam(camK(t, [[a8 - .3, [960, 600, 1.0]], [a8 + 9.4, [960, 620, 1.0]], [a8 + 10.6, [960, 700, .92]]]), t, .4); bcellBigView(t, a8); camEnd(); }
    else if (t < a10 - .5) { cam(camK(t, [[a9 - .4, [700, 560, 1.0]], [a9 + 3.4, [860, 560, 1.0]], [a9 + 7.6, [900, 560, 1.0]], [a9 + 9.2, [900, 600, .72]]]), t, .4); streamView(t, a9); camEnd(); }
    else if (t < a11 - .5) { cam(camK(t, [[a10 - .5, [800, 520, 1.08]], [a10 + 2.5, [800, 520, 1.08]], [a10 + 5.0, [1020, 540, 1.0]]]), t, .4); memView(t, a10); camEnd(); }
    else if (t < a12 - .5) { cam(camK(t, [[a11 - .5, [960, 560, 1.0]], [a11 + 8.9, [960, 560, 1.0]], [a11 + 9.8, [1700, 560, 1.0]]]), t, .4); liverView(t, a11); camEnd(); }
    else { cam([960, 560, 1.0], t, .4); lifeView(t, a12); camEnd(); }
    host(1750, 990, 30, t, [[B_END, 'calm', { lookX: -1, lookY: -.6 }], [a7 + 4.4, 'wow', { lookX: -1, lookY: -.6 }], [a7 + 7.6, 'calm', { lookX: -1, lookY: -.6 }], [a7 + 10.4, 'happy', { lookX: -1, lookY: -.6 }],
      [a8 + 2.4, 'calm', { lookX: -1, lookY: -.6 }], [a8 + 7.0, 'wow', { lookX: -1, lookY: -.6 }], [a8 + 11.2, 'excited', { lookX: -1, lookY: -.4 }], [a9 + 3.6, 'calm', { lookX: -1, lookY: -.5 }], [a9 + 6.8, 'happy', { lookX: -1, lookY: -.5 }], [a9 + 9.6, 'idea', { lookX: -1, lookY: -.5 }],
      [a10 + 1.0, 'calm', { lookX: -1, lookY: -.6 }], [a10 + 9.0, 'happy', { lookX: -1, lookY: -.6 }], [a11 + 2.4, 'calm', { lookX: -1, lookY: -.5 }], [a11 + 6.8, 'wow', { lookX: -1, lookY: -.5 }], [a11 + 10.6, 'smug', { lookX: -1, lookY: -.5 }],
      [a12 + 1.0, 'calm', { lookX: -1, lookY: -.5 }], [a12 + 4.4, 'worried', { lookX: -1, lookY: -.5 }], [a12 + 6.4, 'calm', { lookX: -1, lookY: -.3 }], [a12 + 9.8, 'idea', { lookX: -1, lookY: -.4 }]], {}, 'pC');
    if (lt < .5) flash(1 - lt / .5, PAL.cream);
    const fl = (t0) => { if (t > t0 - .3 && t < t0 + .3) flash(1 - Math.abs(t - t0) / .3, PAL.cream); };
    fl(a7 + 5.9); fl(a8 - .3); fl(a9 - .4); fl(a10 - .5); fl(a11 - .5); fl(a12 - .5);
    if (t > C_END - .3) brushWipe((t - (C_END - .3)) / .6, [Z.night, Z.moon]);
  }


  // ================================ D: night — glucagon (C_END – D_END) ================================
  function cloud(cx, cy, rx, ry, k, from, key, col = PAL.cream) {     // a thought bubble with two little bubbles back to the thinker
    if (k <= .02) return; boilSeed('cl' + key);
    const q = backOut(k);
    for (let i = 0; i < 2; i++) { const p = lerp2(from, [cx - rx * .6, cy + ry * .7], .35 + i * .3), r = (10 + 8 * i) * q; paint(ellPts(p[0], p[1], r, r, 12), { wash: col, ink: PAL.ink, sw: 1 }); }
    const P = []; for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; P.push([cx + Math.cos(a) * rx * q * (1 + .07 * Math.sin(a * 8)), cy + Math.sin(a) * ry * q * (1 + .07 * Math.sin(a * 8))]); }
    paint(P, { wash: col, ink: PAL.ink, sw: 1.2, curv: .3 });
  }
  function bed(x, y, w, key, night = 1) {                             // (x, y) = the mattress top at its middle
    boilSeed('bd' + key);
    paint(rrPts(x - w / 2 - 30, y - 260, 46, 420, 14), { wash: mixCol(Z.frame, Z.night, .4 * night), ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - w / 2, y, w, 90, 16), { wash: mixCol(Z.bed, Z.night, .25 * night), fill: Z.bedDk, fillOp: 50, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - w / 2 + 6, y - 50, 150, 70, 30), { wash: mixCol(Z.sheet, Z.night, .2 * night), ink: PAL.ink, sw: 1 });
  }
  function nightRoom(t, a, key) {                                     // L13: Pip asleep, the clock spins, the dream: the brain drinks the blood's spoonful
    homeBg(t, key, { night: .85, moon: true, table: false, wx: 1180 });
    boilSeed(key + 'fl'); paint(rectPts(-300, 900, 2600, 500), { wash: mixCol(Z.tableDk, Z.night, .6), ink: null });
    bed(700, 760, 640, key);
    const mood = { ...pipFeel('sleepy', t, { seed: 2 }), lookX: 0 };
    pip(650, 790, 50, { ...mood, flip: false, noShadow: true, key: 'pD13' });
    boilSeed(key + 'bl'); paint(rrPts(420, 700, 600, 150, 40), { wash: mixCol(Z.bed, PAL.cream, .3), fill: Z.bedDk, fillOp: 40, tex: .3, ink: PAL.ink, sw: 1.2, curv: .3 });
    sweat(735, 545, 1.6, seg(t, a + 8.6, a + 9.0) * (1 - seg(t, a + 11.5, a + 12)), key + 'sw');
    clock(1500, 520, 64, TAU * 3 * ease(seg(t, a - .5, a + 3.0)), key);
    const g = gauge(1560, 900, 300, kf(t, [[a, .5], [a + 7.9, .5], [a + 10.3, .38]], ease), key + 'G', { w: 52 });
    const ck = seg(t, a + 3.4, a + 4.0);
    cloud(960, 300, 300, 190, ck, [690, 470], key + 'c', mixCol(PAL.cream, Z.nBodyBlob, .3));
    if (ck > .9) { brainIcon(1000, 300, .95, key + 'br', { stem: false });
      for (let i = 0; i < 5; i++) { const f = frac((t - a) * .55 + i / 5); glu(lerp(760, 930, f), 330 + 30 * Math.sin(f * 4 + i), .55 * (1 - seg(f, .8, 1)), key + 'gs' + i); }
      const tip = seg(t, a + 6.0, a + 6.6), pour = seg(t, a + 6.5, a + 7.7);
      if (pour < 1) { push(); translate(1120, 170); rotate(.9 * ease(tip)); translate(-1120, -170); spoon(1120, 170, .8, key + 'sp', { heap: 'glu', heapK: 1 - pour }); pop(); }
      for (let i = 0; i < 6; i++) { const f = seg(pour, i * .1, i * .1 + .5); if (f > 0 && f < 1) glu(lerp(1100, 1020, f) + (i - 3) * 6, lerp(190, 290, easeIn(f)), .5, key + 'pr' + i); } }
  }
  const LIV = [3560, 520];
  function nightLiver(t, a, key) {                                    // L14: glucagon finds the liver; glycogen breaks; non-sugars turn to sugar; out to the blood
    const dock = seg(t, a + 3.4, a + 4.9), brk = seg(t, a + 5.2, a + 6.3), conv = seg(t, a + 6.3, a + 7.9), out = seg(t, a + 8.1, a + 11.4);
    vessel(2500, 4700, 980, 90, t, key + 'v', { ng: 4 + Math.round(10 * out), plasma: mixCol(Z.plasma, Z.nBody, .3) });
    K.cell(LIV[0], LIV[1], 240, Z.liver, Z.liverDk, t, { key: key + 'L', mood: dock >= 1 ? 'determined' : 'sleepy', seed: 4, nucleus: false, extras: () => {
      glycogen(LIV[0] + 30, LIV[1] + 90, 1.7, 1 - .75 * brk, key + 'y');
      for (let i = 0; i < 6; i++) { const f = seg(brk, i * .1, i * .1 + .4); if (f > 0) glu(LIV[0] + 30 + (i - 2.5) * 50, LIV[1] + 90 + 40 * Math.sin(i) + 60 * f, .8, key + 'b' + i, { rot: t + i }); }
      for (let i = 0; i < 3; i++) { const f = seg(conv, i * .15, i * .15 + .6); if (f <= 0) continue; const p = lerp2([LIV[0] - 330 + i * 60, LIV[1] - 320], [LIV[0] - 80 + i * 70, LIV[1] - 40], ease(Math.min(1, f * 1.4)));
        if (f < .7) { if (i === 1) fatDrop(p[0], p[1], 1.6, key + 'fd'); else aminoB(p[0], p[1], 1.6, key + 'am' + i); } else glu(p[0], p[1], .9 * backOut(seg(f, .7, .9)), key + 'cv' + i); } } });
    receptor(LIV[0] - 236, LIV[1] - 40, 1.6, -Math.PI / 2 + .1, dock >= 1 ? .8 : 0, key + 'R');
    if (dock < 1) glucagon(lerp(LIV[0] - 700, LIV[0] - 290, ease(dock)), LIV[1] - 60 + 30 * Math.sin(dock * 5), 1.8, 0, key + 'gc');
    for (let i = 0; i < 10; i++) { const f = seg(out, i * .07, i * .07 + .4); if (f <= 0 || f >= 1) continue; glu(LIV[0] - 60 + (i % 5) * 30, lerp(LIV[1] + 230, 960, easeIn(f)), .9, key + 'o' + i); }
    gauge(4300, 850, 480, kf(t, [[a, .38], [a + 8.6, .38], [a + 11.0, .5]], ease), key + 'G', { w: 70 });
  }
  function muscleView(t, a, key) {                                    // L15: muscle glycogen can't be shared
    ground(Z.nBody, t, { key: key + 'g', blob: Z.nBodyBlob, n: 6 });
    vessel(-400, 2400, 190, 90, t, key + 'v', { ng: 6, plasma: mixCol(Z.plasma, Z.nBody, .3) });
    const use = seg(t, a + 4.0, a + 6.0), flex = pulseK(t, a + 4.2, .6) + pulseK(t, a + 5.0, .6), esc = seg(t, a + 6.3, a + 7.3), back = seg(t, a + 7.3, a + 8.0);
    K.cell(960, 660, 250, Z.mus, Z.musDk, t, { key: key + 'M', mood: esc > .5 ? 'sad' : 'calm', rx: 1.7, ry: .72, sq: -.06 * flex, seed: 6, nucleus: false, extras: () => {
      for (let i = 0; i < 11; i++) inkLine([[610 + i * 70, 560], [610 + i * 70, 760]], 1.3, Z.musDk, 'inkfine', 0);
      glycogen(1160, 700, 1.2, 1 - .35 * use, key + 'y');
      for (let i = 0; i < 3; i++) K.sparkle(1000 + i * 70, 640 + (i % 2) * 40, 40, seg(t, a + 4.2 + i * .4, a + 5.0 + i * .4), Z.gold2);
      if (t > a + 6.3 && t < a + 8.2) glu(lerp(1080, 960, esc), back > 0 ? lerp(500, 590, easeOut(back)) : lerp(660, 500, ease(esc)), .9, key + 'e'); } });
    holdRing(960, 480, 54, 34, fade(t, a + 2.0, a + 4.4, .3), Z.gold, key + 'hr', 3);
    boilSeed(key + 'mz'); if (t > a + 2.0) { const P = ellPts(960, 476, 40, 22, 16); dashPath(P.concat([P[0]]), 1, PAL.ink, key + 'mz', 1.6, 2); }
    if (back > 0) K.burst(960, 490, 40, back, Z.musDk, key + 'bb');
    K.cross(960, 400, 110, seg(t, a + 7.6, a + 8.1), key + 'x');
  }
  const NG = [960, 1000], NB = [600, 790], NA = [1330, 380];
  function nightBoard(t, a16, a17, a18, key) {                        // L16–L18: the tug, the nagging, the nerve and adrenaline, the loop
    ground(Z.nBody, t, { key: key + 'g', blob: Z.nBodyBlob, n: 6 });
    const extra = fade(t, a17 - .2, a18 + .6, .4);
    if (extra > .02) { scaleAt(250, 200, extra, () => { brainIcon(250, 200, .9, key + 'br', { stem: true }); ring(258, 262, 34, 26, frac((t - a17) * .8), Z.gold, key + 'hy', 4); boilSeed(key + 'hyd'); paint(ellPts(258, 262, 20, 15, 12), { wash: Z.gold2, ink: PAL.ink, sw: .8 }); });
      const NV = curvePts([290, 310], [NA[0] - 80, NA[1] - 30], -70, 30); boilSeed(key + 'nv'); inkLine(NV, 3.4 * extra, mixCol(Z.gold, PAL.ink, .3), 'ink', .3);
      const sp = seg(t, a17 + 2.8, a17 + 5.0); if (sp > 0 && sp < 1) { const q = along(NV, sp); paint(starPts(q[0], q[1], 22, .4, 6, t * 5), { wash: Z.gold2, ink: PAL.ink, sw: .8 }); }
      scaleAt(1620, 820, popIn(t, a17 + 6.8, .4) * extra, () => kidney(1620, 820, 1.1, key + 'kd', { cap: 1 }));
      if (t > a17 + 7.2) puffs(1600, 720, 30, -2.4, t, a17 + 7.2, a17 + 9.4, .2, 'adr', key + 'ad', { dist: 380, life: 1.5, s: 1.6, spread: .4 }); }
    // levels: the tug (L16), the nerve and adrenaline lift (L17), the loop (L18)
    const lvl = kf(t, [[a16, .5], [a16 + .6, .5], [a16 + 1.2, .44], [a16 + 2.0, .56], [a16 + 2.8, .46], [a16 + 3.6, .5], [a17 + 2.0, .5], [a17 + 2.8, .4], [a17 + 6.0, .44], [a17 + 9.2, .53], [a17 + 10.5, .5],
      [a18 + 5.6, .5], [a18 + 6.3, .64], [a18 + 7.2, .52], [a18 + 7.6, .5], [a18 + 8.3, .36], [a18 + 9.4, .48], [a18 + 10.4, .55], [a18 + 11.2, .47], [a18 + 12.0, .51], [a18 + 12.6, .5]], ease);
    const pullB = pulseK(t, a16 + .6, 1.0) + pulseK(t, a16 + 2.2, .9) + pulseK(t, a18 + 6.4, 1.1), pullA = pulseK(t, a16 + 1.4, 1.0) + pulseK(t, a16 + 2.9, .8) + pulseK(t, a18 + 8.5, 1.1);
    const inhib = seg(t, a16 + 7.0, a16 + 7.4), stim = seg(t, a16 + 10.2, a16 + 10.6), nagEnd = a17 - .2;
    tugView(t, NG, lvl, { key, h: 680, w: 92, bp: NB, ap: NA, bK: 1, aK: 1, rB: 96, rA: 90, pullB: clamp(pullB), pullA: clamp(pullA),
      moodB: t > a16 + 10.4 && t < nagEnd ? 'happy' : t > a16 + 4.3 && t < a16 + 6.0 ? 'calm' : 'determined', moodA: t > a16 + 7.2 && t < a16 + 10 ? 'sad' : t > a17 + 4.6 && t < a17 + 10 ? 'determined' : 'determined', band: fade(t, a18 + 11.4, D_END + 1, .4) });
    // L16: insulin hushes the A cell (−); glucagon spurs the B cell (+)
    const P1 = curvePts([NB[0] + 40, NB[1] - 100], [NA[0] - 90, NA[1] + 30], -160, 30), P2 = curvePts([NA[0] + 20, NA[1] + 96], [NB[0] + 100, NB[1] + 20], -200, 30);
    for (let i = 0; i < 4; i++) { const f = seg(t, a16 + 5.8 + i * .3, a16 + 7.2 + i * .3); if (f > 0 && f < 1) insulin(...along(P1, ease(f)), 1.5, f * 3, key + 'n1' + i); }
    for (let i = 0; i < 4; i++) { const f = seg(t, a16 + 9.0 + i * .3, a16 + 10.4 + i * .3); if (f > 0 && f < 1) glucagon(...along(P2, ease(f)), 1.5, f * 3, key + 'n2' + i); }
    const nagK = 1 - seg(t, nagEnd - .3, nagEnd);
    K.charge('-', NA[0] + 70, NA[1] - 80, 34, inhib * nagK, Z.insDk, key + 'mi'); K.charge('+', NB[0] - 80, NB[1] - 90, 34, stim * nagK, Z.gcgDk, key + 'pl');
    if (t > a16 + 7.4 && t < a16 + 9.0) puffs(NA[0], NA[1], 90, -.6, t, a16 + 7.4, a16 + 9.0, .6, 'gcg', key + 'ga', { dist: 70, s: .9 });
    if (t > a16 + 10.6 && t < nagEnd) puffs(NB[0], NB[1], 96, 2.6, t, a16 + 10.6, nagEnd, .22, 'ins', key + 'ib', { dist: 150, s: 1.3 });
    // L17: the A cell pumps; the two up arrows ringed together
    if (t > a17 + 4.8 && t < a17 + 9.5) puffs(NA[0], NA[1], 90, 2.2, t, a17 + 4.8, a17 + 9.0, .25, 'gcg', key + 'g17', { dist: 260, s: 1.4, spread: .5 });
    arrow(1170, 900, 1170, 640, seg(t, a17 + 9.2, a17 + 9.7) * extra, Z.gcg, key + 'u1', 16); arrow(1240, 900, 1240, 640, seg(t, a17 + 9.4, a17 + 9.9) * extra, Z.adr, key + 'u2', 16);
    holdRing(1205, 770, 90, 170, fade(t, a17 + 10.4, a18 + .4, .3), Z.gold, key + 'syn', 4);
    // L18: the loop
    const LP = []; for (let i = 0; i <= 40; i++) { const an = -Math.PI * .1 + i / 40 * TAU * .92; LP.push([NG[0] + Math.cos(an) * 560, 620 + Math.sin(an) * 400]); }
    const lk = seg(t, a18 + 1.9, a18 + 5.0) * (1 - seg(t, D_END - .2, D_END));
    arrowAlong(LP, lk, Z.gold, 22, key + 'lp');
    if (t > a18 + 6.3 && t < a18 + 7.5) puffs(NB[0], NB[1], 96, -.4, t, a18 + 6.3, a18 + 7.3, .2, 'ins', key + 'i18', { dist: 160, s: 1.3 });
    if (t > a18 + 8.4 && t < a18 + 9.6) puffs(NA[0], NA[1], 90, 2.4, t, a18 + 8.4, a18 + 9.4, .2, 'gcg', key + 'g18', { dist: 160, s: 1.3 });
    holdRing(NG[0], 620, 600, 440, fade(t, a18 + 10.6, D_END + 1, .4), Z.gold2, key + 'lr', 4);
  }
  function shotD(t, lt, dur) {
    setT(t);
    const a13 = L(13), a14 = L(14), a15 = L(15), a16 = L(16), a17 = L(17), a18 = L(18);
    if (t < a14 - .3) { cam(camK(t, [[C_END, [820, 600, 1.15]], [a13 + 3.0, [820, 600, 1.15]], [a13 + 4.0, [960, 480, 1.05]], [a13 + 7.6, [960, 480, 1.05]], [a13 + 8.4, [1060, 600, 1.0]]]), t, .4); nightRoom(t, a13, 'D13'); camEnd(); }
    else if (t < a15 - .4) { const c = camK(t, [[a14 - .3, [960, 560, 1.0]], [a14 + 2.6, [960, 560, 1.0]], [a14 + 3.3, [3560, 560, .95]], [a14 + 7.6, [3560, 560, .95]], [a14 + 8.4, [3820, 640, .9]]]);
      cam(c, t, .4); if (inView(960, 560, 900)) { isletView(t, 'D14i', { night: 1, bMood: () => 'sleepy', aMood: i => i === 1 && t > a14 + .3 ? 'determined' : 'sleepy', lit: { a: a14 + 1.8 } });
        if (t > a14 + 2.0) puffs(ISL[0] + APOS[1][0], ISL[1] + APOS[1][1], 64, 0, t, a14 + 2.0, a14 + 3.4, .2, 'gcg', 'D14p', { dist: 500, life: 1.4, s: 1.6, spread: .5 }); }
      if (inView(3560, 560, 1100)) { ground(Z.nBody, t, { key: 'D14g', blob: Z.nBodyBlob, n: 6, x0: 2400, sx: 2400, from: 1750 }); nightLiver(t, a14, 'D14'); }
      speed(t, a14 + 2.6, a14 + 3.4, 'D14'); camEnd(); }
    else if (t < a16 - .4) { cam([960, 560, 1.0], t, .4); muscleView(t, a15, 'D15'); camEnd(); }
    else { cam(camK(t, [[a16 - .4, [960, 600, .95]], [a17 - .6, [960, 600, .95]], [a17 + .4, [900, 560, .88]], [a18 - .3, [900, 560, .88]], [a18 + .8, [960, 600, .86]]]), t, .4); nightBoard(t, a16, a17, a18, 'DN'); camEnd(); }
    if (t > a14 - .3) host(1760, 990, 30, t, [[a14 - .3, 'calm', { lookX: -1, lookY: -.6 }], [a14 + 2.4, 'calm', { lookX: -1, lookY: -.6 }], [a14 + 8.8, 'smug', { lookX: -1, lookY: -.6 }], [a15 + .4, 'calm', { lookX: -1, lookY: -.6 }], [a15 + 2.6, 'deadpan', { lookX: -.2, lookY: 0 }], [a15 + 7.0, 'idea', { lookX: -1, lookY: -.6 }],
      [a16 + .4, 'calm', { lookX: -1, lookY: -.6 }], [a16 + 7.6, 'wow', { lookX: -1, lookY: -.7 }], [a16 + 10.6, 'laugh', { lookX: -1, lookY: -.6 }], [a17 + 1.6, 'calm', { lookX: -1, lookY: -.7 }], [a17 + 10.6, 'wow', { lookX: -1, lookY: -.6 }], [a18 + 2.4, 'calm', { lookX: -1, lookY: -.6 }], [a18 + 11.0, 'smug', { lookX: -1, lookY: -.6 }]], {}, 'pD');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.night, Z.moon]);
    const fl = (t0) => { if (t > t0 - .3 && t < t0 + .3) flash(1 - Math.abs(t - t0) / .3, Z.nBodyBlob); };
    fl(a14 - .3); fl(a15 - .4); fl(a16 - .4);
    if (t > D_END - .3) brushWipe((t - (D_END - .3)) / .6, [Z.recap, Z.gold2]);
  }

  // ================================ R1: the recap (D_END – R1_END) ================================
  function shotR1(t, lt, dur) {
    setT(t);
    const a = L(19);
    cam([960, 560, .95], t, .4);
    ground(Z.recap, t, { key: 'R1', blob: Z.recapBlob, n: 5 });
    const bowlK = popIn(t, a + 1.3, .4), moonK = popIn(t, a + 6.4, .4);
    scaleAt(300, 430, bowlK, () => riceBowl(300, 430, .8, t, 'R1b'));
    scaleAt(1690, 640, moonK, () => { boilSeed('R1m'); paint(ellPts(1690, 640, 70, 70, 24), { wash: Z.moon, ink: PAL.ink, sw: 1.2 }); paint(ellPts(1725, 620, 58, 58, 22), { wash: Z.recap, ink: null }); });
    arrow(380, 470, 520, 660, seg(t, a + 2.0, a + 2.5), Z.gold, 'R1a1', 12); arrow(1610, 600, 1440, 440, seg(t, a + 7.0, a + 7.5), Z.gold, 'R1a2', 12);
    const lvl = kf(t, [[a, .5], [a + 1.6, .5], [a + 2.6, .66], [a + 4.0, .66], [a + 4.9, .5], [a + 6.4, .5], [a + 7.0, .34], [a + 9.2, .34], [a + 10.1, .5], [a + 11.6, .5], [a + 11.9, .45], [a + 12.2, .55], [a + 12.5, .48], [a + 12.8, .5]], ease);
    tugView(t, [960, 990], lvl, { key: 'R1t', h: 700, w: 92, bp: [620, 760], ap: [1320, 340], bK: popIn(t, a + 2.6, .4), aK: popIn(t, a + 7.6, .4), rB: 96, rA: 90, insK: t > a + 3.0 ? 1 : 0, insT: a + 3.0, gcgK: t > a + 8.2 ? 1 : 0, gcgT: a + 8.2,
      pullB: pulseK(t, a + 4.2, 1.0) + pulseK(t, a + 11.6, .5), pullA: pulseK(t, a + 9.4, 1.0) + pulseK(t, a + 12.0, .5), moodB: 'determined', moodA: 'determined', band: fade(t, a + 12.8, R1_END + 1, .4) });
    camEnd();
    host(1760, 990, 30, t, [[D_END, 'calm', { lookX: -1, lookY: -.6 }], [a + 4.6, 'happy', { lookX: -1, lookY: -.6 }], [a + 7.0, 'calm', { lookX: -.4, lookY: -.3 }], [a + 10.2, 'happy', { lookX: -1, lookY: -.6 }], [a + 12.9, 'smug', { lookX: -1, lookY: -.5 }]], {}, 'pR1');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.recap, Z.gold2]);
    if (t > R1_END - .3) brushWipe((t - (R1_END - .3)) / .6, [Z.sick, Z.imm]);
  }


  // ================================ E: when it breaks (R1_END – E_END) ================================
  function dog(x, y, s, key) {                                        // a sitting dog in profile, facing left, old-photo brown; (x, y) = the ground under its middle
    const c = Z.sepMid, dk = Z.sepDk, lt = mixCol(Z.sepMid, Z.sepia, .4), P = Q => Q.map(([u, v]) => [x + u * s, y + v * s]), sw = clamp(.85 * s, .6, 1.3);
    boilSeed('dgt' + key); paint(ribbon(P([[110, -24], [146, -36], [168, -70], [166, -118]]), 18 * s, 7 * s), { wash: dk, ink: PAL.ink, sw });            // the tail curls up behind
    boilSeed('dgl' + key); paint(P([[-50, -112], [-26, -112], [-26, -10], [-18, 0], [-54, 0], [-52, -12]]), { wash: dk, ink: PAL.ink, sw, curv: .3 });   // the far front leg
    boilSeed('dgb' + key); paint(P([[-160, -230], [-142, -242], [-110, -250], [-94, -270], [-62, -290], [-34, -284], [-22, -262], [-8, -226], [10, -190], [42, -155], [82, -122], [110, -96],
      [128, -60], [122, -20], [100, 0], [-30, 0], [-74, 0], [-80, -8], [-68, -18], [-66, -100], [-74, -140], [-88, -178], [-106, -200], [-124, -210], [-146, -214], [-160, -220]]),
      { wash: c, fill: dk, fillOp: 40, tex: .4, ink: PAL.ink, sw: sw * 1.15, curv: .45 });                                                          // head, neck, back, rump and chest in one line
    boilSeed('dgh' + key); paint(ellPts(x + 64 * s, y - 56 * s, 58 * s, 52 * s, 22, 0, -.2), { wash: mixCol(c, lt, .35), ink: PAL.ink, sw });        // the haunch
    boilSeed('dgp' + key); paint(rrPts(x - 8 * s, y - 17 * s, 66 * s, 17 * s, 8 * s), { wash: c, ink: PAL.ink, sw });                                   // the hind paw on the floor
    boilSeed('dgf' + key); inkLine(P([[-40, -112], [-37, -60], [-36, -4]]), sw, PAL.ink, 'inkfine', .4);                                           // the near front leg's back edge
    for (const u of [-70, -60]) inkLine(P([[u, -1], [u + 3, -9]]), .8, PAL.ink, 'inkfine', 0);
    boilSeed('dge' + key); paint(P([[-60, -286], [-36, -280], [-26, -244], [-36, -204], [-54, -210], [-64, -248]]), { wash: dk, ink: PAL.ink, sw, curv: .5 });   // the floppy ear
    boilSeed('dgc' + key); paint(ribbon(P([[-96, -192], [-52, -206], [-10, -224]]), 13 * s, 13 * s), { wash: mixCol(Z.red, Z.sepia, .55), ink: PAL.ink, sw: sw * .8 });   // a collar
    paint(ellPts(x - 84 * s, y - 180 * s, 7 * s, 7 * s, 10), { wash: Z.gold, ink: PAL.ink, sw: sw * .7 });
    paint(ellPts(x - 160 * s, y - 232 * s, 11 * s, 8 * s, 12), { wash: PAL.ink, ink: null });                                                       // nose
    paint(ellPts(x - 98 * s, y - 252 * s, 6 * s, 6.5 * s, 10), { wash: PAL.ink, ink: null }); paint(ellPts(x - 96 * s, y - 255 * s, 2 * s, 2 * s, 6), { wash: PAL.cream, ink: null });   // eye
    inkLine(P([[-158, -219], [-142, -216], [-128, -219]]), .9, PAL.ink, 'inkfine', .5);                                                            // mouth
  }
  function syringe(x, y, s, ang, key) {                              // (x, y) = the needle's tip
    const T = TF(x, y, ang, s); boilSeed('sy' + key);
    inkLine(T([[0, 0], [-40, 0]]), 1.6, PAL.ink, 'inkfine', 0);
    paint(T(rrPts(-140, -14, 100, 28, 6)), { wash: mixCol(Z.glass, Z.sepia, .3), ink: PAL.ink, sw: 1 }); paint(T(rrPts(-130, -9, 60, 18, 4)), { wash: mixCol(Z.insLt, Z.sepia, .3), ink: null });
    paint(T(rrPts(-178, -4, 40, 8, 3)), { wash: Z.sepDk, ink: PAL.ink, sw: .8 }); paint(T(rrPts(-186, -18, 10, 36, 3)), { wash: Z.sepDk, ink: PAL.ink, sw: .8 });
  }
  function flask(x, y, s, key, col) { boilSeed('fk' + key); paint([[x - 18 * s, y - 130 * s], [x + 18 * s, y - 130 * s], [x + 18 * s, y - 80 * s], [x + 70 * s, y], [x - 70 * s, y], [x - 18 * s, y - 80 * s]], { wash: mixCol(Z.glass, Z.sepia, .4), ink: PAL.ink, sw: 1.1, curv: .15 });
    paint([[x - 48 * s, y - 34 * s], [x + 48 * s, y - 34 * s], [x + 66 * s, y - 4 * s], [x - 66 * s, y - 4 * s]], { wash: col, ink: null }); }
  const IMM = Array.from({ length: 6 }, (_, i) => ({ a: i / 6 * TAU + .5, tgt: i + 1 }));
  function attackView(t, a) {                                         // L20: immune cells destroy the B cells; sugar can't get in; the level climbs
    isletView(t, 'E20', { bPop: i => seg(t, a + 1.2 + i * .24, a + 1.5 + i * .24), bMood: () => 'worried', aMood: () => 'sad' });
    IMM.forEach((m, i) => { const b = BPOS[m.tgt % 7], tgt = [ISL[0] + b[0] + Math.cos(m.a) * 70, ISL[1] + b[1] + Math.sin(m.a) * 70], st = [ISL[0] + Math.cos(m.a) * 760, ISL[1] + Math.sin(m.a) * 560];
      const p = lerp2(st, tgt, ease(seg(t, R1_END, a + 1.2 + i * .2))); K.cell(p[0] + 6 * wob(t, .5, i), p[1] + 5 * wob(t, .4, i), 52, Z.imm, Z.immDk, t, { key: 'E20m' + i, mood: 'angry', seed: i * 1.3, lx: (tgt[0] - st[0]) / 900, ly: (tgt[1] - st[1]) / 900 }); });
    const gone = fade(t, a + 3.3, a + 4.9, .3); if (gone > .02) { boilSeed('E20e'); const P = ellPts(ISL[0], ISL[1], 210, 190, 30); dashPath(P.concat([P[0]]), gone, Z.insDk, 'E20e', 3, 2); }
  }
  function starveView(t, a) {
    ground(Z.blood, t, { key: 'E20s', blob: Z.bloodBlob, n: 5, x0: 1950, sx: 1900, from: 1950 });
    vessel(2050, 3900, 300, 110, t, 'E20v', { ng: 10 + Math.round(16 * seg(t, a + 5, a + 8)) });
    K.cell(2600, 800, 230, Z.mus, Z.musDk, t, { key: 'E20M', mood: 'sad', rx: 1.6, ry: .72, seed: 2, nucleus: false, extras: () => { for (let i = 0; i < 9; i++) inkLine([[2300 + i * 75, 710], [2300 + i * 75, 890]], 1.3, Z.musDk, 'inkfine', 0); } });
    for (let i = 0; i < 4; i++) door(2420 + i * 120, 800 - 160, 1.6, 0, 0, 'E20d' + i);
    for (let i = 0; i < 6; i++) { const f = frac((t - a) * .6 + i / 6), x = 2380 + i * 90, y = lerp(470, 610, Math.sin(f * Math.PI)); glu(x, y, .9, 'E20b' + i, { rot: t + i }); }
    gauge(3350, 960, 600, kf(t, [[a, .55], [a + 6.0, .6], [a + 7.6, .92]], ease), 'E20G', { w: 80 });
  }
  function labView(t, a, key) {                                       // L21: the 1921 bench (dog, extract, syringe) and the 1922 ward
    const warm = ease(seg(t, a + 11.6, a + 13.6)), sep = c => mixCol(Z.sepia, c, warm);
    ground(Z.sepia, t, { key: key + 'g', blob: Z.sepiaBlob, n: 6, sx: 4200 });
    boilSeed(key + 'bn'); paint(rectPts(-300, 860, 2000, 400), { wash: Z.bench, fill: Z.benchDk, fillOp: 60, tex: .5, ink: null }); inkLine([[-300, 860], [1700, 860]], 1.3, PAL.ink, 'ink', 0);
    dog(560, 860, 1.4, key);
    flask(1240, 860, 1.2, key + 'f', mixCol(Z.panc, Z.sepia, .4));
    const sy1 = seg(t, a + 4.5, a + 5.5); if (t < a + 7.0) syringe(lerp(1180, 640, ease(sy1)), lerp(600, 690, ease(sy1)), 1.2, lerp(-.3, .2, sy1), key + 's1');
    gauge(880, 860, 440, kf(t, [[a, .88], [a + 5.4, .88], [a + 6.6, .5]], ease), key + 'G1', { w: 64 });
    K.check(880, 360, 90, seg(t, a + 6.7, a + 7.1), key + 'k1');
    // the ward, warming
    boilSeed(key + 'wl'); paint(rectPts(2000, -300, 2200, 1600), { wash: sep(Z.wall), ink: null });
    boilSeed(key + 'wd'); paint(rrPts(2420, 170, 380, 300, 12), { wash: Z.frame, ink: PAL.ink, sw: 1.1 }); paint(rectPts(2436, 186, 348, 268), { wash: sep(Z.gold2), ink: PAL.ink, sw: .9 });
    if (warm > .05) { boilSeed(key + 'su'); paint(ellPts(2610, 330, 50 * warm, 50 * warm, 18), { wash: Z.sun, ink: null }); }
    inkLine([[2610, 186], [2610, 454]], 3, Z.frameDk, 'ink', 0); inkLine([[2436, 320], [2784, 320]], 3, Z.frameDk, 'ink', 0);
    boilSeed(key + 'fl'); paint(rectPts(2000, 900, 2200, 400), { wash: sep(Z.tableDk), ink: null });
    // the bed, and the boy asleep in it: head on the pillow, neck into the blanket, one thin arm on top
    boilSeed(key + 'bd'); paint(rrPts(2560, 690, 640, 90, 16), { wash: sep(Z.bed), fill: sep(Z.bedDk), fillOp: 40, ink: PAL.ink, sw: 1.1 }); paint(rrPts(2530, 560, 40, 340, 12), { wash: sep(Z.frame), ink: PAL.ink, sw: 1.1 });
    paint(rrPts(2578, 634, 156, 64, 28), { wash: sep(Z.sheet), ink: PAL.ink, sw: 1 });
    const skin = sep(Z.neck), hair = sep('#7A5A3A');
    boilSeed(key + 'nk'); paint(ribbon([[2676, 640], [2700, 656], [2724, 668]], 30, 34), { wash: skin, ink: PAL.ink, sw: .9 });
    boilSeed(key + 'hr'); paint(ellPts(2652, 612, 46, 40, 20, 0, -.3), { wash: hair, ink: PAL.ink, sw: 1 });
    boilSeed(key + 'hd'); paint(ellPts(2668, 626, 42, 40, 20, 0, -.3), { wash: skin, fill: sep(Z.neckDk), fillOp: 25, ink: PAL.ink, sw: 1 });
    paint([[2626, 612], [2648, 586], [2690, 586], [2700, 600], [2672, 600], [2652, 612]], { wash: hair, ink: PAL.ink, sw: .8, curv: .5 });          // the fringe
    for (const [ex, ey] of [[2652, 626], [2682, 618]]) inkLine([[ex - 9, ey - 1], [ex, ey + 4], [ex + 9, ey - 2]], 1.2, PAL.ink, 'inkfine', .6);     // eyes shut
    if (warm > .3) for (const [ex, ey] of [[2646, 640], [2692, 632]]) paint(ellPts(ex, ey, 9, 6, 10), { wash: mixCol(skin, '#F08C8C', .5 * warm), ink: null });
    inkLine([[2662, 646], [2670, 649 + 2 * warm], [2679, 645]], 1, PAL.ink, 'inkfine', .6);
    boilSeed(key + 'bk'); paint([[2702, 690], [2706, 664], [2732, 640], [2800, 630], [2880, 642], [2960, 636], [3040, 650], [3100, 648], [3140, 656], [3162, 630], [3186, 640], [3200, 672], [3206, 732], [2706, 734]],
      { wash: sep(Z.sheet), fill: sep(Z.bedDk), fillOp: 30, tex: .3, ink: PAL.ink, sw: 1.1, curv: .45 });                                         // the blanket over the body, draped over the side
    paint(ribbon([[2708, 664], [2736, 643], [2800, 634]], 14, 12), { wash: mixCol(sep(Z.sheet), PAL.cream, .5), ink: PAL.ink, sw: .8 });          // its folded hem
    inkLine([[2760, 700], [2990, 704], [3180, 702]], 1, sep(Z.bedDk), 'inkfine', .5);
    paint(rrPts(3194, 642, 34, 258, 10), { wash: sep(Z.frame), ink: PAL.ink, sw: 1.1 });                                                             // the footboard
    boilSeed(key + 'ar'); paint(ribbon([[2752, 652], [2810, 664], [2884, 668]], 15, 12), { wash: skin, ink: PAL.ink, sw: .9 });                       // a thin arm on the blanket
    paint(ribbon([[2746, 650], [2790, 660]], 22, 20), { wash: sep('#B9C7DD'), ink: PAL.ink, sw: .9 }); paint(ellPts(2898, 666, 13, 9, 12), { wash: skin, ink: PAL.ink, sw: .9 });
    const sy2 = seg(t, a + 9.6, a + 10.6); if (t > a + 9.0 && t < a + 12.0) syringe(lerp(3300, 2860, ease(sy2)), lerp(520, 660, ease(sy2)), 1.2, lerp(-2.8, -2.95, sy2), key + 's2');
    gauge(3420, 900, 460, kf(t, [[a, .9], [a + 11.4, .9], [a + 13.2, .5]], ease), key + 'G2', { w: 64 });
    for (let i = 0; i < 4; i++) K.sparkle(2600 + i * 160, 520 - (i % 2) * 60, 40, seg(t, a + 12.4 + i * .2, a + 13.3 + i * .2), Z.gold2);
  }
  function resistView(t, a) {                                         // L22: insulin knocks, the cell won't listen; one in eight
    ground(Z.blood, t, { key: 'E22', blob: Z.bloodBlob, n: 6, sy: 1900 });
    vessel(-400, 2400, 250, 110, t, 'E22v', { ng: 12, items: () => { for (let i = 0; i < 6; i++) { const x = flowX(-400, 2800, 90, t, i, 7); if (inView(x, 250, 40)) insulin(x, 250 + (hash(i * 2) - .5) * 120, 1.3, t + i, 'E22i' + i); } } });
    const deaf = ease(seg(t, a + 3.8, a + 4.6));
    K.cell(900, 760, 240, Z.mus, Z.musDk, t, { key: 'E22M', mood: deaf > .5 ? 'sleepy' : 'calm', lx: deaf * 1, ly: 0, rx: 1.6, ry: .72, seed: 3, nucleus: false, extras: () => { for (let i = 0; i < 9; i++) inkLine([[600 + i * 75, 670], [600 + i * 75, 850]], 1.3, Z.musDk, 'inkfine', 0); } });
    for (let i = 0; i < 5; i++) { const x = 640 + i * 130; receptor(x, 760 - 170, 1.5, 0, (1 - deaf) * pulseK(t, a + .4 + i * .5, .6), 'E22r' + i);
      const k = frac((t - a) * .45 + i * .2); insulin(x + 4, lerp(420, 520, Math.sin(k * Math.PI)), 1.3, .3 * Math.sin(t + i), 'E22k' + i); }
    for (let i = 0; i < 3; i++) door(710 + i * 190, 760 - 168, 1.5, 0, .15 * (1 - deaf) + .1, 'E22d' + i);
    for (let i = 0; i < 9; i++) glu(560 + i * 85, 556 - (i % 2) * 34 - 30 * ease(seg(t, a + 4 + i * .2, a + 6 + i * .2)), .9, 'E22p' + i, { rot: i });
    if (inView(960, 1600, 700)) { boilSeed('E22b'); paint(rrPts(220, 1290, 1480, 520, 30), { wash: PAL.cream, washOp: 200, ink: PAL.ink, sw: 1.2 });
      for (let i = 0; i < 8; i++) { const k = popIn(t, a + 8.2 + i * .12, .3); scaleAt(330 + i * 180, 1740, k, () => gauge(330 + i * 180, 1740, 380, i === 5 ? .88 : .5 + .04 * Math.sin(i * 2.3), 'E22g' + i, { w: 60 })); }
      holdRing(330 + 5 * 180, 1560, 70, 220, fade(t, a + 10.8, E_END + 1, .3), Z.red, 'E22h', 4); }
  }
  function shotE(t, lt, dur) {
    setT(t);
    const a20 = L(20), a21 = L(21), a22 = L(22);
    let thin = 0;
    if (t < a21 - .2) { cam(camK(t, [[R1_END, [960, 560, 1.0]], [a20 + 4.4, [960, 560, 1.0]], [a20 + 5.2, [2900, 600, 1.0]]]), t, .4);
      if (inView(960, 560, 1000)) attackView(t, a20); if (inView(2900, 560, 1000)) starveView(t, a20); speed(t, a20 + 4.4, a20 + 5.2, 'E20'); camEnd();
      thin = seg(t, a20 + 7.8, a20 + 8.6); }
    else if (t < a22 - .3) { cam(camK(t, [[a21 - .2, [960, 560, 1.0]], [a21 + 7.2, [960, 560, 1.0]], [a21 + 8.2, [2900, 560, 1.0]]]), t, .4); labView(t, a21, 'E21'); camEnd(); }
    else { cam(camK(t, [[a22 - .3, [960, 560, 1.0]], [a22 + 7.8, [960, 560, 1.0]], [a22 + 8.8, [960, 1540, 1.0]]]), t, .4); resistView(t, a22); camEnd(); }
    if (t > a20 + 10.0 && t < a21 + .3) { const k = seg(t, a20 + 10.0, a20 + 12.6) * (1 - seg(t, a21 - .2, a21 + .3)); boilSeed('E20sep'); paint(rectPts(-20, -20, W + 40, H + 40), { wash: Z.sepia, washOp: 255 * k, ink: null }); }
    host(1760, 990, 30, t, [[R1_END, 'calm', { lookX: -1, lookY: -.6 }], [a20 + 1.6, 'worried', { lookX: -1, lookY: -.6 }], [a20 + 8.0, 'sad', { lookX: -1, lookY: -.4 }], [a21 + 1.0, 'calm', { lookX: -1, lookY: -.5 }], [a21 + 6.9, 'happy', { lookX: -1, lookY: -.5 }], [a21 + 8.4, 'worried', { lookX: -1, lookY: -.5 }], [a21 + 12.4, 'love', { lookX: -1, lookY: -.5 }],
      [a22 + .6, 'calm', { lookX: -1, lookY: -.6 }], [a22 + 4.4, 'worried', { lookX: -1, lookY: -.6 }], [a22 + 9.0, 'sad', { lookX: -1, lookY: -.5 }]], { sq: -.22 * thin * (1 - seg(t, a21 - .5, a21)) }, 'pE');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.sick, Z.imm]);
    const fl = (t0) => { if (t > t0 - .3 && t < t0 + .3) flash(1 - Math.abs(t - t0) / .3, PAL.cream); };
    fl(a22 - .3);
    if (t > E_END - .3) brushWipe((t - (E_END - .3)) / .6, [Z.lav, Z.trh]);
  }

  // ================================ F: the thyroid's chain of command (E_END – F_END) ================================
  function neurons(x, y, s, t, key, lit = 0) {                        // three small hypothalamic neurons in a cluster
    for (let i = 0; i < 3; i++) { const nx = x + (i - 1) * 70 * s, ny = y + (i === 1 ? -26 : 10) * s; boilSeed('nr' + key + i);
      for (let j = 0; j < 3; j++) { const an = -Math.PI / 2 + (j - 1) * .8 + (i - 1) * .3; inkLine([[nx, ny], [nx + Math.cos(an) * 56 * s, ny + Math.sin(an) * 56 * s], [nx + Math.cos(an + .4) * 76 * s, ny + Math.sin(an + .4) * 76 * s]], 2.4 * s, mixCol(Z.brainDk, Z.gold, lit * .6), 'ink', .5); }
      inkLine([[nx, ny], [nx + (1 - i) * 10 * s, ny + 60 * s]], 2.6 * s, mixCol(Z.brainDk, Z.gold, lit * .6), 'ink', 0);
      K.cell(nx, ny, 30 * s, mixCol(Z.brain, Z.gold2, lit * .5), Z.brainDk, t, { key: 'nrc' + key + i, mood: lit > .3 ? 'determined' : 'calm', seed: i * 2.1, nucleus: false }); }
  }
  function pituitary(x, y, s, lit, key, face = false) { boilSeed('pt' + key); paint(ellPts(x, y, 62 * s, 54 * s, 20), { wash: mixCol(Z.pit, Z.gold2, lit * .4), fill: Z.pitDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.2 }); paint(ellPts(x + 18 * s, y + 6 * s, 30 * s, 34 * s, 14), { wash: mixCol(Z.pit, Z.pitDk, .3), ink: null }); }
  function thyroid(x, y, s, key, o = {}) {                            // the butterfly round the windpipe; o.flap, o.swell, o.lit, o.trach
    const sw0 = 1 + .75 * (o.swell || 0), fl = 1 + .25 * (o.flap || 0), q = s * sw0;
    if (o.trach !== false) { boilSeed('tc' + key); paint(rrPts(x - 46 * s, y - 220 * s, 92 * s, 440 * s, 30 * s), { wash: Z.trach, ink: PAL.ink, sw: 1 }); for (let i = 0; i < 9; i++) inkLine([[x - 40 * s, y - 200 * s + i * 50 * s], [x + 40 * s, y - 200 * s + i * 50 * s]], 2, Z.trachDk, 'ink', 0); }
    boilSeed('ty' + key);
    paint(rrPts(x - 60 * q, y + 20 * q, 120 * q, 46 * q, 20 * q), { wash: Z.thy, fill: Z.thyDk, fillOp: 40, ink: PAL.ink, sw: 1.1 });
    for (const sd of [-1, 1]) { paint(ellPts(x + sd * 96 * q * fl, y - 10 * q, 70 * q * fl, 140 * q, 26, 0, sd * .22), { wash: Z.thy, fill: Z.thyDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.3 });
      for (let i = 0; i < 5; i++) { const fx = x + sd * (86 + (i % 2) * 34) * q * fl, fy = y - 90 * q + i * 40 * q; boilSeed('tf' + key + sd + i); paint(ellPts(fx, fy, 15 * q, 15 * q, 12), { wash: mixCol(Z.thyLt, Z.th, (o.lit || 0) * .7), ink: mixCol(Z.thyDk, PAL.ink, .3), sw: .8 }); } }
  }
  function flame(x, y, s, k, t, key) { if (k <= .02) return; const q = backOut(k) * s * (1 + .08 * Math.sin(t * 9 + key.length)); boilSeed('fm' + key);
    paint([[x, y - 40 * q], [x + 18 * q, y - 6 * q], [x + 12 * q, y + 12 * q], [x - 12 * q, y + 12 * q], [x - 18 * q, y - 6 * q]], { wash: Z.flame, ink: PAL.ink, sw: .9, curv: .6 });
    paint([[x, y - 18 * q], [x + 8 * q, y + 2 * q], [x, y + 10 * q], [x - 8 * q, y + 2 * q]], { wash: Z.flameLt, ink: null, curv: .6 }); }
  function snowRoom(t, x0, warm, key) {                               // the winter window and Pip by it (world x0 offset)
    const wall = mixCol(mixCol(Z.wall, Z.winter, .75), Z.wall, warm);
    boilSeed(key + 'w'); paint(rectPts(x0 - 1700, -400, 2900, 1900), { wash: wall, ink: null });
    const wx = x0 - 680;                                              // the window sits left of Pip
    boilSeed(key + 'win'); paint(rrPts(wx - 20, 120, 520, 420, 14), { wash: Z.frame, ink: PAL.ink, sw: 1.2 }); paint(rectPts(wx, 140, 480, 380), { wash: Z.snowSky, ink: PAL.ink, sw: .9 });
    for (let i = 0; i < 22; i++) { const sx = wx + frac(hash(i * 1.9) + t * .02) * 480, sy = 140 + frac(hash(i * 3.1) + t * .1 * (.7 + .5 * hash(i + 2))) * 380; boilSeed(key + 'sn' + i); paint(ellPts(sx + 8 * Math.sin(t + i), sy, 5, 5, 8), { wash: PAL.cream, ink: null }); }
    boilSeed(key + 'sd'); paint(rectPts(wx, 470, 480, 50), { wash: PAL.cream, ink: null });
    const fr = 1 - warm; if (fr > .02) for (let i = 0; i < 4; i++) { boilSeed(key + 'fr' + i); const cx = wx + (i % 2 ? 440 : 40), cy = i < 2 ? 180 : 480; paint(ellPts(cx, cy, 60 * fr, 46 * fr, 16), { wash: Z.frost, washOp: 210, ink: null }); }
    inkLine([[wx + 240, 140], [wx + 240, 520]], 4, Z.frameDk, 'ink', 0); inkLine([[wx, 330], [wx + 480, 330]], 4, Z.frameDk, 'ink', 0);
    boilSeed(key + 'fl'); paint(rectPts(x0 - 1700, 880, 2900, 700), { wash: mixCol(Z.tableDk, Z.winter, .3 * (1 - warm)), fill: Z.tableDk, fillOp: 50, tex: .4, ink: null }); inkLine([[x0 - 1700, 880], [x0 + 1200, 880]], 1.3, PAL.ink, 'ink', 0);
  }
  const VX = 960, HYP = [960, 560], PIT = [960, 840], THY = [960, 2020];
  function axisView(t, key, o = {}) {                                 // the vertical chain: brain → hypothalamus → stalk → pituitary → vessel → neck → thyroid
    ground(Z.brainBg, t, { key: key + 'g', blob: Z.lavBlob, n: 8, sy: 2500, y0: -200 });
    brainIcon(960, 280, 3.0, key + 'br', { stem: false });
    neurons(HYP[0], HYP[1], 1, t, key + 'n', o.hypLit || 0);
    boilSeed(key + 'st'); paint(ribbon([[960, 610], [962, 700], [960, 770]], 30, 26), { wash: Z.plasma, ink: PAL.ink, sw: 1 });
    pituitary(PIT[0], PIT[1], 1.3, o.pitLit || 0, key);
    boilSeed(key + 'vs'); paint(ribbon([[1000, 900], [1080, 1200], [1060, 1600], [1040, 1880]], 40, 40), { wash: Z.plasma, ink: PAL.ink, sw: 1 });
    boilSeed(key + 'nk'); paint(rrPts(560, 1650, 800, 900, 120), { wash: mixCol(Z.neck, Z.brainBg, .2), fill: Z.neckDk, fillOp: 30, tex: .3, ink: PAL.ink, sw: 1.2 });
    thyroid(THY[0], THY[1], 1.0, key, { flap: o.flap || 0, lit: o.thyLit || 0 });
  }
  function bodyGrid(t, a, key) {                                      // L26: thyroid hormone reaches nearly every cell: they glow and warm
    ground(Z.lav, t, { key: key + 'g', blob: Z.lavBlob, n: 5, x0: 3000, sx: 1920 });
    const kinds = [[Z.mus, Z.musDk, 1.5], [Z.liver, Z.liverDk, 1], [Z.fat, Z.fatDk, 1], [Z.cell, Z.cellDk, 1], [Z.brain, Z.brainDk, 1], [Z.bc, Z.bcDk, 1]];
    kinds.forEach(([c, d, rx], i) => { const x = 3000 + 420 + (i % 3) * 540, y = 380 + Math.floor(i / 3) * 400, hit = a + 4.5 + i * .3;
      const f = seg(t, hit - 1.0, hit); if (f > 0 && f < 1) thyroxine(lerp(3000 - 40, x - 60, ease(f)), lerp(560, y - 40, ease(f)), 1.6, f * 4, key + 'tm' + i);
      K.cell(x, y, 110, c, d, t, { key: key + 'c' + i, mood: t > hit + 2.5 ? 'happy' : 'calm', rx, ry: rx > 1 ? .75 : 1, seed: i * 1.7, nucleus: i !== 0 });
      ring(x, y, 130 * rx, 120, seg(t, hit, hit + 1.0), Z.th, key + 'r' + i, 5);
      flame(x + 90 * rx, y - 90, 1.2, seg(t, a + 7.0 + i * .15, a + 7.4 + i * .15), t, key + 'f' + i); });
  }
  const TIER = [[760, 170], [760, 500], [760, 850]];
  function tierIcons(t, key, k, o = {}) {                             // the three tiers as icons (pop k[i])
    scaleAt(TIER[0][0], TIER[0][1], k[0], () => neurons(TIER[0][0], TIER[0][1] + 10, 1.25, t, key + 'h', o.lit0 || 0));
    scaleAt(TIER[1][0], TIER[1][1], k[1], () => pituitary(TIER[1][0], TIER[1][1], 1.55, o.lit1 || 0, key + 'p'));
    scaleAt(TIER[2][0], TIER[2][1], k[2], () => thyroid(TIER[2][0], TIER[2][1], .78, key + 't', { trach: false, swell: o.swell || 0, lit: o.lit2 || 0 }));
  }
  function tiersView(t, a27, a28, a29, key) {                         // L27–L29: the tiers, amplification, the brake, iodine
    ground(Z.lav, t, { key: key + 'g', blob: Z.lavBlob, n: 6 });
    const swell = ease(seg(t, a29 + 9.2, a29 + 11.3));
    tierIcons(t, key, [popIn(t, a27 - .2), popIn(t, a27 + 1.0), popIn(t, a27 + 2.0)], { lit0: pulseK(t, a27 + 3.2, 1), lit1: pulseK(t, a27 + 4.0, 1), lit2: pulseK(t, a27 + 4.8, 1), swell });
    const brake = seg(t, a28 + 7.6, a28 + 9.8) * (1 - seg(t, a29 + 6.6, a29 + 8.6)), flood = seg(t, a29 + 6.9, a29 + 8.8);
    arrow(760, 280, 760, 400, seg(t, a27 + 3.0, a27 + 3.6), Z.trh, key + 'd1', 18 * (1 - .45 * brake));
    arrow(760, 600, 760, 720, seg(t, a27 + 3.8, a27 + 4.4), Z.tsh, key + 'd2', 18 * (1 - .45 * brake) * (1 + .5 * flood));
    // the counts: 3 TRH → 9 TSH → many hormones (fewer under the brake; TSH floods without it)
    const amp = seg(t, a27 + 6.4, a27 + 9.0);
    for (let i = 0; i < 3; i++) { const k = popIn(t, a27 + 6.4 + i * .1, .3) * (i < 3 - 2 * brake ? 1 : 1 - brake); trh(900 + i * 56, 330, 1.8 * k, 0, key + 'c1' + i); }
    for (let i = 0; i < 18; i++) { const base = i < 9, k = base ? popIn(t, a27 + 7.2 + i * .06, .3) * (i < 9 - 6 * brake ? 1 : 1 - brake) : popIn(t, a29 + 7.0 + (i - 9) * .15, .3); tsh(900 + (i % 6) * 58, 610 + Math.floor(i / 6) * 52, 1.4 * k, 0, key + 'c2' + i); }
    const many = 27, slow = seg(t, a28 + 10.2, a28 + 11.8), empty = t > a29 + 3.6, nT = Math.round(many * (1 - .6 * slow));
    for (let i = 0; i < many; i++) { const k = popIn(t, a27 + 8.0 + i * .03, .3) * (i < nT ? 1 : 0); if (k <= .02) continue; const an = Math.PI * (.1 + .8 * (i % 9) / 8), r = 150 + Math.floor(i / 9) * 46;
      thyroxine(760 + Math.cos(an) * r * 1.6, 850 + Math.sin(an) * r * .62 + 50, 1.0 * k, an, key + 'c3' + i, { empty }); }
    // the dial (finer control)
    const dk = popIn(t, a27 + 9.2, .4) * (1 - seg(t, a29 + 10.4, a29 + 10.9)); scaleAt(1480, 520, dk, () => { boilSeed(key + 'dl'); paint(ellPts(1480, 520, 90, 90, 28), { wash: PAL.cream, ink: PAL.ink, sw: 1.3 }); for (let i = 0; i < 24; i++) { const an = -Math.PI * .8 + i / 23 * Math.PI * 1.6 - Math.PI / 2; inkLine([[1480 + Math.cos(an) * 72, 520 + Math.sin(an) * 72], [1480 + Math.cos(an) * (i % 6 ? 80 : 86), 520 + Math.sin(an) * (i % 6 ? 80 : 86)]], 1.2, PAL.ink, 'inkfine', 0); }
      const pa = -Math.PI / 2 + .12 * Math.sin((t - a27 - 9.4) * 2) * (t > a27 + 9.4); inkLine([[1480, 520], [1480 + Math.cos(pa) * 64, 520 + Math.sin(pa) * 64]], 4, Z.red, 'ink', 0); paint(ellPts(1480, 520, 12, 12, 10), { wash: Z.frame, ink: PAL.ink, sw: .8 }); });
    // L28: the brake: arrows back up with − discs
    const fb = seg(t, a28 + 2.9, a28 + 4.6) * (1 - seg(t, a29 + 5.0, a29 + 6.4)), fb2 = seg(t, a28 + 3.8, a28 + 5.6) * (1 - seg(t, a29 + 5.0, a29 + 6.4));
    const R1p = curvePts([600, 820], [620, 560], -120, 24), R2p = curvePts([560, 860], [600, 230], -260, 30);
    arrowAlong(R1p, fb, Z.iodLt, 13, key + 'f1'); arrowAlong(R2p, fb2, Z.iodLt, 13, key + 'f2');
    const drop = seg(t, a29 + 5.0, a29 + 6.4);
    K.charge('-', 560, 600 + 120 * easeIn(drop), 54, seg(t, a28 + 5.0, a28 + 5.4) * (1 - drop), Z.iod, key + 'm1'); K.charge('-', 470, 280 + 160 * easeIn(drop), 54, seg(t, a28 + 6.0, a28 + 6.4) * (1 - drop), Z.iod, key + 'm2');
    holdRing(680, 540, 330, 470, fade(t, a28 + 12.2, a29 - .2, .3), Z.gold, key + 'lr', 4);
    // L29: iodine runs dry; the neck swells
    const trick = 1 - seg(t, a29 + 2.8, a29 + 3.6);
    if (t > a29 + 1.8) for (let i = 0; i < 8; i++) { const f = frac((t - a29) * .7 + i / 8); if (f > trick) continue; boilSeed(key + 'id' + i); paint(ellPts(lerp(200, 640, f), 860 + 30 * Math.sin(f * 6 + i), 7, 7, 8), { wash: Z.iod, ink: null }); }
    const nk = popIn(t, a29 + 11.0, .5); scaleAt(1430, 600, nk, () => neckView(1430, 600, .9, seg(t, a29 + 11.2, a29 + 12.8), key));
  }
  function neckView(x, y, s, swell, key) {                            // a person from the chest up, front view; the goitre swells at the front of the lower neck
    const c = mixCol(Z.neck, Z.lav, .18), dk = Z.neckDk, hair = mixCol('#6E4E3A', Z.lav, .15), shirt = mixCol(Z.bowl, PAL.cream, .35), P = Q => Q.map(([u, v]) => [x + u * s, y + v * s]), sw = clamp(1.3 * s, .8, 1.4);
    const HY = 95, H = Q => P(Q.map(([u, v]) => [u, v + HY]));                                                                                       // the head sits low: a short neck
    boilSeed('nkn' + key); paint(P([[-64, -140], [64, -140], [70, 50], [86, 118], [0, 204], [-86, 118], [-70, 50]]), { wash: c, fill: dk, fillOp: 30, tex: .3, ink: PAL.ink, sw, curv: .3 });   // the neck
    inkLine(P([[-40, 60], [-30, 96]]), .9, dk, 'inkfine', .4); inkLine(P([[40, 60], [30, 96]]), .9, dk, 'inkfine', .4);
    boilSeed('nks' + key); paint(P([[-86, 112], [-176, 138], [-244, 186], [-272, 280], [-284, 660], [284, 660], [272, 280], [244, 186], [176, 138], [86, 112], [0, 200]]),
      { wash: shirt, fill: Z.bowlDk, fillOp: 30, tex: .3, ink: PAL.ink, sw, curv: .35 });                                                            // the shirt, a V at the neck, off the frame's foot
    inkLine(P([[-190, 300], [-200, 640]]), 1, Z.bowlDk, 'inkfine', .3); inkLine(P([[190, 300], [200, 640]]), 1, Z.bowlDk, 'inkfine', .3);
    for (const sd of [-1, 1]) { boilSeed('nke' + key + sd); paint(ellPts(x + sd * 110 * s, y + (HY - 236) * s, 18 * s, 30 * s, 12), { wash: c, ink: PAL.ink, sw }); }   // ears
    boilSeed('nkh' + key); paint(ellPts(x, y + (HY - 250) * s, 112 * s, 128 * s, 32), { wash: c, fill: dk, fillOp: 20, tex: .3, ink: PAL.ink, sw });     // the head
    boilSeed('nkr' + key); paint(H([[-120, -236], [-118, -312], [-70, -372], [0, -390], [76, -368], [120, -306], [118, -236], [100, -290], [52, -318], [10, -300], [-34, -322], [-92, -296]]),
      { wash: hair, ink: PAL.ink, sw, curv: .5 });                                                                                                 // hair
    for (const sd of [-1, 1]) { paint(ellPts(x + sd * 40 * s, y + (HY - 238) * s, 9 * s, 11 * s, 10), { wash: PAL.ink, ink: null }); paint(ellPts(x + sd * 37 * s, y + (HY - 242) * s, 3 * s, 3 * s, 6), { wash: PAL.cream, ink: null });
      inkLine(H([[sd * 22, -278 - 8 * swell], [sd * 58, -270]]), 1.6, PAL.ink, 'ink', 0); }                                                        // eyes; the brows rise in the middle (worried) as it grows
    inkLine(H([[-20, -176], [-6, -181], [8, -176], [20, -180]]), 1.2, PAL.ink, 'inkfine', .5);                                                    // mouth
    const g = ease(swell); if (g < .03) return;
    const RX = (28 + 96 * g) * s, RY = (18 + 64 * g) * s, cy = y + 60 * s, N = (4 + 12 * g) * s, G = [];
    for (let i = 0; i < 36; i++) { const th = i / 36 * TAU, cs = Math.cos(th), sn = Math.sin(th); G.push([x + RX * cs, cy + RY * sn + (sn < 0 ? N : .35 * N) * Math.exp(-Math.pow(cs / .32, 2))]); }
    boilSeed('nkg' + key); paint(G, { wash: mixCol(c, Z.thy, .14), fill: dk, fillOp: 45, tex: .3, ink: PAL.ink, sw, curv: .5 });                 // the goitre: two lobes and the bridge, under the skin
    for (const sd of [-1, 1]) { paint(ellPts(x + sd * RX * .5, cy + RY * .42, RX * .34, RY * .32, 14), { wash: mixCol(c, dk, .45), ink: null });   // shade under each lobe
      paint(ellPts(x + sd * RX * .44, cy - RY * .3, RX * .2, RY * .2, 12), { wash: mixCol(c, PAL.cream, .55), ink: null }); }
  }
  function shotF(t, lt, dur) {
    setT(t);
    const a23 = L(23), a24 = L(24), a25 = L(25), a26 = L(26), a27 = L(27);
    let pipW = null;
    if (t < a24 - .3) { const c = camK(t, [[E_END, [960, 560, 1.0]], [a23 + 5.6, [960, 560, 1.0]], [a23 + 6.4, [3700, 560, 1.0]], [a23 + 9.6, [3700, 560, 1.0]], [a23 + 11.6, [4260, 380, 2.6]]]);
      cam(c, t, .4);
      if (inView(960, 560, 1000)) { ground(Z.lav, t, { key: 'F23g', blob: Z.lavBlob, n: 5 });
        scaleAt(330, 420, popIn(t, a23 - .3), () => { bcell(280, 420, 84, t, 'F23b1'); bcell(400, 470, 84, t, 'F23b2'); acell(330, 320, 74, t, 'F23a'); });
        arrow(470, 520, 590, 640, seg(t, a23 + .6, a23 + 1.1), Z.gold, 'F23a1', 16); scaleAt(680, 900, popIn(t, a23 + 1.0), () => gauge(680, 900, 520, .5, 'F23G', { w: 76 }));
        scaleAt(960, 230, popIn(t, a23 + 3.0), () => brainIcon(960, 230, .85, 'F23br', { stem: false })); arrow(1060, 320, 1170, 420, seg(t, a23 + 3.6, a23 + 4.0), Z.trh, 'F23s1', 15);
        scaleAt(1250, 490, popIn(t, a23 + 3.8), () => pituitary(1250, 490, 1.15, 0, 'F23p')); arrow(1330, 560, 1440, 660, seg(t, a23 + 4.3, a23 + 4.7), Z.tsh, 'F23s2', 15);
        scaleAt(1530, 770, popIn(t, a23 + 4.5), () => thyroid(1530, 770, .62, 'F23t', { trach: false })); }
      if (inView(3700, 560, 1100)) { snowRoom(t, 3600, 0, 'F23w');
        const shiv = t < a26 ? 1 : 0; const o = K.act(t, [[a23 + 5.6, 'worried', { lookX: 1, lookY: -.4 }], [a23 + 8.6, 'worried', { lookX: .3, lookY: -.9 }]]);
        pipW = [3440, 880]; pip(pipW[0] + 3 * Math.sin(t * 40) * shiv, pipW[1], 60, { ...o, rot: .03 * Math.sin(t * 37), armF: { at: [1.2, -2.0] }, armB: { at: [-1.0, -2.0] }, armsFront: true, key: 'pF23' });
        for (let i = 0; i < 3; i++) { boilSeed('F23sh' + i); const j = 6 * Math.sin(t * 30 + i); inkLine([[pipW[0] + 150 + i * 14 + j, 660 + i * 56], [pipW[0] + 176 + i * 14 + j, 676 + i * 56]], 2.6, '#8FB2D0', 'ink', 0); }
        const head = [pipW[0] + 10, pipW[1] - 300];
        const Ls = lens(4260, 380, 230, head, seg(t, a23 + 8.8, a23 + 9.5), Z.brainBg, 'F23l');
        if (Ls && Ls.q > .9) { brainIcon(Ls.x, Ls.y - 20, 1.3, 'F23lb', { stem: true }); ring(Ls.x + 26, Ls.y + 62, 40, 30, frac((t - a23) * .9), Z.gold, 'F23hr', 4); boilSeed('F23hd'); paint(ellPts(Ls.x + 26, Ls.y + 62, 24, 18, 12), { wash: Z.gold2, ink: PAL.ink, sw: .8 }); } }
      speed(t, a23 + 5.6, a23 + 6.4, 'F23'); camEnd(); }
    else if (t < a26 + 4.3) { const c = camK(t, [[a24 - .3, [960, 560, 1.0]], [a24 + 6.0, [960, 560, 1.0]], [a24 + 7.6, [960, 700, 1.0]], [a25 + 4.9, [960, 760, 1.0]], [a25 + 7.0, [960, 1900, 1.0]]]);
      cam(c, t, .4);
      axisView(t, 'F24', { hypLit: seg(t, a24 - .2, a24 + 1.0), pitLit: seg(t, a24 + 8.8, a24 + 9.6), flap: pulseK(t, a25 + 7.6, .9), thyLit: seg(t, a26 + .2, a26 + 1.4) });
      // TRH down the stalk, TSH down the vessel, the hormone out of the thyroid
      for (let i = 0; i < 6; i++) { const f = seg(t, a24 + .6 + i * .35, a24 + 8.6 + i * .2); if (f <= 0 || f >= 1) continue; const p = f < .4 ? lerp2([HYP[0] + (i % 3 - 1) * 70, HYP[1] + 40], [960, 610], ease(f / .4)) : lerp2([960, 610], [960, 790], ease((f - .4) / .6)); trh(p[0], p[1], 1.4, f * 3, 'F24t' + i); }
      const VP = [[1000, 900], [1080, 1200], [1060, 1600], [1040, 1880], [1000, 1960]];
      for (let i = 0; i < 12; i++) { const f = seg(t, a25 + .3 + i * .22, a25 + 7.2 + i * .1); if (f <= 0 || f >= 1) continue; const p = along(VP, ease(f)); tsh(p[0] + (i % 3 - 1) * 16, p[1], 1.5, f * 4 + i, 'F25t' + i); }
      if (t > a26 + .5) { puffs(THY[0] - 120, THY[1] - 40, 80, -2.3, t, a26 + .6, a26 + 4.3, .09, 'th', 'F26a', { dist: 360, s: 1.6, spread: 1.4 }); puffs(THY[0] + 120, THY[1] - 40, 80, -.8, t, a26 + .7, a26 + 4.3, .09, 'th', 'F26b', { dist: 360, s: 1.6, spread: 1.4 }); }
      camEnd(); }
    else if (t < a26 + 8.2) { cam([3960, 560, 1.0], t, .4); bodyGrid(t, a26, 'F26g'); camEnd(); }
    else if (t < a27 - .3) { cam([3700, 560, 1.0], t, .4); snowRoom(t, 3600, ease(seg(t, a26 + 8.2, a26 + 9.6)), 'F26w');
      const o = K.act(t, [[a26 + 8.2, 'happy', { lookX: 1, lookY: -.3, blush: 1 }], [a26 + 9.6, 'calm', { lookX: .6, lookY: -.9 }], [a26 + 10.6, 'wow', { lookX: .6, lookY: -.9 }]]); pipW = [3440, 880]; pip(pipW[0], pipW[1], 60, { ...o, key: 'pF26' });
      const ck = seg(t, a26 + 9.4, a26 + 10.0); cloud(4120, 330, 250, 170, ck, [pipW[0] + 60, pipW[1] - 330], 'F26c');
      if (ck > .9) { const gr = ease(seg(t, a26 + 9.8, a26 + 11.6)); boilSeed('F26n'); const NX = 4120; K.cell(NX, 340, 34, Z.brain, Z.brainDk, t, { key: 'F26nc', mood: 'happy', nucleus: false });
        for (let j = 0; j < 6; j++) { const an = j / 6 * TAU, l = 40 + 110 * gr; inkLine([[NX + Math.cos(an) * 30, 340 + Math.sin(an) * 30], [NX + Math.cos(an) * l, 340 + Math.sin(an) * l * .7]], 3, Z.brainDk, 'ink', 0);
          if (gr > .5) inkLine([[NX + Math.cos(an) * l * .7, 340 + Math.sin(an) * l * .49], [NX + Math.cos(an + .5) * l * 1.0, 340 + Math.sin(an + .5) * l * .7]], 2, Z.brainDk, 'ink', 0); } }
      camEnd(); }
    else { cam([960, 560, .95], t, .4); tiersView(t, a27, L(28), L(29), 'FT'); camEnd(); }
    if (!pipW) host(1760, 990, 30, t, [[E_END, 'calm', { lookX: -1, lookY: -.6 }], [a24 + 1.0, 'calm', { lookX: -1, lookY: -.6 }], [a24 + 9.2, 'wow', { lookX: -1, lookY: -.6 }], [a25 + 7.8, 'laugh', { lookX: -1, lookY: -.6 }], [a26 + 1.2, 'wow', { lookX: -1, lookY: -.6 }], [a26 + 5.0, 'happy', { lookX: -1, lookY: -.6 }],
      [a27 + .4, 'calm', { lookX: -1, lookY: -.6 }], [a27 + 7.0, 'wow', { lookX: -1, lookY: -.6 }], [a27 + 9.4, 'idea', { lookX: -1, lookY: -.6 }]], {}, 'pF');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.lav, Z.trh]);
    const fl = (t0) => { if (t > t0 - .3 && t < t0 + .3) flash(1 - Math.abs(t - t0) / .3, PAL.cream); };
    fl(a24 - .3); fl(a26 + 4.3); fl(a26 + 8.2); fl(a27 - .3);
  }

  // ================================ G: the brake, iodine, the two spoons (F_END – G_END) ================================
  function balance(x, y, tilt, key) {                                 // a small balance on the table; returns the two pans' tops
    boilSeed('bl' + key);
    paint(rrPts(x - 80, y - 20, 160, 20, 6), { wash: Z.frameDk, ink: PAL.ink, sw: 1 }); paint(rrPts(x - 10, y - 300, 20, 285, 6), { wash: Z.frame, ink: PAL.ink, sw: 1 });
    const c = Math.cos(tilt), sn = Math.sin(tilt), hw = 260, L0 = [x - hw * c, y - 300 - hw * sn], R0 = [x + hw * c, y - 300 + hw * sn];
    inkLine([L0, R0], 7, Z.frameDk, 'ink', 0); paint(ellPts(x, y - 300, 16, 16, 12), { wash: Z.gold, ink: PAL.ink, sw: .9 });
    const pans = [L0, R0].map(([px, py], i) => { inkLine([[px, py], [px - 70, py + 150]], 1.2, PAL.ink, 'inkfine', 0); inkLine([[px, py], [px + 70, py + 150]], 1.2, PAL.ink, 'inkfine', 0);
      boilSeed('blp' + key + i); paint([[px - 100, py + 150], [px + 100, py + 150], [px + 70, py + 180], [px - 70, py + 180]], { wash: '#D9DEE6', ink: PAL.ink, sw: 1, curv: .4 }); return [px, py + 150]; });
    return pans;
  }
  function shaker(x, y, ang, key) { push(); translate(x, y); rotate(ang); boilSeed('sk' + key); paint(rrPts(-40, -60, 80, 120, 18), { wash: Z.shaker, fill: Z.shakerDk, fillOp: 40, ink: PAL.ink, sw: 1.1 }); paint(rrPts(-34, -86, 68, 30, 10), { wash: '#C9CED6', ink: PAL.ink, sw: 1 }); for (let i = 0; i < 3; i++) paint(ellPts(-14 + i * 14, -78, 3, 3, 6), { wash: PAL.ink, ink: null }); pop(); }
  function shotG(t, lt, dur) {
    setT(t);
    const a28 = L(28), a29 = L(29), a30 = L(30);
    let pipW = false;
    if (t < a30 - .3) { cam([960, 560, .95], t, .4); tiersView(t, L(27), a28, a29, 'FT');
      // L29: one hormone up close, its four iodines ringed, then (no iodine) it comes out bare
      const Ls = lens(1330, 470, 250, [760, 993], fade(t, a29 - .2, a29 + 3.4, .45), PAL.cream, 'G29l');
      if (Ls && Ls.q > .9) { const bare = t > a29 + 2.9; thyroxine(Ls.x, Ls.y, 6, 0, 'G29T', { empty: bare });
        if (bare) K.burst(Ls.x, Ls.y, 160, seg(t, a29 + 2.9, a29 + 3.3), Z.iodLt, 'G29b');
        else for (let i = 0; i < 4; i++) ring(Ls.x + [-90, -90, 90, 90][i], Ls.y + [-90, 90, -90, 90][i], 44, 44, seg(t, a29 + .5 + i * .3, a29 + 1.2 + i * .3), Z.iod, 'G29r' + i, 4); }
      camEnd(); }
    else { cam(camK(t, [[a30 - .3, [1000, 600, 1.05]], [a30 + 3.0, [1000, 600, 1.05]], [a30 + 3.8, [1200, 640, 1.3]], [a30 + 9.6, [1200, 640, 1.3]], [a30 + 11.0, [1060, 580, .95]]]), t, .4);
      homeBg(t, 'G30', { gold: .5, wx: 1500 });
      const sh = seg(t, a30, a30 + 2.2), down = ease(seg(t, a30 + 2.2, a30 + 2.9)); shaker(lerp(420, 300, down), lerp(560, TB - 60, down), (2.4 * Math.sin(Math.PI * sh) * .6 + .25) * (1 - down), 'G30s');
      riceBowl(470, TB, .8, t, 'G30b', { steam: false });
      if (sh > .1 && sh < .95) for (let i = 0; i < 8; i++) { const f = frac(sh * 3 + i / 8); boilSeed('G30c' + i); paint(ellPts(462 + (i - 4) * 6, lerp(620, 770, f), 4, 4, 6), { wash: i % 3 ? PAL.cream : Z.iod, ink: null }); }
      const left = seg(t, a30 + 3.6, a30 + 4.4), right = seg(t, a30 + 7.0, a30 + 7.8), tilt = lerp(lerp(0, -.16, ease(left)), 0, ease(right)) + .015 * Math.sin(t * 3) * (1 - right);
      const pans = balance(1160, TB, tilt, 'G30');
      if (left > 0) spoon(lerp(pans[0][0] - 400, pans[0][0] - 40, ease(left)), pans[0][1] - 4 - 200 * (1 - ease(left)), .7, 'G30i', { heap: 'iod' });
      if (right > 0) spoon(lerp(pans[1][0] + 400, pans[1][0] - 40, ease(right)), pans[1][1] - 4 - 200 * (1 - ease(right)), .7, 'G30g', { heap: 'glu' });
      holdRing(1160, pans[0][1] - 60, 360, 110, fade(t, a30 + 8.2, G_END + .5, .3), Z.gold, 'G30h', 4);
      const o = K.act(t, [[a30 - .3, 'calm', { lookX: 1, lookY: -.3 }], [a30 + 5.4, 'wow', { lookX: 1, lookY: -.2 }], [a30 + 9.6, 'happy', { lookX: 1, lookY: -.3 }], [a30 + 11.2, 'love']]);
      pip(1720, TB, 52, { ...o, flip: true, key: 'pG30' }); pipW = true;
      for (let i = 0; i < 5; i++) K.sparkle(1720 + Math.cos(i * 1.3) * 160, TB - 160 + Math.sin(i * 1.3) * 140, 40, seg(t, a30 + 10.6 + i * .25, a30 + 11.6 + i * .25), Z.gold2);
      camEnd(); }
    if (!pipW) host(1760, 990, 30, t, [[F_END, 'calm', { lookX: -1, lookY: -.6 }], [a28 + 1.0, 'worried', { lookX: -1, lookY: -.6 }], [a28 + 5.6, 'calm', { lookX: -1, lookY: -.6 }], [a28 + 12.4, 'smug', { lookX: -1, lookY: -.6 }], [a29 + 3.8, 'worried', { lookX: -1, lookY: -.6 }], [a29 + 11.8, 'shock', { lookX: -1, lookY: -.4 }]], {}, 'pG');
    const fl = (t0) => { if (t > t0 - .3 && t < t0 + .3) flash(1 - Math.abs(t - t0) / .3, PAL.cream); };
    fl(a30 - .3);
    if (t > G_END - .3) brushWipe((t - (G_END - .3)) / .6, [Z.recap, Z.gold2]);
  }

  // ================================ R2: the recap (G_END – R2_END) ================================
  function shotR2(t, lt, dur) {
    setT(t);
    const a = L(31);
    cam([960, 560, .95], t, .4);
    ground(Z.recap, t, { key: 'R2', blob: Z.recapBlob, n: 5 });
    const lk = popIn(t, a + 1.2, .45);
    scaleAt(560, 560, lk, () => { const lvl = .5 - .08 * pulseK(t, a + 2.4, 1.2) + .08 * pulseK(t, a + 3.8, 1.2) - .04 * pulseK(t, a + 5.0, .8);
      tugView(t, [560, 960], lvl, { key: 'R2t', h: 640, w: 84, bp: [280, 760], ap: [860, 360], bK: 1, aK: 1, rB: 84, rA: 78, pullB: pulseK(t, a + 2.4, 1.2) + pulseK(t, a + 5.0, .8), pullA: pulseK(t, a + 3.8, 1.2), band: fade(t, a + 11.8, R2_END + 1, .4) }); });
    push(); translate(640, 0);
    tierIcons(t, 'R2i', [popIn(t, a + 6.4), popIn(t, a + 7.4), popIn(t, a + 8.4)]);
    arrow(760, 280, 760, 400, seg(t, a + 7.0, a + 7.5), Z.trh, 'R2d1', 18); arrow(760, 600, 760, 720, seg(t, a + 8.0, a + 8.5), Z.tsh, 'R2d2', 18);
    arrowAlong(curvePts([600, 820], [620, 560], -120, 24), seg(t, a + 9.4, a + 10.4), Z.iodLt, 13, 'R2f1'); arrowAlong(curvePts([560, 860], [600, 230], -260, 30), seg(t, a + 9.8, a + 10.8), Z.iodLt, 13, 'R2f2');
    K.charge('-', 560, 600, 50, seg(t, a + 10.3, a + 10.7), Z.iod, 'R2m1'); K.charge('-', 470, 280, 50, seg(t, a + 10.7, a + 11.1), Z.iod, 'R2m2');
    holdRing(680, 540, 330, 470, fade(t, a + 12.0, R2_END + 1, .4), Z.gold, 'R2lr', 4);
    pop();
    holdRing(570, 600, 400, 470, fade(t, a + 11.8, R2_END + 1, .4), Z.gold, 'R2ll', 4);
    camEnd();
    host(1780, 990, 28, t, [[G_END, 'calm', { lookX: -1, lookY: -.6 }], [a + 4.0, 'happy', { lookX: -1, lookY: -.6 }], [a + 7.0, 'calm', { lookX: -1, lookY: -.6 }], [a + 12.0, 'smug', { lookX: -1, lookY: -.5 }]], {}, 'pR2');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.recap, Z.gold2]);
    if (t > R2_END - .3) brushWipe((t - (R2_END - .3)) / .6, [Z.eve, Z.gold2]);
  }

  // ================================ H: the next evening (R2_END – end) ================================
  function shotH(t, lt, dur) {
    setT(t);
    const a = L(32);
    camBegin(880 + 5 * wob(t, .05), 600, 1.1);
    homeBg(t, 'H', { gold: 1, day: t > a + 8.4 ? 1 + 3 * ease(seg(t, a + 8.6, a + 12.6)) : -1 });
    riceBowl(BOWL[0], BOWL[1], .95, t, 'H', { fill: 1 - .3 * seg(t, R2_END, a + 2.4) });
    const eatK = t < a + 2.4 ? .5 - .5 * Math.cos(seg(t, R2_END + .2, a + 2.4) * TAU * 1.5) : 0, at = lerp2([3.4, -1.4], [1.2, -2.5], eatK);
    const mood = K.act(t, [[R2_END, 'happy', { lookX: 1, lookY: .4 }], [a + 2.6, 'calm', { lookX: -.6, lookY: -.3 }], [a + 5.8, 'happy', { lookX: 1, lookY: -.3 }], [a + 9.0, 'calm', { lookX: -1, lookY: -.6 }], [a + 12.8, 'love'], [a + 14.4, 'wave'], [DUR - 2.2, 'happy']]);
    pip(PA[0], PA[1], UA, { ...mood, ...(t < a + 2.6 ? { armF: { at } } : {}), key: 'pH' });
    if (t < a + 2.6) { const h = K.hand(PA[0], PA[1], UA, at); chopsticks(h, 'H'); }
    const lvl = .5 + .05 * pulseK(t, a + 5.4, 1.6) + .015 * Math.sin(t * 1.3);
    gauge(GA[0] - 80, GA[1], 480, lvl, 'Hg', { w: 70 });
    const lk = seg(t, a + 2.6, a + 3.2) * (1 - seg(t, a + 7.4, a + 8.0));
    const Ls = lens(330, 380, 190, [PA[0] + .3 * UA, PA[1] - 1.8 * UA], lk, Z.islet, 'Hl');
    if (Ls && Ls.q > .9) { const l2 = .5 - .07 * pulseK(t, a + 3.4, 1.0) + .07 * pulseK(t, a + 4.6, 1.0) - .04 * pulseK(t, a + 5.8, .8);
      scaleAt(Ls.x, Ls.y, .42, () => tugView(t, [Ls.x, Ls.y + 300], l2, { key: 'Ht', h: 520, w: 84, bp: [Ls.x - 260, Ls.y + 160], ap: [Ls.x + 260, Ls.y - 160], bK: 1, aK: 1, rB: 90, rA: 84, pullB: pulseK(t, a + 3.4, 1.0) + pulseK(t, a + 5.8, .8), pullA: pulseK(t, a + 4.6, 1.0), angry: fade(t, a + 3.6, a + 6.4, .3) })); }
    const head = toScreen(PA[0], PA[1] - 2.6 * UA);
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.eve, Z.gold2]);
    const io = seg(t, DUR - 2.6, DUR - .15);
    if (io > 0) { const r = kf(io, [[0, 1900], [.65, 260], [.8, 240], [1, 0]], ease); iris(head[0], head[1], r); }
  }

  // ================================ the covers ================================
  const COVER_FONT = '"HanziPen SC", "Wawati SC", "PingFang SC", sans-serif';
  const measure = (txt, size) => { const c = (measure.c ||= document.createElement('canvas').getContext('2d')); c.font = `bold ${size}px ${COVER_FONT}`; return c.measureText(txt).width; };
  function coverText(x, y, size, parts) {
    let cx = x;
    for (const [txt, col, k = 1] of parts) { const sz = size * k, w = measure(txt, sz); letter(txt, cx, y, sz, col, { screen: true, align: 'left', font: `bold ${sz}px ${COVER_FONT}`, stroke: PAL.ink }); cx += w + size * .04; }
  }
  function coverArt(o) {
    const t = .8; setT(t);
    ground(Z.eve, t, { key: 'cv', blob: Z.eveBlob, n: 5 });
    tugView(t, o.g, .5, { key: 'cvt', h: o.gh, w: o.gw, bp: o.bp, ap: o.ap, bK: 1, aK: 1, rB: o.rB, rA: o.rA, pullB: .8, pullA: .8, angry: 1, moodB: 'angry', moodA: 'angry' });
    pip(o.px, o.py, o.u, { ...pipFeel('worried', 1.3), face: 'worried', lookX: 1, lookY: -.6, armF: { at: [2.2, -2.2] }, armB: { at: [-1.6, -2.0] }, emote: null, emoteK: 0, noShadow: true, weight: 1.4, key: 'cvp' });
    const h = K.hand(o.px, o.py, o.u, [2.2, -2.2]); riceBowl(h[0] + 20 * o.u / 100, h[1] + 110 * o.u / 100, o.u / 105, t, 'cvb', { steam: true });
    flushLetters();
  }
  LOOPS.cover = t => {
    coverArt({ px: 560, py: 1050, u: 160, g: [1520, 1010], gh: 450, gw: 96, bp: [1250, 800], ap: [1790, 560], rB: 100, rA: 92 });
    coverText(960, 250, 170, [['一碗饭', Z.ins]]);
    coverText(1020, 440, 170, [['吵一架', Z.gcgDk], ['？', PAL.cream]]);
  };
  LOOPS.cover.len = 2;
  LOOPS.cover43 = t => {                                                // crop x 240..1680 afterwards
    coverArt({ px: 560, py: 1050, u: 145, g: [1440, 1010], gh: 430, gw: 84, bp: [1250, 870], ap: [1580, 640], rB: 78, rA: 72 });
    coverText(880, 230, 140, [['一碗饭', Z.ins]]);
    coverText(920, 400, 140, [['吵一架', Z.gcgDk], ['？', PAL.cream]]);
  };
  LOOPS.cover43.len = 2;

  function todo(t) { setT(t); camBegin(960, 540, 1); ground(Z.recap, t, { key: 'td' }); camEnd(); }
  // ================================ shot list ================================
  shots([[0, shotA], [A_END, shotB], [B_END, shotC], [C_END, shotD], [D_END, shotR1], [R1_END, shotE], [E_END, shotF], [F_END, shotG], [G_END, shotR2], [R2_END, shotH]]);
})();
