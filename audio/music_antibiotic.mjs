// audio/music_antibiotic.mjs: the score for "Pip讲抗生素耐药" (src/scenes/antibiotic.js), synthesised from scratch.
//   node tools/make.mjs antibiotic vo && node tools/make.mjs antibiotic music   → assets/antibiotic_bgm.wav and assets/antibiotic_mix.wav
// Its own palette (not mRNA's kalimba/glock, meiosis's e-piano/marimba/harp/flute, tca's vibraphone/guitar/music box,
// amnesia's felt piano/glass harmonica, atp's steel pan/harmonium/cajón/ocarina, mitosis's pizzicato/clarinet/claves, nor
// watermelon's ukulele/accordion/tuba/bongos/toy piano/slide whistle/recorder): a harpsichord (a hard-quilled Karplus–Strong
// pluck with a quiet octave) for the arpeggios — Fleming's 1928 lab, the clockwork of copying — a bowed-string pad, a
// bassoon for the bass, brush snare and handclaps for the groove, timpani for the arms race's march, tubular bells for the
// ✓ and the discoveries, synth blips for pops and counting, and a muted trumpet for the recap tune, whose last chord is
// "sieved": the two lower voices drop out and one note is left standing. G major, 90 bpm = PROJECT.bpm; the infection,
// the sick room and the arms race lean into E minor. Each section follows a voice line (times read from
// videos/antibiotic.json, like the scenes' L(i, d)); the music ducks under the voice and breathes up between sections.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MAN = JSON.parse(readFileSync('videos/antibiotic.json', 'utf8')), ST = MAN.voice.starts, Lx = (i, d = 0) => ST[i - 1] + d;
const SR = 44100, DUR = MAN.duration, N = Math.round(SR * DUR), BEAT = 60 / MAN.bpm, BAR = 4 * BEAT, TAU = Math.PI * 2;
const Lc = new Float32Array(N), Rc = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 53; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function add(t, len, pan, fn) {
  const i0 = Math.floor(t * SR), n = Math.floor(len * SR), gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const v = fn(i / SR); Lc[i0 + i] += v * gl; Rc[i0 + i] += v * gr; }
}
// the scene's shot edges, the same arithmetic as antibiotic.js
const A_END = Lx(4) - 1.6, B_END = Lx(8) - 1.6, C_END = Lx(16) - 1.8, R1_END = Lx(17) - 1.8, D_END = Lx(23) - 1.8, E_END = Lx(26) - 1.8, F_END = Lx(31) - 1.8, R2_END = Lx(32) - .9;

// ---------- instruments ----------
function harpsi(t, m, v = .04, pan = 0, len = 1.0) {                         // harpsichord: a bright quill pluck, doubled by a quiet octave
  for (const [dm, vv, br] of [[0, 1, .92], [12, .3, .96]]) {
    const f = hz(m + dm), P = Math.max(2, Math.round(SR / f)), b = new Float32Array(P); let i = 0, lp = 0;
    for (let k = 0; k < P; k++) { lp += ((rnd() * 2 - 1) - lp) * br; b[k] = lp; }
    add(t, len, pan, tt => { const j = i % P, k = (i + 1) % P, y = (b[j] * .62 + b[k] * .38) * .9965; b[j] = y; i++; return v * vv * y * (tt > len - .1 ? Math.max(0, (len - tt) / .1) : 1); });
  }
}
function strings(t, len, ms, v = .008) {                                     // a bowed-string pad: three detuned saws, a slow bow
  ms.forEach((m, j) => { for (const det of [-.09, 0, .09]) { const f = hz(m + det); let ph = rnd(), lp = 0;
    add(t, len + .7, (j / (ms.length - 1 || 1)) - .5, tt => { const a = Math.min(1, tt / .35) * (tt > len ? Math.exp(-(tt - len) / .3) : 1) * (1 + .04 * Math.sin(TAU * 5.2 * tt + j));
      ph = (ph + f / SR) % 1; lp += ((2 * ph - 1) - lp) * .05; return v * a * lp * 2.0; }); } });
}
function bassoon(t, m, v = .07, len = BEAT * .9, pan = -.1) { const f = hz(m); let ph = 0, lp = 0, lp2 = 0;   // a reedy double-reed bass
  add(t, len + .15, pan, tt => { const a = Math.min(1, tt / .04) * (tt > len ? Math.exp(-(tt - len) / .05) : 1) * (1 + .03 * Math.sin(TAU * 5 * tt) * Math.min(1, tt / .3));
    ph = (ph + f / SR) % 1; const x = ph < .3 ? 1 : -.43; lp += (x - lp) * .12; lp2 += (lp - lp2) * .3; return v * a * (lp2 * 1.2 + .25 * Math.sin(TAU * ph * 2)); }); }
