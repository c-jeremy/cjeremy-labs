// watermelon.js: "Pip讲无籽西瓜", 441 s. How a fruit with no seeds gets planted: chromosome variation. A cut seedless
// melon (soft white dots, a pot that won't sprout), 22 vs 33 chromosomes, structural variation (deletion, duplication,
// inversion, translocation; cri-du-chat, bar eye; translocation vs crossing over), number variation (aneuploidy, the
// chromosome set from the fruit fly, diploid/polyploid with banana/potato/wheat, haploid with the drone bee and haploid
// wheat), a recap, colchicine (the autumn crocus, the spindle that never forms, the cell that doesn't split, cold), the
// field across two years (2n → 4n, 4n ♀ × 2n ♂ → 3n seeds, the 3n vine pollinated by 2n, the chaos of three in meiosis,
// one in a thousand, empty seed coats, a new cross every year, heritable vs the auxin tomato), a recap, haploid breeding
// (anther culture → doubling → pure lines in a year or two), and back to the porch.
// See storyboards/watermelon.md. Props from mrna_kit.js (MK); Pip's slapstick from pip_toon.js (TOON).
// Every time is tied to a voice line: L(i, d) = line i's start + d seconds, so a retimed line moves its pictures.
(() => {
  const K = MK;
  const Z = {
    porch: '#F7DDC6', porchBlob: '#FBEBDC', wall: '#EFCFB0', table: '#D9A46C', tableDk: '#A8743F', tableTop: '#E8BC86',
    sky: '#CFE6F2', skyBlob: '#E6F2F8', tree: '#8DBA6A', treeDk: '#5E8C46', frame: '#C98F5A', frameDk: '#9E6A3C', sun: '#F7C64A', night: '#2D3366', moon: '#F4EBC8',
    rind: '#3E7A45', rindDk: '#2C5A33', rindLt: '#6FA95F', pith: '#EEF3D6', flesh: '#E8505A', fleshLt: '#F07A7C', fleshDk: '#C23A47', seed: '#3A2A26', dot: '#FBF1E2', dotDk: '#E6D4BC',
    pot: '#D27D52', potDk: '#A65A36', soil: '#7A5A44', metal: '#C9D1D8', metalDk: '#7E8993', handle: '#9A6A44',
    tissue: '#F6CFCB', tissueBlob: '#FBE3E0', cellW: '#F9E8E4', cellDk: '#E9B8B3', wallC: '#C9B27A', nuc: '#F1E9F5', nucDk: '#D8CAE6', env: '#9C88C9',
    s1: '#5B8FD6', s2: '#E2708C', s3: '#E8AA38', s4: '#7FB069', s5: '#9C88C9', s6: '#EE8C6E', cen: '#3B3346',
    gold: '#F0A93C', goldDk: '#C27F1E', gold2: '#FFD27A', red: '#D2413F',
    blue: '#DCE8F1', blueBlob: '#EDF3F8', panel: '#FBF7EE', panelDk: '#E7DFCB',
    b1: '#F2A38C', b2: '#F6C77B', b3: '#E9DC7A', b4: '#A9D18E', b5: '#86C5C0', b6: '#8FB3E6', b7: '#B59BE0', b8: '#E5A0C8',
    e1: '#B88A62', e2: '#8E9C6A', e3: '#C9A35A', e4: '#7E8C9E', e5: '#A57A8C',
    fly: '#D9B47A', flyDk: '#A07C46', flyEye: '#D8453F', wing: '#EAF2F6', cradle: '#E9C9A0', blanket: '#BFD8EE',
    lilac: '#E8E0F0', lilacBlob: '#F4EFF8', banana: '#F2D04E', bananaDk: '#C49F24', potato: '#C99B68', potatoDk: '#94693E', wheat: '#E2B85A', wheatDk: '#AE8530', leaf: '#8DBA6A', leafDk: '#5E8C46', stem: '#79A85A',
    bee: '#F2C245', beeDk: '#6E5A3A', comb: '#F6D88A', combDk: '#C99F43', egg: '#FBF4E6',
    recap: '#F5EEDD', recapBlob: '#FBF6EA',
    mint: '#D7ECE1', mintBlob: '#EAF6EF', crocus: '#A779C9', crocusDk: '#7A4E9E', colch: '#D9C6EE', colchDk: '#9C7CC4', cyto: '#FCE7D8', cytoDk: '#F1CDB6', fiber: '#6F9A87',
    fridge: '#EEF3F5', fridgeDk: '#B9C6CC', frost: '#E6F3FA', cold: '#7FB7E0', onion: '#E8C08E', onionDk: '#C38E58', root: '#F8F2E4', rootDk: '#D8CBAE', glass: '#E3F1F4', water: '#BFE0EA',
    field: '#B9D98C', fieldDk: '#8FBE62', soilF: '#B98A5E', soilFDk: '#8E6440', fsky: '#CDE6F4', fskyBlob: '#E5F2FA', flower: '#F6D24A', flowerDk: '#D1A422', snow: '#F4F7FA',
    sepia: '#C9A47A', tomato: '#E45A3E', tomatoDk: '#B13D27', tomatoLeaf: '#6FA04E',
    aqua: '#D3ECEE', aquaBlob: '#E7F5F6', flask: '#E8F4F6', jelly: '#F3E6B6', jellyDk: '#D8C27E',
    eve: '#F2C08A', eveBlob: '#F8D9AE', eveSky: '#F5B27A'
  };
  const SETC = [Z.s1, Z.s2, Z.s3, Z.s4, Z.s5, Z.s6];
  const ellPts = (cx, cy, rx, ry, n = 28, j = 0, rot = 0) => {          // the engine's ellPts, but rot really turns the ellipse
    if (!rot) return globalThis.ellPts(cx, cy, rx, ry, n, j); const c = Math.cos(rot), sn = Math.sin(rot);
    return globalThis.ellPts(0, 0, rx, ry, n, j).map(([x, y]) => [cx + x * c - y * sn, cy + x * sn + y * c]); };
  const L = (i, d = 0) => VO_STARTS[i - 1] + d;
  const A_END = L(4) - 1.5, B_END = L(9) - 1.6, C_END = L(15) - 1.8, R1_END = L(16) - 1.7, D_END = L(19) - 1.6,
    E_END = L(27) - 1.8, R2_END = L(28) - 1.8, F_END = L(31) - 1.8;
  const viewRect = (pad = 60) => { if (!CAM) return rectPts(-pad, -pad, W + 2 * pad, H + 2 * pad); const hw = 960 / CAM.zoom + pad, hh = 540 / CAM.zoom + pad; return rectPts(CAM.cx - hw, CAM.cy - hh, 2 * hw, 2 * hh); };
  const inView = (x, y, r = 0) => { if (!CAM) return x > -r && x < W + r && y > -r && y < H + r; const hw = 960 / CAM.zoom + r, hh = 540 / CAM.zoom + r; return Math.abs(x - CAM.cx) < hw && Math.abs(y - CAM.cy) < hh; };
  const near = (t, a, w = .3) => Math.exp(-Math.pow((t - a) / w, 2));
  const pulseK = (t, a, len = .7) => t > a && t < a + len ? Math.sin(seg(t, a, a + len) * Math.PI) : 0;
  const popIn = (t, a, len = .35) => backOut(seg(t, a, a + len));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const cam = (c, t, amt = 1) => camBegin(c[0] + 6 * amt * wob(t, .05), c[1] + 5 * amt * wob(t, .043, .3), c[2]);
  const camK = (t, keys) => kf(t, keys, ease);
  const fade = (t, a, b, len = .35) => seg(t, a, a + len) * (1 - seg(t, b - len, b));   // 0 → 1 → 0 over [a, b]

  // ---------- grounds and small painted props ----------
  function ground(col, t, o = {}) {                                  // a flat wash over the camera + soft drifting watercolour blobs
    const key = o.key || 'g', blob = o.blob || mixCol(col, PAL.cream, .5);
    boilSeed('gr' + key);
    paint(viewRect(80), { wash: col, ink: null });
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
  function holdBox(x, y, w, h, a, col = Z.gold, key = 'hb', sw = 3) {   // a rounded box outline that stays while a > 0
    if (a <= .03) return; boilSeed('hbox' + key);
    const P = rrPts(x - w / 2, y - h / 2, w, h, Math.min(w, h) * .18); inkLine(P.concat([P[0], P[1]]), sw * a, col, 'ink', .3);
  }
  function arrow(x0, y0, x1, y1, k, col, key, w = 14) {           // a painted arrow that draws itself
    if (k <= .02) return; boilSeed('arr' + key);
    const q = ease(k), ex = lerp(x0, x1, q), ey = lerp(y0, y1, q), a = Math.atan2(y1 - y0, x1 - x0), hl = w * 1.9;
    const bx = ex - Math.cos(a) * hl, by = ey - Math.sin(a) * hl;
    if (Math.hypot(bx - x0, by - y0) > 4) paint(ribbon([[x0, y0], [lerp(x0, bx, .5), lerp(y0, by, .5) + 3], [bx, by]], w * .8, w), { wash: col, ink: PAL.ink, sw: .9 });
    const nx = -Math.sin(a), ny = Math.cos(a);
    paint([[ex, ey], [bx + nx * w * 1.2, by + ny * w * 1.2], [bx - nx * w * 1.2, by - ny * w * 1.2]], { wash: col, ink: PAL.ink, sw: .9 });
  }
  function dashPath(P, k, col, key, w = 2, every = 2) {             // a dashed polyline that draws itself to k
    if (k <= .02) return; boilSeed('dp' + key);
    const n = P.length - 1, m = Math.floor(n * k);
    for (let i = 0; i < m; i += every) inkLine([P[i], P[Math.min(i + 1, n)]], w, col, 'ink', 0);
  }
  function plusMark(x, y, s, k, col, key) { if (k <= .02) return; boilSeed('pl' + key); const q = backOut(k) * s; paint(rrPts(x - q, y - q * .22, 2 * q, q * .44, q * .2), { wash: col, ink: PAL.ink, sw: .9 }); paint(rrPts(x - q * .22, y - q, q * .44, 2 * q, q * .2), { wash: col, ink: PAL.ink, sw: .9 }); }
  // a capsule (a rod with round ends) centred at (cx, cy), long axis along ang
  function capPts(cx, cy, len, w, ang, n = 7) {
    const c = Math.cos(ang), s = Math.sin(ang), h = Math.max(0, len / 2 - w / 2), r = w / 2, P = [];
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * Math.PI; P.push([h + Math.cos(a) * r, Math.sin(a) * r]); }
    for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + i / n * Math.PI; P.push([-h + Math.cos(a) * r, Math.sin(a) * r]); }
    return P.map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
  }
  // one unreplicated chromosome: a rod with a centromere pinch-dot
  function rod(x, y, len, w, ang, col, key, o = {}) {
    if (len < 2) return; boilSeed('rd' + key);
    const hi = o.hi || 0, c2 = mixCol(col, PAL.cream, .45 * hi);
    paint(capPts(x, y, len, w, ang), { wash: o.grey ? mixCol(c2, '#B8B2AA', o.grey) : c2, ink: PAL.ink, sw: o.sw ?? clamp(w / 14, .45, .9) * (1 + .6 * hi) });
    if (w > 7) { const f = (o.cf ?? .32) - .5; paint(ellPts(x + Math.cos(ang) * f * len, y + Math.sin(ang) * f * len, w * .22, w * .22, 8), { wash: Z.cen, ink: null }); }
  }
  // the watermelon's 11 kinds, by length (a set = one of each)
  const KLEN = [58, 54, 51, 48, 45, 42, 39, 36, 33, 30, 27];
  // a set as a row of 11 rods (centre cx, cy), popped in as a wave from tPop; s scales
  function setRow(cx, cy, s, col, t, tPop, key, o = {}) {
    for (let i = 0; i < 11; i++) {
      const k = tPop == null ? 1 : popIn(t, tPop + i * .045, .3); if (k <= .02) continue;
      const x = cx + (i - 5) * 20 * s + (o.jx ? (hash(i + key.length) - .5) * o.jx * s : 0), y = cy + (o.jy ? (hash(i * 3 + key.length) - .5) * o.jy * s : 0), ang = Math.PI / 2 + (hash(i * 7.1 + key.length) - .5) * (o.tilt ?? .25);
      rod(x, y, KLEN[i] * s * k, 11 * s * k, ang, col, key + i, { hi: o.hi ? o.hi(i) : 0, grey: o.grey });
    }
  }
  // rows of sets inside a nucleus (a soft lilac oval); sets = colours; pops: per-row pop times; hi(j) → highlight a row
  function nucleusSets(cx, cy, s, sets, t, o = {}) {
    const n = sets.length, gap = 74 * s, rx = (o.rx ?? 150) * s, ry = Math.max(70, (n * 74 + 40) / 2) * s;
    boilSeed('nu' + (o.key || 'n')); paint(ellPts(cx, cy, rx, ry, 30), { wash: Z.nuc, fill: Z.nucDk, fillOp: 40, tex: .3, ink: mixCol(Z.env, Z.nuc, .2), sw: 1.4 * Math.min(1, s * 1.4) });
    sets.forEach((col, j) => setRow(cx, cy + (j - (n - 1) / 2) * gap, s, col, t, o.pops ? o.pops[j] : null, (o.key || 'n') + 'r' + j, { hi: o.hi ? i => o.hi(j, i) : null, jx: 4, jy: 6 }));
  }
  // a set card: a small rounded tag in the set's tint holding a fan of 5 different rods
  function card(x, y, s, col, key, o = {}) {
    const k = o.k ?? 1; if (k <= .02) return; const q = backOut(clamp(k)) * s * 1.35;
    boilSeed('cd' + key);
    paint(rrPts(x - 52 * q, y - 38 * q, 104 * q, 76 * q, 12 * q), { wash: mixCol(col, PAL.cream, .72), ink: PAL.ink, sw: clamp(1.1 * q, .5, 1.4) });
    [46, 38, 30, 22, 12].forEach((l, i) => rod(x + (i - 2) * 17 * q, y + (23 - l / 2) * q * .9, l * q, 9 * q, Math.PI / 2 + (i - 2) * .06, col, key + 'c' + i, { sw: clamp(.7 * q, .35, .9) }));
    if (o.hi) holdBox(x, y, 116 * q, 88 * q, o.hi, Z.gold, key + 'h', 3);
  }
  // a stack of n cards (fan), colours by set index from c0
  function cards(x, y, s, n, key, o = {}) {
    const cols = o.cols || SETC, step = (o.step ?? 40) * s;
    for (let j = 0; j < n; j++) card(x + (j - (n - 1) / 2) * step * (o.dx ?? 1), y - (o.dy ?? 0) * j * s, s, cols[j % cols.length], key + j, { k: o.pops ? popIn(o.t, o.pops[j], .3) : (o.k ?? 1), hi: o.hi });
  }

  // ---------- the watermelon ----------
  function melonWhole(x, y, rx, ry, key, o = {}) {                   // lying on its side; (x, y) = its centre
    boilSeed('mw' + key);
    paint(ellPts(x, y, rx, ry, 36), { wash: Z.rindLt, fill: Z.rind, fillOp: 70, tex: .5, ink: PAL.ink, sw: 1.6 });
    for (let i = 0; i < 7; i++) { boilSeed('mws' + key + i); const fx = (i - 3) / 3.6, P = []; for (let q = 0; q <= 10; q++) { const f = q / 10, a = -Math.PI / 2 + f * Math.PI; P.push([x + fx * rx * Math.cos(a) * .95 + 6 * Math.sin(q * 1.7 + i), y + Math.sin(a) * ry * .92]); } paint(ribbon(P, 4, 13), { wash: Z.rindDk, ink: null }); }
    boilSeed('mwh' + key); paint(ellPts(x - rx * .35, y - ry * .5, rx * .22, ry * .12, 16, 0, -.3), { wash: mixCol(Z.rindLt, PAL.cream, .4), washOp: 140, ink: null });
  }
  // a half seen from its cut face: rind ring, pale band, red flesh; seeds 'black' | 'white' | null; (x, y) centre
  const DOTS = Array.from({ length: 16 }, (_, i) => { const a = i * 2.39996 + .4, r = .25 + .52 * Math.sqrt((i + .5) / 16); return [Math.cos(a) * r, Math.sin(a) * r * .92, hash(i + 9) * Math.PI]; });
  function melonFace(x, y, r, seeds, key, o = {}) {
    boilSeed('mf' + key);
    paint(ellPts(x, y, r, r * (o.sq ?? 1), 40), { wash: Z.rind, ink: PAL.ink, sw: 1.6 });
    paint(ellPts(x, y, r * .93, r * .93 * (o.sq ?? 1), 40), { wash: Z.pith, ink: null });
    paint(ellPts(x, y, r * .86, r * .86 * (o.sq ?? 1), 40), { wash: Z.flesh, fill: Z.fleshDk, fillOp: 50, tex: .4, ink: null });
    paint(ellPts(x - r * .2, y - r * .25, r * .35, r * .25, 20), { fill: Z.fleshLt, fillOp: 120, bleed: .2, tex: .3, ink: null });
    if (!seeds) return;
    DOTS.forEach(([dx, dy, a], i) => {
      if (o.skip && o.skip.includes(i)) return;
      const px = x + dx * r, py = y + dy * r * (o.sq ?? 1);
      if (seeds === 'black') paint(ellPts(px, py, r * .07, r * .042, 10, 0, a), { wash: Z.seed, ink: null });
      else paint(ellPts(px, py, r * .05, r * .032, 10, 0, a), { wash: Z.dot, ink: mixCol(Z.dotDk, Z.flesh, .3), sw: .5 });
    });
  }
  const dotAt = (x, y, r, i) => [x + DOTS[i][0] * r, y + DOTS[i][1] * r];
  // a half lying on the table, seen side-on: a dome with a thin red edge on its cut side (dir −1 cut faces left)
  function melonDome(x, y, rx, ry, dir, key) {
    boilSeed('md' + key);
    const D = []; for (let i = 0; i <= 26; i++) { const a = Math.PI / 2 + i / 26 * Math.PI; D.push([x + dir * -Math.cos(a) * rx, y + Math.sin(a) * ry]); }
    paint(D, { wash: Z.rindLt, fill: Z.rind, fillOp: 70, tex: .5, ink: PAL.ink, sw: 1.5 });
    for (let i = 0; i < 4; i++) { boilSeed('mds' + key + i); const fx = .26 + i * .22, P = []; for (let q = 0; q <= 10; q++) { const a = -Math.PI / 2 + q / 10 * Math.PI; P.push([x + dir * (fx * rx * Math.cos(a) * .95 + 4 * Math.sin(q * 1.7 + i) * Math.cos(a)), y + Math.sin(a) * ry * .92]); } paint(ribbon(P, 3, 11 - 2 * i * 0), { wash: Z.rindDk, ink: null }); }
    boilSeed('mdh' + key); paint(ellPts(x + dir * rx * .45, y - ry * .5, rx * .2, ry * .12, 16, 0, -dir * .3), { wash: mixCol(Z.rindLt, PAL.cream, .4), washOp: 140, ink: null });
    paint(ellPts(x, y, rx * .16, ry * .98, 20), { wash: Z.flesh, ink: PAL.ink, sw: 1.1 });
  }
  function knife(h, ang, key, s = 1) {                               // a kitchen knife held at h, blade along ang
    push(); translate(h[0], h[1]); rotate(ang); scale(s);
    boilSeed('kn' + key);
    paint(rrPts(-34, -9, 46, 18, 7), { wash: Z.handle, ink: PAL.ink, sw: 1 });
    paint([[10, -11], [150, -8], [168, 2], [150, 9], [10, 9]], { wash: Z.metal, fill: Z.metalDk, fillOp: 40, ink: PAL.ink, sw: 1.1 });
    pop();
  }
  function potPlant(x, y, s, key, o = {}) {                           // a little terracotta pot; (x, y) = its base centre
    boilSeed('pt' + key);
    paint([[x - 70 * s, y - 120 * s], [x + 70 * s, y - 120 * s], [x + 52 * s, y], [x - 52 * s, y]], { wash: Z.pot, fill: Z.potDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.3 });
    paint(rrPts(x - 80 * s, y - 140 * s, 160 * s, 30 * s, 6 * s), { wash: mixCol(Z.pot, PAL.cream, .15), ink: PAL.ink, sw: 1.2 });
    paint(ellPts(x, y - 140 * s, 66 * s, 10 * s, 18), { wash: Z.soil, ink: null });
  }

  // ---------- the porch (A and G) ----------
  const TABLE = 820;
  function porch(t, o = {}) {
    ground(o.eve ? Z.eve : Z.porch, t, { key: 'po', blob: o.eve ? Z.eveBlob : Z.porchBlob, n: 5 });
    const x0 = 180, y0 = 110, w = 820, h = 520, day = o.day ?? .28, f = frac(day), dn = clamp(.5 + 2.4 * Math.sin(f * TAU));
    const sky = o.eve ? mixCol(Z.night, Z.eveSky, dn) : mixCol(Z.night, Z.sky, dn);
    boilSeed('pwf'); paint(rrPts(x0 - 26, y0 - 26, w + 52, h + 52, 10), { wash: Z.frame, fill: Z.frameDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.4 });
    boilSeed('pws'); paint(rectPts(x0, y0, w, h), { wash: sky, ink: null });
    const isDay = f < .5, q = isDay ? f / .5 : (f - .5) / .5, p = arcPt([x0 + 80, y0 + h - 60], [x0 + w - 80, y0 + h - 60], h - 170, q);
    boilSeed('pwn');
    if (isDay) paint(ellPts(p[0], p[1], 40, 40, 20), { wash: o.eve ? '#F39A55' : Z.sun, ink: null });
    else { paint(ellPts(p[0], p[1], 34, 34, 20), { wash: Z.moon, ink: null }); paint(ellPts(p[0] + 15, p[1] - 8, 30, 30, 20), { wash: sky, ink: null }); }
    for (let i = 0; i < 4; i++) { boilSeed('ptr' + i); paint(ellPts(x0 + 90 + i * 210, y0 + h - 40 + 20 * hash(i), 150, 110, 18, 10), { wash: mixCol(Z.tree, sky, .25 * (1 - dn)), fill: Z.treeDk, fillOp: 60, tex: .5, ink: null }); }
    boilSeed('pwm'); paint(rectPts(x0 + w / 2 - 9, y0, 18, h), { wash: Z.frame, ink: PAL.ink, sw: .9 }); paint(rectPts(x0, y0 + h * .48 - 9, w, 18), { wash: Z.frame, ink: PAL.ink, sw: .9 });
    boilSeed('tbl'); paint(rectPts(-300, TABLE, W + 600, 600), { wash: Z.table, fill: Z.tableDk, fillOp: 60, tex: .5, ink: null });
    boilSeed('tblt'); paint(rectPts(-300, TABLE - 14, W + 600, 30), { wash: Z.tableTop, ink: PAL.ink, sw: 1.2 });
    for (let i = 0; i < 5; i++) { boilSeed('tg' + i); inkLine([[-200 + i * 520, TABLE + 60 + 30 * hash(i)], [120 + i * 520, TABLE + 70 + 30 * hash(i + 1)]], 1, Z.tableDk, 'inkfine', .4); }
  }

  // ================================ A: the porch, then into the flesh (0 – A_END) ================================
  const PX = 840, PU = 40, MX = 1130, MY = TABLE - 145, MR = 205, MRY = 145;
  function shotA(t, lt, dur) {
    K.setT(t);
    if (t < L(2, 1.9)) porchView(t);
    else if (t < L(3, 7.0)) cellsView(t);
    else scopeView(t);
    flash(near(t, L(2, 1.9), .17) * 1.1 + near(t, L(3, 7.0), .17) * 1.0, PAL.cream);
    if (lt < 1.4) iris(PX, 650, kf(lt, [[0, 0], [.25, 0], [1.4, 1900]], easeOut));
    if (t > A_END - .3) brushWipe((t - (A_END - .3)) / .6, [Z.b6, Z.blue]);
  }
  function porchView(t) {
    const a = L(1), chop = a + 1.35, flip = a + 2.3, grab = a + 4.0, plant = a + 6.6, sweep = [a + 7.6, a + 10.2], nope = a + 10.6;
    const c = camK(t, [[0, [980, 560, 1]], [a + 2.5, [980, 560, 1]], [a + 3.3, [1150, 640, 1.4]], [a + 5.7, [1150, 640, 1.4]], [a + 6.4, [760, 640, 1.3]], [L(2, -.2), [760, 640, 1.3]],
      [L(2, .3), [1250, 640, 1.6]], [L(2, 1.9), [1250, 640, 4.2]]]);
    cam(c, t, .6);
    porch(t, { day: .28 + .5 * ease(seg(t, sweep[0], sweep[1])) + (t > sweep[1] ? 0 : 0) });
    // the pot (left) and the white dot planted in it
    potPlant(430, TABLE, .9, 'pA');
    // the melon: whole → chop → two domes → the right half turns its face to us
    const sep = ease(seg(t, chop, chop + .5)), fl = popIn(t, flip, .35);
    if (t < chop) melonWhole(MX, MY, MR, MRY, 'mA');
    else {
      melonDome(MX - 16 * sep - MR * .5, MY, MR * .5, MRY, -1, 'mdl');
      if (t < flip) melonDome(MX + 40 * sep + MR * .5, MY, MR * .5, MRY, 1, 'mdr');
      else { const r = 190 * fl; melonFace(MX + 40 + MR * .5, TABLE - r * .98, r, 'white', 'mfa', { skip: t > grab + .3 ? [3] : [] }); }
      if (t < chop + .4) K.burst(MX, MY - 60, 90, seg(t, chop, chop + .4), Z.fleshLt, 'chop');
    }
    // Pip and the knife
    const mood = K.act(t, [[0, 'happy', { lookX: 1 }], [a + .5, 'strain', { lookX: 1, lookY: .3 }], [chop + .2, 'happy', { lookX: 1, lookY: .4 }], [a + 2.7, 'wow', { lookX: 1, lookY: .2 }],
      [grab + .9, 'confused', { lookX: .6, lookY: -.3 }], [a + 6.2, 'calm', { lookX: -1, lookY: .6 }], [a + 7.4, 'calm', { lookX: -1, lookY: .4 }], [nope + .1, 'confused', { lookX: -.6, lookY: -.2 }], [L(2, -.4), 'idea', { lookX: 1 }]]);
    const turned = t > a + 6.0 && t < L(2, -.3), lift = seg(t, a + .5, chop - .25), down = seg(t, chop - .25, chop);
    let o = { ...mood, flip: turned };
    if (t < a + 2.4) o = { ...o, armF: { at: [lerp(1.9, 2.3, lift) - .6 * down, lerp(-2.2, -4.8, lift) + 3.0 * down] } };
    else if (t > grab - .3 && t < a + 6.0) o = { ...o, armF: { at: [kf(t, [[grab - .3, 1.9], [grab, 3.0], [grab + .5, 1.6]], ease), kf(t, [[grab - .3, -2.4], [grab, -2.0], [grab + .5, -2.8]], ease)] } };
    else if (t > plant - .5 && t < plant + .7) o = { ...o, armF: { at: [kf(t, [[plant - .5, 1.6], [plant, 2.9], [plant + .6, 1.7]], ease), kf(t, [[plant - .5, -2.8], [plant, -1.2], [plant + .6, -2.6]], ease)] }, rot: .08 * pulseK(t, plant - .3, 1.0) };
    const px = turned ? 600 : PX;
    pip(px, TABLE, PU, { ...o, key: 'pA' });
    { const lay = ease(seg(t, a + 1.95, a + 2.35)), h = t < a + 2.4 ? K.hand(px, TABLE, PU, o.armF.at, { flip: o.flip }) : [0, 0];
      if (t < a + 2.35) knife(lerp2(h, [1000, TABLE - 8], lay), lerp(lerp(-.4, -1.35, lift) + 1.65 * down, .02, lay), 'kA', 1.4);
      else knife([1000, TABLE - 8], .02, 'kA', 1.4); }
    // the white dot: plucked from the face, squeezed in Pip's hand, then into the pot
    if (t > grab - .05 && t < plant + .2) {
      const face = [MX + 40 + MR * .5, TABLE - 190 * .98], src = dotAt(face[0], face[1], 190, 3), hand = K.hand(px, TABLE, PU, o.armF ? o.armF.at : [1.6, -2.8], { flip: o.flip });
      const fly = ease(seg(t, grab, grab + .5)), p = fly < 1 ? arcPt(src, hand, 60, fly) : hand, sq = pulseK(t, a + 4.9, .6);
      boilSeed('wd'); paint(ellPts(p[0], p[1], 15 * (1 + .6 * sq), 10 * (1 - .45 * sq), 12), { wash: Z.dot, ink: PAL.ink, sw: .8 });
    }
    if (t > plant + .2 && t < sweep[1]) { boilSeed('wd2'); paint(ellPts(430, TABLE - 128, 12, 7, 10), { wash: Z.dot, ink: PAL.ink, sw: .7 }); }
    K.cross(430, TABLE - 230, 70, seg(t, nope, nope + .35), 'xA');
    camEnd();
  }
  // L2–L3: inside the flesh: two cells, 22 and 33 (two and three sets)
  const CL = [500, 610], CR = [1420, 610], NS = 1.35;
  function melonCell(x, y, w, h, key, o = {}) {                       // a plant cell: wall + cytoplasm
    boilSeed('mc' + key);
    paint(rrPts(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 40), { wash: Z.wallC, ink: PAL.ink, sw: 1.4 });
    paint(rrPts(x - w / 2, y - h / 2, w, h, 32), { wash: Z.cellW, fill: Z.cellDk, fillOp: 40, tex: .4, ink: null });
  }
  function tissueBg(t, key) {
    ground(Z.tissue, t, { key, blob: Z.tissueBlob, n: 5 });
    for (let i = -1; i <= 3; i++) for (let j = -1; j <= 2; j++) { const x = 160 + i * 560 + (j % 2) * 200, y = 120 + j * 420; if (!inView(x, y, 300)) continue; boilSeed('tb' + key + i + j);
      paint(rrPts(x - 240, y - 180, 480, 360, 60), { wash: mixCol(Z.cellW, Z.tissue, .55), ink: mixCol(PAL.ink, Z.tissue, .55), sw: 1 }); }
  }
  function cellsView(t) {
    const a = L(2), b = L(3);
    const c = camK(t, [[a + 1.9, [960, 560, 1.25]], [a + 2.8, [960, 540, 1]], [b + .3, [960, 540, 1]], [b + 1.2, [CR[0], CR[1] - 10, 1.75]], [b + 7.0, [CR[0], CR[1] - 10, 1.85]]]);
    cam(c, t, .5);
    tissueBg(t, 'tA');
    const W2 = 780, H2 = 600;
    // left: an ordinary melon, two sets; right: the seedless one, three
    melonCell(CL[0], CL[1], W2, H2, 'cl'); melonCell(CR[0], CR[1], W2, H2, 'cr');
    nucleusSets(CL[0], CL[1] + 10, NS, [Z.s1, Z.s2], t, { key: 'nl', pops: [a + 3.0, a + 3.8] });
    const brk = seg(t, b + .9, b + 1.6), extra = popIn(t, b + 1.9, .35) * (1 - seg(t, b + 3.0, b + 3.3));
    const hiSeg = fade(t, b + 3.4, b + 4.6, .25), hiRod = fade(t, b + 4.6, b + 5.6, .25), hiRow = fade(t, b + 5.6, b + 6.9, .25);
    nucleusSets(CR[0], CR[1] + 10, NS, [Z.s1, Z.s2, Z.s3], t, { key: 'nr', pops: [a + 6.6, a + 7.2, a + 7.8], hi: (j, i) => (j === 2 ? pulseK(t, a + 9.4, 1.4) * .9 : 0) + (j === 1 && i === 2 ? hiRod : 0) + (j === 0 ? hiRow * .7 : 0) });
    const gap = 74 * NS, ry = CR[1] + 10, q = 20 * NS;
    holdBox(CR[0], ry - gap, 330, 100, hiRow, Z.gold, 'hrow', 4);
    holdBox(CR[0] - 3 * q, ry, 40, 96, hiRod, Z.gold, 'hrod', 3);
    holdRing(CR[0] - 5 * q, ry + gap - 26, 22, 20, hiSeg, Z.gold, 'hseg', 3);
    if (brk > 0 && brk < 1) { const k = Math.sin(brk * Math.PI); rod(CR[0] + 4 * q + 20 * k, ry + gap - 40 - 24 * k, 22, 15, Math.PI / 2 + .7 * k, Z.s3, 'brkp'); }
    if (extra > .02) rod(CR[0] + 5.5 * q + 10, ry - gap + 4, 54 * extra, 15 * extra, Math.PI / 2 + .2, Z.s1, 'extra', { hi: .4 });
    // the two slices that go with them, above
    const iL = popIn(t, a + 2.7, .4), iR = popIn(t, a + 6.4, .4);
    if (iL > .02) { push(); translate(CL[0], 150); scale(iL); melonFace(0, 0, 86, 'black', 'icl'); pop(); }
    if (iR > .02) { push(); translate(CR[0], 150); scale(iR); melonFace(0, 0, 86, 'white', 'icr'); pop(); }
    if (t > a + 10.8 && t < b + .6) { boilSeed('sd'); paint(ellPts(CR[0] + 170, 150, 20, 13, 12, 0, .4), { wash: Z.seed, ink: null }); K.cross(CR[0] + 170, 150, 64, seg(t, a + 11.0, a + 11.4), 'xs'); }
    camEnd();
    const hx = lerp(960, 1720, ease(seg(t, b + .2, b + 1.2)));
    host(hx, 960, 28, t, [[a + 1.9, 'wow', { lookY: -.6 }], [a + 3.4, 'calm', { lookX: -1, lookY: -.8 }], [a + 6.8, 'calm', { lookX: 1, lookY: -.8 }], [a + 9.6, 'wow', { lookX: 1, lookY: -.6 }], [b + .6, 'calm', { lookX: 1, lookY: -.7 }], [b + 5.8, 'idea', { lookX: 1, lookY: -.6 }]], {}, 'pA2');
  }
  // L3 +7: we were looking down a microscope
  const BENCH = 860;
  function microscope(x, key) {                                       // flat side view, at .8 scale
    const S = .8, T2 = (px, py) => [x + (px - x) * S, BENCH + (py - BENCH) * S];
    push(); translate(x, BENCH); scale(S); translate(-x, -BENCH);
    boilSeed('ms' + key);
    paint(rrPts(x - 100, BENCH - 30, 220, 30, 12), { wash: '#A3998A', fill: mixCol('#A3998A', PAL.ink, .3), fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(ribbon([[x + 80, BENCH - 26], [x + 112, BENCH - 140], [x + 92, BENCH - 260], [x + 40, BENCH - 320]], 46, 34), { wash: '#ECE6DA', fill: '#A3998A', fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(ellPts(x + 5, BENCH - 60, 26, 11, 14), { wash: Z.sun, ink: PAL.ink, sw: .9 });
    paint(rrPts(x - 90, BENCH - 130, 200, 18, 5), { wash: Z.metalDk, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - 28, BENCH - 300, 56, 128, 8), { wash: '#ECE6DA', fill: '#A3998A', fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(rrPts(x - 14, BENCH - 174, 28, 32, 4), { wash: Z.metal, ink: PAL.ink, sw: 1 });
    paint(ribbon([[x - 6, BENCH - 292], [x - 44, BENCH - 328], [x - 72, BENCH - 354]], 36, 30), { wash: Z.metalDk, ink: PAL.ink, sw: 1.2 });
    pop();
    return { eye: T2(x - 78, BENCH - 360) };
  }
  function scopeView(t) {
    const b = L(3);
    cam([1000, 560, 1.12], t, .4);
    ground(Z.blue, t, { key: 'sc', blob: Z.blueBlob, n: 4 });
    boilSeed('bnch'); paint(rectPts(-200, BENCH, W + 400, 400), { wash: '#C4AE90', fill: '#927C62', fillOp: 60, tex: .5, ink: null });
    boilSeed('bncht'); paint(rectPts(-200, BENCH - 12, W + 400, 26), { wash: '#D6C2A4', ink: PAL.ink, sw: 1.1 });
    const m = microscope(620, 'mA');
    // the view, in a round inset joined to the eyepiece
    const k = seg(t, b + 7.05, b + 7.6), ix = 1270, iy = 470, r = 330 * backOut(k);
    if (k > .02) {
      boilSeed('vw'); inkLine([m.eye, [ix - r * .8, iy + r * .45]], 1.4, mixCol(PAL.ink, Z.blue, .4), 'inkfine', 0);
      paint(ellPts(ix, iy, r + 12, r + 12, 40), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 });
      paint(ellPts(ix, iy, r, r, 40), { wash: Z.cellW, ink: null });
      if (k > .7) { push(); translate(ix, iy); scale(r / 330); translate(-ix, -iy); nucleusSets(ix, iy, 1.25, [Z.s1, Z.s2, Z.s3], t, { key: 'nv' }); pop(); }
    }
    const mood = K.act(t, [[b + 7.0, 'calm', { lookX: 1, lookY: -.3 }], [b + 8.2, 'wow', { lookX: 1, lookY: -.6 }], [b + 10.8, 'happy', { lookX: 1, lookY: -.5 }]]);
    pip(m.eye[0] - 70, BENCH, 36, { ...mood, armF: { at: [1.9, -3.2] }, key: 'pA3' });
  }


  // ================================ B: structural variation (A_END – B_END) ================================
  const BW = 70, BH = 58, BANDS = [Z.b1, Z.b2, Z.b3, Z.b4, Z.b5, Z.b6, Z.b7, Z.b8], EARTH = [Z.e1, Z.e2, Z.e3, Z.e4, Z.e5];
  const PAN = [[520, 290], [1400, 290], [520, 750], [1400, 750]], PW = 760, PH = 380;
  function pillPts(cx, cy, w, h, a, r) { const c = Math.cos(a), s2 = Math.sin(a); return rrPts(-w / 2, -h / 2, w, h, r).map(([x, y]) => [cx + x * c - y * s2, cy + x * s2 + y * c]); }
  // a banded chromosome: items {c, x, y, a, w, op, hi, grey}; the first and last are round-ended
  function bandsDraw(items, h, key, o = {}) {
    items.forEach((b, i) => {
      if ((b.op ?? 1) <= .02) return; boilSeed('bd' + key + i);
      const end = i === 0 || i === items.length - 1 || b.end, w = b.w ?? BW, r = end ? h * .48 : h * .2;
      const col = mixCol(mixCol(b.c, '#C9C2B8', b.grey || 0), PAL.cream, .45 * (b.hi || 0));
      paint(pillPts(b.x, b.y, w, h, b.a || 0, r), { wash: col, washOp: 255 * (b.op ?? 1), ink: PAL.ink, sw: 1.1 * (o.sw ?? 1) * (1 + .5 * (b.hi || 0)) });
    });
    if (o.cen) { boilSeed('bdc' + key); paint(ellPts(o.cen[0], o.cen[1], h * .2, h * .2, 10), { wash: Z.cen, ink: null }); }
  }
  // lay bands left to right from x0 (centre of the first) at y
  const lay = (cols, x0, y, w = BW) => cols.map((c, i) => ({ c, x: x0 + i * w, y }));
  function panelBg(x, y, key, o = {}) {
    boilSeed('pn' + key);
    paint(rrPts(x - PW / 2 + 8, y - PH / 2 + 10, PW, PH, 26), { wash: mixCol(Z.blue, PAL.ink, .08), ink: null });
    paint(rrPts(x - PW / 2, y - PH / 2, PW, PH, 26), { wash: mixCol(Z.panel, '#D8D4CE', o.grey || 0), ink: PAL.ink, sw: 1.4 });
  }
  function structPanels(t, o = {}) {
    const a4 = L(4), a5 = L(5), dim = o.dim || (() => 0);
    // 1 deletion: D falls out, E–H close up
    { const [cx, cy] = PAN[0], x0 = cx - 3.5 * BW, out = seg(t, a4 + 6.0, a4 + 6.8), close = ease(seg(t, a4 + 6.6, a4 + 7.3)), wave = i => pulseK(t, a4 + 1.8 + i * .4, .7) * .9;
      panelBg(cx, cy, 'p1', { grey: dim(0) });
      const it = lay(BANDS, x0, cy).map((b, i) => ({ ...b, hi: (o.hi0 ? o.hi0(i) : 0) + wave(i), grey: dim(0) }));
      it.forEach((b, i) => { if (i > 3) b.x -= BW * close; });
      const d = it[3]; d.x += 40 * out; d.y += 150 * easeIn(out); d.a = .8 * out; d.op = 1 - seg(t, a4 + 6.5, a4 + 6.8); d.end = 1;
      const keep = it.filter((_, i) => i !== 3); if (out < .02) keep.splice(3, 0, d);
      bandsDraw(keep, BH, 'p1', { cen: [x0 + 1.5 * BW, cy] }); if (out > .02) bandsDraw([d], BH, 'p1d');
      if (t > a4 + 5.8 && t < a4 + 6.4) K.burst(x0 + 3 * BW, cy, 60, seg(t, a4 + 5.8, a4 + 6.4), Z.red, 'brk1'); }
    // 2 duplication: a copy of C lifts, D–H make room, the copy lands after C
    { const [cx, cy] = PAN[1], x0 = cx - 4 * BW, up = ease(seg(t, a4 + 9.1, a4 + 9.6)), room = ease(seg(t, a4 + 9.4, a4 + 10.0)), land = ease(seg(t, a4 + 9.8, a4 + 10.4));
      panelBg(cx, cy, 'p2', { grey: dim(1) });
      const it = lay(BANDS, x0, cy).map((b, i) => ({ ...b, hi: o.hi1 ? o.hi1(i) : 0, grey: dim(1) })); it.forEach((b, i) => { if (i > 2) b.x += BW * room; });
      const cp = { c: BANDS[2], x: x0 + 2 * BW + BW * land, y: cy - 86 * up * (1 - land), hi: (o.hi1 ? o.hi1(2.5) : 0) + .5 * (1 - land), grey: dim(1) };
      if (up > .02) it.splice(3, 0, cp);
      bandsDraw(it, BH, 'p2', { cen: [x0 + 1.5 * BW, cy] }); }
    // 3 inversion: C–D–E lifts, turns end over end, drops back reversed
    { const [cx, cy] = PAN[2], x0 = cx - 3.5 * BW, up = ease(seg(t, a5 + .5, a5 + 1.2)) * (1 - ease(seg(t, a5 + 2.2, a5 + 2.8))), rot = Math.PI * ease(seg(t, a5 + 1.2, a5 + 2.2));
      panelBg(cx, cy, 'p3', { grey: dim(2) });
      const it = lay(BANDS, x0, cy).map((b, i) => ({ ...b, hi: o.hi2 ? o.hi2(i) : 0, grey: dim(2) })), gx = x0 + 3 * BW, gy = cy - 90 * up;
      for (const i of [2, 3, 4]) { const dx = (i - 3) * BW; it[i].x = gx + dx * Math.cos(rot); it[i].y = gy + dx * Math.sin(rot); it[i].a = rot; }
      bandsDraw(it.filter((_, i) => i < 2 || i > 4), BH, 'p3', { cen: [x0 + 1.5 * BW, cy] });
      bandsDraw([2, 3, 4].map(i => ({ ...it[i], end: up > .05 ? 1 : 0 })), BH, 'p3g'); }
    // 4 translocation: G–H of the first move onto the end of a different (non-homologous) chromosome
    { const [cx, cy] = PAN[3], x0 = cx - 3.5 * BW, y1 = cy - 70, y2 = cy + 80, x2 = cx - 3.2 * BW, mv = ease(seg(t, a5 + 5.4, a5 + 6.9)), hop = Math.sin(Math.PI * mv);
      panelBg(cx, cy, 'p4', { grey: dim(3) });
      const k2 = popIn(t, a5 + 4.4, .4);
      const c1 = lay(BANDS, x0, y1).map((b, i) => ({ ...b, hi: o.hi3 ? o.hi3(i) : 0, grey: dim(3) }));
      const moved = c1.splice(6, 2).map((b, j) => ({ ...b, x: lerp(b.x, x2 + (5 + j) * BW, mv), y: lerp(y1, y2, mv) - 90 * hop, end: mv < .98 ? (j === 1 ? 1 : 0) : (j === 1 ? 1 : 0) }));
      bandsDraw(c1, BH, 'p4a', { cen: [x0 + 1.5 * BW, y1] });
      if (k2 > .02) { const c2 = lay(EARTH, x2, y2).map((b, i) => ({ ...b, y: y2 + 30 * (1 - k2), op: Math.min(1, k2), hi: o.hi3 ? o.hi3(8 + i) : 0, grey: dim(3) }));
        if (mv > .98) bandsDraw(c2.concat(moved.map(b => ({ ...b, end: 0 }))).map((b, i, A) => ({ ...b, end: i === A.length - 1 })), BH, 'p4b', { cen: [x2 + 1.5 * BW, y2] });
        else { bandsDraw(c2, BH, 'p4b', { cen: [x2 + 1.5 * BW, y2] }); bandsDraw(moved.map((b, j) => ({ ...b, end: 1 })), BH, 'p4m'); } }
      else bandsDraw(moved, BH, 'p4m'); }
  }
  // L6: chromosome 5 loses a tip (a cradle, a cry with cat ears); the fly's X gains a band (round eye → bar)
  function cradle(x, y, t, key, rock) {
    push(); translate(x, y); rotate(.06 * Math.sin(t * 2.4) * rock);
    boilSeed('cr' + key);
    paint(ribbon([[-190, 40], [0, 70], [190, 40]], 14, 14), { wash: Z.tableDk, ink: PAL.ink, sw: 1 });
    const B = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; B.push([-160 * Math.cos(a), -10 + 70 * Math.sin(a)]); }
    paint(B.concat([[160, -20], [-160, -20]]), { wash: Z.cradle, fill: Z.tableDk, fillOp: 40, tex: .4, ink: PAL.ink, sw: 1.3 });
    paint(ellPts(-30, -26, 110, 34, 20), { wash: Z.blanket, ink: PAL.ink, sw: 1.1 });
    paint(ellPts(92, -34, 34, 30, 16), { wash: '#F6D6C2', ink: PAL.ink, sw: 1.1 });
    pop();
  }
  function cryCurve(x, y, k, key) {                                   // a rising sound curve whose tip wears two cat ears
    if (k <= .02) return; boilSeed('cc' + key);
    const P = []; for (let i = 0; i <= 18; i++) { const f = i / 18 * k; P.push([x + 26 * Math.sin(f * 14), y - f * 230]); }
    inkLine(P, 3, mixCol(PAL.ink, Z.s5, .4), 'ink', .6);
    if (k > .7) { const e = P[P.length - 1], q = backOut(seg(k, .7, 1)); for (const sd of [-1, 1]) paint([[e[0] + sd * 10 * q, e[1] - 4], [e[0] + sd * 26 * q, e[1] - 30 * q], [e[0] + sd * 32 * q, e[1] + 4]], { wash: mixCol(Z.s5, PAL.cream, .4), ink: PAL.ink, sw: .9 });
      paint(ellPts(e[0], e[1] + 6, 30 * q, 18 * q, 14), { wash: mixCol(Z.s5, PAL.cream, .4), ink: PAL.ink, sw: .9 }); }
  }
  function fly(x, y, s, t, key, o = {}) {                             // a fruit fly, side-ish view facing left; bar 0..1 narrows the eye
    push(); translate(x, y); scale(s * (o.flip ? -1 : 1), s);
    boilSeed('fl' + key);
    const flap = o.flap ? Math.sin(t * 60) : 0;
    for (const [dx, a] of [[10, -.5 - .5 * flap], [26, -.25 - .4 * flap]]) paint(ellPts(dx + 40, -38, 62, 20, 18, 0, a), { wash: Z.wing, washOp: 200, ink: mixCol(PAL.ink, Z.wing, .4), sw: .8 });
    for (let i = 0; i < 3; i++) inkLine([[-10 + i * 16, 14], [-18 + i * 20, 42], [-26 + i * 22, 52]], 1.4, PAL.ink, 'inkfine', .3);
    paint(ellPts(56, 4, 50, 30, 20), { wash: Z.fly, fill: Z.flyDk, fillOp: 40, ink: PAL.ink, sw: 1.1 });
    for (let i = 0; i < 3; i++) inkLine([[44 + i * 16, -22], [48 + i * 16, 30]], 3.5, Z.flyDk, 'ink', .3);
    paint(ellPts(0, 0, 30, 26, 18), { wash: Z.fly, ink: PAL.ink, sw: 1.1 });
    const bar = o.bar || 0;
    paint(ellPts(-34, -6, 24 * lerp(1, .32, bar), 22 * lerp(1, 1.05, bar), 18), { wash: Z.flyEye, fill: mixCol(Z.flyEye, PAL.ink, .3), fillOp: 50, ink: PAL.ink, sw: 1 });
    paint(ellPts(-38, -12, 6 * lerp(1, .4, bar), 5, 8), { wash: mixCol(Z.flyEye, PAL.cream, .6), ink: null });
    pop();
  }
  function shotB(t, lt, dur) {
    K.setT(t);
    const a4 = L(4), a5 = L(5), a6 = L(6), a7 = L(7), a8 = L(8), Y6 = 1520, Y7 = 2480;
    const c = camK(t, [[A_END, [520, 290, 2.0]], [a4 + 8.4, [520, 290, 2.0]], [a4 + 9.0, [1400, 290, 2.0]], [a5 - .3, [1400, 290, 2.0]], [a5 + .2, [520, 750, 2.0]], [a5 + 4.0, [520, 750, 2.0]], [a5 + 4.5, [1400, 750, 2.0]],
      [a5 + 7.9, [1400, 750, 2.0]], [a5 + 8.9, [960, 520, 1.0]], [a6 - .7, [960, 520, 1.0]], [a6 - .1, [960, Y6 - 20, 1.3]], [a7 - .7, [960, Y6 - 20, 1.3]], [a7 - .1, [960, Y7, 1.12]], [a8 - .8, [960, Y7, 1.12]], [a8 - .1, [960, 520, 1.0]]]);
    cam(c, t, .5);
    ground(Z.blue, t, { key: 'B', blob: Z.blueBlob, n: 8, sy: 3000 });
    const verdict = i => [a8 + 6.6, a8 + 7.1, a8 + 7.6, a8 + 9.4][i], hiOver = (i, j) => t > a8 ? pulseK(t, a8 + .5 + i * .7, .9) * (j === [3, 2.5, 3, 6.5][i] || Math.abs(j - [3, 2.5, 3, 6.5][i]) < 1.1 ? .9 : 0) : 0;
    if (inView(960, 520, 700)) structPanels(t, { dim: i => i === 3 ? .8 * seg(t, verdict(3), verdict(3) + .8) : 0, hi0: j => hiOver(0, j), hi1: j => hiOver(1, j), hi2: j => hiOver(2, j), hi3: j => hiOver(3, j) });
    if (t > a8) { K.cross(PAN[0][0] + 300, PAN[0][1] - 120, 80, seg(t, verdict(0), verdict(0) + .35), 'xb0'); K.cross(PAN[2][0] + 300, PAN[2][1] - 120, 80, seg(t, verdict(1), verdict(1) + .35), 'xb1'); K.cross(PAN[1][0] + 300, PAN[1][1] - 120, 80, seg(t, verdict(2), verdict(2) + .35), 'xb2'); }
    // L6
    if (inView(960, Y6, 600)) {
      const x5 = 520 - 2 * BW, y5 = Y6 - 230, tip = seg(t, a6 + 1.2, a6 + 2.2), cols5 = [Z.b2, Z.b4, Z.b6, Z.b3, Z.b7, Z.b1];
      const it = lay(cols5, x5, y5); const lost = it.shift(); lost.y += 160 * easeIn(tip); lost.a = 1.2 * tip; lost.op = 1 - seg(t, a6 + 1.8, a6 + 2.2); lost.end = 1;
      if (tip < .02) it.unshift({ ...lost, y: y5, a: 0, op: 1 });
      bandsDraw(it, 46, 'c5', { cen: [x5 + 1.5 * BW, y5] }); if (tip > .02) bandsDraw([lost], 46, 'c5l');
      cradle(520, Y6 + 170, t, 'cr', seg(t, a6 + 2.8, a6 + 3.4));
      cryCurve(640, Y6 + 100, ease(seg(t, a6 + 3.0, a6 + 4.4)) * (1 - seg(t, a6 + 7.6, a6 + 8.2)), 'cry');
      // the fly and its X
      const land = ease(seg(t, a6 + 7.9, a6 + 9.0)), fp = land < 1 ? arcPt([2200, Y6 - 200], [1400, Y6 + 200], 160, land) : [1400, Y6 + 200];
      const xX = 1400 - 3 * BW, yX = Y6 - 230, dup = ease(seg(t, a6 + 9.2, a6 + 10.0)), colsX = [Z.b5, Z.b8, Z.b3, Z.b6, Z.b2, Z.b4];
      if (t > a6 + 8.6) { const itX = lay(colsX, xX, yX); itX.forEach((b, i) => { if (i > 3) b.x += BW * dup; }); if (dup > .02) itX.splice(4, 0, { c: Z.b6, x: xX + 3 * BW + BW * dup, y: yX - 70 * (1 - dup), hi: .4 }); bandsDraw(itX, 46, 'cX', { cen: [xX + .5 * BW, yX] }); }
      if (t > a6 + 7.6) fly(fp[0], fp[1], 2.1, t, 'fB', { flap: land < 1, bar: ease(seg(t, a6 + 11.0, a6 + 12.0)) });
    }
    // L7: translocation (two different chromosomes) vs crossing over (a matched pair)
    if (inView(960, Y7, 600)) {
      const [lx, rx] = [520, 1400], swapL = ease(seg(t, a7 + 4.0, a7 + 5.4)), hopL = Math.sin(Math.PI * swapL);
      panelBg(lx, Y7, 'p7l'); panelBg(rx, Y7, 'p7r');
      const pulL = pulseK(t, a7 + 3.3, 1.0) * .8, pulR = pulseK(t, a7 + 6.2, 1.0) * .8;
      const A = lay([Z.b1, Z.b2, Z.b3, Z.b4, Z.b5, Z.b6], lx - 2.5 * BW, Y7 - 70).map(b => ({ ...b, hi: pulL })), Bc = lay([Z.e1, Z.e2, Z.e3, Z.e4], lx - 2.5 * BW, Y7 + 80).map(b => ({ ...b, hi: pulL }));
      const aT = A.splice(4, 2), bT = Bc.splice(3, 1);
      aT.forEach((b, j) => { b.x = lerp(b.x, lx - 2.5 * BW + (3 + j) * BW, swapL); b.y = lerp(Y7 - 70, Y7 + 80, swapL) + 70 * hopL; });
      bT.forEach(b => { b.x = lerp(b.x, lx - 2.5 * BW + 4 * BW, swapL); b.y = lerp(Y7 + 80, Y7 - 70, swapL) - 70 * hopL; });
      if (swapL > .98) { bandsDraw(A.concat(bT), BH, 'l7a', { cen: [lx - 1.5 * BW, Y7 - 70] }); bandsDraw(Bc.concat(aT), BH, 'l7b', { cen: [lx - 1.5 * BW, Y7 + 80] }); }
      else { bandsDraw(A, BH, 'l7a', { cen: [lx - 1.5 * BW, Y7 - 70] }); bandsDraw(Bc, BH, 'l7b', { cen: [lx - 1.5 * BW, Y7 + 80] }); bandsDraw(aT.map((b, j) => ({ ...b, end: j === 1 })), BH, 'l7at'); bandsDraw(bT.map(b => ({ ...b, end: 1 })), BH, 'l7bt'); }
      // the homologous pair: the same bands, tinted blue (top) and rose (bottom); together, a chiasma, tips swap
      const tog = ease(seg(t, a7 + 6.8, a7 + 7.5)), sw = ease(seg(t, a7 + 8.2, a7 + 9.6)), yT = lerp(Y7 - 70, Y7 - 34, tog), yB = lerp(Y7 + 80, Y7 + 34, tog);
      const tint = (c, k) => mixCol(c, k ? Z.s2 : Z.s1, .42);
      const T = lay(BANDS.slice(0, 6).map(c => tint(c, 0)), rx - 2.5 * BW, yT).map(b => ({ ...b, hi: pulR })), Bt = lay(BANDS.slice(0, 6).map(c => tint(c, 1)), rx - 2.5 * BW, yB).map(b => ({ ...b, hi: pulR }));
      for (let i = 3; i < 6; i++) { const ty = T[i].y, by = Bt[i].y; T[i].y = lerp(ty, by, sw); Bt[i].y = lerp(by, ty, sw); }
      bandsDraw(T, BH * .86, 'r7t', { cen: [rx - 1.5 * BW, yT] }); bandsDraw(Bt, BH * .86, 'r7b', { cen: [rx - 1.5 * BW, yB] });
      if (tog > .5 && sw < .98) { boilSeed('chi'); const cx2 = rx + .5 * BW; inkLine([[cx2 - 30, Y7 - 40], [cx2 + 30, Y7 + 40]], 3, Z.gold, 'ink', 0); inkLine([[cx2 - 30, Y7 + 40], [cx2 + 30, Y7 - 40]], 3, Z.gold, 'ink', 0); }
      K.sparkle(rx + 200, Y7 - 120, 70, seg(t, a7 + 10.6, a7 + 11.6), Z.gold2); K.sparkle(rx - 220, Y7 + 110, 60, seg(t, a7 + 10.9, a7 + 11.9), Z.gold2);
    }
    camEnd();
    const zoomed = c[2] > 1.4;
    host(zoomed ? 1740 : 960, zoomed ? 985 : 1010, zoomed ? 30 : 26, t, [[A_END, 'calm', { lookX: -1, lookY: -.5 }], [a4 + 6.4, 'worried', { lookX: -1, lookY: -.3 }], [a4 + 10.4, 'wow', { lookX: -1, lookY: -.4 }],
      [a5 + 1.0, 'calm', { lookX: -1, lookY: -.4 }], [a5 + 7.0, 'idea', { lookX: -1, lookY: -.4 }], [a6 + .3, 'calm', { lookX: -1, lookY: -.6 }], [a6 + 4.6, 'worried', { lookX: -1, lookY: -.4 }],
      [a6 + 8.2, 'calm', { lookX: 1, lookY: -.3 }], [a6 + 12.3, 'wow', { lookX: 1, lookY: -.2 }], [a7 + .3, 'calm', { lookX: -1, lookY: -.5 }], [a7 + 6.0, 'calm', { lookX: 1, lookY: -.5 }],
      [a7 + 10.8, 'happy', { lookX: 1, lookY: -.4 }], [a8 + .2, 'calm', { lookY: -.6 }], [a8 + 9.6, 'sad', { lookY: -.4 }]], {}, 'pB');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.b6, Z.blue]);
    if (t > B_END - .3) brushWipe((t - (B_END - .3)) / .6, [Z.b7, Z.lilac]);
  }


  // ================================ C: number variation (B_END – C_END) ================================
  const CX = [0, 2000, 4000, 6000, 8000, 10000];                       // the board's areas, left to right
  function flyChrom(x, y, kind, col, s, key, hi = 0) {                // the fruit fly's four kinds: X (a rod), II and III (V's), IV (a dot)
    if (kind === 0) rod(x, y, 130 * s, 24 * s, Math.PI / 2, col, key, { hi, cf: .08 });
    else if (kind === 3) { boilSeed('fd' + key); paint(ellPts(x, y, 15 * s, 15 * s, 12), { wash: mixCol(col, PAL.cream, .45 * hi), ink: PAL.ink, sw: .9 }); }
    else { const arm = (kind === 1 ? 92 : 84) * s; for (const sd of [-1, 1]) rod(x + sd * Math.sin(.42) * arm / 2, y - 45 * s + Math.cos(.42) * arm / 2, arm, 24 * s, Math.PI / 2 - sd * .42, col, key + sd, { hi, cf: 0 }); }
  }
  function person(x, y, s, key) { boilSeed('ps' + key); paint(capPts(x, y + 30 * s, 110 * s, 74 * s, Math.PI / 2), { wash: '#C7B8D8', ink: PAL.ink, sw: 1 }); paint(ellPts(x, y - 52 * s, 30 * s, 30 * s, 16), { wash: '#C7B8D8', ink: PAL.ink, sw: 1 }); }
  // a hand of three bananas: green necks meet at a crown (top right) under a cut stalk; each curves down like a smile
  // to a brown tip, shaded on its belly, with a ridge, a highlight and a few sugar spots. s sizes it (no scale()).
  function banana(x, y, s, key) {
    const lw = clamp(s / 1.2);                                         // outlines thin as it pops in and out
    const CR = [x + 112 * s, y - 46 * s];
    boilSeed('bns' + key);
    paint(ribbon([[CR[0] - 6 * s, CR[1] + 8 * s], [CR[0] + 8 * s, CR[1] - 22 * s], [CR[0] + 28 * s, CR[1] - 46 * s]], 24 * s, 17 * s), { wash: '#A39A52', fill: '#6F6634', fillOp: 55, tex: .4, ink: PAL.ink, sw: 1.1 * lw });
    paint(ellPts(CR[0] + 29 * s, CR[1] - 47 * s, 9 * s, 6 * s, 12, 0, -.75), { wash: '#D8CF98', ink: PAL.ink, sw: .8 * lw });
    const prof = u => u < .1 ? .3 : u < .3 ? .3 + .7 * ease((u - .1) / .2) : u < .72 ? 1 : 1 - .6 * ease((u - .72) / .28);
    [[.17, 236, 58, .12], [-.03, 260, 66, .06], [-.23, 248, 62, 0]].forEach(([rot, len, sag, dk], i) => {
      const L = len * s, H = sag * s, W = .21 * L, n = 26, C = [], N = [], w = [];
      for (let q = 0; q <= n; q++) { const u = q / n, lx = -L * u, ly = 4 * H * u * (1 - u) - .45 * H * u * u * u;
        C.push([CR[0] + lx * Math.cos(rot) - ly * Math.sin(rot), CR[1] + lx * Math.sin(rot) + ly * Math.cos(rot)]); w.push(W * prof(u)); }
      for (let q = 0; q <= n; q++) { const a = C[Math.max(0, q - 1)], b = C[Math.min(n, q + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; N.push([dy / l, -dx / l]); }
      const off = (q, f) => [C[q][0] + N[q][0] * w[q] * f, C[q][1] + N[q][1] * w[q] * f];   // f = +.5: the top (inner) edge, -.5: the belly
      const strip = (q0, q1, f0, f1) => { const P = []; for (let q = q0; q <= q1; q++) P.push(off(q, f0)); for (let q = q1; q >= q0; q--) P.push(off(q, f1)); return P; };
      const body = strip(0, n, .5, -.5), yel = mixCol(Z.banana, Z.bananaDk, dk);
      boilSeed('bnb' + key + i); paint(body, { wash: yel, fill: mixCol(Z.banana, PAL.cream, .25), fillOp: 60, tex: .35, ink: null });
      paint(strip(0, 4, .5, -.5), { wash: mixCol('#B6C46A', yel, .25), ink: null });                                       // the green neck
      paint(strip(3, n - 1, -.5, -.12), { wash: Z.bananaDk, washOp: 85, ink: null });                                         // the shaded belly
      paint(strip(8, 18, .4, .2), { wash: '#FFF6CF', washOp: 150, ink: null });                                              // highlight
      inkLine(Array.from({ length: n - 7 }, (_, q) => off(q + 4, -.06)), .7 * lw, mixCol(Z.bananaDk, yel, .2), 'ink', 0);          // the ridge
      for (const [q, f] of [[11, .1], [15, -.2], [19, .15]]) { const p = off(q, f); paint(ellPts(p[0], p[1], 2.6 * s, 2 * s, 8), { wash: '#8A6838', washOp: 170, ink: null }); }
      paint(body, { ink: PAL.ink, sw: 1.1 * lw });
      const tp = off(n, 0); paint(ellPts(tp[0], tp[1], .16 * W, .2 * W, 10, 0, rot), { wash: '#4E3A26', ink: PAL.ink, sw: .8 * lw });
    });
    boilSeed('bnc' + key); paint(ellPts(CR[0] - 2 * s, CR[1] + 4 * s, 19 * s, 15 * s, 14, 0, .3), { wash: '#8F8A48', fill: '#5F5A2C', fillOp: 50, ink: PAL.ink, sw: 1 * lw });
  }
  // a potato: a tilted, lumpy egg shape, shaded underneath, a highlight, a few eyes (a dimple under a little brow) and speckles
  function potato(x, y, s, key) {
    const lw = clamp(s / 1.0);
    const rot = -.14, rx = 100 * s, ry = 66 * s;
    const at = (a, k = 1) => { const r = k * (1 + .07 * Math.sin(2 * a + 1.1) + .045 * Math.sin(3 * a + .4) + .03 * Math.sin(5 * a + 2.3)) * (1 + .09 * Math.cos(a)), px = Math.cos(a) * rx * r, py = Math.sin(a) * ry * r;
      return [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)]; };
    const body = Array.from({ length: 44 }, (_, i) => at(i / 44 * TAU));
    boilSeed('pot' + key); paint(body, { wash: mixCol(Z.potato, '#E6C48C', .3), fill: Z.potatoDk, fillOp: 35, tex: .6, ink: null });
    const band = []; for (let i = 0; i <= 18; i++) band.push(at(-.08 * Math.PI + i / 18 * 1.16 * Math.PI));
    for (let i = 18; i >= 0; i--) { const a = -.08 * Math.PI + i / 18 * 1.16 * Math.PI, f = Math.sin(Math.PI * i / 18), p = at(a, 1 - .3 * f); band.push([p[0], p[1] - 8 * s * f]); }
    paint(band, { wash: Z.potatoDk, washOp: 90, ink: null });
    { const p = at(1.28 * Math.PI, .5); paint(ellPts(p[0], p[1], 34 * s, 13 * s, 16, 0, -.35), { wash: '#F2DDB2', washOp: 150, ink: null }); }
    for (const [a, k] of [[.92, .55], [1.62, .5], [.22, .52], [1.12, .8], [.04, .8], [.62, .66], [1.85, .78]]) {
      const p = at(a * Math.PI, k); boilSeed('pe' + key + a);
      paint(ellPts(p[0], p[1] + 2 * s, 5.5 * s, 3.5 * s, 10, 0, rot), { wash: '#7A5634', washOp: 210, ink: null });
      inkLine([[p[0] - 8 * s, p[1] - 1 * s], [p[0], p[1] - 4.5 * s], [p[0] + 8 * s, p[1] - 1 * s]], .7 * lw, '#5E4026', 'ink', 0);
    }
    for (let i = 0; i < 9; i++) { const p = at(hash(i + 21) * TAU, .25 + .6 * hash(i + 40)); paint(ellPts(p[0], p[1], 2.2 * s, 1.8 * s, 8), { wash: Z.potatoDk, washOp: 150, ink: null }); }
    paint(body, { ink: PAL.ink, sw: 1.2 * lw });
  }
  function cloudPts(cx, cy, rx, ry, n, seed) { const P = []; for (let i = 0; i < n * 6; i++) { const a = i / (n * 6) * TAU, b = Math.abs(Math.sin(a * n / 2 + seed)); P.push([cx + Math.cos(a) * rx * (.86 + .18 * b), cy + Math.sin(a) * ry * (.86 + .18 * b)]); } return P; }
  function wheat(x, y, s, key, o = {}) {                               // a wheat ear on its stalk; (x, y) = the stalk's foot; o.empty: no grain
    boilSeed('wh' + key); const top = y - 260 * s * (o.short ?? 1);
    inkLine([[x, y], [x + 8 * s, (y + top) / 2], [x + 4 * s, top]], 4.5 * s * (o.thin ?? 1), Z.wheatDk, 'ink', .4);
    if (!o.noLeaf) paint(ribbon([[x + 4 * s, y - 60 * s], [x + 50 * s, y - 120 * s], [x + 90 * s, y - 130 * s]], 12 * s * (o.thin ?? 1), 2 * s), { wash: Z.leaf, ink: PAL.ink, sw: .8 });
    const n = 8;
    for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
      const gy = top - i * 19 * s, gx = x + 4 * s + sd * 11 * s, gs = (o.empty ? .55 : 1) * s;
      paint(ellPts(gx, gy, 10 * gs, 15 * gs, 10, 0, sd * .4), { wash: o.empty ? mixCol(Z.wheat, '#CFC6B6', .6) : Z.wheat, ink: PAL.ink, sw: .7 });
      inkLine([[gx, gy - 12 * gs], [gx + sd * 18 * s, gy - 46 * s]], .7, Z.wheatDk, 'inkfine', 0);
    }
  }
  function cellBall(x, y, r, col, key, o = {}) { boilSeed('cb' + key); paint(ellPts(x, y, r, r * (o.sq ?? 1), 28), { wash: col, fill: mixCol(col, PAL.ink, .1), fillOp: 40, tex: .3, ink: PAL.ink, sw: 1.2 }); }
  function sperm(x, y, s, t, key) { boilSeed('sp' + key); const P = []; for (let i = 0; i <= 10; i++) P.push([x - 40 * s - i * 14 * s, y + 10 * s * Math.sin(t * 12 - i * .8)]); paint(ribbon(P, 6 * s, 1 * s), { wash: '#E8D9C0', ink: PAL.ink, sw: .7 }); cellBall(x, y, 34 * s, '#F2E6CF', key + 'h', { sq: .78 }); }
  function plant(x, y, s, t, key, o = {}) {                            // a potted plant; g 0..1 grows it; big 0..1 makes it a polyploid (thick stem, big leaves and fruit)
    const g = o.g ?? 1, big = o.big || 0, th = lerp(1, 1.9, big), lf = lerp(1, 1.55, big), fr = lerp(1, 1.6, big);
    potPlant(x, y, s, key + 'p');
    const top = y - 140 * s - 300 * s * g * lerp(1, 1.08, big), P = [[x, y - 140 * s], [x + 10 * s, lerp(y - 140 * s, top, .5)], [x, top]];
    boilSeed('ps' + key); paint(ribbon(P, 12 * s * th, 7 * s * th), { wash: Z.stem, ink: PAL.ink, sw: .9 });
    for (let i = 0; i < 4; i++) { const f = .3 + i * .2, ly = lerp(y - 140 * s, top, f), sd = i % 2 ? 1 : -1, k = clamp(g * 1.6 - f); if (k <= .02) continue; boilSeed('pl' + key + i);
      paint(ellPts(x + sd * 58 * s * lf * k, ly - 10 * s, 56 * s * lf * k, 22 * s * lf * k, 16, 0, sd * -.4), { wash: Z.leaf, fill: Z.leafDk, fillOp: 40, ink: PAL.ink, sw: .9 }); }
    if (g > .8) for (let i = 0; i < 2; i++) { boilSeed('pf' + key + i); const fx = x + (i ? 40 : -36) * s, fy = top + (60 + 26 * i) * s, rr = 22 * s * fr * seg(g, .8, 1);
      paint(ellPts(fx, fy, rr, rr, 16), { wash: Z.tomato, fill: Z.tomatoDk, fillOp: 50, ink: PAL.ink, sw: .9 }); }
  }
  function hexPts(x, y, r) { const P = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } return P; }
  function bee(x, y, s, t, key, o = {}) {                              // a bee, facing left: queen (long), drone (big eyes) or worker
    push(); translate(x, y); scale(s);
    boilSeed('be' + key); const L2 = o.queen ? 1.4 : 1, flap = Math.sin(t * 50) * (o.fly ? 1 : .15);
    for (const a of [-.6 - .4 * flap, -.3 - .3 * flap]) paint(ellPts(18, -30, 40, 16, 16, 0, a), { wash: Z.wing, washOp: 200, ink: mixCol(PAL.ink, Z.wing, .4), sw: .8 });
    paint(ellPts(40 * L2, 4, 44 * L2, 26, 20), { wash: Z.bee, ink: PAL.ink, sw: 1.1 });
    for (let i = 0; i < 3; i++) inkLine([[22 * L2 + i * 20 * L2, -18], [26 * L2 + i * 20 * L2, 26]], 6, Z.beeDk, 'ink', .3);
    paint(ellPts(-4, 0, 22, 20, 16), { wash: Z.bee, ink: PAL.ink, sw: 1.1 });
    paint(ellPts(-26, -2, 18, 17, 16), { wash: Z.beeDk, ink: PAL.ink, sw: 1 });
    const eye = o.drone ? 1.6 : 1; paint(ellPts(-30, -6, 8 * eye, 10 * eye, 10), { wash: '#3B3346', ink: null });
    inkLine([[-38, -16], [-50, -36]], 1.2, PAL.ink, 'inkfine', .3);
    pop();
  }
  function shotC(t, lt, dur) {
    K.setT(t);
    const a9 = L(9), a10 = L(10), a11 = L(11), a12 = L(12), a13 = L(13), a14 = L(14);
    const c = camK(t, [[B_END, [960, 540, 1]], [a10 - .7, [960, 540, 1]], [a10 - .1, [CX[1] + 960, 540, 1]], [a11 - .7, [CX[1] + 960, 540, 1]], [a11 - .1, [CX[2] + 960, 540, 1]],
      [a12 - .7, [CX[2] + 960, 540, 1]], [a12 - .1, [CX[3] + 960, 540, 1]], [a13 - .7, [CX[3] + 960, 540, 1]], [a13 - .1, [CX[4] + 960, 540, 1]], [a14 - .7, [CX[4] + 960, 540, 1]], [a14 - .1, [CX[5] + 960, 540, 1]]]);
    cam(c, t, .5);
    ground(Z.lilac, t, { key: 'C', blob: Z.lilacBlob, n: 22, sx: 12000 });
    // L9: a karyotype of six pairs; one gets a third copy; then sets, which double and halve
    if (inView(960, 540, 900)) {
      const LEN = [120, 104, 90, 76, 62, 44], tri = popIn(t, a9 + 4.6, .4), pickK = fade(t, a9 + 6.3, a9 + 9.3, .3);
      LEN.forEach((l, i) => { const x = 330 + i * 250, y = 330;
        rod(x - 28, y, l * 1.35, 34, Math.PI / 2, Z.s1, 'k' + i + 'a', { hi: pickK * .8 }); rod(x + 28, y, l * 1.35, 34, Math.PI / 2, Z.s2, 'k' + i + 'b');
        if (i === 5 && tri > .02) rod(x + 80, y, l * 1.35 * tri, 34 * tri, Math.PI / 2, Z.s2, 'k5c', { hi: .3 }); });
      ring(330 + 5 * 250 + 26, 330, 120, 100, seg(t, a9 + 4.7, a9 + 5.7), Z.gold, 'tri', 5);
      holdBox(330 + 2.5 * 250 - 28, 330, 1340, 210, pickK, Z.gold, 'pick', 3);
      const n = t < a9 + 9.8 ? 1 : t < a9 + 10.6 ? 2 : t < a9 + 12.2 ? 4 : 2, out = seg(t, a9 + 12.2, a9 + 12.7);
      const shown = popIn(t, a9 + 7.4, .4);
      for (let j = 0; j < 4; j++) { const born = [a9 + 7.4, a9 + 9.8, a9 + 10.6, a9 + 10.75][j], k = j === 0 ? shown : popIn(t, born, .35), gone = j >= 2 ? 1 - out : 1;
        if (k * gone > .02) card(960 + (j - (t < a9 + 10.6 ? .5 : 1.5)) * 220 * (j === 0 && t < a9 + 9.8 ? 0 : 1), 760, 1.4, j % 2 ? Z.s2 : Z.s1, 'cc' + j, { k: k * gone }); }
    }
    // L10: the fruit fly, and one of its cells: four pairs → one of each → a set
    if (inView(CX[1] + 960, 540, 900)) {
      const x0 = CX[1], land = ease(seg(t, a10 - .6, a10 + 1.2)), fp = land < 1 ? arcPt([x0 - 300, 200], [x0 + 400, 760], -120, land) : [x0 + 400, 760];
      fly(fp[0], fp[1], 2.2, t, 'fC', { flap: land < 1, flip: true });
      const ix = x0 + 1230, iy = 470, r = 340 * popIn(t, a10 + 2.0, .45);
      if (r > 20) {
        boilSeed('fcl'); inkLine([[fp[0] + 120, fp[1] - 40], [ix - r * .85, iy + r * .4]], 1.4, mixCol(PAL.ink, Z.lilac, .4), 'inkfine', 0);
        cellBall(ix, iy, r, Z.cyto, 'fcell'); boilSeed('fnuc'); paint(ellPts(ix, iy + 20, r * .82, r * .7, 30), { wash: Z.nuc, fill: Z.nucDk, fillOp: 40, ink: mixCol(Z.env, Z.nuc, .2), sw: 1.3 });
        if (r > 300) {
          const up = ease(seg(t, a10 + 4.9, a10 + 6.0)), wrap = seg(t, a10 + 10.4, a10 + 11.0), fold = ease(seg(t, a10 + 14.0, a10 + 14.8));
          for (let k = 0; k < 4; k++) {
            const px = ix - 195 + k * 130, py = iy + 120, hiK = pulseK(t, a10 + 7.5 + k * .65, .8) * .9;
            flyChrom(px + 26, py, k, Z.s2, .9, 'fr' + k);
            const bx = lerp(px - 26, ix - 195 + k * 130, up), by = lerp(py, iy - 120, up);
            if (fold < .98) flyChrom(lerp(bx, ix + (k - 1.5) * 34, fold), lerp(by, iy - 120, fold), k, Z.s1, lerp(.9, .3, fold), 'fb' + k, hiK);
          }
          if (fold < .3) holdBox(ix, iy - 120, 560, 190, wrap * (1 - fold / .3), Z.gold, 'fset', 4);
          if (fold > .5) card(ix, iy - 120, 1.5, Z.s1, 'fcard', { k: seg(fold, .5, 1), hi: fade(t, a10 + 14.6, a10 + 16.8, .3) });
        }
      }
    }
    // L11: egg + sperm → a zygote with two sets; people, flies and melons; three or more → polyploid
    if (inView(CX[2] + 960, 540, 900)) {
      const x0 = CX[2], fuse = seg(t, a11 + 2.6, a11 + 3.4), sp = ease(seg(t, a11 + .3, a11 + 2.7));
      cellBall(x0 + 420, 470, 150 * lerp(1, 1.05, fuse), fuse > .5 ? '#F6D7C3' : '#F8E8CF', 'egg');
      card(x0 + 420 - 70 * ease(fuse), 470, 1.25, Z.s2, 'egc');
      if (fuse < 1) { const sx = lerp(x0 - 200, x0 + 270, sp), sy = 470 + 40 * Math.sin(sp * 6); sperm(sx, sy, 1.4, t, 'sp1'); card(sx, sy - 80 * (1 - fuse), .7 * (1 - fuse) + .02, Z.s1, 'spc'); }
      if (fuse > .3) card(x0 + 420 + 70 * ease(fuse), 470, 1.25, Z.s1, 'zgc', { k: seg(fuse, .3, 1) });
      holdRing(x0 + 420, 470, 175, 175, fade(t, a11 + 4.4, a11 + 5.9, .3), Z.gold, 'zyg', 4);
      const ic = [[x0 + 960, a11 + 5.9], [x0 + 1300, a11 + 6.9], [x0 + 1640, a11 + 7.7]];
      ic.forEach(([x, t0], j) => { const k = popIn(t, t0, .4); if (k <= .02) return; push(); translate(x, 330); scale(k);
        if (j === 0) person(0, 0, 1.6, 'pz'); else if (j === 1) fly(10, 0, 1.6, t, 'fz', { flip: true }); else melonWhole(0, 10, 120, 86, 'mz'); pop();
        cards(x, 540, 1, 2, 'ic' + j, { k }); });
      [[3, a11 + 9.8], [4, a11 + 10.5], [6, a11 + 11.2]].forEach(([n, t0], j) => cards(x0 + 860 + j * 300, 820, .85, n, 'pp' + j, { pops: Array.from({ length: n }, (_, q) => t0 + q * .06), t }));
    }
    // L12: banana (3), potato (4), wheat (6); then a 2n and a 4n plant side by side
    if (inView(CX[3] + 960, 540, 900)) {
      const x0 = CX[3], swap = ease(seg(t, a12 + 8.3, a12 + 8.9));
      [[480, 3, a12 + 2.9], [960, 4, a12 + 4.7], [1440, 6, a12 + 6.6]].forEach(([x, n, t0], j) => {
        const k = popIn(t, a12 + j * .25, .45) * (1 - swap), hi = pulseK(t, t0, 1.2); if (k <= .02) return;
        const S = k * (1 + .12 * hi), X = x0 + x, Y = 430 - 300 * swap;   // banana and potato size by points; the wheat keeps its old scale()
        if (j === 0) banana(X, Y + 40 * S, 1.3 * S, 'bn'); else if (j === 1) potato(X, Y + 30 * S, 1.1 * S, 'po'); else { push(); translate(X, Y); scale(S); wheat(0, 150, .95, 'wh'); pop(); }
        cards(x0 + x, 700 - 300 * swap, 1.05, n, 'pl' + j, { k, hi: hi * .9 });
      });
      if (swap > .02) {
        const g = ease(seg(t, a12 + 8.6, a12 + 9.6)), big = ease(seg(t, a12 + 9.6, a12 + 11.6));
        plant(x0 + 660, 990, 1.15, t, 'p2', { g }); cards(x0 + 660, 230, 1, 2, 'p2c', { k: swap });
        plant(x0 + 1220, 990, 1.15, t, 'p4', { g, big }); cards(x0 + 1220, 230, 1, 4, 'p4c', { k: swap });
        for (let i = 0; i < 3; i++) K.sparkle(x0 + 1180 + i * 70, 560 - i * 40, 40, seg(t, a12 + 11.4 + i * .3, a12 + 12.4 + i * .3), Z.gold2);
      }
    }
    // L13: as many as a gamete = haploid; the drone bee from an unfertilised egg
    if (inView(CX[4] + 960, 540, 900)) {
      const x0 = CX[4];
      cellBall(x0 + 330, 420, 130, '#F3E7C7', 'gam'); card(x0 + 330, 420, 1.05, Z.s1, 'gmc', { k: popIn(t, a13 + .4, .4) });
      const pk = popIn(t, a13 + 1.6, .45);
      if (pk > .02) { push(); translate(x0 + 700, 0); scale(1, 1); plant(0, 900, .9 * pk, t, 'hp', { g: pk }); pop(); card(x0 + 700, 270, 1.05, Z.s1, 'hpc', { k: pk }); }
      dashPath([[x0 + 330, 300], [x0 + 420, 230], [x0 + 610, 230], [x0 + 700, 260]], seg(t, a13 + 2.6, a13 + 3.6), Z.gold, 'eq13', 3, 1);
      ring(x0 + 520, 360, 330, 260, seg(t, a13 + 4.3, a13 + 5.3), Z.gold, 'hap', 4);
      const comb = popIn(t, a13 + 5.6, .45);
      if (comb > .02) {
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const hx = x0 + 1160 + i * 120 + (j % 2) * 60, hy = 520 + j * 104; boilSeed('hc' + i + j); paint(hexPts(hx, hy, 66 * comb), { wash: Z.comb, fill: Z.combDk, fillOp: 50, ink: PAL.ink, sw: 1 }); }
        bee(x0 + 1250, 380, 1.9 * comb, t, 'qb', { queen: true }); cards(x0 + 1300, 220, .85, 2, 'qbc', { k: comb });
        const hatch = seg(t, a13 + 7.4, a13 + 8.6);
        if (hatch < .5) { boilSeed('beg'); paint(ellPts(x0 + 1460, 624, 18, 28, 14), { wash: Z.egg, ink: PAL.ink, sw: .9 }); }
        if (hatch > .2) bee(x0 + 1480, 610 - 40 * ease(hatch), 1.6 * backOut(seg(hatch, .2, 1)), t, 'db', { drone: true });
        card(x0 + 1640, 470, .85, Z.s1, 'dbc', { k: popIn(t, a13 + 9.0, .35) });
      }
    }
    // L14: wheat 6 → its pollen 3 → a haploid wheat with 3: small, spindly, no grain
    if (inView(CX[5] + 960, 540, 900)) {
      const x0 = CX[5], k1 = popIn(t, a14 + .2, .4), k2 = popIn(t, a14 + 2.2, .4), k3 = popIn(t, a14 + 3.6, .45), weak = seg(t, a14 + 5.4, a14 + 7.0);
      if (k1 > .02) { wheat(x0 + 320, 900, 1.25 * k1, 'w6'); cards(x0 + 320, 250, .72, 6, 'w6c', { k: k1 }); }
      arrow(x0 + 520, 560, x0 + 690, 560, seg(t, a14 + 1.6, a14 + 2.2), Z.gold, 'wa1', 12);
      if (k2 > .02) { cellBall(x0 + 830, 560, 110 * k2, '#F3E2A8', 'pol'); cards(x0 + 830, 560, .62, 3, 'polc', { k: k2 }); }
      arrow(x0 + 970, 560, x0 + 1140, 560, seg(t, a14 + 3.0, a14 + 3.6), Z.gold, 'wa2', 12);
      if (k3 > .02) { wheat(x0 + 1330, 900, lerp(1.1, .75, weak) * k3, 'w3', { thin: lerp(1, .5, weak), short: lerp(1, .8, weak), empty: weak > .5 }); cards(x0 + 1330, 320, .72, 3, 'w3c', { k: k3 }); }
      K.cross(x0 + 1480, 520, 80, seg(t, a14 + 8.0, a14 + 8.4), 'x14');
    }
    camEnd();
    host(1760, 985, 28, t, [[B_END, 'calm', { lookX: -1, lookY: -.5 }], [a9 + 4.8, 'wow', { lookX: -1, lookY: -.6 }], [a9 + 9.8, 'calm', { lookX: -1, lookY: -.4 }],
      [a10 + .2, 'calm', { lookX: -1, lookY: -.3 }], [a10 + 7.5, 'calm', { lookX: -1, lookY: -.6 }], [a10 + 14.6, 'idea', { lookX: -1, lookY: -.6 }],
      [a11 + .5, 'calm', { lookX: -1, lookY: -.4 }], [a11 + 4.6, 'happy', { lookX: -1, lookY: -.4 }], [a11 + 9.8, 'wow', { lookX: -1, lookY: -.2 }],
      [a12 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a12 + 11.8, 'excited', { lookX: -1, lookY: -.5 }], [a13 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a13 + 8.8, 'wow', { lookX: -1, lookY: -.3 }],
      [a14 + .5, 'calm', { lookX: -1, lookY: -.4 }], [a14 + 8.3, 'sad', { lookX: -1, lookY: -.2 }]], {}, 'pC');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.b7, Z.lilac]);
    if (t > C_END - .3) brushWipe((t - (C_END - .3)) / .6, [Z.gold2, Z.recap]);
  }


  // ================================ R1: recap (C_END – R1_END) ================================
  function shotR1(t, lt, dur) {
    K.setT(t);
    const a = L(15);
    cam([960, 540, 1], t, .4);
    ground(Z.recap, t, { key: 'R1', blob: Z.recapBlob, n: 5 });
    const k1 = popIn(t, a + 1.2, .45), k2 = popIn(t, a + 5.8, .45), k4 = popIn(t, a + 10.6, .45);
    card(300, 470, 1.7, Z.s1, 'r1a', { k: k1, hi: fade(t, a + 1.4, a + 5.0, .3) });
    for (let i = 0; i < 5; i++) ring(300 + (i - 2) * 17 * 1.7 * 1.35, 470 + 4, 18, 40, seg(t, a + 2.6 + i * .3, a + 3.3 + i * .3), Z.gold, 'r1r' + i, 3);
    cards(700, 470, 1.3, 2, 'r1b', { k: k2, hi: fade(t, a + 5.9, a + 7.8, .3) });
    [[3, a + 8.3], [4, a + 8.8], [6, a + 9.3]].forEach(([n, t0], j) => cards(1170, 290 + j * 190, .85, n, 'r1c' + j, { k: popIn(t, t0, .35) }));
    if (k4 > .02) { cellBall(1570, 330, 100 * k4, '#F3E7C7', 'r1g'); card(1570, 330, .95, Z.s1, 'r1gc', { k: k4 });
      plant(1570, 980, .8 * k4, t, 'r1p', { g: k4 }); card(1700, 560, .95, Z.s1, 'r1pc', { k: popIn(t, a + 11.2, .35) });
      dashPath([[1640, 360], [1720, 430], [1720, 500]], seg(t, a + 11.4, a + 12.2), Z.gold, 'r1eq', 3, 1); }
    camEnd();
    host(960, 1000, 26, t, [[C_END, 'calm', { lookX: -1, lookY: -.6 }], [a + 5.8, 'happy', { lookX: -.6, lookY: -.6 }], [a + 8.3, 'calm', { lookX: .5, lookY: -.6 }], [a + 10.8, 'happy', { lookX: 1, lookY: -.5 }]], {}, 'pR1');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.gold2, Z.recap]);
    if (t > R1_END - .3) brushWipe((t - (R1_END - .3)) / .6, [Z.crocus, Z.mint]);
  }

  // ================================ D: colchicine (R1_END – D_END) ================================
  function crocus(x, y, g, key, o = {}) {                              // an autumn crocus: a pale tube and six purple petals; g grows it
    if (g <= .02) return; const h = 380 * g, top = [x, y - h], S = 1.7 * g;
    boilSeed('ck' + key); paint(ribbon([[x, y], [x + 8, y - h * .5], top], 22 * g, 16 * g), { wash: '#F1E6F4', ink: PAL.ink, sw: .9 });
    const open = ease(seg(g, .5, 1)) * (1 - .7 * (o.squeeze || 0)); g = S;
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .34 * (.3 + .7 * open); boilSeed('ckp' + key + i);
      paint(ellPts(top[0] + Math.cos(a) * 50 * g, top[1] + Math.sin(a) * 50 * g, 56 * g, 22 * g, 16, 0, a), { wash: i % 2 ? Z.crocus : mixCol(Z.crocus, PAL.cream, .2), fill: Z.crocusDk, fillOp: 40, ink: PAL.ink, sw: 1 }); }
    for (let i = 0; i < 3; i++) inkLine([top, [top[0] + (i - 1) * 16 * g, top[1] - 40 * g]], 2, Z.gold, 'ink', .2);
  }
  function dropper(x, y, fill, key, ang = 0, s = 1) {                  // a glass dropper, tip down at (x, y); fill 0..1 of lilac colchicine; s sizes it (no scale())
    push(); translate(x, y); rotate(ang);
    boilSeed('dr' + key); const S = P => P.map(([a, b]) => [a * s, b * s]);
    paint(rrPts(-17 * s, -210 * s, 34 * s, 70 * s, 14 * s), { wash: '#C9A0A8', ink: PAL.ink, sw: 1.1 });
    paint(S([[-14, -142], [14, -142], [14, -40], [3, 0], [-3, 0], [-14, -40]]), { wash: '#EEF6F8', ink: PAL.ink, sw: 1.1 });
    if (fill > .02) { const top = lerp(-6, -136, fill); paint(S([[-10, top], [10, top], [10, Math.min(-40, top)], [2, -6], [-2, -6], [-10, Math.min(-40, top)]].filter((p, i) => i < 2 || p[1] >= top)), { wash: Z.colch, fill: Z.colchDk, fillOp: 50, ink: null }); }
    pop();
  }
  const dropTip = (h, ang, s) => [h[0] - 175 * s * Math.sin(ang), h[1] + 175 * s * Math.cos(ang)];   // where the tip is when the bulb is held at h
  function bead(x, y, k, key) { if (k <= .02) return; boilSeed('bd' + key); paint(ellPts(x, y + 9 * k, 7 * k + 2, 9 * k + 2, 12), { wash: Z.colch, ink: PAL.ink, sw: .7 }); }   // a drop forming at the tip
  function drop(x, y, k, key) { if (k <= 0 || k >= 1) return; boilSeed('dp' + key); paint(ellPts(x, y, 9, 12, 12), { wash: Z.colch, ink: PAL.ink, sw: .8 }); }
  // the four chromosomes of the doubling cell: two kinds, blue + rose; sisters joined at the centromere until split
  const DC = [[-90, -60, 120, Z.s1, .3], [70, -80, 120, Z.s2, -.2], [-70, 80, 78, Z.s1, -.4], [90, 60, 78, Z.s2, .5]];
  function doublingCell(x, y, s, t, st, key) {
    const pinch = st.pinch || 0, P = [];
    for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, w = 1 - pinch * Math.pow(Math.abs(Math.sin(a)), 6) * 0 - pinch * Math.exp(-Math.pow(Math.cos(a) / .35, 2)) * 0; P.push([x + Math.cos(a) * 330 * s * (1 - pinch * .35 * Math.exp(-Math.pow(Math.cos(a) / .3, 2))), y + Math.sin(a) * 300 * s]); }
    boilSeed('dcl' + key); paint(P, { wash: Z.cyto, fill: Z.cytoDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.6 });
    if (st.env > .02) { boilSeed('dcn' + key); const rr = 210 * s; inkLine(ellPts(x, y, rr, rr * .9, 40).concat([[x + rr, y]]), 1.8 * st.env, Z.env, 'ink', .4); paint(ellPts(x, y, rr, rr * .9, 40), { wash: Z.nuc, washOp: 120 * st.env, ink: null }); }
    const rep = st.rep ?? 0, sp = st.split ?? 0;
    DC.forEach(([dx, dy, len, col, ang], i) => {
      const cx = x + dx * s * (1 + .25 * sp), cy = y + dy * s * (1 + .2 * sp), d = (6 + 30 * ease(sp)) * s, n = [Math.cos(ang), -Math.sin(ang)].map(v => v);
      const nx = Math.cos(ang), ny = Math.sin(ang);
      if (rep < .02) rod(cx, cy, len * s, 22 * s, Math.PI / 2 + ang, col, key + 'c' + i, {});
      else for (const sd of [-1, 1]) rod(cx + sd * (11 * s * rep + d * sp) * nx + sd * 8 * s * sp, cy + sd * (11 * s * rep + d * sp) * ny, len * s, 20 * s, Math.PI / 2 + ang + sd * (.1 * (1 - sp)), col, key + 'c' + i + sd, {});
    });
  }
  const DX = 1320, DY = 560;
  function shotD(t, lt, dur) {
    K.setT(t);
    const a16 = L(16), a17 = L(17), a18 = L(18);
    const c = camK(t, [[R1_END, [960, 540, 1]], [a17 - .4, [960, 540, 1]], [a17 + .5, [DX, DY, 1.45]], [a18 - .7, [DX, DY, 1.45]], [a18 - .05, [2960, 540, 1]]]);
    cam(c, t, .5);
    ground(Z.mint, t, { key: 'D', blob: Z.mintBlob, n: 10, sx: 4000 });
    if (inView(960, 540, 900)) {
      // the 2-set cell, and the crocus that becomes a dropper
      cellBall(380, 380, 150, '#F6E2D6', 'dq'); cards(380, 380, .9, 2, 'dqc', { k: 1 - seg(t, a16 + 3.0, a16 + 3.4) * 0 });
      const g = ease(seg(t, a16 + 2.9, a16 + 4.3)), sq = seg(t, a16 + 5.0, a16 + 6.3);
      crocus(760, 960, g * (1 - .25 * sq) * (1 - seg(t, a17 - .6, a17)), 'cr', { squeeze: sq });
      const fill = seg(t, a16 + 5.2, a16 + 6.6), dk = seg(t, a16 + 4.8, a16 + 5.3), dpos = [lerp(900, DX - 40, ease(seg(t, a16 + 6.6, a16 + 7.4))), lerp(560, DY - 330, ease(seg(t, a16 + 6.6, a16 + 7.4)))];
      if (dk > .02 && t < a17 + .3) dropper(dpos[0], dpos[1], fill, 'd1');
      drop(DX - 40, lerp(DY - 330, DY - 90, easeIn(seg(t, a16 + 7.5, a16 + 8.0))), seg(t, a16 + 7.45, a16 + 8.0), 'd1');
    }
    // the cell that doubles: spindle tries (L16), then copy, split, no pull, no pinch, one nucleus (L17)
    const st = { env: 1 - seg(t, a17 + .4, a17 + 1.4) + seg(t, a17 + 9.8, a17 + 11.0), rep: seg(t, a17 + .2, a17 + 1.8), split: ease(seg(t, a17 + 2.7, a17 + 3.8)), pinch: Math.sin(Math.PI * seg(t, a17 + 7.9, a17 + 9.4)) * .5 };
    if (t < a17) { st.env = 1 - seg(t, a16 + 7.3, a16 + 7.8); st.rep = seg(t, a16 + 7.3, a16 + 7.9); st.split = 0; }
    if (inView(DX, DY, 500)) {
      doublingCell(DX, DY, 1, t, st, 'dc');
      // L16: fibres sprout from the poles and collapse
      const sprout = seg(t, a16 + 7.9, a16 + 8.4), coll = seg(t, a16 + 8.4, a16 + 9.2);
      if (t > a16 + 7.9 && t < a17 + .2) for (let i = 0; i < 7; i++) for (const sd of [-1, 1]) { boilSeed('sfb' + i + sd); const p0 = [DX + sd * 280, DY], ang = (i - 3) * .22, len = 200 * sprout * (1 - coll * .7);
        const e = [p0[0] - sd * Math.cos(ang) * len, p0[1] + Math.sin(ang) * len + 60 * coll * coll * (i - 3) / 3]; inkLine([p0, e], 1.4 * (1 - coll * .5), mixCol(Z.fiber, Z.cyto, .3 * coll), 'inkfine', .3); }
      // L17: a ghost spindle, crossed out
      const gh = fade(t, a17 + 4.7, a17 + 7.6, .3);
      if (gh > .02) { for (let i = 0; i < 5; i++) { boilSeed('gsp' + i); const b = (i - 2) * 70; dashPath(Array.from({ length: 13 }, (_, q) => { const f = q / 12; return [DX - 280 + 560 * f, DY + b * Math.sin(Math.PI * f)]; }), gh, mixCol(Z.fiber, Z.cyto, .4), 'gsp' + i, 1.6, 2); }
        K.cross(DX, DY - 250, 90, seg(t, a17 + 5.4, a17 + 5.8), 'xsp'); }
      K.cross(DX + 230, DY - 260, 80, seg(t, a16 + 8.7, a16 + 9.1) * (t < a17 ? 1 : 0), 'xsp0');
      // 2 sets → 4 sets
      const kc = popIn(t, a17 + 11.0, .4);
      if (kc > .02) { cards(DX + 430, DY - 150, .7, 2, 'dc2', { k: kc * (1 - seg(t, a17 + 11.8, a17 + 12.1)) }); cards(DX + 430, DY - 150, .7, 4, 'dc4', { k: popIn(t, a17 + 11.9, .35) }); }
    }
    // L18: seeds and seedlings; or cold: the onion in the fridge; one root-tip cell with twice the chromosomes
    if (inView(2960, 540, 900)) {
      const x0 = 2000;
      boilSeed('dsoil'); paint(rrPts(x0 + 80, 880, 680, 70, 24), { wash: Z.soilF, fill: Z.soilFDk, fillOp: 40, ink: PAL.ink, sw: 1.1 });
      boilSeed('dseed'); paint(ellPts(x0 + 270, 850, 52, 36, 16), { wash: '#E6D3A8', ink: PAL.ink, sw: 1.1 }); paint(ribbon([[x0 + 280, 822], [x0 + 296, 770], [x0 + 330, 744]], 11, 6), { wash: Z.stem, ink: PAL.ink, sw: .8 });
      boilSeed('dsdl'); paint(ribbon([[x0 + 600, 884], [x0 + 608, 740], [x0 + 600, 620]], 14, 9), { wash: Z.stem, ink: PAL.ink, sw: .9 });
      for (const sd of [-1, 1]) paint(ellPts(x0 + 600 + sd * 70, 608, 70, 28, 16, 0, sd * -.35), { wash: Z.leaf, fill: Z.leafDk, fillOp: 40, ink: PAL.ink, sw: 1 });
      const dpx = lerp(x0 + 300, x0 + 600, ease(seg(t, a18 + 2.0, a18 + 2.6)));
      if (t < a18 + 4.8) dropper(dpx, 560, .7, 'd2');
      drop(x0 + 300, lerp(570, 720, easeIn(seg(t, a18 + 1.0, a18 + 1.5))), seg(t, a18 + .95, a18 + 1.5), 'd2a');
      drop(x0 + 600, lerp(570, 610, easeIn(seg(t, a18 + 2.9, a18 + 3.2))), seg(t, a18 + 2.85, a18 + 3.2), 'd2b');
      // the fridge, open, with the onion jar and a cold thermometer
      const fx = x0 + 1100, fk = popIn(t, a18 + 5.0, .45);
      if (fk > .02) { push(); translate(fx, 960); scale(fk); translate(-fx, -960);
        boilSeed('frg'); paint(rrPts(fx - 230, 260, 460, 700, 30), { wash: Z.fridge, fill: Z.fridgeDk, fillOp: 40, ink: PAL.ink, sw: 1.5 });
        paint(rrPts(fx - 200, 300, 400, 620, 20), { wash: '#F7FBFC', ink: PAL.ink, sw: 1 });
        for (const yy of [520, 720]) inkLine([[fx - 200, yy], [fx + 200, yy]], 2, Z.fridgeDk, 'ink', 0);
        paint(rrPts(fx + 236, 300, 40, 620, 10), { wash: Z.fridge, ink: PAL.ink, sw: 1.2 });
        boilSeed('jar'); paint(rrPts(fx - 80, 600, 120, 118, 12), { wash: Z.glass, ink: PAL.ink, sw: 1 }); paint(rrPts(fx - 72, 640, 104, 72, 8), { wash: Z.water, ink: null });
        for (let i = 0; i < 5; i++) { boilSeed('fr' + i); inkLine([[fx - 50 + i * 12, 604], [fx - 52 + i * 13, 690 + 10 * hash(i)]], 3, Z.root, 'ink', .3); }
        boilSeed('oni'); paint(ellPts(fx - 20, 572, 56, 44, 20), { wash: Z.onion, fill: Z.onionDk, fillOp: 60, ink: PAL.ink, sw: 1.1 }); paint(ribbon([[fx - 20, 530], [fx - 14, 470], [fx - 4, 430]], 9, 3), { wash: Z.leaf, ink: PAL.ink, sw: .7 });
        boilSeed('thm'); paint(rrPts(fx + 110, 330, 26, 160, 12), { wash: '#F7FBFC', ink: PAL.ink, sw: 1 }); paint(ellPts(fx + 123, 492, 20, 20, 14), { wash: Z.cold, ink: PAL.ink, sw: 1 }); paint(rrPts(fx + 117, 440, 12, 50, 5), { wash: Z.cold, ink: null });
        pop();
        for (let i = 0; i < 6; i++) { const k = seg(t, a18 + 5.2 + i * .08, a18 + 6.4 + i * .08); if (k <= 0 || k >= 1) continue; boilSeed('fst' + i); paint(ellPts(fx - 200 + i * 80, 320 - 120 * easeOut(k), 50 + 40 * k, 34 + 20 * k, 16, 6), { wash: Z.frost, washOp: 230 * (1 - k), ink: null }); }
      }
      // the magnifier on the root tip
      const mk = popIn(t, a18 + 9.3, .45);
      if (mk > .02) { const ix = x0 + 1580, iy = 380, r = 230 * mk;
        boilSeed('dmg'); inkLine([[fx - 20, 700], [ix - r * .8, iy + r * .5]], 1.4, mixCol(PAL.ink, Z.mint, .4), 'inkfine', 0);
        paint(ellPts(ix, iy, r + 10, r + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 }); paint(ellPts(ix, iy, r, r, 36), { wash: '#F6EEF7', ink: null });
        if (mk > .8) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const cx = ix + i * 82, cy = iy + j * 82; if (Math.hypot(cx - ix, cy - iy) > r - 40) continue; boilSeed('rc' + i + j);
          paint(rrPts(cx - 38, cy - 38, 76, 76, 10), { wash: '#F2E4EF', ink: mixCol(PAL.ink, '#8A4FA8', .3), sw: .7 });
          const n = i === 1 && j === 0 ? 12 : 6; for (let q = 0; q < n; q++) { const a = q / n * TAU + i, rr = n > 6 ? 20 : 14; rod(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 16, 6, a, '#8A4FA8', 'rq' + i + j + q, { sw: .4 }); } }
        holdRing(ix + 82, iy, 52, 52, fade(t, a18 + 10.2, a18 + 13.3, .3), Z.gold, 'rdbl', 4);
      }
    }
    camEnd();
    host(1760, 985, 28, t, [[R1_END, 'confused', { lookX: -1, lookY: -.5 }], [a16 + 3.0, 'wow', { lookX: -1, lookY: -.2 }], [a16 + 7.6, 'calm', { lookX: -1, lookY: -.4 }], [a16 + 9.0, 'worried', { lookX: -1, lookY: -.4 }],
      [a17 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a17 + 8.2, 'confused', { lookX: -1, lookY: -.5 }], [a17 + 10.6, 'wow', { lookX: -1, lookY: -.6 }],
      [a18 + .5, 'calm', { lookX: -1, lookY: -.3 }], [a18 + 5.6, 'shy', { lookX: -1, lookY: -.3 }], [a18 + 10.0, 'idea', { lookX: -.2, lookY: -1 }]], {}, 'pD');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.crocus, Z.mint]);
    if (t > D_END - .3) brushWipe((t - (D_END - .3)) / .6, [Z.fieldDk, Z.fsky]);
  }


  // ================================ E: the melon field, two years (D_END – E_END) ================================
  const GROUND = 900, HORIZ = 600;
  function fieldBg(t, o = {}) {
    const w = o.winter || 0;
    boilSeed('fsk'); paint(viewRect(80), { wash: mixCol(Z.fsky, '#C9CED6', w), ink: null });
    for (let i = 0; i < 5; i++) { const x = hash(i + 3) * 2400 - 200 + 40 * wob(t, .03, i), y = 80 + hash(i + 7) * 300; if (!inView(x, y, 300)) continue; boilSeed('fcl' + i); paint(cloudPts(x, y, 160 + 60 * hash(i), 60 + 20 * hash(i + 1), 4, i), { wash: mixCol(PAL.cream, '#E3E6EA', w), washOp: 220, ink: null }); }
    boilSeed('fgr'); paint(rectPts(-400, HORIZ, W + 800, 900), { wash: mixCol(Z.field, Z.snow, w), fill: mixCol(Z.fieldDk, '#D9DFE5', w), fillOp: 60, tex: .5, ink: null });
    boilSeed('fhz'); inkLine([[-400, HORIZ], [W + 400, HORIZ]], 1.4, mixCol(PAL.ink, Z.field, .4), 'ink', 0);
    for (let i = 0; i < 4; i++) { boilSeed('fur' + i); const y = HORIZ + 70 + i * 95; paint(rectPts(-400, y, W + 800, 22 + i * 6), { wash: mixCol(Z.soilF, Z.snow, w * .9), washOp: 150, ink: null }); }
    if (w > .02) for (let i = 0; i < 60; i++) { const x = frac(hash(i + 1) + .03 * Math.sin(t + i)) * W, y = frac(hash(i * 3 + 2) + t * (.08 + .05 * hash(i))) * H; boilSeed('snw' + i); paint(ellPts(x, y, 5, 5, 8), { wash: PAL.cream, washOp: 255 * w, ink: null }); }
  }
  function mFlower(x, y, s, open, key, o = {}) {                        // a melon flower: five yellow petals; female ones carry a tiny striped melon below
    if (open <= .02 && !o.female) return;
    if (o.female) { const r = (o.ovary ?? 1) * 22 * s; melonWhole(x, y + 30 * s + r * .6, r * 1.2, r, key + 'ov'); }
    if (open <= .02) return; const q = backOut(clamp(open)) * s;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i / 5 * TAU; boilSeed('mfp' + key + i); paint(ellPts(x + Math.cos(a) * 22 * q, y + Math.sin(a) * 22 * q, 24 * q, 15 * q, 14, 0, a), { wash: Z.flower, fill: Z.flowerDk, fillOp: 40, ink: PAL.ink, sw: .9 }); }
    boilSeed('mfc' + key); paint(ellPts(x, y, 10 * q, 10 * q, 12), { wash: o.female ? Z.leafDk : Z.flowerDk, ink: PAL.ink, sw: .8 });
    if (o.pollen) for (let i = 0; i < 7; i++) { const a = i * 2.4; paint(ellPts(x + Math.cos(a) * 7 * q, y + Math.sin(a) * 7 * q, 3.2 * q, 3.2 * q, 6), { wash: Z.gold2, ink: null }); }
  }
  function vine(x0, x1, y, s, g, key, o = {}) {                         // a melon vine creeping along the ground, with lobed leaves; big → a polyploid
    if (g <= .02) return; const big = o.big || 0, xe = lerp(x0, x1, g), P = [];
    for (let i = 0; i <= 12; i++) { const f = i / 12, x = lerp(x0, xe, f); P.push([x, y - 8 * s - 10 * s * Math.sin(f * 7 + key.length)]); }
    boilSeed('vn' + key); inkLine(P, (4 + 3 * big) * s, Z.stem, 'ink', .5);
    const n = Math.max(1, Math.round(5 * g));
    for (let i = 0; i < n; i++) { const f = (i + .6) / 5.4, x = lerp(x0, x1, f), ly = y - (40 + 24 * big) * s, r = (40 + 26 * big) * s * clamp(g * 1.5 - f * .5);
      if (r < 4 || x > xe + 10) continue; boilSeed('vl' + key + i);
      inkLine([[x, y - 10 * s], [x + 6 * s, ly + r * .6]], 2 * s, Z.stem, 'ink', .3);
      paint(cloudPts(x + 8 * s, ly, r, r * .78, 5, i * 1.3 + key.length), { wash: mixCol(Z.leaf, Z.leafDk, .15 * (i % 2)), fill: Z.leafDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: .9 }); }
  }
  function brush(h, ang, gold, key) { push(); translate(h[0], h[1]); rotate(ang); boilSeed('bru' + key); paint(rrPts(-6, -70, 12, 74, 5), { wash: Z.handle, ink: PAL.ink, sw: .9 }); paint([[-8, 2], [8, 2], [5, 26], [0, 32], [-5, 26]], { wash: mixCol('#E8D8B8', Z.gold2, gold), ink: PAL.ink, sw: .8 }); pop(); }
  function bubble(x, y, r, k, key, fn, col = Z.cellW) {                // a round inset that pops open (world space)
    if (k <= .02) return; const q = backOut(k), rr = r * q;
    boilSeed('bb' + key); paint(ellPts(x, y, rr + 10, rr + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 }); paint(ellPts(x, y, rr, rr, 36), { wash: col, ink: null });
    if (q > .7) { push(); translate(x, y); scale(q); translate(-x, -y); fn(x, y, r); pop(); }
  }
  function sun(x, y, r, k, key) { if (k <= .02) return; boilSeed('sn' + key); const q = backOut(k); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; inkLine([[x + Math.cos(a) * r * 1.25 * q, y + Math.sin(a) * r * 1.25 * q], [x + Math.cos(a) * r * 1.6 * q, y + Math.sin(a) * r * 1.6 * q]], 3 * q, Z.goldDk, 'ink', 0); } paint(ellPts(x, y, r * q, r * q, 18), { wash: Z.sun, ink: PAL.ink, sw: 1 }); }
  // the field, year one (L19–L21) and year two (L22): returns nothing; Pip is drawn here
  function fieldView(t) {
    const a19 = L(19), a20 = L(20), a21 = L(21), a22 = L(22), a23 = L(23);
    const winter = seg(t, a21 + 8.4, a21 + 9.4) * (1 - seg(t, a22 - .9, a22 - .1)), yr2 = t > a22 - .5;
    const c = camK(t, [[D_END, [860, 640, 1.25]], [a20 - .6, [860, 640, 1.25]], [a20 + .4, [1000, 640, 1.25]], [a23 - .2, [1000, 640, 1.25]], [a23 + 1.5, [1020, 840, 2.8]]]);
    cam(c, t, .5);
    fieldBg(t, { winter });
    sun(350, 300, 40, seg(t, a19 + 2.3, a19 + 2.9) * (yr2 ? 0 : 1) + (yr2 ? seg(t, a22 + .2, a22 + .8) : 0), 'yr' + (yr2 ? 2 : 1));
    if (yr2) sun(460, 300, 40, seg(t, a22 + .5, a22 + 1.1), 'yr2b');
    const plantsOut = winter > .5;
    let femaleAt = [980, GROUND - 120], maleAt = [1450, GROUND - 110];
    if (!yr2 && !plantsOut) {
      // year one: the 2n seedling → colchicine → a 4n vine; its female flower ← pollen from a 2n plant; the fruit with 3n seeds
      const grow = ease(seg(t, a19 + 6.8, a19 + 8.3));
      if (grow < 1) { boilSeed('sdl1'); const h = 90 + 40 * grow; paint(ribbon([[520, GROUND], [524, GROUND - h * .6], [520, GROUND - h]], 10, 7), { wash: Z.stem, ink: PAL.ink, sw: .8 });
        for (const sd of [-1, 1]) paint(ellPts(520 + sd * 44, GROUND - h - 6, 44 * (1 + grow), 18 * (1 + grow), 14, 0, sd * -.35), { wash: Z.leaf, ink: PAL.ink, sw: .9 }); }
      vine(480, 1180, GROUND, 1.25, grow, 'v4', { big: 1 });
      const fOpen = popIn(t, a20 - .2, .5), swell = ease(seg(t, a21 + .1, a21 + 1.7));
      if (grow > .9) mFlower(femaleAt[0], femaleAt[1], 1.7, fOpen * (1 - swell), 'ff1', { female: true, ovary: 1 + 2.1 * swell, pollen: t > a20 + 4.4 });
      holdRing(femaleAt[0], femaleAt[1], 70, 70, fade(t, a20 + .2, a20 + 2.4, .3), Z.gold, 'ffr', 4);
      if (t > a20 + 2.4) { vine(1320, 1640, GROUND, .9, ease(seg(t, a20 + 2.4, a20 + 3.0)), 'v2a'); mFlower(maleAt[0], maleAt[1] + 30, 1.4, popIn(t, a20 + 2.8, .4), 'mf1'); }
    }
    if (yr2) {
      // year two: plant the black seeds; a 3n vine; 2n pollen onto its female flower; auxin; the fruit
      for (let i = 0; i < 3; i++) { const k = seg(t, a22 + .3 + i * .35, a22 + .6 + i * .35); if (k > 0 && t < a22 + 2.2) { boilSeed('bs' + i); paint(ellPts(640 + i * 60, lerp(GROUND - 60, GROUND - 6, easeIn(k)), 10, 6, 10), { wash: Z.seed, ink: null }); } }
      const grow = ease(seg(t, a22 + 1.8, a22 + 3.6)), fOpen = popIn(t, a22 + 3.4, .5), swell = ease(seg(t, a22 + 11.9, a22 + 13.2));
      vine(560, 1220, GROUND, 1.05, grow, 'v3');
      femaleAt = [1020, GROUND - 110];
      if (grow > .9) mFlower(femaleAt[0], femaleAt[1], 1.6, fOpen * (1 - swell), 'ff2', { female: true, ovary: 1 + 2.3 * swell, pollen: t > a22 + 8.2 });
      vine(1320, 1640, GROUND, .9, ease(seg(t, a22 + 3.4, a22 + 4.0)), 'v2b'); mFlower(maleAt[0], maleAt[1] + 30, 1.4, popIn(t, a22 + 3.8, .4), 'mf2');
      // auxin: gold motes run into the ovary
      const ax = fade(t, a22 + 10.0, a22 + 12.2, .3);
      if (ax > .02) for (let i = 0; i < 9; i++) { const f = frac(t * .9 + i / 9), p = lerp2([femaleAt[0] + 60 * Math.cos(i * 2.1), femaleAt[1] - 40 + 30 * Math.sin(i)], [femaleAt[0], femaleAt[1] + 60], f); boilSeed('aux' + i); paint(starPts(p[0], p[1], 9 * ax, .45, 4, i), { wash: Z.gold2, ink: Z.goldDk, sw: .6 }); }
      holdRing(femaleAt[0], femaleAt[1] + 64, 50, 40, ax, Z.gold, 'axr', 3);
    }
    // Pip in the field: walks to the seedling, drips; brushes pollen male → female; plants seeds
    const keysP = [[D_END, 'happy', { lookX: 1 }], [a19 + 3.4, 'calm', { lookX: 1, lookY: .6 }], [a19 + 6.9, 'wow', { lookX: 1, lookY: .2 }], [a19 + 9.0, 'happy', { lookX: .2, lookY: -.8 }],
      [a20 + .3, 'calm', { lookX: 1, lookY: .3 }], [a20 + 4.6, 'smug', { lookX: 1 }], [a20 + 9.6, 'happy', { lookY: -.8 }], [a21 + .3, 'wow', { lookX: 1 }], [a21 + 5.0, 'calm', { lookY: -.8 }],
      [a21 + 8.6, 'sleepy'], [a22 - .3, 'happy', { lookX: 1, lookY: .5 }], [a22 + 4.2, 'calm', { lookX: 1 }], [a22 + 8.3, 'calm', { lookX: 1, lookY: .2 }], [a22 + 12.2, 'wow', { lookX: 1 }], [a23 + .2, 'confused', { lookX: 1, lookY: -.2 }]];
    const xk = [[D_END, 160], [a19 + .1, 160], [a19 + 2.4, 400], [a20 + 2.4, 400], [a20 + 2.9, 1340], [a20 + 3.4, 1340], [a20 + 4.2, 880], [a20 + 5.6, 880], [a21 - .3, 880], [a21 + .6, 720], [a21 + 8.0, 720], [a21 + 9.0, 600], [a22 + 2.2, 600],
      [a22 + 4.2, 600], [a22 + 4.6, 1340], [a22 + 5.6, 1340], [a22 + 6.4, 920], [a22 + 7.4, 920], [a22 + 8.2, 780], [a23, 780]];
    const px = kf(t, xk, ease), pxN = kf(t + .05, xk, ease), moving = Math.abs(pxN - px) > .5, dir = Math.sign(pxN - px) || 1;
    const mood = K.act(t, keysP);
    let o = { ...mood, walk: moving ? t * 6 : 0, flip: moving ? dir < 0 : (t > a20 + 2.9 && t < a20 + 4.3) || (t > a22 + 4.6 && t < a22 + 6.5) };
    const drip = t > a19 + 3.3 && t < a19 + 6.2, brushing = (t > a20 + 2.4 && t < a20 + 5.6) || (t > a22 + 4.2 && t < a22 + 7.4), planting = t > a22 + .2 && t < a22 + 1.8;
    const lift = ease(seg(t, a19 + 3.3, a19 + 3.9)) * (1 - ease(seg(t, a19 + 5.8, a19 + 6.2))), dripAt = [lerp(2.0, 2.1, lift), lerp(-3.0, -6.6, lift)];
    if (drip) o = { ...o, armF: { at: dripAt } };
    if (brushing) o = { ...o, armF: { at: [2.4, -3.4] } };
    if (planting) o = { ...o, armF: { at: [2.2, -.6 - .6 * Math.abs(Math.sin(t * 5))] } };
    if (!plantsOut || yr2) pip(px, GROUND, 36, { ...o, key: 'pE' });
    else pip(px, GROUND, 36, { ...o, key: 'pE' });
    if (drip) { const h = K.hand(px, GROUND, 36, dripAt, { flip: o.flip }), DA = -.45 * lift, tip = dropTip(h, DA, .6); dropper(tip[0], tip[1], .7 - .15 * seg(t, a19 + 4.7, a19 + 5.15), 'de', DA, .6);
      if (t < a19 + 5.15) bead(tip[0], tip[1], seg(t, a19 + 4.7, a19 + 5.15) * lift, 'de');
      else drop(lerp(tip[0], 520, seg(t, a19 + 5.15, a19 + 5.45)), lerp(tip[1] + 12, GROUND - 96, easeIn(seg(t, a19 + 5.15, a19 + 5.45))), seg(t, a19 + 5.12, a19 + 5.45), 'de'); }
    if (t > a19 + 5.4 && t < a19 + 6.0) K.burst(520, GROUND - 92, 30, seg(t, a19 + 5.45, a19 + 5.9), Z.colch, 'dsp');
    { const soak = fade(t, a19 + 5.45, a19 + 7.0, .3); if (soak > .02 && !yr2) { boilSeed('dsk'); paint(ellPts(520, GROUND - 94, 12, 8, 12), { wash: Z.colch, washOp: 200 * soak, ink: null }); } }
    if (brushing) { const h = K.hand(px, GROUND, 36, [2.4, -3.4], { flip: o.flip }); brush(h, o.flip ? -.5 : .5, t > (yr2 ? a22 + 4.6 : a20 + 2.9) ? 1 : 0, 'be'); }
    // insets above: the cells
    if (!yr2) {
      bubble(520, 410, 180, seg(t, a19 + 3.3, a19 + 3.8) * (1 - seg(t, a20 - .4, a20)), 'i19', (x, y) => nucleusSets(x, y, .78, t < a19 + 8.7 ? [Z.s1, Z.s2] : [Z.s1, Z.s2, Z.s1, Z.s2], t, { key: 'n19', pops: t < a19 + 8.7 ? null : [0, 0, a19 + 8.8, a19 + 9.1] }));
      const eggK = seg(t, a20 + 5.1, a20 + 5.6) * (1 - seg(t, a21 + 4.6, a21 + 5.0)), fuse = ease(seg(t, a20 + 9.2, a20 + 10.0));
      bubble(900, 410, 190, eggK, 'i20', (x, y) => {
        if (fuse < 1) { nucleusSets(x - 70 * (1 - fuse) * 0, y, .62, [Z.s1, Z.s2], t, { key: 'egg' });
          if (t > a20 + 7.2) { const sx = lerp(x + 150, x, fuse), sy = lerp(y - 110, y + 70, fuse); boilSeed('spi'); paint(ellPts(sx, sy, 60, 36, 18), { wash: '#F2E6CF', ink: PAL.ink, sw: 1 }); setRow(sx, sy, .42, Z.s3, t, a20 + 7.3, 'spr'); } }
        else nucleusSets(x, y, .62, [Z.s1, Z.s2, Z.s3], t, { key: 'zyg' });
      });
      if (t > a21 + 1.8 && t < a21 + 8.4) {
        const fk = seg(t, a21 + 1.8, a21 + 2.3);
        bubble(1440, 410, 180, fk, 'i21', (x, y) => melonFace(x, y, 150, 'black', 'm21'));
        if (t > a21 + 2.9) cards(1440, 640, .7, 3, 's21', { pops: [a21 + 3.0, a21 + 3.1, a21 + 3.2], t });
        bubble(980, 410, 180, seg(t, a21 + 4.9, a21 + 5.4), 'i21b', (x, y) => nucleusSets(x, y, .74, [Z.s1, Z.s2, Z.s1, Z.s2], t, { key: 'n21' }), Z.tissue);
      }
    }
    camEnd();
  }
  // L23: inside the 3n ovule: three of every kind can't pair; at random one or two go each way
  const TK = [[150, -200, -120], [110, 40, -150], [70, 180, 40]];       // kind: length, x, y (cluster centres)
  function meioView(t) {
    const a = L(23);
    cam([960, 540, 1], t, .5);
    ground(Z.tissue, t, { key: 'mv', blob: Z.tissueBlob, n: 5 });
    const pair = ease(seg(t, a + 6.8, a + 7.6)), tang = seg(t, a + 8.5, a + 9.6), ana = ease(seg(t, a + 10.0, a + 11.6)), cut = ease(seg(t, a + 11.4, a + 12.4));
    const cx = 900, cy = 540, P = [];
    for (let i = 0; i < 48; i++) { const an = i / 48 * TAU, w = 1 - .4 * cut * Math.exp(-Math.pow(Math.sin(an) / .3, 2)); P.push([cx + Math.cos(an) * 420 * w, cy + Math.sin(an) * (360 + 60 * cut)]); }
    boilSeed('mvc'); paint(P, { wash: Z.cyto, fill: Z.cytoDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.6 });
    // which copy goes up (−1) or down (+1) for each kind: lopsided on purpose
    const GO = [[-1, 1, 1], [-1, 1, -1], [1, 1, -1]], COL = [Z.s1, Z.s2, Z.s3];
    TK.forEach(([len, kx, ky], k) => {
      for (let j = 0; j < 3; j++) {
        const pop = popIn(t, a + 2.4 + k * .3 + j * .08, .35); if (pop <= .02) continue;
        let x = cx + kx + (j - 1) * 44, y = cy + ky, ang = Math.PI / 2 + (j - 1) * .15;
        if (j < 2) { x = lerp(x, cx + kx + (j - .5) * 30, pair); } else { x += 40 * pair + 18 * Math.sin(t * 6) * pair * (1 - tang); ang += .5 * pair; }
        ang += tang * .9 * Math.sin(t * 7 + j * 2 + k) * (1 - ana); x += tang * 20 * Math.sin(t * 5 + j + k) * (1 - ana);
        const tgtY = cy + GO[k][j] * (220 + 40 * cut) + (j - 1) * 6, tgtX = cx + kx * .7 + (j - 1) * 50;
        x = lerp(x, tgtX, ana); y = lerp(y, tgtY, ana); ang = lerp(ang, Math.PI / 2, ana);
        rod(x, y, len * pop, 30 * pop, ang, COL[j], 'mv' + k + j);
      }
      holdRing(cx + kx, cy + ky, 120, 120 + len * .3, fade(t, a + 4.4 + k * .5, a + 6.4, .3), Z.gold, 'mk' + k, 3);
      if (t > a + 7.0 && t < a + 8.6) K.cross(cx + kx + 110, cy + ky - 90, 50, seg(t, a + 7.2 + k * .15, a + 7.6 + k * .15), 'mx' + k);
      if (t > a + 10.2 && t < a + 13.8) pipEmote('question', cx + kx * .7 + 90, cy - 10, 18, 1, 'mq' + k);
    });
    camEnd();
    host(1760, 985, 28, t, [[a + 1.6, 'calm', { lookX: -1, lookY: -.6 }], [a + 7.4, 'worried', { lookX: -1, lookY: -.5 }], [a + 9.0, 'dizzy'], [a + 11.8, 'confused', { lookX: -1, lookY: -.5 }]], {}, 'pE2');
  }
  // L24: eleven kinds must all come out right: about one in a thousand; then the white dots, explained
  const SLOT = [1, 2, 2, 1, 1, 2, 1, 2, 2, 1, 1];
  function oddsView(t) {
    const a = L(24);
    const c = camK(t, [[a - .1, [960, 540, 1]], [a + 9.1, [960, 540, 1]], [a + 9.2, [960, 540, 1]], [a + 10.2, [960, 540, 1]], [a + 11.2, [1230, 520, 2.0]]]);
    cam(c, t, .5);
    if (t < a + 9.2) {
      ground(Z.tissue, t, { key: 'od', blob: Z.tissueBlob, n: 5 });
      SLOT.forEach((n, i) => { const k = popIn(t, a + .3 + i * .2, .3), dim = seg(t, a + 3.0, a + 3.4); if (k <= .02) return; const x = 960 + (i - 5) * 150, y = 230 - 80 * dim;
        boilSeed('sl' + i); paint(rrPts(x - 54 * k, y - 60 * k, 108 * k, 120 * k, 14 * k), { wash: PAL.cream, ink: PAL.ink, sw: 1.1 });
        for (let j = 0; j < n; j++) rod(x + (j - (n - 1) / 2) * 26 * k, y, (60 - i * 2) * k, 18 * k, Math.PI / 2, Z.s1, 'slr' + i + j); });
      const grid = seg(t, a + 3.1, a + 4.6), dieK = seg(t, a + 5.5, a + 7.2);
      for (let r = 0; r < 10; r++) for (let q = 0; q < 26; q++) { const x = 960 + (q - 12.5) * 46, y = 400 + r * 46, k = seg(grid, (r * 26 + q) / 300, (r * 26 + q) / 300 + .1); if (k <= .02) continue;
        const gold = r === 5 && q === 17; boilSeed('gm' + r + '_' + q);
        paint(ellPts(x, y, 16 * backOut(k) * (gold ? 1.1 : 1 - .45 * dieK), 16 * backOut(k) * (gold ? 1.1 : 1 - .55 * dieK), 10), { wash: gold ? Z.gold2 : mixCol('#D9C9C4', '#B8ADA8', dieK), ink: PAL.ink, sw: .6 }); }
      holdRing(960 + 4.5 * 46, 400 + 5 * 46, 34, 34, fade(t, a + 4.5, a + 9.0, .3), Z.gold, 'od1', 4);
    } else {
      // the seedless slice again; push in on one white dot: an empty seed coat
      ground(Z.porch, t, { key: 'od2', blob: Z.porchBlob, n: 4 });
      melonFace(960, 560, 380, 'white', 'odf');
      const d = dotAt(960, 560, 380, 5);
      holdRing(d[0], d[1], 30, 24, fade(t, a + 9.8, a + 11.0, .3), Z.gold, 'cdot', 3);
      bubble(d[0] + 160, d[1] - 50, 140, seg(t, a + 10.9, a + 11.5), 'coat', (x, y) => { boilSeed('coat'); paint(ellPts(x, y, 90, 56, 24, 0, .3), { wash: Z.dot, ink: PAL.ink, sw: 1.4 }); inkLine(ellPts(x, y, 66, 36, 24, 0, .3).concat([[x + 63, y + 20]]), 1.2, Z.dotDk, 'inkfine', .5); }, Z.flesh);
    }
    camEnd();
    host(1760, 985, 28, t, [[a, 'calm', { lookX: -1, lookY: -.8 }], [a + 4.6, 'wow', { lookX: -1, lookY: -.4 }], [a + 7.0, 'sad', { lookX: -1, lookY: -.4 }], [a + 9.4, 'calm', { lookX: -1, lookY: -.5 }], [a + 11.6, 'idea', { lookX: -1, lookY: -.6 }]], {}, 'pE3');
  }
  // L25: every year a new cross; 80 years ago, in sepia
  function loopView(t) {
    const a = L(25);
    cam([960, 540, 1], t, .4);
    fieldBg(t, {});
    const R = [900, 500], rad = 310, items = [[-2.3, 'f4'], [-.85, 'f2'], [.75, 'sd'], [2.3, 'ml']];
    items.forEach(([an, kind], i) => { const k = popIn(t, a + .3 + i * .6, .4); if (k <= .02) return; const x = R[0] + Math.cos(an) * rad * 1.35, y = R[1] + Math.sin(an) * rad * .9;
      push(); translate(x, y); scale(k * 1.35);
      if (kind === 'f4') { mFlower(0, -20, 2.2, 1, 'lf4', { female: true }); cards(0, 110, .6, 4, 'lc4', { cols: [Z.s1, Z.s2, Z.s1, Z.s2] }); }
      else if (kind === 'f2') { mFlower(0, 0, 2.0, 1, 'lf2'); cards(0, 110, .6, 2, 'lc2', { cols: [Z.s3, Z.s4] }); }
      else if (kind === 'sd') { for (let j = 0; j < 5; j++) { boilSeed('lsd' + j); paint(ellPts((j - 2) * 34, -10 + 8 * (j % 2), 14, 9, 10, 0, j), { wash: Z.seed, ink: null }); } cards(0, 80, .6, 3, 'lc3'); }
      else melonFace(0, 0, 110, 'white', 'lml');
      pop();
      const nx = items[(i + 1) % 4][0], q = seg(t, a + .7 + i * .6, a + 1.3 + i * .6);
      if (q > .02) { const P = []; for (let s2 = 0; s2 <= 16; s2++) { const f = lerp(an + .35, nx - .35 + (i === 3 ? TAU : 0), s2 / 16 * q); P.push([R[0] + Math.cos(f) * rad * 1.35, R[1] + Math.sin(f) * rad * .9]); } boilSeed('lar' + i); inkLine(P, 4, Z.goldDk, 'ink', .4);
        if (q > .95) { const e = P[16], b = P[14], ang = Math.atan2(e[1] - b[1], e[0] - b[0]); paint([[e[0] + Math.cos(ang) * 12, e[1] + Math.sin(ang) * 12], [e[0] + Math.cos(ang + 2.4) * 18, e[1] + Math.sin(ang + 2.4) * 18], [e[0] + Math.cos(ang - 2.4) * 18, e[1] + Math.sin(ang - 2.4) * 18]], { wash: Z.goldDk, ink: null }); } }
    });
    for (let i = 0; i < 8; i++) sun(560 + i * 110, 70, 24, seg(t, a + 3.0 + i * .5, a + 3.4 + i * .5), 'ly' + i);
    const sep = seg(t, a + 7.7, a + 8.6);
    if (sep > .02) { boilSeed('sep'); paint(viewRect(80), { wash: Z.sepia, washOp: 150 * sep, ink: null });
      const gk = seg(t, a + 8.2, a + 9.2); if (gk > .02) { boilSeed('gh'); const gx = 1600, gy = 640; inkLine([[gx - 200, gy], [gx - 200, gy - 200 * gk], [gx, gy - 330 * gk], [gx + 200, gy - 200 * gk], [gx + 200, gy]], 2.4, '#6E5236', 'ink', .1);
        for (let i = -1; i <= 1; i++) inkLine([[gx + i * 100, gy], [gx + i * 100, gy - (i ? 250 : 330) * gk]], 1.4, '#6E5236', 'inkfine', 0); } }
    camEnd();
    host(1760, 985, 28, t, [[a, 'calm', { lookX: -1, lookY: -.5 }], [a + 3.2, 'calm', { lookX: -.6, lookY: -1 }], [a + 8.6, 'wow', { lookX: -1, lookY: -.4 }], [a + 11.0, 'happy', { lookX: -1, lookY: -.5 }]], {}, 'pE4');
  }
  // L26: heritable (the 3n melon) vs not (the auxin tomato)
  function tomato(x, y, r, seeds, key) { boilSeed('tm' + key); paint(ellPts(x, y, r, r * .9, 28), { wash: Z.tomato, fill: Z.tomatoDk, fillOp: 50, ink: PAL.ink, sw: 1.3 });
    if (seeds != null) { paint(ellPts(x, y, r * .78, r * .7, 24), { wash: '#F08A6E', ink: null }); for (let i = 0; i < 3; i++) { const an = i / 3 * TAU - .5; paint(ellPts(x + Math.cos(an) * r * .38, y + Math.sin(an) * r * .34, r * .26, r * .2, 14, 0, an), { wash: '#F7B9A0', ink: mixCol(PAL.ink, Z.tomato, .4), sw: .7 });
      if (seeds) for (let j = 0; j < 3; j++) paint(ellPts(x + Math.cos(an) * r * (.3 + j * .06), y + Math.sin(an) * r * .34 + (j - 1) * r * .08, r * .04, r * .03, 8), { wash: '#F6E7A8', ink: PAL.ink, sw: .4 }); } }
    else for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * .4; paint(ellPts(x + Math.cos(an) * r * .25, y - r * .85 + Math.sin(an) * r * .1, r * .22, r * .07, 10, 0, an), { wash: Z.tomatoLeaf, ink: PAL.ink, sw: .6 }); } }
  function compareView(t) {
    const a = L(26);
    cam([960, 540, 1], t, .4);
    fieldBg(t, {});
    for (const [x, key] of [[500, 'cmL'], [1360, 'cmR']]) { boilSeed(key); paint(rrPts(x - 380, 150, 760, 700, 30), { wash: PAL.cream, washOp: 230, ink: PAL.ink, sw: 1.4 }); }
    // left: the seedless melon; its cell has three sets: changed genes → heritable ✓
    melonFace(330, 370, 140, 'white', 'cmm');
    bubble(680, 370, 150, seg(t, a + .6, a + 1.1), 'cmc', (x, y) => nucleusSets(x, y, .52, [Z.s1, Z.s2, Z.s3], t, { key: 'cmn' }));
    K.check(500, 700, 120, seg(t, a + 2.6, a + 3.0), 'cmk');
    // right: a tomato flower painted with auxin → a seedless tomato, two sets as ever → its seedlings bear seeded fruit
    const paintK = seg(t, a + 5.0, a + 6.0), fruit = popIn(t, a + 6.3, .45);
    mFlower(1140, 330, 1.6, 1 - seg(t, a + 6.1, a + 6.5), 'tf', { female: true, ovary: .6 });
    if (paintK > 0 && paintK < 1) { brush([1140 + 60 - 30 * Math.sin(paintK * 9), 260], -.6, 1, 'tb'); for (let i = 0; i < 4; i++) K.sparkle(1140 + (i - 1.5) * 20, 330, 20, seg(paintK, i * .2, i * .2 + .4), Z.gold2); }
    if (fruit > .02) tomato(1170, 380, 110 * fruit, false, 'tf1');
    bubble(1530, 370, 150, seg(t, a + 7.9, a + 8.4), 'tmc', (x, y) => nucleusSets(x, y, .52, [Z.s1, Z.s2], t, { key: 'tmn' }));
    arrow(1170, 520, 1170, 640, seg(t, a + 9.4, a + 9.9), Z.gold, 'tar', 12);
    if (t > a + 9.8) tomato(1170, 740, 90 * popIn(t, a + 9.8, .4), true, 'tf2');
    K.cross(1420, 720, 110, seg(t, a + 10.4, a + 10.8), 'tmx');
    camEnd();
    host(960, 1000, 26, t, [[a, 'calm', { lookX: -1, lookY: -.6 }], [a + 2.8, 'happy', { lookX: -1, lookY: -.6 }], [a + 5.2, 'calm', { lookX: 1, lookY: -.7 }], [a + 10.6, 'smug', { lookX: 1, lookY: -.4 }]], {}, 'pE5');
  }
  function shotE(t, lt, dur) {
    K.setT(t);
    const a23 = L(23), a24 = L(24), a25 = L(25), a26 = L(26);
    if (t < a23 + 1.6) fieldView(t);
    else if (t < a24 - .1) meioView(t);
    else if (t < a25 - .1) oddsView(t);
    else if (t < a26 - .1) loopView(t);
    else compareView(t);
    flash(near(t, a23 + 1.6, .17) * 1.1 + near(t, a24 - .1, .15) * .9 + near(t, a24 + 9.2, .15) * .9 + near(t, a25 - .1, .15) * .9 + near(t, a26 - .1, .15) * .9, PAL.cream);
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.fieldDk, Z.fsky]);
    if (t > E_END - .3) brushWipe((t - (E_END - .3)) / .6, [Z.gold2, Z.recap]);
  }


  // ================================ R2: recap, the chain (E_END – R2_END) ================================
  function shotR2(t, lt, dur) {
    K.setT(t);
    const a = L(27);
    cam([960, 540, 1], t, .4);
    ground(Z.recap, t, { key: 'R2', blob: Z.recapBlob, n: 5 });
    push(); translate(960, 530); scale(1.1); translate(-910, -470);
    const st = [[260, 2, a + .5, [Z.s1, Z.s2]], [660, 4, a + 3.4, [Z.s1, Z.s2, Z.s1, Z.s2]], [1100, 3, a + 7.4, null], [1590, 0, a + 9.6, null]];
    st.forEach(([x, n, t0, cols], i) => { const k = popIn(t, t0, .45); if (k <= .02) return;
      if (n) { cellBall(x, 470, 150 * k, '#F6E2D6', 'r2c' + i); cards(x, 470, .8, n, 'r2k' + i, { k, cols: cols || SETC }); }
      else { melonFace(x, 470, 150 * k, 'white', 'r2m'); } });
    arrow(425, 470, 495, 470, seg(t, a + 1.2, a + 1.8), Z.colchDk, 'r2a1', 13); if (t > a + 1.0) dropper(460, 380, .7, 'r2d');
    // 4n ♀ × 2n ♂ → 3n
    const xk = popIn(t, a + 5.2, .4); if (xk > .02) { cellBall(890, 760, 80 * xk, '#F6E2D6', 'r2p'); cards(890, 760, .55, 2, 'r2pk', { k: xk, cols: [Z.s3, Z.s4] }); plusMark(830, 640, 22, xk, Z.gold2, 'r2x'); }
    arrow(805, 470, 935, 470, seg(t, a + 6.6, a + 7.2), Z.gold, 'r2a2', 13);
    arrow(1265, 470, 1415, 470, seg(t, a + 8.6, a + 9.2), Z.gold, 'r2a3', 13);
    if (t > a + 8.0 && t < a + 9.8) for (let i = 0; i < 3; i++) { const an = t * 5 + i * 2.1; rod(1100 + Math.cos(an) * 40, 650 + Math.sin(an) * 20, 60, 18, an, SETC[i], 'r2t' + i); }
    pop();
    camEnd();
    host(1300, 1000, 26, t, [[E_END, 'calm', { lookX: -1, lookY: -.6 }], [a + 3.6, 'calm', { lookX: -.5, lookY: -.6 }], [a + 7.6, 'happy', { lookX: .3, lookY: -.6 }], [a + 10.0, 'smug', { lookX: 1, lookY: -.5 }]], {}, 'pR2');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.gold2, Z.recap]);
    if (t > R2_END - .3) brushWipe((t - (R2_END - .3)) / .6, [Z.b5, Z.aqua]);
  }

  // ================================ F: haploid breeding (R2_END – F_END) ================================
  // a culture flask: an Erlenmeyer with a layer of solid medium; o.plug 0..1 pushes a cotton plug into its neck (open until then)
  function flask(x, y, s, key, o = {}) {
    if (s <= .02) return; boilSeed('fk' + key);
    paint([[x - 30 * s, y - 210 * s], [x + 30 * s, y - 210 * s], [x + 30 * s, y - 130 * s], [x + 120 * s, y], [x - 120 * s, y], [x - 30 * s, y - 130 * s]], { wash: Z.flask, ink: PAL.ink, sw: 1.3 });
    paint(rrPts(x - 36 * s, y - 218 * s, 72 * s, 12 * s, 5 * s), { wash: Z.flask, ink: PAL.ink, sw: 1 });                                        // the lip
    paint([[x - 84 * s, y - 52 * s], [x + 84 * s, y - 52 * s], [x + 112 * s, y - 8 * s], [x - 112 * s, y - 8 * s]], { wash: Z.jelly, fill: Z.jellyDk, fillOp: 40, ink: null });
    inkLine([[x - 70 * s, y - 40 * s], [x - 22 * s, y - 120 * s]], 2.2 * s, mixCol(Z.flask, '#FFFFFF', .7), 'ink', 0);                             // glass highlight
    const pk = clamp(o.plug || 0); if (pk > .02) { const py = lerp(y - 300 * s, y - 196 * s, easeOut(pk)); boilSeed('fkp' + key);
      paint(cloudPts(x, py - 22 * s, 40 * s, 26 * s, 5, 2.3), { wash: '#FBF8F1', fill: '#E6DFD0', fillOp: 60, tex: .4, ink: PAL.ink, sw: .9 });
      paint(rrPts(x - 26 * s, py - 10 * s, 52 * s, 44 * s, 10 * s), { wash: '#FBF8F1', fill: '#E6DFD0', fillOp: 50, ink: PAL.ink, sw: .8 }); }
  }
  const JEL = s => 52 * s;                                                     // the medium's surface above the flask's base
  function sprig(x, y, s, key) { boilSeed('sg' + key); paint(ribbon([[x, y], [x + 3 * s, y - 40 * s], [x, y - 70 * s]], 6 * s, 3 * s), { wash: Z.stem, ink: PAL.ink, sw: .6 }); for (const sd of [-1, 1]) paint(ellPts(x + sd * 20 * s, y - 70 * s, 22 * s, 9 * s, 12, 0, sd * -.4), { wash: Z.leaf, ink: PAL.ink, sw: .6 }); }
  function geneDots(x, y, s, cols, key) { cols.forEach((c, i) => { boilSeed('gd' + key + i); rod(x + (i - (cols.length - 1) / 2) * 30 * s, y, 70 * s, 18 * s, Math.PI / 2, mixCol(Z.s1, '#E8E2D6', .5), key + 'r' + i); paint(ellPts(x + (i - (cols.length - 1) / 2) * 30 * s, y - 10 * s, 9 * s, 9 * s, 10), { wash: c, ink: PAL.ink, sw: .7 }); }); }
  function shotF(t, lt, dur) {
    K.setT(t);
    const a28 = L(28), a29 = L(29), a30 = L(30);
    const c = camK(t, [[R2_END, [960, 540, 1]], [a29 - .8, [960, 540, 1]], [a29 - .1, [2960, 540, 1]], [a30 - .8, [2960, 540, 1]], [a30 - .1, [4960, 540, 1]]]);
    cam(c, t, .5);
    ground(Z.aqua, t, { key: 'F', blob: Z.aquaBlob, n: 10, sx: 6000 });
    if (inView(960, 540, 1000)) {
      // L28 opens on the dropper again and one lone set: another use
      const tz = popIn(t, a28 + .3, .45) * (1 - seg(t, a28 + 4.0, a28 + 4.5));
      if (tz > .02) { push(); translate(960, 500); scale(tz); translate(-960, -500); dropper(820, 420, 1.1, 'fz'); card(1080, 520, 1.1, Z.s1, 'fzc', { k: popIn(t, a28 + 2.2, .35) }); pop(); }
      // L28: cross two parents → F1; its anther in a jelly flask → haploid plantlets (one set) → colchicine doubles each
      const p1 = popIn(t, a28 + 4.6, .4), p2 = popIn(t, a28 + 4.8, .4), f1 = popIn(t, a28 + 5.6, .4);
      if (p1 > .02) { plant(200, 660, .85, t, 'fp1', { g: p1 }); geneDots(200, 180, 1.4, [Z.gold, Z.gold], 'g1'); }
      if (p2 > .02) { plant(480, 660, .85, t, 'fp2', { g: p2 }); geneDots(480, 180, 1.4, [Z.s1, Z.s1], 'g2'); }
      plusMark(340, 430, 26, p2, Z.gold2, 'fx'); arrow(600, 430, 690, 430, seg(t, a28 + 5.2, a28 + 5.6), Z.gold, 'fa0', 13);
      if (f1 > .02) { plant(820, 660, .85, t, 'ff1', { g: f1 }); geneDots(820, 180, 1.4, [Z.gold, Z.s1], 'gf'); }
      // the anther goes onto the medium in the open flask, which is then plugged; a callus on it buds three small
      // haploid plantlets (inside the glass); they move out to pots, and the dropper doubles each one's single set
      const FX = 1130, FY = 930, FS = 1.6, surf = FY - JEL(FS), fl = popIn(t, a28 + 6.0, .45);
      const plug = seg(t, a28 + 7.3, a28 + 7.6) * (1 - seg(t, a28 + 8.6, a28 + 8.85));
      flask(FX, FY, FS * fl, 'fl', { plug });
      const an = seg(t, a28 + 6.3, a28 + 7.2), cal = ease(seg(t, a28 + 7.4, a28 + 7.8));
      if (t > a28 + 6.2 && fl > .9) { const p = an < .7 ? arcPt([840, 300], [FX, FY - 230 * FS], 180, ease(an / .7)) : lerp2([FX, FY - 230 * FS], [FX, surf - 10], easeIn((an - .7) / .3));
        boilSeed('anth'); if (cal < .05) paint(ellPts(p[0], p[1], 14, 22, 12, 0, an < 1 ? .4 : 1.45), { wash: Z.flower, ink: PAL.ink, sw: .9 });
        else paint(cloudPts(FX, surf - 12 - 6 * cal, 22 + 26 * cal, 12 + 10 * cal, 5, 1.7), { wash: mixCol(Z.flower, '#F4EFD8', cal), fill: Z.jellyDk, fillOp: 30, ink: PAL.ink, sw: .8 }); }
      const POT = [[1420, 660], [1545, 660], [1670, 660]], PS = .55, soil = 660 - 140 * PS;
      POT.forEach(([x, y], i) => potPlant(x, y, PS * popIn(t, a28 + 8.6 + i * .1, .35), 'hp' + i));
      for (let i = 0; i < 3; i++) {
        const k = popIn(t, a28 + 7.8 + i * .2, .4); if (k <= .02) continue;
        const mv = ease(seg(t, a28 + 8.8 + i * .12, a28 + 9.3 + i * .12)), from = [FX + (i - 1) * 42, surf], to = [POT[i][0], soil];
        const p = mv <= 0 ? from : mv >= 1 ? to : arcPt(from, to, 170, mv); sprig(p[0], p[1], k * lerp(.9, 1.3, mv), 'sp' + i);
        // the set it carries: one, under its pot once it is out; two after the drop
        const cy = 730, one = popIn(t, a28 + 9.3 + i * .12, .3), dbl = popIn(t, a28 + 9.85 + i * .5, .35);
        card(POT[i][0], cy, .5, Z.s1, 'hc' + i, { k: one * (1 - seg(t, a28 + 9.75 + i * .5, a28 + 9.85 + i * .5)) });
        if (dbl > .02) cards(POT[i][0], cy, .5, 2, 'hd' + i, { k: dbl, cols: [Z.s1, Z.s1], step: 52 });
      }
      // the dropper visits each plantlet in turn
      const dk = seg(t, a28 + 9.2, a28 + 9.45) * (1 - seg(t, a28 + 11.0, a28 + 11.3));
      if (dk > .02) { const dx = kf(t, [[a28 + 9.2, 1420], [a28 + 9.75, 1420], [a28 + 10.05, 1545], [a28 + 10.25, 1545], [a28 + 10.55, 1670]], ease), dy = lerp(300, 470, ease(dk));
        dropper(dx, dy, .8 - .1 * seg(t, a28 + 9.4, a28 + 10.8), 'fd', 0, .6);
        for (let i = 0; i < 3; i++) { const t0 = a28 + 9.5 + i * .5; if (t < t0 + .25) bead(POT[i][0], dy, seg(t, t0 - .25, t0) * (Math.abs(dx - POT[i][0]) < 4 ? 1 : 0), 'fb' + i);
          drop(POT[i][0], lerp(dy + 12, soil - 85, easeIn(seg(t, t0, t0 + .22))), seg(t, t0 - .02, t0 + .22), 'fd' + i);
          if (t > t0 + .2 && t < t0 + .6) K.burst(POT[i][0], soil - 88, 24, seg(t, t0 + .22, t0 + .55), Z.colch, 'fsp' + i); } }
    }
    if (inView(2960, 540, 1000)) {
      // L29: every pair matches (pure) → selfed offspring all alike; years of selfing (a long stair) vs one or two years
      const x0 = 2000, pure = popIn(t, a29 + .4, .45);
      bubble(x0 + 330, 360, 230, pure, 'pure', (x, y) => { sprig(x - 80, y + 150, 2.2, 'pp'); geneDots(x + 70, y + 10, 1.9, [Z.gold, Z.gold], 'pg1'); geneDots(x + 150, y + 10, 1.9, [Z.s1, Z.s1], 'pg2'); });
      if (t > a29 + 1.6 && t < a29 + 3.4) for (let i = 0; i < 2; i++) holdRing(x0 + 400 + i * 80, 370, 44, 70, fade(t, a29 + 1.6 + i * .5, a29 + 3.4, .2), Z.gold, 'pr' + i, 3);
      for (let i = 0; i < 4; i++) { const k = popIn(t, a29 + 4.0 + i * .15, .35); if (k <= .02) continue; const x = x0 + 150 + i * 130; sprig(x, 930, 1.7 * k, 'off' + i); geneDots(x, 760, .75 * k, [Z.gold, Z.gold], 'og' + i); }
      arrow(x0 + 330, 620, x0 + 330, 690, seg(t, a29 + 3.6, a29 + 4.0), Z.gold, 'pa', 12);
      const stair = seg(t, a29 + 5.6, a29 + 8.0), short = seg(t, a29 + 8.6, a29 + 9.4);
      for (let i = 0; i < 7; i++) { const k = seg(stair, i / 7, (i + 1) / 7); if (k <= .02) continue; const h = (i + 1) * 52, x = x0 + 900 + i * 92;
        boilSeed('st' + i); paint(rectPts(x, 520 - h, 92, h, 0), { wash: mixCol('#C9DCE0', PAL.cream, .2), ink: PAL.ink, sw: .9 }); sun(x + 46, 520 - h - 34, 16, k, 'sts' + i); }
      for (let i = 0; i < 2; i++) { const k = seg(short, i / 2, (i + 1) / 2); if (k <= .02) continue; const h = (i + 1) * 182, x = x0 + 900 + i * 92;
        boilSeed('sh' + i); paint(rectPts(x, 960 - h, 92, h, 0), { wash: Z.gold2, ink: PAL.ink, sw: .9 }); sun(x + 46, 960 - h - 34, 16, k, 'shs' + i); }
      K.check(x0 + 1240, 820, 110, seg(t, a29 + 10.0, a29 + 10.4), 'fck');
    }
    if (inView(4960, 540, 1000)) {
      // L30: two columns: polyploid (big fruit, more nutrients, even seedless) and haploid (fast, pure)
      const x0 = 4000, l = popIn(t, a30 + 2.6, .45), r = popIn(t, a30 + 8.6, .45);
      if (t > a30 && t < a30 + 2.6) for (let i = 0; i < 3; i++) rod(x0 + 960 + (i - 1) * 90, 520, 150 * popIn(t, a30 + .2 + i * .15, .3) * (1 - seg(t, a30 + 2.1, a30 + 2.5)), 40, Math.PI / 2 + (i - 1) * .2, SETC[i], 'cf' + i);
      for (const [x, k, key] of [[x0 + 500, l, 'cl'], [x0 + 1300, r, 'cr']]) if (k > .02) { boilSeed(key); paint(rrPts(x - 340, 100, 680 * k, 800, 30), { wash: PAL.cream, washOp: 230, ink: PAL.ink, sw: 1.4 }); }
      if (l > .02) { cards(x0 + 500, 240, 1.05, 4, 'c4', { k: l, cols: [Z.s1, Z.s2, Z.s1, Z.s2] });
        const big = popIn(t, a30 + 3.6, .45); if (big > .02) melonWhole(x0 + 380, 540, 180 * big, 135 * big, 'cbig');
        for (let i = 0; i < 3; i++) K.sparkle(x0 + 300 + i * 100, 400, 46, seg(t, a30 + 4.6 + i * .2, a30 + 5.6 + i * .2), Z.gold2);
        const sl = popIn(t, a30 + 6.0, .4); if (sl > .02) melonFace(x0 + 630, 750, 130 * sl, 'white', 'csl'); }
      if (r > .02) { card(x0 + 1150, 240, 1.05, Z.s1, 'c1', { k: r }); arrow(x0 + 1250, 240, x0 + 1340, 240, seg(t, a30 + 9.0, a30 + 9.4), Z.gold, 'ca', 12); cards(x0 + 1440, 240, 1.05, 2, 'c2', { k: popIn(t, a30 + 9.3, .35), cols: [Z.s1, Z.s1] });
        const fast = popIn(t, a30 + 10.0, .4); if (fast > .02) for (let i = 0; i < 2; i++) { const h = (i + 1) * 150 * fast, x = x0 + 1100 + i * 100; boilSeed('cs' + i); paint(rectPts(x, 640 - h, 100, h, 0), { wash: Z.gold2, ink: PAL.ink, sw: .9 }); }
        for (let i = 0; i < 4; i++) { const k = popIn(t, a30 + 11.0 + i * .12, .3); if (k <= .02) continue; const x = x0 + 1170 + i * 110; sprig(x, 860, 1.6 * k, 'cid' + i); geneDots(x, 700, .6 * k, [Z.gold, Z.gold], 'cg' + i); } }
    }
    camEnd();
    host(1760, 985, 28, t, [[R2_END, 'calm', { lookX: -1, lookY: -.5 }], [a28 + 5.8, 'calm', { lookX: -1, lookY: -.2 }], [a28 + 10.6, 'wow', { lookX: -1, lookY: -.4 }],
      [a29 + .5, 'calm', { lookX: -1, lookY: -.6 }], [a29 + 6.0, 'worried', { lookX: -1, lookY: -.4 }], [a29 + 9.0, 'happy', { lookX: -1, lookY: -.3 }], [a29 + 10.3, 'smug', { lookX: -1, lookY: -.4 }],
      [a30 + .3, 'calm', { lookX: -1, lookY: -.5 }], [a30 + 4.8, 'happy', { lookX: -1, lookY: -.5 }], [a30 + 10.2, 'excited', { lookX: -1, lookY: -.5 }]], {}, 'pF');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.b5, Z.aqua]);
    if (t > F_END - .3) brushWipe((t - (F_END - .3)) / .6, [Z.eveSky, Z.eve]);
  }

  // ================================ G: the porch at evening (F_END – end) ================================
  // a wedge of seedless melon held by its rind at h, tip pointing along ang (0 = up); bitten 0..1 takes a scalloped bite off the tip
  function slice(h, ang, R, bitten, key) {
    push(); translate(h[0], h[1]); rotate(ang); boilSeed('slw' + key);
    const W = .42, C = [0, -R], rb = .36 * R * clamp(bitten / .3);
    const arc = r => { const P = []; for (let i = 0; i <= 16; i++) { const f = -W + 2 * W * i / 16; P.push([C[0] + r * Math.sin(f), C[1] + r * Math.cos(f)]); } return P; };
    const tipPts = () => { if (bitten <= .02) return [C]; const P = []; for (let i = 0; i <= 18; i++) { const u = i / 18, f = W - 2 * W * u, d = rb + .09 * R * Math.sin(Math.PI * frac(u * 3)) * clamp(bitten / .3); P.push([C[0] + d * Math.sin(f), C[1] + d * Math.cos(f)]); } return P; };
    const layer = r => arc(r).concat(tipPts());
    paint(layer(R), { wash: Z.rind, fill: Z.rindDk, fillOp: 40, tex: .4, ink: PAL.ink, sw: 1.1 });
    paint(layer(.9 * R), { wash: Z.pith, ink: null });
    paint(layer(.84 * R), { wash: Z.flesh, fill: Z.fleshDk, fillOp: 45, tex: .4, ink: null });
    paint(ellPts(C[0] - .08 * R, C[1] + .6 * R, .16 * R, .09 * R, 14, 0, -.2), { fill: Z.fleshLt, fillOp: 100, bleed: .2, tex: .3, ink: null });
    for (const [f, r] of [[-.2, .62], [.12, .5], [.26, .7]]) if (r * R > rb + 14) paint(ellPts(C[0] + r * R * Math.sin(f), C[1] + r * R * Math.cos(f), 5, 3.2, 10, 0, f + .3), { wash: Z.dot, ink: mixCol(Z.dotDk, Z.flesh, .3), sw: .5 });
    for (let i = 0; i < 3; i++) { const f = -W * .8 + i * W * .8, q = [C[0] + .96 * R * Math.sin(f), C[1] + .96 * R * Math.cos(f)]; inkLine([[q[0] - 6 * Math.cos(f), q[1] + 6 * Math.sin(f)], [q[0] + 6 * Math.cos(f), q[1] - 6 * Math.sin(f)]], 2.4, Z.rindDk, 'ink', 0); }
    pop();
  }
  function shotG(t, lt, dur) {
    K.setT(t);
    const a = L(31), px = 760, u = 46;
    camBegin(980 + 5 * wob(t, .05), 600, 1.08);
    porch(t, { eve: true, day: .42 });
    potPlant(430, TABLE, .9, 'pG');
    const fk = popIn(t, a + 7.4, .6); if (fk > .02) { boilSeed('gst'); paint(ribbon([[430, TABLE - 140], [436, TABLE - 200], [430, TABLE - 250]], 9, 6), { wash: Z.stem, ink: PAL.ink, sw: .8 }); mFlower(430, TABLE - 270, 1.7, fk, 'gfl', { female: true, ovary: .9 }); }
    holdRing(430, TABLE - 270, 70, 70, fade(t, a + 7.6, a + 10.4, .3), Z.gold, 'gfr', 3);
    melonDome(MX + 40, MY, MR * .5, MRY, 1, 'gdm');
    // the bite: the wedge's tip goes to Pip's mouth, comes away scalloped; Pip chews with full cheeks
    const toMouth = kf(t, [[a + 1.1, 0], [a + 1.5, 1], [a + 1.75, 1], [a + 2.15, 0]], ease), bitten = seg(t, a + 1.62, a + 1.72);
    const chew = t > a + 1.75 && t < a + 2.9;
    const mood = K.act(t, [[F_END, 'happy', { lookX: 1, lookY: .3 }], [a + 1.0, 'happy', { lookX: .6, lookY: .3 }], [a + 1.6, 'puff'], [a + 2.9, 'bliss'], [a + 3.6, 'wow', { lookX: 1, lookY: -.6 }], [a + 7.6, 'love', { lookX: -1, lookY: -.3 }], [a + 10.6, 'wave'], [DUR - 2.2, 'happy']]);
    const hold = t < a + 10.4, HA = lerp(-.75, -1.22, toMouth), SR = 2.3 * u;
    const o = { ...mood, sq: chew ? .035 * Math.sin((t - a - 1.75) * 15) : 0, ...(hold ? { armF: { at: [lerp(2.8, 2.43, toMouth), lerp(-1.0, -1.78, toMouth)] } } : {}) };
    pip(px, TABLE, u, { ...o, key: 'pG' });
    let sliceAt = null;
    if (hold) { const h = K.hand(px, TABLE, u, o.armF.at); slice(h, HA, SR, bitten, 'g'); boilSeed('ghd'); paint(ellPts(h[0] - 2, h[1] - 4, .34 * u, .3 * u, 12, .4), { wash: PIPC.pip, ink: PAL.ink, sw: 1.1 }); sliceAt = toScreen(h[0] + .5 * SR * Math.sin(HA), h[1] - .5 * SR * Math.cos(HA)); }
    if (bitten > 0 && t < a + 2.0) for (let i = 0; i < 3; i++) { const k = seg(t, a + 1.7 + i * .05, a + 2.1 + i * .05); if (k > 0 && k < 1) { boilSeed('crm' + i); paint(ellPts(px + 20 + i * 14, TABLE - 2.4 * u + 60 * easeIn(k), 3, 2.4, 8), { wash: Z.flesh, ink: null }); } }
    const at = toScreen(px, TABLE - 3 * u);
    camEnd();
    // a magnifier on the slice: three sets in every cell
    const mag = seg(t, a + 3.3, a + 4.1) * (1 - seg(t, a + 7.0, a + 7.8));
    if (mag > .02) { const q = ease(mag), from = sliceAt || [at[0] + 90, at[1]], mx = lerp(from[0], 1260, q), my = lerp(from[1], 420, q), r = 300 * q;
      boilSeed('gmg'); paint(ellPts(mx, my, r + 12, r + 12, 40), { wash: PAL.cream, ink: PAL.ink, sw: 1.8 }); paint(ellPts(mx, my, r, r, 40), { wash: Z.cellW, ink: null });
      if (q > .85) { push(); translate(mx, my); scale(q); translate(-mx, -my); nucleusSets(mx, my, 1.45, [Z.s1, Z.s2, Z.s3], t, { key: 'gn', pops: [a + 4.1, a + 4.5, a + 4.9] }); pop(); } }
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.eveSky, Z.eve]);
    const io = seg(t, DUR - 2.5, DUR - .15);
    if (io > 0) iris(at[0], at[1], kf(io, [[0, 1900], [.65, 240], [.8, 220], [1, 0]], ease));
  }

  // ================================ the covers ================================
  const COVER_FONT = '"HanziPen SC", "Wawati SC", "PingFang SC", sans-serif';
  const measure = (txt, size) => { const c = (measure.c ||= document.createElement('canvas').getContext('2d')); c.font = `bold ${size}px ${COVER_FONT}`; return c.measureText(txt).width; };
  function coverText(x, y, size, parts) {
    let cx = x;
    for (const [txt, col, k = 1] of parts) { const sz = size * k, w = measure(txt, sz); letter(txt, cx, y, sz, col, { screen: true, align: 'left', font: `bold ${sz}px ${COVER_FONT}`, stroke: PAL.ink }); cx += w + size * .04; }
  }
  function coverArt(o) {
    K.setT(.6);
    ground(Z.porch, .6, { key: 'cv', blob: Z.porchBlob, n: 5 });
    boilSeed('cvt'); paint(rectPts(-100, o.table, W + 200, 600), { wash: Z.table, fill: Z.tableDk, fillOp: 60, tex: .5, ink: null }); paint(rectPts(-100, o.table - 14, W + 200, 30), { wash: Z.tableTop, ink: PAL.ink, sw: 1.2 });
    melonFace(o.mx, o.my, o.mr, 'white', 'cvm');
    pip(o.px, o.table, o.u, { ...pipFeel('confused', 1.3), face: 'wow', lookX: 1, lookY: -.2, armF: { at: [2.6, -3.1] }, emote: 'question', emoteK: 1, flip: false, noShadow: true, weight: 1.4, key: 'cvp' });
    const h = K.hand(o.px, o.table, o.u, [2.6, -3.1]); boilSeed('cvd'); paint(ellPts(h[0] + 14, h[1] - 6, 26, 17, 14, 0, .3), { wash: Z.dot, ink: PAL.ink, sw: 1.2 });
    flushLetters();
  }
  LOOPS.cover = t => {
    coverArt({ table: 950, mx: 1560, my: 620, mr: 300, px: 1020, u: 112 });
    coverText(210, 280, 170, [['没有', PAL.cream], ['籽', Z.flesh, 1.15]]);
    coverText(210, 500, 170, [['怎么种', Z.gold2], ['？', PAL.cream]]);
  };
  LOOPS.cover.len = 2;
  LOOPS.cover43 = t => {                                                // crop x 240..1680 afterwards
    coverArt({ table: 960, mx: 1420, my: 690, mr: 220, px: 1000, u: 100 });
    coverText(240 + 160, 290, 150, [['没有', PAL.cream], ['籽', Z.flesh, 1.15]]);
    coverText(240 + 160, 480, 150, [['怎么种', Z.gold2], ['？', PAL.cream]]);
  };
  LOOPS.cover43.len = 2;

  // ================================ shot list ================================
  shots([[0, shotA], [A_END, shotB], [B_END, shotC], [C_END, shotR1], [R1_END, shotD], [D_END, shotE], [E_END, shotR2], [R2_END, shotF], [F_END, shotG]]);
})();
