// antibiotic.js: "Pip讲抗生素耐药", 450 s. Why antibiotics stop working: from natural selection to gene frequency.
// Fleming's mould and its halo, penicillin failing in hospitals, the toll today; how penicillin kills (the wall, the
// enzyme it jams), how fast bacteria multiply, a mutation in a hundred million, three ways to resist; an infection
// treated (one resistant survivor takes over), resistance not taught but already there (the Lederbergs' replica plates,
// penicillinase in 1940, genes in 30,000-year-old permafrost), Darwin's four beats and the sieve; a recap; the gene pool
// and the textbook sum (30/60/10 → 60%/40%), the resistance gene from one in a hundred million to nearly all, the
// essence of evolution; the disc-diffusion practical with its shrinking halos; colds, feed and half-finished courses,
// plasmids that jump species, the cost of resistance, the arms race; a recap; and Pip at home with a pill.
// See storyboards/antibiotic.md. Props from mrna_kit.js (MK); Pip's slapstick from pip_toon.js (TOON).
// Every time is tied to a voice line: L(i, d) = line i's start + d seconds, so a retimed line moves its pictures.
(() => {
  const K = MK;
  const Z = {
    sepia: '#EAD3AE', sepiaBlob: '#F4E4C9', bench: '#B98E62', benchDk: '#8E6844', benchTop: '#CFA477', shelf: '#A9805A',
    agar: '#F1E3A6', agarDk: '#D9C47C', lawn: '#D8BE6E', glass: '#E3F1F4', glassDk: '#A9C6CE', mould: '#6FA894', mouldDk: '#4E8573', mouldLt: '#A9D3C2',
    mint: '#D7ECE1', mintBlob: '#EAF6EF', staph: '#F2C14E', staphDk: '#C9952A',
    S: '#9CC79A', SDk: '#6F9E73', SLt: '#C6E2C2', R: '#F0946A', RDk: '#C86A45', RLt: '#F8BFA2', gene: '#F2C14E', geneDk: '#C9952A', rgene: '#C9D3BE',
    drug: '#5A7FD6', drugDk: '#3E5FB0', drugLt: '#A9C0F0', pillW: '#F4F1EA',
    enz: '#5FB0A4', enzDk: '#3E8A7E', lact: '#9C7CC4', lactDk: '#74569E', wall: '#D9BC8C', wallDk: '#A88958', memb: '#E6B7A2',
    lav: '#E8E0F0', lavBlob: '#F4EFF8', card: '#FBF6EC',
    tissue: '#F6CFCB', tissueBlob: '#FBE3E0', tissueDk: '#E8AFA9',
    dusk: '#3B4766', duskBlob: '#4D5A7C', ocean: '#7E9CC0', oceanDk: '#5E7CA4', land: '#A7C08A', landDk: '#7E9C66', lantern: '#FFD58A',
    sand: '#F1DFC2', sandBlob: '#F8EBD6', velvet: '#B04A5A', velvetDk: '#86323F', wood: '#C99B6A', woodDk: '#996C42',
    ice: '#DDEEF6', iceBlob: '#EEF6FA', iceDk: '#A9CDE0', frozen: '#BFDDEB', soilIce: '#8E7A6A',
    meadow: '#DCEBC6', meadowBlob: '#EDF5E2', food: '#E9C46A',
    recap: '#F5EEDD', recapBlob: '#FBF6EA',
    teal: '#D3ECEE', tealBlob: '#E7F5F6', jar: '#EAF4F6', grass: '#9CC47A', grassDk: '#6E9A52',
    bA: '#4F8A4C', bAa: '#86B86A', baa: '#A9784E', beadA: '#6FB05E', beada: '#A9784E', bHead: '#3B3346',
    room: '#D9DEE6', roomBlob: '#E8ECF1', bed: '#9EB6D6', bedDk: '#7591BA', sheet: '#EEF1F6', virus: '#9AA2AE', virusDk: '#6E7684',
    farm: '#EADFC6', farmBlob: '#F4ECDA', trough: '#A97C55', troughDk: '#7E5A3A', feed: '#E2C27A',
    race: '#D6EBC0', raceBlob: '#E9F4DC', track: '#E8D9B4',
    night: '#4A4466', nightBlob: '#5C5679', gold: '#F0A93C', goldDk: '#C27F1E', gold2: '#FFD27A', red: '#D2413F', sun: '#F7C64A', moon: '#F4EBC8',
    eve: '#F2C08A', eveBlob: '#F8D9AE', table: '#D9A46C', tableDk: '#A8743F', tableTop: '#E8BC86', water: '#CFE8F2'
  };
  const ellPts = (cx, cy, rx, ry, n = 28, j = 0, rot = 0) => {          // the engine's ellPts, but rot really turns the ellipse
    if (!rot) return globalThis.ellPts(cx, cy, rx, ry, n, j); const c = Math.cos(rot), sn = Math.sin(rot);
    return globalThis.ellPts(0, 0, rx, ry, n, j).map(([x, y]) => [cx + x * c - y * sn, cy + x * sn + y * c]); };
  const L = (i, d = 0) => VO_STARTS[i - 1] + d;
  let TT = 0; const setT = t => { TT = t; K.setT(t); };                // the frame's time, for the faces' blinks and the sieve's shake
  function cloudPts(cx, cy, rx, ry, n, seed) { const P = []; for (let i = 0; i < n * 6; i++) { const a = i / (n * 6) * TAU, b = Math.abs(Math.sin(a * n / 2 + seed)); P.push([cx + Math.cos(a) * rx * (.86 + .18 * b), cy + Math.sin(a) * ry * (.86 + .18 * b)]); } return P; }
  const A_END = L(4) - 1.6, B_END = L(8) - 1.6, C_END = L(16) - 1.8, R1_END = L(17) - 1.8, D_END = L(23) - 1.8,
    E_END = L(26) - 1.8, F_END = L(31) - 1.8, R2_END = L(32) - .9;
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

  // ---------- bacteria ----------
  // a rod-shaped bacterium; kind 'S' (sensitive, sage) or 'R' (resistant, coral, gold gene bead); o.face = a mood for heroes
  function bact(x, y, len, w, ang, kind, key, o = {}) {
    const pop = o.pop || 0; if (len < 2 || pop >= 1) return;
    const col = kind === 'R' ? Z.R : kind === 'X' ? '#B7B0A8' : Z.S, dk = kind === 'R' ? Z.RDk : Z.SDk;
    const sw = o.sw ?? clamp(w / 40, .45, 1.2), sq = 1 + .5 * pop;
    boilSeed('bc' + key);
    const tint = o.tint != null ? mixCol(Z.S, Z.R, o.tint) : col;
    paint(capPts(x, y, len * sq, w * sq, ang), { wash: mixCol(tint, PAL.cream, .5 * pop), washOp: 255 * (1 - pop * .7), ink: PAL.ink, sw });
    if (w > 22 && !o.plain) paint(capPts(x - Math.sin(ang) * w * .18, y + Math.cos(ang) * w * .18, len * .7, w * .28, ang), { wash: mixCol(tint, dk, .35), washOp: 120 * (1 - pop), ink: null });
    if (o.bead !== false && w > 9) { const bx = x - Math.cos(ang) * len * .18, by = y - Math.sin(ang) * len * .18, r = Math.max(2.5, w * .17);
      paint(ellPts(bx, by, r, r, 10), { wash: (o.tint != null ? o.tint > .5 : kind === 'R') ? Z.gene : Z.rgene, ink: w > 30 ? PAL.ink : null, sw: .6 }); }
    if (o.face && w > 28) bactFace(x + Math.cos(ang) * len * .25, y + Math.sin(ang) * len * .25, w * .5, o.face, key, o);
    if (pop > 0 && pop < 1) K.burst(x, y, len * .45, pop, kind === 'R' ? Z.RDk : Z.SDk, 'bb' + key);
  }
  function bactFace(x, y, s, mood, key, o = {}) {                       // a small face: two eyes and a mouth (cells are characters)
    boilSeed('bf' + key); const blink = (frac(TT * .33 + hash(key.length)) < .04) ? .15 : 1, lx = (o.lookX || 0) * s * .08;
    for (const sd of [-1, 1]) { paint(ellPts(x + sd * s * .26 + lx, y - s * .08, s * .13, s * .17 * blink, 12), { wash: PAL.cream, ink: PAL.ink, sw: .7 });
      if (blink > .5) paint(ellPts(x + sd * s * .26 + lx * 1.6, y - s * .05, s * .06, s * .08, 8), { wash: PAL.ink, ink: null }); }
    const m = mood === 'sad' || mood === 'worried' ? -1 : mood === 'wow' || mood === 'shock' ? 0 : 1;
    if (m === 0) paint(ellPts(x, y + s * .22, s * .08, s * .1, 10), { wash: Z.RDk, ink: PAL.ink, sw: .6 });
    else inkLine([[x - s * .13, y + s * .2], [x, y + s * (.2 + .1 * m)], [x + s * .13, y + s * .2]], .9, PAL.ink, 'ink', .6);
    if (mood === 'smug' || mood === 'happy') for (const sd of [-1, 1]) paint(ellPts(x + sd * s * .42, y + s * .1, s * .08, s * .05, 8), { wash: '#F2A2A0', washOp: 160, ink: null });
  }
  // a crowd of small bacteria scattered over an ellipse; o.kind(i) → 'S'|'R'; o.pop(i) → 0..1; o.show(i) → bool
  function crowd(cx, cy, rx, ry, n, t, key, o = {}) {
    const len = o.len ?? 46, w = o.w ?? 17;
    for (let i = 0; i < n; i++) {
      if (o.show && !o.show(i)) continue;
      const a = i * 2.39996 + (o.seed || 0), r = Math.sqrt((i + .5) / n), x = cx + Math.cos(a) * r * rx + 6 * wob(t, .2, i * .7), y = cy + Math.sin(a) * r * ry + 5 * wob(t, .17, i * .3);
      if (!inView(x, y, 40)) continue;
      const kind = o.kind ? o.kind(i) : 'S';
      bact(x, y, len * (o.size ? o.size(i) : 1), w * (o.size ? o.size(i) : 1), hash(i * 3.1 + (o.seed || 0)) * Math.PI + .2 * wob(t, .1, i), kind, key + i, { pop: o.pop ? o.pop(i) : 0, bead: o.bead ?? (w > 12), sw: .55, plain: true, tint: o.tint ? o.tint(i) : null });
    }
  }
  // staphylococci: a golden grape cluster (resistant: coral)
  function staph(x, y, s, res, key, o = {}) {
    const pop = o.pop || 0; if (pop >= 1 || s <= .02) return;
    boilSeed('st' + key); const q = s * (1 + .4 * pop);
    [[0, 0], [-1, -.2], [1, -.3], [-.5, -1], [.55, -1.05], [-.4, .9], [.6, .8], [0, -1.9], [-1.3, .7]].forEach(([dx, dy], i) =>
      paint(ellPts(x + dx * 30 * q, y + dy * 28 * q, 22 * q, 22 * q, 14), { wash: mixCol(res ? Z.R : Z.staph, PAL.cream, .5 * pop), washOp: 255 * (1 - pop * .7), ink: PAL.ink, sw: .8 }));
    if (pop > 0) K.burst(x, y - 20 * s, 80 * s, pop, Z.staphDk, 'sb' + key);
  }
  // ---------- the drug ----------
  function pen(x, y, s, ang, key, o = {}) {                            // penicillin: the β-lactam square fused to its five-ring, with a side chain
    if (s <= .02) return; boilSeed('pn' + key); push(); translate(x, y); rotate(ang); scale(s);
    const col = o.col || Z.drug;
    if (o.cut) { push(); translate(-6, -8); rotate(-.4); paint([[-28, -14], [-2, -14], [-2, 12], [-28, 12]], { wash: col, ink: PAL.ink, sw: 1 }); pop(); push(); translate(8, 6); rotate(.3); paint([[0, -14], [24, -22], [36, 0], [24, 22], [0, 14]], { wash: col, ink: PAL.ink, sw: 1 }); pop(); }
    else { paint([[-28, -14], [0, -14], [0, 14], [-28, 14]], { wash: col, ink: PAL.ink, sw: 1 }); paint([[0, -14], [22, -22], [34, 0], [22, 22], [0, 14]], { wash: mixCol(col, PAL.cream, .2), ink: PAL.ink, sw: 1 });
      inkLine([[-28, -14], [-44, -26], [-58, -20]], 2.2, col, 'ink', .3); }
    pop();
  }
  function pill(x, y, s, ang, key, o = {}) {                           // a capsule: blue half and a pale half
    if (s <= .02) return; boilSeed('pi' + key); const fade = o.fade || 0;
    const P = capPts(x, y, 90 * s, 40 * s, ang), c = Math.cos(ang), sn = Math.sin(ang);
    paint(P, { wash: mixCol(Z.pillW, '#C9C4BC', fade), ink: PAL.ink, sw: 1.1 * clamp(s, .5, 1.4) });
    paint(capPts(x - c * 22 * s, y - sn * 22 * s, 46 * s, 40 * s, ang), { wash: mixCol(Z.drug, '#B6BCC9', fade), ink: PAL.ink, sw: 1 * clamp(s, .5, 1.4) });
    paint(ellPts(x - c * 30 * s - sn * 8 * s, y - sn * 30 * s - c * 8 * s, 10 * s, 4 * s, 10, 0, ang), { wash: PAL.cream, washOp: 150 * (1 - fade), ink: null });
  }
  function drop(x, y, s, key) { if (s <= .02) return; boilSeed('dr' + key); paint([[x, y - 18 * s], [x + 9 * s, y - 2 * s], [x + 9 * s, y + 6 * s], [x, y + 13 * s], [x - 9 * s, y + 6 * s], [x - 9 * s, y - 2 * s]], { wash: Z.drug, ink: PAL.ink, sw: .7, curv: .6 }); }
  // the enzyme: a teal blob with a notch facing ang; o.grey dims it (jammed); o.reshaped draws a square notch instead
  function enzyme(x, y, r, ang, key, o = {}) {
    if (r <= 2) return; boilSeed('ez' + key); const P = [], open = o.reshaped ? .55 : .42, col = o.col || Z.enz;
    for (let i = 0; i <= 26; i++) { const a = ang + open + i / 26 * (TAU - 2 * open); P.push([x + Math.cos(a) * r * (1 + .06 * Math.sin(a * 3 + 1)), y + Math.sin(a) * r * (1 + .06 * Math.sin(a * 3 + 1))]); }
    if (o.reshaped) { P.push([x + Math.cos(ang - .5) * r * .45, y + Math.sin(ang - .5) * r * .45], [x + Math.cos(ang + .5) * r * .45, y + Math.sin(ang + .5) * r * .45]); }
    else P.push([x + Math.cos(ang) * r * .35, y + Math.sin(ang) * r * .35]);
    paint(P, { wash: o.grey ? mixCol(col, '#B8B4AE', o.grey) : col, fill: o.dk || Z.enzDk, fillOp: 50, tex: .3, ink: PAL.ink, sw: 1, curv: .2 });
  }
  // β-lactamase: a violet blob with scissor jaws (open 0..1)
  function lactamase(x, y, r, ang, open, key) { enzyme(x, y, r, ang, 'lc' + key, { col: Z.lact, dk: Z.lactDk });
    boilSeed('lcj' + key); for (const sd of [-1, 1]) { const a = ang + sd * (.25 + .35 * open); inkLine([[x + Math.cos(ang) * r * .4, y + Math.sin(ang) * r * .4], [x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25]], 4, Z.lactDk, 'ink', 0); } }
  // ---------- dishes, tools ----------
  function dish(x, y, r, key, o = {}) {                                // a petri dish seen from above: glass rim, agar
    boilSeed('ds' + key);
    paint(ellPts(x, y, r + 14, r + 14, 44), { wash: Z.glass, ink: PAL.ink, sw: 1.4 });
    paint(ellPts(x, y, r, r, 44), { wash: o.agar || Z.agar, fill: o.agarDk || Z.agarDk, fillOp: 40, tex: .3, ink: mixCol(PAL.ink, Z.glass, .5), sw: .8 });
    paint(ellPts(x - r * .45, y - r * .55, r * .3, r * .08, 16, 0, -.6), { wash: PAL.cream, washOp: 120, ink: null });
  }
  // a lawn of bacteria on a dish: dots; clear(i, px, py) → 0..1 how cleared that dot is
  function lawn(x, y, r, n, key, clear, col = Z.lawn) {
    for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = Math.sqrt((i + .5) / n) * r * .94, px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr, c = clear ? clear(px, py) : 0; if (c >= .98) continue;
      boilSeed('lw' + key + i); paint(ellPts(px, py, 7 * (1 - c), 7 * (1 - c), 8), { wash: col, washOp: 255 * (1 - c), ink: null }); }
  }
  function colony(x, y, r, col, key) { if (r <= 1) return; boilSeed('co' + key); paint(ellPts(x, y, r, r * .95, 14), { wash: col, fill: mixCol(col, PAL.ink, .2), fillOp: 50, ink: PAL.ink, sw: .7 }); }
  function loop(h, ang, key) { push(); translate(h[0], h[1]); rotate(ang); boilSeed('lp' + key); paint(rrPts(-5, -10, 10, 70, 4), { wash: Z.wood, ink: PAL.ink, sw: .9 }); inkLine([[0, 60], [0, 108]], 2, '#8E99A3', 'ink', 0); inkLine(ellPts(0, 116, 8, 8, 12).concat([[8, 116]]), 2, '#8E99A3', 'ink', .3); pop(); }
  // the gauge: a glass tube that fills with gold beads (f 0..1); grey beads fill the rest
  function gauge(x, y, h, f, key, o = {}) {
    const w = o.w ?? 70, n = o.n ?? 14, rows = Math.round(h / (w * .5));
    boilSeed('gg' + key); paint(rrPts(x - w / 2, y - h, w, h, w * .45), { wash: Z.jar, ink: PAL.ink, sw: 1.3 });
    const filled = f * rows;
    for (let r = 0; r < rows; r++) { const k = clamp(filled - r); if (r > 0 && k <= 0 && !o.grey) break;
      for (let c = 0; c < 2; c++) { const gold = r < Math.floor(filled) || (r === Math.floor(filled) && c < Math.round((filled - r) * 2)); if (!gold && !o.grey) continue;
        boilSeed('ggb' + key + r + '_' + c); paint(ellPts(x + (c - .5) * w * .42, y - w * .3 - r * w * .5, w * .19, w * .19, 10), { wash: gold ? Z.gene : Z.rgene, ink: PAL.ink, sw: .5 }); } }
    if (f > 0 && f < .02) { boilSeed('gg1' + key); paint(ellPts(x, y - w * .3, w * .19, w * .19, 10), { wash: Z.gene, ink: PAL.ink, sw: .5 }); }
    paint(rrPts(x - w * .34, y - h + 12, w * .14, h - 30, w * .07), { wash: PAL.cream, washOp: 110, ink: null });
  }
  // the sieve: a wooden hoop with a blue mesh; shake 0..1 jiggles it
  // the sieve: a wooden hoop seen from above at an angle, a blue mesh in it and a mesh basket hanging under it; shake 0..1 jiggles it.
  // Things resting on the mesh are drawn between the two halves: with o.later the front (basket and the hoop's near band) waits
  // for P.front(), so the band covers what sits inside and the basket veils what falls through.
  function sieve(x, y, r, shake, key, o = {}) {
    const dx = 14 * shake * Math.sin(TT * 40), dy = 4 * shake * Math.sin(TT * 31), T = .34, R = r + 16, HB = clamp(r * .1, 12, 40), D = r * .2, mesh = o.mesh || Z.drugLt;
    boilSeed('sv' + key); x += dx; y += dy;
    const half = (rx, ry, cy, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
    paint(ellPts(x, y, R, R * T, 40), { wash: Z.wood, fill: Z.woodDk, fillOp: 30, tex: .4, ink: PAL.ink, sw: 1.3 });            // the hoop's top edge
    paint(ellPts(x, y, r, r * T, 40), { wash: mesh, washOp: 210, ink: null });
    for (let i = -6; i <= 6; i++) { const fx = i / 7, hy = Math.sqrt(Math.max(0, 1 - fx * fx)) * r * T; inkLine([[x + fx * r, y - hy], [x + fx * r, y + hy]], 1, Z.drugDk, 'inkfine', 0); }
    for (let i = -3; i <= 3; i++) { const fy = i / 3.5, hx = Math.sqrt(Math.max(0, 1 - fy * fy)) * r; inkLine([[x - hx, y + fy * r * T], [x + hx, y + fy * r * T]], 1, Z.drugDk, 'inkfine', 0); }
    // the inside of the far band, so the mesh sits down in the hoop
    const wallTop = half(r, r * T, y, Math.PI, TAU), wallBot = wallTop.map(([px, py], i) => [px, py + HB * .8 * Math.sin(Math.PI * i / 24)]);
    boilSeed('svw' + key); paint(wallTop.concat(wallBot.reverse()), { wash: Z.woodDk, washOp: 150, ink: null });
    inkLine(wallTop.map(([px, py], i) => [px, py + HB * .8 * Math.sin(Math.PI * i / 24)]), .8, mixCol(Z.woodDk, PAL.ink, .4), 'inkfine', 0);
    const front = () => {
      // the basket: a shallow bowl of mesh under the hoop
      const BR = R * .97, BY = R * T + D, top = half(R, R * T, y + HB, 0, Math.PI), bot = half(BR, BY, y + HB, 0, Math.PI);   // its ends tuck under the band
      boilSeed('svb' + key); paint(top.concat(bot.reverse()), { wash: mesh, washOp: 150, fill: Z.drugDk, fillOp: 30, ink: PAL.ink, sw: .9 });
      for (let i = -5; i <= 5; i++) { const f = i / 6, P = []; for (let v = 0; v <= 6; v++) { const u = v / 6, fu = f * lerp(1, .8, u); P.push([x + fu * lerp(R, BR, u), y + HB + Math.sqrt(Math.max(0, 1 - fu * fu)) * lerp(R * T, BY, u)]); } inkLine(P, .8, Z.drugDk, 'inkfine', 0); }
      for (const u of [.4, .75]) inkLine(half(lerp(R, BR, u), lerp(R * T, BY, u), y + HB, .2, Math.PI - .2, 18), .8, Z.drugDk, 'inkfine', 0);
      // the hoop's near band
      const bTop = half(R, R * T, y, 0, Math.PI), bBot = half(R, R * T, y + HB, 0, Math.PI);
      boilSeed('svn' + key); paint(bTop.concat(bBot.reverse()), { wash: Z.wood, fill: Z.woodDk, fillOp: 45, tex: .4, ink: PAL.ink, sw: 1.2 });
      inkLine(half(R * .97, R * T * .97, y + HB * .45, .35, Math.PI - .35, 16), 1.6, mixCol(Z.wood, PAL.cream, .5), 'inkfine', 0);
    };
    const P = [x, y]; if (o.later) P.front = front; else front(); return P;
  }
  function sun(x, y, r, k, key) { if (k <= .02) return; boilSeed('sn' + key); const q = backOut(k); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; inkLine([[x + Math.cos(a) * r * 1.25 * q, y + Math.sin(a) * r * 1.25 * q], [x + Math.cos(a) * r * 1.6 * q, y + Math.sin(a) * r * 1.6 * q]], 3 * q, Z.goldDk, 'ink', 0); } paint(ellPts(x, y, r * q, r * q, 18), { wash: Z.sun, ink: PAL.ink, sw: 1 }); }
  function areaBg(x0, col, blob, t, key, o = {}) {                     // one area's ground: a wide wash and blobs (for panning boards)
    boilSeed('ab' + key); paint(rectPts(x0 - 200, -400, (o.w ?? 2000) + 400, H + 800), { wash: col, ink: null });
    for (let i = 0; i < 5; i++) { const x = x0 + hash(i + 3 + key.length) * 2000 + 60 * wob(t, .03, i), y = hash(i + 7) * H + 40 * wob(t, .025, i); if (!inView(x, y, 400)) continue; boilSeed('abb' + key + i); paint(ellPts(x, y, 260 + 140 * hash(i), 150 + 80 * hash(i + 1), 20, 8), { fill: blob, fillOp: 110, bleed: .25, tex: .5, ink: null }); }
  }
  function speed(t, a, b, key) { const k = fade(t, a, b, .2); if (k <= .02) return; for (let i = 0; i < 9; i++) { boilSeed('sp' + key + i); const y = 140 + i * 105 + 30 * hash(i), x = CAM ? CAM.cx : 960; inkLine([[x - 900 + 300 * hash(i + 2), y], [x + 900 - 300 * hash(i + 5), y]], 2.4 * k, PAL.cream, 'ink', 0); } }

  // ================================ A: the miracle and the failure (0 – A_END) ================================
  const DX = 1150, DY = 480, DR = 250, MOULD = [1050, 370];
  function vial(x, y, s, key) { boilSeed('vl' + key); paint(rrPts(x - 26 * s, y - 70 * s, 52 * s, 80 * s, 12 * s), { wash: Z.glass, ink: PAL.ink, sw: 1 }); paint(rrPts(x - 22 * s, y - 34 * s, 44 * s, 40 * s, 10 * s), { wash: Z.drug, ink: null }); paint(rrPts(x - 16 * s, y - 90 * s, 32 * s, 22 * s, 5 * s), { wash: Z.benchDk, ink: PAL.ink, sw: .9 }); paint(rrPts(x - 18 * s, y - 62 * s, 7 * s, 50 * s, 3 * s), { wash: PAL.cream, washOp: 130, ink: null }); }
  function lens(h, ang, key, r = 46) { push(); translate(h[0], h[1]); rotate(ang); boilSeed('ln' + key); paint(rrPts(-7, -4, 14, 70, 6), { wash: Z.woodDk, ink: PAL.ink, sw: 1 }); paint(ellPts(0, -r - 4, r + 7, r + 7, 26), { wash: '#8E99A3', ink: PAL.ink, sw: 1.1 }); paint(ellPts(0, -r - 4, r, r, 26), { wash: Z.glass, washOp: 150, ink: null }); pop(); }
  function benchView(t) {
    const a = L(1);
    areaBg(0, Z.sepia, Z.sepiaBlob, t, 'a1');
    boilSeed('bshelf'); paint(rectPts(-200, 170, 2400, 24), { wash: Z.shelf, ink: PAL.ink, sw: 1 });
    ['#B9D3C4', '#E8C9A0', '#C9B9DD', '#D9E3EA', '#E3C1B5'].forEach((c, i) => { boilSeed('bt' + i); const x = 160 + i * 120, h = 70 + 30 * hash(i); paint(rrPts(x - 24, 170 - h, 48, h, 10), { wash: c, ink: PAL.ink, sw: .9 }); paint(rrPts(x - 12, 170 - h - 18, 24, 20, 4), { wash: Z.benchDk, ink: PAL.ink, sw: .8 }); });
    boilSeed('btable'); paint(rectPts(-200, 860, 2400, 400), { wash: Z.bench, fill: Z.benchDk, fillOp: 60, tex: .5, ink: null }); paint(rectPts(-200, 846, 2400, 26), { wash: Z.benchTop, ink: PAL.ink, sw: 1.2 });
    boilSeed('dstand'); paint([[DX - 130, 848], [DX + 130, 848], [DX + 60, 742], [DX - 60, 742]], { wash: Z.benchDk, ink: PAL.ink, sw: 1 });
    dish(DX, DY, DR, 'fl');
    const halo = 40 + 150 * ease(seg(t, a + 2.2, a + 5.0)) + 5 * Math.sin(t * 1.3);
    boilSeed('lawnF'); paint(ellPts(DX, DY, DR - 6, DR - 6, 44), { wash: '#E2C77A', fill: '#C9A955', fillOp: 70, tex: .7, ink: null });
    lawn(DX, DY, DR - 8, 120, 'fl', null, '#C9A955');
    boilSeed('haloF'); paint(ellPts(MOULD[0], MOULD[1], halo, halo, 40).map(([x, y]) => { const d = Math.hypot(x - DX, y - DY), m = DR * .97; return d > m ? [DX + (x - DX) / d * m, DY + (y - DY) / d * m] : [x, y]; }), { wash: '#F7EFCB', ink: null });
    holdRing(MOULD[0], MOULD[1], halo + 10, halo + 10, fade(t, a + 4.6, a + 7.4, .3) * .8, Z.gold, 'halo', 3);
    boilSeed('mould'); paint(cloudPts(MOULD[0], MOULD[1], 64, 56, 5, 2), { wash: Z.mould, fill: Z.mouldDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1 });
    for (let i = 0; i < 9; i++) { const an = i / 9 * TAU; boilSeed('mf' + i); paint(ellPts(MOULD[0] + Math.cos(an) * 58, MOULD[1] + Math.sin(an) * 50, 13, 13, 10), { wash: Z.mouldLt, ink: PAL.ink, sw: .6 }); }
    // Pip at the bench: a lens to the dish, then the vial
    const px = 600, u = 42;
    const mood = K.act(t, [[0, 'calm', { lookX: 1 }], [a + 1.4, 'calm', { lookX: 1, lookY: -.3 }], [a + 5.2, 'wow', { lookX: 1, lookY: -.2 }], [a + 7.9, 'happy', { lookY: -.6 }], [a + 10.2, 'excited', { lookX: 1 }]]);
    const lensOn = t < a + 6.9, vk = popIn(t, a + 7.3, .5);
    const o = { ...mood, armF: { at: lensOn ? [2.7, -3.1] : [1.5, -2.6 - .5 * ease(seg(t, a + 7.3, a + 8.3))] } };
    pip(px, 860, u, { ...o, key: 'pA' });
    const h = K.hand(px, 860, u, o.armF.at);
    if (lensOn) lens(h, .5, 'lA'); else if (vk > .02) { push(); translate(h[0] + 8, h[1] + 30); scale(vk); vial(0, 0, 1.1, 'vA'); pop(); for (let i = 0; i < 3; i++) K.sparkle(h[0] - 30 + i * 34, h[1] - 90 + 12 * (i % 2), 22, seg(t, a + 7.8 + i * .2, a + 8.6 + i * .2), Z.gold2); }
    return toScreen(px, 860 - 2.6 * u);
  }
  const RES = [1, 2, 4, 3, 2];                                          // the round from which each cluster resists
  function hospView(t) {
    const a = L(2), x0 = 2000, RT = [a + .9, a + 3.6, a + 6.1, a + 8.6];
    areaBg(x0, Z.mint, Z.mintBlob, t, 'a2');
    boilSeed('hline'); paint(rectPts(x0 - 200, 820, 2400, 500), { wash: mixCol(Z.mint, Z.SDk, .18), ink: null });
    for (let j = 0; j < 3; j++) sun(x0 + 760 + j * 200, 170, 34, seg(t, RT[j + 1] - 1.7, RT[j + 1] - 1.3), 'hs' + j);
    let k = -1; for (let j = 0; j < 4; j++) if (t > RT[j] - 1.3) k = j;
    RES.forEach((r, i) => {
      const x = x0 + 360 + i * 300, y = 640;
      const res = k >= r, kept = k > 0 && r <= k - 1, regrow = k <= 0 || kept ? 1 : popIn(t, RT[k] - 1.3 + i * .08, .45);   // survivors don't blink out
      const popT = k >= 0 ? RT[k] + .15 + i * .07 : 99, gone = !res ? seg(t, popT, popT + .45) : 0;
      if (k === -1 || res || gone < 1) staph(x, y, 1.25 * regrow, res, 'h' + i + '_' + (kept ? r : k), { pop: gone });
      if (k >= 0) for (let d = 0; d < 2; d++) { const q = seg(t, RT[k] - .55 + d * .12, RT[k] + d * .12); if (q > 0 && q < 1) drop(x - 18 + d * 36, lerp(260, 560, easeIn(q)), 1.2, 'hd' + i + d); }
      if (res && k >= 0 && t > RT[k] && t < RT[k] + .5) K.sparkle(x + 40, y - 70, 26, seg(t, RT[k], RT[k] + .5), Z.gold2);
    });
  }
  function globeView(t) {
    const a = L(3), x0 = 4000, gx = x0 + 700, gy = 470, gr = 270;
    areaBg(x0, Z.dusk, Z.duskBlob, t, 'a3');
    for (let i = 0; i < 26; i++) { boilSeed('gs' + i); paint(ellPts(x0 + hash(i + 1) * 1900, hash(i + 4) * 420 + 40, 3, 3, 6), { wash: Z.moon, washOp: 140 + 100 * Math.sin(t * 2 + i), ink: null }); }
    const lant = fade(t, a + 5.0, a + 10.4, .8);
    if (lant > .02) for (let i = 0; i < 46; i++) { const f = frac(hash(i + 2) + (t - a) * .06), x = gx + (hash(i + 9) - .5) * 900, y = gy + 160 - f * 620; glow(x, y, 26, Z.lantern, .5 * lant * Math.sin(f * Math.PI)); }
    boilSeed('globe'); paint(ellPts(gx, gy, gr, gr, 44), { wash: Z.ocean, fill: Z.oceanDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.4 });
    [[-90, -80, 110, 80], [80, -130, 80, 60], [60, 60, 120, 90], [-120, 110, 70, 60]].forEach(([dx, dy, rx, ry], i) => { boilSeed('gl' + i); paint(cloudPts(gx + dx, gy + dy, rx, ry, 4, i), { wash: Z.land, fill: Z.landDk, fillOp: 50, ink: PAL.ink, sw: .9 }); });
    const sp = seg(t, a + .3, a + 4.0);
    for (let i = 0; i < 80; i++) { const an = i * 2.39996, rr = Math.sqrt((i + .5) / 80) * gr * .88, k = seg(sp, hash(i * 1.7) * .8, hash(i * 1.7) * .8 + .2); if (k <= 0) continue; boilSeed('gsp' + i); paint(ellPts(gx + Math.cos(an) * rr, gy + Math.sin(an) * rr, 8 * k, 8 * k, 8), { wash: '#3B3346', washOp: 200, ink: null }); }
    if (lant > .02) for (let i = 0; i < 46; i++) { const f = frac(hash(i + 2) + (t - a) * .06), x = gx + (hash(i + 9) - .5) * 900, y = gy + 160 - f * 620, al = lant * Math.sin(f * Math.PI); if (al < .05) continue; boilSeed('lt' + i); paint(rrPts(x - 7, y - 9, 14, 18, 5), { wash: Z.lantern, washOp: 255 * al, ink: null }); }
    // the drug unchanged; the bacterium changing
    const q = popIn(t, a + 9.8, .45);
    if (q > .02) { pill(x0 + 1220, 440, 2.0 * q, -.3, 'gp'); bact(x0 + 1560, 440, 240 * q, 104 * q, .15, 'S', 'gb', { tint: seg(t, a + 11.0, a + 12.4), face: 'calm' }); }
  }
  function shotA(t, lt, dur) {
    setT(t);
    const a2 = L(2), a3 = L(3);
    const c = camK(t, [[0, [960, 520, 1.04]], [L(1, 5), [1010, 520, 1.1]], [a2 - .9, [1010, 520, 1.1]], [a2 - .2, [2960, 540, 1]], [a3 - .9, [2960, 540, 1]], [a3 - .2, [4960, 540, 1]]]);
    cam(c, t, .5);
    let at = [600, 750];
    if (inView(960, 540, 900)) at = benchView(t);
    if (inView(2960, 540, 900)) hospView(t);
    if (inView(4960, 540, 900)) globeView(t);
    speed(t, a2 - .9, a2 - .1, 'w1'); speed(t, a3 - .9, a3 - .1, 'w2');
    camEnd();
    if (t > a2 - .6) host(1760, 985, 30, t, [[a2 - .6, 'calm', { lookX: -1, lookY: -.5 }], [a2 + 1.4, 'happy', { lookX: -1, lookY: -.4 }], [a2 + 4.2, 'worried', { lookX: -1, lookY: -.4 }],
      [a2 + 9.0, 'sad', { lookX: -1, lookY: -.4 }], [a3 + .6, 'worried', { lookX: -1, lookY: -.6 }], [a3 + 5.4, 'sad', { lookX: -1, lookY: -.7 }], [a3 + 10.6, 'confused', { lookX: -.4, lookY: -1 }]], { dy: 4 * (1 - seg(t, a2 - .6, a2)) }, 'pA2');
    if (lt < .8) iris(at[0], at[1], lerp(0, 1900, easeIn(lt / .8)));
    if (t > A_END - .3) brushWipe((t - (A_END - .3)) / .6, [Z.lav, Z.drug]);
  }

  // ================================ B: how penicillin kills, how bacteria multiply and vary (A_END – B_END) ================================
  function brick(x, y, ang, s, key, o = {}) { if (s <= .02) return; push(); translate(x, y); rotate(ang); boilSeed('bk' + key); paint(rrPts(-23 * s, -11 * s, 46 * s, 22 * s, 4 * s), { wash: o.grey ? mixCol(Z.wall, '#C8C2BA', o.grey) : Z.wall, fill: Z.wallDk, fillOp: 40, ink: PAL.ink, sw: .8 }); pop(); }
  function wallView(t) {                                                // L4: the wall, the enzymes that lay it, penicillin jams them, the cell bursts
    const a = L(4), cx = 900, cy = 560, w = 300;
    const g1 = ease(seg(t, a + 4.2, a + 5.2)), g2 = ease(seg(t, a + 8.1, a + 9.2)), len = 760 + 70 * g1 + 90 * g2, h = len / 2 - w / 2;
    const fill1 = seg(t, a + 5.2, a + 6.6), burstK = seg(t, a + 10.2, a + 10.8);
    const gap = 70 * g1 * (1 - fill1) + 170 * g2;
    // the bulge through the gap, then the burst
    const bulge = ease(seg(t, a + 9.2, a + 10.2));
    if (burstK < 1) {
      if (bulge > .02) { boilSeed('blg'); paint(ellPts(cx, cy - w / 2 - 30 * bulge, 70 * bulge + 20, 60 * bulge + 10, 22), { wash: Z.S, ink: PAL.ink, sw: 1.2 }); }
      bact(cx, cy, len, w, 0, 'S', 'hero', { face: t < a + 8.2 ? 'happy' : t < a + 9.4 ? 'worried' : 'shock', pop: burstK, bead: false });
      // bricks along the top and bottom edges and round the caps
      const R = w / 2 + 14;
      for (const sd of [-1, 1]) for (let x = -h; x <= h + 1; x += 50) { const bx = cx + x, inGap = sd < 0 && Math.abs(x) < gap / 2; if (inGap) continue; brick(bx, cy + sd * R, 0, 1, 'w' + sd + '_' + Math.round(x)); }
      for (const sd of [-1, 1]) for (let j = 1; j < 8; j++) { const an = -Math.PI / 2 + j / 8 * Math.PI, x = cx + sd * h + sd * Math.cos(an) * R, y = cy + Math.sin(an) * R; brick(x, y, sd * an + Math.PI / 2 * sd, 1, 'c' + sd + j); }
      // the three enzymes at the gap; new bricks fly from them into the gap (first growth only)
      for (let j = 0; j < 3; j++) { const ex = cx + (j - 1) * 80, ey = cy - w / 2 + 44, jam = seg(t, a + 7.4 + j * .15, a + 7.8 + j * .15);
        enzyme(ex, ey, 38, -Math.PI / 2, 'we' + j, { grey: .6 * jam });
        const bf = seg(t, a + 5.2 + j * .4, a + 5.7 + j * .4); if (bf > 0 && bf < 1) brick(lerp(ex, cx + (j - 1) * 30, bf), lerp(ey - 20, cy - R, easeOut(bf)), 0, .8 + .2 * bf, 'fb' + j);
        const pf = seg(t, a + 6.8 + j * .15, a + 7.5 + j * .15); if (pf > 0) { const p = arcPt([cx - 620 + j * 120, 140], [ex, ey - 10], 160, ease(pf)); pen(p[0], p[1], 1.25, -Math.PI / 2 + (1 - pf) * 1.5, 'wp' + j); } }
    } else K.burst(cx, cy, 300, burstK, Z.SDk, 'heroB');
    if (burstK > 0) for (let i = 0; i < 14; i++) { const an = i / 14 * TAU, d = 160 + 360 * easeOut(burstK); brick(cx + Math.cos(an) * d, cy + Math.sin(an) * d * .7, an * 3, 1 - .5 * burstK, 'deb' + i); }
  }
  // L5: one rod divides again and again, then the lawn
  const SPLIT = [0, 600, 368, 300, 184, 150, 92];
  function posG(g, j) { if (g === 0) return [0, 0]; const p = posG(g - 1, j >> 1), d = SPLIT[g] / 2 * (j & 1 ? 1 : -1); return g % 2 ? [p[0] + d, p[1]] : [p[0], p[1] + d]; }
  function divideView(t) {
    const a = L(5), x0 = 2000, cx = x0 + 880, cy = 560;
    const tg = g => a + 1.3 + (g - 1) * .85;
    let G = 0; for (let g = 1; g <= 6; g++) if (t >= tg(g)) G = g;
    const k = G ? ease(seg(t, tg(G), tg(G) + .5)) : 1, size = g => Math.max(110, 300 * Math.pow(.8, g));
    const nextIn = G < 6 ? seg(t, tg(G + 1) - .45, tg(G + 1)) : 0;
    // the lawn around, revealed as the camera pulls out
    const lw = seg(t, a + 6.6, a + 8.6);
    if (lw > 0) for (let i = 0; i < 260; i++) { const an = i * 2.39996, r = 700 + Math.sqrt(i / 260) * 2300, x = cx + Math.cos(an) * r * 1.4, y = cy + Math.sin(an) * r * .8, q = seg(lw, (r - 700) / 2300 * .8, (r - 700) / 2300 * .8 + .2); if (q <= 0 || !inView(x, y, 80)) continue; bact(x, y, 110 * q, 46 * q, hash(i) * Math.PI, 'S', 'lw' + i, { bead: false, plain: true, sw: .8 }); }
    for (let j = 0; j < (1 << G); j++) {
      const p = posG(G, j), pp = G ? posG(G - 1, j >> 1) : p, q = lerp2(pp, p, k), s = lerp(size(G - 1 < 0 ? 0 : G - 1), size(G), k);
      const ang = (G + 1) % 2 ? 0 : 0, stretch = 1 + .35 * nextIn;
      bact(cx + q[0], cy + q[1], s * stretch, s * .42, ang, 'S', 'dv' + G + '_' + j, { bead: false, face: G <= 1 ? (G ? 'happy' : 'calm') : null });
    }
    // the clock
    boilSeed('clk'); const kx = x0 + 230, ky = 190; paint(ellPts(kx, ky, 78, 78, 30), { wash: PAL.cream, ink: PAL.ink, sw: 1.5 });
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; inkLine([[kx + Math.cos(an) * 62, ky + Math.sin(an) * 62], [kx + Math.cos(an) * 70, ky + Math.sin(an) * 70]], 2, PAL.ink, 'ink', 0); }
    const hand = -Math.PI / 2 + Math.max(0, t - a) * 2.4; inkLine([[kx, ky], [kx + Math.cos(hand) * 56, ky + Math.sin(hand) * 56]], 3.4, Z.red, 'ink', 0); inkLine([[kx, ky], [kx + Math.cos(hand / 12) * 36, ky + Math.sin(hand / 12) * 36]], 4.4, PAL.ink, 'ink', 0);
  }
  // L6: the ring chromosome copied, one bead comes out gold; then the crowd with its one coral
  function dnaView(t) {
    const a = L(6), x0 = 6000, cx = x0 + 880, cy = 560, R = 170;
    bact(cx, cy, 1260, 600, 0, 'S', 'dnaCell', { bead: false, face: t < a + 3.4 ? 'calm' : 'wow' });
    const rc = [cx - 380, cy], cc = [cx + 10, cy];
    for (let j = 0; j < 26; j++) { const an = j / 26 * TAU; boilSeed('rb' + j); paint(ellPts(rc[0] + Math.cos(an) * R, rc[1] + Math.sin(an) * R, 15, 15, 10), { wash: Z.rgene, ink: PAL.ink, sw: .7 }); }
    for (let j = 0; j < 26; j++) { const k = popIn(t, a + .4 + j * .1, .3); if (k <= .02) continue; const an = j / 26 * TAU, gold = j === 9 && t > a + 3.4;
      boilSeed('cb' + j); paint(ellPts(cc[0] + Math.cos(an) * R, cc[1] + Math.sin(an) * R, 15 * k * (gold ? 1.25 : 1), 15 * k * (gold ? 1.25 : 1), 10), { wash: gold ? Z.gene : Z.rgene, ink: PAL.ink, sw: .7 }); }
    const gp = [cc[0] + Math.cos(9 / 26 * TAU) * R, cc[1] + Math.sin(9 / 26 * TAU) * R];
    K.sparkle(gp[0] + 20, gp[1] - 20, 40, seg(t, a + 3.4, a + 4.2), Z.gold2); ring(gp[0], gp[1], 34, 34, seg(t, a + 3.5, a + 4.5), Z.gold, 'gr6', 4);
  }
  function crowdView(t) {
    const a = L(6);
    ground(Z.lav, t, { key: 'cw', blob: Z.lavBlob, n: 5 });
    crowd(960, 520, 900, 470, 230, t, 'cw', { kind: i => i === 37 ? 'R' : 'S', len: 48, w: 19 });
    const an = 37 * 2.39996, r = Math.sqrt(37.5 / 230), x = 960 + Math.cos(an) * r * 900 + 6 * wob(t, .2, 37 * .7), y = 520 + Math.sin(an) * r * 470 + 5 * wob(t, .17, 37 * .3);
    holdRing(x, y, 48, 40, seg(t, a + 6.6, a + 7.0), Z.gold, 'cr6', 4);
    return [x, y];
  }
  // L7: three ways to resist
  function trickView(t) {
    const a = L(7), x0 = 8000, X = [x0 + 400, x0 + 960, x0 + 1520], Y = 500, PW = 480, PH = 600;
    const pk = [popIn(t, a + 2.3, .45), popIn(t, a + 6.5, .45), popIn(t, a + 9.6, .45)], pf = [0, 1, 2].map(i => popIn(t, a - .1 + i * .15, .45));
    X.forEach((x, i) => { if (pf[i] <= .02) return; boilSeed('tp' + i); paint(rrPts(x - PW / 2 * pf[i], Y - PH / 2 * pf[i], PW * pf[i], PH * pf[i], 26), { wash: Z.card, ink: PAL.ink, sw: 1.3 });
      if (pk[i] > .7) { boilSeed('tm' + i); paint(rrPts(x - 210, Y + 150, 420, 110, 40), { wash: Z.R, fill: Z.RDk, fillOp: 40, ink: PAL.ink, sw: 1 }); paint(ellPts(x + 140, Y + 205, 14, 14, 10), { wash: Z.gene, ink: PAL.ink, sw: .7 }); } });
    // 1: β-lactamase snips penicillin
    if (pk[0] > .7) { const x = X[0], fly = ease(seg(t, a + 4.3, a + 4.95)), shut = seg(t, a + 5.0, a + 5.3), fall = easeIn(seg(t, a + 5.4, a + 6.4));   // 造出一种酶 … 剪断青霉素
      lactamase(x, Y + 30, 100, -Math.PI / 2, 1 - shut + seg(t, a + 5.6, a + 6.0), 't1');
      if (shut < 1) pen(x, lerp(Y - 270, Y - 90, fly), 1.8, 0, 't1p'); else pen(x, Y - 90 + 60 * fall, 1.8, .3 * fall, 't1c', { cut: 1 });
      if (shut > 0 && shut < 1) K.burst(x, Y - 90, 80, shut, Z.lactDk, 't1b'); }
    // 2: a pump throws the drug out
    if (pk[1] > .7) { const x = X[1]; boilSeed('pm2'); paint(rrPts(x - 210, Y - 50, 420, 80, 30), { wash: Z.memb, ink: PAL.ink, sw: 1 }); paint(rrPts(x - 64, Y - 120, 128, 220, 40), { wash: Z.enz, fill: Z.enzDk, fillOp: 50, ink: PAL.ink, sw: 1.2 }); paint(rrPts(x - 22, Y - 120, 44, 220, 16), { wash: mixCol(Z.enzDk, PAL.ink, .2), ink: null });
      for (let j = 0; j < 4; j++) { const q = seg(t, a + 7.2 + j * .5, a + 8.1 + j * .5); if (q <= 0) { pen(x - 120 + j * 70, Y + 110, 1.0, j, 't2w' + j); continue; } if (q >= 1) continue;
        const p = q < .45 ? lerp2([x - 120 + j * 70, Y + 110], [x, Y + 60], ease(q / .45)) : q < .7 ? lerp2([x, Y + 60], [x, Y - 140], (q - .45) / .25) : arcPt([x, Y - 140], [x + 150 - j * 40, Y - 260], 60, (q - .7) / .3); pen(p[0], p[1], 1.0, q * 4, 't2p' + j); } }
    // 3: the target reshaped, the drug bounces off
    // the drug docks in the target enzyme (药要卡的酶); the enzyme changes shape (换了个形状) and the drug bounces off
    if (pk[2] > .7) { const x = X[2], dock = ease(seg(t, a + 9.9, a + 10.6)), morph = t > a + 11.3, q = seg(t, a + 11.45, a + 12.8);
      enzyme(x, Y + 30, 105, -Math.PI / 2, 't3', { reshaped: morph ? 1 : 0 });
      if (t > a + 11.25 && t < a + 11.7) K.burst(x, Y - 10, 80, seg(t, a + 11.25, a + 11.7), Z.enzDk, 't3m');
      const p = q <= 0 ? lerp2([x - 40, Y - 270], [x, Y - 70], dock) : arcPt([x, Y - 70], [x + 160, Y - 240], 90, q); pen(p[0], p[1], 1.6, q * 3, 't3p');
      if (q > 0 && q < .3) K.burst(x, Y - 70, 70, q / .3, Z.drugDk, 't3b'); }
  }
  function shotB(t, lt, dur) {
    setT(t);
    const a5 = L(5), a6 = L(6), a7 = L(7);
    const crowdOn = t > a6 + 5.0 && t < a7 - .9;
    if (crowdOn) {
      const z = kf(t, [[a6 + 5.0, 3.6], [a6 + 6.4, 1]], ease), cw = [960 + Math.cos(37 * 2.39996) * Math.sqrt(37.5 / 230) * 900, 520 + Math.sin(37 * 2.39996) * Math.sqrt(37.5 / 230) * 470];
      camBegin(lerp(960, cw[0], (z - 1) / 2.6), lerp(540, cw[1], (z - 1) / 2.6), z); crowdView(t); camEnd();
    } else {
      const c = camK(t, [[A_END, [960, 540, 1]], [L(4, 3.8), [960, 540, 1]], [L(4, 4.8), [900, 470, 1.32]], [L(4, 9.0), [900, 470, 1.32]], [L(4, 10.2), [900, 540, 1]], [a5 - .9, [960, 540, 1]], [a5 - .2, [2880, 560, 1]], [a5 + 6.8, [2880, 560, 1]], [a5 + 8.8, [2880, 560, .42]], [a6 - .9, [2880, 560, .42]], [a6 - .2, [6880, 560, .9]],
        [a7 - .9, [6880, 560, .9]], [a7 - .2, [8960, 540, 1]]]);
      cam(c, t, .5);
      ground(Z.lav, t, { key: 'B', blob: Z.lavBlob, n: 12, sx: 10000 });
      if (inView(900, 560, 1100)) wallView(t);
      if (inView(2880, 560, 2400)) divideView(t);
      if (inView(6880, 560, 1300)) dnaView(t);
      if (inView(8960, 540, 1100)) trickView(t);
      speed(t, a5 - .9, a5 - .1, 'b1'); speed(t, a7 - .9, a7 - .1, 'b3');
      camEnd();
    }
    flash(near(t, a6 + 5.0, .15), PAL.cream);
    host(1760, 985, 30, t, [[A_END, 'calm', { lookX: -1, lookY: -.5 }], [L(4, 4.6), 'calm', { lookX: -1, lookY: -.6 }], [L(4, 7.2), 'worried', { lookX: -1, lookY: -.6 }], [L(4, 10.5), 'shock', { lookX: -1, lookY: -.5 }],
      [a5 + .8, 'calm', { lookX: -1, lookY: -.5 }], [a5 + 4.8, 'wow', { lookX: -1, lookY: -.5 }], [a5 + 8.2, 'dizzy'], [a6 + .6, 'calm', { lookX: -1, lookY: -.5 }], [a6 + 3.6, 'wow', { lookX: -1, lookY: -.6 }],
      [a6 + 6.8, 'idea', { lookX: -1, lookY: -.5 }], [a7 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a7 + 5.4, 'wow', { lookX: -1, lookY: -.5 }], [a7 + 12.3, 'excited', { lookX: -1, lookY: -.5 }]], {}, 'pB');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.lav, Z.drug]);
    flash(near(t, B_END, .18) * 1.1, PAL.cream);
  }

  // ================================ C: selection (B_END – C_END) ================================
  const HR = 8, NT = 110;                                               // the one resistant cell in the infection, and the crowd size
  const crowdPos = (cx, cy, rx, ry, n, i, t) => { const a = i * 2.39996, r = Math.sqrt((i + .5) / n); return [cx + Math.cos(a) * r * rx + 6 * wob(t, .2, i * .7), cy + Math.sin(a) * r * ry + 5 * wob(t, .17, i * .3)]; };
  function tissueView(t) {
    const a8 = L(8), a9 = L(9);
    cam([960, 540, 1], t, .4);
    ground(Z.tissue, t, { key: 'tv', blob: Z.tissueBlob, n: 6 });
    for (let i = 0; i < 5; i++) { boilSeed('tvc' + i); paint(cloudPts(hash(i + 2) * 1920, hash(i + 5) * 1080, 220, 140, 5, i), { wash: mixCol(Z.tissue, Z.tissueDk, .45), washOp: 120, ink: null }); }
    const wx = lerp(-260, 2200, seg(t, a8 + 5.2, a8 + 8.6));
    const hp = crowdPos(960, 520, 820, 400, NT, HR, t);
    if (t < a9 + .6) crowd(960, 520, 820, 400, NT, t, 'tv', { kind: i => i === HR ? 'R' : 'S', len: 66, w: 27, size: i => i === HR ? 1.25 : 1, pop: i => { if (i === HR) return 0; const x = crowdPos(960, 520, 820, 400, NT, i, t)[0]; const tx = a8 + 5.2 + (x + 260) / 2460 * 3.4; return seg(t, tx + .05, tx + .45); } });
    // the wave of drug
    if (t > a8 + 5.0 && t < a8 + 8.8) for (let j = 0; j < 12; j++) pen(wx - 40 * (j % 2), 80 + j * 85, .8, j * .7 + t, 'wv' + j);
    holdRing(hp[0], hp[1], 70, 58, seg(t, a8 + 9.6, a8 + 10.0) * (1 - seg(t, a9 + .8, a9 + 1.2)), Z.gold, 'hr8', 4);
    // L9: it takes over
    if (t > a9 + .6) {
      const n = Math.min(128, Math.pow(2, Math.floor(Math.max(0, t - (a9 + .9)) / .95 + 1e-6)) | 0), g = Math.floor(Math.max(0, t - (a9 + .9)) / .95), tg = a9 + .9 + g * .95;
      const N = Math.min(128, 1 << Math.min(7, g)), half = N >> 1, k = ease(seg(t, tg, tg + .5));
      for (let j = 0; j < N; j++) { const own = j ? [hp[0] + Math.cos(j * 2.39996) * 58 * Math.sqrt(j) * 1.25, hp[1] + Math.sin(j * 2.39996) * 58 * Math.sqrt(j) * .8] : hp;
        let p = own; if (j >= half && g <= 7 && N > 1) { const pj = j - half, pp = pj ? [hp[0] + Math.cos(pj * 2.39996) * 58 * Math.sqrt(pj) * 1.25, hp[1] + Math.sin(pj * 2.39996) * 58 * Math.sqrt(pj) * .8] : hp; p = lerp2(pp, own, k); }
        bact(p[0], p[1], j ? 62 : 82, j ? 25 : 33, hash(j * 3.1) * Math.PI + .2 * wob(t, .1, j), 'R', 'tk' + j, { sw: .6, plain: true }); }
      for (let j = 0; j < 6; j++) { const q = seg(t, a9 + 10.0 + j * .12, a9 + 10.6 + j * .12); if (q <= 0) continue; const x = 520 + j * 170, y = q < .6 ? lerp(120, 470, easeIn(q / .6)) : 470 - 140 * Math.sin((q - .6) / .4 * Math.PI) ; drop(x, y, 1.4, 'b9' + j); }
      { const pk9 = popIn(t, a9 + 10.3, .4); if (pk9 > .02) pill(1500, 300, 1.5 * pk9, .3, 'x9p'); }   // the drug that no longer works
      K.cross(1500, 300, 110, seg(t, a9 + 10.8, a9 + 11.2), 'x9');
    }
    camEnd();
  }
  // L10: wrong vs right
  function teachView(t) {
    const a = L(10);
    cam([960, 540, 1], t, .4);
    ground(Z.tissue, t, { key: 'te', blob: Z.tissueBlob, n: 5 });
    for (const [x, key] of [[500, 'tL'], [1300, 'tR']]) { boilSeed(key); paint(rrPts(x - 360, 140, 720, 640, 30), { wash: Z.card, ink: PAL.ink, sw: 1.4 }); }
    // wrong: the pill in a mortarboard "teaches" a sage cell, which turns coral
    const wk = popIn(t, a + .2, .45);
    if (wk > .02) { pill(360, 420, 2.2 * wk, -.5, 'tp'); boilSeed('mb'); paint([[300, 330], [400, 300], [450, 330], [350, 360]], { wash: PAL.ink, ink: null }); inkLine([[440, 332], [452, 380]], 2, Z.gold, 'ink', 0);
      inkLine([[420, 470], [560, 430 + 10 * Math.sin(t * 6)]], 3, Z.woodDk, 'ink', 0);
      bact(620, 520, 230, 100, -.2, 'S', 'tc', { tint: seg(t, a + .9, a + 2.0), face: t < a + 1.6 ? 'calm' : 'wow' }); }
    K.cross(500, 470, 300, seg(t, a + 2.4, a + 2.9), 'x10');
    // right: the coral one is already there; the pill only removes the sage ones
    const rk = popIn(t, a + 3.8, .45);
    if (rk > .02) { for (let i = 0; i < 24; i++) { const pp = crowdPos(1300, 520, 280, 200, 24, i, t); bact(pp[0], pp[1], 72 * rk, 29 * rk, hash(i * 3.1) * Math.PI, i === 9 ? 'R' : 'S', 'rr' + i, { pop: i === 9 ? 0 : seg(t, a + 6.0 + (pp[0] - 1020) / 560 * 1.4, a + 6.4 + (pp[0] - 1020) / 560 * 1.4), plain: true, sw: .6 }); }
      const pq = seg(t, a + 5.4, a + 6.0), pf = seg(t, a + 6.0, a + 7.8); pill(lerp(1000, 1640, pf), lerp(220, 260, pq), 1.3 * Math.min(pq * 3, 1), .2, 'rp');
      const h9 = crowdPos(1300, 520, 280, 200, 24, 9, t); holdRing(h9[0], h9[1], 48, 40, fade(t, a + 4.4, a + 10.6, .3), Z.gold, 'h10', 3); }
    K.check(1300, 720, 120, seg(t, a + 8.3, a + 8.7), 'c10');
    camEnd();
  }
  // L11–L12: the Lederbergs' replica plates
  const PX = [270, 710, 1150, 1590], PY = 500, PR = 190, COL = Array.from({ length: 16 }, (_, i) => { const a = i * 2.39996 + .3, r = Math.sqrt((i + .5) / 16) * .78; return [Math.cos(a) * r, Math.sin(a) * r]; }), RC = [3, 10];
  function velvet(x, y, s, imprint, key) { boilSeed('vv' + key);
    paint(ellPts(x + 16 * (s - 1) * 6, y + 30 * (s - 1) * 6, PR * 1.05, PR * 1.05, 30), { wash: PAL.ink, washOp: 40, ink: null });
    paint(ellPts(x, y, PR * 1.05 * s, PR * 1.05 * s, 32), { wash: Z.velvet, fill: Z.velvetDk, fillOp: 60, tex: .7, ink: PAL.ink, sw: 1.3 });
    if (imprint > 0) COL.forEach(([cx, cy], i) => { boilSeed('vi' + key + i); paint(ellPts(x - cx * PR * s, y + cy * PR * s, 9 * s, 9 * s, 8), { wash: Z.SLt, washOp: 200 * imprint, ink: null }); });
    paint(ellPts(x, y, 46 * s, 46 * s, 20), { wash: Z.wood, fill: Z.woodDk, fillOp: 50, ink: PAL.ink, sw: 1.2 }); paint(ellPts(x - 12 * s, y - 14 * s, 14 * s, 9 * s, 12), { wash: PAL.cream, washOp: 120, ink: null }); }
  function plateView(t) {
    const a11 = L(11), a12 = L(12);
    const c = camK(t, [[L(11) - 1, [920, 520, 1]], [a12 + 5.0, [920, 520, 1]], [a12 + 6.0, [520, 640, 1.3]]]);
    cam(c, t, .4);
    ground(Z.sand, t, { key: 'pv', blob: Z.sandBlob, n: 6 });
    // the plates: the original, then three drug plates (blue-tinted agar)
    PX.forEach((x, p) => { const k = p ? popIn(t, a11 + 4.3 + p * .12, .4) : popIn(t, a11 + .2, .45); if (k <= .02) return;
      push(); translate(x, PY); scale(k); translate(-x, -PY); dish(x, PY, PR, 'rp' + p, p ? { agar: '#D9E3F2', agarDk: '#B9C7E2' } : {}); pop();
      const pressed = p ? t > a11 + [0, 5.4, 6.9, 8.4][p] : true;
      COL.forEach(([cx, cy], i) => { const px = x + cx * PR, py = PY + cy * PR, res = RC.includes(i);
        if (!p) { const g = seg(t, a11 + .8 + i * .05, a11 + 1.6 + i * .05), rev = res ? seg(t, a12 + 6.0, a12 + 6.8) : 0; colony(px, py, 15 * g, mixCol(Z.S, Z.R, rev), 'oc' + i); }
        else if (pressed) { const grow = res ? seg(t, a12 + .3, a12 + 1.5) : 0, dim = res ? 0 : seg(t, a12 + .3, a12 + 1.3);
          if (grow > 0) colony(px, py, 16 * grow + 5, Z.R, 'dc' + p + i); else if (dim < 1) { boilSeed('di' + p + i); paint(ellPts(px, py, 6, 6, 8), { wash: Z.SLt, washOp: 200 * (1 - dim), ink: null }); } } });
      if (p) for (const i of RC) ring(x + COL[i][0] * PR, PY + COL[i][1] * PR, 30, 30, seg(t, a12 + 2.0 + p * .25, a12 + 3.0 + p * .25), Z.gold, 'rr' + p + i, 4);
    });
    for (const i of RC) dashPath(Array.from({ length: 30 }, (_, q) => [lerp(PX[1], PX[3], q / 29) + COL[i][0] * PR, PY + COL[i][1] * PR]), seg(t, a12 + 2.6, a12 + 3.8) * (1 - seg(t, a12 + 5.0, a12 + 5.6)), Z.goldDk, 'dl' + i, 2.4);
    // the velvet block's journey: down on the original, then on each drug plate
    const stops = [[a11 + 2.9, 0], [a11 + 4.6, 1], [a11 + 6.1, 2], [a11 + 7.6, 3]];
    if (t > a11 + 2.4 && t < a11 + 9.6) {
      let x = PX[0], y = PY - 260, s = 1.25;
      const leg = stops.findIndex(([t0], j) => t < (stops[j + 1] ? stops[j + 1][0] : a11 + 9.2));
      const [t0, pi] = stops[Math.max(0, leg)], prev = leg > 0 ? stops[leg - 1][1] : null;
      const mv = ease(seg(t, t0, t0 + .5)), press = Math.sin(Math.PI * seg(t, t0 + .5, t0 + 1.1));
      x = prev == null ? PX[0] : lerp(PX[prev], PX[pi], mv); y = prev == null ? lerp(PY - 300, PY, mv) : PY; s = 1.18 - .18 * press - (prev == null ? 0 : .0);
      if (t > a11 + 9.0) { const f = ease(seg(t, a11 + 9.0, a11 + 9.6)); x = lerp(PX[3], 2100, f); }
      velvet(x, y, s, t > a11 + 3.5 ? 1 : 0, 'vb');
    }
    // L12: Pip picks the colony that was never exposed and streaks it on a new drug plate
    const np = popIn(t, a12 + 7.6, .4), NX = 760, NY = 860;
    if (np > .02) { push(); translate(NX, NY); scale(np); translate(-NX, -NY); dish(NX, NY, 130, 'np', { agar: '#D9E3F2', agarDk: '#B9C7E2' }); pop();
      const gr = seg(t, a12 + 9.8, a12 + 10.8); for (let j = 0; j < 9; j++) { const f = j / 8; if (gr <= f * .8) continue; colony(NX - 90 + f * 180, NY - 40 + 50 * Math.sin(f * 9), 14 * clamp((gr - f * .8) * 4), Z.R, 'ns' + j); } }
    const pick = [PX[0] + COL[RC[0]][0] * PR, PY + COL[RC[0]][1] * PR];
    if (t > a12 + 6.6 && t < a12 + 10.4) { const mv = ease(seg(t, a12 + 8.4, a12 + 9.0)), st = seg(t, a12 + 9.0, a12 + 9.8), tip = st > 0 ? [NX - 90 + st * 180, NY - 40 + 50 * Math.sin(st * 9)] : lerp2(pick, [NX - 90, NY - 40], mv), dip = Math.sin(Math.PI * seg(t, a12 + 7.0, a12 + 7.8)) * 12;
      loop([tip[0], tip[1] - 116 - dip], -.05, 'lp12'); }
    holdRing(pick[0], pick[1], 30, 30, fade(t, a12 + 6.2, a12 + 8.2, .3), Z.gold, 'pk', 3);
    K.check(NX + 200, NY - 60, 100, seg(t, a12 + 10.4, a12 + 10.8), 'c12');
    camEnd();
  }
  // L13: 1940's penicillinase; resistance genes in 30,000-year-old permafrost
  function ancientView(t) {
    const a = L(13), whip = a + 7.4;
    const c = camK(t, [[a - 1, [960, 540, 1]], [whip, [960, 540, 1]], [whip + .7, [2960, 540, 1]]]);
    cam(c, t, .4);
    areaBg(0, mixCol(Z.sepia, '#C9A47A', .3), Z.sepiaBlob, t, 'an1', { w: 1785 });
    if (inView(960, 540, 900)) {
      boilSeed('fl40'); const fx = 520, fy = 820; push(); translate(fx, fy); scale(1.35); translate(-fx, -fy); paint([[fx - 50, fy - 340], [fx + 50, fy - 340], [fx + 50, fy - 220], [fx + 190, fy], [fx - 190, fy], [fx - 50, fy - 220]], { wash: mixCol(Z.glass, '#D9C3A0', .4), ink: PAL.ink, sw: 1.3 });
      paint([[fx - 150, fy - 70], [fx + 150, fy - 70], [fx + 180, fy - 10], [fx - 180, fy - 10]], { wash: '#D8C08A', ink: null });
      for (let d = 0; d < 4; d++) { const q = seg(t, a + 2.6 + d * .25, a + 3.2 + d * .25); if (q > 0 && q < 1) drop(fx - 20 + d * 14, lerp(fy - 420, fy - 80, easeIn(q)), 1.1, 'fd' + d); }
      pop();
      const bk = popIn(t, a + 3.6, .45);
      if (bk > .02) { const bx = 1220, by = 470, r = 320 * bk; boilSeed('fb40'); paint(ellPts(bx, by, r + 10, r + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 }); paint(ellPts(bx, by, r, r, 36), { wash: '#EBDDBE', ink: null });
        inkLine([[fx + 80, fy - 170], [bx - r * .7, by + r * .5]], 1.6, PAL.ink, 'inkfine', 0);
        if (bk > .8) { const shut = seg(t, a + 4.8, a + 5.1), fly = ease(seg(t, a + 4.0, a + 4.8)); lactamase(bx, by + 70, 110, -Math.PI / 2, 1 - shut + seg(t, a + 5.3, a + 5.6), 'l40');
          if (shut < 1) pen(bx, lerp(by - 250, by - 60, fly), 1.9, 0, 'p40'); else pen(bx, by - 60 + 50 * seg(t, a + 5.2, a + 6.2), 1.9, .3, 'p40c', { cut: 1 }); } }
      boilSeed('sep40'); paint(viewRect(80), { wash: '#B08A5C', washOp: 50, ink: null });
    }
    areaBg(2185, Z.ice, Z.iceBlob, t, 'an2');
    if (inView(2960, 540, 900)) {
      const x0 = 2000;
      for (let i = 0; i < 5; i++) { boilSeed('pf' + i); paint(rectPts(x0 - 200, 560 + i * 110, 1300, 110), { wash: i % 2 ? Z.frozen : mixCol(Z.soilIce, Z.frozen, .35), fill: Z.iceDk, fillOp: 40, tex: .6, ink: null }); }
      boilSeed('pfc'); paint([[x0 + 1100, 560], [x0 + 1160, 1200], [x0 - 200, 1200], [x0 - 200, 560]], { wash: PAL.ink, washOp: 0, ink: null }); inkLine([[x0 - 200, 560], [x0 + 1100, 560], [x0 + 1160, 1200]], 2, PAL.ink, 'ink', .1);
      const core = ease(seg(t, a + 8.2, a + 9.2)); boilSeed('core'); paint(rrPts(x0 + 600 + 380 * core, 760, 420, 90, 40), { wash: mixCol(Z.frozen, Z.soilIce, .3), fill: Z.iceDk, fillOp: 60, tex: .6, ink: PAL.ink, sw: 1.3 });
      const mk = popIn(t, a + 9.4, .45);
      if (mk > .02) { const bx = x0 + 1420, by = 380, r = 230 * mk; boilSeed('mag13'); paint(ellPts(bx, by, r + 10, r + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 }); paint(ellPts(bx, by, r, r, 36), { wash: '#EEF4F6', ink: null });
        inkLine([[x0 + 1190, 760], [bx - r * .5, by + r * .8]], 1.6, PAL.ink, 'inkfine', 0);
        if (mk > .8) for (let j = 0; j < 9; j++) { const x = bx - 160 + j * 40, y = by + 30 * Math.sin(j * .8); boilSeed('ab' + j); paint(ellPts(x, y, 16, 16, 10), { wash: j === 4 ? Z.gene : Z.rgene, ink: PAL.ink, sw: .7 }); if (j) inkLine([[x - 40, by + 30 * Math.sin((j - 1) * .8)], [x, y]], 3, mixCol(PAL.ink, Z.rgene, .4), 'ink', 0); }
        ring(bx, by + 30 * Math.sin(3.2), 30, 30, seg(t, a + 10.2, a + 11.2), Z.gold, 'g13', 4); }
    }
    speed(t, whip - .05, whip + .7, 'w13');
    camEnd();
  }
  // L14: Darwin's four beats on one small crowd
  const DPOS = Array.from({ length: 30 }, (_, i) => { const a = i * 2.39996, r = 76 * Math.sqrt(i + .3); return [900 + Math.cos(a) * r * 1.25, 540 + Math.sin(a) * r * .82]; });
  function darwinView(t) {
    const a = L(14);
    cam([960, 540, 1], t, .4);
    ground(Z.meadow, t, { key: 'dw', blob: Z.meadowBlob, n: 6 });
    const brood = seg(t, a + 3.0, a + 4.4), vary = seg(t, a + 5.0, a + 6.0), rain = seg(t, a + 8.2, a + 9.4);
    for (let i = 0; i < 5; i++) { boilSeed('fd' + i); const x = 520 + i * 200, y = 900 + 20 * Math.sin(i); paint(ellPts(x, y, 26, 18, 12), { wash: Z.food, ink: PAL.ink, sw: .8 }); }
    DPOS.forEach((p, i) => {
      const res = hash(i * 5.7 + 1) < .2 || i === 0, k = i ? ease(seg(brood, i / 30 * .7, i / 30 * .7 + .3)) : 1; if (k <= .02) return;
      const pp = lerp2(DPOS[0], p, k), starve = i > 0 && hash(i * 2.3) < .25 ? seg(t, a + 4.2, a + 4.9) : 0, kill = !res ? seg(t, a + 8.6 + (p[0] - 500) / 800, a + 9.0 + (p[0] - 500) / 800) : 0;
      if (starve >= 1 || kill >= 1) return;
      const tint = res ? vary : 0, sz = 1 + (hash(i * 3.3) - .5) * .5 * vary;
      bact(pp[0] + 6 * Math.sin(t * 7 + i) * seg(t, a + 3.8, a + 4.8) * (1 - seg(t, a + 4.8, a + 5.2)), pp[1], 96 * sz, 38 * sz, hash(i) * Math.PI, i ? 'S' : 'S', 'dw' + i, { tint, pop: Math.max(starve, kill), sw: .7 });
    });
    // the inheritance beat: one coral cell divides into two coral daughters
    const inh = seg(t, a + 6.6, a + 7.6), ip = DPOS[0];
    if (t > a + 6.4) { holdRing(ip[0], ip[1], 70, 56, fade(t, a + 6.4, a + 8.0, .3), Z.gold, 'inh', 3); }
    for (let d = 0; d < 6; d++) { const q = seg(t, a + 2.9 + d * .2, a + 3.6 + d * .2); if (q > 0 && q < 1) K.sparkle(DPOS[0][0] + 40 * Math.cos(d), DPOS[0][1] - 60 + 20 * Math.sin(d), 20, q, Z.gold2); }
    if (rain > 0 && rain < 1) for (let j = 0; j < 14; j++) drop(380 + j * 80, lerp(60, 900, frac(rain * 2 + hash(j))), 1.1, 'rn' + j);
    // survivors divide at the end
    if (t > a + 9.9) DPOS.forEach((p, i) => { const res = hash(i * 5.7 + 1) < .2 || i === 0; if (!res) return; const q = ease(seg(t, a + 9.9 + i * .02, a + 10.5 + i * .02)); bact(p[0] + 56 * q, p[1] + 38 * q, 96, 38, hash(i) * Math.PI + .3, 'R', 'dd' + i, { sw: .7 }); });
    camEnd();
  }
  // L15: the sieve
  function sieveCells(n, seedK) { return Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + seedK, r = Math.sqrt((i + .5) / n); return { x: Math.cos(a) * r * .82, y: Math.sin(a) * r * .8, res: hash(i * 7.3 + seedK) < .3, ang: hash(i * 1.9 + seedK) * Math.PI }; }); }
  const SV1 = sieveCells(22, 1), SV2 = sieveCells(22, 5);
  function sieveView(t) {
    const a = L(15), SX = 900, SY = 560, SR = 380;
    cam([960, 540, 1], t, .4);
    ground(Z.meadow, t, { key: 'sv', blob: Z.meadowBlob, n: 6 });
    const sp = sieve(SX, SY, SR, pulseK(t, a + 4.2, 2.0) + pulseK(t, a + 8.6, 1.8), 'sv15', { later: true }), sdx = sp[0] - SX, sdy = sp[1] - SY;
    for (const [set, t0, sh0] of [[SV1, a + .4, a + 4.2], [SV2, a + 7.4, a + 8.6]]) {
      if (t < t0 - .1) continue;                                         // the first pass's survivors stay for the second
      set.forEach((c, i) => { const land = seg(t, t0 + i * .1, t0 + .5 + i * .1); if (land <= 0) return;
        const tx = SX + c.x * SR, ty = SY + c.y * SR * .34 - 18, fall = !c.res ? easeIn(seg(t, sh0 + .6 + i * .05, sh0 + 1.4 + i * .05)) : 0;
        const pT = arcPt([SX - 200 + c.x * 100, -80], [tx, ty], 120, easeIn(land)), y = pT[1] + fall * 420;
        if (fall >= 1) return; const onS = land >= 1 && fall <= 0; bact(pT[0] + (onS ? sdx : 0), y + (onS ? sdy : 0), 76, 30, c.ang + fall * 2, c.res ? 'R' : 'S', 'sv' + (set === SV1 ? 1 : 2) + i, { pop: c.res ? 0 : seg(t, sh0 + 1.2 + i * .05, sh0 + 1.6 + i * .05), sw: .7 }); });
    }
    sp.front();
    camEnd();
  }
  function shotC(t, lt, dur) {
    setT(t);
    const a9 = L(9), a10 = L(10), a11 = L(11), a13 = L(13), a14 = L(14), a15 = L(15);
    if (t < a10 - .5) tissueView(t);
    else if (t < a11 - .6) teachView(t);
    else if (t < a13 - .6) plateView(t);
    else if (t < a14 - .6) ancientView(t);
    else if (t < a15 - .6) darwinView(t);
    else sieveView(t);
    flash([a10 - .5, a11 - .6, a13 - .6, a14 - .6, a15 - .6].reduce((m, x) => Math.max(m, near(t, x, .15)), 0) * 1.05, PAL.cream);
    const keys = [[B_END, 'calm', { lookX: -1, lookY: -.5 }], [L(8, 5.6), 'worried', { lookX: -1, lookY: -.5 }], [L(8, 10.1), 'shock', { lookX: -1, lookY: -.6 }], [a9 + 3.0, 'worried', { lookX: -1, lookY: -.5 }], [a9 + 10.4, 'angry', { lookX: -1, lookY: -.6 }],
      [a10 + .4, 'calm', { lookX: -1, lookY: -.5 }], [a10 + 2.6, 'deadpan'], [a10 + 5.0, 'calm', { lookX: -1, lookY: -.5 }], [a10 + 8.6, 'happy', { lookX: -1, lookY: -.5 }],
      [a11 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a11 + 3.4, 'wow', { lookX: -1, lookY: -.5 }], [L(12, 2.2), 'wow', { lookX: -1, lookY: -.6 }], [L(12, 5.8), 'calm', { lookX: -1, lookY: -.4 }], [L(12, 10.6), 'idea', { lookX: -1, lookY: -.4 }],
      [a13 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a13 + 5.2, 'wow', { lookX: -1, lookY: -.5 }], [a13 + 10.6, 'wow', { lookX: -1, lookY: -.7 }],
      [a14 + .5, 'calm', { lookX: -1, lookY: -.5 }], [a14 + 4.4, 'worried', { lookX: -1, lookY: -.5 }], [a14 + 6.8, 'calm', { lookX: -1, lookY: -.5 }], [a14 + 9.0, 'wow', { lookX: -1, lookY: -.5 }],
      [a15 + .4, 'calm', { lookX: -1, lookY: -.6 }], [a15 + 5.4, 'wow', { lookX: -1, lookY: -.5 }], [a15 + 8.4, 'smug', { lookX: -1, lookY: -.5 }]];
    host(1760, 985, 30, t, keys, {}, 'pC');
    if (t > C_END - .3) brushWipe((t - (C_END - .3)) / .6, [Z.recap, Z.gold2]);
  }

  // ================================ R1: recap (C_END – R1_END) ================================
  function dice(x, y, s, k, key, roll = 0) { if (k <= .02) return; const q = backOut(k) * s; for (let d = 0; d < 2; d++) { push(); translate(x + (d - .5) * 70 * q, y + (d ? 10 : -6) * q); rotate(roll * (d ? -1 : 1) + d * .4); boilSeed('dc' + key + d);
      paint(rrPts(-28 * q, -28 * q, 56 * q, 56 * q, 10 * q), { wash: PAL.cream, ink: PAL.ink, sw: 1.1 }); [[-1, -1], [1, 1], [0, 0], [1, -1], [-1, 1]].slice(0, d ? 5 : 3).forEach(([a, b]) => paint(ellPts(a * 13 * q, b * 13 * q, 4.5 * q, 4.5 * q, 8), { wash: PAL.ink, ink: null })); pop(); } }
  const RC1 = sieveCells(16, 9);
  function shotR1(t, lt, dur) {
    setT(t);
    const a = L(16);
    cam([960, 520, 1], t, .4);
    ground(Z.recap, t, { key: 'R1', blob: Z.recapBlob, n: 5 });
    push(); translate(960, 560); scale(1.18); translate(-930, -560);
    const sieveK = popIn(t, a + 5.4, .4);
    if (sieveK > .02) { push(); translate(1080, 520); scale(sieveK); translate(-1080, -520); sieve(1080, 520, 170, pulseK(t, a + 6.4, 1.4), 'r1s'); pop(); }
    dice(240, 470, 1, popIn(t, a + 1.3, .45), 'r1', 3 * (1 - ease(seg(t, a + 1.3, a + 2.4))));
    arrow(340, 470, 430, 470, seg(t, a + 2.6, a + 3.1), Z.gold, 'r1a', 12);
    const ck = popIn(t, a + 3.0, .45), drain = seg(t, a + 6.4, a + 7.8);
    RC1.forEach((c, i) => { if (ck <= .02) return; const p0 = [640 + c.x * 150, 470 + c.y * 120];
      const fallS = !c.res ? seg(drain, i / 20, i / 20 + .5) : 0, onS = seg(t, a + 5.8 + i * .03, a + 6.3 + i * .03), p1 = [1080 + c.x * 140, 520 + c.y * 46 - 16];
      const p = onS > 0 ? lerp2(p0, p1, ease(onS)) : p0; if (fallS >= 1) return;
      bact(p[0], p[1] + 220 * easeIn(fallS), 54 * ck, 22 * ck, c.ang, c.res ? 'R' : 'S', 'r1c' + i, { sw: .6, pop: fallS > .5 ? (fallS - .5) * 2 : 0 }); });
    RC1.forEach((c, i) => { if (c.res) ring(640 + c.x * 150, 470 + c.y * 120, 32, 28, seg(t, a + 3.9 + i * .02, a + 4.9 + i * .02), Z.gold, 'r1r' + i, 3); });
    arrow(820, 470, 890, 500, seg(t, a + 5.5, a + 6.0), Z.gold, 'r1b', 12); arrow(1280, 500, 1350, 470, seg(t, a + 8.4, a + 8.9), Z.gold, 'r1c', 12);
    const grow = seg(t, a + 8.6, a + 10.2);
    for (let j = 0; j < 14; j++) { const k = seg(grow, j / 18, j / 18 + .25); if (k <= 0) continue; const an = j * 2.39996, r = 26 * Math.sqrt(j + .5); bact(1560 + Math.cos(an) * r * 1.4, 470 + Math.sin(an) * r, 54 * backOut(k), 22 * backOut(k), hash(j) * Math.PI, 'R', 'r1g' + j, { sw: .6 }); }
    // not taught (✗), but sieved (✓)
    const wk = popIn(t, a + 10.8, .4); if (wk > .02) { pill(560, 800, 1.1 * wk, -.4, 'r1p'); boilSeed('r1mb'); paint([[525, 750], [580, 732], [610, 750], [555, 768]].map(([x, y]) => [lerp(560, x, wk), lerp(800, y, wk)]), { wash: PAL.ink, ink: null }); bact(680, 805, 80 * wk, 32 * wk, -.2, 'S', 'r1t', { plain: true }); }
    K.cross(620, 800, 130, seg(t, a + 11.2, a + 11.6), 'r1x');
    holdRing(1080, 520, 230, 110, fade(t, a + 12.9, R1_END + .2, .3), Z.gold, 'r1h', 4); K.check(1080, 790, 110, seg(t, a + 13.1, a + 13.5), 'r1k');
    pop();
    camEnd();
    host(960, 1000, 26, t, [[C_END, 'calm', { lookX: -1, lookY: -.6 }], [a + 3.2, 'calm', { lookX: -.6, lookY: -.6 }], [a + 6.0, 'calm', { lookX: .2, lookY: -.6 }], [a + 9.0, 'wow', { lookX: 1, lookY: -.5 }], [a + 11.0, 'deadpan', { lookX: -1, lookY: -.3 }], [a + 13.0, 'smug', { lookX: .3, lookY: -.6 }]], {}, 'pR1');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.recap, Z.gold2]);
    if (t > R1_END - .3) brushWipe((t - (R1_END - .3)) / .6, [Z.teal, Z.beadA]);
  }

  // ================================ D: counting it — gene frequency (R1_END – D_END) ================================
  function beetle(x, y, s, wing, genes, key, o = {}) {                  // a ladybird-ish beetle seen from above: head, two wing cases, gene dots on its back
    if (s <= .02) return; boilSeed('bt' + key); const ang = o.ang || 0; push(); translate(x, y); rotate(ang); scale(s);
    if (o.legs !== false) for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) inkLine([[sd * 20, -10 + i * 14], [sd * 34, -14 + i * 15 + 3 * Math.sin(TT * 9 + x * .01 + i)]], 1.1, PAL.ink, 'inkfine', 0);
    paint(ellPts(0, -34, 14, 12, 14), { wash: Z.bHead, ink: PAL.ink, sw: .8 });
    paint(ellPts(0, 2, 26, 34, 22), { wash: wing, ink: PAL.ink, sw: 1 }); if (o.legs !== false) inkLine([[0, -30], [0, 34]], 1.2, PAL.ink, 'inkfine', 0);
    if (genes) genes.forEach((g, i) => paint(ellPts((i - .5) * 22, 6, 7, 7, 10), { wash: g === 'A' ? Z.beadA : Z.beada, ink: PAL.ink, sw: .6 }));
    pop();
  }
  const GT = i => i < 30 ? 'AA' : i < 90 ? 'Aa' : 'aa', WING = g => g === 'aa' ? Z.baa : g === 'AA' ? Z.bA : Z.bAa;
  const POP24 = Array.from({ length: 24 }, (_, i) => ({ g: i < 7 ? 'AA' : i < 21 ? 'Aa' : 'aa', x: (hash(i * 1.3) - .5) * 1000, y: (hash(i * 2.7 + 1) - .5) * 400 }));
  function jar(x, y, w, h, key) { boilSeed('jr' + key); paint(rrPts(x - w / 2, y - h / 2, w, h, 40), { wash: Z.jar, ink: PAL.ink, sw: 1.4 }); paint(rrPts(x - w / 2 - 12, y - h / 2 - 30, w + 24, 36, 10), { wash: Z.wood, ink: PAL.ink, sw: 1.1 }); }
  function jarFront(x, y, w, h, key) { boilSeed('jf' + key); paint(rrPts(x - w * .38, y - h * .4, w * .1, h * .7, w * .05), { wash: PAL.cream, washOp: 110, ink: null }); }
  function poolView(t) {                                                // L17–L18 opening: beetles, the population, their beads into the gene pool
    const a = L(17), b = L(18);
    cam([960, 540, 1], t, .4);
    ground(Z.teal, t, { key: 'pl', blob: Z.tealBlob, n: 5 });
    boilSeed('mdw'); paint(ellPts(720, 600, 640, 300, 36), { wash: Z.meadow, fill: Z.grass, fillOp: 60, tex: .6, ink: null });
    const out = seg(t, b + 4.8, b + 5.8);
    POP24.forEach((bt, i) => { const k = popIn(t, a + .5 + i * .05, .35), x = 720 + bt.x * .95 + 14 * wob(t, .15, i), y = 600 + bt.y * .95 + 10 * wob(t, .12, i * 2); if (k <= .02 || out >= 1) return;
      beetle(x, y, 1.35 * k * (1 - out), WING(bt.g), [bt.g[0], bt.g[1]], 'p' + i, { ang: .5 * wob(t, .1, i) }); });
    holdRing(720, 600, 640, 300, fade(t, a + 3.6, b + 4.6, .4), Z.gold, 'popR', 4);
    // the gene pool: every beetle's two beads float up into one jar
    const JX = 1500, JY = 400, JW = 300, JH = 380, jk = popIn(t, a + 7.6, .45);
    if (jk > .02) { push(); translate(JX, JY); scale(jk); translate(-JX, -JY); jar(JX, JY, JW, JH, 'gp'); pop(); }
    POP24.forEach((bt, i) => [0, 1].forEach(g => { const q = seg(t, a + 7.9 + i * .1 + g * .05, a + 8.9 + i * .1 + g * .05); if (q <= 0) return;
      const j = i * 2 + g, fin = [JX - 110 + (j % 8) * 31, JY + 150 - Math.floor(j / 8) * 31], st = [720 + bt.x * .95, 600 + bt.y * .95], p = q < 1 ? arcPt(st, fin, 220, ease(q)) : fin;
      boilSeed('pb' + j); paint(ellPts(p[0], p[1], 13, 13, 10), { wash: bt.g[g] === 'A' ? Z.beadA : Z.beada, ink: PAL.ink, sw: .6 }); ring(fin[0], fin[1], 16, 16, bt.g[g] === 'A' ? seg(t, b + 2.0 + j * .01, b + 3.0 + j * .01) : 0, Z.gold, 'pr' + j, 2); }));
    if (jk > .02) jarFront(JX, JY, JW, JH, 'gp');
    camEnd();
  }
  function gridView(t) {                                               // L18–L19: 100 beetles 30/60/10, then their 200 beads into a bar
    const b = L(18), c = L(19);
    cam([960, 540, 1], t, .4);
    ground(Z.teal, t, { key: 'gv', blob: Z.tealBlob, n: 5 });
    const GX = 420, GY = 150, GS = 80, shrink = ease(seg(t, c + .2, c + 1.0)), sc = lerp(1, .7, shrink), ox = lerp(0, -260, shrink), oy = lerp(0, -40, shrink);
    for (let i = 0; i < 100; i++) { const g = GT(i), k = popIn(t, b + 6.4 + (i % 10) * .03 + Math.floor(i / 10) * .07, .3); if (k <= .02) continue;
      const x = GX + ox + (i % 10) * GS * sc, y = GY + oy + Math.floor(i / 10) * GS * .82 * sc; beetle(x, y, .72 * k * sc, WING(g), [g[0], g[1]], 'g' + i, { legs: false }); }
    for (const [g, r0, r1, t0] of [['AA', 0, 2, b + 8.0], ['Aa', 3, 8, b + 10.0], ['aa', 9, 9, b + 12.0]]) holdBox(GX + ox + 4.5 * GS * sc, GY + oy + (r0 + r1) / 2 * GS * .82 * sc, 10 * GS * sc + 20, (r1 - r0 + 1) * GS * .82 * sc + 10, fade(t, t0, t0 + 2.2, .3), Z.gold, 'gb' + g, 3);
    // the bar: green A beads fill three fifths (60 + 60), brown a two fifths
    const BX = 720, BY = 860, BW = 860, BH = 76, bk = popIn(t, c + .6, .4);
    if (bk > .02) { boilSeed('bar'); paint(rrPts(BX, BY - BH / 2, BW * bk, BH, 30), { wash: Z.jar, ink: PAL.ink, sw: 1.3 });
      const g1 = ease(seg(t, c + 1.8, c + 3.0)) * .3 + ease(seg(t, c + 3.4, c + 4.6)) * .3, a1 = ease(seg(t, c + 5.0, c + 6.0)) * .4;
      if (g1 > .005) { boilSeed('barA'); paint(rrPts(BX + 8, BY - BH / 2 + 8, (BW - 16) * g1, BH - 16, 22), { wash: Z.beadA, ink: null }); }
      if (a1 > .005) { boilSeed('bara'); paint(rrPts(BX + 8 + (BW - 16) * .6, BY - BH / 2 + 8, (BW - 16) * a1, BH - 16, 22), { wash: Z.beada, ink: null }); }
      for (let q = 1; q < 10; q++) inkLine([[BX + BW * q / 10, BY - BH / 2 + 4], [BX + BW * q / 10, BY - BH / 2 + 18]], 1.4, PAL.ink, 'inkfine', 0);
      holdBox(BX + BW * .3, BY, BW * .6 + 16, BH + 22, fade(t, c + 6.0, c + 8.2, .3), Z.gold, 'bA', 4); holdBox(BX + BW * .8, BY, BW * .4 + 16, BH + 22, fade(t, c + 8.3, c + 10.4, .3), Z.gold, 'ba', 4);
      // beads fly from the grid to the bar
      for (let j = 0; j < 24; j++) { const q = seg(t, c + 1.8 + j * .12, c + 2.6 + j * .12); if (q <= 0 || q >= 1) continue; const gi = j < 12 ? j * 2 : 30 + (j - 12) * 5, g = j < 20 ? 'A' : 'a', st = [GX + ox + (gi % 10) * GS * sc, GY + oy + Math.floor(gi / 10) * GS * .82 * sc];
        const p = arcPt(st, [BX + 40 + (j < 20 ? j * 26 : 600 + (j - 20) * 80), BY], 160, ease(q)); boilSeed('fb' + j); paint(ellPts(p[0], p[1], 11, 11, 10), { wash: g === 'A' ? Z.beadA : Z.beada, ink: PAL.ink, sw: .6 }); } }
    camEnd();
  }
  // L20–L21: one in a hundred million, then nearly all
  function freqView(t) {
    const a = L(20), b = L(21);
    cam([900, 540, 1], t, .4);
    ground(Z.teal, t, { key: 'fv', blob: Z.tealBlob, n: 5 });
    const R0 = 11, n = 170, killK = (x) => { const tx = b + 1.4 + (x + 100) / 1500 * 2.2; return seg(t, tx, tx + .4); };
    const regrow = seg(t, b + 6.4, b + 9.6);
    crowd(700, 540, 640, 430, n, t, 'fv', { len: 46, w: 19, kind: i => i === R0 ? 'R' : 'S', pop: i => i === R0 ? 0 : killK(crowdPos(700, 540, 640, 430, n, i, t)[0]),
      show: i => i === R0 || t < b + 1.0 || killK(crowdPos(700, 540, 640, 430, n, i, t)[0]) < 1 });
    if (regrow > 0) crowd(700, 540, 640, 430, n, t, 'fr', { len: 46, w: 19, kind: () => 'R', show: i => i !== R0 && Math.sqrt((i + .5) / n) < regrow * 1.05 });
    const hp = crowdPos(700, 540, 640, 430, n, R0, t);
    holdRing(hp[0], hp[1], 44, 38, fade(t, a + 4.0, a + 9.6, .3) + fade(t, b + 4.0, b + 6.2, .3), Z.gold, 'fr0', 4);
    if (t > b + .2 && t < b + 4.0) for (let j = 0; j < 12; j++) pen(lerp(-120, 1700, seg(t, b + .4, b + 3.8)) - 40 * (j % 2), 80 + j * 82, .7, j + t, 'fw' + j);
    const gk = popIn(t, a + 6.4, .45), f = t < b + 10.1 ? .01 : lerp(.01, .96, ease(seg(t, b + 10.1, b + 13.2)));
    if (gk > .02) { push(); translate(1560, 860); scale(gk); translate(-1560, -860); gauge(1560, 860, 700, f, 'g20', { w: 84 }); pop(); }
    ring(1560, 860 - 84 * .3, 30, 30, seg(t, a + 7.0, a + 8.0), Z.gold, 'g20r', 4);
    camEnd();
  }
  // L22: generation after generation, one direction
  function genView(t) {
    const a = L(22);
    cam([960, 540, 1], t, .4);
    ground(Z.teal, t, { key: 'gn', blob: Z.tealBlob, n: 5 });
    const F = [.02, .22, .5, .76, .95];
    F.forEach((f, i) => { const k = popIn(t, a - .45 + i * .4, .4); if (k <= .02) return; const x = 360 + i * 270; push(); translate(x, 900); scale(k); translate(-x, -900); gauge(x, 900, 560, f, 'gn' + i, { w: 80 }); pop();
      ring(x, 900 - 280, 70, 300, seg(t, a + 9.4 + i * .3, a + 10.2 + i * .3), Z.gold, 'gp' + i, 3); });
    // dice sprinkle new variety into the first; then the arrow of selection
    dice(300, 180, 1, popIn(t, a + 5.4, .4) * (1 - seg(t, a + 11.4, a + 11.9)), 'g22', 2 * Math.sin(t * 3) * seg(t, a + 5.4, a + 7.0));
    for (let j = 0; j < 6; j++) { const q = seg(t, a + 5.9 + j * .15, a + 6.6 + j * .15); if (q > 0 && q < 1) { boilSeed('sb' + j); const p = arcPt([300, 220], [360 + (j % 2 ? 14 : -14), 860], 80, easeIn(q)); paint(ellPts(p[0], p[1], 13, 13, 10), { wash: j === 3 ? Z.gene : Z.rgene, ink: PAL.ink, sw: .6 }); } }
    const ak = seg(t, a + 7.3, a + 8.4); if (ak > .02) { arrow(360, 260, lerp(360, 1500, ease(ak)), lerp(260, 150, ease(ak)), 1, Z.gold, 'g22a', 22); }
    camEnd();
  }
  function shotD(t, lt, dur) {
    setT(t);
    const b = L(18), c = L(19), d = L(20), g = L(22);
    if (t < b + 5.6) poolView(t);
    else if (t < d - .7) gridView(t);
    else if (t < g - .7) freqView(t);
    else genView(t);
    flash(near(t, b + 5.6, .15) + near(t, d - .7, .15) + near(t, g - .7, .15), PAL.cream);
    host(1760, 985, 30, t, [[R1_END, 'calm', { lookX: -1, lookY: -.5 }], [L(17, 3.6), 'happy', { lookX: -1, lookY: -.4 }], [L(17, 8.0), 'wow', { lookX: -.4, lookY: -.8 }],
      [b + .5, 'calm', { lookX: -1, lookY: -.6 }], [b + 8.2, 'calm', { lookX: -1, lookY: -.5 }], [b + 12.2, 'wow', { lookX: -1, lookY: -.3 }], [c + 2.0, 'calm', { lookX: -1, lookY: -.2 }], [c + 6.2, 'idea', { lookX: -1, lookY: -.2 }],
      [d + .5, 'calm', { lookX: -1, lookY: -.5 }], [d + 6.6, 'wow', { lookX: -.3, lookY: -.3 }], [L(21, 1.6), 'worried', { lookX: -1, lookY: -.5 }], [L(21, 4.4), 'wow', { lookX: -1, lookY: -.5 }], [L(21, 10.6), 'excited', { lookX: -.2, lookY: -.5 }],
      [g + .5, 'calm', { lookX: -1, lookY: -.5 }], [g + 7.6, 'smug', { lookX: -1, lookY: -.6 }]], {}, 'pD');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.teal, Z.beadA]);
    if (t > D_END - .3) brushWipe((t - (D_END - .3)) / .6, [Z.sand, Z.agar]);
  }

  // ================================ E: the textbook practical (D_END – E_END) ================================
  const DISC4 = [[-.45, -.4], [.45, -.4], [-.45, .42], [.45, .42]];
  function paperDisc(x, y, r, k, key) { if (k <= .02) return; const q = backOut(k) * r; boilSeed('pd' + key); paint(ellPts(x + 3, y + 4, q, q, 16), { wash: PAL.ink, washOp: 40, ink: null }); paint(ellPts(x, y, q, q, 16), { wash: PAL.cream, fill: Z.drugLt, fillOp: 120, ink: PAL.ink, sw: .8 }); }
  // one practical plate: dish, a lawn of sage dots (coral near the halos as resistance builds), four drug discs, their halos
  function practPlate(x, y, r, o = {}) {
    const key = o.key || 'p', sweep = o.sweep ?? 1, H = (o.halo || 0) * r, res = o.res || 0, dk = o.discK || [1, 1, 1, 1];
    dish(x, y, r, 'pp' + key);
    const DC = DISC4.map(([dx, dy]) => [x + dx * r, y + dy * r]);
    if (sweep > .6) { boilSeed('ppw' + key); paint(ellPts(x, y, r * .95, r * .95, 40), { wash: mixCol(Z.lawn, Z.S, .5), washOp: 150 * seg(sweep, .6, 1), ink: null }); }
    if (H > 1) DC.forEach((d, j) => { boilSeed('pph' + key + j); paint(ellPts(d[0], d[1], H, H, 28), { wash: Z.agar, ink: mixCol(Z.agarDk, PAL.ink, .25), sw: .5 }); });
    if (sweep > 0) { const n = o.n ?? 360, dr = r * .028, sx = x - r + 2 * r * sweep;
      for (let i = 0; i < n; i++) { const an = i * 2.39996, rr = Math.sqrt((i + .5) / n) * r * .93, px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr;
        if (px > sx || (o.cull && !inView(px, py, 20))) continue;
        let dm = 1e9; for (const d of DC) dm = Math.min(dm, Math.hypot(px - d[0], py - d[1])); if (dm < H + dr * .6) continue;
        const coral = res > 0 && dm < H + r * .17 && hash(i * 1.7 + 3) < res;
        boilSeed('ppd' + key + i); paint(ellPts(px, py, dr, dr * .9, 8), { wash: coral ? Z.R : Z.SDk, washOp: coral ? 255 : 150, ink: null }); }
      if (sweep < 1) { const hh = Math.sqrt(Math.max(0, r * r - (sx - x) ** 2)); inkLine([[sx, y - hh * .92], [sx, y + hh * .92]], 6, Z.glassDk, 'ink', 0); inkLine([[sx, y - hh * .92], [sx + 50, y - hh - 140]], 5, Z.glassDk, 'ink', 0); } }
    DC.forEach((d, j) => paperDisc(d[0], d[1], r * .075, dk[j], key + j));
    return DC;
  }
  const PRX = [300, 700, 1100, 1500], PRY = 430, PRR = 150, PH = [.3, .22, .145, .075], PRES = [0, .35, .65, .95];
  function shotE(t, lt, dur) {
    setT(t);
    const a = L(23), b = L(24), c = L(25), TP = [b + 3.6, b + 5.0, b + 6.4];
    const d2 = [PRX[2] + DISC4[0][0] * PRR, PRY + DISC4[0][1] * PRR], cr = seg(t, c + 1.4, c + 4.6);
    cam(camK(t, [[D_END, [960, 520, 1]], [c + .2, [960, 520, 1]], [c + 1.3, [d2[0] + 30, d2[1] + 10, 3.2]], [c + 4.6, [d2[0] + 30, d2[1] + 10, 3.2]], [c + 5.4, [960, 520, 1]]]), t, .4);
    ground(Z.sand, t, { key: 'pe', blob: Z.sandBlob, n: 6 });
    // the first plate: spread, discs, a night, halos; then it shrinks into the first of a row
    const sh = ease(seg(t, b + 2.4, b + 3.2)), k0 = popIn(t, a + .4, .45) * lerp(1, PRR / 330, sh), x0 = lerp(880, PRX[0], sh), y0 = lerp(500, PRY, sh);
    if (k0 > .02) { push(); translate(x0, y0); scale(k0); translate(-880, -500);
      practPlate(880, 500, 330, { key: 'p0', sweep: seg(t, a + 3.1, a + 5.3), halo: PH[0] * ease(seg(t, a + 9.6, a + 11.8)), discK: [0, 1, 2, 3].map(j => seg(t, a + 5.7 + j * .5, a + 6.1 + j * .5)) });
      if (t < b) ring(880 + DISC4[0][0] * 330, 500 + DISC4[0][1] * 330, 112, 112, seg(t, a + 11.9, a + 13.2), Z.gold, 'e23', 4);
      pop(); }
    for (let i = 1; i < 4; i++) { const k = popIn(t, TP[i - 1], .4); if (k <= .02) continue; const x = PRX[i], late = i >= 2 ? .3 * ease(cr) * (i === 2 ? 1 : .6) : 0;
      push(); translate(x, PRY); scale(k); translate(-x, -PRY);
      practPlate(x, PRY, PRR, { key: 'p' + i, halo: PH[i] * ease(seg(t, TP[i - 1] + .4, TP[i - 1] + 1.2)) * (1 - late), res: PRES[i] + late, cull: true }); pop();
      arrow(PRX[i - 1] + PRR + 14, PRY, x - PRR - 14, PRY, seg(t, TP[i - 1] - .5, TP[i - 1]), Z.gold, 'pa' + i, 9); }
    for (let i = 0; i < 4; i++) { const hx = PRX[i] + DISC4[0][0] * PRR, hy = PRY + DISC4[0][1] * PRR; ring(hx, hy, PH[i] * PRR + 12, PH[i] * PRR + 12, seg(t, b + 8.6 + i * .35, b + 9.6 + i * .35), Z.gold, 'e24' + i, 3); }
    // the push-in: coral colonies creep up towards the disc
    if (cr > 0) for (let j = 0; j < 9; j++) { const an = j / 9 * TAU + .2, rr = PH[2] * PRR * (1 - .3 * ease(cr)) + 3 - 6 * ease(clamp(cr * 1.4 - hash(j) * .4)), cq = 4.2 * ease(clamp(cr * 2 - hash(j + 4) * .6)); if (cq < .5) continue; boilSeed('cr' + j); paint(ellPts(d2[0] + Math.cos(an) * rr, d2[1] + Math.sin(an) * rr, cq, cq * .92, 12), { wash: Z.R, fill: Z.RDk, fillOp: 60, ink: mixCol(Z.RDk, PAL.ink, .3), sw: .35 }); }
    // the loop: picks at the halo's edge, then carries plate to plate
    if (t > b + .3 && t < b + 7.4) {
      const e0 = [x0 - 79.2 * k0 / (PRR / 330) * (PRR / 330), y0 - 62.7 * k0];
      let p = lerp2([1400, 120], [x0 - 79.2 * k0, y0 - 62.7 * k0], ease(seg(t, b + .3, b + 1.2)));
      for (let i = 1; i < 4; i++) { const q = ease(seg(t, TP[i - 1] - .7, TP[i - 1] - .1)); if (q > 0) p = lerp2(i === 1 ? [x0 - 79.2 * k0, y0 - 62.7 * k0] : [PRX[i - 1] - 30, PRY + 20], [PRX[i] - 30, PRY + 20], q); }
      p = lerp2(p, [1900, 100], ease(seg(t, b + 6.9, b + 7.4)));
      const dip = 14 * (Math.sin(Math.PI * seg(t, b + 1.3, b + 2.1)) + TP.reduce((m, tp) => m + Math.sin(Math.PI * seg(t, tp - .1, tp + .4)), 0));
      loop([p[0], p[1] - 116 + dip], -.1, 'lp24');
    }
    // the night the plate grows
    const nk = fade(t, a + 8.0, a + 9.6, .4);
    if (nk > .02) { boilSeed('ngt'); paint(viewRect(80), { wash: Z.night, washOp: 150 * nk, ink: null }); const mp = arcPt([160, 300], [1760, 300], 180, seg(t, a + 8.0, a + 9.6)); boilSeed('mn'); paint(ellPts(mp[0], mp[1], 46, 46, 20), { wash: Z.moon, ink: PAL.ink, sw: 1 }); }
    // the gauges: the resistance gene's frequency, plate by plate
    for (let i = 0; i < 4; i++) { const k = popIn(t, c + 5.2 + i * .15, .4); if (k <= .02) continue; const x = PRX[i]; push(); translate(x, 990); scale(k); translate(-x, -990);
      gauge(x, 990, 300, [.03, .3, .6, .9][i] * ease(seg(t, c + 5.6 + i * .6, c + 6.6 + i * .6)) + .01, 'eg' + i, { w: 56 }); pop(); }
    camEnd();
    host(1760, 985, 30, t, [[D_END, 'calm', { lookX: -1, lookY: -.5 }], [a + 3.2, 'calm', { lookX: -1, lookY: -.4 }], [a + 9.8, 'wow', { lookX: -1, lookY: -.5 }], [b + .6, 'calm', { lookX: -1, lookY: -.5 }], [b + 8.8, 'idea', { lookX: -1, lookY: -.4 }],
      [c + 1.4, 'wow', { lookX: -1, lookY: -.5 }], [c + 5.6, 'worried', { lookX: -1, lookY: -.3 }]], {}, 'pE');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.sand, Z.agar]);
    if (t > E_END - .3) brushWipe((t - (E_END - .3)) / .6, [Z.room, Z.virus]);
  }

  // ================================ F: why it keeps getting worse (E_END – F_END) ================================
  function virus(x, y, r, k, key) { if (k <= .02) return; const q = backOut(k) * r; boilSeed('vr' + key);
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + TT * .3, c = Math.cos(an), s = Math.sin(an);
      inkLine([[x + c * q * .9, y + s * q * .9], [x + c * q * 1.32, y + s * q * 1.32]], 2.4, Z.virusDk, 'ink', 0);
      paint(ellPts(x + c * q * 1.4, y + s * q * 1.4, q * .14, q * .14, 8), { wash: Z.virus, ink: PAL.ink, sw: .6 }); }
    paint(ellPts(x, y, q, q, 24), { wash: Z.virus, fill: Z.virusDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1 }); }
  function plasmid(x, y, r, key, k = 1) { if (k <= .02) return; const q = backOut(k) * r, P = ellPts(x, y, q, q * .8, 20); boilSeed('pm' + key);
    inkLine(P.concat([P[0]]), Math.max(2.4, q * .3), PAL.ink, 'ink', .4); inkLine(P.concat([P[0]]), Math.max(1.6, q * .2), Z.gold, 'ink', .4); }
  function grapes(x, y, s, tint, key, face) { boilSeed('gr' + key); const col = mixCol(mixCol(Z.lact, PAL.cream, .35), Z.R, tint * .45);
    [[0, 0], [-1, -.2], [1, -.3], [-.5, -1], [.55, -1.05], [-.4, .9], [.6, .8]].forEach(([dx, dy]) => paint(ellPts(x + dx * 52 * s, y + dy * 48 * s, 40 * s, 40 * s, 16), { wash: col, ink: PAL.ink, sw: 1 }));
    if (face) bactFace(x, y + 4 * s, 70 * s, face, key); }
  function sieveMini(x, y, r, cells, t0, shakeT, t, key, sc = 1) {       // a sieve holding a few cells; at shakeT it shakes and the sage ones fall through
    const sp = sieve(x, y, r, pulseK(t, shakeT, 1.4), key, { later: true }), dx = sp[0] - x, dy = sp[1] - y;
    cells.forEach((c, i) => { const land = seg(t, t0 + i * .06, t0 + .45 + i * .06); if (land <= 0) return;
      const tx = x + c.x * r, ty = y + c.y * r * .34 - 14 * sc, fall = !c.res ? easeIn(seg(t, shakeT + .5 + i * .04, shakeT + 1.2 + i * .04)) : 0; if (fall >= 1) return;
      const p = arcPt([x + c.x * 60, y - 360], [tx, ty], 80, easeIn(land)), on = land >= 1 && fall <= 0;
      bact(p[0] + (on ? dx : 0), p[1] + fall * 300 + (on ? dy : 0), 66 * sc, 26 * sc, c.ang + fall * 2, c.res ? 'R' : 'S', key + i, { sw: .65, pop: c.res ? 0 : seg(t, shakeT + 1.0 + i * .04, shakeT + 1.4 + i * .04) }); });
    sp.front();
  }
  const SVS = sieveCells(18, 21), SVF1 = sieveCells(10, 31), SVF2 = sieveCells(10, 37);
  function sickView(t) {                                                // L26
    const a = L(26);
    cam([960, 540, 1], t, .4);
    if (t < a + 4.5) {                                                  // every course is one pass of the sieve
      ground(Z.meadow, t, { key: 'sk0', blob: Z.meadowBlob, n: 5 });
      sieveMini(940, 620, 360, SVS, E_END + .3, a + 1.8, t, 'sk', 1.25);
      pill(940, lerp(150, 220, seg(t, a + 1.0, a + 1.7)), 1.6 * popIn(t, a + 1.0, .4), .3, 'skp');
      camEnd(); return;
    }
    ground(Z.room, t, { key: 'sk', blob: Z.roomBlob, n: 5 });
    boilSeed('skw'); paint(rrPts(1180, 110, 420, 320, 12), { wash: '#9FA8B2', fill: '#86909B', fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.4 });
    for (let j = 0; j < 10; j++) { const yy = 130 + frac(t * .9 + hash(j)) * 270, xx = 1200 + hash(j + 3) * 380; inkLine([[xx, yy], [xx - 8, yy + 26]], 1.6, PAL.cream, 'inkfine', 0); }
    inkLine([[1390, 110], [1390, 430]], 6, Z.woodDk, 'ink', 0); inkLine([[1180, 270], [1600, 270]], 6, Z.woodDk, 'ink', 0);
    boilSeed('skb'); paint(rrPts(220, 500, 76, 440, 22), { wash: Z.bed, fill: Z.bedDk, fillOp: 60, ink: PAL.ink, sw: 1.3 });
    paint(rrPts(230, 800, 840, 110, 20), { wash: Z.bedDk, ink: PAL.ink, sw: 1.2 }); paint(rrPts(300, 650, 240, 100, 44), { wash: PAL.cream, ink: PAL.ink, sw: 1 });
    const mood = K.act(t, [[a + 4, 'sad', { lookX: 1, lookY: -.5 }], [a + 7.4, 'sad', { lookX: 1, lookY: -.6 }], [a + 9.2, 'worried', { lookX: 1, lookY: 0 }], [a + 11.4, 'sad', { lookX: 1, lookY: .1 }]]);
    pip(600, 830, 54, { ...mood, key: 'skP', noShadow: true });
    boilSeed('sks'); paint([[400, 760], [1060, 740], [1080, 900], [380, 910]], { wash: Z.sheet, fill: mixCol(Z.sheet, PAL.ink, .15), fillOp: 50, tex: .5, ink: PAL.ink, sw: 1.2, curv: .4 });
    for (let v = 0; v < 3; v++) virus(860 + v * 130 + 30 * wob(t, .2, v), 330 + v * 70 + 24 * wob(t, .17, v + 2), 40 - v * 6, popIn(t, a + 4.8 + v * .3, .4), 'v' + v);
    const pq = seg(t, a + 7.2, a + 8.5); if (pq > 0 && pq < 1) pill(lerp(1750, 560, pq), 260 + 70 * Math.sin(pq * 3), 1.4, .2 + pq, 'skpl');
    K.cross(990, 410, 140, seg(t, a + 8.4, a + 8.8) * (1 - seg(t, a + 10.4, a + 10.8)), 'x26');
    const bk = popIn(t, a + 9.2, .45);
    if (bk > .02) { const bx = 1380, by = 660, r = 280 * bk; boilSeed('skin'); paint(ellPts(bx, by, r + 10, r + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 }); paint(ellPts(bx, by, r, r, 36), { wash: Z.tissue, ink: null });
      inkLine([[700, 790], [bx - r * .92, by + r * .3]], 1.6, PAL.ink, 'inkfine', 0);
      if (bk > .8) { for (let i = 0; i < 26; i++) { const p = crowdPos(bx, by, 220, 210, 26, i, t), res = i === 5 || i === 14 || i === 21, kx = a + 9.9 + (p[0] - (bx - 220)) / 440 * 1.6;
          bact(p[0], p[1], 66, 27, hash(i * 3.1) * Math.PI, res ? 'R' : 'S', 'sb' + i, { pop: res ? 0 : seg(t, kx, kx + .4), sw: .6, plain: true }); }
        if (t > a + 9.8 && t < a + 11.6) { const wx = lerp(bx - 250, bx + 250, seg(t, a + 9.8, a + 11.6)); for (let j = 0; j < 5; j++) pen(wx - 20 * (j % 2), by - 160 + j * 80, .6, j + t, 'sw' + j); } } }
    camEnd();
  }
  function farmView(t) {                                                // L27
    const a = L(27), TX = 520, TY = 600, BX = 1300, BY = 470;
    cam([960, 540, 1], t, .4);
    ground(Z.farm, t, { key: 'fm', blob: Z.farmBlob, n: 5 });
    boilSeed('fmt'); for (const sd of [-1, 1]) inkLine([[TX + sd * 200, TY + 60], [TX + sd * 232, TY + 150]], 9, Z.troughDk, 'ink', 0);
    paint([[TX - 260, TY - 70], [TX + 260, TY - 70], [TX + 220, TY + 70], [TX - 220, TY + 70]], { wash: Z.trough, fill: Z.troughDk, fillOp: 60, tex: .6, ink: PAL.ink, sw: 1.4 });
    paint(ribbon([[TX - 240, TY - 70], [TX, TY - 96], [TX + 240, TY - 70]], 26, 26), { wash: Z.feed, ink: PAL.ink, sw: 1, curv: .5 });
    for (let j = 0; j < 22; j++) { if (seg(t, a + 1.2, a + 3.8) * 22 <= j) continue; boilSeed('fsd' + j); paint(ellPts(TX - 220 + hash(j * 1.3) * 440, TY - 92 + 16 * hash(j * 2.7), 6, 5, 8), { wash: Z.drug, ink: null }); }
    const sk = popIn(t, a + .2, .4) * (1 - ease(seg(t, a + 4.1, a + 4.6))), tilt = ease(seg(t, a + .6, a + 1.2)) * (1 - ease(seg(t, a + 3.6, a + 4.1)));
    if (sk > .02) { push(); translate(TX + 60, TY - 330); rotate(-.9 * tilt); scale(sk); boilSeed('fms'); paint([[-90, -70], [70, -70], [95, 55], [-115, 55]], { wash: '#C8B79A', fill: '#A8977A', fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.3 }); paint(rrPts(-60, -30, 80, 40, 10), { wash: Z.drugLt, ink: PAL.ink, sw: .8 }); pop(); }
    if (t > a + .9 && t < a + 4.0) for (let j = 0; j < 24; j++) { const q = frac((t - a) * 1.4 + hash(j * 2.1)); boilSeed('fsp' + j); paint(ellPts(TX - 30 + 60 * hash(j + 5), lerp(TY - 290, TY - 90, q), 6, 6, 8), { wash: Z.drug, ink: null }); }
    const bk = popIn(t, a + 4.2, .45), pa = ease(seg(t, a + 6.9, a + 7.6));
    if (bk > .02) { push(); translate(BX + 170 * pa, BY + 40 * pa); rotate(.25 * pa); scale(bk); boilSeed('fmb');
      paint(rrPts(-200, -120, 400, 240, 20), { wash: '#D9DDE2', fill: '#B9BEC6', fillOp: 50, tex: .5, ink: PAL.ink, sw: 1.3 });
      for (let i = 0; i < 10; i++) { const cx = -150 + (i % 5) * 75, cy = i < 5 ? -50 : 50, taken = (i % 5) < 2 || (i === 7 && t > a + 5.6);
        boilSeed('fbb' + i); paint(ellPts(cx, cy, 31, 23, 14), { wash: taken ? '#C4C8CE' : PAL.cream, ink: PAL.ink, sw: .9 });
        if (!taken) pill(cx, cy, .5, 0, 'bp' + i); else inkLine([[cx - 18, cy - 6], [cx - 2, cy + 8], [cx + 16, cy - 8]], 1.6, PAL.ink, 'inkfine', .3); }
      pop(); }
    if (t > a + 7.0) { sieveMini(TX, 925, 170, SVF1, a + 7.0, a + 7.9, t, 'fs1', .85); sieveMini(BX, 925, 170, SVF2, a + 7.6, a + 8.9, t, 'fs2', .85); }
    camEnd();
  }
  const SPREAD = [[200, 200], [640, 190], [1120, 210], [1620, 260], [210, 870], [700, 880], [1180, 900], [1530, 800]];
  function plasmidView(t) {                                             // L28
    const a = L(28), D = [470, 520], Rr = [940, 560], G = [1420, 520];
    cam([960, 540, 1], t, .4);
    ground(Z.tissue, t, { key: 'pq', blob: Z.tissueBlob, n: 5 });
    SPREAD.forEach((p, i) => { const g = seg(t, a + 9.9 + i * .18, a + 10.4 + i * .18), ang = hash(i * 4.1) * Math.PI;
      if (i % 3 === 1) grapes(p[0], p[1], .55, g, 'sg' + i); else bact(p[0], p[1], 130, 54, ang, 'S', 'sp' + i, { tint: g, sw: .8 });
      plasmid(p[0] + 8, p[1] + 6, 14, 'spr' + i, g); if (g > 0 && g < 1) K.sparkle(p[0], p[1] - 40, 26, g, Z.gold2); });
    const br1 = seg(t, a + 4.5, a + 5.0), tr1 = ease(seg(t, a + 5.0, a + 5.8)), tn1 = seg(t, a + 5.8, a + 6.4), br2 = seg(t, a + 6.6, a + 7.0), tr2 = ease(seg(t, a + 7.0, a + 8.0)), tn2 = seg(t, a + 8.0, a + 8.6);
    if (br1 > 0) { const p0 = [D[0] + 170, D[1] - 10], p1 = [Rr[0] - 150, Rr[1] - 10]; boilSeed('pb1'); paint(ribbon([p0, lerp2(p0, p1, br1)], 22, 22), { wash: Z.RLt, ink: PAL.ink, sw: 1 }); }
    if (br2 > 0) { const p0 = [Rr[0] + 150, Rr[1] - 10], p1 = [G[0] - 95, G[1]]; boilSeed('pb2'); paint(ribbon([p0, lerp2(p0, p1, br2)], 20, 20), { wash: Z.RLt, ink: PAL.ink, sw: 1 }); }
    bact(D[0], D[1], 360, 150, -.06, 'R', 'pqD', { face: 'smug', lookX: 1, bead: false });
    plasmid(D[0] - 40, D[1] + 32, 30, 'pd', popIn(t, a + 2.5, .4));
    holdRing(D[0] - 40, D[1] + 32, 54, 48, fade(t, a + 2.7, a + 4.6, .3), Z.gold, 'pqr', 3);
    bact(Rr[0], Rr[1], 320, 132, .05, 'S', 'pqR', { face: tn1 > .5 ? 'happy' : 'wow', lookX: -1, tint: tn1, bead: false });
    if (tr1 > 0) { const p = lerp2([D[0] + 120, D[1] - 10], [Rr[0] - 30, Rr[1] + 30], tr1); plasmid(p[0], p[1], 26, 'pc1'); }
    grapes(G[0], G[1], 1.1, tn2, 'pqG', tn2 > .5 ? 'happy' : 'calm');
    if (tr2 > 0) { const p = lerp2([Rr[0] + 110, Rr[1]], [G[0] + 10, G[1] + 46], tr2); plasmid(p[0], p[1], 24, 'pc2'); }
    ring(G[0], G[1], 150, 150, seg(t, a + 8.4, a + 9.6), Z.gold, 'pqg', 4);
    camEnd();
  }
  function raceView(t) {                                                // L29
    const a = L(29);
    cam([960, 540, 1], t, .4);
    ground(Z.race, t, { key: 'rc', blob: Z.raceBlob, n: 5 });
    for (const y of [220, 520, 820]) inkLine([[60, y], [1460, y]], 3, Z.track, 'ink', .1);
    const gS = ease(seg(t, a + 2.8, a + 6.9)), rainK = seg(t, a + 10.8, a + 12.0);
    for (const [n, kind, y] of [[gS * 15, 'S', 370], [gS * 7, 'R', 670]]) for (let j = 0; j < 16; j++) {
      const k = j ? clamp((n - j + 1) * 2) : 1; if (k <= .02) continue; const x = 150 + (j % 8) * 160, yy = y + (j < 8 ? -62 : 62), sz = backOut(k);
      const pop = kind === 'S' ? seg(t, a + 11.6 + j * .04, a + 12.0 + j * .04) : 0;
      bact(x + 5 * wob(t, .2, j), yy, 120 * sz, 48 * sz, .15 * wob(t, .1, j + y), kind, 'rc' + kind + j, { pop, sw: .8, face: j === 0 ? (kind === 'S' ? 'happy' : t > a + 11.8 ? 'smug' : 'worried') : null }); }
    if (rainK > 0 && rainK < 1) for (let j = 0; j < 16; j++) drop(120 + j * 85, lerp(120, 820, frac(rainK * 2 + hash(j))), 1.2, 'rr' + j);
    const f = t < a + 12.2 ? lerp(.8, .62, ease(seg(t, a + 4.6, a + 7.0))) : lerp(.62, .96, ease(seg(t, a + 12.2, a + 13.0)));
    gauge(1590, 900, 620, f, 'rcg', { w: 74 });
    camEnd();
  }
  function drugShape(kind, x, y, s, key, ang = 0) { if (s <= .02) return;
    if (kind === 0) return pill(x, y, s, ang, key);
    boilSeed('dsh' + key); push(); translate(x, y); rotate(ang); scale(s);
    if (kind === 1) { paint(ellPts(0, 0, 40, 40, 22), { wash: Z.drugLt, ink: PAL.ink, sw: 1.1 }); inkLine([[-28, 0], [28, 0]], 2.4, Z.drugDk, 'ink', 0); }
    else { paint([[0, -44], [40, 0], [0, 44], [-40, 0]], { wash: Z.drug, ink: PAL.ink, sw: 1.1, curv: .3 }); paint(ellPts(-8, -12, 9, 5, 10), { wash: PAL.cream, washOp: 140, ink: null }); }
    pop(); }
  function armsView(t) {                                                // L30
    const a = L(30), PS = [a + .3, a + 2.2, a + 4.3], SH = [a + 1.4, a + 3.4, a + 5.4], bx = 1180, by = 380;
    cam([960, 540, 1], t, .4);
    ground(Z.dusk, t, { key: 'am', blob: Z.duskBlob, n: 5 });
    for (let i = 0; i < 3; i++) { const k = seg(t, SH[i], SH[i] + .5); if (k <= 0) continue; boilSeed('sh' + i); const r = 190 + i * 36, P = [];
      for (let q = 0; q <= 16; q++) { const an = Math.PI - 1.0 + q / 16 * 2.0; P.push([bx + Math.cos(an) * r, by + Math.sin(an) * r * .9]); }
      inkLine(P, 14 * backOut(k), [Z.gold, Z.lact, Z.enz][i], 'ink', .2); }
    bact(bx, by, 300, 124, 0, 'R', 'amb', { face: t > SH[0] + .3 ? 'smug' : 'worried', lookX: -1 });
    const cur = PS.filter(x => t > x).length - 1;
    if (cur >= 0 && t < a + 6.4) { const t0 = PS[cur], k = popIn(t, t0, .35), fly = seg(t, t0 + .4, SH[cur] - .05), bo = seg(t, SH[cur], SH[cur] + .7), hit = bx - 200 - cur * 36;
      const x = fly < 1 ? lerp(420, hit, easeIn(fly)) : lerp(hit, 720, ease(bo)), y = by + (fly < 1 ? 0 : -90 * Math.sin(Math.PI * bo));
      drugShape(cur, x, y, 1.4 * k * (1 - seg(t, SH[cur] + .9, SH[cur] + 1.2) * (cur < 2 ? 1 : 0)), 'ds' + cur, bo * 3); }
    const TLy = 880, tk = ease(seg(t, a + 6.6, a + 7.4)), tx = lerp(140, 1480, tk);
    if (tk > 0) { inkLine([[140, TLy], [tx, TLy]], 5, PAL.cream, 'ink', 0); for (let d = 0; d < 7; d++) { const x = 220 + d * 205; if (x < tx) inkLine([[x, TLy - 14], [x, TLy + 14]], 3, PAL.cream, 'ink', 0); } }
    [4, 3, 3, 2, 1, 0, 0].forEach((n, d) => { const x = 220 + d * 205, t0 = a + 7.2 + d * .5;
      for (let j = 0; j < n; j++) drugShape((d + j) % 3, x, TLy - 62 - j * 70, .78 * popIn(t, t0 + j * .12, .3), 'tl' + d + '_' + j, 0);
      if (!n && t > t0) { const P = ellPts(x, TLy - 62, 34, 34, 20); dashPath(P.concat([P[0]]), seg(t, t0, t0 + .5), mixCol(PAL.cream, Z.dusk, .3), 'tq' + d, 2.4); } });
    camEnd();
  }
  function shotF(t, lt, dur) {
    setT(t);
    const a = L(26), b = L(27), c = L(28), d = L(29), e = L(30);
    if (t < b - .6) sickView(t); else if (t < c - .6) farmView(t); else if (t < d - .6) plasmidView(t); else if (t < e - .6) raceView(t); else armsView(t);
    flash(Math.max(near(t, a + 4.5, .15), near(t, b - .6, .15), near(t, c - .6, .15), near(t, d - .6, .15), near(t, e - .6, .15)) * 1.05, PAL.cream);
    if (t < a + 4.5 || t > b - .6) host(1760, 985, 30, t, [[E_END, 'calm', { lookX: -1, lookY: -.5 }], [a + 2.2, 'deadpan'], [b - .6, 'calm', { lookX: -1, lookY: -.5 }], [b + 1.6, 'angry', { lookX: -1, lookY: -.5 }], [b + 5.0, 'worried', { lookX: -1, lookY: -.5 }], [b + 8.2, 'angry', { lookX: -1, lookY: -.2 }],
      [c + .5, 'calm', { lookX: -1, lookY: -.5 }], [c + 5.2, 'wow', { lookX: -1, lookY: -.5 }], [c + 8.6, 'shock', { lookX: -1, lookY: -.5 }], [d + .5, 'calm', { lookX: -1, lookY: -.5 }], [d + 7.4, 'laugh'], [d + 9.4, 'calm', { lookX: -1, lookY: -.5 }], [d + 12.4, 'wow', { lookX: -1, lookY: -.4 }],
      [e + .5, 'calm', { lookX: -1, lookY: -.6 }], [e + 6.2, 'worried', { lookX: -1, lookY: -.3 }], [e + 10.0, 'sad', { lookX: -1, lookY: -.2 }]], {}, 'pF');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.room, Z.virus]);
    if (t > F_END - .3) brushWipe((t - (F_END - .3)) / .6, [Z.recap, Z.gold2]);
  }

  // ================================ R2: recap (F_END – R2_END) ================================
  const RC2 = sieveCells(14, 17);
  function shotR2(t, lt, dur) {
    setT(t);
    const a = L(31), SX = 640, SY = 560, SR = 230;
    cam([960, 520, 1], t, .4);
    ground(Z.recap, t, { key: 'R2', blob: Z.recapBlob, n: 5 });
    const sk = popIn(t, a - .3, .45);
    if (sk > .02) { push(); translate(SX, SY); scale(sk); translate(-SX, -SY); sieveMini(SX, SY, SR, RC2, a + 4.4, a + 5.6, t, 'r2s', .9); pop(); }
    dice(230, 300, 1.1, popIn(t, a + 3.9, .4), 'r2', 3 * (1 - ease(seg(t, a + 3.9, a + 4.9))));
    arrow(320, 340, 450, 420, seg(t, a + 4.1, a + 4.6), Z.gold, 'r2a', 12);
    arrow(905, 560, 1025, 560, seg(t, a + 6.7, a + 7.1), Z.gold, 'r2b', 12);
    const gk = popIn(t, a + 6.9, .4); if (gk > .02) { push(); translate(1120, 840); scale(gk); translate(-1120, -840); gauge(1120, 840, 600, .02 + .9 * ease(seg(t, a + 7.2, a + 9.2)), 'r2g', { w: 84 }); pop(); }
    arrow(1210, 540, 1330, 540, seg(t, a + 9.3, a + 9.7), Z.gold, 'r2c', 12);
    pill(1480, 540, 2.1 * popIn(t, a + 9.4, .4), -.4, 'r2p', { fade: seg(t, a + 9.9, a + 11.2) });
    holdRing(1120, 540, 100, 340, fade(t, a + 11.3, R2_END + .4, .3), Z.gold, 'r2h', 4);
    camEnd();
    host(1760, 985, 30, t, [[F_END, 'calm', { lookX: -1, lookY: -.5 }], [a + 5.6, 'calm', { lookX: -1, lookY: -.3 }], [a + 9.4, 'smug', { lookX: -1, lookY: -.4 }], [a + 11.4, 'happy', { lookX: -1, lookY: -.5 }]], {}, 'pR2');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.recap, Z.gold2]);
    if (t > R2_END - .3) brushWipe((t - (R2_END - .3)) / .6, [Z.eve, Z.gold2]);
  }

  // ================================ G: Pip's room, evening (R2_END – end) ================================
  function pillBox(x, y, open, key) { for (let i = 0; i < 7; i++) { const cx = x + i * 62; boilSeed('pbx' + key + i); paint(rrPts(cx, y - 52, 58, 52, 8), { wash: Z.drugLt, fill: Z.drug, fillOp: 40, ink: PAL.ink, sw: 1 });
      if (i === 0 && open > 0) { paint(rrPts(cx - 4, y - 52 - 50 * open, 66, 16, 6), { wash: Z.drug, ink: PAL.ink, sw: 1 }); }
      else paint(rrPts(cx - 4, y - 58, 66, 16, 6), { wash: Z.drug, ink: PAL.ink, sw: 1 }); } }
  function shotG(t, lt, dur) {
    setT(t);
    const a = L(32), px = 700, TB = 905, u = 50;
    camBegin(920 + 5 * wob(t, .05), 650, 1.28);
    ground(Z.eve, t, { key: 'G', blob: Z.eveBlob, n: 5 });
    boilSeed('gw'); paint(rrPts(1180, 250, 380, 300, 14), { wash: mixCol(Z.eve, Z.gold2, .45), fill: Z.gold2, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.4 });
    paint(ellPts(1470, 500, 40, 40, 18), { wash: Z.sun, ink: null });
    inkLine([[1370, 250], [1370, 550]], 6, Z.woodDk, 'ink', 0); inkLine([[1180, 400], [1560, 400]], 6, Z.woodDk, 'ink', 0);
    boilSeed('gt'); paint(rectPts(-100, TB, W + 200, 400), { wash: Z.table, fill: Z.tableDk, fillOp: 60, tex: .5, ink: null }); paint(rectPts(-100, TB - 14, W + 200, 30), { wash: Z.tableTop, ink: PAL.ink, sw: 1.2 });
    const reach = ease(seg(t, a + 5.4, a + 6.0)), lift = ease(seg(t, a + 6.2, a + 7.0)), eat = ease(seg(t, a + 12.4, a + 12.9)), armOn = t > a + 5.4 && t < a + 12.9;
    pillBox(860, TB - 14, ease(seg(t, a + 5.0, a + 5.5)), 'g');
    boilSeed('gg'); paint(rrPts(1380, TB - 170, 100, 160, 12), { wash: Z.glass, ink: PAL.ink, sw: 1.2 }); paint(rrPts(1388, TB - 110, 84, 92, 8), { wash: Z.water, washOp: 200, ink: null }); paint(rrPts(1396, TB - 160, 14, 120, 6), { wash: PAL.cream, washOp: 130, ink: null });
    const at = reach < 1 ? lerp2([1.4, -2.0], [3.3, -1.3], reach) : lift < 1 ? lerp2([3.3, -1.3], [2.5, -3.0], lift) : lerp2([2.5, -3.0], [.6, -2.5], eat);
    const mood = K.act(t, [[R2_END, 'happy', { lookX: 1, lookY: .3 }], [a + 2.0, 'calm', { lookX: 1, lookY: .4 }], [a + 5.4, 'calm', { lookX: 1, lookY: .6 }], [a + 7.2, 'wow', { lookX: 1, lookY: -.6 }], [a + 9.4, 'calm', { lookX: 1, lookY: -.6 }],
      [a + 12.4, 'happy'], [a + 13.0, 'love'], [a + 14.4, 'wave'], [DUR - 2.0, 'happy']]);
    pip(px, TB, u, { ...mood, ...(armOn ? { armF: { at } } : {}), key: 'pG' });
    let hp = null; if (armOn && t > a + 6.0) { const h = K.hand(px, TB, u, at); hp = [h[0] + 8, h[1] - 8]; pill(hp[0], hp[1], .62, -.5, 'gpl'); }
    const head = toScreen(px, TB - 2.4 * u), hs = hp ? toScreen(hp[0], hp[1]) : null;
    camEnd();
    // a magnifier on the pill: the tiny crowd in you, and the sieve it is about to shake
    const mag = seg(t, a + 7.4, a + 8.2) * (1 - seg(t, a + 11.8, a + 12.4));
    if (mag > .02 && hs) { const q = ease(mag), mx = lerp(hs[0] + 60, 1260, q), my = lerp(hs[1], 470, q), r = 270 * q;
      boilSeed('gmg'); paint(ellPts(mx, my, r + 12, r + 12, 40), { wash: PAL.cream, ink: PAL.ink, sw: 1.8 }); paint(ellPts(mx, my, r, r, 40), { wash: Z.tissue, ink: null });
      inkLine([hs, [mx - r * .8, my + r * .55]], 1.6, PAL.ink, 'inkfine', 0);
      if (q > .85) { push(); translate(mx, my); scale(q); translate(-mx, -my); sieve(mx, my + 90, 190, pulseK(t, a + 10.0, 1.2), 'gsv', { mesh: mixCol(Z.drugLt, Z.tissue, .4) });
        for (let i = 0; i < 14; i++) { const an = i * 2.39996, rr = Math.sqrt((i + .5) / 14), x = mx + Math.cos(an) * rr * 160, y = my + 60 + Math.sin(an) * rr * 56 + 4 * wob(t, .3, i); bact(x, y, 54, 22, hash(i * 2.3) * Math.PI, hash(i * 5.1) < .3 ? 'R' : 'S', 'gc' + i, { sw: .6, plain: true }); }
        pop(); } }
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.eve, Z.gold2]);
    const io = seg(t, DUR - 2.5, DUR - .15);
    if (io > 0) { const r = kf(io, [[0, 1900], [.65, 260], [.8, 240], [1, 0]], ease); iris(head[0], head[1], r);
      if (r > 8) { const P = ellPts(head[0], head[1], r + 6, r + 6, 64); inkLine(P.concat([P[0]]), 14, Z.glass, 'ink', .2); const P2 = ellPts(head[0], head[1], r + 14, r + 14, 64); inkLine(P2.concat([P2[0]]), 2.4, PAL.ink, 'inkfine', .2); } }
  }

  // ================================ the covers ================================
  const COVER_FONT = '"HanziPen SC", "Wawati SC", "PingFang SC", sans-serif';
  const measure = (txt, size) => { const c = (measure.c ||= document.createElement('canvas').getContext('2d')); c.font = `bold ${size}px ${COVER_FONT}`; return c.measureText(txt).width; };
  function coverText(x, y, size, parts) {
    let cx = x;
    for (const [txt, col, k = 1] of parts) { const sz = size * k, w = measure(txt, sz); letter(txt, cx, y, sz, col, { screen: true, align: 'left', font: `bold ${sz}px ${COVER_FONT}`, stroke: PAL.ink }); cx += w + size * .04; }
  }
  function flexArm(p0, p1, p2, s, key) {                               // upper arm out, forearm up, a bicep and a fist
    boilSeed('fa' + key);
    paint(ribbon([p0, p1], 62 * s, 52 * s), { wash: Z.R, ink: PAL.ink, sw: 1.3 });
    paint(ribbon([p1, p2], 52 * s, 44 * s), { wash: Z.R, ink: PAL.ink, sw: 1.3 });
    paint(ellPts(lerp(p0[0], p1[0], .62), lerp(p0[1], p1[1], .62) - 30 * s, 54 * s, 40 * s, 16), { wash: Z.R, fill: Z.RDk, fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(ellPts(p2[0], p2[1], 46 * s, 42 * s, 14), { wash: Z.RLt, ink: PAL.ink, sw: 1.3 });
  }
  function coverArt(o) {
    setT(.6);
    ground(Z.lav, .6, { key: 'cv', blob: Z.lavBlob, n: 5 });
    const s = o.bs, bx = o.bx, by = o.by;
    flexArm([bx - 170 * s, by - 60 * s], [bx - 330 * s, by - 70 * s], [bx - 330 * s, by - 250 * s], s, 'L');
    flexArm([bx + 170 * s, by - 70 * s], [bx + 330 * s, by - 80 * s], [bx + 330 * s, by - 260 * s], s, 'R');
    bact(bx, by, 520 * s, 240 * s, -.06, 'R', 'cvb', { face: 'smug', lookX: -1 });
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const x = bx + sd * 395 * s, y = by - 250 * s + (i - 1) * 46 * s; inkLine([[x, y], [x + sd * 40 * s, y - 6 * s]], 4, PAL.ink, 'ink', 0); }
    pip(o.px, o.py, o.u, { ...pipFeel('confused', 1.3), face: 'wow', lookX: 1, lookY: -.3, armF: { at: [2.6, -3.1] }, emote: null, emoteK: 0, flip: false, noShadow: true, weight: 1.4, key: 'cvp' });
    const h = K.hand(o.px, o.py, o.u, [2.6, -3.1]); pill(h[0] + 18, h[1] - 12, o.u / 44, -.6, 'cvpl');
    flushLetters();
  }
  LOOPS.cover = t => {
    coverArt({ px: 960, py: 1000, u: 112, bx: 1500, by: 560, bs: .95 });
    coverText(200, 260, 180, [['药', Z.drugLt, 1.15], ['怎么', PAL.cream]]);
    coverText(200, 490, 180, [['不灵了', Z.gold2], ['？', PAL.cream]]);
  };
  LOOPS.cover.len = 2;
  LOOPS.cover43 = t => {                                                // crop x 240..1680 afterwards
    coverArt({ px: 1060, py: 1000, u: 100, bx: 1395, by: 460, bs: .6 });
    coverText(240 + 140, 240, 140, [['药', Z.drugLt, 1.15], ['怎么', PAL.cream]]);
    coverText(240 + 140, 415, 140, [['不灵了', Z.gold2], ['？', PAL.cream]]);
  };
  LOOPS.cover43.len = 2;

  function todo(t) { setT(t); camBegin(960, 540, 1); ground(Z.recap, t, { key: 'td' }); camEnd(); }
  // ================================ shot list ================================
  shots([[0, shotA], [A_END, shotB], [B_END, shotC], [C_END, shotR1], [R1_END, shotD], [D_END, shotE], [E_END, shotF], [F_END, shotR2], [R2_END, shotG]]);
})();
