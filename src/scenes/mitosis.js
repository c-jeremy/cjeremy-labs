// mitosis.js: "Pip讲有丝分裂", 427 s. How one cell copies itself into two, exactly: a scraped knee and an onion's roots
// (both are cells dividing), the cell cycle (interphase is over 90 %), interphase (growth, the 8-hour DNA copy from
// thousands of origins, sister chromatids, the centrosome copy), prophase, metaphase (the spindle grabs every centromere),
// the spindle checkpoint, anaphase (centromeres split, 92), telophase, cleavage, a recap, the plant cell (no centrosomes,
// a barrel spindle from the poles, the cell plate from Golgi vesicles), the onion root-tip practical (解离 → 漂洗 → 染色 →
// 制片, the field, counting phases), what one mistake does, a second recap, and back to the windowsill.
// See storyboards/mitosis.md. Props from mrna_kit.js (MK); Pip's slapstick from pip_toon.js (TOON).
// Every time is tied to a voice line: L(i, d) = line i's start + d seconds, so a retimed line moves its pictures.
(() => {
  const K = MK;
  const Z = {
    home: '#F6D9B6', homeBlob: '#FBEAD2', sill: '#DFA066', sillDk: '#B8743F', sillTop: '#E9B67E',
    win: '#CFE6F2', night: '#2D3366', frame: '#C98F5A', frameDk: '#9E6A3C', sun: '#F7C64A', moon: '#F4EBC8', star: '#FFF1C4',
    eve: '#F2C08A', eveBlob: '#F8D9AE', eveSky: '#F5B27A',
    glass: '#E3F1F4', water: '#BFE0EA', waterDk: '#8FC3D6', onion: '#E8C08E', onionDk: '#C38E58', onionLt: '#F3D9B4', root: '#F8F2E4', rootDk: '#D8CBAE', shoot: '#8DBA6A', shootDk: '#5E8C46',
    pebble: '#A9A39B', scrape: '#E0675B', scrapeDk: '#B9443C', band: '#F2D3A6', bandDk: '#C99A62',
    sky: '#DCEBF6', skyBlob: '#EEF5FB', arcI: '#7FB7A8', arcIDk: '#4F8C7C', arcM: '#EE8C6E', arcMDk: '#C2614A',
    tissue: '#F4D6C6', tissueBlob: '#FAE6DA', nb: '#F7DDCD', nbDk: '#EBC3AE',
    cyto: '#FCE7D8', cytoDk: '#F1CDB6', nuc: '#ECE5F5', nucDk: '#D3C7E8', env: '#9C88C9', nucleolus: '#9A7FC2', ribo: '#C98A73', prot: '#E7B04E',
    pat: '#5B8FD6', patDk: '#3B67A8', mat: '#E2708C', matDk: '#B44D6A', cen: '#3B3346',
    fiber: '#6F9A87', cent: '#3F9C93', gold: '#F0A93C', goldDk: '#C27F1E', gold2: '#FFD27A', red: '#D2413F',
    dnaBg: '#E7EFF5', dnaBlob: '#F4F8FB', bb: '#6E6A8E', bbNew: '#E39A4C', nA: '#E8AA38', nT: '#6FB3A8', nG: '#E2708C', nC: '#8E9BE0',
    recap: '#F5EEDD', recapBlob: '#FBF6EA',
    plant: '#DDEBC8', plantBlob: '#EEF5E2', pcyto: '#F3F8E6', pcytoDk: '#DCEAC6', wall: '#C9B27A', wallDk: '#9C8550', golgi: '#D9B84A', golgiDk: '#A8892C', ves: '#F0D873',
    lab: '#D3EAE8', labBlob: '#E8F5F3', bench: '#C4AE90', benchDk: '#927C62', stain: '#8A4FA8', stainDk: '#5E2E7C', stainLt: '#D9C3E6', sCyto: '#F6EEF7', sCytoDk: '#E4D3EC',
    acid: '#F3EBB2', alc: '#E2ECF6', metal: '#BCC5CE', metalDk: '#7E8993', slideC: '#E6F2F5', scope: '#ECE6DA', scopeDk: '#A3998A',
    mauve: '#E3D3E0', mauveBlob: '#F1E6EF', sick: '#CDBFC8', cancer: '#B8404A', cancerDk: '#7E2430'
  };
  const L = (i, d = 0) => VO_STARTS[i - 1] + d;
  const A_END = L(4) - 1.45, B1_END = L(5) - .7, C_END = L(16) - 1.45, R1_END = L(17) - 1.7, D_END = L(21) - 1.5,
    E_END = L(27) - 1.45, F_END = L(29) - 1.5, R2_END = L(30) - 1.6;
  const viewRect = (pad = 60) => { if (!CAM) return rectPts(-pad, -pad, W + 2 * pad, H + 2 * pad); const hw = 960 / CAM.zoom + pad, hh = 540 / CAM.zoom + pad; return rectPts(CAM.cx - hw, CAM.cy - hh, 2 * hw, 2 * hh); };
  const inView = (x, y, r = 0) => { if (!CAM) return x > -r && x < W + r && y > -r && y < H + r; const hw = 960 / CAM.zoom + r, hh = 540 / CAM.zoom + r; return Math.abs(x - CAM.cx) < hw && Math.abs(y - CAM.cy) < hh; };
  const near = (t, a, w = .3) => Math.exp(-Math.pow((t - a) / w, 2));
  const pulseK = (t, a, len = .7) => t > a && t < a + len ? Math.sin(seg(t, a, a + len) * Math.PI) : 0;
  const popIn = (t, a, len = .35) => backOut(seg(t, a, a + len));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const val = (v, i, d = 0) => v == null ? d : typeof v === 'function' ? v(i) : v;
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
  function dashPath(P, k, col, key, w = 2, every = 2) {             // a dashed polyline that draws itself to k
    if (k <= .02) return; boilSeed('dp' + key);
    const n = P.length - 1, m = Math.floor(n * k);
    for (let i = 0; i < m; i += every) inkLine([P[i], P[Math.min(i + 1, n)]], w, col, 'ink', 0);
  }
  function arrow(x0, y0, x1, y1, k, col, key, w = 14) {           // a painted arrow that draws itself
    if (k <= .02) return; boilSeed('arr' + key);
    const q = ease(k), ex = lerp(x0, x1, q), ey = lerp(y0, y1, q), a = Math.atan2(y1 - y0, x1 - x0), hl = w * 1.9;
    const bx = ex - Math.cos(a) * hl, by = ey - Math.sin(a) * hl;
    if (Math.hypot(bx - x0, by - y0) > 4) paint(ribbon([[x0, y0], [lerp(x0, bx, .5), lerp(y0, by, .5) + 3], [bx, by]], w * .8, w), { wash: col, ink: PAL.ink, sw: .9 });
    const nx = -Math.sin(a), ny = Math.cos(a);
    paint([[ex, ey], [bx + nx * w * 1.2, by + ny * w * 1.2], [bx - nx * w * 1.2, by - ny * w * 1.2]], { wash: col, ink: PAL.ink, sw: .9 });
  }
  function ringStrokes(P, sw, col, key, step = 8) {                 // a closed outline as short overlapping strokes (keeps its shape under zoom)
    const n = P.length;
    for (let i = 0; i < n; i += step) { boilSeed('rs' + key + i); const Q = []; for (let j = 0; j <= step + 1; j++) Q.push(P[(i + j) % n]); inkLine(Q, sw, col, 'ink', .4); }
  }
  function cloudPts(cx, cy, rx, ry, n, seed) {                       // a puffy outline: bumps round an ellipse
    const P = [];
    for (let i = 0; i < n * 6; i++) { const a = i / (n * 6) * TAU, b = Math.abs(Math.sin(a * n / 2 + seed)); P.push([cx + Math.cos(a) * rx * (.86 + .18 * b), cy + Math.sin(a) * ry * (.86 + .18 * b)]); }
    return P;
  }
  // a little round cell that splits into two at t0 (len s): the "a cell becomes two" pop, used in crowds
  function popCell(x, y, r, t, t0, key, o = {}) {
    const k = seg(t, t0, t0 + (o.len || .4)), col = o.col || '#F6C9B8', dk = o.dk || '#E3A08C';
    if (t < t0 - (o.pre ?? 99)) return;
    boilSeed('pc' + key);
    const sw = clamp(r / 14, .5, 1);
    if (k <= 0) { paint(ellPts(x, y, r, r, 14), { wash: col, washOp: o.op || 255, ink: PAL.ink, sw }); return; }
    const d = r * .78 * easeOut(k), rr = r * lerp(1, .8, k);
    if (k < 1) paint(ellPts(x, y, r * (1 + .25 * k), r * (1 - .2 * k), 16), { wash: col, washOp: o.op || 255, ink: PAL.ink, sw });
    else for (const sd of [-1, 1]) paint(ellPts(x + sd * d, y, rr, rr, 14), { wash: sd < 0 ? col : dk, washOp: o.op || 255, ink: PAL.ink, sw });
    if (k > 0 && k < 1) K.sparkle(x, y - r, r * 1.2, k, PAL.cream);
  }

  // ---------- chromosomes (the meiosis film's model, re-used) ----------
  // A chromatid runs from its top end (f = 0) to its bottom end (f = 1) along ang (ang = π/2: top end up), with the
  // centromere at f = c, placed at (cx, cy). o: w, bow (ends lean along +n), off (shift along +n), cond (0..1: a loose
  // thread → a condensed chromatid), hi (0..1 lighten). segs: [[f0, f1, col, dx, dy]].
  const nrm = ang => [-Math.sin(ang), Math.cos(ang)];
  function cpt(cx, cy, ang, Lc, c, f, o) {
    const d = [Math.cos(ang), Math.sin(ang)], n = nrm(ang), u = (f - c) * Lc, Lh = Math.max(c, 1 - c) * Lc, cond = o.cond ?? 1;
    const ls = lerp(1.45, 1, cond), wig = (1 - cond) * 24 * (o.ws ?? 1);
    const off = (o.off || 0) + (o.bow || 0) * Math.pow(Math.abs(u) / Lh, 1.6) + wig * Math.sin(u * .11 / (o.ws ?? 1) + (o.ph || 0));
    return [cx + d[0] * u * ls + n[0] * off, cy + d[1] * u * ls + n[1] * off];
  }
  function piece(cx, cy, ang, Lc, c, f0, f1, col, o, dx = 0, dy = 0) {
    const cond = o.cond ?? 1, w = (o.w || 26) * lerp(.24, 1, ease(cond)), N = Math.max(5, Math.round((f1 - f0) * Lc / 7));
    const Lp = [], Rp = [];
    for (let i = 0; i <= N; i++) {
      const g = (1 - Math.cos(Math.PI * i / N)) / 2, f = f0 + (f1 - f0) * g;
      const p = cpt(cx, cy, ang, Lc, c, f, o), q = cpt(cx, cy, ang, Lc, c, Math.min(1, f + .01), o), r = cpt(cx, cy, ang, Lc, c, Math.max(0, f - .01), o);
      let tx = q[0] - r[0], ty = q[1] - r[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const round = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * f - 1), 7))), pinch = 1 - .3 * Math.exp(-Math.pow((f - c) * Lc / (.06 * Lc + 3), 2));
      const hw = w / 2 * Math.max(.04, round) * pinch;
      Lp.push([p[0] - ty * hw + dx, p[1] + tx * hw + dy]); Rp.push([p[0] + ty * hw + dx, p[1] - tx * hw + dy]);
    }
    const hi = o.hi || 0, c2 = mixCol(col, PAL.cream, .5 * hi);
    if (w < 11) paint(Lp.concat(Rp.reverse()), { wash: mixCol(c2, PAL.ink, .12), ink: null });
    else paint(Lp.concat(Rp.reverse()), { wash: c2, ink: PAL.ink, sw: o.sw ?? clamp(w / 28, .45, 1.05) * (1 + .6 * hi), curv: .15 });
  }
  function chromatid(cx, cy, ang, P, segs, o, key) {
    boilSeed('ct' + key);
    for (const [f0, f1, col, dx = 0, dy = 0] of segs) if (f1 - f0 > .005) piece(cx, cy, ang, P.L, P.c, f0, f1, col, o, dx, dy);
  }
  const clip = (segs, a, b) => segs.map(([f0, f1, ...r]) => [Math.max(f0, a), Math.min(f1, b), ...r]).filter(s => s[1] - s[0] > .005);
  function centromere(x, y, w, key, hi = 0, col = Z.cen) { boilSeed('cm' + key); paint(ellPts(x, y, w * .3 * (1 + .5 * hi), w * .3 * (1 + .5 * hi), 12), { wash: mixCol(col, Z.gold, hi), ink: null }); }
  // a chromosome: one chromatid (rep 0) or two sisters (rep 1) joined at the centromere
  function chromo(x, y, ang, P, o, key) {
    const w = o.w || 26, rep = clamp(o.rep ?? 1), n = nrm(ang), base = { w, cond: o.cond ?? 1, ph: hash(key.length * 7 + P.L) * 6, ws: o.ws };
    const A = o.segsA, B = o.segsB || A;
    if (rep <= .001) { chromatid(x, y, ang, P, A, { ...base, hi: o.hi || 0 }, key + 'a'); centromere(x, y, w, key, o.cenHi || 0, o.cenCol); return; }
    const e = ease(rep), cd = ease(o.cond ?? 1), wd = w * lerp(.24, 1, cd);        // wd: the drawn thread width at this condensation
    const gap = lerp(wd * .55, w * .47, cd) * e, bw = ((o.bow ?? w * .55) * lerp(.15, 1, cd) + (o.peek || 0) * w * .85) * e;   // loose sisters lie side by side, pinned at the centromere; a peek splays their arms only
    chromatid(x, y, ang, P, clip(B, P.c - e * P.c, P.c + e * (1 - P.c)), { ...base, off: -gap, bow: -bw, hi: o.hi || 0 }, key + 'b');
    chromatid(x, y, ang, P, A, { ...base, off: gap, bow: bw, hi: o.hi || 0 }, key + 'a');
    centromere(x, y, w * (1 + .3 * e), key, o.cenHi || 0, o.cenCol);
  }
  const solid = col => [[0, 1, col]];
  // the outline of two circles (r) melting into one: smooth-min of their distance fields, sampled on rays from the midpoint
  function blobPts(x1, y1, x2, y2, r, s, n = 64) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, D = Math.hypot(x2 - x1, y2 - y1), Rm = D / 2 + r + 3 * s + 30, P = [];
    const f = (x, y) => { const a = Math.hypot(x - x1, y - y1) - r, b = Math.hypot(x - x2, y - y2) - r; return -s * Math.log(Math.exp(-a / s) + Math.exp(-b / s)); };
    const st = Math.max(2, r / 60);
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, ca = Math.cos(a), sa = Math.sin(a); let d = Rm;
      while (d > 0 && f(mx + ca * d, my + sa * d) > 0) d -= st;
      let lo = Math.max(0, d), hi = d + st; for (let k = 0; k < 7; k++) { const m = (lo + hi) / 2; if (f(mx + ca * m, my + sa * m) > 0) hi = m; else lo = m; }
      P.push([mx + ca * lo, my + sa * lo]);
    }
    return P;
  }
  function fibre(p, q, k, key, sag = 10, col = Z.fiber, w = 1.3) {   // a spindle fibre from a pole p toward q, grown to k
    if (k <= .02) return; boilSeed('fb' + key);
    const ex = lerp(p[0], q[0], k), ey = lerp(p[1], q[1], k), nx = -(q[1] - p[1]), ny = q[0] - p[0], nl = Math.hypot(nx, ny) || 1;
    inkLine([p, [lerp(p[0], ex, .5) + nx / nl * sag, lerp(p[1], ey, .5) + ny / nl * sag], [ex, ey]], w, col, 'inkfine', .5);
  }
  function polarFibres(P1, P2, k, key, fr = [-.46, -.3, .3, .46], col = mixCol(Z.fiber, Z.cyto, .5)) {   // the spindle's outline: a few bowed fibres pole to pole (fr: bulge as a fraction of the pole distance)
    if (k <= .02) return;
    const mx = (P1[0] + P2[0]) / 2, my = (P1[1] + P2[1]) / 2, nx = -(P2[1] - P1[1]), ny = P2[0] - P1[0], nl = Math.hypot(nx, ny);
    for (let i = 0; i < fr.length; i++) {
      const b = fr[i] * nl;
      for (const [a, z] of [[P1, 0], [P2, 1]]) {
        boilSeed('pf' + key + i + z);
        const m = [mx + nx / nl * b, my + ny / nl * b], e = [lerp(a[0], m[0], k * .96), lerp(a[1], m[1], k * .96)];
        inkLine([a, [lerp(a[0], e[0], .5) + nx / nl * b * .25, lerp(a[1], e[1], .5) + ny / nl * b * .25], e], .85, col, 'inkfine', .6);
      }
    }
  }
  // a centriole pair: two little barrels at right angles; asters (star rays) grow out to aster
  function cPair(x, y, s, aster, key, hi = 0, out = null, clip = null) {   // out: the outward direction (rays fan away from the spindle only); clip {c, r}: rays stop short of the membrane
    if (s <= .02) return;
    const nr = out == null ? 14 : 9;
    if (aster > .02) for (let i = 0; i < nr; i++) { boilSeed('as' + key + i); const a = out == null ? i / 14 * TAU + .1 : out + (i / (nr - 1) - .5) * 2.3, r0 = 22 * s;
      let r1 = r0 + (out == null ? 62 : 50) * s * easeOut(aster) * (.7 + .3 * hash(i + 5));
      if (clip) { const ux = Math.cos(a), uy = Math.sin(a), px = x - clip.c[0], py = y - clip.c[1], b = px * ux + py * uy, q = b * b - (px * px + py * py - clip.r * clip.r);
        if (q > 0) r1 = Math.min(r1, -b + Math.sqrt(q) - 10 * s); }
      if (r1 <= r0 + 4 * s) continue;
      inkLine([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 1.1, mixCol(Z.fiber, Z.cyto, .15), 'inkfine', 0); }
    boilSeed('cp' + key);
    const c = mixCol(Z.cent, PAL.cream, .4 * hi), sw = clamp(.9 * s, .45, 1.2);
    paint(rrPts(x - 17 * s, y - 6.5 * s, 30 * s, 13 * s, 4 * s), { wash: c, ink: PAL.ink, sw });
    paint(rrPts(x + 6 * s, y - 20 * s, 13 * s, 32 * s, 4 * s), { wash: mixCol(c, PAL.cream, .25), ink: PAL.ink, sw });
    if (s > .5) for (let i = 0; i < 3; i++) { inkLine([[x - 11 * s + i * 8 * s, y - 5 * s], [x - 11 * s + i * 8 * s, y + 5 * s]], .6, mixCol(Z.cent, PAL.ink, .4), 'inkfine', 0); inkLine([[x + 8 * s, y - 13 * s + i * 8 * s], [x + 17 * s, y - 13 * s + i * 8 * s]], .6, mixCol(Z.cent, PAL.ink, .4), 'inkfine', 0); }
  }

  // ---------- the model cell: 3 chromosome pairs (long, medium, short), Papa's blue and Mama's rose ----------
  // ip/ia: place and angle in the interphase nucleus; py: the slot on the metaphase plate (its middle, from the cell centre)
  const SP = [
    { L: 92, c: .4, col: Z.pat, ip: [-82, -80], ia: 2.1, py: -267 },
    { L: 122, c: .38, col: Z.mat, ip: [58, -62], ia: 1.15, py: -146 },
    { L: 62, c: .3, col: Z.pat, ip: [-104, 40], ia: .75, py: -39 },
    { L: 62, c: .3, col: Z.mat, ip: [100, 52], ia: 2.45, py: 39 },
    { L: 122, c: .38, col: Z.pat, ip: [-8, 6], ia: 1.75, py: 146 },
    { L: 92, c: .4, col: Z.mat, ip: [40, 104], ia: .45, py: 267 }
  ];
  const POLE = 335, DAUGHTER = 300, NUC = 185;
  // st (all 0..1 unless said): grow (radius factor), rep, cond (numbers or i → value), env, nucl, cs (centrosome copied),
  // poles, aster, spin, kin, kinOut, plate, sep, err {i}, lag {i, dx, kinR, blink, search}, newEnv, newNucl, cyto,
  // faces, hi(i), hiS(i, side), cenHi, split; plant cells: ves, line, fuse, spread, wallK.
  // o: key, t, plant, stain, mood, cents (false: no centrosomes drawn), col/dk (cytoplasm)
  function divCell(x, y, s, st, o = {}) {
    const key = o.key || 'dc', t = o.t ?? 0, plant = !!o.plant, cs = plant ? .86 : 1, w = 24 * s * cs;
    const colOf = i => o.stain ? Z.stain : SP[i].col;
    const cyto = st.cyto || 0, tel = st.tel || 0;
    const cytCol = o.stain ? Z.sCyto : plant ? Z.pcyto : (o.col || Z.cyto);
    let cents = [[x, y], [x, y]], waist = null; const cellR = plant ? 0 : lerp(380 * s * (st.grow ?? 1), 275 * s, ease(st.cyto || 0));
    if (plant) plantBody(x, y, s, st, key, o);
    else ({ cents, waist } = animalBody(x, y, s, st, key, o));
    const N = [x, y - 10 * s], rn = NUC * s * cs;
    const env = st.env ?? 1;
    if (env > .02) nucleus(N[0], N[1], rn, env, st.nucl ?? 1, key, o, cytCol);
    const pw = plant ? 350 : POLE;
    const pole = (sd, cyy) => plant ? [x + sd * pw * s, y + (cyy - y) * .5] : [x + sd * POLE * s, y];
    // centrosomes (animal): one pair above the nucleus, copied (cs), then carried round to the poles
    if (!plant && o.cents !== false) {
      const pk = ease(st.poles || 0), dup = st.cs ?? 1, R = lerp(233, POLE, pk) * s;
      for (const [sd, a1] of [[-1, -Math.PI], [1, 0]]) {
        if (sd === 1 && dup <= .02) continue;
        const a = lerp(-Math.PI / 2, a1, pk), spread = 26 * s * ease(dup) * (1 - pk) * sd;
        cPair(x + Math.cos(a) * R + spread, y + Math.sin(a) * R, 1.45 * s * (sd === 1 ? backOut(dup) : 1), st.aster || 0, key + 'c' + sd, st.cHi || 0, a, { c: cents[sd < 0 ? 0 : 1], r: cellR });
      }
    }
    // the spindle
    const spin = (st.spin || 0) * (1 - (st.kinOut || 0));
    if (spin > .02) {
      if (plant) for (const i of [0, 1, 4, 5]) {                     // a barrel: the outer fibres from the broad poles, bowed out (the inner ones would cross the chromosomes)
        const v = (i - 2.5) * 46 * s, a = [x - pw * s, y + v * .9], b = [x + pw * s, y + v * .9], m = [x, y + v * 2.1];
        for (const [p, z] of [[a, 0], [b, 1]]) { boilSeed('bf' + key + i + z); const e = lerp2(p, m, spin * .96);
          inkLine([p, [lerp(p[0], e[0], .5), lerp(p[1], e[1], .5) + (e[1] - p[1]) * .35], e], .85, mixCol(Z.fiber, cytCol, .3), 'inkfine', .6); }
      }
      else polarFibres([x - POLE * s, y], [x + POLE * s, y], spin, key, undefined, mixCol(Z.fiber, cytCol, .5));
    }
    // the daughter nuclei (telophase), fill under the chromosomes
    const dFin = (plant ? 205 : 250) * s, shift = plant ? 0 : (DAUGHTER - 250) * s * ease(cyto);
    const newEnv = st.newEnv || 0, rn2 = 128 * s * cs;
    if (newEnv > .02) for (const sd of [-1, 1]) { boilSeed('ne' + key + sd); paint(ellPts(x + sd * (dFin + shift), y, rn2, rn2 * 1.05, 30), { wash: o.stain ? Z.sCytoDk : Z.nuc, washOp: 255 * newEnv, ink: null }); }
    if (st.eq > .02) { const P = []; for (let i = 0; i <= 30; i++) P.push([x, y - 340 * s + i * 680 * s / 30]); dashPath(P, st.eq, mixCol(Z.goldDk, cytCol, .2), key + 'eq', 1.8); }   // the equator, under the chromosomes
    // chromosomes and their fibres
    const out = [];
    const list = [0, 1, 2, 3, 4, 5].filter(i => i !== o.skip).concat(o.extra != null ? [o.extra + 10] : []);
    for (const ii of list) {
      const i = ii % 10, isX = ii >= 10;
      const sp = isX ? { ...SP[i], ip: [SP[i].ip[0] + 70, SP[i].ip[1] + 70] } : SP[i], P = { L: sp.L * s * cs, c: sp.c }, col = isX && o.extraCol ? o.extraCol : colOf(i);
      const pk = ease(clamp((st.plate || 0) * 1.5 - i * .1));
      const lag = st.lag && st.lag.i === i ? st.lag : null;
      const Ni = [N[0] + sp.ip[0] * s * cs, N[1] + sp.ip[1] * s * cs];
      const Mi = [x + (lag ? lag.dx * s : 0), y + (sp.py + (sp.c - .5) * sp.L) * s * cs];
      const pos = lerp2(Ni, Mi, pk), ang = lerp(sp.ia, Math.PI / 2, pk);
      const rep = val(st.rep, i, 1), cond = val(st.cond, i, 1), hi = val(st.hi, i, 0);
      const sep = clamp((st.sep || 0) * 1.06 - i * .01);
      const kin = clamp((st.kin || 0) * 1.6 - i * .12) * (1 - (st.kinOut || 0));
      const err = st.err && st.err.i === i;
      if (sep <= 0) {
        const n = nrm(ang), gap = w * .47 * ease(rep);
        const cl = [pos[0] + n[0] * gap, pos[1] + n[1] * gap], cr = [pos[0] - n[0] * gap, pos[1] - n[1] * gap];
        if (kin > .02) {
          fibre(pole(-1, pos[1]), cl, kin, key + 'kl' + i, 6 * s);
          const kr = lag ? lag.kinR : kin; if (kr > .02) fibre(pole(1, pos[1]), cr, kr, key + 'kr' + i, -6 * s);
        }
        chromo(pos[0], pos[1], ang, P, { rep, cond, w, segsA: solid(col), hi: hi + .5 * (st.peek || 0), peek: st.peek || 0, cenHi: st.cenHi || 0, ws: s * cs }, key + 'ch' + ii);
        if (lag && lag.blink > 0) { boilSeed('lb' + key); paint(ellPts(cr[0], cr[1], 9 * s, 9 * s, 12), { wash: Z.red, ink: PAL.ink, sw: .6 }); }
        if (st.split > 0 && st.split < 1) K.burst(pos[0], pos[1], 30 * s, st.split, Z.goldDk, key + 'sp' + i);
        out.push({ i, pos, cl, cr });
      } else {
        const q = ease(sep), ds = lerp(w * .47 + 2 * s, dFin, q);
        const yy = y + (pos[1] - y) * lerp(1, .62, q) * lerp(1, .5, tel), P2 = { L: P.L * lerp(1, .56, tel), c: P.c };
        const moving = Math.sin(Math.PI * clamp(q * 1.12)) * (1 - tel);
        for (const sd of [-1, 1]) {
          let xx = x + sd * (ds + shift) + (hash(i * 3 + sd) - .5) * 90 * s * cs * tel, fromPole = sd;
          if (err && sd === 1) { xx = x + lerp(w * .47 + 2 * s, -(dFin - 36 * s), q) - shift; fromPole = -1; }
          const kk = (1 - (st.kinOut || 0)) * (1 - tel);
          if (kk > .02) fibre(pole(fromPole, yy), [xx, yy], kk, key + 'ka' + i + sd, 0);
          const bow = (err && sd === 1 ? -1 : sd) * w * 1.25 * moving, hs = st.hiS ? st.hiS(i, sd) : 0;
          chromatid(xx, yy, Math.PI / 2, P2, solid(col), { w, cond, off: 0, bow, hi: hs, ws: s * cs }, key + 'ca' + i + sd);
          centromere(xx, yy, w, key + 'cc' + i + sd, 0);
          if (err && sd === 1 && st.errGlow > 0) holdRing(xx, yy, 34 * s, P.L * .75, st.errGlow, Z.red, key + 'eg', 2.6);
          if (err && sd === 1 && st.errGap > 0) { boilSeed('egp' + key); const gx = x + dFin + shift, P2 = ellPts(gx, yy, w * .55, P.L * .5, 24); dashPath(P2.concat([P2[0]]), st.errGap, Z.red, key + 'gap', 1.6); }
        }
      }
    }
    if (newEnv > .02) for (const sd of [-1, 1]) {                    // the daughter envelopes draw themselves round, then nucleoli
      const cx = x + sd * (dFin + shift), P = ellPts(cx, y, rn2, rn2 * 1.05, 48), m = Math.floor(48 * newEnv);
      for (let i = 0; i < m; i += 6) { boilSeed('nel' + key + sd + i); inkLine(P.slice(i, Math.min(m, i + 7) + 1), clamp(1.5 * s, .5, 1.5), Z.env, 'ink', .4); }
      const nk = st.newNucl || 0; if (nk > .02) { boilSeed('nn' + key + sd); paint(ellPts(cx + rn2 * .35, y - rn2 * .32, 22 * s * backOut(nk), 19 * s * backOut(nk), 12), { wash: Z.nucleolus, ink: null }); }
    }
    if (plant) cellPlate(x, y, s, st, key, t);
    if (waist && cyto > .02 && cyto < .995) {                           // the contractile ring, edge on: a gold belt at the waist
      boilSeed('belt' + key); const hh = Math.max(4, waist), P = ellPts(x, y, 15 * s * (1 - .5 * cyto), hh, 30);
      inkLine(P.slice(0, 16), clamp(3.2 * s, 1, 3.2), Z.goldDk, 'ink', .4); inkLine(P.slice(15).concat([P[0]]), clamp(3.2 * s, 1, 3.2), Z.gold, 'ink', .4);
    }
    const fk = st.faces || 0;
    if (fk > .02) {
      const fc = plant ? [[x - 200 * s, y + 178 * s], [x + 200 * s, y + 178 * s]] : [[cents[0][0], y - 190 * s], [cents[1][0], y - 190 * s]];
      fc.forEach(([fx, fy], j) => K.face(fx, fy, 64 * s, t, { mood: (o.moods && o.moods[j]) || o.mood || 'happy', seed: j * 1.7, blink: fk < 1 ? 1 - ease(fk) : undefined }));
    }
    return { cents, out, N, rn, pole };
  }
  function animalBody(x, y, s, st, key, o) {
    const k = ease(st.cyto || 0), r0 = 380 * s * (st.grow ?? 1), r1 = 275 * s, d = DAUGHTER * s * k, r = lerp(r0, r1, k);
    const c1 = [x - d, y], c2 = [x + d, y], col = o.stain ? Z.sCyto : (o.col || Z.cyto), dk = o.stain ? Z.sCytoDk : (o.dk || Z.cytoDk);
    const shapes = k < .005 ? [ellPts(x, y, r, r, 64)] : k < .995 ? [blobPts(c1[0], c1[1], c2[0], c2[1], r, lerp(60, .8, k) * s)] : [ellPts(c1[0], c1[1], r, r, 64), ellPts(c2[0], c2[1], r, r, 64)];
    const sw = clamp(1.5 * s * 1.4, .6, 1.5);
    shapes.forEach((P, j) => {
      boilSeed('bc' + key + j); paint(P, { wash: col, fill: dk, fillOp: 50, tex: .45, bleed: .05, ink: null });
      if (s > .45) ringStrokes(P, sw, PAL.ink, key + j); else { boilSeed('bco' + key + j); paint(P, { ink: PAL.ink, sw }); }
    });
    const waist = shapes.length === 1 && k > .005 ? Math.abs(shapes[0][16][1] - y) : null;
    return { cents: [c1, c2], waist };
  }
  function plantBody(x, y, s, st, key, o) {
    const hw = 400 * s, hh = 330 * s, wt = 24 * s, col = o.stain ? Z.sCyto : Z.pcyto, dk = o.stain ? Z.sCytoDk : Z.pcytoDk, sw = clamp(1.5 * s * 1.4, .6, 1.5);
    boilSeed('pw' + key); paint(rrPts(x - hw - wt, y - hh - wt, 2 * (hw + wt), 2 * (hh + wt), 34 * s), { wash: mixCol(Z.wall, PAL.cream, .3 * (st.wallHi || 0)), fill: Z.wallDk, fillOp: 60, tex: .6, ink: PAL.ink, sw });
    boilSeed('pc' + key); paint(rrPts(x - hw, y - hh, 2 * hw, 2 * hh, 22 * s), { wash: col, fill: dk, fillOp: 45, tex: .45, ink: PAL.ink, sw: sw * .8 });
  }
  const GOLGI = [[-292, -205, .3], [296, 215, -.4], [-298, 222, .2], [290, -212, -.2]];
  function cellPlate(x, y, s, st, key, t) {                           // Golgi stacks → vesicles → a row → a plate → a new wall
    const hh = 330 * s, ves = st.ves || 0, line = st.line || 0, fuse = st.fuse || 0, spread = st.spread || 0, wk = st.wallK || 0;
    if (st.golgi > .02) GOLGI.forEach(([gx, gy, a], j) => {
      for (let m = 0; m < 4; m++) { boilSeed('gg' + key + j + m); const P = []; for (let q = 0; q <= 8; q++) { const u = (q / 8 - .5) * 2; P.push([x + gx * s + (u * 54) * s * Math.cos(a) - (m * 15 - 22 + 14 * u * u) * s * Math.sin(a), y + gy * s + (u * 54) * s * Math.sin(a) + (m * 15 - 22 + 14 * u * u) * s * Math.cos(a)]); }
        paint(ribbon(P, 12 * s * backOut(st.golgi), 6 * s * backOut(st.golgi)), { wash: m % 2 ? Z.golgi : mixCol(Z.golgi, PAL.cream, .35), ink: mixCol(PAL.ink, Z.golgiDk, .5), sw: clamp(.6 * s * 1.4, .35, .7) }); }
    });
    const NV = 14;
    if (ves > .02 && fuse < .8) for (let j = 0; j < NV; j++) {
      const g = GOLGI[j % 4], from = [x + g[0] * s, y + g[1] * s], slot = [x, y + (-138 + j * (276 / (NV - 1))) * s];
      const k = clamp(ves * 1.5 - (j / NV) * .5), drift = [lerp(from[0], slot[0], .55) + (hash(j + 3) - .5) * 120 * s, lerp(from[1], slot[1], .5)];
      const p = k < 1 ? lerp2(lerp2(from, drift, ease(k)), lerp2(drift, slot, ease(k)), ease(k)) : slot;
      const pl = lerp2(p, slot, line), r = 10 * s * (1 + .6 * fuse);
      if (k <= .02) continue; boilSeed('vs' + key + j); paint(ellPts(pl[0], pl[1], r, r, 10), { wash: Z.ves, ink: PAL.ink, sw: clamp(.7 * s * 1.4, .4, .8) });
    }
    if (fuse > .3) {
      const half = lerp(150 * s, hh + 6 * s, ease(spread)), wd = lerp(14, 22, wk) * s * clamp((fuse - .3) / .5);
      boilSeed('cpl' + key); paint(rrPts(x - wd / 2, y - half, wd, 2 * half, wd / 2), { wash: mixCol(Z.ves, Z.wall, wk), fill: mixCol(Z.golgiDk, Z.wallDk, wk), fillOp: 50, tex: .5, ink: PAL.ink, sw: clamp(.9 * s * 1.4, .5, 1.1) });
      if (st.click > 0 && st.click < 1) for (const sd of [-1, 1]) K.burst(x, y + sd * hh, 34 * s, st.click, Z.wallDk, key + 'clk' + sd);
    }
  }
  function nucleus(x, y, r, env, nucl, key, o, cytCol) {
    const col = o.stain ? Z.sCytoDk : Z.nuc;
    boilSeed('nu' + key);
    if (env > .98) {
      paint(ellPts(x, y, r, r * .96, 40), { wash: col, fill: Z.nucDk, fillOp: 40, tex: .4, ink: null });
      ringStrokes(ellPts(x, y, r, r * .96, 48), clamp(1.6 * r / NUC, .5, 1.6), Z.env, 'nuo' + key, 6);
    } else {
      paint(ellPts(x, y, r, r * .96, 40), { wash: col, washOp: 255 * env, ink: null });
      for (let i = 0; i < 12; i++) {
        const a0 = i / 12 * TAU + .06, len = (TAU / 12 - .14) * lerp(.3, 1, env), rr = r * (1 + .28 * (1 - env)) + 14 * (1 - env) * hash(i);
        const P = []; for (let q = 0; q <= 5; q++) { const a = a0 + len * q / 5; P.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * .96]); }
        boilSeed('nf' + key + i); inkLine(P, clamp(1.6 * r / NUC, .5, 1.6), mixCol(Z.env, cytCol, 1 - env), 'ink', .4);
      }
    }
    if (nucl > .02) { boilSeed('nl' + key); paint(ellPts(x + r * .34, y - r * .3, r * .19 * nucl, r * .17 * nucl, 14), { wash: mixCol(Z.nucleolus, col, 1 - nucl), ink: null }); }
  }
  // ready-made stages for icons and the field
  const ST = {
    inter: { rep: 1, cond: .3, env: 1, nucl: 1, cs: 1, poles: 0 },
    pro: { rep: 1, cond: .85, env: .3, nucl: .15, cs: 1, poles: .8, aster: .7, spin: .45 },
    meta: { rep: 1, cond: 1, env: 0, nucl: 0, cs: 1, poles: 1, aster: 1, spin: 1, kin: 1, plate: 1 },
    ana: { rep: 1, cond: 1, env: 0, nucl: 0, cs: 1, poles: 1, aster: 1, spin: 1, kin: 1, plate: 1, sep: .72 },
    telo: { rep: 1, cond: .3, env: 0, nucl: 0, cs: 1, poles: 1, aster: .3, spin: 1, kin: 1, kinOut: 1, plate: 1, sep: 1, tel: 1, newEnv: 1, newNucl: 1, cyto: .8 }
  };

  // ---------- the windowsill ----------
  const SILL = 800, GLASS = [1340, 540];
  function windowView(t, day, o = {}) {                                // sky that cycles day ↔ night, with a sun or a moon on an arc
    const x0 = 820, y0 = 100, w = 760, h = 560, f = frac(day), dn = clamp(.5 + 2.4 * Math.sin(f * TAU));
    const sky = o.eve ? mixCol(Z.night, Z.eveSky, dn) : mixCol(Z.night, Z.win, dn);
    boilSeed('wfr'); paint(rrPts(x0 - 26, y0 - 26, w + 52, h + 52, 10), { wash: Z.frame, fill: Z.frameDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.4 });
    boilSeed('wsk'); paint(rectPts(x0, y0, w, h), { wash: sky, fill: mixCol(sky, PAL.cream, .3), fillOp: 60, tex: .3, ink: null });
    if (dn < .7) for (let i = 0; i < 12; i++) { boilSeed('wst' + i); paint(starPts(x0 + 40 + hash(i + 40) * (w - 80), y0 + 30 + hash(i + 41) * (h - 160), 7, .4, 4), { wash: Z.star, washOp: 255 * (1 - dn / .7), ink: null }); }
    const isDay = f < .5, q = isDay ? f / .5 : (f - .5) / .5, p = arcPt([x0 + 80, y0 + h - 60], [x0 + w - 80, y0 + h - 60], h - 170, q);
    boilSeed('wsn');
    if (isDay) paint(ellPts(p[0], p[1], 44, 44, 20), { wash: o.eve ? '#F39A55' : Z.sun, ink: null });
    else { paint(ellPts(p[0], p[1], 38, 38, 20), { wash: Z.moon, ink: null }); paint(ellPts(p[0] + 17, p[1] - 9, 33, 33, 20), { wash: sky, ink: null }); }
    boilSeed('wml'); paint(rectPts(x0 + w / 2 - 9, y0, 18, h), { wash: Z.frame, ink: PAL.ink, sw: .9 }); paint(rectPts(x0, y0 + h * .45 - 9, w, 18), { wash: Z.frame, ink: PAL.ink, sw: .9 });
  }
  function room(t, o = {}) {
    ground(o.eve ? Z.eve : Z.home, t, { key: 'rm', blob: o.eve ? Z.eveBlob : Z.homeBlob, n: 5 });
    windowView(t, o.day ?? .25, o);
    boilSeed('sill'); paint(rectPts(-200, SILL, W + 400, 400), { wash: Z.sill, fill: Z.sillDk, fillOp: 60, tex: .5, ink: null });
    boilSeed('sillt'); paint(rectPts(-200, SILL - 14, W + 400, 30), { wash: Z.sillTop, ink: PAL.ink, sw: 1.2 });
  }
  // the onion on its glass of water; roots 0..1 grow down. (x, y) = the glass rim's centre. Returns the middle root's tip.
  function onion(x, y, s, t, roots, key, o = {}) {
    const gw = 96 * s, gh = (o.bottom ?? SILL) - y;
    boilSeed('gl' + key); paint(rrPts(x - gw, y, 2 * gw, gh, 14 * s), { wash: Z.glass, ink: PAL.ink, sw: 1.3 });
    boilSeed('gw' + key); paint(rrPts(x - gw + 7 * s, y + 52 * s, 2 * gw - 14 * s, gh - 58 * s, 10 * s), { wash: Z.water, fill: Z.waterDk, fillOp: 40, tex: .3, ink: null });
    let tip = [x, y];
    for (let i = 0; i < 9; i++) {
      const len = (40 + (150 + 50 * hash(i + 2)) * roots) * s, bx = x + (i - 4) * 11 * s, P = [];
      for (let q = 0; q <= 8; q++) { const f = q / 8; P.push([bx + (i - 4) * 9 * s * f + 9 * s * Math.sin(f * 4 + i) * f, y + 4 * s + len * f]); }
      if (i === 4) tip = P[8];
      boilSeed('rt' + key + i); paint(ribbon(P, 8 * s, 4 * s), { wash: Z.root, fill: Z.rootDk, fillOp: 40, ink: mixCol(PAL.ink, Z.rootDk, .45), sw: .5 });
    }
    const cx = x, cy = y - 46 * s, rx = 108 * s, ry = 92 * s, B = [];
    for (let i = 0; i < 44; i++) { const a = i / 44 * TAU, up = Math.max(0, Math.cos(a)); B.push([cx + rx * Math.sin(a) * (1 - .55 * Math.pow(up, 3)), cy - ry * Math.cos(a) * (up > 0 ? 1.28 : 1)]); }
    for (let i = 0; i < 3; i++) { boilSeed('sh' + key + i); const a = (i - 1) * .22, P = [[cx + (i - 1) * 6 * s, cy - ry * 1.1], [cx + Math.sin(a) * 60 * s, cy - ry * 1.1 - 70 * s], [cx + Math.sin(a) * 130 * s, cy - ry * 1.1 - 120 * s - 20 * s * i]];
      paint(ribbon(P, 14 * s, 4 * s), { wash: Z.shoot, fill: Z.shootDk, fillOp: 50, ink: PAL.ink, sw: .8 }); }
    boilSeed('on' + key); paint(B, { wash: Z.onion, fill: Z.onionDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1.4 });
    for (let i = 0; i < 4; i++) { boilSeed('os' + key + i); const fx = (i - 1.5) * .45, P = []; for (let q = 0; q <= 6; q++) { const f = q / 6; P.push([cx + fx * rx * Math.sin(f * Math.PI) * .9, cy - ry * 1.15 + f * ry * 2.05]); } inkLine(P, 1, Z.onionDk, 'inkfine', .6); }
    boilSeed('gr' + key); paint(rrPts(x - gw + 13 * s, y + 66 * s, 8 * s, gh - 104 * s, 4 * s), { wash: PAL.cream, washOp: 140, ink: null });
    return tip;
  }
  // the knee scrape and its plaster, on Pip's lower front (local u units)
  function kneeMark(x, y, u, scrape, band, key, flip = false) {
    const kx = x + (flip ? -1 : 1) * .95 * u, ky = y - .9 * u;
    if (scrape > .02) { boilSeed('scr' + key); paint(ellPts(kx, ky, .42 * u * backOut(scrape), .26 * u * backOut(scrape), 12), { wash: Z.scrape, ink: null });
      for (let i = 0; i < 3; i++) inkLine([[kx - .3 * u, ky - .12 * u + i * .1 * u], [kx + .28 * u, ky - .16 * u + i * .1 * u]], .8, Z.scrapeDk, 'inkfine', 0); }
    if (band > .02) { boilSeed('bnd' + key); const q = backOut(band);
      push(); translate(kx, ky); rotate(-.35); scale(q);
      paint(rrPts(-.55 * u, -.2 * u, 1.1 * u, .4 * u, .16 * u), { wash: Z.band, ink: PAL.ink, sw: .9 });
      paint(rrPts(-.2 * u, -.17 * u, .4 * u, .34 * u, .06 * u), { wash: mixCol(Z.band, PAL.cream, .5), ink: null });
      for (const sd of [-1, 1]) for (const j of [-1, 1]) paint(ellPts(sd * .38 * u, j * .07 * u, .03 * u, .03 * u, 6), { wash: Z.bandDk, ink: null });
      pop(); }
  }

  // ================================ A: the windowsill (0 – A_END) ================================
  const PIPA = 46;
  const BIG = Array.from({ length: 46 }, (_, i) => { const a = hash(i * 1.7 + 4) * TAU, d = Math.sqrt(hash(i * 2.3 + 11)) * 222; return { x: Math.cos(a) * d, y: Math.sin(a) * d * .95, ang: hash(i + 30) * Math.PI, len: 28 + 30 * hash(i + 60), col: i % 2 ? Z.mat : Z.pat }; });
  function rodSet(cx, cy, sc, t, key, o = {}) {                       // 46 unreplicated chromosomes as little rods
    BIG.forEach((r, i) => {
      if (o.skip === i) return;
      const k = o.popT == null ? 1 : popIn(t, o.popT + i * .04, .3); if (k <= .02) return;
      const x = cx + r.x * sc, y = cy + r.y * sc, len = r.len * sc * k, wd = 13 * sc * k, c = Math.cos(r.ang), s = Math.sin(r.ang);
      boilSeed('rod' + key + i);
      paint(ellPts(0, 0, len / 2, wd / 2, 12).map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]), { wash: mixCol(r.col, PAL.cream, .4 * (o.hi || 0)), ink: PAL.ink, sw: .55 });
    });
  }
  function shotA(t, lt, dur) {
    K.setT(t);
    if (t < L(2, 1.95)) sillView(t);
    else if (t < L(2, 3.78)) rootCellView(t);
    else if (t < L(3, -.35)) silhouetteView(t, L(2, 4.0), L(2, 10.6), 'sA');
    else cells46View(t);
    flash(near(t, L(2, 1.95), .17) * 1.1 + near(t, L(2, 3.78), .15) * 1.1 + near(t, L(3, -.35), .17) * 1.1, PAL.cream);
    if (lt < 1.4) iris(640, 690, kf(lt, [[0, 0], [.25, 0], [1.4, 1900]], easeOut));
    if (t > A_END - .3) brushWipe((t - (A_END - .3)) / .6, [Z.arcI, Z.sky]);
  }
  function sillView(t) {
    const day = .25 + 3 * ease(seg(t, L(1, 2.2), L(1, 3.6))) + 4 * seg(t, L(1, 5.6), L(1, 8.7));
    const c = camK(t, [[0, [640, 620, 1.25]], [L(1, 3.9), [640, 620, 1.25]], [L(1, 5.4), [1180, 560, 1.1]], [L(2, .3), [1180, 560, 1.1]], [L(2, 1.95), [1342, 745, 3.2]]]);
    cam(c, t, .5);
    room(t, { day });
    const roots = .08 + .92 * ease(seg(t, L(1, 5.7), L(1, 8.7)));
    onion(GLASS[0], GLASS[1], 1, t, roots, 'on');
    boilSeed('peb'); paint(ellPts(614, SILL - 6, 16, 10, 12), { wash: Z.pebble, ink: PAL.ink, sw: .8 });
    // Pip: skips in, trips on the pebble, lands; ouch; a plaster; days pass; it peels off: whole again
    const x = kf(t, [[0, 330], [.95, 596], [1.3, 652]]);
    let o = K.act(t, [[0, 'happy'], [1.25, 'ouch'], [2.45, 'sad', { lookY: .8, lookX: .5, armsFront: true, armF: { at: [1.0, -1.0] } }], [3.3, 'calm', { lookY: .6, lookX: .4 }],
      [L(1, 3.35), 'happy', { lookY: .5, lookX: .5 }], [L(1, 4.3), 'calm', { lookX: 1, lookY: -.1 }], [L(1, 6.4), 'wow', { lookX: 1 }], [L(2, 0), 'excited', { lookX: 1 }]]);
    const hop = t < .95 ? -.55 * Math.abs(Math.sin(t * 7.4)) : 0, trip = Math.sin(Math.PI * seg(t, .95, 1.42));
    o = TOON.mix(o, { dy: hop - .4 * trip, rot: .62 * trip, walk: t < .95 ? t * 9 : 0 }, TOON.jelly(t, 1.42, .8));
    if (t > 1.25 && t < 1.7) o.fx = [{ kind: 'dust', k: seg(t, 1.25, 1.7), at: 'feet' }];
    TOON.pip(x, SILL, PIPA, { ...o, key: 'pa' });
    const peel = seg(t, L(1, 3.3), L(1, 4.2));
    kneeMark(x, SILL + (o.dy || 0) * PIPA, PIPA, t > 1.42 && t < L(1, 3.3) ? seg(t, 1.42, 1.6) : 0, t > 2.85 && peel <= 0 ? seg(t, 2.85, 3.15) : 0, 'kn');
    if (peel > 0 && peel < 1) { const p = arcPt([x + .95 * PIPA, SILL - .9 * PIPA], [x + 4 * PIPA, SILL - 6 * PIPA], 120, easeOut(peel)); push(); translate(p[0], p[1]); rotate(peel * 6); boilSeed('bfl'); paint(rrPts(-.55 * PIPA, -.2 * PIPA, 1.1 * PIPA, .4 * PIPA, .16 * PIPA), { wash: Z.band, ink: PAL.ink, sw: .9 }); pop(); }
    K.sparkle(x + .95 * PIPA, SILL - .9 * PIPA, 40, seg(t, L(1, 3.4), L(1, 4.2)), Z.gold2);
    camEnd();
  }
  function rootCellView(t) {                                          // magnified: a root-tip cell becomes two
    ground(Z.plant, t, { key: 'rcv', blob: Z.plantBlob, n: 4 });
    const k = seg(t, L(2, 2.0), L(2, 3.6));
    camBegin(960, 540, lerp(1.25, 1.05, ease(k)));
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) plantBody(960 + dx * 520, 540 + dy * 440, .62, {}, 'rn' + dx + dy, {});
    const st = { ...ST.meta, sep: ease(seg(k, 0, .45)), tel: seg(k, .45, .8), kinOut: seg(k, .4, .7), newEnv: seg(k, .5, .85), cond: lerp(1, .35, seg(k, .5, .85)), golgi: 1, ves: seg(k, .3, .55), line: seg(k, .45, .6), fuse: seg(k, .55, .7), spread: seg(k, .65, .9), wallK: seg(k, .8, 1), faces: seg(k, .9, 1) };
    divCell(960, 540, .62, st, { key: 'rc', plant: true, t });
    K.sparkle(960, 300, 60, seg(t, L(2, 3.3), L(2, 3.8)), Z.gold2);
    camEnd();
  }
  // Pip big, and a lens on its tummy: the tissue inside, cells splitting faster and faster (the "millions a second" image)
  const LENS = { x: 1290, y: 500, r: 330 }, LCELLS = [];
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const x = LENS.x + i * 62 + (j % 2 ? 31 : 0), y = LENS.y + j * 54; if (Math.hypot(x - LENS.x, y - LENS.y) < LENS.r - 34) LCELLS.push({ x, y, f: Math.pow(hash(i * 3.1 + j * 7.7 + 2), .7) }); }
  function silhouetteView(t, t0, t1, key, o = {}) {
    ground(o.col || Z.home, t, { key: key + 'g', blob: o.blob || Z.homeBlob, n: 4 });
    const u = 90, x = 560, y = 1000, yb = y + 6 * Math.sin(t * 2.1);
    const mood = K.act(t, o.keys || [[t0 - .3, 'calm', { lookX: 1, lookY: .2 }], [L(2, 6.4), 'wow', { lookX: 1 }], [L(2, 9.3), 'excited', { lookX: 1 }]]);
    pip(x, yb, u, { ...mood, noShadow: true, key: key + 'p' });
    const bx = x + 25, by = yb - 1.7 * u, open = popIn(t, t0 - .5, .5), R = LENS.r * open;
    if (open <= .02) return;
    boilSeed(key + 'cone'); paint([[bx, by - 26], [LENS.x - R * .35, LENS.y - R * .94], [LENS.x - R * .35, LENS.y + R * .94], [bx, by + 26]], { wash: PAL.cream, washOp: 110, ink: null });
    holdRing(bx, by, 34, 30, open, PAL.cream, key + 'spot', 3);
    boilSeed(key + 'lens'); paint(ellPts(LENS.x, LENS.y, R + 14, R + 14, 40), { wash: PAL.cream, ink: PAL.ink, sw: 2 }); paint(ellPts(LENS.x, LENS.y, R, R, 40), { wash: Z.tissue, ink: null });
    if (open > .9) LCELLS.forEach((c, i) => popCell(c.x, c.y, 25, t, lerp(t0, t1, c.f), key + i, { col: '#F7D2C2', dk: '#EDB9A6', len: .35 }));
  }
  function cells46View(t) {
    ground(Z.tissue, t, { key: 'c46', blob: Z.tissueBlob, n: 4 });
    const k = ease(seg(t, L(3, 6.3), L(3, 8.4))), cx = 980, cy = 500, r = lerp(300, 225, k), d = 330 * k;
    camBegin(960, 540, lerp(1.08, 1, ease(seg(t, L(3, -.35), L(3, 2)))));
    const c1 = [cx - d, cy], c2 = [cx + d, cy];
    boilSeed('c46b');
    const shapes = k < .005 ? [ellPts(cx, cy, r, r, 64)] : k < .995 ? [blobPts(c1[0], cy, c2[0], cy, r, lerp(60, .8, k))] : [ellPts(c1[0], cy, r, r, 64), ellPts(c2[0], cy, r, r, 64)];
    shapes.forEach((P, j) => { boilSeed('c46s' + j); paint(P, { wash: Z.cyto, fill: Z.cytoDk, fillOp: 50, tex: .45, ink: null }); ringStrokes(P, 1.4, PAL.ink, 'c46o' + j); });
    const sc = lerp(1, .8, k), extra = seg(t, L(3, 10.9), L(3, 11.3)) * (1 - seg(t, L(3, 11.6), L(3, 11.95)));
    const miss = seg(t, L(3, 11.85), L(3, 12.2)) * (1 - seg(t, L(3, 12.7), L(3, 13.05)));
    const hiS = near(t, L(3, 5.0), .4) + near(t, L(3, 13.2), .4);
    rodSet(c1[0], cy, sc, t, 'L', { popT: L(3, 2.4), hi: hiS });
    if (k > .005) rodSet(c2[0], cy, sc, t, 'R', { skip: miss > .02 ? 7 : -1, hi: hiS });
    // "not one more": an extra rod slides into the left cell; "not one less": one leaves the right cell
    if (extra > .02) { boilSeed('xr'); const ex = lerp(c1[0] - 330, c1[0] - 40, ease(extra)), ey = cy - 40; paint(ellPts(ex, ey, 22, 5, 12), { wash: Z.red, ink: PAL.ink, sw: .6 }); holdRing(ex, ey, 34, 18, extra, Z.red, 'xr', 2.4); }
    if (miss > .02) { const b = BIG[7], hx = c2[0] + b.x * sc, hy = cy + b.y * sc, fy = hy - 330 * ease(miss);
      boilSeed('ms'); paint(ellPts(hx, fy, b.len * sc / 2, 4.5 * sc, 12), { wash: b.col, ink: PAL.ink, sw: .55 });
      const G = ellPts(hx, hy, b.len * sc / 2 + 5, 9, 16); dashPath(G.concat([G[0]]), miss, Z.red, 'msg', 1.4, 2); }
    K.cross(c1[0], cy - r - 70, 70, seg(t, L(3, 11.2), L(3, 11.5)) * (1 - seg(t, L(3, 11.6), L(3, 11.9))), 'x1');
    K.cross(c2[0], cy - r - 70, 70, seg(t, L(3, 12.15), L(3, 12.45)) * (1 - seg(t, L(3, 12.7), L(3, 13.0))), 'x2');
    for (const [c, j] of [[c1, 0], [c2, 1]]) if (k > .99) { holdRing(c[0], cy, r + 18, r + 18, seg(t, L(3, 8.7), L(3, 9.3)) * (1 - seg(t, L(3, 10.6), L(3, 10.9))) + seg(t, L(3, 13.1), L(3, 13.5)), Z.gold, 'gr' + j, 3.4); K.check(c[0], cy - r - 70, 80, seg(t, L(3, 13.1) + j * .2, L(3, 13.6) + j * .2), 'ck' + j); }
    ring(cx, cy, 320, 320, seg(t, L(3, 4.8), L(3, 5.8)), Z.gold, 'r46', 4);
    camEnd();
    host(200, 920, 34, t, [[L(3, -.4), 'worried', { lookX: .8 }], [L(3, 2.4), 'calm', { lookX: .9 }], [L(3, 5.0), 'wow', { lookX: .9 }], [L(3, 8.7), 'happy'], [L(3, 11.0), 'worried', { lookX: .9 }], [L(3, 13.1), 'happy']], {}, 'ph46');
  }

  // ================================ B1: the cell cycle (A_END – B1_END) ================================
  const RING = { x: 860, y: 540, r: 330, w: 46 };
  const a0 = -Math.PI / 2, aI = a0 + .9 * TAU;
  function arcBand(a1, a2, r, w, col, dk, key, hi = 0) {
    if (a2 - a1 < .01) return; boilSeed('ab' + key);
    const n = Math.max(3, Math.round((a2 - a1) / .12)), P = []; for (let i = 0; i <= n; i++) { const a = lerp(a1, a2, i / n); P.push([RING.x + Math.cos(a) * r, RING.y + Math.sin(a) * r]); }
    paint(ribbon(P, w * (1 + .2 * hi)), { wash: mixCol(col, PAL.cream, .35 * hi), fill: dk, fillOp: 40, tex: .4, ink: PAL.ink, sw: 1.3 });
  }
  function cycleRing(t, draw, hiI, hiM, o = {}) {
    const end = a0 + TAU * draw;
    arcBand(a0 + .015, Math.min(aI, end) - .015, o.r || RING.r, o.w || RING.w, Z.arcI, Z.arcIDk, 'ri', hiI);
    if (end > aI) arcBand(aI + .015, end - .015, o.r || RING.r, o.w || RING.w, Z.arcM, Z.arcMDk, 'rm', hiM);
  }
  const ringAt = (f, r = RING.r) => [RING.x + Math.cos(a0 + f * TAU) * r, RING.y + Math.sin(a0 + f * TAU) * r];
  function shotB1(t, lt, dur) {
    K.setT(t);
    const push = seg(t, L(4, 12.0), B1_END);
    camBegin(lerp(960, RING.x + 46, ease(push)), lerp(540, RING.y - RING.r, ease(push)), lerp(1, 9, Math.pow(push, 2.2)));
    ground(Z.sky, t, { key: 'b1', blob: Z.skyBlob, n: 5 });
    const draw = ease(seg(t, L(4, .2), L(4, 1.9)));
    cycleRing(t, draw, pulseK(t, L(4, 3.8), 1.4) + .8 * pulseK(t, L(4, 8.9), 1.6), pulseK(t, L(4, 5.7), 1.4));
    // the travelling cell: dawdles through interphase, dashes through division, then splits in two at the top
    const f = kf(t, [[L(4, 2.0), 0], [L(4, 10.6), .9], [L(4, 11.4), 1]], x => x);
    const split = seg(t, L(4, 11.4), L(4, 11.9));
    if (draw > .95) {
      if (f > .9 && f < 1) for (let g = 1; g <= 3; g++) { const p = ringAt(f - g * .018); boilSeed('gh' + g); paint(ellPts(p[0], p[1], 40 - g * 6, 40 - g * 6, 14), { wash: mixCol(Z.cyto, Z.sky, .3 + g * .18), ink: null }); }
      const p = ringAt(f), grow = 1 + .25 * clamp(f / .9);
      if (split <= 0) K.cell(p[0], p[1], 40 * grow, Z.cyto, Z.cytoDk, t, { key: 'ic', mood: f > .9 ? 'wow' : 'calm', seed: 1 });
      else for (const sd of [-1, 1]) K.cell(p[0] + sd * 46 * easeOut(split), p[1], lerp(46, 40, split), Z.cyto, Z.cytoDk, t, { key: 'ic' + sd, mood: 'happy', seed: sd + 2 });
      K.sparkle(p[0], p[1] - 50, 50, split, Z.gold2);
    }
    camEnd();
    host(1640, 900, 38, t, [[A_END, 'calm', { lookX: -1 }], [L(4, 3.8), 'happy', { lookX: -1 }], [L(4, 8.9), 'wow', { lookX: -1 }], [L(4, 11.5), 'laugh']], { flip: true }, 'phb1');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.arcI, Z.sky]);
    flash(near(t, B1_END, .2) * .9, PAL.cream);
  }

  // ================================ B2 + C: one cell, interphase to two cells (B1_END – C_END) ================================
  const X0 = 980, Y0 = 520, NX = X0, NY = Y0 - 10;
  const NEIGH = [[60, 170, 330], [-40, 760, 300], [1880, 260, 330], [1880, 880, 300], [560, -250, 320], [1360, 1250, 330], [420, 1240, 300], [1500, -230, 300]];
  const RIBO = Array.from({ length: 22 }, (_, i) => { const a = hash(i * 2.7) * TAU, d = 230 + 120 * hash(i * 3.3 + 1); return [X0 + Math.cos(a) * d, Y0 + Math.sin(a) * d * .95, hash(i + 50)]; });
  function tissueBg(t, key) {
    ground(Z.tissue, t, { key, blob: Z.tissueBlob, n: 4 });
    NEIGH.forEach(([x, y, r], i) => { if (!inView(x, y, r)) return; boilSeed('nb' + key + i); const P = ellPts(x, y, r, r * .92, 40, 0, i); paint(P, { wash: Z.nb, fill: Z.nbDk, fillOp: 40, tex: .4, ink: null }); ringStrokes(P, 1.2, mixCol(PAL.ink, Z.nb, .3), 'nbo' + key + i, 8); });
  }
  function cellState(t) {
    const condI = seg(t, L(7, .3), L(7, 2.0)) * .3;
    const cond = i => { const p = ease(clamp(seg(t, L(9, 2.7), L(9, 8.5)) * 1.6 - i * .12)); const u = ease(seg(t, L(14, 4.1), L(14, 7.0))); return lerp(lerp(condI, 1, p), .28, u); };
    const lagCatch = seg(t, L(12, 9.6), L(12, 9.75));
    return {
      grow: lerp(330 / 380, 1, ease(seg(t, L(5, 1.9), L(5, 3.5)))),
      rep: i => clamp(seg(t, L(7, 2.5), L(7, 5.5)) * 1.6 - i * .12), cond,
      env: 1 - ease(seg(t, L(9, 10.5), L(9, 11.8))), nucl: 1 - ease(seg(t, L(9, 9.5), L(9, 10.4))),
      cs: seg(t, L(8, 5.6), L(8, 6.8)), poles: seg(t, L(10, 1.0), L(10, 4.0)), aster: ease(seg(t, L(10, 4.1), L(10, 5.6))) * (1 - .6 * seg(t, L(14, 7.6), L(14, 9))),
      spin: seg(t, L(10, 6.5), L(10, 8.8)), kin: seg(t, L(11, 2.4), L(11, 5.0)), kinOut: seg(t, L(14, 7.6), L(14, 8.8)),
      plate: seg(t, L(11, 5.0), L(11, 8.3)),
      lag: { i: 0, dx: -150 * (1 - ease(seg(t, L(12, 9.8), L(12, 11.0)))), kinR: lagCatch, blink: t > L(12, 3.5) && t < L(12, 9.6) && frac(t * 1.8) < .55 ? 1 : 0 },
      split: seg(t, L(13, 3.15), L(13, 3.7)), sep: kf(t, [[L(13, 3.15), 0], [L(13, 3.7), .05], [L(13, 5.3), .05], [L(13, 9.6), 1]]),
      tel: seg(t, L(14, 4.1), L(14, 7.0)), newEnv: seg(t, L(14, 8.6), L(14, 10.0)), newNucl: seg(t, L(14, 10.0), L(14, 10.6)),
      cyto: kf(t, [[L(15, .8), 0], [L(15, 5.5), .55], [L(15, 8.4), .88], [L(15, 9.3), 1]]), faces: seg(t, L(15, 9.4), L(15, 10.1)),
      hi: i => .9 * (near(t, L(7, 8.15) + i * .3, .16) + near(t, L(11, 10.7) + i * .38, .17)) + (i === 4 ? fade(t, L(5, 7.4), L(6, .8), .4) : 0),
      hiS: (i, sd) => .9 * near(t, L(13, 11.0) + (i * 2 + (sd > 0)) * .17, .12) + .6 * fade(t, L(14, 1.0), L(14, 3.8)),
      cenHi: near(t, L(7, 6.4), .5) + .8 * fade(t, L(7, 10.6), L(7, 12.6), .5),
      peek: fade(t, L(7, 10.6), L(7, 12.6), .5)                       // "DNA doubled": every chromosome's two sisters ease apart and glow
    };
  }
  const CK = () => [[B1_END, [980, 520, 2.6]], [L(5, 1.6), [980, 520, 1.0]], [L(5, 4.7), [980, 520, 1.0]], [L(5, 6.5), [NX, NY, 1.9]], [L(6, .6), [NX, NY, 1.9]], [L(6, 3.7), [NX + 220, NY, 1.9]],
    [L(6, 3.71), [NX, NY, 1.9]], [L(8, .5), [NX, NY, 1.9]], [L(8, 2.5), [X0, Y0 - 225, 2.6]], [L(8, 7.6), [X0, Y0 - 225, 2.6]], [L(8, 9.2), [X0, Y0, 1.0]],
    [L(11, 9.4), [X0, Y0, 1.0]], [L(11, 10.6), [X0, Y0, 1.2]], [L(12, 1.5), [X0, Y0, 1.2]], [L(12, 2.8), [1010, 400, 1.35]], [L(12, 11.4), [1010, 400, 1.35]], [L(13, 1.0), [X0, Y0, 1.0]]];
  function shotCell(t, lt, dur) {
    K.setT(t);
    if (t > L(6, 3.9) && t < L(7, -.4)) ladderView(t);
    else cellView(t);
    flash(near(t, L(6, 3.9), .18) * 1.1 + near(t, L(7, -.4), .18) * 1.1 + near(t, B1_END, .2) * .9, PAL.cream);
    if (t > C_END - .3) brushWipe((t - (C_END - .3)) / .6, [Z.gold, Z.recap]);
  }
  function cellView(t) {
    const c = camK(t, CK());
    cam(c, t, .6);
    tissueBg(t, 'tb');
    const st = cellState(t);
    // the wait: everything holds still while one chromosome is unattached
    st.eq = seg(t, L(11, 7.0), L(11, 8.5)) * (1 - seg(t, L(13, 3), L(13, 3.6)));
    const r = divCell(X0, Y0, 1, st, { key: 'mc', t, mood: 'happy', moods: ['happy', 'happy'] });
    if (t < L(9, 0)) RIBO.forEach(([x, y, h], i) => {                 // ribosomes, puffing proteins (interphase growth)
      const g = st.grow, px = X0 + (x - X0) * g, py = Y0 + (y - Y0) * g; boilSeed('rb' + i);
      paint(ellPts(px, py, 6, 5, 8), { wash: Z.ribo, ink: null });
      const pk = seg(t, L(5, 3.5) + h * .8, L(5, 5.2) + h * .8); if (pk > 0 && pk < 1) paint(ellPts(px + 30 * pk * Math.cos(i), py - 34 * pk, 5 * (1 - pk * .3), 5 * (1 - pk * .3), 8), { wash: Z.prot, ink: PAL.ink, sw: .4 });
    });
    // L6: the thread, pulled out by Pip (screen space below); L8: the centrosome ring and the paths
    ring(X0, Y0 - 233, 60, 50, seg(t, L(8, 4.2), L(8, 5.4)), Z.gold, 'csr', 3);
    if (t > L(8, 8.0) && t < L(9, 1.5)) {
      const k = seg(t, L(8, 8.1), L(8, 9.5));
      for (const [sd, a1] of [[-1, -Math.PI], [1, 0]]) { const P = []; for (let i = 0; i <= 24; i++) { const f = i / 24, a = lerp(-Math.PI / 2, a1, f), R = lerp(233, POLE, f); P.push([X0 + Math.cos(a) * R + sd * 26 * (1 - f), Y0 + Math.sin(a) * R]); } dashPath(P, k, Z.goldDk, 'cpath' + sd, 2.4); }
    }
    // L11: the equator; L12: the checkpoint's search and catch
    if (t > L(12, 2.3) && t < L(12, 11.6)) {
      const o0 = r.out.find(q => q.i === 0); if (o0) {
        holdRing(o0.pos[0], o0.pos[1], 70, 80, fade(t, L(12, 2.4), L(12, 9.6), .4), Z.red, 'lagr', 2.6);
        const sk = seg(t, L(12, 6.6), L(12, 9.6)), PR = [X0 + POLE, Y0], T = o0.cr, d = Math.hypot(T[0] - PR[0], T[1] - PR[1]), a = Math.atan2(T[1] - PR[1], T[0] - PR[0]) + .45 * Math.sin(t * 3.1) * (1 - sk);
        if (sk > 0 && sk < 1) { boilSeed('srch'); const e = [PR[0] + Math.cos(a) * d * ease(sk) * .97, PR[1] + Math.sin(a) * d * ease(sk) * .97]; inkLine([PR, lerp2(PR, e, .5), e], 1.6, Z.gold, 'inkfine', .5); }
        K.burst(T[0], T[1], 34, seg(t, L(12, 9.6), L(12, 10.1)), Z.goldDk, 'catch'); K.check(T[0] + 40, T[1] - 60, 64, seg(t, L(12, 9.7), L(12, 10.3)) * (1 - seg(t, L(12, 11.0), L(12, 11.4))), 'ckc');
      }
    }
    // L13: the doubled count; L14: each pole's set
    for (const sd of [-1, 1]) holdRing(X0 + sd * 250, Y0, 95, 215, fade(t, L(14, 1.0), L(14, 3.8), .4), Z.gold, 'pset' + sd, 3);
    camEnd();
    pipInCell(t, st);
  }
  // Pip in the cell world: the host in the corner, except in L6, when it hauls the DNA out of the nucleus and backs off screen
  function pipInCell(t, st) {
    const g0 = L(6, 0), g1 = L(6, 3.8);
    if (t > g0 && t < g1) {
      const end = toScreen(NX + 120, NY + 120), walk = seg(t, g0 + 1.0, g1 - .1);
      const x = kf(t, [[g0, 200], [g0 + .7, 560], [g0 + 1.0, 600], [g1 - .1, 2150]], ease), y = 900;
      const at = walk > 0 ? [2.1, -2.5] : [2.2, -2.4];
      const o = { ...K.act(t, [[g0, 'happy', { lookX: 1, armF: { at } }], [g0 + .95, 'strain', { armF: { at }, armB: { at: [1.7, -2.1] } }]]), flip: walk > 0, walk: walk > 0 ? -t * 9 : t * 8 };
      o.armF = { at };
      pip(x, y, 34, { ...o, noShadow: true, key: 'pg6' });
      const h = K.hand(x, y, 34, at, { flip: walk > 0 });
      if (t > g0 + .85) { boilSeed('thr'); const P = [end, [lerp(end[0], h[0], .5), lerp(end[1], h[1], .5) + 30 * Math.sin(t * 5)], h]; inkLine(P, 2.4, Z.patDk, 'ink', .6); }
      return;
    }
    host(190, 900, 34, t, [[B1_END, 'calm', { lookX: .8 }], [L(5, 2.0), 'happy', { lookX: .8 }], [L(5, 7.4), 'idea', { lookX: .8 }],
      [L(6, 3.9), 'calm', { lookX: .8 }], [L(6, 5.9), 'wow', { lookX: .8 }], [L(6, 8.4), 'happy', { lookX: .8 }], [L(6, 10.0), 'wow', { lookX: .8 }],
      [L(7, -.4), 'calm', { lookX: .8 }], [L(7, 2.6), 'happy', { lookX: .8 }], [L(7, 8.1), 'calm', { lookX: .8 }], [L(7, 10.6), 'wow', { lookX: .8 }],
      [L(8, 0), 'calm', { lookX: .8, lookY: -.4 }], [L(8, 5.6), 'happy', { lookX: .8 }], [L(8, 8.1), 'idea', { lookX: .8 }],
      [L(9, 0), 'calm', { lookX: .9 }], [L(9, 5.8), 'wow', { lookX: .9 }], [L(9, 9.5), 'calm', { lookX: .9 }],
      [L(10, 1), 'happy', { lookX: .9 }], [L(10, 6.5), 'wow', { lookX: .9 }],
      [L(11, 2.4), 'excited', { lookX: .9 }], [L(11, 9.4), 'calm', { lookX: .9 }],
      [L(12, 2.3), 'worried', { lookX: .9, lookY: -.4 }], [L(12, 6.5), 'calm', { lookX: .9 }], [L(12, 7.4), 'sleepy'], [L(12, 9.7), 'wow', { take: 1.1 }], [L(12, 10.6), 'happy', { lookX: .9 }],
      [L(13, 3.1), 'excited', { lookX: .9 }], [L(13, 5.3), 'strain', { lookX: .9 }], [L(13, 10.9), 'excited'],
      [L(14, 1), 'happy', { lookX: .9 }], [L(14, 7.6), 'calm', { lookX: .9 }],
      [L(15, .5), 'strain', { lookX: .9 }], [L(15, 8.7), 'laugh'], [L(15, 10.6), 'wave']], countArms(t), 'phc');
  }
  function countArms(t) {                                             // a little arm pop on every count (L11, the six)
    const a = L(11, 10.7); if (t < a - .2 || t > a + 6 * .38 + .3) return {};
    let b = 0; for (let i = 0; i < 6; i++) b = Math.max(b, near(t, a + i * .38, .1));
    return { armF: [.9 + .7 * b, 2.0], armB: [.4, 1.6], dy: -.12 * b };
  }
  // L6: the copy, close up: a ladder unzips from dozens of origins at once and becomes two
  const BUB = Array.from({ length: 8 }, (_, j) => ({ x: 40 + j * 263 + (hash(j + 4) - .5) * 60, t0: hash(j * 3.3 + 1) * 1.1 }));
  const BASES = Array.from({ length: 70 }, (_, j) => Math.floor(hash(j * 1.31 + 2) * 4));
  const PAIR = [[Z.nA, Z.nT], [Z.nT, Z.nA], [Z.nG, Z.nC], [Z.nC, Z.nG]];
  function ladderView(t) {
    ground(Z.dnaBg, t, { key: 'dna', blob: Z.dnaBlob, n: 4 });
    camBegin(960, 520, kf(t, [[L(6, 3.9), 1.7], [L(6, 5.8), 1.0]], ease));
    const tb = L(6, 5.9), g = x => { let m = 0; for (const b of BUB) { const r = 190 * ease(seg(t, tb + b.t0, L(6, 9.5))); if (r > 1) m = Math.max(m, clamp((1 - Math.abs(x - b.x) / r) * 2.5)); } return m; };
    const xs = Array.from({ length: 70 }, (_, j) => -60 + j * 30);
    const G = xs.map(g), E = G.map(ease), yT = E.map(e => 486 - 52 * e), yB = E.map(e => 554 + 52 * e), nk = G.map(v => clamp((v - .55) / .35));
    const strand = (Y, col, key, mask) => { for (let s0 = 0; s0 < xs.length - 1; s0 += 8) { const P = []; for (let j = s0; j <= Math.min(xs.length - 1, s0 + 9); j++) if (!mask || mask[j] > .02) P.push([xs[j], Y[j]]); else if (P.length) break; if (P.length > 1) { boilSeed('st' + key + s0); inkLine(P, 3.2, col, 'ink', .5); } } };
    xs.forEach((x, j) => {
      if (!inView(x, 520, 40)) return;
      const [cA, cB] = PAIR[BASES[j]], mis = j === 44 && t > L(6, 9.0);
      boilSeed('rg' + j);
      if (G[j] < .25) { inkLine([[x, yT[j]], [x, 520]], 3.4, cA, 'ink', 0); inkLine([[x, 520], [x, yB[j]]], 3.4, cB, 'ink', 0); return; }
      inkLine([[x, yT[j]], [x, yT[j] + 30]], 3.4, cA, 'ink', 0); inkLine([[x, yB[j] - 30], [x, yB[j]]], 3.4, cB, 'ink', 0);
      if (nk[j] > .02) { inkLine([[x, yT[j] + 68], [x, yT[j] + 68 - 32 * nk[j]]], 3.4, mis ? Z.red : cB, 'ink', 0); inkLine([[x, yB[j] - 68], [x, yB[j] - 68 + 32 * nk[j]]], 3.4, cA, 'ink', 0); }
    });
    strand(yT, Z.bb, 'T'); strand(yB, Z.bb, 'B');
    strand(yT.map(v => v + 68), Z.bbNew, 'nT', nk); strand(yB.map(v => v - 68), Z.bbNew, 'nB', nk);
    const mx = xs[44]; ring(mx, yT[44] + 50, 40, 40, seg(t, L(6, 10.0), L(6, 11.2)), Z.red, 'mis', 3);
    holdRing(mx, yT[44] + 50, 40, 40, fade(t, L(6, 10.6), L(7, -.5), .3), Z.red, 'mis2', 2.4);
    camEnd();
    host(200, 930, 34, t, [[L(6, 3.9), 'calm', { lookX: .8 }], [L(6, 5.9), 'wow', { lookX: .8 }], [L(6, 8.4), 'happy', { lookX: .8 }], [L(6, 10.0), 'wow', { lookX: .9, lookY: -.3 }]], {}, 'phl');
  }

  // ================================ R1: recap, five stages (C_END – R1_END) ================================
  const R1X = [250, 605, 960, 1315, 1670], R1Y = 440, R1S = .34, R1T = [1.3, 2.9, 4.5, 5.9, 7.2];
  function shotR1(t, lt, dur) {
    K.setT(t);
    ground(Z.recap, t, { key: 'r1', blob: Z.recapBlob, n: 5 });
    camBegin(960, 540, 1 + .03 * ease(seg(t, C_END, R1_END)));
    const fin = L(16, 9.7), stages = [ST.inter, ST.pro, ST.meta, ST.ana, ST.telo];
    R1X.forEach((x, i) => {
      const k = popIn(t, L(16, R1T[i]) - .15, .45); if (k <= .02) return;
      const hiF = i === 0 || i === 4 ? fade(t, fin, R1_END + 1, .4) : 0;
      push(); translate(x, R1Y); scale(k); translate(-x, -R1Y);
      divCell(x, R1Y, R1S, { ...stages[i], hi: () => .8 * hiF, hiS: () => .8 * hiF, faces: i === 4 ? 1 : 0 }, { key: 'r1c' + i, t, mood: 'happy' });
      pop();
      ring(x, R1Y, 165, 165, seg(t, L(16, R1T[i]), L(16, R1T[i] + 1)), Z.gold, 'r1r' + i, 3.4);
      if (i < 4) arrow(x + 125 + (i === 3 ? 0 : 0), R1Y, R1X[i + 1] - (i === 3 ? 205 : 135), R1Y, seg(t, L(16, R1T[i + 1]) - .55, L(16, R1T[i + 1]) - .1), Z.arcI, 'r1a' + i, 9);
    });
    holdRing(R1X[0], R1Y, 150, 150, fade(t, fin, R1_END + 1, .4), Z.gold, 'r1h0', 3.4);
    for (const sd of [-1, 1]) holdRing(R1X[4] + sd * 102, R1Y, 96, 96, fade(t, fin + .3, R1_END + 1, .4), Z.gold, 'r1h4' + sd, 3.4);
    arrow(R1X[0], 690, R1X[4], 690, seg(t, fin + .2, fin + 1.4), Z.gold, 'r1big', 15);
    camEnd();
    host(960, 960, 32, t, [[C_END, 'calm'], [L(16, 4.5), 'happy'], [fin, 'love']], {}, 'phr1');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.gold, Z.recap]);
    if (t > R1_END - .3) brushWipe((t - (R1_END - .3)) / .6, [Z.shoot, Z.plant]);
  }

  // ================================ D: the plant cell (R1_END – D_END) ================================
  const DX = 1010, DY = 500;
  function plantState(t) {
    return {
      rep: 1,
      cond: i => lerp(lerp(.3, 1, ease(clamp(seg(t, L(17, -.4), L(17, 2.2)) * 1.5 - i * .1))), .3, ease(seg(t, L(19, 5), L(19, 9)))),
      env: 1 - ease(seg(t, L(17, .6), L(17, 2.4))), nucl: 1 - ease(seg(t, L(17, .2), L(17, 1.6))),
      spin: seg(t, L(17, 5.1), L(17, 7.5)), kin: seg(t, L(17, 5.6), L(17, 7.8)), plate: seg(t, L(17, 6.5), L(17, 9.2)),
      sep: seg(t, L(19, .8), L(19, 3.8)), kinOut: seg(t, L(19, 4), L(19, 6)), tel: seg(t, L(19, 5), L(19, 9)),
      newEnv: seg(t, L(19, 8), L(19, 10)), newNucl: seg(t, L(20, 0), L(20, .6)),
      golgi: popIn(t, L(19, 3.3), .5), ves: seg(t, L(19, 3.6), L(19, 6.0)), line: seg(t, L(19, 6.0), L(19, 7.6)), fuse: seg(t, L(19, 8.9), L(19, 10.4)),
      spread: seg(t, L(20, 1.2), L(20, 4.5)), click: seg(t, L(20, 4.4), L(20, 4.9)), wallK: seg(t, L(20, 6.1), L(20, 8.0)),
      faces: seg(t, L(20, 9.3), L(20, 10.0)), wallHi: fade(t, L(18, .9), L(18, 4.6), .4) * (.6 + .4 * Math.sin(t * 8))
    };
  }
  function shotD(t, lt, dur) {
    K.setT(t);
    const out = seg(t, D_END - 1.9, D_END);
    camBegin(lerp(980, DX, out) + 4 * wob(t, .05), lerp(530, DY, out) + 4 * wob(t, .04), lerp(1, .26, Math.pow(out, 1.5)));
    ground(Z.plant, t, { key: 'dg', blob: Z.plantBlob, n: 5 });
    if (out > 0) for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {         // the zoom out: it is one cell among many
      if (!i && !j) continue; const x = DX + i * 872, y = DY + j * 712; if (!inView(x, y, 450)) continue;
      plantBody(x, y, 1, {}, 'dn' + i + j, {}); boilSeed('dnn' + i + j); paint(ellPts(x + 20 * hash(i * 7 + j), y - 10, 150, 145, 20), { wash: Z.nuc, ink: Z.env, sw: 1.2 });
    }
    const st = plantState(t);
    divCell(DX, DY, 1, st, { key: 'pc', t, plant: true, mood: 'happy' });
    // "no centrosome": ghost centriole pairs at the poles, crossed out
    const gk = fade(t, L(17, 2.5), L(17, 5.4), .3);
    if (gk > .02) for (const sd of [-1, 1]) { const px = DX + sd * 350, py = DY; boilSeed('gcp' + sd);
      paint(rrPts(px - 17, py - 6.5, 30, 13, 4), { wash: mixCol(Z.cent, Z.pcyto, .6), ink: mixCol(PAL.ink, Z.pcyto, .5), sw: .8 }); paint(rrPts(px + 6, py - 20, 13, 32, 4), { wash: mixCol(Z.cent, Z.pcyto, .7), ink: mixCol(PAL.ink, Z.pcyto, .5), sw: .8 });
      K.cross(px, py, 70, seg(t, L(17, 2.9) + (sd > 0) * .2, L(17, 3.4) + (sd > 0) * .2), 'gx' + sd); }
    ring(DX, DY, 300, 120, seg(t, L(17, 7.6), L(17, 8.8)), Z.gold, 'barrel', 3);
    // the belt Pip tries (L18)
    const bt = L(18, 5.1), snap = L(18, 7.6), on = t > bt && t < snap + .25, heave = seg(t, bt + .5, snap);
    camEnd();
    const kx = kf(t, [[L(18, .7), 330], [L(18, 2.2), 506], [snap + .05, 506], [snap + .5, 380]], ease);
    let o = K.act(t, [[R1_END, 'calm', { lookX: .9 }], [L(17, 2.9), 'confused', { lookX: .9 }], [L(17, 6.0), 'wow', { lookX: .9 }],
      [L(18, .7), 'calm', { lookX: 1 }], [L(18, 2.6), 'calm', { lookX: 1, armF: { at: [1.9, -2.2] } }], [L(18, 4.3), 'worried', { lookX: 1 }],
      [bt, 'strain', { lookX: 1, armF: { at: [2.0, -2.2] }, armB: { at: [1.6, -2.4] }, rot: -.12 }], [snap + .5, 'calm'],
      [L(19, 1.0), 'calm', { lookX: .9 }], [L(19, 8.9), 'idea', { lookX: .9 }], [L(20, 3.6), 'happy', { lookX: .9 }], [L(20, 9.3), 'excited']]);
    const knock = [2.7, 3.2, 3.7].map(d => L(18, d));
    let bump = 0; for (const k of knock) bump = Math.max(bump, near(t, k, .07));
    if (t > L(18, 2.6) && t < L(18, 4.3)) o.armF = { at: [1.9 + .35 * bump, -2.2] };
    o = TOON.mix(o, TOON.flatten(t, snap + .5, { hold: 1.1 }), t > snap && t < snap + .5 ? { rot: -.5 * Math.sin(seg(t, snap, snap + .5) * Math.PI), dy: -1.6 * Math.sin(seg(t, snap, snap + .5) * Math.PI) } : {});
    if (t < L(18, .7)) { const h = host(330, 880, 34, t, [[R1_END, 'calm', { lookX: .9 }], [L(17, 2.9), 'confused', { lookX: .9 }], [L(17, 6.0), 'wow', { lookX: .9 }]], {}, 'phd'); }
    else TOON.pip(kx, 880, 34, { ...o, key: 'pd' });
    for (let i = 0; i < 3; i++) K.burst(586, 660 - i * 6, 30, seg(t, knock[i], knock[i] + .3), PAL.ink, 'kn' + i);
    if (on) {                                                          // a gold lasso round the waist, its rope to Pip's hands
      const h = TOON.hand(kx, 880, 34, o), c = toScreen(DX, DY), sq = 1 - .012 * heave * (1 + Math.sin(t * 40));
      boilSeed('lasso'); const P = ellPts(c[0], c[1], 40 * sq, 378, 40); inkLine(P.slice(10, 31), 5, Z.goldDk, 'ink', .4); inkLine(P.slice(30).concat(P.slice(0, 11)), 5, Z.gold, 'ink', .4);
      const lp = [c[0] - 40 * sq, c[1]]; if (t < snap) { boilSeed('rope'); inkLine([lp, [lerp(lp[0], h[0], .5), lerp(lp[1], h[1], .5) + 26 * (1 - heave)], h], 3, Z.goldDk, 'ink', .5); }
    }
    K.burst(DX - 40, DY, 70, seg(t, snap, snap + .4), Z.goldDk, 'twang');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.shoot, Z.plant]);
    flash(near(t, D_END, .2) * 1.1, PAL.cream);
  }

  // ================================ E: the onion root tip in the lab (D_END – E_END) ================================
  const BENCH = 820, S0 = 260, S1 = 760, S2 = 1140, S3 = 1520, S4 = 1880;
  function rootTip(t, key, o = {}) {                                   // a root tip, tip down, with its zones of cells
    const cx = 960, tipY = 930, wd = 150;
    const outline = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; outline.push([cx - Math.cos(a) * wd, tipY - 150 + Math.sin(a) * 150]); }
    const P = [[cx - wd, -200]].concat(outline).concat([[cx + wd, -200]]);
    boilSeed('rtp' + key); paint(P, { wash: Z.root, fill: Z.rootDk, fillOp: 50, tex: .5, ink: PAL.ink, sw: 1.6 });
    for (let i = 0; i < 9; i++) { boilSeed('rh' + i); const y = 60 + i * 26, sd = i % 2 ? 1 : -1; inkLine([[cx + sd * wd, y], [cx + sd * (wd + 50 + 20 * hash(i)), y - 30], [cx + sd * (wd + 90 + 30 * hash(i + 1)), y - 40]], 1.4, Z.rootDk, 'ink', .5); }
    const cells = [];
    for (let r = 0; r < 26; r++) {
      const y0 = tipY - 110 - r * (r < 2 ? 24 : r < 9 ? 34 : r < 15 ? 60 : 90);
      const yy = r < 2 ? tipY - 100 - r * 26 : r < 9 ? tipY - 160 - (r - 2) * 34 : r < 15 ? tipY - 400 - (r - 9) * 62 : tipY - 780 - (r - 15) * 92;
      const h = r < 2 ? 24 : r < 9 ? 32 : r < 15 ? 58 : 88; if (yy < -120) break;
      const n = r < 9 ? 8 : 7, cw = 2 * wd / n;
      for (let c = 0; c < n; c++) { const x = cx - wd + cw * (c + .5); if (r < 2 && Math.abs(x - cx) > wd * (r ? .8 : .55)) continue; cells.push({ x, y: yy, w: cw - 4, h: h - 4, mer: r >= 2 && r < 9, r, c }); }
    }
    cells.forEach((c, i) => {
      if (!inView(c.x, c.y, 60)) return;
      const pk = c.mer ? .12 * near(o.t, o.pulse + (c.r - 2) * .08, .18) : 0;
      boilSeed('rc' + key + i); paint(rrPts(c.x - c.w / 2 * (1 + pk), c.y - c.h / 2 * (1 + pk), c.w * (1 + pk), c.h * (1 + pk), 5), { wash: c.mer ? '#FBF3E6' : '#F6EEDC', ink: mixCol(PAL.ink, Z.root, .35), sw: .6 });
      if (c.mer || c.r < 9) { const sp = c.mer && o.split && hash(i * 4.1) < .22 ? seg(o.t, o.split + hash(i) * .8, o.split + hash(i) * .8 + .4) : 0;
        if (sp > 0) { inkLine([[c.x, c.y - c.h / 2], [c.x, c.y + c.h / 2]], 1.1, PAL.ink, 'inkfine', 0); for (const sd of [-1, 1]) paint(ellPts(c.x + sd * c.w * .25, c.y, c.w * .13, c.w * .13, 8), { wash: Z.nucDk, ink: null }); }
        else paint(ellPts(c.x, c.y, c.w * .2, c.w * .2, 8), { wash: Z.nucDk, ink: null }); }
    });
    return { mer: [cx, tipY - 260] };
  }
  function bottle(x, base, col, tilt, key) {                          // a plain lab bottle, tipped about the base corner it leans over
    const px = x + (tilt >= 0 ? 34 : -34);
    push(); translate(px, base); rotate(tilt); translate(-px, -base);
    boilSeed('bt' + key); paint(rrPts(x - 34, base - 140, 68, 140, 12), { wash: mixCol(col, PAL.cream, .2), fill: col, fillOp: 60, tex: .3, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - 13, base - 176, 26, 40, 5), { wash: mixCol(col, PAL.cream, .4), ink: PAL.ink, sw: 1 });
    pop();
  }
  function dish(x, y, rx, col, key) { boilSeed('ds' + key); paint(ellPts(x, y + 10, rx, rx * .22, 26), { wash: '#E8F3F5', ink: PAL.ink, sw: 1.1 }); paint(ellPts(x, y + 6, rx * .86, rx * .16, 24), { wash: col, ink: null }); }
  function tipPiece(x, y, s, key, col = Z.root, flat = 0) { boilSeed('tp' + key); paint(ellPts(x, y, 15 * s * (1 + 2.2 * flat), 7 * s * (1 - .55 * flat), 12), { wash: col, ink: PAL.ink, sw: .7 }); }
  function tweezers(h, tip, key) { boilSeed('tw' + key); for (const d of [-4, 4]) inkLine([[h[0], h[1] + d], [lerp(h[0], tip[0], .6), lerp(h[1], tip[1], .6) + d * .6], tip], 2.2, Z.metalDk, 'ink', .3); }
  function timer(x, y, flip, run, key) {                               // a little sand timer: turned over (flip 0..1), then its sand runs through (run 0..1)
    const f = ease(flip), lift = 40 * Math.sin(Math.PI * clamp(flip)), hw = yy => 3 + 15 * Math.abs(yy) / 38 - 2.5;   // inside half-width at height yy from the waist
    const band = (a, b) => [[-hw(a), a], [hw(a), a], [hw(b), b], [-hw(b), b]];
    push(); translate(x, y - lift); rotate(Math.PI * f);
    boilSeed('tm' + key); paint(rrPts(-24, -46, 48, 8, 3), { wash: Z.frame, ink: PAL.ink, sw: .8 }); paint(rrPts(-24, 38, 48, 8, 3), { wash: Z.frame, ink: PAL.ink, sw: .8 });
    paint([[-18, -38], [18, -38], [3, 0], [18, 38], [-18, 38], [-3, 0]], { wash: '#EAF4F6', ink: PAL.ink, sw: .9 });
    if (flip < 1) { const k = ease(seg(flip, .55, 1)); paint(band(lerp(14, 3, k), lerp(35, 24, k)), { wash: Z.sun, ink: null }); }   // all in the lower bulb; as it turns over it slides to the neck
    pop();
    if (flip >= 1) {                                                    // upright again (a half-turn looks the same): the upper bulb drains into the lower
      push(); translate(x, y); const up = 21 * Math.sqrt(1 - run), dn = 21 * Math.sqrt(run);
      if (up > .8) paint(band(-3 - up, -3), { wash: Z.sun, ink: null });
      if (dn > .8) paint(band(35 - dn, 35), { wash: Z.sun, ink: null });
      if (run > 0 && run < 1) inkLine([[0, -2], [0, 35 - dn]], 1.4, mixCol(Z.sun, PAL.ink, .25), 'inkfine', 0);
      pop();
    }
  }
  function microscope(x, key) {                                       // flat side view, at .8 scale: base, C-arm, stage, lamp, tube, eyepiece
    const S = .8, T = (px, py) => [x + (px - x) * S, BENCH + (py - BENCH) * S];
    push(); translate(x, BENCH); scale(S); translate(-x, -BENCH);
    boilSeed('ms' + key);
    paint(rrPts(x - 100, BENCH - 30, 220, 30, 12), { wash: Z.scopeDk, fill: mixCol(Z.scopeDk, PAL.ink, .3), fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(ribbon([[x + 80, BENCH - 26], [x + 112, 680], [x + 92, 560], [x + 40, 500]], 46, 34), { wash: Z.scope, fill: Z.scopeDk, fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(ellPts(x + 5, 760, 26, 11, 14), { wash: Z.sun, ink: PAL.ink, sw: .9 });
    paint(rrPts(x - 90, 690, 200, 18, 5), { wash: Z.metalDk, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(x - 28, 520, 56, 128, 8), { wash: Z.scope, fill: Z.scopeDk, fillOp: 50, ink: PAL.ink, sw: 1.3 });
    paint(rrPts(x - 14, 646, 28, 32, 4), { wash: Z.metal, ink: PAL.ink, sw: 1 });
    paint(ribbon([[x - 6, 528], [x - 44, 492], [x - 72, 466]], 36, 30), { wash: Z.metalDk, ink: PAL.ink, sw: 1.2 });
    pop();
    return { eye: T(x - 78, 460), stage: T(x + 10, 688) };
  }
  // one stained root-tip cell in the field; ph 0 interphase … 4 telophase
  function fieldCell(x, y, sz, ph, key, hi = 0) {
    boilSeed('fc' + key);
    paint(rrPts(x - sz / 2, y - sz / 2, sz, sz, sz * .14), { wash: mixCol(Z.sCyto, Z.gold2, .5 * hi), ink: mixCol(PAL.ink, Z.stain, .3), sw: .7 });
    const dk = Z.stainDk, sw = clamp(sz / 26, 1.2, 2.8);
    if (ph === 0) { paint(ellPts(x, y, sz * .23, sz * .21, 12), { wash: Z.stain, ink: null }); paint(ellPts(x + sz * .07, y - sz * .06, sz * .06, sz * .06, 8), { wash: dk, ink: null }); }
    else if (ph === 1) for (let i = 0; i < 4; i++) { const P = []; for (let q = 0; q <= 6; q++) P.push([x - sz * .2 + q * sz * .067, y - sz * .2 + i * sz * .13 + Math.sin(q * 1.9 + i) * sz * .05]); inkLine(P, sw, dk, 'ink', .6); }
    else if (ph === 2) for (let i = 0; i < 5; i++) inkLine([[x - sz * .12, y - sz * .3 + i * sz * .15], [x + sz * .12, y - sz * .3 + i * sz * .15]], sw, dk, 'ink', 0);
    else if (ph === 3) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const yy = y - sz * .2 + i * sz * .2, xx = x + sd * sz * .27; inkLine([[xx - sd * sz * .1, yy - sz * .07], [xx, yy], [xx - sd * sz * .1, yy + sz * .07]], sw, dk, 'ink', 0); }
    else { for (const sd of [-1, 1]) paint(ellPts(x + sd * sz * .24, y, sz * .13, sz * .17, 10), { wash: Z.stain, ink: null }); inkLine([[x, y - sz * .4], [x, y + sz * .4]], sw * .7, Z.wallDk, 'ink', 0); }
  }
  const FIELD = []; { const n = 13, sz = 66; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const x = 960 + (c - 6) * (sz + 3) + (r % 2) * 8, y = 520 + (r - 6) * (sz + 3); if (Math.hypot(x - 960, y - 520) > 450) continue;
    const h = hash(r * 13.7 + c * 3.1); FIELD.push({ x, y, ph: h < .8 ? 0 : h < .87 ? 1 : h < .91 ? 2 : h < .94 ? 3 : 4 }); } }
  const nearest = (x, y) => FIELD.reduce((b, f, i) => Math.hypot(f.x - x, f.y - y) < Math.hypot(FIELD[b].x - x, FIELD[b].y - y) ? i : b, 0);
  const STRIP = [[1080, 640, 0], [760, 400, 1], [1100, 360, 2], [1220, 560, 3], [800, 700, 4]].map(([x, y, ph]) => { const i = nearest(x, y); FIELD[i].ph = ph; return i; });
  const STARE = nearest(960, 520); FIELD[STARE].ph = 0;
  const pickPh = ph => ph === 0 ? STARE : STRIP[ph];
  function shotE(t, lt, dur) {
    K.setT(t);
    if (t < L(21, 10.0)) {                                              // the root tip
      ground(Z.lab, t, { key: 'eg', blob: Z.labBlob, n: 4 });
      const c = camK(t, [[D_END, [960, 720, 3.2]], [L(21, 3.4), [960, 520, 1.0]], [L(21, 7.2), [960, 560, 1.1]]]);
      cam(c, t, .5);
      const rt = rootTip(t, 'rt', { t, pulse: L(21, 7.6), split: L(21, 8.8) });
      holdRing(rt.mer[0], rt.mer[1] + 20, 200, 150, fade(t, L(21, 3.9), L(21, 10.2), .4), Z.gold, 'mer', 3.4);
      camEnd();
      host(1600, 920, 36, t, [[D_END, 'calm', { lookX: -.9 }], [L(21, 3.9), 'happy', { lookX: -.9 }], [L(21, 7.6), 'wow', { lookX: -.9 }]], { flip: true }, 'phe0');
    } else if (t < L(24, 2.2)) benchView(t);
    else fieldView(t);
    flash(near(t, D_END, .2) * 1.1 + near(t, L(21, 10.0), .18) * 1.1, PAL.cream);
    if (t > E_END - .35) flash(seg(t, E_END - .35, E_END) * 1.1, Z.mauve);
  }
  function benchView(t) {
    const cx = kf(t, [[L(21, 10.0), 420], [L(22, 1.0), 420], [L(22, 2.0), 720], [L(22, 8.7), 720], [L(22, 9.8), 980], [L(23, .1), 980], [L(23, 1.3), 1440], [L(24, 0), 1440], [L(24, 1.6), 1720]], ease);
    camBegin(cx + 4 * wob(t, .05), 640, 1.5);
    ground(Z.lab, t, { key: 'eb', blob: Z.labBlob, n: 6, sx: 2400 });
    boilSeed('bench'); paint(rectPts(-300, BENCH, 2700, 400), { wash: Z.bench, fill: Z.benchDk, fillOp: 60, tex: .5, ink: null }); boilSeed('bencht'); paint(rectPts(-300, BENCH - 10, 2700, 22), { wash: mixCol(Z.bench, PAL.cream, .3), ink: PAL.ink, sw: 1.1 });
    onion(S0, 600, .78, t, 1, 'eo', { bottom: BENCH });
    // 解离: two bottles pour into the first dish; the tip goes in; the timer turns
    const pour = seg(t, L(22, 2.1), L(22, 3.9));
    const pour2 = seg(t, L(22, 2.6), L(22, 4.3));
    bottle(S1 - 70, BENCH - 40, Z.acid, 1.25 * Math.sin(Math.PI * pour), 'b1'); bottle(S1 + 80, BENCH - 40, Z.alc, -1.25 * Math.sin(Math.PI * pour2), 'b2');
    dish(S1, BENCH - 22, 120, mixCol(Z.acid, Z.alc, .5), 'd1');
    if (pour > .3 && pour < .7) { boilSeed('str1'); inkLine([[S1 + 30, 690], [S1 + 18, 740], [S1 + 6, BENCH - 24]], 6, mixCol(Z.acid, Z.goldDk, .25), 'ink', .5); }
    if (pour2 > .3 && pour2 < .7) { boilSeed('str2'); inkLine([[S1 - 22, 690], [S1 - 12, 740], [S1 - 2, BENCH - 24]], 6, mixCol(Z.alc, Z.waterDk, .4), 'ink', .5); }
    timer(S1 + 175, BENCH - 56, seg(t, L(22, 5.0), L(22, 5.8)), seg(t, L(22, 5.9), L(22, 9.4)), 'tm');
    dish(S2, BENCH - 22, 110, Z.water, 'd2');
    boilSeed('slide'); paint(rrPts(S3 - 130, BENCH - 16, 260, 16, 3), { wash: Z.slideC, ink: PAL.ink, sw: 1 });
    const scope = microscope(S4, 'm'); boilSeed('box'); paint(rrPts(S4 - 260, BENCH - 150, 130, 150, 6), { wash: Z.frame, fill: Z.frameDk, fillOp: 60, ink: PAL.ink, sw: 1.1 });
    // the tip's journey: snipped → carried → soaking → carried → swished → on the slide → stained → squashed
    const sn = L(22, -.6), drop = L(22, 4.0), lift = L(22, 9.6), dip = L(22, 10.8), place = L(23, 1.2);
    const px = kf(t, [[L(21, 10.0), S0 - 150], [L(22, 1.1), S0 - 150], [L(22, 2.0), S1 - 220], [L(22, 8.8), S1 - 220], [L(22, 9.7), S2 - 250], [L(23, .2), S2 - 250], [L(23, 1.3), S3 - 240], [L(23, 9.4), S3 - 240], [L(23, 9.8), S3 - 165], [L(24, .1), S3 - 165], [L(24, 1.2), S4 - 195]], ease);
    const py = t > L(24, 1.0) ? BENCH - 150 * Math.min(1, seg(t, L(24, 1.0), L(24, 1.35)) * 1.2) - 50 * Math.sin(Math.PI * seg(t, L(24, 1.0), L(24, 1.35))) : BENCH;
    const press = seg(t, L(23, 9.9), L(23, 10.4)) * (1 - seg(t, L(23, 11.0), L(23, 11.5)));
    let o = K.act(t, [[L(21, 10.0), 'calm', { lookX: 1, lookY: .4 }], [sn, 'happy', { lookX: 1, lookY: .4 }], [L(22, 2.1), 'calm', { lookX: 1, lookY: .4 }], [L(22, 6.4), 'wow', { lookX: 1 }],
      [L(22, 8.8), 'calm', { lookX: 1, lookY: .3 }], [L(22, 12.8), 'worried', { lookX: .6, lookY: -.6 }], [L(23, .2), 'calm', { lookX: 1, lookY: .4 }], [L(23, 3.8), 'wow', { lookX: .6, lookY: -.6 }],
      [L(23, 9.8), 'strain', { lookX: 1, lookY: .5 }], [L(23, 11.6), 'happy', { lookX: 1, lookY: .4 }], [L(24, .1), 'calm', { lookX: 1 }], [L(24, 1.5), 'wow', { lookX: 1, lookY: -.3 }]]);
    const arm = t < L(22, 4.4) ? [2.4, -2.3] : t < L(22, 8.8) ? [1.2, -1.6] : t < L(23, 1.5) ? [2.5, -2.1] : t < L(23, 9.8) ? [2.5, -2.6] : [2.6, -1.4 - .6 * (1 - press)];
    o.armF = { at: arm };
    o = TOON.mix(o, { sq: .22 * press, dy: .15 * press });
    const walking = [[L(22, 1.1), L(22, 2.0)], [L(22, 8.8), L(22, 9.7)], [L(23, .2), L(23, 1.3)], [L(23, 9.4), L(23, 9.8)], [L(24, .1), L(24, 1.2)]].some(([a, b]) => t > a && t < b);
    TOON.pip(px, py, 34, { ...o, walk: walking ? t * 9 : 0, key: 'pe' });
    const hand = TOON.hand(px, py, 34, o);
    // the snip: scissors at the root tips in the glass
    const snipK = seg(t, sn - .5, sn + .2);
    if (t < sn + .3) { boilSeed('sci'); const a = .35 * Math.sin(Math.PI * snipK * 2); const sp = [S0 + 6, 760]; for (const sd of [-1, 1]) inkLine([hand, [sp[0] + Math.cos(-.2 + sd * a) * 10, sp[1] + Math.sin(-.2 + sd * a) * 10 * sd]], 2.4, Z.metalDk, 'ink', .2); }
    let tip = null, tipCol = Z.root, flat = 0;
    const stain = seg(t, L(23, 2.6), L(23, 4.0));
    if (t > sn && t < drop) tip = hand;
    else if (t >= drop && t < lift) tip = [S1 + 10 + 4 * Math.sin(t * 2), BENCH - 18];
    else if (t >= lift && t < place) { tip = t < dip ? hand : [S2 + 40 * Math.sin((t - dip) * 7) * (t < L(22, 12.5) ? 1 : 0), BENCH - 18]; if (t > L(22, 12.5)) tip = hand; }
    else if (t >= place && t < L(24, .2)) { tip = [S3, BENCH - 22]; tipCol = mixCol(Z.root, Z.stain, stain); flat = ease(seg(t, L(23, 10.0), L(23, 12.8))); }
    if (tip && t < L(24, .2)) { if ((t > sn && t < drop) || (t > lift && t < dip) || (t > L(22, 12.5) && t < place)) tweezers(hand, tip, 'tz'); tipPiece(tip[0], tip[1], 1.7, 'tip', tipCol, flat); }
    if (t > drop - .1 && t < drop + .5) K.burst(S1 + 10, BENCH - 22, 40, seg(t, drop, drop + .4), Z.waterDk, 'spl1');
    // 染色: drops from a dropper; 制片: the coverslip comes down, the thumb presses
    if (t > L(23, 2.0) && t < L(23, 4.6)) { boilSeed('drp'); const dx = S3 - 4, dy = 640; paint(rrPts(dx - 6, dy, 12, 80, 4), { wash: '#EAF4F6', ink: PAL.ink, sw: .9 }); paint(ellPts(dx, dy - 10, 16, 20, 12), { wash: Z.stain, ink: PAL.ink, sw: 1 });
      for (let i = 0; i < 3; i++) { const k = seg(t, L(23, 2.4) + i * .45, L(23, 2.8) + i * .45); if (k > 0 && k < 1) paint(ellPts(dx, lerp(dy + 86, BENCH - 22, easeIn(k)), 6, 8, 10), { wash: Z.stain, ink: null }); } }
    const cs = seg(t, L(23, 7.6), L(23, 8.7));
    if (cs > 0 && t < L(24, .2)) { boilSeed('cvs'); paint(rrPts(S3 - 55, lerp(560, BENCH - 30, ease(cs)), 110, 8, 2), { wash: '#F1FAFB', washOp: 200, ink: PAL.ink, sw: .8 }); }
    // L24: the slide moves to the stage
    const sl = seg(t, L(24, .2), L(24, 1.6));
    if (sl > 0) { const p = arcPt([S3, BENCH - 10], [scope.stage[0], scope.stage[1] - 6], 80, ease(sl)); boilSeed('sld2'); paint(rrPts(p[0] - 100, p[1] - 8, 200, 14, 3), { wash: Z.slideC, ink: PAL.ink, sw: 1 }); paint(ellPts(p[0], p[1] - 4, 30, 6, 10), { wash: Z.stain, ink: null }); }
    camEnd();
    // insets: the cells loosen (解离), an unwashed tip won't take the stain (漂洗), the chromosomes go purple (染色)
    inset(1560, 250, 190, fade(t, L(22, 6.4), L(22, 8.9), .35), 'i1', (x, y, r) => { const k = ease(seg(t, L(22, 6.6), L(22, 8.4))); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (Math.abs(i) + Math.abs(j) > 3) continue; const s = 48 + 12 * k; fieldCell(x + i * s + (hash(i * 5 + j) - .5) * 20 * k, y + j * s + (hash(i + j * 5) - .5) * 20 * k, 42, 0, 'i1' + i + j); } });
    inset(1560, 250, 170, fade(t, L(22, 12.7), L(22, 14.9), .35), 'i2', (x, y, r) => { tipPiece(x, y + 20, 4, 'gtip', Z.root); const k = seg(t, L(22, 13.0), L(22, 14.2)); boilSeed('gdr'); paint(ellPts(x + 20, lerp(y - 30, y + 110, easeIn(k)), 14, 18, 12), { wash: Z.stain, ink: PAL.ink, sw: .8 }); K.cross(x + 100, y - 90, 70, seg(t, L(22, 13.6), L(22, 14.0)), 'gx'); });
    inset(1560, 250, 190, fade(t, L(23, 3.8), L(23, 6.6), .35), 'i3', (x, y, r) => { const k = ease(seg(t, L(23, 4.0), L(23, 5.6))); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const cx = x + i * 80, cy = y + j * 80; boilSeed('i3c' + i + j); paint(rrPts(cx - 36, cy - 36, 72, 72, 10), { wash: Z.sCyto, ink: mixCol(PAL.ink, Z.stain, .3), sw: .8 });
      for (let q = 0; q < 3; q++) inkLine([[cx - 14 + q * 13, cy - 16], [cx - 10 + q * 13, cy + 16]], 3, mixCol('#C9C2CF', Z.stainDk, k), 'ink', .3); } });
  }
  function inset(x, y, r, k, key, fn) {                               // a round magnifier inset that pops open (screen space)
    if (k <= .02) return; const q = backOut(k), rr = r * q;
    boilSeed('in' + key); paint(ellPts(x, y, rr + 10, rr + 10, 36), { wash: PAL.cream, ink: PAL.ink, sw: 1.6 });
    paint(ellPts(x, y, rr, rr, 36), { wash: Z.sCyto, ink: null });
    if (q > .7) { push(); translate(x, y); scale(q); translate(-x, -y); fn(x, y, rr); pop(); }
  }
  function fieldView(t) {
    const t0 = L(24, 2.2), still = t > L(25, 1.1), fly = seg(t, L(25, 6.7), L(25, 9.0)), cols = seg(t, L(26, .4), L(26, 4.0)), bend = seg(t, L(26, 6.2), L(26, 8.6));
    ground(Z.lab, t, { key: 'ef', blob: Z.labBlob, n: 4 });
    const dim = clamp(fly * 1.4) * (1 - cols);
    // the field
    if (cols < 1) {
      boilSeed('fld'); paint(ellPts(960, 520, 460, 460, 48), { wash: '#F3EAF4', ink: null });
      FIELD.forEach((f, i) => { if (STRIP.includes(i) && fly > 0) return; const h = (i === STRIP[2] ? fade(t, L(24, 6.9), L(25, 1), .3) : 0) + (i === STRIP[3] ? fade(t, L(24, 9.1), L(25, 1), .3) : 0);
        if (cols > 0) return; fieldCell(f.x, f.y, 62, f.ph, 'f' + i, h); });
      ring(FIELD[STRIP[2]].x, FIELD[STRIP[2]].y, 50, 50, seg(t, L(24, 6.9), L(24, 7.9)), Z.gold, 'fm', 3);
      ring(FIELD[STRIP[3]].x, FIELD[STRIP[3]].y, 50, 50, seg(t, L(24, 9.1), L(24, 10.1)), Z.gold, 'fa', 3);
      if (dim > .02) { boilSeed('dim'); paint(ellPts(960, 520, 462, 462, 48), { wash: PAL.ink, washOp: 120 * dim, ink: null }); }
    }
    // L25: stare at one cell, nothing happens; then five cells fly out into a strip, in order
    const stare = FIELD[pickPh(0)];
    holdRing(stare.x, stare.y, 46, 46, fade(t, L(25, 3.8), L(25, 6.6), .3), Z.red, 'stare', 2.6);
    K.cross(stare.x + 50, stare.y - 60, 56, seg(t, L(25, 5.8), L(25, 6.2)) * (1 - seg(t, L(25, 6.6), L(25, 6.9))), 'stx');
    if (fly > 0 && cols < 1) STRIP.forEach((fi, j) => { const f = FIELD[fi], to = [960 + (j - 2) * 182, 520], k = ease(clamp(fly * 1.4 - j * .1)), p = lerp2([f.x, f.y], to, k), sz = lerp(62, 148, k);
      fieldCell(p[0], p[1], sz, f.ph, 'st' + j, 0); if (j < 4 && k > .9) arrow(p[0] + 77, 520, p[0] + 106, 520, seg(t, L(25, 8.8) + j * .12, L(25, 9.3) + j * .12), Z.arcI, 'sa' + j, 8); });
    K.check(960, 330, 90, seg(t, L(25, 9.4), L(25, 10.0)) * (1 - cols), 'stck');
    // L26: the cells pile into columns by phase (interphase towers), then the columns bend into the cell-cycle ring
    if (cols > 0) {
      if (bend > 0) { push(); cycleRingAt(960, 520, 300, 40, ease(seg(t, L(26, 6.0), L(26, 8.0))), near(t, L(26, 9.0), .5)); pop(); }
      const phases = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 3, 4];
      const count = [0, 0, 0, 0, 0], NI = 27;
      phases.forEach((ph, j) => {
        const rank = count[ph]++, colX = [560, 900, 1100, 1300, 1500][ph], to = [colX, 900 - rank * 27];
        const f = FIELD[(j * 7) % FIELD.length], k = ease(clamp(cols * 1.5 - j * .015));
        const fr = ph === 0 ? (rank + .5) / NI * .9 : .9 + (ph - 1 + .5) / 5 * .1 + (rank * .02), ang = -Math.PI / 2 + fr * TAU, onRing = [960 + Math.cos(ang) * 300, 520 + Math.sin(ang) * 300];
        const p = bend > 0 ? lerp2(to, onRing, ease(clamp(bend * 1.3 - fr * .3))) : lerp2([f.x, f.y], to, k);
        fieldCell(p[0], p[1], 24, ph, 'cl' + j, ph === 0 ? .7 * near(t, L(26, 5.0), .5) : 0);
      });
      ring(560, 540, 70, 400, seg(t, L(26, 5.0), L(26, 6.0)) * (1 - bend), Z.gold, 'colr', 3.4);
    }
    // the microscope's view: dark round the field, opening at the start and gone for the columns
    const open = kf(t, [[t0, 0], [t0 + 1.0, 470]], easeOut), gone = seg(t, L(26, 0), L(26, 1.0));
    if (gone < 1) iris(960, 520, open + 1500 * Math.pow(gone, 2), mixCol(PAL.ink, Z.stainDk, .25));
    host(190, 920, 34, t, [[t0, 'wow', { lookX: .8 }], [L(24, 6.9), 'happy', { lookX: .8 }], [L(25, 1.1), 'calm', { lookX: .9, lookY: -.3 }], [L(25, 4.6), 'confused', { lookX: .9 }], [L(25, 6.9), 'idea'], [L(25, 9.4), 'happy'], [L(26, 5.0), 'wow', { lookX: .9 }], [L(26, 8.6), 'smug']], {}, 'phf');
  }
  function cycleRingAt(cx, cy, r, w, draw, hi) {
    const keep = [RING.x, RING.y]; RING.x = cx; RING.y = cy;
    cycleRing(0, draw, hi, hi, { r, w });
    RING.x = keep[0]; RING.y = keep[1];
  }

  // ================================ F: when a split goes wrong (E_END – F_END) ================================
  const FX = 980, FY = 500, FS = .85;
  function clump(x, y, t, t0, key) {                                    // a cancer-like clump: 1 → 2 → 4 → 8, dark red
    const gens = [0, .55, 1.1, 1.65].map(d => t0 + d), P = [[[0, 0]], [[-50, 0], [50, 0]], [[-55, -45], [55, -45], [-55, 45], [55, 45]], [[-110, -45], [0, -60], [110, -45], [-55, 40], [55, 40], [-110, 50], [0, 95], [110, 45]]];
    for (let j = 0; j < 8; j++) {
      let g = 0; while (g < 3 && t > gens[g + 1]) g++;
      const k = g < 3 ? 0 : 1, a = P[g][Math.floor(j / Math.pow(2, 3 - g))], nx = g < 3 ? P[g + 1][Math.floor(j / Math.pow(2, 2 - g))] : a, kk = g < 3 ? ease(seg(t, gens[g + 1] - .3, gens[g + 1])) : 1;
      const p = g < 3 ? lerp2(a, nx, kk) : a;
      boilSeed('cl' + key + j); paint(ellPts(x + p[0], y + p[1], 58, 54, 18), { wash: Z.cancer, fill: Z.cancerDk, fillOp: 60, tex: .5, ink: PAL.ink, sw: 1 });
      paint(ellPts(x + p[0] + 8, y + p[1] + 4, 20, 18, 10), { wash: Z.cancerDk, ink: null });
    }
  }
  function shotF(t, lt, dur) {
    K.setT(t);
    ground(Z.mauve, t, { key: 'fg', blob: Z.mauveBlob, n: 5 });
    if (t < L(28, 6.6)) {
      cam([960, 520, 1], t, .5);
      if (t < L(27, 6.6)) {
        const st = { ...ST.meta, sep: seg(t, L(27, 2.4), L(27, 5.0)), split: seg(t, L(27, 2.4), L(27, 2.8)), err: { i: 2 }, kinOut: seg(t, L(27, 4.8), L(27, 5.6)), tel: seg(t, L(27, 4.8), L(27, 6.2)), cond: lerp(1, .35, seg(t, L(27, 4.8), L(27, 6.2))),
          newEnv: seg(t, L(27, 5.4), L(27, 6.4)), cyto: seg(t, L(27, 4.8), L(27, 6.5)), errGlow: seg(t, L(27, 5.1), L(27, 5.5)), errGap: seg(t, L(27, 5.6), L(27, 6.4)) };
        divCell(FX, FY, FS, st, { key: 'fe', t });
      } else if (t < L(28, -.4)) {
        const sick = seg(t, L(27, 7.2), L(27, 8.4)), sh = ease(seg(t, L(27, 9.4), L(27, 11.0))), red = seg(t, L(27, 11.4), L(27, 11.8));
        const ds = FS * 275 / 380, dxL = FX - DAUGHTER * FS, dxR = FX + DAUGHTER * FS;
        const inter = { rep: 0, cond: .35, env: 1, nucl: 1, cs: 0, poles: 0, faces: seg(t, L(27, 7.2), L(27, 7.8)) };
        if (red < 1) divCell(dxL, FY, ds, inter, { key: 'fl', t, extra: 2, extraCol: Z.red, mood: 'sad', col: mixCol(Z.cyto, Z.sick, sick), dk: mixCol(Z.cytoDk, Z.sick, sick), cents: false });
        if (red > 0) clump(dxL, FY, t, L(27, 11.6), 'cq');
        flash(near(t, L(27, 11.6), .15) * .8, Z.cancer);
        divCell(dxR, FY + 60 * sh, ds * (1 - .45 * sh), inter, { key: 'fr', t, skip: 2, mood: 'sad', col: mixCol(Z.cyto, Z.sick, Math.max(sick, sh)), dk: mixCol(Z.cytoDk, '#A99AA6', Math.max(sick, sh)), cents: false });
        holdRing(dxL - 10, FY + 40, 70, 60, fade(t, L(27, 6.6), L(27, 9.2), .3), Z.red, 'xtra', 2.6);
        K.cross(dxR, FY - 180, 80, seg(t, L(27, 10.5), L(27, 11.0)), 'dead');
      } else {                                                          // L28: the checkpoint catches it; a clean split
        const st = { ...ST.meta, lag: { i: 2, dx: -110 * (1 - ease(seg(t, L(28, 1.7), L(28, 2.6)))), kinR: seg(t, L(28, 1.3), L(28, 1.5)), blink: t < L(28, 1.3) && frac(t * 1.8) < .55 ? 1 : 0 },
          sep: seg(t, L(28, 3.0), L(28, 4.8)), split: seg(t, L(28, 3.0), L(28, 3.4)), kinOut: seg(t, L(28, 4.6), L(28, 5.2)), tel: seg(t, L(28, 4.6), L(28, 5.8)), cond: lerp(1, .35, seg(t, L(28, 4.6), L(28, 5.8))),
          newEnv: seg(t, L(28, 4.9), L(28, 5.8)), cyto: seg(t, L(28, 4.6), L(28, 6.0)), faces: seg(t, L(28, 5.8), L(28, 6.3)) };
        const r = divCell(FX, FY, FS, st, { key: 'fc', t, mood: 'happy' });
        const o2 = r.out.find(q => q.i === 2); if (o2) { K.burst(o2.cr[0], o2.cr[1], 30, seg(t, L(28, 1.3), L(28, 1.7)), Z.goldDk, 'fcat'); K.check(o2.cr[0] + 40, o2.cr[1] - 60, 60, seg(t, L(28, 1.4), L(28, 1.9)), 'fck'); }
        for (const sd of [-1, 1]) K.check(FX + sd * DAUGHTER * FS, FY - 300, 80, seg(t, L(28, 5.9) + (sd > 0) * .2, L(28, 6.4) + (sd > 0) * .2), 'fok' + sd);
      }
      camEnd();
      host(180, 920, 34, t, [[E_END, 'calm', { lookX: .9 }], [L(27, 2.4), 'wow', { lookX: .9 }], [L(27, 5.0), 'worried', { lookX: .9 }], [L(27, 9.4), 'sad', { lookX: .9 }], [L(27, 11.6), 'worried', { lookX: .9, emote: 'sweat' }],
        [L(28, -.4), 'calm', { lookX: .9 }], [L(28, 1.4), 'happy', { lookX: .9 }], [L(28, 5.9), 'excited']], {}, 'phF');
    } else silhouetteView(t, L(28, 6.8), L(28, 10.1), 'sF', { col: Z.mauve, blob: Z.mauveBlob, keys: [[L(28, 6.4), 'calm', { lookX: 1, lookY: .3 }], [L(28, 7.6), 'wow', { lookX: 1 }]] });
    flash(near(t, L(28, -.4), .18) * 1.1 + near(t, L(28, 6.6), .18) * 1.1, PAL.cream);
    if (lt < .35) flash((1 - lt / .35) * 1.1, Z.mauve);
    if (t > F_END - .3) brushWipe((t - (F_END - .3)) / .6, [Z.gold, Z.recap]);
  }

  // ================================ R2: recap, animal vs plant (F_END – R2_END) ================================
  function shotR2(t, lt, dur) {
    K.setT(t);
    ground(Z.recap, t, { key: 'r2', blob: Z.recapBlob, n: 5 });
    camBegin(960, 520, 1);
    const a = L(29, 0), sync = .9 * near(t, L(29, 11.3), .25) + .9 * near(t, L(29, 12.1), .25);
    const sA = { ...ST.meta, aster: 1, cHi: fade(t, a + 1.4, a + 4.3, .3), sep: seg(t, a + 2.6, a + 4.3), split: seg(t, a + 2.6, a + 3.0), kinOut: seg(t, a + 4.3, a + 5.2), tel: seg(t, a + 4.3, a + 5.4), cond: lerp(1, .35, seg(t, a + 4.3, a + 5.4)), newEnv: seg(t, a + 4.8, a + 5.6), cyto: seg(t, a + 4.3, a + 5.8), faces: seg(t, a + 5.8, a + 6.3), hiS: () => sync };
    const sP = { ...ST.meta, sep: seg(t, a + 6.5, a + 8.2), split: seg(t, a + 6.5, a + 6.9), kinOut: seg(t, a + 8.3, a + 9.2), tel: seg(t, a + 8.3, a + 9.6), cond: lerp(1, .35, seg(t, a + 8.3, a + 9.6)), newEnv: seg(t, a + 9.0, a + 10.4),
      golgi: popIn(t, a + 7.6, .4), ves: seg(t, a + 7.6, a + 8.9), line: seg(t, a + 8.6, a + 9.2), fuse: seg(t, a + 9.0, a + 9.8), spread: seg(t, a + 9.6, a + 10.8), wallK: seg(t, a + 10.4, a + 11.0), faces: seg(t, a + 11.0, a + 11.5), hiS: () => sync };
    divCell(520, 470, .55, sA, { key: 'r2a', t, mood: 'happy' });
    divCell(1400, 470, .55, sP, { key: 'r2p', t, plant: true, mood: 'happy' });
    for (const sd of [-1, 1]) ring(520 + sd * POLE * .55, 470, 70, 70, seg(t, a + 1.5 + (sd > 0) * .2, a + 2.6 + (sd > 0) * .2), Z.gold, 'ast' + sd, 3.4);
    holdRing(1400, 470, 200, 110, fade(t, a + 5.9, a + 8.3, .3), Z.gold, 'spP', 3);
    camEnd();
    host(960, 950, 32, t, [[F_END, 'calm', { lookX: -.8 }], [a + 5.9, 'calm', { lookX: .8 }], [a + 11.1, 'happy'], [a + 12.6, 'love']], {}, 'phr2');
    if (lt < .3) brushWipe(.5 + lt / .6, [Z.gold, Z.recap]);
    if (t > R2_END - .3) brushWipe((t - (R2_END - .3)) / .6, [Z.eveSky, Z.eve]);
  }

  // ================================ G: the windowsill at evening (R2_END – end) ================================
  function shotG(t, lt, dur) {
    K.setT(t);
    const a = L(30, 0), b = L(31, 0), px = 700, u = 48;
    const mag = seg(t, b + 3.4, b + 4.4) * (1 - seg(t, b + 9.4, b + 10.3));
    camBegin(980 + 5 * wob(t, .05), 600, 1.08);
    room(t, { eve: true, day: .42 });
    onion(GLASS[0], GLASS[1], 1, t, 1, 'og');
    holdRing(GLASS[0], 690, 150, 130, fade(t, a + 2.0, a + 3.7, .3), Z.gold, 'gro', 3);
    // 1 → 2 → 4 → 8 above the sill, on the words
    const gens = [3.6, 4.3, 5.0, 5.8].map(d => a + d), dk = fade(t, a + 3.4, a + 8.0, .4);
    if (dk > .02) for (let j = 0; j < 8; j++) {
      let g = 0; while (g < 3 && t > gens[g + 1]) g++;
      const xs = n => Array.from({ length: n }, (_, q) => 1100 + (q - (n - 1) / 2) * 62);
      const cur = xs(Math.pow(2, g))[Math.floor(j / Math.pow(2, 3 - g))], nx = g < 3 ? xs(Math.pow(2, g + 1))[Math.floor(j / Math.pow(2, 2 - g))] : cur, kk = g < 3 ? ease(seg(t, gens[g + 1] - .25, gens[g + 1])) : 1;
      if (t < gens[0]) continue; boilSeed('gd' + j); const q = popIn(t, gens[0], .3) * dk;
      paint(ellPts(lerp(cur, nx, kk), 262, 25 * q, 25 * q, 14), { wash: '#F6C9B8', ink: PAL.ink, sw: .8 });
    }
    const mood = K.act(t, [[R2_END, 'calm', { lookY: .4 }], [a + .4, 'happy', { lookY: .8, lookX: .5 }], [a + 2.0, 'calm', { lookX: 1 }], [a + 3.6, 'wow', { lookX: 1, lookY: -.5 }], [a + 8.0, 'wow', { lookX: 1, lookY: .1 }], [a + 12.4, 'love'],
      [b + .3, 'calm', { lookY: .8, lookX: .5 }], [b + 5.3, 'happy', { lookX: .3, lookY: -.3 }], [b + 10.4, 'wave'], [DUR - 2.6, 'happy']]);
    pip(px, SILL, u, { ...mood, key: 'pG' });
    K.sparkle(px + .95 * u, SILL - .9 * u, 40, seg(t, a + .5, a + 1.3), Z.gold2);
    const egg = fade(t, a + 8.0, a + 11.0, .4);
    if (egg > .02) { const ex = px + 3.4 * u, ey = SILL - 2.5 * u; glow(ex, ey, 90 * egg, '#FFE3A0', .8); boilSeed('egg'); paint(ellPts(ex, ey, 30 * popIn(t, a + 8.0, .4), 30 * popIn(t, a + 8.0, .4), 16), { wash: '#FBE7D2', ink: PAL.ink, sw: 1 }); }
    const g0 = a + 10.9, gs = .32, absorb = seg(t, b - .2, b + .7);
    if (t > g0 && absorb < 1) {                                       // the egg doubles, again and again: a sunflower of cells round Pip's middle
      const g = Math.min(5, Math.floor((t - g0) / gs)), k = g < 5 ? ease(clamp((t - g0 - g * gs) / (gs * .7))) : 1, n = Math.pow(2, g + 1);
      const ex = lerp(px + 3.4 * u, px + .2 * u, ease(absorb)), ey = lerp(SILL - 2.5 * u, SILL - 1.9 * u, ease(absorb));
      const sun = (j, N) => { const r = 12.5 * Math.sqrt(j + .5) * (1 - absorb), a2 = j * 2.39996; return [ex + Math.cos(a2) * r * 1.05, ey + Math.sin(a2) * r * 1.2]; };
      for (let c = 0; c < n; c++) { const pp = sun(Math.floor(c / 2), n / 2), cc = g < 5 ? lerp2(pp, sun(c, n), k) : sun(c, n), rr = 10.5 * (1 - .6 * absorb);
        boilSeed('gb' + c); paint(ellPts(cc[0], cc[1], rr, rr, 12), { wash: c % 3 ? '#F7D2C2' : '#FBE7D2', ink: PAL.ink, sw: .6 }); }
    }
    const at = toScreen(px, SILL - 3 * u), knee = toScreen(px + .95 * u, SILL - .9 * u);
    camEnd();
    // L31: under the skin: a neat sheet of cells, one splitting perfectly
    if (mag > .02) {
      const q = ease(mag), mx = lerp(knee[0], 1180, q), my = lerp(knee[1], 470, q), r = 380 * q;
      boilSeed('mg'); paint(ellPts(mx, my, r + 12, r + 12, 40), { wash: PAL.cream, ink: PAL.ink, sw: 1.8 });
      paint(ellPts(mx, my, r, r, 40), { wash: Z.tissue, ink: null });
      if (q > .85) {
        push(); translate(mx, my); scale(q); translate(-mx, -my);
        for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { if (!i && !j) continue; const x = mx + i * 104 + (j % 2) * 52, y = my + j * 90; if (Math.hypot(x - mx, y - my) > r / q - 56 || Math.hypot(x - mx, y - my) < 160) continue; boilSeed('sk' + i + j);
          paint(ellPts(x, y, 50, 44, 18), { wash: Z.nb, fill: Z.nbDk, fillOp: 40, ink: PAL.ink, sw: .9 }); paint(ellPts(x + 6, y + 4, 16, 15, 10), { wash: Z.nucDk, ink: null }); }
        const st = { ...ST.meta, sep: seg(t, b + 5.4, b + 7.0), split: seg(t, b + 5.4, b + 5.8), kinOut: seg(t, b + 7.0, b + 7.6), tel: seg(t, b + 7.0, b + 8.0), cond: lerp(1, .35, seg(t, b + 7.0, b + 8.0)), newEnv: seg(t, b + 7.2, b + 8.0), cyto: seg(t, b + 7.0, b + 8.4), faces: seg(t, b + 8.4, b + 8.9) };
        divCell(mx, my, .22, st, { key: 'gm', t, mood: 'happy' });
        K.check(mx, my - 150, 70, seg(t, b + 8.6, b + 9.1), 'gck'); K.sparkle(mx + 90, my - 110, 50, seg(t, b + 8.6, b + 9.3), Z.gold2);
        pop();
      }
      boilSeed('mgo'); inkLine(ellPts(mx, my, r + 12, r + 12, 40).concat([[mx + r + 12, my]]), 2.4, PAL.ink, 'ink', .4);
    }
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
  function coverArt(t, o) {
    K.setT(.6);
    ground(Z.tissue, .6, { key: 'cv', blob: Z.tissueBlob, n: 5 });
    const [cx, cy] = o.cell, r = o.r;
    boilSeed('cvb'); const P = blobPts(cx - r * .62, cy, cx + r * .62, cy, r * .78, 26 * o.k);
    paint(P, { wash: Z.cyto, fill: Z.cytoDk, fillOp: 55, tex: .5, ink: null }); ringStrokes(P, 2.2, PAL.ink, 'cvo', 6);
    boilSeed('cvbelt'); const hh = Math.abs(P[16][1] - cy); inkLine(ellPts(cx, cy, 20, hh, 30).slice(0, 16), 4, Z.goldDk, 'ink', .4); inkLine(ellPts(cx, cy, 20, hh, 30).slice(15), 4, Z.gold, 'ink', .4);
    for (const [x, y, a, col, j] of o.xs) chromo(x, y, a, { L: 120, c: .4 }, { rep: 1, cond: 1, w: 30, segsA: solid(col) }, 'cvx' + j);
    for (const [sd, j] of [[-1, 0], [1, 1]]) pip(cx + sd * o.dx, o.py, o.u, { ...pipFeel('wow', 1.3 + j * .2, { seed: j }), face: 'wow', emote: null, lookX: -sd, lookY: .2, armF: [1.75, 2.1], armB: [2.2, 1.9], leaf: sd * .3, flip: sd > 0, noShadow: true, weight: 1.4, key: 'cvp' + j });
    flushLetters();
  }
  LOOPS.cover = t => {
    coverArt(t, { cell: [1260, 600], r: 560, k: 1, dx: 205, py: 960, u: 108, xs: [[1830, 210, 1.1, Z.pat, 0], [1760, 900, 2.0, Z.mat, 1]] });
    coverText(150, 250, 190, [['你', '#E8524A', 1.2], ['会', PAL.cream]]);
    coverText(150, 500, 190, [['分身', Z.gold2, 1.05], ['吗？', PAL.cream]]);
  };
  LOOPS.cover.len = 2;
  LOOPS.cover43 = t => {                                                // crop x 240..1680 afterwards
    coverArt(t, { cell: [1180, 640], r: 470, k: .9, dx: 175, py: 975, u: 96, xs: [[1600, 200, 1.1, Z.pat, 0]] });
    coverText(240 + 130, 230, 160, [['你', '#E8524A', 1.2], ['会', PAL.cream]]);
    coverText(240 + 130, 440, 160, [['分身', Z.gold2, 1.05], ['吗？', PAL.cream]]);
  };
  LOOPS.cover43.len = 2;

  shots([[0, shotA], [A_END, shotB1], [B1_END, shotCell], [C_END, shotR1], [R1_END, shotD], [D_END, shotE], [E_END, shotF], [F_END, shotR2], [R2_END, shotG]]);
})();