function mtrumpet(t, m, len, v = .045, pan = .15) { const f = hz(m); let ph = 0, lp = 0, bp = 0;   // a muted trumpet: a saw through a narrow, nasal band
  add(t, len + .2, pan, tt => { const a = Math.min(1, tt / .03) * (tt > len ? Math.exp(-(tt - len) / .07) : 1), vib = 1 + .006 * Math.sin(TAU * 5.5 * tt) * Math.min(1, tt / .3);
    ph = (ph + f * vib / SR) % 1; const x = 2 * ph - 1; lp += (x - lp) * .35; bp += (lp - bp) * .08; return v * a * (lp - bp) * 2.2; }); }
const timp = (t, m = 43, v = .1, pan = 0) => { const f = hz(m); add(t, 1.6, pan, tt => v * Math.exp(-tt * 2.2) * (Math.sin(TAU * f * tt) + .5 * Math.sin(TAU * f * 1.5 * tt) * Math.exp(-tt * 3) + .3 * Math.sin(TAU * f * 1.99 * tt) * Math.exp(-tt * 4)) + v * .3 * (rnd() * 2 - 1) * Math.exp(-tt * 60)); };
const roll = (t, len, m = 43, v = .04) => { for (let i = 0; i * .055 < len; i++) timp(t + i * .055, m, v * (.4 + .6 * i * .055 / len)); };
const snare = (t, v = .03, pan = .1) => { let hp = 0, p = 0; add(t, .2, pan, tt => { const x = rnd() * 2 - 1; hp = .7 * (hp + x - p); p = x; return v * (hp * Math.exp(-tt * 18) + .4 * Math.sin(TAU * 190 * tt) * Math.exp(-tt * 30)); }); };
const brush = (t, len, v = .012, pan = .2) => { let hp = 0, p = 0; add(t, len, pan, tt => { const x = rnd() * 2 - 1; hp = .6 * (hp + x - p); p = x; return v * hp * Math.sin(Math.PI * Math.min(1, tt / len)) * (.7 + .3 * Math.sin(TAU * 7 * tt)); }); };
const clap = (t, v = .03, pan = 0) => { for (let k = 0; k < 3; k++) { let hp = 0, p = 0; add(t + k * .011, .14, pan + (k - 1) * .1, tt => { const x = rnd() * 2 - 1; hp = .6 * (hp + x - p); p = x; return v * hp * Math.exp(-tt * (k === 2 ? 25 : 70)); }); } };
const bell = (t, m = 79, v = .026, pan = 0) => { const f = hz(m); add(t, 3.2, pan, tt => v * Math.min(1, tt / .002) * (Math.exp(-tt / 1.5) * Math.sin(TAU * f * tt) + .5 * Math.exp(-tt / 1.1) * Math.sin(TAU * f * 2.0 * tt + .3) + .35 * Math.exp(-tt / .8) * Math.sin(TAU * f * 3.01 * tt)
  + .25 * Math.exp(-tt / .5) * Math.sin(TAU * f * 4.16 * tt) + .15 * Math.exp(-tt / .3) * Math.sin(TAU * f * 5.43 * tt))); };
const blip = (t, m = 84, v = .02, pan = 0, len = .08) => { const f = hz(m); let ph = 0; add(t, len * 1.4, pan, tt => { ph = (ph + f / SR) % 1; return v * (ph < .5 ? 1 : -1) * Math.exp(-tt / len * 2.5) * Math.min(1, tt / .002); }); };
const zap = (t, m0, m1, len, v = .016, pan = 0) => { let ph = 0; add(t, len, pan, tt => { const k = tt / len; ph = (ph + hz(m0 + (m1 - m0) * k) / SR) % 1; return v * (ph < .5 ? 1 : -1) * (1 - k) * Math.min(1, tt / .004); }); };
const pop = (t, v = .03, pan = 0) => { snare(t, v * .6, pan); zap(t, 88, 70, .07, v * .5, pan); };    // a bacterium bursting
const wahwah = (t, v = .03) => { mtrumpet(t, 64, .22, v, 0); mtrumpet(t + .28, 62, .5, v, 0); };    // the ✗: a muted "wah-wah"
const yes = (t, v = .026) => { bell(t, 91, v, .2); bell(t + .09, 86, v * .6, -.2); };              // the ✓
function whoosh(t, len, v = .06) { let lp = 0, bp = 0; add(t, len, 0, tt => { const k = tt / len, c = .03 + .3 * k; lp += ((rnd() * 2 - 1) - lp) * c; bp += (lp - bp) * .4; return v * Math.sin(k * Math.PI) * (lp - bp) * 3; }); }
const gliss = (t, ms, step = .07, v = .03) => ms.forEach((m, i) => harpsi(t + i * step, m, v, (i / ms.length) - .5, .8));
const count = (t, n, step, m0 = 79, dm = 1, v = .016) => { for (let i = 0; i < n; i++) blip(t + i * step, m0 + i * dm, v, (i / Math.max(1, n - 1)) - .5); };

