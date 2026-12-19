// atp.js: "Pip讲ATP与酶", 323 s. You hold an egg's weight of ATP but spend your own weight of it a day: what ATP is
// (adenine, ribose, three crowded phosphates, the spring of the last bond), how it is spent (the Na⁺/K⁺ pump, the energy
// currency), how it cycles (ADP back to ATP, a one-minute life, why not store it, ATP synthase, a third of food energy),
// then the enzymes that make and spend it: activation energy, speed (OMP decarboxylase, catalase), specificity (amylase,
// lock and key, induced fit in hexokinase, the tRNA synthetase's proofreading), conditions (pH, heat), and back to the
// scale. See storyboards/atp.md. Props from mrna_kit.js (MK); Pip's slapstick from pip_toon.js (TOON).
// Every time is tied to a voice line: L(i, d) = line i's start + d seconds, so a retimed line moves its pictures.
(() => {
  const K = MK;
  const Z = {
    home: '#F6D9B6', homeBlob: '#FBEAD2', homeGold: '#F7D49A', homeGoldBlob: '#FCE8C0', wall: '#F3D2AE', table: '#DFA066', tableDk: '#B8743F',
    win: '#CFE6F2', winDk: '#9CC3DA', frame: '#C98F5A', night: '#27305E', nightBlob: '#36407A', star: '#FFF1C4',
    lav: '#E6DFF1', lavBlob: '#F3EFF9',
    cyto: '#F6DCC8', cytoDk: '#ECC3A8', ims: '#F8E1CB', imsBlob: '#FCEEDF', matrix: '#D3EADF', matrixBlob: '#E9F5EF',
    board: '#F5EEDD', boardBlob: '#FBF7EC',
    sand: '#EFD9B4', sandBlob: '#F7E8CC', bench: '#C99A62', benchDk: '#9C6E3E', sepia: '#D9C29A', sepiaInk: '#6B4F33',
    sage: '#DCE9D2', sageBlob: '#EEF5E8',
    gutA: '#F4BCC6', gutB: '#BCD6EE', wallGut: '#E89AA8', wallGutB: '#93B5DA',
    A: '#E8AA38', Adk: '#B97E1B', rib: '#EFA3B2', P: '#EE8C78', Pdk: '#C9604E', gold: '#F4C54A', goldDk: '#C99A2E', gold2: '#FFD86A',
    enz: '#8DBF9A', enzDk: '#5E9670', enzLt: '#B9DCC0', teal: '#6FB3A8', tealDk: '#3F8378',
    na: '#8E9BE0', k: '#86D1B0', h: '#F49AB0', glu: '#EFAE36', gluDk: '#B97E1B', water: '#A9D2EE', waterDk: '#5F94BC', O: '#E0675B', Hc: '#FFF5E2',
    fat: '#F6E7A0', fatDk: '#D9B95A', heat: '#F3A35E', heatLt: '#FBD2A0', red: '#D2413F', egg: '#FBF1E1', eggDk: '#E6CFAF',
    mito: '#EBA88E', mitoDk: '#C9806A', mitoIn: '#F2C3AA', synth: '#E8B04A', synthDk: '#B9852A', brass: '#D9A65A', brassDk: '#A87632',
    rose: '#E9A3B2', stone: '#CDB892', stoneDk: '#A48B62', fern: '#86B06A', dino: '#9FB383', dinoDk: '#6F8A57', bone: '#F4EAD4',
    myo: '#E7A0A0', myoDk: '#B86A6A', liver: '#9C4A3A', fe: '#B4652F'
  };
  const L = (i, d = 0) => VO_STARTS[i - 1] + d;
  const viewRect = (pad = 60) => { if (!CAM) return rectPts(-pad, -pad, W + 2 * pad, H + 2 * pad); const hw = 960 / CAM.zoom + pad, hh = 540 / CAM.zoom + pad; return rectPts(CAM.cx - hw, CAM.cy - hh, 2 * hw, 2 * hh); };
  const inView = (x, y, r = 0) => { if (!CAM) return true; const hw = 960 / CAM.zoom + r, hh = 540 / CAM.zoom + r; return Math.abs(x - CAM.cx) < hw && Math.abs(y - CAM.cy) < hh; };
  const near = (t, a, w = .3) => Math.exp(-Math.pow((t - a) / w, 2));
  const pulseK = (t, a, len = .7) => t > a && t < a + len ? Math.sin(seg(t, a, a + len) * Math.PI) : 0;
  const popIn = (t, a, len = .35) => backOut(seg(t, a, a + len));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const rotP = (P, x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return P.map(([px, py]) => [x + px * c - py * s, y + px * s + py * c]); };
  const polyPts = (cx, cy, r, n, rot = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [cx + Math.cos(rot + i / n * TAU) * r, cy + Math.sin(rot + i / n * TAU) * r]);
  const cam = (c, t, amt = 1) => camBegin(c[0] + 6 * amt * wob(t, .05), c[1] + 5 * amt * wob(t, .043, .3), c[2]);
  let SEP = 0;                                                       // sepia amount, for the 78-million-year time-lapse
  const sp = c => SEP > 0 ? mixCol(c, Z.sepia, SEP * .8) : c;

  // ---------- grounds ----------
  function ground(col, t, o = {}) {                                  // a flat wash that covers the camera + soft drifting watercolour blobs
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
  function speedLines(k, key) {                                     // pale streaks for a whip pan, screen space
    if (k <= 0) return;
    for (let i = 0; i < 16; i++) { boilSeed('spl' + key + i); const y = 50 + hash(i + 80) * 980, len = 300 + 600 * hash(i + 81), x = hash(i + 82) * W;
      inkLine([[x - len / 2, y], [x + len / 2, y]], 3 + 5 * hash(i + 83), mixCol(PAL.cream, '#FFFFFF', .3), 'dry', 0); }
    paint(rectPts(-60, -60, W + 120, H + 120), { wash: PAL.cream, washOp: 150 * k, ink: null });
  }

  // ---------- Pip ----------
  function host(x, y, u, t, keys, extra = {}, key = 'ph') {          // Pip the host, swimming in place, pulsing with the voice
    const o = { ...K.act(t, keys), ...extra };
    return K.swim(x, y, u, t, { ...o, talk: true }, key);
  }

  // ---------- molecules ----------
  // ATP: an ochre adenine (purine: a hexagon fused to a pentagon), a rose ribose, then up to three coral phosphates in a row,
  // each with a − disc. o.np: phosphates still attached (fractional while one pops on), o.build: pieces popped in so far
  // (0 adenine, 1 ribose, 2–4 phosphates), o.minus 0..1, o.jost 0..1 (the crowded phosphates shove), o.spring 0..1 (the last
  // bond drawn as a compressed coil), o.p3: where the third phosphate is when it has left, o.mark: the gold star, o.hi(i).
  function atp(x, y, s, o = {}) {
    const key = o.key || 'atp', t = o.t ?? 0, np = o.np ?? 3, sw = clamp(.95 * s, .5, 1.4), hi = o.hi || (() => 0);
    const pk = i => o.build == null ? 1 : backOut(clamp(o.build - i));
    const jo = (i, d) => (o.jost || 0) * s * 3.2 * Math.sin(t * 23 + i * 2.1 + d);
    const Ac = [x - 62 * s, y], Pc = [x - 38 * s, y + 1 * s], Rc = [x - 10 * s, y + 9 * s];
    const Pp = i => [x + (20 + i * 26) * s + jo(i, 0), y + 9 * s + jo(i, 1.3)];
    const pos = [Pp(0), Pp(1), o.p3 || Pp(2)];
    boilSeed('atpb' + key);
    if (pk(1) > .02) inkLine([[Pc[0] + 6 * s, Pc[1] + 4 * s], Rc], 2.2 * s * Math.min(1, pk(1)), PAL.ink, 'ink', 0);
    for (let i = 0; i < 3; i++) {                                    // backbone bonds first, under the beads
      const k = Math.min(np - i, pk(2 + i)); if (k <= .02) continue;
      const a = i ? pos[i - 1] : Rc, b = pos[i];
      if (i === 2 && (o.spring || 0) > .02 && !o.p3) { coil(a, b, s, o.spring, key, t); continue; }
      if (i === 2 && o.p3) continue;
      inkLine([a, b], 2.2 * s, PAL.ink, 'ink', 0);
    }
    if (pk(0) > .02) {
      boilSeed('atpA' + key); const q = pk(0) * (1 + .2 * hi(0));
      paint(polyPts(Ac[0], Ac[1], 17 * s * q, 6, 0), { wash: sp(mixCol(Z.A, PAL.cream, .35 * hi(0))), ink: PAL.ink, sw, curv: .15 });
      paint(polyPts(Pc[0], Pc[1], 13 * s * q, 5, Math.PI), { wash: sp(mixCol(Z.A, '#F6C66A', .4)), ink: PAL.ink, sw, curv: .15 });
      if (o.mark) { boilSeed('atpM' + key); paint(starPts(Ac[0], Ac[1], 9 * s * q, .45, 5), { wash: Z.gold2, ink: Z.goldDk, sw: sw * .8 }); }
    }
    if (pk(1) > .02) { boilSeed('atpR' + key); const q = pk(1) * (1 + .2 * hi(1)); paint(polyPts(Rc[0], Rc[1], 13 * s * q, 5, -Math.PI / 2), { wash: sp(mixCol(Z.rib, PAL.cream, .35 * hi(1))), ink: PAL.ink, sw, curv: .15 }); }
    for (let i = 0; i < 3; i++) {
      const k = i === 2 && o.p3 ? pk(4) : Math.min(clamp(np - i), pk(2 + i)); if (k <= .02) continue;
      const [px, py] = pos[i], q = (i === 2 && !o.p3 && np < 3 ? backOut(clamp(np - 2)) : 1) * k * (1 + .22 * hi(2 + i));
      boilSeed('atpP' + key + i);
      paint(ellPts(px, py, 10.5 * s * q, 10.5 * s * q, 12), { wash: sp(mixCol(Z.P, PAL.cream, .35 * hi(2 + i))), ink: PAL.ink, sw });
      paint(ellPts(px - 3.5 * s * q, py - 3.6 * s * q, 3.2 * s * q, 2.4 * s * q, 8), { wash: mixCol(Z.P, PAL.cream, .6), ink: null });
      if ((o.minus || 0) > .02) K.charge('-', px, py - 22 * s, 13 * s, clamp(o.minus * 3 - i), Z.Pdk, key + 'm' + i);
    }
    return { A: Ac, R: Rc, P: pos, end: pos[Math.max(0, Math.min(2, Math.ceil(np) - 1))] };
  }
  function coil(a, b, s, k, key, t) {                                // the last bond as a compressed spring
    boilSeed('coil' + key);
    const n = 7, P = [], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, amp = 7 * s * k;
    for (let i = 0; i <= n * 2; i++) { const f = i / (n * 2), w = i === 0 || i === n * 2 ? 0 : (i % 2 ? 1 : -1) * amp; P.push([a[0] + dx * f + nx * w, a[1] + dy * f + ny * w]); }
    inkLine(P, 1.7 * s, mixCol(PAL.ink, Z.Pdk, .3), 'ink', 0);
  }
  // a big free coil spring, compressed (k 0) or sprung open (k 1), along a line; for the "spring" image
  function bigSpring(x0, y0, len, k, s, key, col = Z.Pdk) {
    boilSeed('bsp' + key);
    const n = 9, L1 = lerp(len * .35, len, k), P = [];
    for (let i = 0; i <= n * 2; i++) { const f = i / (n * 2), w = i === 0 || i === n * 2 ? 0 : (i % 2 ? 1 : -1) * 22 * s; P.push([x0 + L1 * f, y0 + w]); }
    inkLine(P, 3.2 * s, col, 'ink', 0);
    paint(rrPts(x0 - 10 * s, y0 - 30 * s, 10 * s, 60 * s, 4 * s), { wash: Z.P, ink: PAL.ink, sw: 1 });
    paint(rrPts(x0 + L1, y0 - 30 * s, 10 * s, 60 * s, 4 * s), { wash: Z.P, ink: PAL.ink, sw: 1 });
  }
  function pBead(x, y, s, key, o = {}) {                             // a lone phosphate (Pᵢ)
    boilSeed('pb' + key);
    paint(ellPts(x, y, 10.5 * s, 10.5 * s, 12), { wash: sp(o.col || Z.P), ink: PAL.ink, sw: clamp(.95 * s, .5, 1.4) });
    paint(ellPts(x - 3.5 * s, y - 3.6 * s, 3.2 * s, 2.4 * s, 8), { wash: mixCol(Z.P, PAL.cream, .6), ink: null });
    if (o.minus) K.charge('-', x, y - 22 * s, 13 * s, o.minus, Z.Pdk, key + 'm');
  }
  function speck(x, y, s, key, col) {                                // a tiny ATP: an ochre head and a coral tail
    boilSeed('sk' + key);
    paint(ellPts(x, y, 6 * s, 5 * s, 8), { wash: col || Z.A, ink: PAL.ink, sw: .5 });
    paint(ellPts(x + 7.5 * s, y + 1.5 * s, 3.6 * s, 3.4 * s, 7), { wash: Z.P, ink: null });
  }
  // a heap of ATP: a soft mound with specks on its face. (x, y) = the middle of its base.
  function heap(x, y, rx, ry, t, key, o = {}) {
    if (rx < 2) return;
    boilSeed('hp' + key);
    const P = []; for (let i = 0; i <= 22; i++) { const a = Math.PI + i / 22 * Math.PI; P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry * (1 + .05 * Math.sin(i * 1.7))]); }
    const col = o.col || mixCol(Z.A, Z.P, .25);
    paint(P, { wash: col, fill: mixCol(col, Z.Adk, .5), fillOp: 70, tex: .5, ink: PAL.ink, sw: clamp(rx / 60, .7, 1.3) });
    const n = Math.min(70, Math.round(6 + rx * ry / 700));
    for (let i = 0; i < n; i++) {
      const a = Math.PI + (.1 + .8 * hash(i * 3.1 + 7)) * Math.PI, r = Math.sqrt(hash(i * 1.7 + 3)) * .86;
      const sx = x + Math.cos(a) * rx * r, sy = y + Math.sin(a) * ry * r + 4;
      speck(sx, sy, clamp(rx / 90, .55, 1.15) * (o.sk || 1), key + i, o.speckCol ? o.speckCol(i) : null);
    }
  }
  function egg(x, y, s, key, rot = 0) {                              // (x, y) = where it touches the table
    boilSeed('egg' + key);
    push(); translate(x, y); rotate(rot);
    paint(ellPts(0, -38 * s, 30 * s, 39 * s, 26), { wash: Z.egg, fill: Z.eggDk, fillOp: 70, tex: .4, ink: PAL.ink, sw: 1.1 * s, curv: .3 });
    paint(ellPts(-10 * s, -54 * s, 7 * s, 11 * s, 10, 0, -.3), { wash: '#FFFBF2', ink: null });
    pop();
  }
  function glucose(x, y, s, key, o = {}) {                           // a gold hexagon with its ring oxygen
    boilSeed('glc' + key);
    const P = polyPts(x, y, 26 * s, 6, -Math.PI / 2);
    paint(P, { wash: sp(o.col || Z.glu), fill: Z.gluDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: clamp(1.1 * s, .6, 1.5), curv: .1 });
    paint(ellPts(P[1][0], P[1][1], 7 * s, 7 * s, 10), { wash: Z.O, ink: PAL.ink, sw: .7 * s });
    return P;
  }
  function water(x, y, s, key, rot = 0) {                            // a pale-blue V: an oxygen with two hydrogens
    boilSeed('wt' + key);
    const P = rotP([[-12 * s, 9 * s], [12 * s, 9 * s]], x, y, rot);
    for (const p of P) paint(ellPts(p[0], p[1], 6 * s, 6 * s, 9), { wash: Z.Hc, ink: PAL.ink, sw: .6 });
    paint(ellPts(x, y, 10 * s, 9.5 * s, 11), { wash: Z.water, ink: PAL.ink, sw: .8 });
  }
  function ion(x, y, s, col, key, sign = '+') {                     // an ion: a small bead with a + mark
    boilSeed('io' + key);
    paint(ellPts(x, y, 11 * s, 11 * s, 11), { wash: col, ink: PAL.ink, sw: .8 * s });
    K.glyph(sign, x, y, 12 * s, mixCol(col, PAL.ink, .55), 1.4 * s);
  }

  // ---------- enzymes ----------
  // A protein blob with an active-site notch: o.notch = angle of the notch, o.nw its half-width (rad), o.depth (0..1 of r),
  // o.open 0..1 (how deep the notch is cut), o.col.
  function enzymePts(x, y, rx, ry, t, o = {}) {
    const n = 46, P = [], na = o.notch ?? -Math.PI / 2, nw = o.nw ?? .42, dep = (o.depth ?? .42) * (o.open ?? 1), seed = o.seed || 0;
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, da = Math.atan2(Math.sin(a - na), Math.cos(a - na));
      const bump = 1 + .06 * Math.sin(a * 5 + seed) + .03 * Math.sin(a * 9 + t * 1.2 + seed);
      const cut = Math.abs(da) < nw ? dep * Math.pow(Math.cos(da / nw * Math.PI / 2), .6) : 0;
      P.push([x + Math.cos(a) * rx * bump * (1 - cut), y + Math.sin(a) * ry * bump * (1 - cut)]);
    }
    return P;
  }
  function enzyme(x, y, rx, ry, t, key, o = {}) {
    if (rx > 100) auditBox('enzyme', key, x - rx, y - ry, x + rx, y + ry);
    boilSeed('enz' + key);
    const col = sp(o.col || Z.enz);
    paint(enzymePts(x, y, rx, ry, t, o), { wash: col, fill: mixCol(col, Z.enzDk, .6), fillOp: 70, tex: .55, ink: PAL.ink, sw: clamp(rx / 90, .8, 1.5), curv: .3 });
    for (let i = 0; i < 3; i++) {                                    // a few soft helix marks, so it reads as a folded chain
      const a = (o.seed || 0) + i * 2.1 + .6, cx = x + Math.cos(a) * rx * .45, cy = y + Math.sin(a) * ry * .4;
      inkLine([[cx - rx * .16, cy], [cx - rx * .05, cy - ry * .07], [cx + rx * .06, cy], [cx + rx * .16, cy - ry * .07]], clamp(rx / 160, .5, 1), mixCol(col, PAL.ink, .45), 'inkfine', .6);
    }
  }

  // ================================ A: the breakfast table and the scale ================================
  const A_END = L(4, -1.5);
  const PIV = [960, 420], LB = 360, DP = 250, TABLE = 860, UA = 30;
  const tiltA = t => lerp(.2, 0, ease(seg(t, L(2, 2.9), L(2, 3.56)))) + .06 * spring(t, L(2, 3.56), 3.5, 11);
  function balance(a, t, key) {                                      // the scale: base, post, beam, strings, pans. Returns the pans' tops.
    const [cx, cy] = PIV, ca = Math.cos(a), sa = Math.sin(a);
    boilSeed('bal' + key);
    paint(ellPts(cx, TABLE - 6, 120, 20, 20), { wash: Z.brassDk, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(cx - 14, cy, 28, TABLE - cy - 10, 10), { wash: Z.brass, fill: Z.brassDk, fillOp: 60, tex: .4, ink: PAL.ink, sw: 1.1 });
    const e0 = [cx - LB * ca, cy - LB * sa], e1 = [cx + LB * ca, cy + LB * sa];
    paint(ribbon([e0, [cx, cy], e1], 20, 20), { wash: Z.brass, fill: Z.brassDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.1 });
    paint(ellPts(cx, cy, 20, 20, 14), { wash: Z.brassDk, ink: PAL.ink, sw: 1 });
    const pans = [e0, e1].map((e, j) => {
      const px = e[0], py = e[1] + DP;
      boilSeed('pan' + key + j);
      for (const dx of [-150, 0, 150]) inkLine([[e[0], e[1] + 8], [px + dx, py]], 1.1, Z.brassDk, 'inkfine', 0);
      const B = []; for (let i = 0; i <= 16; i++) { const f = i / 16, ang = f * Math.PI; B.push([px - Math.cos(ang) * 155, py + Math.sin(ang) * 46]); }
      paint(B, { wash: Z.brass, fill: Z.brassDk, fillOp: 70, tex: .45, ink: PAL.ink, sw: 1.2 });
      paint(ellPts(px, py, 155, 20, 26), { wash: mixCol(Z.brass, PAL.cream, .3), ink: PAL.ink, sw: 1.1 });
      return [px, py];
    });
    return { L: pans[0], R: pans[1] };
  }
  function homeBg(t, key, o = {}) {                                  // the wall (with a window), the table; night darkens it, gold warms it
    const night = o.night || 0, gold = o.gold || 0;
    const wall = mixCol(mixCol(Z.wall, Z.homeGold, gold), Z.night, night), blob = mixCol(mixCol(Z.homeBlob, Z.homeGoldBlob, gold), Z.nightBlob, night);
    ground(wall, t, { key: key + 'w', blob, n: 4, sy: 700 });
    if (o.window !== false) {
      const wx = 1420, wy = 120, ww = 330, wh = 280, day = o.day ?? 0;      // day: 0 morning … .5 night … 1 morning again
      const nk = clamp(Math.sin(day * Math.PI) * 1.4), sky = mixCol(mixCol(Z.win, '#F6C79A', clamp(Math.sin(day * Math.PI * 2) * 2)), Z.night, Math.max(nk, night));
      boilSeed(key + 'win');
      paint(rrPts(wx - 16, wy - 16, ww + 32, wh + 32, 10), { wash: mixCol(Z.frame, Z.night, night * .6), ink: PAL.ink, sw: 1.1 });
      paint(rectPts(wx, wy, ww, wh), { wash: sky, ink: PAL.ink, sw: .9 });
      if (day > 0 && day < 1) {                                      // the sun crosses, then the moon
        const f = day < .5 ? day * 2 : day * 2 - 1, bx = wx + 30 + f * (ww - 60), by = wy + wh - 40 - Math.sin(f * Math.PI) * (wh - 90);
        boilSeed(key + 'sun');
        if (day < .5) paint(ellPts(bx, by, 30, 30, 18), { wash: '#FFD35A', ink: PAL.ink, sw: .9 });
        else { paint(ellPts(bx, by, 26, 26, 18), { wash: '#FFF3CC', ink: PAL.ink, sw: .9 }); paint(ellPts(bx + 12, by - 6, 20, 20, 16), { wash: sky, ink: null }); }
      }
      inkLine([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 3, mixCol(Z.frame, Z.night, night * .6), 'ink', 0);
      inkLine([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 3, mixCol(Z.frame, Z.night, night * .6), 'ink', 0);
    }
    boilSeed(key + 'tb');
    const tc = mixCol(mixCol(Z.table, '#E9AE62', gold), Z.night, night * .7);
    paint(rectPts(CAM ? CAM.cx - 1400 : -400, TABLE, 2800 + W, 900), { wash: tc, fill: mixCol(tc, Z.tableDk, .6), fillOp: 60, tex: .5, ink: null });
    inkLine([[CAM ? CAM.cx - 1300 : -300, TABLE], [CAM ? CAM.cx + 1300 : W + 300, TABLE]], 1.3, mixCol(Z.tableDk, PAL.ink, .3), 'ink', 0);
  }
  function galaxy(t, k, swarm, key) {                                // the specks swirled into a two-armed galaxy over the table
    const cx = 960, cy = 215, R = 720, n = 96, out = [];
    for (let i = 0; i < n; i++) {
      const arm = i % 2, f = (Math.floor(i / 2) + .5) / (n / 2), a = arm * Math.PI + f * 3.4 + t * .05, r = R * (.08 + .92 * f);
      out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * .46, f]);
    }
    return out;
  }
  function shotA(t, lt, dur) {
    K.setT(t);
    const night = ease(seg(t, L(3, 1.2), L(3, 3.4)));
    const c = kf(t, [[0, [960, 560, 1.05]], [L(1, 3.7), [960, 560, 1.05]], [L(1, 4.7), [640, 700, 1.55]], [L(1, 7.2), [640, 700, 1.55]], [L(1, 8.2), [960, 560, 1.05]],
      [L(3, 1.2), [960, 560, 1.05]], [L(3, 3.6), [960, 430, .78]]], ease);
    cam(c, t);
    const day = seg(t, L(2, 0), L(2, 3.6));
    homeBg(t, 'a', { night, day: day > 0 && day < 1 ? day : 0 });
    const a = tiltA(t), pans = balance(a, t, 'a');
    // the egg rolls in along the table and stops under the left pan
    const eggX = kf(t, [[L(1, 5.3), -160], [L(1, 6.6), pans.L[0] - 4]], easeOut), eggR = (eggX + 160) / 30 + .25 * spring(t, L(1, 6.6), 5, 13);
    if (t > L(1, 5.3)) egg(eggX, TABLE, 1.6, "egg", eggR);
    if (near(t, L(2, 6.3), .5) > .05) { boilSeed('eggRing'); const k = near(t, L(2, 6.3), .5); inkLine(ellPts(pans.L[0], TABLE - 62, 70 + 10 * k, 84 + 10 * k, 30).concat([ellPts(pans.L[0], TABLE - 62, 70 + 10 * k, 84 + 10 * k, 30)[0]]), 3.2 * k, Z.goldDk, 'ink', .5); }
    // the heap in the left pan: a small mound from Pip's specks (L1), a towering one after a day (L2)
    const small = ease(seg(t, L(1, 1.6), L(1, 4.0))), big = ease(seg(t, L(2, 1.4), L(2, 3.6)));
    const hrx = lerp(lerp(0, 50, small), 128, big), hry = lerp(lerp(0, 48, small), 190, big);
    // Pip, sitting in the right pan
    const px = pans.R[0], py = pans.R[1] - 6;
    let mood = K.act(t, [[0, 'happy', { lookX: -.6 }], [L(1, 1.0), 'calm', { lookX: -.8, lookY: -.2 }], [L(1, 5.9), 'wow', { lookX: -.9, lookY: .5 }],
      [L(1, 7.6), 'calm', { lookX: -.6, lookY: .2 }], [L(1, 10.8), 'happy', { lookX: -.4 }], [L(2, 1.2), 'wow', { lookX: -.8, lookY: -.6 }],
      [L(2, 3.7), 'excited', { lookX: -.7 }], [L(2, 7.4), 'confused', { lookX: -.9, lookY: .6 }], [L(3, .4), 'confused', { lookX: -.4, lookY: -.3, armF: { at: [.9, -4.4] } }],
      [L(3, 2.6), 'wow', { lookX: 0, lookY: -1 }], [L(3, 7.4), 'dizzy']]);
    if (t > L(2, 6.0) && t < L(2, 9.0)) mood = { ...mood, lookX: t < L(2, 7.3) ? -1 : -.6, lookY: t < L(2, 7.3) ? .9 : -.6 };
    pip(px, py, UA, { ...mood, flip: true, key: 'pa' });
    // L1: specks lift off Pip and drift to the left pan
    for (let i = 0; i < 26; i++) {
      const t0 = L(1, .9) + i * .1, k = seg(t, t0, t0 + 1.4); if (k <= 0 || k >= 1) continue;
      const from = [px + (hash(i + 11) - .5) * 3.2 * UA, py - (.5 + 4 * hash(i + 12)) * UA], to = [pans.L[0] + (hash(i + 13) - .5) * 40, pans.L[1] - 14];
      const p = arcPt(from, to, 160 + 80 * hash(i), ease(k)); speck(p[0], p[1], .9, 'fly' + i);
    }
    // L2: a day's ATP rains into the pan
    for (let i = 0; i < 44; i++) {
      const t0 = L(2, 1.3) + i * .05, k = seg(t, t0, t0 + .55); if (k <= 0 || k >= 1) continue;
      const x = pans.L[0] + (hash(i + 31) - .5) * 220, p = [x, lerp(pans.L[1] - 900, pans.L[1] - 20 - hry * .5 * hash(i), easeIn(k))]; speck(p[0], p[1], 1, 'rain' + i);
    }
    // the galaxy (L3): the heap's specks swirl up into the night, then every star bursts into a swarm
    const G = galaxy(t, 1, 0, 'g');
    const rise = i => seg(t, L(3, 1.4) + G[i][2] * 1.2, L(3, 3.6) + G[i][2] * 1.2);
    const heapLeft = 1 - .7 * seg(t, L(3, 1.4), L(3, 4.6));
    heap(pans.L[0], pans.L[1] - 10, hrx * Math.sqrt(heapLeft), hry * heapLeft, t, 'heapA');
    if (t > L(3, 1.4)) {                                              // glows first in one pass, then the painted specks (fewer brush flushes)
      const S = G.map(([gx, gy, f], i) => { const k = rise(i); return k <= 0 ? null : [k < 1 ? arcPt([pans.L[0] + (hash(i) - .5) * 100, pans.L[1] - 60], [gx, gy], 200, easeOut(k)) : [gx, gy], f, i]; }).filter(Boolean);
      S.forEach(([p, f, i]) => glow(p[0], p[1], 56 + 14 * Math.sin(t * 3 + i), "#FFD98A", .9 * night));
      S.forEach(([p, f, i]) => {
        speck(p[0], p[1], 1.7, 'gx' + i, mixCol(Z.A, Z.star, .4));
        const sw = seg(t, L(3, 6.8) + f * 1.4, L(3, 7.5) + f * 1.4);        // the swarm: three more specks per star
        if (sw > 0) for (let j = 0; j < 3; j++) { const aa = j / 3 * TAU + i, rr = 40 * easeOut(sw) + 6 * Math.sin(t * 4 + j), q = [p[0] + Math.cos(aa) * rr, p[1] + Math.sin(aa) * rr * .7];
          if (inView(q[0], q[1], 20)) speck(q[0], q[1], 1.1 * backOut(sw), 'gs' + i + j, mixCol(Z.A, Z.star, .5)); }
      });
    }
    // L1: three threads from the heap to Pip: heartbeat, breath, thought
    const thr = [[L(1, 7.5), [px - .2 * UA, py - 2.2 * UA]], [L(1, 8.4), [px - 1.1 * UA, py - 2.7 * UA]], [L(1, 9.4), [px + .4 * UA, py - 6.4 * UA]]];
    const fade = 1 - seg(t, L(1, 12.2), L(2, .4));
    thr.forEach(([t0, to], j) => {
      const k = ease(seg(t, t0, t0 + .9)) * fade; if (k <= .02) return;
      const from = [pans.L[0] + 20, pans.L[1] - 40], Tk = K.track([from, [lerp(from[0], to[0], .5), Math.min(from[1], to[1]) - 140 - 40 * j], to]);
      const lit = near(t, L(1, 11.2), .5);
      boilSeed('thr' + j);
      for (let s0 = 0; s0 < Tk.L * k; s0 += 26) inkLine(Tk.sub(s0, Math.min(s0 + 12, Tk.L * k), 6), 1.8 + 2 * lit, mixCol(Z.goldDk, Z.gold2, lit), 'ink', 0);
      if (k > .98) {
        const tt = t - t0 - .9;
        if (j === 0) { const q = frac(tt * 1.3); boilSeed('hb'); inkLine(ellPts(to[0], to[1], 14 + 26 * q, 14 + 26 * q, 20).concat([[to[0] + 14 + 26 * q, to[1]]]), 2.5 * (1 - q), Z.red, 'ink', .5); }
        if (j === 1) { const q = frac(tt * .7); boilSeed('br'); paint(ellPts(to[0] - 20 - 40 * q, to[1] + 4, 14 + 10 * q, 9 + 6 * q, 14), { wash: PAL.cream, washOp: 230 * (1 - q), ink: null }); }
        if (j === 2) K.sparkle(to[0], to[1], 22, frac(tt * .9), Z.gold2);
      }
    });
    const at = toScreen(px, py - 3 * UA);
    camEnd();
    if (lt < .9) iris(at[0], at[1], kf(lt, [[0, 0], [.15, 210], [.4, 230], [.9, 1800]], easeIn));
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, ['#CDBFE3', Z.lav]);
  }

  // ---------- membranes and machines ----------
  function membraneH(x0, x1, y, t, key, o = {}) {                   // a bilayer across the frame: tails as one band, two rows of heads
    x0 = Math.floor(x0 / 22) * 22; boilSeed('mh' + key);
    const yAt = x => y + 5 * Math.sin(x * .004 + t * .4), P = [];
    for (let x = x0; x <= x1; x += 40) P.push([x, yAt(x)]);
    paint(ribbon(P, 66, 66), { wash: sp(mixCol(K.C.tail, PAL.cream, .2)), ink: null });
    for (const sd of [-1, 1]) {
      const top = []; boilSeed('mhh' + key + sd);
      for (let x = x0; x <= x1; x += 22) { if (o.gaps && o.gaps.some(g => Math.abs(x - g) < 70)) continue; const yy = yAt(x) + sd * 32;
        paint(ellPts(x, yy, 10.5, 10, 8), { wash: sp(mixCol(o.col || K.C.phos, PAL.cream, .2)), ink: null }); top.push([x - 11, yy + sd * 2], [x, yy + sd * 10], [x + 11, yy + sd * 2]); }
      inkLine(top, .9, mixCol(o.col || K.C.phos, PAL.ink, .5), 'inkfine', .3);
    }
  }
  // the Na⁺/K⁺ pump in a membrane at y: two domains around a channel. open 0 = open to the inside (below), 1 = to the outside.
  function pump(x, y, s, open, t, key, o = {}) {
    auditBox('pump', key, x - 80 * s, y - 120 * s, x + 80 * s, y + 120 * s);
    const col = sp(o.col || Z.enz), dk = mixCol(col, Z.enzDk, .6), sq = o.sq || 0, top = lerp(5, 30, open) * s, bot = lerp(30, 5, open) * s, hg = 118 * s * (1 - sq * .5);
    for (const sd of [-1, 1]) {
      boilSeed('pm' + key + sd);
      const P = [[x + sd * top, y - hg]];
      for (let i = 1; i < 12; i++) { const f = i / 12, a = -Math.PI / 2 + f * Math.PI; P.push([x + sd * (lerp(top, bot, f) + 80 * s * (1 + sq) * Math.cos(a) * (1 + .05 * Math.sin(i * 2.3 + sd))), y + Math.sin(a) * hg]); }
      P.push([x + sd * bot, y + hg]);
      paint(P, { wash: sd < 0 ? col : mixCol(col, PAL.cream, .15), fill: dk, fillOp: 60, tex: .5, ink: PAL.ink, sw: clamp(1.1 * s, .6, 1.4), curv: .3 });
    }
  }
  function mitoIcon(x, y, rx, ry, t, key, o = {}) {                 // a mitochondrion: outer membrane, folded inner membrane
    if (rx > 100) auditBox('mito', key, x - rx, y - ry, x + rx, y + ry);
    boilSeed('mi' + key);
    push(); translate(x, y); rotate(o.rot ?? -.08);
    paint(ellPts(0, 0, rx, ry, 30, 1), { wash: sp(mixCol(Z.mito, PAL.cream, o.lit || 0)), fill: Z.mitoDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: clamp(rx / 160, .7, 1.4) });
    paint(ellPts(0, 0, rx * .86, ry * .76, 28, 1), { wash: sp(mixCol(Z.mitoIn, PAL.cream, o.lit || 0)), ink: mixCol(Z.mitoDk, PAL.ink, .2), sw: clamp(rx / 220, .5, 1) });
    const P = []; for (let j = 0; j <= 10; j++) { const lx = lerp(-rx * .72, rx * .72, j / 10), ey = Math.sqrt(Math.max(0, 1 - Math.pow(lx / (rx * .86), 2))) * ry * .62; P.push([lx, (j % 2 ? -1 : 1) * ey]); }
    inkLine(P, clamp(rx / 140, .7, 1.6), mixCol(Z.mitoDk, PAL.ink, .3), 'ink', .25);
    pop();
  }
  // ATP synthase in side view, membrane at y, matrix below: the c-ring (rotor) in the membrane with its stripes sliding as it
  // turns, the a-subunit beside it where H⁺ get in, the central stalk (γ) turning inside, the peripheral stalk holding the
  // head still, and the F1 head (α β α in front) whose middle β squeezes once per third of a turn, when an ATP leaves.
  function synthase(x, y, s, rot, t, key, o = {}) {
    auditBox('synthase', key, x - 110 * s, y - 50 * s, x + 110 * s, y + 330 * s);
    const col = sp(o.col || Z.synth), dk = sp(o.dk || Z.synthDk), beta = sp(mixCol(o.col || Z.synth, '#E27A92', .35)), sw = clamp(1.1 * s, .6, 1.3);
    const hy = y + 215 * s, sq = Math.pow(1 - frac(rot * 3), 6);           // squeeze right after each third of a turn
    boilSeed('syb' + key);                                                 // the peripheral stalk and its cap under the head
    paint(ribbon([[x - 92 * s, y + 20 * s], [x - 104 * s, y + 140 * s], [x - 100 * s, y + 250 * s], [x - 60 * s, y + 318 * s], [x, y + 326 * s]], 18 * s, 18 * s), { wash: mixCol(dk, PAL.cream, .25), ink: PAL.ink, sw: sw * .8 });
    boilSeed('syg' + key);                                                 // the central stalk, with a stripe that shows it turning
    paint(rrPts(x - 12 * s, y + 30 * s, 24 * s, 130 * s, 10 * s), { wash: dk, ink: PAL.ink, sw: sw * .8 });
    const gx = x + 7 * s * Math.sin(rot * TAU); inkLine([[gx, y + 40 * s], [gx, y + 150 * s]], 2.2 * s, mixCol(dk, PAL.cream, .55), 'inkfine', 0);
    const lobe = (cx, rx, ry, c, k2) => { boilSeed('syl' + key + cx); paint(ellPts(cx, hy, rx, ry, 18), { wash: c, fill: mixCol(c, PAL.ink, .15), fillOp: 50, tex: .4, ink: PAL.ink, sw }); };
    lobe(x - 30 * s, 36 * s, 84 * s, mixCol(beta, PAL.ink, .12)); lobe(x + 30 * s, 36 * s, 84 * s, mixCol(col, PAL.ink, .12));   // back pair
    lobe(x - 56 * s, 38 * s, 88 * s, col); lobe(x + 56 * s, 38 * s, 88 * s, col);
    boilSeed('sym' + key); paint(ellPts(x, hy, 44 * s * (1 + .12 * sq), 96 * s * (1 - .08 * sq), 20), { wash: beta, fill: mixCol(beta, PAL.ink, .15), fillOp: 50, tex: .4, ink: PAL.ink, sw });
    boilSeed('syr' + key);                                                 // the c-ring and the a-subunit, in the membrane
    paint(ellPts(x - 96 * s, y, 26 * s, 40 * s, 14), { wash: mixCol(dk, PAL.cream, .1), ink: PAL.ink, sw });
    paint(rrPts(x - 78 * s, y - 40 * s, 156 * s, 80 * s, 30 * s, 1), { wash: col, ink: PAL.ink, sw });
    for (let i = 0; i < 8; i++) { const f = frac(i / 8 + rot), xx = x - 70 * s + f * 140 * s, w = Math.sin(f * Math.PI); if (w > .15) inkLine([[xx, y - 32 * s * w], [xx, y + 32 * s * w]], 1.3 * s, dk, 'inkfine', 0); }
    return { head: [x, hy], out: [x + 110 * s, hy + 30 * s], inn: [x - 110 * s, hy + 10 * s] };
  }
  function wedge(cx, cy, r, a0, a1, col, key, o = {}) {             // a slice of a painted disc
    boilSeed('wg' + key);
    const P = [[cx, cy]]; for (let i = 0; i <= 10; i++) { const a = lerp(a0, a1, i / 10); P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    paint(P, { wash: col, fill: mixCol(col, Z.Adk, .5), fillOp: 50, tex: .4, ink: PAL.ink, sw: o.sw ?? 1.1 });
  }
  function muscle(x, y, s, con, t, key) {                          // a bundle of three striped muscle fibres; con 0..1 contracts it
    const len = 300 * s * (1 - .22 * con), th = 34 * s * (1 + .25 * con);
    for (let j = 0; j < 3; j++) {
      boilSeed('mu' + key + j);
      const yy = y + (j - 1) * th * .95, P = [[x - len, yy], [x, yy + 4 * Math.sin(t + j)], [x + len, yy]];
      paint(ribbon(P, th * .7, th * .7), { wash: sp(mixCol(Z.myo, PAL.cream, .12 * j)), fill: Z.myoDk, fillOp: 50, tex: .4, ink: PAL.ink, sw: 1 });
      for (let i = 1; i < 12; i++) { const xx = x - len + i * len * 2 / 12; inkLine([[xx, yy - th * .3], [xx, yy + th * .3]], 1.1, mixCol(Z.myoDk, PAL.ink, .2), 'inkfine', 0); }
    }
    return [x, y - th * 1.6];
  }

  // ================================ B: the molecule and the pump (lavender board) ================================
  const B_END = L(8, -1.55), MOL = [990, 470], SM = 3.2, MEM = 640, PX = 1010, PS = 1.35;
  const SNAP = L(5, 1.5);
  const tbuild = t => kf(t, [[L(4, 1.8), 0], [L(4, 2.15), 1], [L(4, 3.0), 1], [L(4, 3.35), 2], [L(4, 4.6), 2], [L(4, 4.95), 3], [L(4, 5.0), 3], [L(4, 5.35), 4], [L(4, 5.4), 4], [L(4, 5.75), 5]], x => x);
  const memY = t => lerp(1320, MEM, ease(seg(t, L(6, 0), L(6, 1.3))));
  const DOCK = [PX - 72 * 1.3 - 6, MEM + 232];
  const adpB = t => t < L(6, 5.0) ? DOCK : [lerp(DOCK[0], 790, ease(seg(t, L(6, 5.0), L(6, 8.0)))) + 14 * wob(t, .11), lerp(DOCK[1], 930, ease(seg(t, L(6, 5.0), L(6, 8.0)))) + 9 * wob(t, .13, .4)];
  const openB = t => clamp(ease(seg(t, L(6, 6.5), L(6, 6.75))) - ease(seg(t, L(6, 10.6), L(6, 10.85))));
  const PIES = [[1500, 240], 160];
  function shotB(t, lt, dur) {
    K.setT(t);
    const toADP = easeIn(seg(t, B_END - 1.6, B_END)), ad = adpB(t);
    let c = kf(t, [[A_END, [960, 540, 1.0]], [L(4, .2), [960, 540, 1.0]], [L(4, 1.3), [990, 525, 1.32]], [L(5, 9.6), [990, 525, 1.32]], [L(6, .9), [960, 600, 1.0]],
      [L(7, .2), [960, 600, 1.0]], [L(7, 1.5), [960, 620, .84]]], ease);
    c = [lerp(c[0], ad[0] - 40, toADP), lerp(c[1], ad[1], toADP), lerp(c[2], 3.6, toADP)];
    cam(c, t);
    ground(Z.lav, t, { key: 'b', blob: Z.lavBlob, n: 7, x0: -300, sx: W + 600, y0: -200, sy: H + 400 });
    const my = memY(t), open = openB(t), pSq = .1 * spring(t, L(6, 6.5), 5, 16) + .1 * spring(t, L(6, 10.6), 5, 16);
    // the demonstrator ATP: built as a wave (L4), the last bond snaps (L5), then it drifts off (L6)
    const off = easeIn(seg(t, L(6, -.2), L(6, 1.4)));
    if (t > L(4, 1.6) && off < 1) {
      const jost = seg(t, L(4, 9.6), L(4, 10.2)) * (1 - seg(t, SNAP, SNAP + .3)), spr = seg(t, L(4, 10.2), L(4, 10.9)) * (t < SNAP ? 1 : 0);
      const fly = easeOut(seg(t, SNAP, SNAP + .6)), slide = 60 * ease(seg(t, SNAP, SNAP + .9));
      const x0 = MOL[0] - slide, y0 = MOL[1] - 640 * off;
      const p3home = [MOL[0] + 72 * SM, MOL[1] + 9 * SM], p3away = [MOL[0] + 72 * SM + 230, MOL[1] + 9 * SM + 80 - 640 * off];
      const g = atp(x0, y0, SM, { key: 'demo', t, build: tbuild(t), minus: seg(t, L(4, 7.6), L(4, 8.9)), jost, spring: spr, p3: t > SNAP ? arcPt(p3home, p3away, 90, fly) : null,
        hi: i => i === 4 ? near(t, L(5, .4), .3) + near(t, L(5, 1.05), .3) : 0 });
      if (t > SNAP - 1.6 && t < SNAP) {                               // point first: a ring on the last bond
        const bx = (g.P[1][0] + g.P[2][0]) / 2, by = g.P[1][1];
        for (const tt of [L(5, .3), L(5, 1.0)]) { const k = seg(t, tt, tt + .6); if (k > 0 && k < 1) { boilSeed('snr' + tt); inkLine(ellPts(bx, by, 30 + 18 * k, 30 + 18 * k, 24).concat([[bx + 30 + 18 * k, by]]), 4 * (1 - k), Z.goldDk, 'ink', .5); } }
      }
      if (jost > .05) for (let i = 0; i < 2; i++) {                    // repulsion: little arcs between the crowded charges
        const a = g.P[i], b = g.P[i + 1], mx = (a[0] + b[0]) / 2, mY = a[1] - 30 * SM; boilSeed('rep' + i);
        for (const sd of [-1, 1]) inkLine([[mx + sd * 6, mY - 10], [mx + sd * 12, mY], [mx + sd * 6, mY + 10]], 2 * jost, Z.Pdk, 'ink', .6);
      }
      const bk = seg(t, SNAP, SNAP + .8);                              // the snap: a gold burst where the bond was
      if (bk > 0 && bk < 1) { const bx = MOL[0] + 59 * SM - slide, by = MOL[1] + 9 * SM; boilSeed('snapB'); paint(ellPts(bx, by, 40 + 90 * easeOut(bk), 40 + 90 * easeOut(bk), 20), { wash: Z.gold2, washOp: 200 * (1 - bk), ink: null }); K.burst(bx, by, 70, bk, Z.goldDk, 'snapb'); }
      const ek = seg(t, L(5, 4.9), L(5, 7.6)), ef = 1 - seg(t, L(5, 8.0), L(5, 9.2));   // L5: the energy blooms in the gap
      if (ek > 0 && ef > 0) for (let i = 0; i < 16; i++) { const a = i * 2.4, r = (40 + 120 * hash(i + 4)) * easeOut(ek), bx = MOL[0] + 110 * SM - 40 + Math.cos(a) * r, by = MOL[1] + 10 + Math.sin(a) * r * .7 - 30 * ek;
        boilSeed('ef' + i); paint(starPts(bx, by, (9 + 6 * hash(i)) * ef * (1 + .25 * Math.sin(t * 8 + i)), .42, 4, t + i), { wash: Z.gold2, ink: Z.goldDk, sw: .7 }); }
      const sk = popIn(t, L(5, 7.3), .4) * (1 - seg(t, L(6, .2), L(6, .7)));        // the spring image
      if (sk > .02) { push(); translate(MOL[0] - 70, MOL[1] + 150 - 640 * off); scale(sk); translate(-(MOL[0] - 70), -(MOL[1] + 150)); bigSpring(MOL[0] - 170, MOL[1] + 150, 300, clamp(easeOut(seg(t, L(5, 8.6), L(5, 8.85))) + .15 * spring(t, L(5, 8.85), 4, 16), 0, 1.2), 1.3, 'bsp'); pop(); }
    }
    // L6: the membrane slides up with its pump; the marked ATP docks and pays with its phosphate
    if (my < 1300) {
      const pumpsX = [PX, 460, 735, 1285, 1560];
      membraneH(c[0] - 1300, c[0] + 1300, my, t, 'mb', { gaps: pumpsX.filter((_, j) => j === 0 || t > L(7, .2)) });
      pumpsX.forEach((x, j) => {
        if (j === 0) return pump(x, my, PS, open, t, "p0", { sq: pSq });
        const k = popIn(t, L(7, .2) + j * .15, .4); if (k <= .02) return;
        const o2 = .5 + .5 * Math.sin(t * 2.6 + j * 1.7);
        push(); translate(x, my); scale(k); translate(-x, -my); pump(x, my, 1.1, ease(o2), t, "p" + j); pop();
      });
      // ions: three Na⁺ bound inside, two K⁺ waiting outside
      for (let j = 0; j < 3; j++) {
        const t0 = L(6, 8.07) + j * .3, k = easeOut(seg(t, t0, t0 + .7)), home = [PX + (j - 1) * 22, my + 24 + (j % 2) * 20], away = [PX + (j - 1) * 110, my - 330 - 20 * j];
        const p = k > 0 ? arcPt(home, away, 40, k) : home; ion(p[0] + (k >= 1 ? 8 * wob(t, .2, j) : 0), p[1], 1.5, Z.na, 'na' + j);
      }
      for (let j = 0; j < 2; j++) {
        const t0 = L(6, 9.77) + j * .4, kin = ease(seg(t, t0, t0 + .5)), kout = ease(seg(t, L(6, 10.75), L(6, 11.5)));
        const wait = [PX + (j ? 70 : -70) + 8 * wob(t, .17, j), my - 210 + 6 * wob(t, .13, j)], inn = [PX + (j - .5) * 20, my - 16], out = [PX + (j ? 90 : -90), my + 250];
        const p = kout > 0 ? lerp2(inn, out, kout) : lerp2(wait, inn, kin); ion(p[0], p[1], 1.5, Z.k, 'k' + j);
      }
      // the marked ATP swims in, docks, hands over its last phosphate; the ADP (still marked) drifts free
      if (t > L(6, 3.0)) {
        const k = easeOut(seg(t, L(6, 3.0), L(6, 4.4))), hop = seg(t, L(6, 4.6), L(6, 5.0));
        const p = t < L(6, 5.0) ? lerp2([-150, MEM + 230], DOCK, k) : ad;
        atp(p[0], p[1] + (t < L(6, 4.4) ? 8 * Math.sin(t * 3) : 0), 1.3, { key: 'mk', t, np: hop > 0 ? 2 : 3, mark: true });
        const sock = [PX + 30, my + 98], from = [DOCK[0] + 72 * 1.3, DOCK[1] + 9 * 1.3];
        const rel = easeIn(seg(t, L(6, 10.7), L(6, 11.6)));
        if (hop > 0) { const q = hop < 1 ? arcPt(from, sock, 50, ease(hop)) : rel > 0 ? lerp2(sock, [PX + 120, my + 320], rel) : sock; pBead(q[0], q[1], 1.3, 'hopP'); }
        if (hop > 0) K.burst(sock[0], sock[1], 36, seg(t, L(6, 5.0), L(6, 5.4)), PAL.ink, 'clk');
      }
    }
    // L7: the pie of the resting budget; a quarter pours into the pumps, the rest to a myosin head, a ribosome and Pip's hand
    const pk = popIn(t, L(7, 1.4), .45);
    const myS = ease(seg(t, L(7, 6.6), L(7, 7.1))) - ease(seg(t, L(7, 7.6), L(7, 8.2))) * 0;
    const MYO = [1330, 1020], RIB = [1760, 820];
    if (pk > .02) {
      const [[pcx, pcy], pr] = PIES, Q = Math.PI / 2;
      const dests = [[PX, my - 140], [MYO[0], MYO[1] - 90], [RIB[0], RIB[1] - 80], null];
      const tFly = [L(7, 3.4), L(7, 5.9), L(7, 8.4), L(7, 10.0)];
      for (let j = 0; j < 4; j++) {
        const a0 = -Q + j * Q + .02, a1 = a0 + Q - .04, lift = ease(seg(t, tFly[j] - .6, tFly[j])), fk = seg(t, tFly[j], tFly[j] + 1.0);
        if (fk >= 1) continue;
        const dir = (a0 + a1) / 2, cx = pcx + Math.cos(dir) * 26 * lift, cy = pcy + Math.sin(dir) * 26 * lift;
        let tgt = dests[j]; if (!tgt) { const hp = K.hand(PIP_B(t)[0], PIP_B(t)[1], 30, [1.6, -3.6]); tgt = hp; }
        const p = arcPt([cx, cy], tgt, 120, easeIn(fk)), sc = pr * pk * (1 - .75 * fk);
        wedge(p[0] - Math.cos(dir) * sc * .4 * fk, p[1] - Math.sin(dir) * sc * .4 * fk, sc, a0, a1, mixCol(Z.A, Z.P, .2), 'w' + j);
      }
      for (let i = 0; i < 18; i++) {                                  // the quarter rains onto the pumps as specks
        const t0 = L(7, 4.4) + i * .05, k = seg(t, t0, t0 + .6); if (k <= 0 || k >= 1) continue;
        speck(PX - 300 + hash(i + 5) * 600, lerp(my - 160, my - 60, easeIn(k)), .9, 'qr' + i);
      }
    }
    if (t > L(7, 5.0)) {
      const mk = popIn(t, L(7, 5.0), .4);
      push(); translate(MYO[0], MYO[1]); scale(mk); translate(-MYO[0], -MYO[1]);
      const head = muscle(MYO[0], MYO[1], 1.1, ease(seg(t, L(7, 6.9), L(7, 7.2))) - ease(seg(t, L(7, 8.0), L(7, 8.6))) * .7, t, 'my');
      pop();
      const rk = popIn(t, L(7, 7.6), .4);
      if (rk > .02) {
        const n = 4 + (t > L(7, 9.1) ? 1 : 0), chain = []; for (let i = 0; i < n; i++) chain.push([RIB[0] - 20 + 8 * Math.sin(i), RIB[1] - 90 - i * 15]);
        K.ribosome(RIB[0], RIB[1], 0, 1.15 * rk, t, { key: 'rib', chain });
        K.burst(RIB[0], RIB[1] - 90 - (n - 1) * 15, 26, seg(t, L(7, 9.1), L(7, 9.5)), PAL.ink, 'ribb');
      }
      for (const [j, sp0] of [[0, [PX + 40, my - 150]], [1, [MYO[0] + 40, MYO[1] - 120]], [2, [RIB[0] + 50, RIB[1] - 140]]]) {   // each user flips a phosphate like a coin
        const k = seg(t, L(7, 9.77) + j * .25, L(7, 10.8) + j * .25); if (k <= 0 || k >= 1) continue;
        const y = sp0[1] - 90 * Math.sin(k * Math.PI);
        push(); translate(sp0[0], y); scale(Math.abs(Math.cos(k * 3 * Math.PI)) * .9 + .1, 1); translate(-sp0[0], -y); pBead(sp0[0], y, 1.4, 'coin' + j); pop();
      }
    }
    // Pip hosts bottom-left; in L6 it swims over and shoves the pump
    const [pxB, pyB] = PIP_B(t);
    const mood = K.act(t, [[A_END, 'calm', { lookX: .8, lookY: -.5 }], [L(4, 2.0), 'wow', { lookX: .9, lookY: -.6 }], [L(4, 5.8), 'calm', { lookX: .9, lookY: -.6 }],
      [L(4, 9.9), 'worried', { lookX: .9, lookY: -.6 }], [L(5, .4), 'calm', { lookX: .9, lookY: -.7 }], [L(5, 1.8), 'wow', { lookX: .9, lookY: -.6, leaf: -1.1 }],
      [L(5, 5.4), 'happy', { lookX: .9, lookY: -.6 }], [L(5, 8.9), 'excited'], [L(6, 1.0), 'calm', { lookX: .9, lookY: -.3 }],
      [L(6, 5.8), 'strain', { armF: [.45, 2.7], armB: [.25, 2.4], lookX: 1, rot: .1 }], [L(6, 11.2), 'smug', { lookX: .6 }], [L(7, 2.6), 'calm', { lookX: .9, lookY: -.6 }],
      [L(7, 6.7), 'wow', { lookX: .9, lookY: .2 }], [L(7, 10.3), 'smug', { armF: [1.0, 2.6], lookX: .7, lookY: -.6 }]]);
    host(pxB, pyB, 30, t, [[0, 'calm']], { ...mood }, 'pb');
    if (t > L(7, 11.0)) for (let j = 0; j < 3; j++) {                   // three ATP in Pip's raised hand, glinting like coins
      const hp = K.hand(pxB, pyB + 7 * Math.sin(t * 2.1), 30, [1.6, -3.6]); atp(hp[0] - 20 + j * 22, hp[1] - 12 - j * 16, .32, { key: 'hc' + j, t });
      K.sparkle(hp[0] + 10 + j * 20, hp[1] - 30 - j * 16, 16, frac((t - L(7, 11.0)) * .8 + j * .33), PAL.cream);
    }
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, ['#CDBFE3', Z.lav]);
    flash(seg(lt, dur - .4, dur) * 1.0, PAL.cream);
  }
  const PIP_B = t => [kf(t, [[L(6, 4.8), 330], [L(6, 6.0), 850], [L(6, 10.9), 850], [L(7, .9), 330]], ease), 900];

  // ================================ C: the cycle (cytoplasm, the mitochondrion, the inner membrane) ================================
  const C1_END = L(11, 1.0), C2_END = L(12, .2), C_END = L(13, -1.5);
  const MITO = [1500, 500], LC = [880, 500], LRX = 620, LRY = 215;
  const loopPt = th => [LC[0] + LRX * Math.cos(th * TAU), LC[1] + LRY * Math.sin(th * TAU)];
  const thC = t => t < L(8, 9.0) ? 0 : t < L(9, .3) ? 6 * Math.pow(ease(seg(t, L(8, 9.0), L(9, .3))), 1.3) : t < L(9, 4.1) ? 6 + ease(seg(t, L(9, .3), L(9, 3.7))) : 7 + ease(seg(t, L(9, 4.1), L(9, 6.1)));
  function cytoBg(t, key) {
    ground(Z.cyto, t, { key, blob: '#FBEBDD', n: 6, x0: -300, sx: W + 600, y0: -200, sy: H + 400 });
    K.cytoplasm(t, { key: key + 'c', mito: false, er: [1350, 120], ribos: 22 });
    K.motes(t, 18, mixCol(Z.cytoDk, Z.cyto, .3), { key });
  }
  function hourglass(x, y, s, k, key) {                               // k: 0 full top … 1 all run through
    boilSeed('hg' + key);
    const hw = h => (6 + 34 * h / 80) * s;                                // the glass's half-width at height h (in px of s) from the waist
    const G = [[x - 40 * s, y - 80 * s], [x + 40 * s, y - 80 * s], [x + 6 * s, y], [x + 40 * s, y + 80 * s], [x - 40 * s, y + 80 * s], [x - 6 * s, y]];
    paint(G, { wash: '#F4FAFC', washOp: 200, ink: null, curv: 0 });
    const top = 1 - k, ht = 72 * Math.sqrt(top), hb = 70 * Math.sqrt(k);   // sand heights above / below the waist
    if (ht > 2) paint([[x - hw(ht) + 3 * s, y - ht * s], [x + hw(ht) - 3 * s, y - ht * s], [x + 4 * s, y - 3 * s], [x - 4 * s, y - 3 * s]], { wash: Z.glu, ink: null, curv: 0 });
    if (hb > 2) { const yb = y + 77 * s, yt = y + (80 - hb) * s, sh = Math.min(8, hb * .4), w0 = hw(80 - 3) - 2 * s, w1 = Math.max(0, hw(80 - hb + sh) - 2.5 * s);   // the pile's shoulder: as wide as the glass at that depth
      paint([[x - w0, yb], [x + w0, yb], [x + w1, yt + sh * s], [x, yt - 6 * s * Math.min(1, hb / 20)], [x - w1, yt + sh * s]], { wash: Z.glu, ink: null, curv: .2 }); }
    if (k > 0 && k < 1) inkLine([[x, y], [x, y + (80 - hb) * s]], 1.4 * s, Z.gluDk, 'inkfine', 0);
    inkLine([G[0], G[5], G[4]], 1.6, PAL.ink, 'ink', .15); inkLine([G[1], G[2], G[3]], 1.6, PAL.ink, 'ink', .15);
    paint(rrPts(x - 50 * s, y - 92 * s, 100 * s, 12 * s, 5 * s), { wash: Z.brass, ink: PAL.ink, sw: 1 });
    paint(rrPts(x - 50 * s, y + 80 * s, 100 * s, 12 * s, 5 * s), { wash: Z.brass, ink: PAL.ink, sw: 1 });
  }
  function vertMembrane(x, t, key) {                                  // the cell membrane on the left edge, with one pump
    push(); translate(x, 560); rotate(-Math.PI / 2); translate(-x, -560);
    membraneH(x - 900, x + 900, 560, t, key, { gaps: [x] });
    pump(x, 560, .95, .5 + .5 * Math.sin(t * 2.2), t, key + 'p');
    pop();
  }
  const PIPX_C = t => t < L(10, 2.6) ? kf(t, [[L(9, 6.9), 420], [L(9, 9.3), 1460]], x => x < .5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x)) : kf(t, [[L(10, 3.0), 1460], [L(10, 8.6), 1270]], ease);
  function shotC1(t, lt, dur) {
    K.setT(t);
    const into = easeIn(seg(t, L(11, 0), C1_END));
    let c = kf(t, [[B_END, [700, 700, 2.0]], [B_END + 1.5, [960, 560, 1.0]]], ease);
    const fol = ease(seg(t, L(9, 6.0), L(9, 6.9))) * (1 - ease(seg(t, L(10, 12.6), L(11, -.2))));
    if (fol > 0) { const xq = clamp(PIPX_C(t), 760, 1240); c = [lerp(c[0], xq, fol), lerp(c[1], 740, fol), lerp(c[2], 1.3, fol)]; }
    c = [lerp(c[0], MITO[0], into), lerp(c[1], MITO[1], into), lerp(c[2], 5.5, into)];
    cam(c, t);
    cytoBg(t, 'c1');
    vertMembrane(150, t, 'vm');
    const lit = near(t, L(8, 7.3), .35) + near(t, L(9, .35), .3);
    mitoIcon(MITO[0], MITO[1], 270, 140, t, 'm1', { lit: .4 * lit });
    // the loop path, drawn as dashes (L8), and the marked molecule riding it
    const dk = seg(t, L(8, 8.2), L(8, 9.0)), th = thC(t), spd = (thC(t + .03) - thC(t - .03)) / .06;
    if (dk > 0) { boilSeed('loopd'); const n = 40; for (let i = 0; i < n * dk; i++) { const a = i / n, b = a + .5 / n; inkLine([loopPt(a), loopPt((a + b) / 2), loopPt(b)], 2.4, mixCol(Z.goldDk, Z.cyto, .3), 'ink', .5); } }
    if (spd > 1.1) { boilSeed('blur'); const P = []; for (let i = 0; i <= 48; i++) P.push(loopPt(i / 48)); paint(ribbon(P, 34, 34), { wash: Z.A, washOp: clamp((spd - 1.1) * 120, 0, 150), ink: null }); }
    // before the loop: the spent ADP tumbles, then rides with a phosphate to the mitochondrion
    const go = ease(seg(t, L(8, 3.56), L(8, 7.0))), inM = seg(t, L(8, 7.0), L(8, 7.4));
    if (t < L(8, 7.4)) {
      const p = lerp2([760 + 20 * wob(t, .1), 600 + 14 * wob(t, .13)], [MITO[0] - 210, MITO[1] + 20], go);
      push(); translate(p[0], p[1]); rotate(.3 * Math.sin(t * 1.3) * (1 - go)); scale(1 - .6 * inM); translate(-p[0], -p[1]);
      atp(p[0], p[1], 1.8, { key: 'mk', t, np: 2, mark: true }); pop();
      const pi = lerp2([980 + 10 * wob(t, .15), 680 + 12 * wob(t, .11)], [MITO[0] - 130, MITO[1] + 50], ease(seg(t, L(8, 3.9), L(8, 7.0))));
      if (t > L(8, 3.3)) pBead(pi[0], pi[1], 1.8 * (1 - .6 * inM) * popIn(t, L(8, 3.3), .3), 'cpi');
    } else if (t > L(8, 7.8)) {
      const out = ease(seg(t, L(8, 7.8), L(8, 8.6))), base = loopPt(frac(th)), p = out < 1 ? lerp2([MITO[0] - 140, MITO[1] + 30], base, out) : base;
      const sq = Math.min(.5, spd * .08);
      push(); translate(p[0], p[1]); scale(1 + sq, 1 - sq * .5); translate(-p[0], -p[1]);
      atp(p[0], p[1], 1.6, { key: 'mk', t, mark: true }); pop();
      K.sparkle(p[0] - 40, p[1] - 40, 40, seg(t, L(8, 7.8), L(8, 8.6)), Z.gold2);
      K.sparkle(loopPt(0)[0] - 40, loopPt(0)[1] - 40, 36, seg(t, L(9, .3), L(9, 1.0)), Z.gold2);
      K.burst(loopPt(.5)[0], loopPt(.5)[1], 50, seg(t, L(9, 2.0), L(9, 2.4)), PAL.ink, 'lpb');
    }
    const hk = popIn(t, L(9, 3.9), .4) * (1 - seg(t, L(9, 6.6), L(9, 7.0)));
    if (hk > .02) { push(); translate(LC[0], LC[1]); scale(hk); translate(-LC[0], -LC[1]); hourglass(LC[0], LC[1], 1.6, seg(t, L(9, 4.1), L(9, 6.1)), 'hg'); pop(); }
    // Pip: hosting, then the sprint (L9), flattened, then the backpack (L10)
    const DASH0 = L(9, 6.9), DASH1 = L(9, 9.3), FLAT = DASH1;
    if (t < L(9, 6.5)) {
      host(420, 940, 30, t, [[B_END, 'calm', { lookX: .8 }], [L(8, .3), 'worried', { lookX: .9, lookY: -.6 }], [L(8, 2.8), 'idea'], [L(8, 4.5), 'calm', { lookX: 1, lookY: -.5 }],
        [L(8, 7.6), 'happy', { lookX: 1, lookY: -.6 }], [L(8, 10.0), 'wow', { lookX: .6, lookY: -.6 }], [L(9, .6), 'calm', { lookX: .7, lookY: -.6 }], [L(9, 4.2), 'wow', { lookX: .9, lookY: -.9 }]], {}, 'pc');
    } else {
      const xP = PIPX_C(t);
      let o = K.act(t, [[L(9, 6.5), 'excited', { lookX: 1 }], [L(10, -.2), 'deadpan'], [L(10, .5), 'calm', { lookX: -1, lookY: .4 }], [L(10, 2.6), 'strain', { lookX: -.6 }],
        [L(10, 9.5), 'wow', { lookX: -1, lookY: .2 }], [L(10, 10.9), 'laugh'], [L(10, 12.0), 'happy', { armF: [1.1, 2.5] }]]);
      if (t < DASH0) o = TOON.mix(o, { sq: .2 * ease(seg(t, L(9, 6.5), DASH0)) });
      else if (t < DASH1) o = TOON.mix(o, TOON.dash(t, { dir: 1, speed: 1.6 }));
      o = TOON.mix(o, TOON.flatten(t, FLAT, { hold: 2.6 }));
      const heavy = seg(t, L(10, 2.6), L(10, 3.2)) * (1 - seg(t, L(10, 10.3), L(10, 10.6)));
      if (heavy > 0) o = TOON.mix(o, { sq: .2 * heavy, emote: 'sweat', emoteK: 1, walk: t > L(10, 3.0) && t < L(10, 8.6) ? t * 3 : 0 });
      o = TOON.mix(o, jump(t, L(10, 10.8), L(10, 11.3), 1.3));
      const flipP = t > L(10, .2);
      const by = 940;
      if (heavy > .02 || (t > L(10, .2) && t < L(10, 10.9))) {           // the ATP heap: a second Pip's worth, then dumped
        const onBack = ease(seg(t, L(10, 2.3), L(10, 2.9))), dump = ease(seg(t, L(10, 10.3), L(10, 10.9)));
        const hx0 = 1150, back = [xP + 62 * (flipP ? 1 : -1), by - 6];
        const hp = onBack < 1 ? arcPt([hx0, by + 10], back, 140, onBack) : dump > 0 ? lerp2(back, [xP + 170, by + 8], dump) : back;
        const hk = popIn(t, L(10, .2), .45);
        heap(hp[0], hp[1], 78 * hk * (1 + .7 * dump), lerp(130, 178, onBack) * hk * (1 - .82 * dump), t, 'bp');
        if (near(t, L(10, 9.6), .5) > .05) { boilSeed('bpr'); const k = near(t, L(10, 9.6), .5); inkLine(ellPts(hp[0], hp[1] - 90, 100, 130, 24).concat([[hp[0] + 100, hp[1] - 90]]), 3 * k, Z.goldDk, 'ink', .5); }
      }
      TOON.pip(xP, by, 30, { ...o, flip: flipP, key: 'pc' });
      if (t < FLAT + .2) for (let j = 0; j < 5; j++) {                  // the muscle's ATP, a gauge over Pip's head
        const t0 = DASH0 + .2 + j * .45, k = seg(t, t0, t0 + .5); if (k >= 1) continue;
        const p = [xP - 88 + j * 44, by - 7.6 * 30 - 70 * easeOut(k)]; speck(p[0], p[1], 2.3 * (1 - k * .9), 'gauge' + j);
      }
      if (t > L(10, 9.2) && t < L(10, 13.6)) {                          // the fat droplet: small, glossy, the same gold inside
        const dk2 = popIn(t, L(10, 9.2), .4), hop = ease(seg(t, L(10, 10.4), L(10, 10.9)));
        const p = hop > 0 ? arcPt([1000, by - 30], [xP + 1.9 * 30, by - 3 * 30], 100, hop) : [1000, by - 30];
        boilSeed('fat'); paint(ellPts(p[0], p[1], 40 * dk2, 48 * dk2, 18), { wash: Z.fat, fill: Z.fatDk, fillOp: 60, tex: .3, ink: PAL.ink, sw: 1 });
        paint(ellPts(p[0] - 10 * dk2, p[1] - 14 * dk2, 7 * dk2, 10 * dk2, 10), { wash: '#FFFDF0', ink: null });
        if (near(t, L(10, 9.6), .5) > .05) { boilSeed('fatr'); const k = near(t, L(10, 9.6), .5); inkLine(ellPts(p[0], p[1], 46, 52, 20).concat([[p[0] + 46, p[1]]]), 3 * k, Z.goldDk, 'ink', .5); }
      }
      if (t > L(10, 11.8)) for (let j = 0; j < 3; j++) {                // small change: three ATP jingling in the palm
        const hp = K.hand(xP, by, 30, [-1.4, -4.6], { flip: false }); const bounce = Math.abs(Math.sin((t - L(10, 11.8)) * 7 + j)) * 14;
        atp(hp[0] - 24 + j * 22, hp[1] - 12 - bounce, .3, { key: 'ch' + j, t });
      }
    }
    camEnd();
    if (lt < .4) flash(1 - lt / .4, PAL.cream);
    flash(seg(lt, dur - .3, dur), PAL.cream);
  }
  // the rotor's turn: still until 141.8 s, then a third of a turn a second, then two turns a second
  const rotPh = t => { const a = L(11, 6.9), b = a + .6, c = L(11, 11.0), d = c + .8, v1 = .33, v2 = 2.0;
    if (t < a) return 0; if (t < b) return v1 * (t - a) * (t - a) / (2 * (b - a));
    const pb = v1 * (b - a) / 2; if (t < c) return pb + v1 * (t - b);
    const pc = pb + v1 * (c - b); if (t < d) { const u = t - c; return pc + v1 * u + (v2 - v1) * u * u / (2 * (d - c)); }
    return pc + v1 * (d - c) + (v2 - v1) * (d - c) / 2 + v2 * (t - d); };
  const rotInv = ph => { let lo = L(11, 6.9), hi = C2_END + 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (rotPh(m) < ph) lo = m; else hi = m; } return (lo + hi) / 2; };
  const IMY = 470, SXX = 1150;
  function shotC2(t, lt, dur) {
    K.setT(t);
    const c = kf(t, [[C1_END, [1150, 640, 1.8]], [L(11, 1.9), [960, 560, 1.0]], [L(11, 3.4), [960, 560, 1.0]], [L(11, 4.4), [1150, 620, 1.4]], [L(11, 11.0), [1150, 620, 1.4]], [L(11, 12.0), [1120, 600, 1.15]]], ease);
    cam(c, t);
    ground(Z.matrix, t, { key: 'c2', blob: Z.matrixBlob, n: 6, x0: -300, sx: W + 600, y0: 300, sy: 900 });
    boilSeed('ims'); paint(rectPts(c[0] - 1300, -900, 2600, IMY + 900), { wash: Z.ims, ink: null });
    for (let i = 0; i < 3; i++) { boilSeed('imsb' + i); paint(ellPts(200 + i * 700 + 40 * wob(t, .03, i), 200, 300, 120, 18, 6), { fill: Z.imsBlob, fillOp: 110, bleed: .25, ink: null }); }
    membraneH(c[0] - 1300, c[0] + 1300, IMY, t, 'im', { gaps: [SXX, 380, 700], col: '#E9A98F' });
    boilSeed('cxI'); paint(enzymePts(380, IMY + 20, 90, 70, t, { open: 0, seed: 1 }), { wash: '#B9ADE0', ink: PAL.ink, sw: 1 });
    boilSeed('cxIII'); paint(enzymePts(700, IMY, 70, 84, t, { open: 0, seed: 2 }), { wash: '#A9C9E6', ink: PAL.ink, sw: 1 });
    const ph = rotPh(t), S = synthase(SXX, IMY, 1.15, ph, t, 'sy');
    // H⁺ pour down through the rotor
    if (t > L(11, 5.3)) for (let i = 0; i < 16; i++) {
      const rate = .35 + .9 * seg(t, L(11, 10.8), L(11, 11.8)), f = frac((t - L(11, 5.3)) * rate + i / 16), x0 = SXX - 300 + hash(i + 40) * 380;
      const p = f < .6 ? lerp2([x0, IMY - 330], [SXX - 60 + (i % 3) * 18, IMY - 30], ease(f / .6)) : lerp2([SXX - 60 + (i % 3) * 18, IMY + 30], [SXX - 220 + hash(i) * 120, IMY + 200], (f - .6) / .4);
      if (f > .6 && f < .66) continue;
      boilSeed('hpl' + i); paint(ellPts(p[0], p[1], 9, 9, 10), { wash: Z.h, ink: PAL.ink, sw: .6 }); K.glyph('+', p[0], p[1], 9, mixCol(Z.h, PAL.ink, .6), 1.1);
    }
    // ATP leave the head, one per third of a turn
    const kMax = Math.floor(rotPh(t) * 3);
    for (let k = Math.max(1, kMax - 18); k <= kMax; k++) {
      const tb = rotInv(k / 3), a = t - tb; if (a < 0) continue;
      const lane = hash(k * 1.7), to = [SXX + 330 + 420 * lane + 60 * a, IMY + 330 + 240 * hash(k * 2.3) + 20 * wob(t, .2, k)];
      const p = a < .7 ? arcPt([S.out[0], S.out[1]], to, 60, easeOut(a / .7)) : to;
      if (p[0] > c[0] + 1100) continue;
      atp(p[0], p[1], .7 * clamp(a * 4, .3, 1), { key: 'sa' + (k % 24), t });
    }
    // the marked ADP goes in and comes out as ATP
    if (t > L(11, 8.0)) {
      const tin = ease(seg(t, L(11, 8.0), L(11, 9.1))), tout = easeOut(seg(t, L(11, 9.7), L(11, 10.6)));
      if (t < L(11, 9.2)) { const p = lerp2([SXX - 420, IMY + 440], [S.inn[0] - 20, S.inn[1]], tin); atp(p[0], p[1], 1.0 * (1 - .3 * tin), { key: 'mk', t, np: 2, mark: true }); }
      else if (t > L(11, 9.7)) { const p = lerp2(S.out, [SXX + 300, IMY + 300], tout); atp(p[0], p[1] + 6 * wob(t, .2), 1.0, { key: 'mk', t, mark: true }); K.sparkle(p[0] - 30, p[1] - 30, 34, seg(t, L(11, 9.8), L(11, 10.6)), Z.gold2); }
    }
    const pxx = kf(t, [[L(11, 3.6), 360], [L(11, 4.6), 700]], ease);
    host(pxx, 900, 30, t, [[C1_END, 'wow', { lookX: .8 }], [L(11, 2.0), 'calm', { lookX: .9, lookY: -.4 }], [L(11, 5.5), 'wow', { lookX: .8, lookY: -.8 }], [L(11, 8.4), 'calm', { lookX: .9, lookY: -.4 }],
      [L(11, 9.9), 'happy', { lookX: .9, lookY: -.3 }], [L(11, 11.3), 'excited']], {}, 'pc2');
    camEnd();
    if (lt < .4) flash(1 - lt / .4, PAL.cream);
    flash(seg(lt, dur - .35, dur), PAL.cream);
  }
  function shotC3(t, lt, dur) {
    K.setT(t);
    const c = kf(t, [[C2_END, [MITO[0], MITO[1], 2.2]], [C2_END + 1.1, [960, 560, 1.0]]], ease);
    cam(c, t);
    cytoBg(t, 'c3');
    vertMembrane(150, t, 'vm3');
    mitoIcon(MITO[0], MITO[1], 270, 140, t, 'm3');
    const GC = [880, 420], crack = L(12, 2.3), ck = seg(t, crack, crack + 1.1);
    if (t < crack + .25) { const p = lerp2([-140, 400], GC, easeOut(seg(t, C2_END, L(12, 2.0)))); push(); translate(p[0], p[1]); rotate(.4 * Math.sin(t * .8)); translate(-p[0], -p[1]); glucose(p[0], p[1], 2.4, 'glc3'); pop(); }
    if (ck > 0 && ck < 1) { boilSeed('gburst'); paint(ellPts(GC[0], GC[1], 60 + 200 * easeOut(ck), 60 + 200 * easeOut(ck), 24), { wash: Z.gold2, washOp: 190 * (1 - ck), ink: null }); K.burst(GC[0], GC[1], 140, ck, Z.goldDk, 'gb'); }
    const rowK = popIn(t, L(12, 5.4), .4);
    for (let j = 0; j < 8; j++) {                                    // a row of ADP waiting at the bottom right
      if (rowK <= .02) break;
      const arr = L(12, 7.7) + j * .14 + .8, x = 1110 + j * 100, y = 830 + 10 * wob(t, .12, j);
      atp(x, y, 1.0 * rowK, { key: 'row' + j, t, np: 2 + seg(t, arr - .05, arr + .15) });
      K.sparkle(x + 60, y - 40, 28, seg(t, arr, arr + .6), Z.gold2);
    }
    for (let i = 0; i < 24; i++) {                                   // the flecks of energy: a third into ATP, the rest to heat around Pip
      if (ck <= 0) break;
      const a = i * 2.39996 + .3, r = (70 + 190 * Math.sqrt(hash(i + 50))) * easeOut(ck), home = [GC[0] + Math.cos(a) * r + 10 * wob(t, .2, i), GC[1] + Math.sin(a) * r * .8 + 8 * wob(t, .17, i)];
      if (i < 8) {
        const t0 = L(12, 7.7) + i * .14, k = ease(seg(t, t0, t0 + .8)); if (k >= 1) continue;
        const p = k > 0 ? arcPt(home, [1110 + i * 100, 805], 80, k) : home;
        boilSeed('fl' + i); paint(starPts(p[0], p[1], 14 * (1 + .2 * Math.sin(t * 7 + i)), .42, 4, t + i), { wash: Z.gold2, ink: Z.goldDk, sw: .7 });
      } else {
        const t0 = L(12, 10.1) + (i - 8) * .06, k = ease(seg(t, t0, t0 + 1.6)), hb = [420 + Math.cos(i * 1.7) * (120 + 40 * hash(i)), 800 + Math.sin(i * 1.7) * (110 + 30 * hash(i + 1))];
        const p = lerp2(home, hb, k), col = mixCol(Z.gold2, Z.heat, k);
        boilSeed('ht' + i);
        if (k < .85) paint(starPts(p[0], p[1], 14 * (1 + .2 * Math.sin(t * 7 + i)), .42, 4, t + i), { wash: col, ink: mixCol(Z.goldDk, Z.heat, k), sw: .7 });
        if (k > .3) paint(ellPts(p[0], p[1], 60 * k, 44 * k, 16, 4), { wash: Z.heatLt, washOp: 110 * k, ink: null });
      }
    }
    const warm = seg(t, L(12, 10.6), L(12, 12.0));
    host(420, 900, 30, t, [[C2_END, 'calm', { lookX: .8, lookY: -.4 }], [L(12, 2.4), 'wow', { lookX: .9, lookY: -.7 }], [L(12, 5.8), 'calm', { lookX: 1, lookY: -.2 }],
      [L(12, 8.0), 'happy', { lookX: 1, lookY: .1 }], [L(12, 10.8), 'bliss']], { blush: .5 + .5 * warm }, 'pc3');
    camEnd();
    if (lt < .4) flash(1 - lt / .4, PAL.cream);
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, ['#E8DCC0', Z.board]);
  }


  // ---------- painted icons and arrows ----------
  function arrowAlong(P, k, col, w, key) {                          // a fat painted arrow that draws itself along a path
    if (k <= .02) return;
    const Tk = K.track(P, 8), L1 = Tk.L * clamp(k), hl = w * 1.6;
    if (L1 > hl + 4) { boilSeed('ar' + key); paint(ribbon(Tk.sub(0, L1 - hl * .6, 14), w * .8, w), { wash: col, ink: PAL.ink, sw: 1 }); }
    const [ex, ey, a] = Tk.at(L1), bx = ex - Math.cos(a) * hl, by = ey - Math.sin(a) * hl, nx = -Math.sin(a), ny = Math.cos(a);
    boilSeed('arh' + key); paint([[ex, ey], [bx + nx * w * 1.1, by + ny * w * 1.1], [bx - nx * w * 1.1, by - ny * w * 1.1]], { wash: col, ink: PAL.ink, sw: 1 });
  }
  function pumpIcon(x, y, s, t, key, o = {}) {                       // a pump in a short piece of membrane
    boilSeed('pi' + key);
    paint(ribbon([[x - 120 * s, y], [x + 120 * s, y]], 46 * s, 46 * s), { wash: mixCol(K.C.tail, PAL.cream, .2), ink: PAL.ink, sw: .8 });
    pump(x, y, .62 * s, .5 + .5 * Math.sin(t * 2.4), t, key, { col: o.col, sq: o.sq });
  }
  function mountainH(x, x0, x1, h) { const xm = (x0 + x1) / 2, w = (x1 - x0) * .25; return h * Math.exp(-Math.pow((x - xm) / w, 2)) * clamp((x - x0) / 40) * clamp((x1 - x) / 40); }
  function mountain(x0, x1, base, h, key, col = '#C7A27A') {
    boilSeed('mt' + key);
    const P = []; for (let i = 0; i <= 30; i++) { const x = lerp(x0, x1, i / 30); P.push([x, base - mountainH(x, x0, x1, h)]); }
    P.push([x1, base + 4], [x0, base + 4]);
    paint(P, { wash: sp(col), fill: sp(mixCol(col, '#7E5A3A', .5)), fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.2, curv: .2 });
  }
  function lockKey(x, y, s, kin, t, key) {                           // a painted padlock and a key sliding into it (kin 0..1)
    boilSeed('lk' + key);
    const SH = [[x - 30 * s, y - 30 * s], [x - 30 * s, y - 62 * s]];
    for (let i = 1; i < 12; i++) { const a = Math.PI + i / 12 * Math.PI; SH.push([x + Math.cos(a) * 30 * s, y - 62 * s + Math.sin(a) * 30 * s]); }
    SH.push([x + 30 * s, y - 62 * s], [x + 30 * s, y - 30 * s]);
    paint(ribbon(SH, 11 * s, 11 * s), { wash: '#C9CED6', fill: '#9AA2AE', fillOp: 50, tex: .3, ink: PAL.ink, sw: 1 });
    paint(rrPts(x - 52 * s, y - 40 * s, 104 * s, 86 * s, 16 * s), { wash: Z.brass, fill: Z.brassDk, fillOp: 60, tex: .4, ink: PAL.ink, sw: 1.2 });
    paint(ellPts(x, y, 9 * s, 9 * s, 10), { wash: PAL.ink, ink: null }); paint([[x - 5 * s, y + 4 * s], [x + 5 * s, y + 4 * s], [x + 3 * s, y + 24 * s], [x - 3 * s, y + 24 * s]], { wash: PAL.ink, ink: null });
    if (kin <= .02) return;
    const kx = lerp(x + 260 * s, x + 10 * s, ease(kin)), ky = y + 6 * s;
    boilSeed('ky' + key);
    paint(ellPts(kx + 92 * s, ky, 26 * s, 26 * s, 16), { wash: Z.gold, ink: PAL.ink, sw: 1 });
    paint(ellPts(kx + 92 * s, ky, 10 * s, 10 * s, 12), { wash: PAL.cream, ink: PAL.ink, sw: .8 });
    paint(rrPts(kx, ky - 6 * s, 70 * s, 12 * s, 4 * s), { wash: Z.gold, ink: PAL.ink, sw: .9 });
    paint(rectPts(kx + 8 * s, ky + 4 * s, 10 * s, 14 * s), { wash: Z.gold, ink: PAL.ink, sw: .8 }); paint(rectPts(kx + 26 * s, ky + 4 * s, 10 * s, 10 * s), { wash: Z.gold, ink: PAL.ink, sw: .8 });
  }
  function thermo(x, y, s, lvl, key) {                               // a thermometer, no numbers; lvl 0..1
    boilSeed('th' + key);
    paint(rrPts(x - 16 * s, y - 120 * s, 32 * s, 140 * s, 16 * s), { wash: '#F7F4EE', ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - 7 * s, y - 120 * s + (1 - lvl) * 120 * s, 14 * s, lvl * 120 * s + 20 * s, 7 * s), { wash: Z.red, ink: null });
    paint(ellPts(x, y + 30 * s, 28 * s, 28 * s, 16), { wash: Z.red, ink: PAL.ink, sw: 1.1 });
    for (let i = 0; i < 4; i++) inkLine([[x + 16 * s, y - 100 * s + i * 30 * s], [x + 28 * s, y - 100 * s + i * 30 * s]], 1, PAL.ink, 'inkfine', 0);
  }
  function cloud(cx, cy, rx, ry, k, from, key) {                     // a thought bubble with two little bubbles back to the thinker
    if (k <= .02) return; boilSeed('cl' + key);
    const q = backOut(k);
    for (let i = 0; i < 2; i++) { const p = lerp2(from, [cx - rx * .6, cy + ry * .7], .35 + i * .3), r = (10 + 8 * i) * q; paint(ellPts(p[0], p[1], r, r, 12), { wash: PAL.cream, ink: PAL.ink, sw: 1 }); }
    const P = []; for (let i = 0; i < 44; i++) { const a = i / 44 * TAU; P.push([cx + Math.cos(a) * rx * q * (1 + .07 * Math.sin(a * 8)), cy + Math.sin(a) * ry * q * (1 + .07 * Math.sin(a * 8))]); }
    paint(P, { wash: PAL.cream, ink: PAL.ink, sw: 1.2, curv: .3 });
  }

  // ================================ R1: the recap of the cycle (cream board) ================================
  const R1_END = L(14, -1.45);
  const LOOPL = (cy, h) => [[900, cy - h], [700, cy - h * .72], [640, cy], [700, cy + h * .72], [900, cy + h]];
  const LOOPR = (cy, h) => [[1020, cy + h], [1220, cy + h * .72], [1280, cy], [1220, cy - h * .72], [1020, cy - h]];
  function loopRide(f, cy, h) {                                      // a point once round the loop, f 0..1 (down the left, up the right)
    const A = K.track(LOOPL(cy, h)), B = K.track(LOOPR(cy, h));
    return f < .5 ? A.at(A.L * f * 2) : B.at(B.L * (f * 2 - 1));
  }
  function shotR1(t, lt, dur) {
    K.setT(t);
    cam([960, 540, 1.0], t, .6);
    ground(Z.board, t, { key: 'r1', blob: Z.boardBlob, n: 5, x0: -300, sx: W + 1400 });
    const cy = 530, h = 230;
    const litL = ease(seg(t, L(13, 1.1), L(13, 1.5))), litR = ease(seg(t, L(13, 4.0), L(13, 4.4)));
    arrowAlong(LOOPL(cy, h), ease(seg(t, L(13, .5), L(13, 1.1))), mixCol('#D8C9AE', Z.P, litL), 18 + 6 * litL, 'r1l');
    arrowAlong(LOOPR(cy, h), ease(seg(t, L(13, .6), L(13, 1.2))), mixCol('#D8C9AE', Z.gold, litR), 18 + 6 * litR, 'r1r');
    const pk = popIn(t, L(13, .9), .4), mk = popIn(t, L(13, 1.1), .4), psq = .15 * spring(t, L(13, 2.4), 5, 16);
    if (pk > .02) { push(); translate(470, cy); scale(pk); translate(-470, -cy); pumpIcon(470, cy, 1.2, t, 'r1p', { sq: psq }); pop(); }
    if (mk > .02) mitoIcon(1460, cy, 150 * mk, 80 * mk, t, 'r1m', { lit: .5 * near(t, L(13, 4.3), .4) });
    const ride = seg(t, L(13, 8.4), L(13, 10.4));
    const aK = popIn(t, L(13, .1), .4), dK = popIn(t, L(13, .35), .4);
    if (aK > .02) atp(960 + 40, cy - h - 20, 1.5 * aK, { key: 'r1a', t, hi: () => .5 * near(t, L(13, 1.2), .4) + .5 * near(t, L(13, 5.4), .4) });
    if (dK > .02) atp(960 + 40, cy + h + 20, 1.5 * dK, { key: 'r1d', t, np: 2, hi: () => .5 * near(t, L(13, 2.3), .4) + .5 * near(t, L(13, 4.2), .4) });
    const sL = seg(t, L(13, 1.3), L(13, 2.3)); if (sL > 0 && sL < 1) { const p = loopRide(sL * .5, cy, h), q = sL > .45 ? lerp2(p, [520, cy], (sL - .45) / .55) : p; boilSeed('r1s'); paint(starPts(q[0], q[1], 22, .4, 4, t * 3), { wash: Z.gold2, ink: Z.goldDk, sw: .8 }); }
    K.burst(470, cy, 80, seg(t, L(13, 2.3), L(13, 2.8)), PAL.ink, 'r1b');
    const sR = seg(t, L(13, 4.2), L(13, 5.4)); if (sR > 0 && sR < 1) { const q = sR < .3 ? lerp2([1400, cy], [1280, cy], sR / .3) : loopRide(.75 + (sR - .3) / .7 * .25, cy, h); boilSeed('r1s2'); paint(starPts(q[0], q[1], 22, .4, 4, t * 3), { wash: Z.gold2, ink: Z.goldDk, sw: .8 }); }
    const ek = seg(t, L(13, 7.5), L(13, 8.2));
    if (ek > 0) egg(960, lerp(-80, cy + 70, easeOut(ek)) - (ek >= 1 ? 0 : 0), 1.7, 'r1e', .08 * spring(t, L(13, 8.2), 5, 14));
    if (ride > 0 && ride < 1) { const p = loopRide(ride, cy, h); atp(p[0], p[1], .9, { key: 'mk', t, mark: true, np: ride < .5 ? 3 - seg(ride, .42, .5) : 2 + seg(ride, .92, 1) }); }
    // a little scale at the bottom left: the egg's worth vs a tiny Pip, levelling once the loop has turned
    const sa = lerp(.22, 0, ease(seg(t, L(13, 9.6), L(13, 10.4)))) + .05 * spring(t, L(13, 10.4), 4, 12), sc = [330, 760], sb = 130;
    if (t > L(13, 8.8)) { const k = popIn(t, L(13, 8.8), .4); push(); translate(sc[0], sc[1] + 120); scale(k); translate(-sc[0], -(sc[1] + 120));
      boilSeed('msc'); paint(rrPts(sc[0] - 6, sc[1], 12, 140, 4), { wash: Z.brass, ink: PAL.ink, sw: .8 });
      const e0 = [sc[0] - sb * Math.cos(sa), sc[1] - sb * Math.sin(sa)], e1 = [sc[0] + sb * Math.cos(sa), sc[1] + sb * Math.sin(sa)];
      paint(ribbon([e0, e1], 8, 8), { wash: Z.brass, ink: PAL.ink, sw: .8 });
      for (const e of [e0, e1]) { inkLine([[e[0], e[1]], [e[0] - 50, e[1] + 80]], .8, Z.brassDk, 'inkfine', 0); inkLine([[e[0], e[1]], [e[0] + 50, e[1] + 80]], .8, Z.brassDk, 'inkfine', 0); paint(ellPts(e[0], e[1] + 82, 56, 9, 16), { wash: Z.brass, ink: PAL.ink, sw: .8 }); }
      heap(e0[0], e0[1] + 76, 34, 52, t, 'msh', { sk: .6 });
      pip(e1[0], e1[1] + 76, 11, { ...pipFeel('happy', t), flip: true, noShadow: true, key: 'mpip' });
      pop(); }
    host(1690, 900, 28, t, [[C_END, 'calm', { lookX: -.8, lookY: -.4 }], [L(13, 2.4), 'happy', { lookX: -.9, lookY: -.3 }], [L(13, 5.6), 'calm', { lookX: -.9, lookY: -.4 }], [L(13, 8.4), 'love', { lookX: -.9 }]], {}, 'pr1');
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, ['#E8DCC0', Z.board]);
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, ['#E2C996', Z.sand]);
  }

  // ================================ D: the lab bench (activation energy, speed) ================================
  const D_END = L(17, -1.5), BENCH = 830, PD = [1600, 830];
  const SEPT = { pip: '#9C8466', pipDk: '#7A6448', belly: '#E3D3B4', leaf: '#A99A70', leafDk: '#7E7250', mouth: '#6B4F33' };
  function labBg(t, key, c) {
    ground(sp(Z.sand), t, { key, blob: sp(Z.sandBlob), n: 5, x0: -300, sx: W + 600, sy: 760 });
    boilSeed(key + 'sh'); inkLine([[c[0] - 1300, 300], [c[0] + 1300, 300]], 3, sp(mixCol(Z.sand, Z.benchDk, .45)), 'ink', 0);
    for (let i = 0; i < 4; i++) { const x = 180 + i * 520; boilSeed(key + 'fl' + i);
      paint([[x - 46, 298], [x - 13, 232], [x - 13, 196], [x + 13, 196], [x + 13, 232], [x + 46, 298]], { wash: sp(mixCol(Z.sand, Z.water, .25)), ink: sp(mixCol(Z.sand, PAL.ink, .3)), sw: .8 }); }
    boilSeed(key + 'bn');
    paint(rectPts(c[0] - 1400, BENCH, 2800, 800), { wash: sp(Z.bench), fill: sp(Z.benchDk), fillOp: 60, tex: .5, ink: null });
    inkLine([[c[0] - 1300, BENCH], [c[0] + 1300, BENCH]], 1.4, mixCol(Z.benchDk, PAL.ink, .3), 'ink', 0);
  }
  function omp(x, y, s, key, cx) {                                   // a pyrimidine ring with its carboxyl group (the V) on one corner
    boilSeed('omp' + key);
    const P = polyPts(x, y, 30 * s, 6, -Math.PI / 2);
    paint(P, { wash: sp(Z.rose), fill: sp(mixCol(Z.rose, Z.Pdk, .4)), fillOp: 50, tex: .4, ink: PAL.ink, sw: 1.1 * s, curv: .1 });
    if (cx) { const c0 = [P[1][0] + 22 * s, P[1][1] - 20 * s]; inkLine([P[1], c0], 2 * s, PAL.ink, 'ink', 0); co2(c0[0], c0[1], s, key + 'cx'); }
    return [P[1][0] + 22 * s, P[1][1] - 20 * s];
  }
  function co2(x, y, s, key, rot = 0) {                              // carbon with two oxygens
    boilSeed('co2' + key);
    const P = rotP([[-17 * s, -6 * s], [17 * s, -6 * s]], x, y, rot);
    for (const p of P) { inkLine([[x, y], p], 2 * s, PAL.ink, 'ink', 0); paint(ellPts(p[0], p[1], 9 * s, 9 * s, 10), { wash: sp(Z.O), ink: PAL.ink, sw: .8 }); }
    paint(ellPts(x, y, 10 * s, 10 * s, 10), { wash: sp('#4A4A55'), ink: PAL.ink, sw: .8 });
  }
  function dinosaur(x, y, s, t, walk, key, o = {}) {                 // a sauropod, side view, in old-photo browns; o.lie 0..1 lays it down
    const lie = ease(o.lie || 0), body = '#B39468', dk = '#86694A', far = '#977A55', by = 70 * lie * s, ll = 1 - .85 * lie;
    push(); translate(x, y);
    const leg = (lx, ph, c, k2) => { const st = 18 * s * Math.sin(walk * 2 + ph) * (1 - lie); boilSeed('dnl' + key + k2);
      paint(ribbon([[lx, -96 * s * ll], [lx + st * .5, -46 * s * ll], [lx + st + 30 * s * lie, 0]], 40 * s, 36 * s), { wash: c, ink: PAL.ink, sw: 1.1 });
      paint(ellPts(lx + st + 30 * s * lie, -4 * s, 24 * s, 8 * s, 12), { wash: dk, ink: PAL.ink, sw: .9 }); };
    leg(-92 * s, 1.6, far, 'a'); leg(48 * s, 4.7, far, 'b');
    const up = [[80, -150], [140, -230], [168, -320], [176, -372]], down = [[80, -150], [170, -130], [250, -80], [300, -50]];
    const N = up.map((u, i) => [lerp(u[0], down[i][0], lie) * s, lerp(u[1], down[i][1], lie) * s + (i ? 0 : by)]), hd = N[3];
    boilSeed('dnt' + key); paint(ribbon([[-100 * s, -128 * s + by], [-190 * s, -118 * s + by * .7], [-280 * s, -78 * s + by * .3], [-340 * s, -46 * s + by * .2]], 62 * s, 8 * s), { wash: body, ink: PAL.ink, sw: 1.1 });
    boilSeed('dnn' + key); paint(ribbon(N, 66 * s, 34 * s), { wash: body, ink: PAL.ink, sw: 1.1 });
    boilSeed('dnb' + key); paint(ellPts(0, -132 * s + by, 140 * s, 78 * s, 30), { wash: body, fill: dk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.3 });
    for (let i = 0; i < 4; i++) { boilSeed('dns' + key + i); paint(ellPts(-70 * s + i * 46 * s, -170 * s + by + 8 * Math.abs(i - 1.5) * s, 15 * s, 9 * s, 10), { wash: dk, ink: null }); }
    boilSeed('dnh' + key); paint(ellPts(hd[0] + 20 * s, hd[1] - 10 * s, 42 * s, 24 * s, 18, 0, -.12 + .3 * lie), { wash: body, ink: PAL.ink, sw: 1.1 });
    if (lie < .5) paint(ellPts(hd[0] + 30 * s, hd[1] - 18 * s, 5 * s, 6 * s, 8), { wash: '#3B2C1E', ink: null });
    else inkLine([[hd[0] + 24 * s, hd[1] - 16 * s], [hd[0] + 36 * s, hd[1] - 14 * s]], 1.4, '#3B2C1E', 'inkfine', .3);   // eyes closed
    leg(-62 * s, 0, body, 'c'); leg(78 * s, 3.1, body, 'd');
    pop();
  }
  function fern(x, base, g, i) {                                     // a fern frond, old-photo brown
    if (g <= .02) return; boilSeed('fern' + i);
    const lean = (i % 2 ? 1 : -1) * 30, P = [[x, base], [x + lean * .3, base - 90 * g], [x + lean, base - 180 * g]];
    inkLine(P, 2.4, '#6E5A3C', 'ink', .5);
    const T = K.track(P);
    for (let j = 1; j <= 6; j++) { const [px, py, a] = T.at(T.L * j / 7), len = 34 * g * (1 - j / 8);
      for (const sd of [-1, 1]) { const b = a + sd * 1.1; paint(ellPts(px + Math.cos(b) * len * .5, py + Math.sin(b) * len * .5, len * .5, len * .16, 10, 0, b), { wash: '#9C8659', ink: '#5C4A32', sw: .7 }); } }
  }
  function bones(x, y, s, k, key) {                                  // the same animal as a skeleton, lying where it lay down
    if (k <= .02) return;
    push(); translate(x, y);
    const col = '#EFE4CC', ink = '#6B5A40';
    const spine = [[-330 * s, -40 * s], [-200 * s, -60 * s], [-60 * s, -84 * s], [80 * s, -84 * s], [190 * s, -66 * s], [280 * s, -46 * s]];
    boilSeed('bns' + key); paint(ribbon(spine, 16 * s * k, 6 * s * k), { wash: col, ink, sw: .9 });
    for (let i = 0; i < 8; i++) { const bx = -100 * s + i * 28 * s; boilSeed('bnr' + key + i);
      paint(ribbon([[bx, -82 * s], [bx + 14 * s, -48 * s], [bx + 8 * s, -12 * s]], 9 * s * k, 6 * s * k), { wash: col, ink, sw: .7 }); }
    for (const lx of [-90, 70]) { boilSeed('bnl' + key + lx); paint(ribbon([[lx * s, -20 * s], [lx * s + 50 * s, -8 * s]], 12 * s * k, 10 * s * k), { wash: col, ink, sw: .7 }); }
    boilSeed('bnk' + key); paint(ellPts(312 * s, -48 * s, 34 * s * k, 20 * s * k, 14, 0, .2), { wash: col, ink, sw: .9 });
    paint(ellPts(318 * s, -52 * s, 6 * s * k, 6 * s * k, 8), { wash: ink, ink: null });
    pop();
  }
  function tube(x, top, bot, w, liquid, key, col) {
    boilSeed('tb' + key);
    paint(rrPts(x - w / 2, top + (bot - top) * (1 - liquid), w, (bot - top) * liquid, w * .45), { wash: col, washOp: 200, ink: null });
    paint(rrPts(x - w / 2, top, w, bot - top, w * .48), { wash: '#F4FAFC', washOp: 70, ink: PAL.ink, sw: 1.2 });
    paint(ellPts(x, top, w * .55, 10, 16), { wash: '#F4FAFC', washOp: 120, ink: PAL.ink, sw: 1 });
    inkLine([[x - w * .3, top + 20], [x - w * .3, bot - 40]], 2, '#FFFFFF', 'inkfine', 0);
  }
  function dropper(x, y, s, col, key, sq = 0) {
    boilSeed('dp' + key);
    paint(rrPts(x - 9 * s, y - 70 * s, 18 * s, 80 * s, 6 * s), { wash: '#EEF5F7', washOp: 200, ink: PAL.ink, sw: 1 });
    paint(rrPts(x - 7 * s, y - 40 * s, 14 * s, 46 * s, 5 * s), { wash: col, ink: null });
    paint(ellPts(x, y - 92 * s, 20 * s * (1 + sq * .3), 26 * s * (1 - sq * .3), 16), { wash: '#E46A5C', ink: PAL.ink, sw: 1 });
  }
  function cloudPts(cx, cy, rx, ry, n, seed) {                       // a cauliflower outline: an ellipse made of bumps
    const P = []; for (let i = 0; i < n * 6; i++) { const a = i / (n * 6) * TAU, f = frac(i / 6), b = 1 + .1 * Math.sin(f * Math.PI) + .03 * Math.sin(i * 1.7 + seed);
      P.push([cx + Math.cos(a) * rx * b, cy + Math.sin(a) * ry * b]); }
    return P;
  }
  function foam(x, top, bot, w, k, t) {                              // liver extract + H₂O₂: foam fills the tube, domes over the mouth, drips
    const FC = '#FFFBF2', FI = mixCol('#D9CDB8', PAL.ink, .2), sur = lerp(bot - 150, top + 10, k);
    boilSeed('fmin'); paint(rrPts(x - w / 2 + 6, sur, w - 12, bot - sur - 6, w * .42), { wash: FC, ink: null });
    for (let i = 0; i < 12; i++) { const by = lerp(bot - 30, top + 20, hash(i + 2)); if (by < sur + 14) continue; boilSeed('fmb' + i);
      inkLine(ellPts(x + (hash(i + 5) - .5) * (w - 40), by + 6 * Math.sin(t * 4 + i), 8 + 8 * hash(i), 8 + 8 * hash(i), 12).concat([]), 1, FI, 'inkfine', .5); }
    if (k < .35) return;
    const d = ease((k - .35) / .65), cx = x + 16 * d, cy = top - 70 - 60 * d, rx = 70 + 90 * d, ry = 50 + 60 * d;
    for (const [dx, len] of [[w / 2 - 8, 220], [-w / 2 + 14, 120]]) { boilSeed('fmd' + dx);   // drips down the outside of the tube
      paint(ribbon([[x + dx, top - 10], [x + dx + 6, top + len * d * .5], [x + dx + 2, top + len * d]], 34, 26), { wash: FC, ink: FI, sw: .9 }); }
    boilSeed('fmn'); paint(rrPts(x - w / 2 - 6, cy, w + 12, top - cy + 14, 30), { wash: FC, ink: null });
    boilSeed('fmc'); paint(cloudPts(cx, cy + 8 * Math.sin(t * 3), rx, ry, 9, 1), { wash: FC, fill: '#F1E8D8', fillOp: 40, tex: .3, ink: FI, sw: 1.2 });
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = Math.sqrt(hash(i + 20)) * .75, bx = cx + Math.cos(a) * rx * r, by = cy + Math.sin(a) * ry * r, br = (9 + 10 * hash(i + 30)) * d;
      boilSeed('fmp' + i); inkLine(ellPts(bx, by + 4 * Math.sin(t * 5 + i), br, br, 12).concat([[bx + br, by + 4 * Math.sin(t * 5 + i)]]), .9, FI, 'inkfine', .5); }
  }
  function foamBlob(x, y, r, key) { boilSeed('fm' + key); paint(ellPts(x, y, r, r * .9, 14, 1.5), { wash: '#FFFBF2', ink: mixCol('#D9CDB8', PAL.ink, .2), sw: .8 }); }
  function h2o2(x, y, s, key, rot = 0) { boilSeed('hp2' + key); const P = rotP([[-9 * s, 0], [9 * s, 0], [-20 * s, -9 * s], [20 * s, 9 * s]], x, y, rot);
    for (const p of P.slice(2)) paint(ellPts(p[0], p[1], 6 * s, 6 * s, 9), { wash: Z.Hc, ink: PAL.ink, sw: .6 });
    for (const p of P.slice(0, 2)) paint(ellPts(p[0], p[1], 9 * s, 9 * s, 10), { wash: Z.O, ink: PAL.ink, sw: .7 }); }
  function shotD(t, lt, dur) {
    K.setT(t);
    SEP = seg(t, L(15, 3.94), L(15, 4.5)) * (1 - seg(t, L(15, 9.94), L(15, 10.1)));
    const inBub = t > L(16, 9.05);
    if (!inBub) {
      const push1 = easeIn(seg(t, L(16, 8.34), L(16, 9.05)));
      let c = kf(t, [[R1_END, [960, 540, 1.0]], [L(15, .4), [960, 540, 1.0]], [L(15, 1.2), [1020, 600, 1.15]], [L(15, 12.5), [1020, 600, 1.15]], [L(16, .4), [960, 540, 1.0]]], ease);
      c = [lerp(c[0], 1080, push1), lerp(c[1], 225, push1), lerp(c[2], 4.2, push1)];
      cam(c, t);
      labBg(t, 'd', c);
      // L14: the two enzymes drop onto the bench; Pip offers them energy; the mountain and the enzyme that lowers it
      const out = easeIn(seg(t, L(14, 6.3), L(14, 6.9)));
      [[560, L(14, .05), 'syn'], [840, L(14, 2.14), 'pmp']].forEach(([x, t0, kind], j) => {
        const k = seg(t, t0, t0 + .55); if (k <= 0 || out >= 1) return;
        const y = lerp(-200, BENCH, easeIn(k)) + 20 * spring(t, t0 + .55, 6, 16), wob2 = .12 * Math.sin((t - L(14, 4.64)) * 14) * pulseK(t, L(14, 4.9), .9);
        push(); translate(x - 1500 * out, y); rotate(wob2); translate(-(x - 1500 * out), -y);
        if (kind === 'syn') synthase(x - 1500 * out, y - 272, .8, t * .3, t, 'dsy', { col: Z.enz, dk: Z.enzDk });
        else pumpIcon(x - 1500 * out, y - 130, 1.3, t, 'dpm');
        pop();
      });
      const MX0 = 520, MX1 = 1360, mh = 500 * popIn(t, L(14, 6.6), .7) * (1 - .72 * ease(seg(t, L(14, 9.6), L(14, 10.6)))) * (1 - easeIn(seg(t, L(15, .1), L(15, .7))));
      if (mh > 2) {
        mountain(MX0, MX1, BENCH, mh, 'mt');
        const ek = easeOut(seg(t, L(14, 8.8), L(14, 9.5))), ex = lerp(-200, 940, ek);
        if (ek > 0) enzyme(ex, BENCH - 30, 90, 60, t, 'dez', { notch: -Math.PI / 2, nw: .5, depth: .3 });
        const roll = ease(seg(t, L(14, 10.8), L(14, 12.0))), bx = roll > 0 ? lerp(MX0 + 60, MX1 - 60, roll) : MX0 + 60 + 14 * Math.sin(t * 6) * (t > L(14, 7.5) ? 1 : 0);
        const by = BENCH - 26 - mountainH(bx, MX0, MX1, mh) * (bx > MX0 + 60 ? 1 : 0) - (roll <= 0 ? 6 * Math.abs(Math.sin(t * 6)) : 0);
        boilSeed('ball'); paint(ellPts(bx, by, 26, 26, 16), { wash: mixCol(Z.A, Z.teal, ease(seg(roll, .85, 1))), ink: PAL.ink, sw: 1 });
      }
      // L15: one molecule waits 78 million years (sepia time-lapse), then an enzyme does it in a blink
      const MO = [900, BENCH - 40], ompK = popIn(t, L(15, 1.34), .4) * (1 - seg(t, L(16, -.2), L(16, .4)));
      if (t > L(15, 5.0) && t < L(15, 10.0)) {
        for (let i = 0; i < 6; i++) fern(150 + i * 75, BENCH, ease(seg(t, L(15, 5.0) + i * .12, L(15, 5.9) + i * .12)), i);
        const wk = seg(t, L(15, 5.3), L(15, 7.2)), lie = seg(t, L(15, 7.2), L(15, 7.9)), bk = seg(t, L(15, 8.0), L(15, 8.4));
        if (bk < .5) dinosaur(lerp(-420, 430, easeOut(wk)), BENCH, .9, t, wk * 12, 'dino', { lie });
        bones(430, BENCH, .9, bk > .4 ? 1 : 0, 'bo');
        const dust = seg(t, L(15, 7.85), L(15, 8.7));                   // a puff of dust hides the swap from animal to skeleton
        if (dust > 0 && dust < 1) for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI, r = 60 + 200 * easeOut(dust);
          boilSeed('dust' + i); paint(cloudPts(430 + 40 + Math.cos(a) * r * 1.4, BENCH - 70 + Math.sin(a) * r * .5, 60 * (1 - .5 * dust), 40 * (1 - .5 * dust), 4, i), { wash: '#CDB78E', washOp: 230 * (1 - dust), ink: null }); }
        const rk = seg(t, L(15, 8.5), L(15, 9.7));
        for (let i = 0; i < 4; i++) { const k = ease(seg(rk, i * .2, i * .2 + .45)); if (k <= 0) continue; boilSeed('rock' + i);
          paint(rectPts(60, BENCH - (i + 1) * 70 * k, 760, 70 * k + 2, 3), { wash: sp(i % 2 ? Z.stone : mixCol(Z.stone, Z.stoneDk, .4)), ink: mixCol(Z.stoneDk, PAL.ink, .3), sw: .8 }); }
      }
      if (ompK > .02) {
        const cxOff = t < L(15, 11.14);
        const top = omp(MO[0], MO[1], 1.6 * ompK, 'omp', cxOff);
        const ck = seg(t, L(15, 11.14), L(15, 12.0)); if (ck > 0 && ck < 1) { const p = arcPt(top, [top[0] + 160, top[1] - 260], 60, easeOut(ck)); co2(p[0], p[1], 1.6, 'co2f', ck * 3); }
        const zk = popIn(t, L(15, 10.05), .35) * (1 - seg(t, L(15, 12.6), L(15, 13.0)));
        if (zk > .02) { const op = 1 - ease(seg(t, L(15, 10.4), L(15, 10.8))) + ease(seg(t, L(15, 11.2), L(15, 11.5)));
          enzyme(MO[0], MO[1] + 70, 150 * zk, 70 * zk, t, 'ompz', { notch: -Math.PI / 2, nw: .55, depth: .55, open: lerp(.4, 1, op) }); }
        K.burst(top[0], top[1], 70, seg(t, L(15, 11.14), L(15, 11.5)), PAL.ink, 'ompb');
      }
      // L16: the two test tubes
      const rk2 = easeOut(seg(t, L(16, 0), L(16, .9)));
      const TL = 760, TR = 1100, TT = 340, TB = 810;
      if (rk2 > 0) {
        const dy = lerp(-900, 0, rk2);
        boilSeed('rack'); paint(rrPts(600, TB - 40 + dy, 660, 30, 8), { wash: sp(Z.benchDk), ink: PAL.ink, sw: 1 });
        for (const [x, j] of [[TL, 0], [TR, 1]]) tube(x, TT + dy, TB + dy, 130, .45, 'tu' + j, '#DDEEF5');
        // left: a drop of FeCl₃, a few lazy bubbles
        const d1 = popIn(t, L(16, 1.2), .3) * (1 - seg(t, L(16, 3.4), L(16, 3.8)));
        if (d1 > .02) dropper(TL, TT - 50 + dy, 1.1 * d1, Z.fe, 'd1', pulseK(t, L(16, 1.8), .3));
        const dr1 = seg(t, L(16, 1.9), L(16, 2.3)); if (dr1 > 0 && dr1 < 1) { boilSeed('drp1'); paint(ellPts(TL, lerp(TT - 30, TT + 200, easeIn(dr1)), 7, 9, 10), { wash: Z.fe, ink: null }); }
        for (let i = 0; i < 3; i++) { const k = seg(t, L(16, 2.4) + i * .9, L(16, 4.4) + i * .9); if (k <= 0 || k >= 1) continue; boilSeed('bub' + i); paint(ellPts(TL - 20 + i * 18, lerp(TB - 30, TT + 230, k), 8, 8, 10), { wash: '#FFFFFF', washOp: 160, ink: mixCol('#BFD4DE', PAL.ink, .2), sw: .7 }); }
        // right: liver extract, and the foam erupts
        const d2 = popIn(t, L(16, 4.6), .3) * (1 - seg(t, L(16, 5.8), L(16, 6.2)));
        if (d2 > .02) dropper(TR, TT - 50 + dy, 1.1 * d2, Z.liver, 'd2', pulseK(t, L(16, 5.2), .3));
        const dr2 = seg(t, L(16, 5.3), L(16, 5.6)); if (dr2 > 0 && dr2 < 1) { boilSeed('drp2'); paint(ellPts(TR, lerp(TT - 30, TT + 200, easeIn(dr2)), 7, 9, 10), { wash: Z.liver, ink: null }); }
        const fk = seg(t, L(16, 5.65), L(16, 6.9));
        if (fk > 0) foam(TR, TT + dy, TB + dy, 130, easeOut(fk), t);
      }
      // Pip on the bench
      let o = K.act(t, [[R1_END, 'calm', { lookX: -.8, lookY: -.3 }], [L(14, .6), 'wow', { lookX: -1, lookY: .1 }], [L(14, 2.8), 'calm', { lookX: -1, lookY: .1 }],
        [L(14, 4.5), 'happy', { armF: [.25, 3.0], lookX: -1 }], [L(14, 6.4), 'calm', { lookX: -1, lookY: -.4 }], [L(14, 11.4), 'wow', { lookX: -1, lookY: -.2 }],
        [L(15, .1), 'calm', { lookX: -1, rot: -.1 }], [L(15, 4.6), 'sleepy'], [L(15, 10.4), 'calm', { lookX: -1 }], [L(15, 12.6), 'wow', { lookX: -1 }],
        [L(16, 1.0), 'calm', { lookX: -1, lookY: -.2 }], [L(16, 2.5), 'confused', { lookX: -1 }], [L(16, 5.0), 'wow', { lookX: -1, lookY: -.5 }], [L(16, 6.6), 'laugh'], [L(16, 8.0), 'wow', { lookX: -1, lookY: -.7 }]]);
      o = TOON.mix(o, TOON.wildTake(t, L(15, 11.3), { amt: .9 }));
      const g = TOON.pip(PD[0], PD[1], 30, { ...o, flip: true, tint: SEP > 0 ? SEPT : null, tintK: SEP, key: 'pd' });
      if (t > L(14, 4.5) && t < L(14, 6.4)) {                          // the gold spark Pip offers, and back
        const hp = K.hand(PD[0], PD[1], 30, [-2.9, -3.4]), k = seg(t, L(14, 4.9), L(14, 5.3)), k2 = seg(t, L(14, 5.5), L(14, 5.9)), tgt = [700, BENCH - 200];
        const p = k2 > 0 ? arcPt(tgt, hp, -60, ease(k2)) : arcPt(hp, tgt, 80, ease(k)); boilSeed('ofsp'); paint(starPts(p[0], p[1], 20 * (1 + .2 * Math.sin(t * 9)), .42, 4, t), { wash: Z.gold2, ink: Z.goldDk, sw: .8 });
      }
      if (t > L(15, 4.6) && t < L(15, 12.0)) {                          // the beard: grows while it waits, bursts into wisps at the take
        const len = ease(seg(t, L(15, 4.6), L(15, 9.9))), m = TOON.mouth(PD[0], PD[1], 30, { ...o, flip: true }), y0 = m[1] + 12, Lb = 20 + 260 * len;
        const down = Math.min(Lb, BENCH - 10 - y0), P = [[m[0], y0], [m[0] + 6, y0 + down * .5], [m[0], y0 + down]];
        if (Lb > down + 10) P.push([m[0] - (Lb - down) * .5, BENCH - 10], [m[0] - (Lb - down), BENCH - 8]);
        const poof = seg(t, L(15, 11.3), L(15, 11.9));
        if (poof <= 0) {
          boilSeed('beard'); paint(ribbon(P, 52, 16), { wash: sp('#F7F4EE'), fill: sp('#E4DED2'), fillOp: 50, tex: .3, ink: PAL.ink, sw: 1, curv: .4 });
          for (const dx of [-12, 0, 12]) { boilSeed('bst' + dx); inkLine(P.map(([px, py], j) => [px + dx * (1 - j / P.length), py]), .8, sp('#C9C1B2'), 'inkfine', .5); }
        } else {
          const T = K.track(P);
          for (let i = 0; i < 9; i++) { const [px, py] = T.at(T.L * i / 8), a = -Math.PI / 2 + (hash(i + 60) - .5) * 2.4, r = 140 * easeOut(poof);
            boilSeed('bw' + i); paint(cloudPts(px + Math.cos(a) * r, py + Math.sin(a) * r, 22 * (1 - poof * .6), 15 * (1 - poof * .6), 3, i), { wash: '#F7F4EE', washOp: 255 * (1 - poof), ink: null }); }
        }
      }
      if (t > L(16, 6.0)) { const k = ease(seg(t, L(16, 6.0), L(16, 6.5))), hd = TOON.head(PD[0], PD[1], 30, { ...o, flip: true });
        const p = arcPt([TR + 100, TT - 180], [hd[0], hd[1] - 34], 160, k), sq = .25 * spring(t, L(16, 6.5), 5, 14);
        boilSeed('fcap'); paint(cloudPts(p[0], p[1], 52 * (1 + sq), 30 * (1 - sq), 5, 3), { wash: '#FFFBF2', ink: mixCol('#D9CDB8', PAL.ink, .2), sw: 1 }); }
      camEnd();
      if (lt < .3) brushWipe(.5 + lt / .6, ['#E2C996', Z.sand]);
      flash(seg(t, L(16, 8.75), L(16, 9.05)), PAL.cream);
    } else {
      // inside a bubble: one catalase splitting peroxide as fast as it arrives
      const into = easeIn(seg(lt, dur - .75, dur));
      cam([lerp(960, 820, into), lerp(540, 520, into), lerp(1.0, 4.5, into)], t, .5);
      ground('#E3EEF2', t, { key: 'bb', blob: '#F4F9FB', n: 5 });
      boilSeed('bbw'); inkLine(ellPts(960, 540, 900, 560, 60).concat([[1860, 540]]), 6, mixCol('#BFD4DE', PAL.ink, .2), 'ink', .4);
      for (let i = 0; i < 22; i++) {
        const f = frac(t * .9 + i / 22), y = 540 + (hash(i + 4) - .5) * 300;
        if (i % 2 === 0) { const p = [lerp(-80, 760, f), lerp(y, 540, f * f)]; h2o2(p[0], p[1], 1.3, 'in' + i, t * 2 + i); }
        else { const p = [lerp(1120, 2000, f), lerp(540, y, Math.sqrt(f))]; if (i % 4 === 1) water(p[0], p[1], 1.3, 'out' + i, t + i); else { boilSeed('o2' + i); paint(ellPts(p[0] - 9, p[1], 9, 9, 10), { wash: Z.O, ink: PAL.ink, sw: .7 }); paint(ellPts(p[0] + 9, p[1], 9, 9, 10), { wash: Z.O, ink: PAL.ink, sw: .7 }); }
          if (f < .3) { boilSeed('blr' + i); inkLine([[p[0] - 60, p[1]], [p[0] - 20, p[1]]], 2, mixCol('#BFD4DE', PAL.ink, .3), 'inkfine', 0); } }
      }
      enzyme(960, 540, 190, 160, t, 'cat', { notch: Math.PI, nw: .45, depth: .45, open: .75 + .25 * Math.sin(t * 22), col: Z.teal });
      host(380, 900, 26, t, [[L(16, 9.05), 'wow', { lookX: .9, lookY: -.5 }], [L(16, 10.4), 'excited']], {}, 'pdb');
      camEnd();
      if (lt > 0) flash(1 - seg(t, L(16, 9.05), L(16, 9.4)), PAL.cream);
      flash(seg(lt, dur - .3, dur), PAL.cream);
    }
    SEP = 0;
  }

  // ================================ E: active sites (sage) ================================
  const E_END = L(20, -1.5), AMY = [1000, 650];
  function chainHex(x, y, n, s, key, o = {}) {                       // a starch chain: gold hexagons, linked
    const P = [];
    for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 52 * s + (o.split && i >= o.split ? o.gap || 0 : 0) - (o.split && i < o.split ? o.gap || 0 : 0); P.push(cx); }
    boilSeed('chn' + key);
    for (let i = 0; i < n - 1; i++) { if (o.split && i === o.split - 1 && (o.gap || 0) > 4) continue; inkLine([[P[i] + 20 * s, y], [P[i + 1] - 20 * s, y]], 2.2 * s, PAL.ink, 'ink', 0); }
    P.forEach((cx, i) => { boilSeed('chx' + key + i); paint(polyPts(cx, y, 22 * s, 6, 0), { wash: o.ghost ? null : Z.glu, ink: o.ghost ? mixCol(Z.goldDk, Z.sage, .3) : PAL.ink, sw: (o.ghost ? 2.2 : 1) * s, curv: .1 }); });
  }
  function sucrose(x, y, s, key) {
    boilSeed('suc' + key);
    inkLine([[x - 6 * s, y], [x + 24 * s, y]], 2.2 * s, PAL.ink, 'ink', 0);
    paint(polyPts(x - 26 * s, y, 22 * s, 6, 0), { wash: Z.glu, ink: PAL.ink, sw: s, curv: .1 });
    paint(polyPts(x + 40 * s, y, 19 * s, 5, -Math.PI / 2), { wash: Z.rose, ink: PAL.ink, sw: s, curv: .1 });
  }
  function hexokinase(x, y, s, open, t, key) {                       // two lobes hinged at the bottom; open 0..1
    auditBox('enzyme', key, x - 170 * s, y - 220 * s, x + 170 * s, y + 40 * s);
    for (const sd of [-1, 1]) {
      boilSeed('hk' + key + sd);
      const P = []; for (let i = 0; i <= 18; i++) { const a = -Math.PI / 2 + sd * (i / 18) * Math.PI; P.push([Math.cos(a) * 150 * s * (1 + .05 * Math.sin(i * 1.9 + sd)) * (sd > 0 ? 1 : 1), Math.sin(a) * 200 * s - 0]); }
      const R = rotP(P.map(([px, py]) => [px * (sd > 0 ? 1 : 1), py - 0]), 0, 0, 0).map(([px, py]) => [px * (sd < 0 ? 1 : 1), py]);
      const ang = sd * .55 * open, hx = x, hy = y + 20 * s;
      const Q = R.map(([px, py]) => { const qx = px * .92 + sd * 14 * s, qy = py + (-20) * s; return rotP([[qx, qy]], hx, hy, ang)[0]; });
      paint(Q, { wash: sd < 0 ? Z.enz : mixCol(Z.enz, PAL.cream, .15), fill: Z.enzDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.2 * s, curv: .3 });
    }
  }
  function aminoAcid(x, y, s, side, key, o = {}) {                   // a core bead and a side chain of `side` beads; o.ghost: dashed spot for one more
    boilSeed('aa' + key);
    for (let i = 0; i < side; i++) { const p = [x + (i % 2 ? 12 : -12) * s, y + (24 + i * 20) * s]; inkLine([[x, y + (i ? 24 + (i - 1) * 20 : 10) * s], p], 1.6 * s, PAL.ink, 'ink', 0); paint(ellPts(p[0], p[1], 10 * s, 10 * s, 10), { wash: Z.k, ink: PAL.ink, sw: .8 * s }); }
    if (o.ghost > 0) { const p = [x + (side % 2 ? 12 : -12) * s, y + (24 + side * 20) * s]; boilSeed('aag' + key); inkLine(ellPts(p[0], p[1], 10 * s, 10 * s, 14).filter((_, j) => j % 2 === 0).concat([]), 0.01, PAL.ink, 'inkfine', 0);
      for (let j = 0; j < 8; j++) { const a0 = j / 8 * TAU; inkLine([[p[0] + Math.cos(a0) * 11 * s, p[1] + Math.sin(a0) * 11 * s], [p[0] + Math.cos(a0 + .4) * 11 * s, p[1] + Math.sin(a0 + .4) * 11 * s]], 2 * s * o.ghost, Z.red, 'inkfine', 0); } }
    paint(ellPts(x, y, 16 * s, 16 * s, 12), { wash: Z.fern, ink: PAL.ink, sw: s });
  }
  function shotE(t, lt, dur) {
    K.setT(t);
    let c = kf(t, [[D_END, [1000, 470, 2.6]], [D_END + 1.1, [990, 560, 1.05]]], ease);
    cam(c, t);
    ground(Z.sage, t, { key: 'e', blob: Z.sageBlob, n: 6, x0: -300, sx: W + 600, y0: -200, sy: H + 400 });
    K.motes(t, 14, mixCol(Z.sage, Z.enzDk, .25), { key: 'e' });
    // L17: amylase, a starch chain snipped, a sucrose bounced; the groove's shape; the lock and key
    const amyOut = easeIn(seg(t, L(18, 0), L(18, .8))), ax = AMY[0] + 1500 * amyOut;
    if (amyOut < 1) {
      enzyme(ax, AMY[1], 240, 165, t, 'amy', { notch: -Math.PI / 2, nw: .42, depth: .42, col: Z.enz, seed: 3 });
      const gy = AMY[1] - 165 * .62;
      const gl = seg(t, L(17, 6.1), L(17, 6.5)) * (1 - seg(t, L(17, 9.5), L(17, 10.0)));
      if (gl > 0) { boilSeed('grv'); const P = enzymePts(ax, AMY[1], 240, 165, t, { notch: -Math.PI / 2, nw: .42, depth: .42, seed: 3 }).slice(30, 40); inkLine(P, 6 * gl, Z.goldDk, 'ink', .4); }
      if (gl > 0 && t > L(17, 6.8)) chainHex(ax, gy + 6, 2, 1.2, 'ghost', { ghost: true });
      const ck = easeOut(seg(t, L(17, 1.21), L(17, 2.4))), split = ease(seg(t, L(17, 2.7), L(17, 3.6)));
      if (ck > 0 && t < L(17, 5.0)) chainHex(lerp(-500, ax, ck), gy + 6 - 60 * split, 6, 1.2, 'st', { split: 3, gap: 110 * split });
      K.burst(ax, gy, 60, seg(t, L(17, 2.6), L(17, 3.0)), PAL.ink, 'snip');
      K.check(ax, gy - 190, 70, seg(t, L(17, 2.9), L(17, 3.4)) * (1 - seg(t, L(17, 4.6), L(17, 5.0))), 'ck1');
      const sk = easeOut(seg(t, L(17, 5.0), L(17, 5.65))), sb = easeOut(seg(t, L(17, 5.7), L(17, 6.5)));
      if (sk > 0 && t < L(17, 9.0)) { const p = sb > 0 ? lerp2([ax + 110, gy - 6], [ax + 560, gy - 120], sb) : lerp2([ax + 800, gy - 60], [ax + 110, gy - 6], sk); push(); translate(p[0], p[1]); rotate(1.2 * sb); translate(-p[0], -p[1]); sucrose(p[0], p[1], 1.3, 'su'); pop(); }
      K.cross(ax + 150, gy - 150, 70, seg(t, L(17, 5.75), L(17, 6.2)) * (1 - seg(t, L(17, 8.6), L(17, 9.0))), 'cx1');
      K.burst(ax + 100, gy - 6, 50, seg(t, L(17, 5.65), L(17, 6.0)), PAL.ink, 'bump');
    }
    const lkK = popIn(t, L(17, 9.6), .4) * (1 - easeIn(seg(t, L(18, .2), L(18, .8))));
    if (lkK > .02) { const wb = .15 * Math.sin((t - L(18, 0)) * 16) * pulseK(t, L(18, 0), .5); push(); translate(1420, 330); rotate(wb); scale(lkK); translate(-1420, -330); lockKey(1420, 330, 1.9, seg(t, L(17, 10.0), L(17, 10.6)), t, 'lk'); pop();
      K.burst(1440, 340, 130, seg(t, L(17, 10.6), L(17, 11.0)), PAL.ink, 'click'); }
    // L18: hexokinase closes round glucose and squeezes the water out; the ghost: what water would do
    const HK = [1000, 760], hkIn = popIn(t, L(18, .2), .5), hkOut = easeIn(seg(t, L(19, -1.4), L(19, -.6)));
    if (hkIn > .02 && hkOut < 1) {
      const open = 1 - ease(seg(t, L(18, 2.27), L(18, 3.1))), hx = HK[0] - 1500 * hkOut;
      push(); translate(hx, HK[1]); scale(hkIn); translate(-hx, -HK[1]);
      const sqz = seg(t, L(18, 2.6), L(18, 3.4));
      for (let j = 0; j < 2; j++) { const home = [hx - 40 + j * 80, HK[1] - 230], away = [hx + (j ? 520 : -520), HK[1] - 470]; if (t > L(18, .5) && sqz < 1) { const p = sqz > 0 ? arcPt(home, away, 80, easeOut(sqz)) : [home[0] + 6 * wob(t, .3, j), home[1] + 5 * wob(t, .25, j)]; water(p[0], p[1], 1.5, 'hw' + j, sqz * 4); } }
      const gk = easeOut(seg(t, L(18, .9), L(18, 1.9))), GP = lerp2([hx + 600, HK[1] - 600], [hx, HK[1] - 150], gk);
      hexokinase(hx, HK[1], 1, open, t, 'hk');
      if (gk > 0) glucose(GP[0], GP[1], 1.9, 'hkg');
      if (gk >= 1) { const PP = [hx + 48, HK[1] - 196]; if (t > L(18, 7.6)) { pBead(PP[0], PP[1], 1.3, 'gp'); inkLine([[hx + 20, HK[1] - 172], PP], 2.4, PAL.ink, 'ink', 0); } }
      K.burst(hx, HK[1] - 120, 120, seg(t, L(18, 3.1), L(18, 3.5)), PAL.ink, 'hkc');
      pop();
      const atK = easeOut(seg(t, L(18, 4.8), L(18, 6.2)));
      if (atK > 0) { const p = [lerp(1900, 1390, atK) - 1500 * hkOut, 700 + 8 * wob(t, .2)], hop = seg(t, L(18, 7.0), L(18, 7.6));
        atp(p[0], p[1], 1.7, { key: 'hka', t, np: hop > 0 ? 2 : 3 });
        if (hop > 0 && hop < 1) { const q = arcPt([p[0] + 122, p[1] + 15], [hx + 48, HK[1] - 196], 120, ease(hop)); pBead(q[0], q[1], 1.3, 'hop'); } }
      K.check(HK[0] - 1500 * hkOut, HK[1] - 400, 80, seg(t, L(18, 7.7), L(18, 8.2)) * (1 - hkOut), 'ck2');
      K.sparkle(HK[0] + 60 - 1500 * hkOut, HK[1] - 250, 46, seg(t, L(18, 7.7), L(18, 8.5)), Z.gold2);
    }
    const ckK = seg(t, L(18, 10.0), L(18, 10.5)) * (1 - seg(t, L(18, 13.4), L(18, 13.9)));
    if (ckK > 0) {                                                    // the thought: open enzyme, water sneaks in, steals the phosphate
      const CC = [1450, 290]; cloud(CC[0], CC[1], 260, 190, ckK, [520, 720], 'tc');
      if (ckK > .9) { push(); translate(CC[0], CC[1] + 60); scale(.42); translate(-CC[0], -(CC[1] + 60));
        hexokinase(CC[0], CC[1] + 200, 1, 1, t, 'ghk');
        const wk = ease(seg(t, L(18, 10.5), L(18, 11.3))), hp = seg(t, L(18, 11.6), L(18, 12.1)), W0 = lerp2([CC[0] - 500, CC[1] - 300], [CC[0], CC[1]], wk);
        water(W0[0], W0[1], 2.6, 'gw');
        atp(CC[0] + 380, CC[1] + 80, 2.2, { key: 'gatp', t, np: hp > 0 ? 2 : 3 });
        if (hp > 0) { const q = hp < 1 ? arcPt([CC[0] + 380 + 160, CC[1] + 100], [W0[0] + 40, W0[1] - 30], 140, ease(hp)) : [W0[0] + 40, W0[1] - 30]; pBead(q[0], q[1], 2.2, 'gpb'); }
        pop();
        K.cross(CC[0] + 150, CC[1] - 90, 80, seg(t, L(18, 12.4), L(18, 12.9)), 'cx2'); }
    }
    // L19: the tRNA synthetase: valine slips in, is caught in the editing pocket, an ATP is spent; isoleucine loads
    const SYI = easeOut(seg(t, L(19, -.6), L(19, .7))), SYO = easeIn(seg(t, E_END - .9, E_END)) * 0;
    if (SYI > 0) {
      const sx = lerp(2300, 1050, SYI), sy = 680;
      enzyme(sx, sy, 300, 180, t, 'trs', { notch: -2.05, nw: .3, depth: .3, col: mixCol(Z.enz, Z.teal, .3), seed: 5 });
      boilSeed('edp'); paint(ellPts(sx + 190, sy - 150, 46, 30, 14), { wash: mixCol(Z.enz, Z.enzDk, .7), ink: PAL.ink, sw: 1 });
      const toEdit = ease(seg(t, L(19, 8.46), L(19, 9.0))) - ease(seg(t, L(19, 10.6), L(19, 11.1)));
      const tip = lerp2([sx - 150, sy - 160], [sx + 180, sy - 170], toEdit);
      boilSeed('trna'); paint(ribbon([[sx + 120, sy + 40], [sx + 80, sy - 250], [sx - 40, sy - 300], [lerp(sx - 130, sx + 120, toEdit), sy - 250], tip], 30, 18), { wash: Z.teal, ink: PAL.ink, sw: 1.1 });
      const aaK = popIn(t, L(19, 3.8), .4);
      const vIn = ease(seg(t, L(19, 7.36), L(19, 8.0))), vOut = easeOut(seg(t, L(19, 9.2), L(19, 10.0)));
      if (aaK > .02 && vOut < 1) { const p = vOut > 0 ? arcPt([sx + 180, sy - 190], [2100, 120], 120, vOut) : vIn > 0 ? lerp2([720, 250], [tip[0], tip[1] - 40], vIn) : [720, 250];
        aminoAcid(p[0], p[1], 2.2 * aaK, 3, 'val', { ghost: t < L(19, 7.36) ? .5 + .5 * Math.sin((t - L(19, 4.4)) * 8) : 0 }); }
      const iIn = ease(seg(t, L(19, 11.66), L(19, 12.2)));
      if (aaK > .02) { const p = iIn > 0 ? lerp2([500, 250], [tip[0], tip[1] - 40], iIn) : [500, 250]; aminoAcid(p[0], p[1], 2.2 * aaK, 4, 'ile'); }
      K.burst(sx + 190, sy - 160, 70, seg(t, L(19, 9.1), L(19, 9.5)), PAL.ink, 'edit');
      const fz = seg(t, L(19, 9.3), L(19, 9.9)), ak = popIn(t, L(19, 1.0), .4);
      if (ak > .02) { atp(1440 + (sx - 1050), 930, 1.6 * ak, { key: 'tra', t, np: 3 - 2 * ease(fz) }); if (fz > 0 && fz < 1) { boilSeed('fzp'); paint(ellPts(1560, 880, 40 + 60 * fz, 30 + 40 * fz, 14, 4), { wash: '#D9D6CC', washOp: 180 * (1 - fz), ink: null }); } }
      K.check(sx - 160, sy - 380, 80, seg(t, L(19, 12.4), L(19, 12.9)), 'ck3');
    }
    // Pip with its magnifying glass
    const glassOn = t < L(18, 0);
    const o = K.act(t, [[D_END, 'calm', { lookX: .9, lookY: -.3 }], [L(17, .1), 'calm', { lookX: .9, lookY: -.5, armF: [.9, 2.6] }], [L(17, 3.0), 'happy', { lookX: .9, lookY: -.5, armF: [.9, 2.6] }],
      [L(17, 6.0), 'wow', { lookX: .9, lookY: -.5, armF: [.9, 2.6] }], [L(17, 10.7), 'idea'], [L(18, 1.0), 'calm', { lookX: .9, lookY: -.4 }], [L(18, 3.3), 'wow', { lookX: .9, lookY: -.4 }],
      [L(18, 8.0), 'happy', { lookX: .9 }], [L(18, 10.4), 'worried', { lookX: .8, lookY: -.8 }], [L(18, 13.8), 'smug', { lookX: .9 }], [L(19, 1.0), 'calm', { lookX: .9, lookY: -.5 }],
      [L(19, 4.4), 'confused', { lookX: .7, lookY: -.7 }], [L(19, 9.4), 'wow', { lookX: .9, lookY: -.6 }], [L(19, 12.6), 'excited']]);
    const py = host(330, 900, 30, t, [[0, 'calm']], { ...o }, 'pe');
    if (glassOn && t > L(17, .1)) { const hp = K.hand(330, py, 30, [Math.cos(.9) * 2.6, -Math.sin(.9) * 2.6 - 2.4]); boilSeed('mag');
      inkLine([[hp[0], hp[1]], [hp[0] + 30, hp[1] - 40]], 8, Z.benchDk, 'ink', 0); paint(ellPts(hp[0] + 58, hp[1] - 78, 40, 40, 20), { wash: '#EAF6FA', washOp: 140, ink: PAL.ink, sw: 2.4 }); }
    camEnd();
    if (lt < .4) flash(1 - lt / .4, PAL.cream);
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, [Z.gutA, Z.gutB]);
  }

  // ================================ F: the gut (pH, heat) ================================
  const F_END = L(21, -1.5);
  function gutBg(t, heat) {
    const x0 = CAM ? CAM.cx - 1100 : -200, n = 20;
    for (let i = 0; i < n; i++) { const x = x0 + i * 2200 / n, k = clamp((x - 300) / 1320); boilSeed('gut' + i);
      paint(rectPts(x - 2, -200, 2200 / n + 6, 1500), { wash: mixCol(mixCol(Z.gutA, Z.gutB, k), '#F59A6A', heat * .35), ink: null }); }
    for (const [yy, sd] of [[110, 1], [1000, -1]]) {
      const P = []; for (let i = 0; i <= 44; i++) { const x = x0 + i * 2200 / 44; P.push([x, yy + sd * (26 + 22 * Math.abs(Math.sin(i * 1.3 + t * .6)))]); }
      const band = P.concat(sd > 0 ? [[x0 + 2200, -300], [x0, -300]] : [[x0 + 2200, 1400], [x0, 1400]]);
      boilSeed('gw' + sd); paint(band, { wash: mixCol(Z.wallGut, Z.wallGutB, .45), fill: mixCol(Z.wallGut, Z.wallGutB, .7), fillOp: 60, tex: .5, ink: PAL.ink, sw: 1, curv: .3 });
    }
  }
  function protein(x, y, n, dir, s, key) {                           // a bead string being eaten from one end
    s *= 1.7; for (let i = 0; i < n; i++) { boilSeed('pr' + key + i); if (i) inkLine([[x + dir * (i - 1) * 30 * s, y + 8 * Math.sin((i - 1) * 1.3)], [x + dir * i * 30 * s, y + 8 * Math.sin(i * 1.3)]], 2, PAL.ink, 'ink', 0); paint(ellPts(x + dir * i * 30 * s, y + 8 * Math.sin(i * 1.3), 12 * s, 12 * s, 10), { wash: ['#E46A5C', '#6E9BD3', '#7DB86A', '#F0A35E'][i % 4], ink: PAL.ink, sw: .8 }); }
  }
  function shotF(t, lt, dur) {
    K.setT(t);
    const heat = seg(t, L(20, 6.28), L(20, 7.2)) * (1 - seg(t, L(20, 8.4), L(20, 9.2)));
    cam([960, 560, 1.0], t);
    gutBg(t, heat);
    const ch = (t0, t1, f) => t > t0 && t < t1 ? .5 + .5 * Math.cos((t - t0) * f * TAU) : 1;
    const happy = t > L(20, 11.68);
    const pO = happy ? ch(L(20, 11.68), 1e9, 2.2) : ch(L(20, 1.98), L(20, 3.98), 2);
    const tO = happy ? ch(L(20, 11.9), 1e9, 2.2) : ch(L(20, 3.98), L(20, 5.98), 2);
    enzyme(470, 560, 190, 145, t, 'pep', { notch: 0, nw: .5, depth: .5, open: .3 + .7 * pO, seed: 7 });
    protein(700, 560, 6 - Math.floor(clamp((t - L(20, 1.98)) * 2, 0, 3)) - (happy ? Math.floor(clamp((t - L(20, 11.68)) * 2.2, 0, 2)) : 0), 1, 1, 'pp');
    enzyme(1450, 560, 190, 145, t, 'try', { notch: Math.PI, nw: .5, depth: .5, open: .3 + .7 * tO, seed: 9, col: mixCol(Z.enz, Z.teal, .4) });
    protein(1220, 560, 6 - Math.floor(clamp((t - L(20, 3.98)) * 2, 0, 3)) - (happy ? Math.floor(clamp((t - L(20, 11.9)) * 2.2, 0, 2)) : 0), -1, 1, 'tp');
    // the third enzyme: heat unfolds it, and it stays unfolded
    const un = ease(seg(t, L(20, 6.8), L(20, 8.0)));
    if (un < .98) { push(); translate(960, 300); scale(1 - un * .6, 1 - un * .8); translate(-960, -300); enzyme(960, 300, 150, 115, t + un * 8, 'mid', { notch: -Math.PI / 2, nw: .4, depth: .35, seed: 11, col: mixCol(Z.enz, '#C9A15A', un) }); pop(); }
    if (un > .3) { boilSeed('limp'); const P = []; for (let i = 0; i <= 8; i++) P.push([960 - 180 + i * 45, 330 + 50 * Math.sin(i * 1.4 + t * 1.2) * un + i * 4]); paint(ribbon(P, 22 * un, 16 * un), { wash: mixCol(Z.enz, '#C9A15A', .6), ink: PAL.ink, sw: 1 }); }
    K.cross(960, 200, 80, seg(t, L(20, 8.98), L(20, 9.5)) * (1 - seg(t, L(20, 13.0), L(20, 13.5))), 'cxh');
    if (heat > 0) for (let i = 0; i < 10; i++) { const f = frac(t * .5 + i / 10), x = 100 + i * 190; boilSeed('hs' + i);
      inkLine([[x, 1000 - f * 900], [x + 20, 940 - f * 900], [x, 880 - f * 900], [x + 20, 820 - f * 900]], 3 * heat, mixCol('#F07A50', '#FFFFFF', .2), 'ink', .7); }
    const hz = ease(seg(t, L(20, 10.18), L(20, 11.4)));
    if (hz > 0) for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, p = lerp2([960 + Math.cos(a) * 1200, 540 + Math.sin(a) * 800], [960 + Math.cos(a) * 520, 560 + Math.sin(a) * 300], hz); boilSeed('hz' + i); paint(ellPts(p[0], p[1], 230, 150, 18, 6), { wash: Z.heatLt, washOp: 90 * hz, ink: null }); }
    host(960, 900, 30, t, [[E_END, 'calm', { lookX: -.3 }], [L(20, .1), 'calm', { lookX: -1, lookY: -.4 }], [L(20, 1.0), 'calm', { lookX: 1, lookY: -.4 }],
      [L(20, 2.2), 'happy', { lookX: -1, lookY: -.6 }], [L(20, 4.2), 'happy', { lookX: 1, lookY: -.6 }], [L(20, 6.5), 'worried', { emote: 'sweat', emoteK: 1, lookY: -1 }],
      [L(20, 9.6), 'sad', { lookY: -1 }], [L(20, 11.9), 'bliss']], {}, 'pf');
    camEnd();
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.gutA, Z.gutB]);
    flash(seg(t, F_END - 1.4, F_END), PAL.cream);
  }

  // ================================ R2: the recap of the enzymes (cream board) ================================
  const R2_END = L(22, -1.5);
  function shotR2(t, lt, dur) {
    K.setT(t);
    cam([960, 540, 1.0], t, .6);
    ground(Z.board, t, { key: 'r2', blob: Z.boardBlob, n: 5 });
    const cy = 470, h = 200, sage = ease(seg(t, L(21, 6.33), L(21, 7.1)));
    arrowAlong(LOOPL(cy, h), ease(seg(t, L(21, .1), L(21, .8))), mixCol('#D8C9AE', Z.P, seg(t, L(21, 3.73), L(21, 4.2))), 20, 'r2l');
    arrowAlong(LOOPR(cy, h), ease(seg(t, L(21, .2), L(21, .9))), mixCol('#D8C9AE', Z.gold, seg(t, L(21, 1.43), L(21, 1.9))), 20, 'r2r');
    if (t > L(21, .1)) { atp(1000, cy - h - 20, 1.3 * popIn(t, L(21, .1), .4), { key: 'r2a', t }); atp(1000, cy + h + 20, 1.3 * popIn(t, L(21, .3), .4), { key: 'r2d', t, np: 2 }); }
    const syK = popIn(t, L(21, 1.43), .4); if (syK > .02) { const pk = 1 + .15 * pulseK(t, L(21, 1.6), .6); push(); translate(1340, cy); scale(syK * pk); translate(-1340, -cy); synthase(1340, cy - 140, .62, t * .4, t, 'r2s', { col: mixCol(Z.synth, Z.enz, .0) }); pop(); }
    const icons = [[470, 300, 'pump'], [440, 470, 'muscle'], [470, 650, 'ribo']];
    icons.forEach(([x, y, kind], j) => {
      const k = popIn(t, L(21, 3.73) + j * .25, .4); if (k <= .02) return;
      push(); translate(x, y); scale(k); translate(-x, -y);
      if (kind === 'pump') pumpIcon(x, y, .9, t, 'r2p', { col: mixCol('#C9B79A', Z.enz, sage) });
      else if (kind === 'muscle') { SEP = 0; muscle(x, y, .45, .5 + .5 * Math.sin(t * 3), t, 'r2mu'); if (sage > 0) { boilSeed('r2mus'); paint(ellPts(x, y - 40, 40, 28, 14), { wash: Z.enz, washOp: 255 * sage, ink: PAL.ink, sw: .9 }); } }
      else K.ribosome(x, y, 0, .75, t, { key: 'r2rib', chain: [[x - 10, y - 70], [x - 4, y - 85], [x - 12, y - 100]] });
      pop();
      const sk = seg(t, L(21, 4.1) + j * .4, L(21, 4.9) + j * .4); if (sk > 0 && sk < 1) { const q = arcPt([680, cy], [x + 40, y], 60, ease(sk)); boilSeed('r2sp' + j); paint(starPts(q[0], q[1], 20, .4, 4, t * 3), { wash: Z.gold2, ink: Z.goldDk, sw: .8 }); }
    });
    if (near(t, L(21, 7.2), .5) > .05) { boilSeed('r2ring'); const k = near(t, L(21, 7.2), .5); inkLine(ellPts(960, cy, 560 + 30 * k, 330 + 20 * k, 40).concat([[960 + 560 + 30 * k, cy]]), 4 * k, Z.goldDk, 'ink', .5); }
    const row = [[640, L(21, 8.83), 'mt'], [960, L(21, 10.73), 'lk'], [1280, L(21, 12.43), 'th']];
    row.forEach(([x, t0, kind]) => {
      const k = popIn(t, t0 - .2, .4), pk = 1 + .18 * pulseK(t, t0, .6); if (k <= .02) return;
      push(); translate(x, 930); scale(1.45 * k * pk); translate(-x, -930);
      if (kind === 'mt') { const mh = 120 * (1 - .6 * ease(seg(t, t0, t0 + .6))); mountain(x - 110, x + 110, 1000, mh, 'r2mt'); boilSeed('r2bl'); paint(ellPts(x - 70, 980 - 0, 12, 12, 10), { wash: Z.A, ink: PAL.ink, sw: .8 }); }
      else if (kind === 'lk') lockKey(x - 30, 930, .7, 1, t, 'r2lk');
      else thermo(x, 940, .65, .55, 'r2th');
      pop();
    });
    host(1690, 760, 28, t, [[F_END, 'calm', { lookX: -.9, lookY: -.3 }], [L(21, 3.0), 'happy', { lookX: -.9 }], [L(21, 8.6), 'calm', { lookX: -.9, lookY: .7 }], [L(21, 13.0), 'smug', { lookX: -.6 }]], {}, 'pr2');
    camEnd();
    if (lt < .45) flash(1 - lt / .45, PAL.cream);
    if (lt > dur - .3) brushWipe((lt - (dur - .3)) / .6, ['#F2C48F', Z.homeGold]);
  }

  // ================================ G: the breakfast table again, golden ================================
  function shotG(t, lt, dur) {
    K.setT(t);
    const push1 = easeIn(seg(t, L(22, 8.9), L(22, 9.7))), back = ease(seg(t, L(22, 11.6), L(22, 12.4)));
    const a = .012 * Math.sin(t * 1.3), pansP = { L: [PIV[0] - LB * Math.cos(a), PIV[1] - LB * Math.sin(a) + DP], R: [PIV[0] + LB * Math.cos(a), PIV[1] + LB * Math.sin(a) + DP] };
    const belly = [pansP.R[0] + 2, pansP.R[1] - 6 - 1.9 * UA], z = push1 * (1 - back);
    const c0 = [960, 560, 1.05];
    cam([lerp(c0[0], belly[0], z), lerp(c0[1], belly[1], z), lerp(c0[2], 3.8, z)], t);
    homeBg(t, 'g', { gold: 1 });
    const pans = balance(a, t, 'g');
    egg(pans.L[0] - 4, TABLE, 1.6, 'egg', .25);
    const rip = i => seg(t, L(22, 4.0) + i * .55, L(22, 4.0) + i * .55 + .5);
    const flick = [0, 1, 2, 3, 4].reduce((s, i) => s + Math.sin(rip(i) * Math.PI), 0);
    heap(pans.L[0], pans.L[1] - 10, 128, 190, t, 'heapG', { col: mixCol(mixCol(Z.A, Z.P, .25), Z.gold2, .5 * flick) });
    for (let i = 0; i < 5; i++) { const k = rip(i); if (k > 0 && k < 1) { boilSeed('rpl' + i); inkLine(ellPts(pans.L[0], pans.L[1] - 120, 90 + 80 * k, 110 + 70 * k, 24).concat([[pans.L[0] + 90 + 80 * k, pans.L[1] - 120]]), 3 * (1 - k), Z.goldDk, 'ink', .5); } }
    atp(pans.L[0] + 14, pans.L[1] - 210 - 8 * Math.sin(t * 2), .75, { key: 'mkG', t, mark: true });
    for (let i = 0; i < 5; i++) K.sparkle(pans.L[0] + 50, pans.L[1] - 250, 30, rip(i), Z.gold2);
    const still = t > L(22, 7.3) && t < L(22, 12.3);
    const mood = K.act(t, [[R2_END, 'calm', { lookX: -.7 }], [L(22, 3.4), 'happy', { lookX: -.8, lookY: .3 }], [L(22, 7.3), 'calm', { lookX: 0, lookY: 0, armsFront: true, armF: { at: [.6, -1.4] }, armB: { at: [-.4, -1.3] } }],
      [L(22, 12.3), 'love'], [L(22, 14.1), 'wave'], [DUR - 2.4, 'happy']]);
    pip(pans.R[0], pans.R[1] - 6, UA, { ...mood, flip: true, key: 'pg' });
    const at = toScreen(pans.R[0], pans.R[1] - 6 - 3 * UA);
    camEnd();
    // the push into Pip's tummy: cells, each with its little loop turning
    const ins = seg(t, L(22, 9.75), L(22, 11.55));
    if (ins > 0 && ins < 1) {
      boilSeed('gin'); paint(rectPts(-60, -60, W + 120, H + 120), { wash: PIPC.pip, ink: null });
      paint(ellPts(960, 540, 500, 430, 48), { wash: '#F8DCCF', fill: '#EFC4B4', fillOp: 70, tex: .4, ink: PAL.ink, sw: 2 });
      const CP = [[760, 360], [1060, 330], [1260, 520], [660, 600], [960, 560], [1120, 760], [800, 790]];
      CP.forEach(([x, y], i) => { K.cell(x, y, 92, i % 2 ? '#F2B9A8' : '#F6C8A0', i % 2 ? '#D9917E' : '#DFA06E', t, { key: 'gc' + i, mood: i % 3 ? 'happy' : 'calm', seed: i, nucleus: false,
        extras: () => { boilSeed('gl' + i); const lx = x + 40, ly = y + 40; inkLine(ellPts(lx, ly, 26, 16, 20).concat([[lx + 26, ly]]), 1.6, Z.goldDk, 'ink', .5); const a2 = t * 4 + i; paint(ellPts(lx + Math.cos(a2) * 26, ly + Math.sin(a2) * 16, 6, 6, 8), { wash: Z.A, ink: PAL.ink, sw: .6 }); } }); });
    }
    flash(seg(t, L(22, 9.4), L(22, 9.75)) - seg(t, L(22, 9.75), L(22, 10.1)) + seg(t, L(22, 11.2), L(22, 11.55)) - seg(t, L(22, 11.55), L(22, 11.9)), PAL.cream);
    if (lt < .3) brushWipe(.5 + lt / .6, ['#F2C48F', Z.homeGold]);
    const io = seg(t, DUR - 2.5, DUR - .15);
    if (io > 0) iris(at[0], at[1], kf(io, [[0, 1900], [.65, 230], [.8, 210], [1, 0]], ease));
  }

  // ================================ the covers ================================
  const COVER_FONT = '"HanziPen SC", "Wawati SC", "PingFang SC", sans-serif';
  function coverArt(t, o) {
    K.setT(.6);
    ground(Z.homeGold, .6, { key: 'cv', blob: Z.homeGoldBlob, n: 5 });
    for (let i = 0; i < 14; i++) { boilSeed('ray' + i); const a = i / 14 * TAU, r0 = 140, r1 = 1800, w = .08, cx = o.pip[0], cy = o.pip[1] - 3 * o.u;
      paint([[cx + Math.cos(a - w) * r0, cy + Math.sin(a - w) * r0], [cx + Math.cos(a - w) * r1, cy + Math.sin(a - w) * r1], [cx + Math.cos(a + w) * r1, cy + Math.sin(a + w) * r1], [cx + Math.cos(a + w) * r0, cy + Math.sin(a + w) * r0]], { wash: '#FBE3B4', ink: null }); }
    boilSeed('cvtb'); paint(rectPts(-60, 960, W + 120, 200), { wash: Z.table, fill: Z.tableDk, fillOp: 60, tex: .5, ink: null });
    const [hx, hy] = o.heap, [px, py] = o.pip;
    for (const [x, y, rw] of [[hx, hy, o.hr * 1.25], [px, py, o.u * 3.2]]) { boilSeed('cvpn' + x);
      const B = []; for (let i = 0; i <= 16; i++) { const ang = i / 16 * Math.PI; B.push([x - Math.cos(ang) * rw, y + Math.sin(ang) * rw * .28]); }
      paint(B, { wash: Z.brass, fill: Z.brassDk, fillOp: 70, tex: .45, ink: PAL.ink, sw: 2 }); paint(ellPts(x, y, rw, rw * .13, 26), { wash: mixCol(Z.brass, PAL.cream, .3), ink: PAL.ink, sw: 2 }); }
    heap(hx, hy - 8, o.hr, o.hr * 1.15, .6, 'cvh', { sk: 1.6 });
    pip(px, py - 6, o.u, { ...pipFeel('wow', 1.3), face: 'wow', emote: null, lookX: -1, lookY: .3, armF: [.15, 2.3], armB: [.45, 1.6], leaf: -.4, flip: true, noShadow: true, weight: 1.4, key: 'cvpip' });
    flushLetters();
  }
  const measure = (txt, size) => { const c = (measure.c ||= document.createElement('canvas').getContext('2d')); c.font = `bold ${size}px ${COVER_FONT}`; return c.measureText(txt).width; };
  function coverText(x, y, size, parts) {
    let cx = x;
    for (const [txt, col, k = 1] of parts) { const sz = size * k, w = measure(txt, sz); letter(txt, cx, y, sz, col, { screen: true, align: 'left', font: `bold ${sz}px ${COVER_FONT}`, stroke: PAL.ink }); cx += w + size * .02; }
  }
  LOOPS.cover = t => {
    coverArt(t, { pip: [1430, 940], u: 118, heap: [470, 880], hr: 250 });
    coverText(205, 210, 170, [['一天', PAL.cream], ['用掉', Z.gold2, 1.1]]);
    coverText(205, 420, 170, [['一个', PAL.cream], ['你', '#E8524A', 1.25], ['？', PAL.cream]]);
  };
  LOOPS.cover.len = 2;
  LOOPS.cover43 = t => {                                          // crop x 240..1680 afterwards
    coverArt(t, { pip: [1330, 960], u: 104, heap: [560, 890], hr: 205 });
    coverText(240 + 150, 220, 150, [['一天', PAL.cream], ['用掉', Z.gold2, 1.1]]);
    coverText(240 + 150, 410, 150, [['一个', PAL.cream], ['你', '#E8524A', 1.25], ['？', PAL.cream]]);
  };
  LOOPS.cover43.len = 2;

  shots([[0, shotA], [A_END, shotB], [B_END, shotC1], [C1_END, shotC2], [C2_END, shotC3], [C_END, shotR1], [R1_END, shotD], [D_END, shotE], [E_END, shotF], [F_END, shotR2], [R2_END, shotG]]);
})();