// ---------- harmony: G major (and E minor) ----------
const CH = { G: [55, 59, 62, 67], Gmaj7: [55, 59, 62, 66], C: [52, 55, 60, 64], Cmaj7: [52, 55, 59, 64], D: [54, 57, 62, 66], D7: [54, 57, 60, 66],
  Em: [52, 55, 59, 64], Em7: [50, 55, 59, 64], Am: [52, 57, 60, 64], Am7: [55, 57, 60, 64], Bm: [54, 59, 62, 66], B7: [54, 59, 63, 66], F: [53, 57, 60, 65], Cm: [55, 60, 63, 67] };
const ROOT = { G: 43, Gmaj7: 43, C: 36, Cmaj7: 36, D: 38, D7: 38, Em: 40, Em7: 40, Am: 45, Am7: 45, Bm: 35, B7: 35, F: 41, Cm: 36 };
// style: strings v, bass ('one' | 'pulse' | 'walk' | 'march'), harpsichord arp (+ pattern), brush/clap groove
function section(t0, t1, prog, st = {}) {
  let bar = 0;
  for (let t = t0; t < t1 - .25; t += BAR, bar++) {
    const name = prog[bar % prog.length], ch = CH[name], len = Math.min(BAR, t1 - t), r = ROOT[name];
    strings(t, len, ch, st.pad ?? .007);
    for (let b = 0; b < 4; b++) {
      const tb = t + b * BEAT; if (tb >= t1 - .05) break;
      if (st.bass === 'one' && b === 0) bassoon(tb, r, .07, BEAT * 3.2);
      if (st.bass === 'pulse' && b % 2 === 0) bassoon(tb, r, .07, BEAT * 1.5);
      if (st.bass === 'walk') bassoon(tb, r + [0, 4, 7, 9][b], .065, BEAT * .7);
      if (st.bass === 'march') { bassoon(tb, b % 2 ? r + 7 : r, .065, BEAT * .5); if (b % 2 === 0) timp(tb, r + 12 + (b ? 7 : 0) - 12 * (r > 40), .07); snare(tb + BEAT / 2, .018); if (b === 3) for (let k = 0; k < 3; k++) snare(tb + BEAT / 2 + k * BEAT / 6, .012); }
      if (st.groove) { if (b === 1 || b === 3) { snare(tb, st.groove * .5); if (b === 3) clap(tb, st.groove * .5); } brush(tb, BEAT * .45, st.groove * .2); }
      if (st.arp) {
        const pat = st.pat || [0, 2, 1, 3, 2, 1, 3, 2], per = st.eighths === false ? 1 : 2;
        for (let e = 0; e < per; e++) { const i = b * per + e, m = ch[pat[i % pat.length]] + 12 + (st.oct || 0); if (st.skip && hash(i + bar * 16 + t0) < st.skip) continue;
          harpsi(tb + e * BEAT / per, m, (st.arpV ?? .036) * (e ? .8 : 1), ((i % 4) - 1.5) * .25, .9); }
      }
    }
  }
}

// A: 1928, the mould and its halo; the hospital's staph, round after round; 2019, the globe
section(0, Lx(2, 0), ['G', 'Em', 'C', 'D'], { pad: .006, bass: 'pulse', arp: 1, arpV: .034, skip: .3 });
section(Lx(2, 0), Lx(3, -.4), ['Em', 'C', 'Am', 'B7'], { pad: .008, bass: 'walk', groove: .035, arp: 1, arpV: .036 });
section(Lx(3, -.4), A_END, ['Em', 'Cmaj7', 'Am', 'B7'], { pad: .01, bass: 'one', arp: 1, arpV: .026, skip: .45, eighths: false });
// B: the wall and the burst; doubling; a copying slip; three ways to resist
section(A_END, Lx(5, 0), ['G', 'D', 'Em', 'C'], { pad: .007, bass: 'pulse', arp: 1, arpV: .036, skip: .2 });
section(Lx(5, 0), Lx(6, 0), ['G', 'C', 'D', 'G'], { pad: .007, bass: 'walk', groove: .04, arp: 1, arpV: .038 });
section(Lx(6, 0), Lx(7, 0), ['Em', 'Am', 'D', 'G'], { pad: .009, bass: 'one', arp: 1, arpV: .032, skip: .3 });
section(Lx(7, 0), B_END, ['G', 'Em', 'C', 'D'], { pad: .007, bass: 'pulse', groove: .038, arp: 1, arpV: .036, skip: .15 });
// C: the infection and its takeover; wrong vs right picture; the replica plates; 1940 and the permafrost; Darwin; the sieve
section(B_END, Lx(9, 0), ['Em', 'C', 'Am', 'B7'], { pad: .009, bass: 'walk', groove: .035, arp: 1, arpV: .034, skip: .2 });
section(Lx(9, 0), Lx(10, -.5), ['Em', 'Am', 'B7', 'Em'], { pad: .009, bass: 'march', arp: 1, arpV: .03, skip: .35 });
section(Lx(10, -.5), Lx(11, -.6), ['G', 'D', 'C', 'G'], { pad: .007, bass: 'pulse', arp: 1, arpV: .036, skip: .25 });
section(Lx(11, -.6), Lx(12, 0), ['G', 'C', 'Am', 'D'], { pad: .007, bass: 'walk', arp: 1, arpV: .038, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(12, 0), Lx(13, -.6), ['Em', 'C', 'G', 'D'], { pad: .008, bass: 'pulse', groove: .03, arp: 1, arpV: .036, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(13, -.6), Lx(13, 7.4), ['Am', 'Em', 'F', 'B7'], { pad: .01, bass: 'one', arp: 1, arpV: .03, skip: .4 });
section(Lx(13, 7.4), Lx(14, -.6), ['Em7', 'Cmaj7'], { pad: .012 });
section(Lx(14, -.6), Lx(15, -.6), ['G', 'C', 'G', 'D'], { pad: .007, bass: 'pulse', groove: .03, arp: 1, arpV: .036, skip: .2 });
section(Lx(15, -.6), C_END, ['G', 'Em', 'C', 'D'], { pad: .009, bass: 'one', arp: 1, arpV: .03, skip: .35 });
// R1: the recap — a hush, the trumpet's tune
section(C_END, R1_END, ['Gmaj7', 'C', 'Em7', 'D', 'Gmaj7', 'C', 'Em7', 'D'], { pad: .01, bass: 'one' });
// D: counting — the population, the gene pool, 30/60/10, 60 and 40; one in a hundred million; nearly all; generation by generation
section(R1_END, Lx(18, 0), ['G', 'D', 'Em', 'C'], { pad: .007, bass: 'walk', groove: .035, arp: 1, arpV: .036, skip: .15 });
section(Lx(18, 0), Lx(19, 0), ['C', 'G', 'Am', 'D'], { pad: .007, bass: 'pulse', arp: 1, arpV: .036, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(19, 0), Lx(20, -.7), ['G', 'Em', 'C', 'D'], { pad: .007, bass: 'pulse', groove: .03, arp: 1, arpV: .036 });
section(Lx(20, -.7), Lx(21, 0), ['Em', 'Am', 'D', 'G'], { pad: .009, bass: 'one', arp: 1, arpV: .03, skip: .35 });
section(Lx(21, 0), Lx(21, 6.2), ['Em', 'C', 'Am', 'B7'], { pad: .009, bass: 'march', arp: 1, arpV: .03, skip: .3 });
section(Lx(21, 6.2), Lx(22, -.7), ['G', 'C', 'D', 'G'], { pad: .008, bass: 'walk', groove: .04, arp: 1, arpV: .038 });
section(Lx(22, -.7), D_END, ['C', 'D', 'Em', 'G'], { pad: .008, bass: 'pulse', groove: .035, arp: 1, arpV: .036, skip: .15 });
// E: the textbook practical — spread, discs, a night, halos; again and again; the halo's edge creeps in
section(D_END, Lx(24, 0), ['G', 'C', 'D', 'G'], { pad: .007, bass: 'pulse', arp: 1, arpV: .034, skip: .25 });
section(Lx(24, 0), Lx(25, 0), ['Em', 'C', 'G', 'D'], { pad: .007, bass: 'walk', groove: .03, arp: 1, arpV: .036 });
section(Lx(25, 0), E_END, ['Am', 'Em', 'C', 'B7'], { pad: .009, bass: 'one', arp: 1, arpV: .03, skip: .3 });
// F: the sieve each time; the sick room; the farm and the half-used pack; plasmids; the race; the arms race
section(E_END, Lx(26, 4.5), ['G', 'Em'], { pad: .008, bass: 'one', arp: 1, arpV: .03, skip: .3 });
section(Lx(26, 4.5), Lx(27, -.6), ['Em', 'Am', 'Em', 'B7'], { pad: .011, bass: 'one', arp: 1, arpV: .026, skip: .5, eighths: false });
section(Lx(27, -.6), Lx(28, -.6), ['Em', 'C', 'D', 'B7'], { pad: .008, bass: 'walk', groove: .035, arp: 1, arpV: .034, skip: .2 });
section(Lx(28, -.6), Lx(29, -.6), ['Am', 'Em', 'Am', 'B7'], { pad: .008, bass: 'walk', arp: 1, arpV: .032, skip: .3, pat: [0, 3, 1, 3, 2, 3, 1, 3] });
section(Lx(29, -.6), Lx(30, -.6), ['G', 'C', 'G', 'D'], { pad: .007, bass: 'pulse', groove: .045, arp: 1, arpV: .038 });
section(Lx(30, -.6), Lx(30, 6.4), ['Em', 'C', 'D', 'B7'], { pad: .009, bass: 'march', arp: 1, arpV: .032, skip: .2 });
section(Lx(30, 6.4), F_END, ['Am', 'Em', 'Cmaj7', 'B7'], { pad: .01, bass: 'one', arp: 1, arpV: .026, skip: .45, eighths: false });
// R2: the second recap, the tune again
section(F_END, R2_END, ['Gmaj7', 'C', 'Em7', 'D', 'Gmaj7'], { pad: .01, bass: 'one', arp: 1, arpV: .02, skip: .6 });
// G: Pip's room at evening; the tune comes back and is sieved down to one note
section(R2_END, DUR - 3.2, ['G', 'C', 'Em', 'D'], { pad: .008, bass: 'pulse', groove: .03, arp: 1, arpV: .034, skip: .2 });
strings(DUR - 3.2, 2.6, CH.Gmaj7, .011); gliss(DUR - 3.2, [55, 59, 62, 67, 71], .05, .03); bassoon(DUR - 3.2, 43, .07, 2.4);

// ---------- the recap tune: its last chord is sieved down to one voice ----------
const TUNE = [[0, 67, 1], [1, 71, .5], [1.5, 74, .5], [2, 72, 1], [3, 71, .5], [3.5, 74, 1.8]];
const tune = (t, v = .045) => { TUNE.forEach(([b, m, d]) => mtrumpet(t + b * BEAT, m, d * BEAT * .95, v)); mtrumpet(t + 3.5 * BEAT + .05, 71, .5 * BEAT, v * .7, -.35); mtrumpet(t + 3.5 * BEAT + .1, 67, .5 * BEAT, v * .6, .4); };
tune(Lx(16, 1.0)); tune(Lx(16, 8.0), .038);
tune(Lx(31, .5)); tune(Lx(31, 6.6), .036);
tune(Lx(32, 13.9), .044);

// ---------- stingers on the picture ----------
// A
count(Lx(1, 2.2), 6, .3, 72, 2, .012); bell(Lx(1, 4.8), 79, .026); gliss(Lx(1, 7.3), [74, 79, 83, 86, 91], .08, .022);
for (const r of [.9, 3.6, 6.1, 8.6]) { zap(Lx(2, r + .6), 96, 84, .25, .012); for (let i = 0; i < 3; i++) pop(Lx(2, r + 1.2) + i * .14, .022, (i - 1) * .4); }
for (let i = 0; i < 4; i++) bell(Lx(3, 5.0 + i * 1.3), [76, 79, 74, 71][i], .012, (i - 1.5) * .3);
whoosh(Lx(3, 9.6), 1.0, .03); bell(Lx(3, 10.4), 71, .02); harpsi(Lx(3, 11.6), 71, .03); harpsi(Lx(3, 11.9), 74, .03); harpsi(Lx(3, 12.2), 78, .035);   // a question
// B
count(Lx(4, 5.2), 8, .18, 76, 1, .012); zap(Lx(4, 6.8), 72, 60, .4, .014); roll(Lx(4, 9.2), 1.0, 43, .05);
timp(Lx(4, 10.2), 43, .1); pop(Lx(4, 10.2), .05); clap(Lx(4, 10.25), .04);
for (let g = 1; g <= 6; g++) blip(Lx(5, 1.3 + (g - 1) * .85), 76 + g * 2, .018, (g - 3.5) * .2);
whoosh(Lx(5, 6.8), 2.0, .035); for (let i = 0; i < 8; i++) blip(Lx(5, 7.2) + i * .16, 88 + (i % 3) * 2, .008, hash(i) - .5);
bell(Lx(6, 3.4), 86, .028); whoosh(Lx(6, 5.0), 1.4, .035); bell(Lx(7, -1.0), 84, .02);
clap(Lx(7, 3.0), .035); zap(Lx(7, 3.4), 84, 70, .3, .012);                                            // the enzyme snips it
for (let i = 0; i < 4; i++) { zap(Lx(7, 5.2 + i * .35), 70, 82, .16, .01, .3); }                      // the pump
zap(Lx(7, 7.8), 64, 80, .22, .014); timp(Lx(7, 7.8), 50, .04);                                         // bounces off the reshaped target
// C
whoosh(Lx(8, 5.2), 3.4, .04); for (let i = 0; i < 16; i++) pop(Lx(8, 5.4) + i * .2, .014, (i / 16) * 1.6 - .8); bell(Lx(8, 9.7), 71, .03);
for (let g = 0; g < 8; g++) blip(Lx(9, .9 + g * .95), 64 + g * 2, .016, 0);
for (let j = 0; j < 6; j++) zap(Lx(9, 10.0 + j * .12), 70, 84, .14, .008, (j - 2.5) * .25); wahwah(Lx(9, 10.8));
blip(Lx(10, .2), 79, .016); wahwah(Lx(10, 2.4), .026); whoosh(Lx(10, 5.4), 2.0, .03); for (let i = 0; i < 10; i++) pop(Lx(10, 6.0) + i * .14, .012, (i / 10) - .5); yes(Lx(10, 8.3));
for (let i = 0; i < 16; i++) blip(Lx(11, .8) + i * .05, 79 + (i % 4) * 3, .008, (i / 16) - .5);
for (const s of [2.9, 4.6, 6.1, 7.6]) { timp(Lx(11, s + .5), 50, .04); blip(Lx(11, s + .6), 86, .012); }
count(Lx(12, .3), 6, .2, 74, 2, .014); for (let p = 1; p <= 3; p++) bell(Lx(12, 2.0 + p * .25), 76 + p * 3, .016, (p - 2) * .4);
blip(Lx(12, 7.0), 81, .016); for (let i = 0; i < 6; i++) blip(Lx(12, 9.0) + i * .13, 81 + i, .01); yes(Lx(12, 10.4));
for (let d = 0; d < 4; d++) blip(Lx(13, 2.6 + d * .25), 88 - d * 2, .012); clap(Lx(13, 4.8), .035); zap(Lx(13, 5.2), 80, 66, .3, .012);
whoosh(Lx(13, 7.3), .8, .04); for (let i = 0; i < 5; i++) bell(Lx(13, 8.2 + i * .45), [83, 86, 79, 88, 91][i], .012, (i - 2) * .3); bell(Lx(13, 10.2), 91, .026);
count(Lx(14, 3.0), 8, .17, 72, 1, .01); zap(Lx(14, 4.2), 72, 60, .4, .01); count(Lx(14, 5.0), 5, .2, 76, 3, .01);
bell(Lx(14, 6.6), 83, .022); for (let i = 0; i < 10; i++) blip(Lx(14, 8.2) + i * .12, 96 - (i % 3) * 3, .006, hash(i + 9) - .5);
for (let i = 0; i < 8; i++) pop(Lx(14, 8.6) + i * .12, .012, (i / 8) - .5); gliss(Lx(14, 9.9), [67, 71, 74, 79], .1, .022);
brush(Lx(15, 4.2), 2.0, .03); for (let i = 0; i < 6; i++) zap(Lx(15, 4.8) + i * .1, 76, 60, .2, .008, (i / 6) - .5);
brush(Lx(15, 8.6), 1.8, .03); for (let i = 0; i < 6; i++) zap(Lx(15, 9.1) + i * .1, 76, 60, .2, .008, (i / 6) - .5); bell(Lx(15, 10.4), 79, .02);
// R1
clap(Lx(16, 1.3), .03); clap(Lx(16, 1.45), .025); brush(Lx(16, 6.4), 1.4, .025); for (let i = 0; i < 5; i++) zap(Lx(16, 6.8) + i * .12, 74, 60, .2, .007);
wahwah(Lx(16, 11.2), .024); yes(Lx(16, 13.1));
// D
count(Lx(17, .5), 8, .14, 72, 1, .01); bell(Lx(17, 3.6), 79, .02); count(Lx(17, 7.9), 12, .2, 76, 1, .009);
for (const [o, m] of [[7.9, 76], [9.9, 79], [11.9, 83]]) count(Lx(18, o), 5, .06, m, 0, .01);
count(Lx(19, 1.8), 12, .23, 72, 1, .01); count(Lx(19, 5.0), 6, .17, 64, 1, .01); bell(Lx(19, 6.0), 79, .02); bell(Lx(19, 8.3), 74, .02);
bell(Lx(20, 4.0), 86, .024); blip(Lx(20, 6.4), 79, .016); bell(Lx(20, 7.0), 91, .02);
whoosh(Lx(21, .4), 3.4, .04); for (let i = 0; i < 14; i++) pop(Lx(21, 1.4) + i * .16, .012, (i / 14) * 1.4 - .7); bell(Lx(21, 4.2), 79, .022);
count(Lx(21, 6.4), 10, .3, 72, 1, .009); gliss(Lx(21, 10.1), [67, 69, 71, 72, 74, 76, 78, 79, 83, 86], .3, .02);
count(Lx(22, .5), 5, .45, 74, 2, .014); clap(Lx(22, 5.4), .025); count(Lx(22, 5.9), 6, .15, 84, -1, .008); zap(Lx(22, 7.3), 67, 86, 1.0, .01);
for (let i = 0; i < 5; i++) bell(Lx(22, 9.4 + i * .3), 74 + i * 2, .014, (i - 2) * .3);
// E
blip(Lx(23, .4), 76, .016); brush(Lx(23, 3.1), 2.2, .022); for (let j = 0; j < 4; j++) blip(Lx(23, 5.7 + j * .5), 81 + j * 2, .014, (j - 1.5) * .3);
bell(Lx(23, 8.3), 67, .016); for (let j = 0; j < 4; j++) bell(Lx(23, 9.7 + j * .15), [79, 83, 86, 91][j], .012, (j - 1.5) * .3); bell(Lx(23, 12.0), 86, .018);
blip(Lx(24, 1.4), 84, .014); for (const o of [3.6, 5.0, 6.4]) { timp(Lx(24, o), 55, .03); blip(Lx(24, o + .1), 79, .012); }
for (let i = 0; i < 4; i++) bell(Lx(24, 8.6 + i * .35), 91 - i * 4, .014, (i - 1.5) * .3);
whoosh(Lx(25, .2), 1.1, .035); for (let i = 0; i < 6; i++) blip(Lx(25, 1.6 + i * .5), 64 + i, .01); whoosh(Lx(25, 4.6), .8, .03);
count(Lx(25, 5.6), 4, .6, 76, 4, .016);
// F
brush(Lx(26, 1.8), 1.4, .03); for (let i = 0; i < 8; i++) zap(Lx(26, 2.3) + i * .08, 76, 60, .2, .007, (i / 8) - .5);
for (let v = 0; v < 3; v++) zap(Lx(26, 4.8 + v * .3), 60, 66, .2, .01); whoosh(Lx(26, 7.2), 1.3, .03); wahwah(Lx(26, 8.4), .026);
blip(Lx(26, 9.2), 79, .014); for (let i = 0; i < 12; i++) pop(Lx(26, 9.9) + i * .14, .011, (i / 12) - .5);
brush(Lx(27, .9), 2.8, .02); count(Lx(27, 1.2), 12, .2, 84, 0, .006); blip(Lx(27, 4.2), 76, .014); zap(Lx(27, 6.9), 72, 60, .6, .01);
for (const s of [7.9, 8.9]) { brush(Lx(27, s), 1.3, .025); for (let i = 0; i < 4; i++) pop(Lx(27, s + .5) + i * .1, .01, (i - 1.5) * .3); }
bell(Lx(28, 2.5), 86, .022); zap(Lx(28, 4.5), 64, 76, .5, .01); zap(Lx(28, 5.0), 79, 86, .8, .008); bell(Lx(28, 5.8), 83, .02);
zap(Lx(28, 6.6), 64, 76, .4, .01); zap(Lx(28, 7.0), 79, 86, 1.0, .008); bell(Lx(28, 8.0), 79, .02); bell(Lx(28, 8.4), 91, .018);
for (let i = 0; i < 8; i++) blip(Lx(28, 9.9 + i * .18), 79 + i * 2, .01, (i / 8) - .5);
count(Lx(29, 2.8), 15, .27, 84, 0, .008); count(Lx(29, 3.0), 7, .58, 67, 0, .01); zap(Lx(29, 4.8), 79, 74, 2.0, .005);
for (let i = 0; i < 10; i++) blip(Lx(29, 10.8) + i * .1, 96 - (i % 3) * 4, .006, hash(i) - .5); for (let i = 0; i < 12; i++) pop(Lx(29, 11.6) + i * .04, .01, (i / 12) - .5);
zap(Lx(29, 12.2), 67, 86, .8, .01);
for (let i = 0; i < 3; i++) { zap(Lx(30, .7 + [0, 1.9, 4.0][i]), 67, 79, .4, .012); timp(Lx(30, 1.4 + [0, 2.0, 4.0][i]), 43 + i * 2, .07); clap(Lx(30, 1.45 + [0, 2.0, 4.0][i]), .03); }
whoosh(Lx(30, 6.6), .8, .03); [4, 3, 3, 2, 1, 0, 0].forEach((n, d) => { for (let j = 0; j < n; j++) blip(Lx(30, 7.2 + d * .5) + j * .12, 79 - d, .01, (d / 6) - .5); if (!n) blip(Lx(30, 7.2 + d * .5), 55, .01); });
// R2
blip(Lx(31, -.3), 76, .014); clap(Lx(31, 3.9), .028); clap(Lx(31, 4.05), .022); brush(Lx(31, 5.6), 1.4, .025);
count(Lx(31, 7.2), 8, .25, 74, 2, .008); zap(Lx(31, 9.9), 72, 60, 1.2, .008); bell(Lx(31, 11.3), 79, .022);
// G
blip(Lx(32, 5.0), 84, .012); blip(Lx(32, 6.0), 88, .012); bell(Lx(32, 7.5), 86, .016); brush(Lx(32, 10.0), 1.2, .016);
zap(Lx(32, 12.5), 76, 64, .25, .01); bell(Lx(32, 13.0), 91, .018); bell(Lx(32, 13.12), 86, .014);
gliss(DUR - 2.5, [83, 79, 74, 71, 67], .1, .024); bell(DUR - 1.4, 79, .016);                       // iris out

// ---------- reverb, ducking under the voice, breathing up in the gaps ----------
function verb(x, off) {
  const out = new Float32Array(N), combs = [1201, 1291, 1372, 1453].map(d => ({ d: d + off, b: new Float32Array(d + off), i: 0, s: 0 }));
  for (let n = 0; n < N; n++) { let y = 0; for (const c of combs) { const v = c.b[c.i]; c.s = v * .65 + c.s * .35; c.b[c.i] = x[n] + c.s * .83; c.i = (c.i + 1) % c.d; y += v; } out[n] = y / 4; }
  for (const d of [589 + off, 467 + off]) { const bf = new Float32Array(d); let i = 0; for (let n = 0; n < N; n++) { const v = bf[i], u = out[n] + v * .5; bf[i] = u; out[n] = v - u * .5; i = (i + 1) % d; } }
  return out;
}
function readWav(p) { const b = readFileSync(p); let o = 12, data; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'data') { data = b.subarray(o + 8, o + 8 + n); break; } o += 8 + n; } const s = new Float32Array(data.length / 2); for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768; return s; }
const vo = readWav('assets/antibiotic_vo.wav');
const vl = verb(Lc, 0), vr = verb(Rc, 29);
let voE = 0, duck = 0, peak = 0;
for (let n = 0; n < N; n++) {
  const a = Math.abs(vo[n] || 0); voE = a > voE ? voE + (a - voE) * .01 : voE * .99985;
  const target = Math.min(1, voE * 12); duck += (target - duck) * (target > duck ? .0008 : .00003);
  const t = n / SR, fade = Math.min(1, t / 1.0) * Math.min(1, (DUR - t) / 1.0), g = fade * (1 - .5 * duck);
  Lc[n] = (Lc[n] + vl[n] * .28) * g; Rc[n] = (Rc[n] + vr[n] * .28) * g; peak = Math.max(peak, Math.abs(Lc[n]), Math.abs(Rc[n]));
}
function writeWav(path, l, r, gain) {
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let n = 0; n < N; n++) { buf.writeInt16LE(Math.round(Math.tanh(l(n) * gain) * 32767), 44 + n * 4); buf.writeInt16LE(Math.round(Math.tanh(r(n) * gain) * 32767), 46 + n * 4); }
  writeFileSync(path, buf);
}
const MUSIC = .14 / peak;
writeWav('assets/antibiotic_bgm.wav', n => Lc[n], n => Rc[n], MUSIC);
writeWav('assets/antibiotic_mix.wav', n => Lc[n] * MUSIC + (vo[n] || 0) * 1.05, n => Rc[n] * MUSIC + (vo[n] || 0) * 1.05, 1);
spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'assets/antibiotic_mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', 'assets/antibiotic_mix_n.wav'], { stdio: 'inherit' });
renameSync('assets/antibiotic_mix_n.wav', 'assets/antibiotic_mix.wav');
console.log('wrote assets/antibiotic_bgm.wav and assets/antibiotic_mix.wav');
