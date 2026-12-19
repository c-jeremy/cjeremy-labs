// audio/music_atp.mjs: the score for "Pip讲ATP与酶" (src/scenes/atp.js), synthesised from scratch.
//   node tools/make.mjs atp vo && node tools/make.mjs atp music   → assets/atp_bgm.wav and assets/atp_mix.wav
// Its own palette (not mRNA's kalimba/glock, meiosis's e-piano/marimba/harp/flute, tca's vibraphone/guitar/music box,
// nor amnesia's felt piano/glass harmonica): a steel pan for the arpeggios (ATP is small change, and it rings), a soft
// harmonium pad, a round sub bass, a cajón kit with a shaker, FM coin bells for every ATP made or paid, a bubble "pop"
// for the foam, a vinyl crackle and a wow-and-flutter wobble for the sepia time-lapse, and an ocarina that carries the
// recap motif. B♭ major, 90 bpm = PROJECT.bpm. Each section follows a voice line (times read from videos/atp.json, like
// the scenes' L(i, d)); the music ducks under the voice and breathes up in the long pauses between sections.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MAN = JSON.parse(readFileSync('videos/atp.json', 'utf8')), ST = MAN.voice.starts, Lx = (i, d = 0) => ST[i - 1] + d;
const SR = 44100, DUR = MAN.duration, N = Math.round(SR * DUR), BEAT = 60 / MAN.bpm, BAR = 4 * BEAT, TAU = Math.PI * 2;
const Lc = new Float32Array(N), Rc = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 31; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
let WOW = null;                                                    // when set, (t) → pitch factor: the sepia wobble
function add(t, len, pan, fn) {
  const i0 = Math.floor(t * SR), n = Math.floor(len * SR), gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const v = fn(i / SR); Lc[i0 + i] += v * gl; Rc[i0 + i] += v * gr; }
}
const env = (tt, a, d) => (tt < a ? tt / a : Math.exp(-(tt - a) / d));
const wf = t => (WOW ? WOW(t) : 1);

// ---------- instruments ----------
function pan_(t, m, v = .05, pan = 0) {                            // steel pan: inharmonic partials, a quick pitch blip at the strike
  const f = hz(m) * wf(t), P = [[1, 1, .9], [2, .5, .5], [3.01, .22, .3], [4.2, .12, .18], [5.4, .06, .12]];
  add(t, 1.6, pan, tt => { const blip = 1 + .012 * Math.exp(-tt * 60); let s = 0;
    for (const [r, a, d] of P) s += a * Math.sin(TAU * f * r * blip * tt) * Math.exp(-tt / d);
    return v * s * Math.min(1, tt / .003); });
}
const harmonium = (t, len, ms, v = .02) => ms.forEach((m, j) => { for (const det of [-.07, .07]) { const f = hz(m + det) * wf(t), ph = rnd();
  add(t, len + 1.0, (j / (ms.length - 1 || 1)) * 1.2 - .6, tt => { const a = Math.min(1, tt / .5) * (tt > len ? Math.exp(-(tt - len) / .4) : 1), x = (f * tt + ph) % 1;
    const reed = (x < .3 ? 1 : -.43) * .55 + Math.sin(TAU * x) * .45;                    // a pulse wave, softened
    return v * a * reed * (1 + .08 * Math.sin(TAU * 4.6 * tt)); }); } });
const bass = (t, m, v = .12, len = BEAT * 1.8) => { const f = hz(m) * wf(t); add(t, len + .3, 0, tt => { const e = Math.min(1, tt / .015) * Math.exp(-tt / 1.2) * (tt > len ? Math.exp(-(tt - len) / .08) : 1);
  return v * e * Math.tanh(1.8 * (Math.sin(TAU * f * tt) + .2 * Math.sin(TAU * 2 * f * tt))); }); };
const cajon = (t, v = .14) => add(t, .4, 0, tt => v * (Math.sin(TAU * (62 + 50 * Math.exp(-tt * 25)) * tt) * Math.exp(-tt * 9)));
const slap = (t, v = .05, pan = .15) => { let lp = 0; add(t, .16, pan, tt => { lp += ((rnd() * 2 - 1) - lp) * .55; return v * (lp + .4 * Math.sin(TAU * 330 * tt)) * Math.exp(-tt * 28); }); };
const shaker = (t, v = .02, pan = -.3) => { let hp = 0, p = 0; add(t, .1, pan, tt => { const x = rnd() * 2 - 1; hp = x - p; p = x; return v * hp * env(tt, .01, .03); }); };
const coin = (t, m = 96, v = .04, pan = 0) => { const f = hz(m); add(t, 1.4, pan, tt => v * env(tt, .001, .35) * (Math.sin(TAU * f * tt + 2.2 * Math.exp(-tt * 6) * Math.sin(TAU * f * 2.76 * tt)) + .4 * Math.sin(TAU * f * 1.5 * tt) * Math.exp(-tt * 9))); };
const pop = (t, v = .06, f0 = 900, pan = 0) => add(t, .12, pan, tt => v * Math.sin(TAU * (f0 * Math.exp(-tt * 14)) * tt) * Math.exp(-tt * 30));
const tick = (t, v = .03) => add(t, .03, .3, tt => v * Math.sin(TAU * 3200 * tt) * Math.exp(-tt * 200));
function crackle(t0, len, v = .03) { for (let i = 0; i < len * 22; i++) { const t = t0 + rnd() * len; add(t, .01, rnd() * 1.4 - .7, tt => v * (rnd() * 2 - 1) * Math.exp(-tt * 600)); }
  let lp = 0; add(t0, len, 0, tt => { lp += ((rnd() * 2 - 1) - lp) * .02; return v * .5 * lp * Math.min(1, tt / .2, (len - tt) / .2); }); }
function ocarina(t, m, len, v = .05, pan = -.1) { const f = hz(m); let lp = 0;
  add(t, len + .3, pan, tt => { const a = Math.min(1, tt / .06) * (tt > len ? Math.exp(-(tt - len) / .12) : 1), vib = 1 + .005 * Math.sin(TAU * 5.6 * tt) * Math.min(1, tt / .35);
    lp += ((rnd() * 2 - 1) - lp) * .06; return v * a * (Math.sin(TAU * f * vib * tt) + .06 * Math.sin(TAU * 3 * f * vib * tt) + .12 * lp); }); }
function whoosh(t, len, v = .07) { let lp = 0, bp = 0; add(t, len, 0, tt => { const k = tt / len, c = .03 + .3 * k; lp += ((rnd() * 2 - 1) - lp) * c; bp += (lp - bp) * .4; return v * Math.sin(k * Math.PI) * (lp - bp) * 3; }); }
const slide = (t, m0, m1, len, v = .04) => { let ph = 0; add(t, len + .1, 0, tt => { const k = Math.min(1, tt / len), f = hz(m0 + (m1 - m0) * k); ph += f / SR; return v * Math.sin(TAU * ph) * Math.min(1, tt / .02) * (tt > len ? Math.exp(-(tt - len) / .05) : 1); }); };
const gliss = (t, ms, step = .06, v = .04) => ms.forEach((m, i) => pan_(t + i * step, m, v, (i / ms.length) - .5));
const thud = (t, v = .16) => add(t, .5, 0, tt => v * Math.sin(TAU * (48 + 70 * Math.exp(-tt * 16)) * tt) * Math.exp(-tt * 6));

// ---------- harmony: B♭ major ----------
const CH = { Bb: [58, 62, 65, 70], Bbmaj7: [58, 62, 65, 69], Eb: [51, 58, 63, 67], Ebmaj7: [51, 58, 62, 67], F: [53, 60, 65, 69], Fsus: [53, 60, 65, 70],
  Gm: [55, 62, 67, 70], Gm7: [55, 62, 65, 70], Cm7: [48, 58, 63, 67], Dm: [50, 57, 62, 65], Dm7: [50, 57, 60, 65], Ab: [56, 60, 63, 68], D7: [50, 57, 60, 66] };
const ROOT = { Bb: 34, Bbmaj7: 34, Eb: 39, Ebmaj7: 39, F: 41, Fsus: 41, Gm: 43, Gm7: 43, Cm7: 36, Dm: 38, Dm7: 38, Ab: 44, D7: 38 };
// style: harmonium v, bass ('one' | 'pulse' | 'walk'), steel-pan arp + pattern, cajón groove, shaker
function section(t0, t1, prog, st = {}) {
  let bar = 0;
  for (let t = t0; t < t1 - .25; t += BAR, bar++) {
    const name = prog[bar % prog.length], ch = CH[name], len = Math.min(BAR, t1 - t), r = ROOT[name];
    harmonium(t, len, ch, st.pad ?? .018);
    for (let b = 0; b < 4; b++) {
      const tb = t + b * BEAT; if (tb >= t1 - .05) break;
      if (st.bass === 'one' && b === 0) bass(tb, r, .11, BEAT * 3.5);
      if (st.bass === 'pulse' && b % 2 === 0) bass(tb, r, .1);
      if (st.bass === 'walk') bass(tb, r + [0, 4, 7, 9][b], .09, BEAT * .9);
      if (st.caj) { if (b === 0 || b === 2) cajon(tb, st.caj); if (b === 1 || b === 3) slap(tb, st.caj * .4); if (b === 3) cajon(tb + BEAT * .5, st.caj * .6); }
      if (st.shk) { shaker(tb + BEAT / 2, st.shk); if (st.sixteenth) { shaker(tb + BEAT / 4, st.shk * .5); shaker(tb + BEAT * .75, st.shk * .5); } }
      if (st.arp) {
        const pat = st.pat || [0, 2, 1, 3, 2, 1, 3, 2], per = st.sixteenth ? 4 : 2;
        for (let e = 0; e < per; e++) { const i = b * per + e, m = ch[pat[i % pat.length]] + 12 + (st.oct || 0); if (st.skip && hash(i + bar * 16 + t0) < st.skip) continue;
          pan_(tb + e * BEAT / per, m, (st.arpV ?? .045) * (e ? .8 : 1), ((i % 4) - 1.5) * .25); }
      }
    }
  }
}
const MOTIF = [[0, 70, .5], [.5, 72, .5], [1, 74, 1], [2, 77, .75], [2.75, 74, .25], [3, 72, 1], [4, 70, 1.6]];   // the cycle's tune, in beats
const motif = (t, tr = 0, v = .045) => MOTIF.forEach(([b, m, d]) => ocarina(t + b * BEAT, m + tr, d * BEAT * .95, v));

// A: breakfast, the egg; a day of rain; the galaxy
section(0, Lx(2, 0), ['Bb', 'Gm7', 'Eb', 'F'], { pad: .018, bass: 'one', arp: 1, arpV: .035, skip: .4 });
section(Lx(2, 0), Lx(3, 0), ['Eb', 'F', 'Dm7', 'Gm'], { pad: .02, bass: 'pulse', shk: .015, arp: 1, arpV: .04 });
section(Lx(3, 0), Lx(4, -1.5), ['Ebmaj7', 'F', 'Gm', 'Bbmaj7'], { pad: .024, bass: 'one', arp: 1, arpV: .03, oct: 12, skip: .3 });
// B: the molecule (curious), the spring, the pump (a groove), the currency
section(Lx(4, -1.5), Lx(5, 0), ['Gm', 'Eb', 'Bb', 'F'], { pad: .018, bass: 'pulse', shk: .015, arp: 1, arpV: .04, skip: .2 });
section(Lx(5, 0), Lx(6, 0), ['Cm7', 'F', 'Bb', 'Gm7'], { pad: .02, bass: 'one', arp: 1, arpV: .035, skip: .45 });
section(Lx(6, 0), Lx(7, 0), ['Bb', 'Eb', 'Gm', 'F'], { pad: .018, bass: 'walk', caj: .1, shk: .018, arp: 1, arpV: .045, sixteenth: true, skip: .35 });
section(Lx(7, 0), Lx(8, -1.55), ['Eb', 'F', 'Bb', 'Bb'], { pad: .018, bass: 'pulse', caj: .09, shk: .02, arp: 1, arpV: .045 });
// C: the cycle. A steady groove; the sprint and the flop; the backpack; the rotor; the glucose and the warmth
const C1 = [[Lx(8, -1.55), Lx(9, 0), ['Gm', 'Dm7', 'Eb', 'F'], { bass: 'pulse', shk: .016, arp: 1, arpV: .04 }],
  [Lx(9, 0), Lx(9, 6.4), ['Bb', 'F', 'Gm', 'Eb'], { bass: 'pulse', caj: .08, shk: .018, arp: 1, arpV: .04 }],
  [Lx(9, 6.4), Lx(9, 9.3), ['Bb', 'F'], { bass: 'walk', caj: .11, shk: .025, arp: 1, arpV: .05, sixteenth: true }],
  [Lx(10, 0), Lx(11, 0), ['Cm7', 'Gm', 'Ab', 'F'], { bass: 'one', arp: 1, arpV: .03, skip: .5 }],
  [Lx(11, 0), Lx(12, 0), ['Bb', 'Eb', 'F', 'Gm'], { bass: 'walk', caj: .09, shk: .02, arp: 1, arpV: .045, sixteenth: true, skip: .25 }],
  [Lx(12, 0), Lx(13, -1.5), ['Ebmaj7', 'Dm7', 'Cm7', 'F'], { bass: 'one', arp: 1, arpV: .035, skip: .35 }]];
C1.forEach(([a, b, p, s]) => section(a, b, p, { pad: .019, ...s }));
// R1: the recap — the ocarina over a hush
section(Lx(13, -1.5), Lx(14, -1.45), ['Bbmaj7', 'Eb', 'Gm7', 'F'], { pad: .022, bass: 'one' });
// D: the bench — playful; the sepia wait; the snap; the foam
section(Lx(14, -1.45), Lx(15, 0), ['Bb', 'Gm', 'Cm7', 'F'], { pad: .018, bass: 'pulse', shk: .016, arp: 1, arpV: .04 });
section(Lx(15, 0), Lx(15, 3.9), ['Gm', 'D7'], { pad: .018, bass: 'one', arp: 1, arpV: .035 });
// (Lx(15, 3.9)–Lx(15, 10.0), the sepia wait, is scored below on a warped record)
section(Lx(15, 10.0), Lx(16, 0), ['Bb', 'F'], { pad: .018, bass: 'pulse', shk: .018, arp: 1, arpV: .04 });
section(Lx(16, 0), Lx(17, -1.5), ['Eb', 'F', 'Bb', 'Gm', 'Eb', 'F', 'Bb', 'Bb'], { pad: .018, bass: 'walk', caj: .1, shk: .02, arp: 1, arpV: .045, sixteenth: true, skip: .3 });
// E: specificity — careful, picky, then pleased
section(Lx(17, -1.5), Lx(18, 0), ['Gm7', 'Cm7', 'F', 'Bb'], { pad: .018, bass: 'pulse', shk: .015, arp: 1, arpV: .04, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(18, 0), Lx(19, 0), ['Eb', 'Bb', 'Cm7', 'F', 'Gm', 'Dm7', 'Ab', 'F'], { pad: .019, bass: 'pulse', shk: .015, arp: 1, arpV: .04 });
section(Lx(19, 0), Lx(20, -1.5), ['Gm', 'Eb', 'Cm7', 'D7', 'Gm', 'Eb', 'F', 'Bb'], { pad: .019, bass: 'walk', caj: .08, shk: .018, arp: 1, arpV: .04 });
// F: the gut — bright acid, then the heat, then the right warmth
section(Lx(20, -1.5), Lx(20, 6.3), ['Bb', 'F', 'Gm', 'Eb'], { pad: .018, bass: 'pulse', caj: .09, shk: .02, arp: 1, arpV: .045 });
section(Lx(20, 6.3), Lx(20, 10.2), ['Ab', 'D7'], { pad: .022, bass: 'one' });
section(Lx(20, 10.2), Lx(21, -1.5), ['Ebmaj7', 'F'], { pad: .02, bass: 'one', arp: 1, arpV: .03, skip: .4 });
// R2: the second recap, the motif again
section(Lx(21, -1.5), Lx(22, -1.5), ['Bbmaj7', 'Eb', 'Gm7', 'F', 'Bbmaj7', 'Eb', 'Cm7', 'F'], { pad: .022, bass: 'one', arp: 1, arpV: .025, skip: .6 });
// G: home, golden, the motif comes back and lands
section(Lx(22, -1.5), DUR - 3.4, ['Bb', 'Eb', 'Gm', 'F'], { pad: .02, bass: 'pulse', shk: .014, arp: 1, arpV: .04 });
harmonium(DUR - 3.4, 2.8, CH.Bbmaj7, .024); pan_(DUR - 3.4, 70, .05, -.2); pan_(DUR - 3.37, 74, .04, .2); pan_(DUR - 3.34, 77, .035, 0); bass(DUR - 3.4, 34, .1, 2.8);

// ---------- the recap motif, at the two "回顾一下" and at the ending ----------
motif(Lx(13, 1.0), 0, .042); motif(Lx(13, 8.6), 0, .036);
motif(Lx(21, 1.2), 0, .042); motif(Lx(21, 8.4), 0, .036);
motif(Lx(22, 8.6), 0, .045);

// ---------- stingers on the picture ----------
gliss(.2, [70, 74, 77, 82], .09, .04);                                                              // iris in
pan_(Lx(1, 1.0), 70, .04); pan_(Lx(1, 1.25), 74, .035); thud(Lx(1, 1.6), .07);                      // the egg rolls into the pan
for (let i = 0; i < 10; i++) coin(Lx(1, 1.7) + i * .22, 94 + (i % 3) * 2, .012, (i % 5 - 2) * .3);  // the little heap grows
pan_(Lx(1, 5.9), 82, .04); pan_(Lx(1, 6.1), 86, .035);                                              // wow: same weight
for (const [k, tt] of [[0, 7.5], [1, 8.4], [2, 9.4]]) pan_(Lx(1, tt), [74, 77, 82][k], .035);       // heart, breath, thought
for (let i = 0; i < 40; i++) coin(Lx(2, 1.3) + i * .07, 92 + (i % 5) * 2, .01, (hash(i) - .5) * 1.4);  // the rain
whoosh(Lx(2, 3.3), 1.0, .05); thud(Lx(2, 3.6), .1); pan_(Lx(2, 3.65), 70, .045);                   // the scale levels
slide(Lx(2, 6.3), 70, 67, .4, .025); slide(Lx(2, 6.8), 72, 66, .5, .025);                           // ?
gliss(Lx(3, 1.4), [65, 70, 74, 77, 82, 86, 89], .32, .028);                                         // the galaxy rises
for (let i = 0; i < 24; i++) coin(Lx(3, 6.8) + i * .06, 96 + (i % 4) * 3, .012, (hash(i + 9) - .5) * 1.6);   // every star a swarm
whoosh(Lx(4, -1.8), .9, .07);
for (const [k, tt] of [[0, 1.8], [1, 3.0], [2, 4.6], [3, 5.0], [4, 5.4]]) pan_(Lx(4, tt), [58, 62, 65, 69, 72][k] + 12, .045);   // built piece by piece
for (let i = 0; i < 3; i++) tick(Lx(4, 7.6) + i * .4, .04);                                         // − − −
for (let i = 0; i < 6; i++) slap(Lx(4, 9.6) + i * .1, .02);                                         // jostle
pan_(Lx(5, .3), 77, .03); pan_(Lx(5, 1.0), 77, .03);
thud(Lx(5, 1.5), .12); coin(Lx(5, 1.5), 98, .05); coin(Lx(5, 1.55), 101, .04);                     // snap!
for (let i = 0; i < 8; i++) coin(Lx(5, 4.9) + i * .3, 89 + (i % 4) * 3, .015, (i % 3 - 1) * .6);   // energy blooms
slide(Lx(5, 8.6), 58, 82, .28, .04); pan_(Lx(5, 8.9), 82, .04);                                     // the spring lets go
whoosh(Lx(6, -.2), 1.2, .05);
cajon(Lx(6, 5.0), .1); coin(Lx(6, 5.0), 94, .04);                                                   // the phosphate clicks on
slide(Lx(6, 6.5), 50, 57, .25, .03);                                                                 // the pump turns
for (let j = 0; j < 3; j++) pan_(Lx(6, 8.07) + j * .3, 82 - j * 2, .04, .3);                       // three Na⁺ out
for (let j = 0; j < 2; j++) pan_(Lx(6, 9.77) + j * .4, 70 + j * 3, .04, -.3);                      // two K⁺ in
cajon(Lx(6, 10.6), .08);
for (let j = 0; j < 4; j++) tick(Lx(7, .2) + j * .15, .035);                                       // more pumps
pan_(Lx(7, 1.4), 77, .035);
for (const [j, tt] of [[0, 3.4], [1, 5.9], [2, 8.4], [3, 10.0]]) coin(Lx(7, tt), 94 + j * 2, .035); // the quarters fly
thud(Lx(7, 6.9), .07); tick(Lx(7, 9.1), .04);
for (let j = 0; j < 3; j++) coin(Lx(7, 9.77) + j * .25, 98 + j * 2, .035);                         // coin flips
whoosh(Lx(8, -1.9), .8, .06);
pan_(Lx(8, 7.8), 82, .04); coin(Lx(8, 7.9), 101, .03);                                             // recharged
for (let i = 0; i < 12; i++) pan_(Lx(8, 9.0) + i * (.8 - i * .045), [70, 74, 77, 82][i % 4], .025, (i % 3 - 1) * .5);   // laps speed up
for (let i = 0; i < 8; i++) tick(Lx(9, 4.1) + i * .25, .03);                                       // the hourglass
slide(Lx(9, 6.5), 70, 62, .3, .02);
for (let j = 0; j < 5; j++) coin(Lx(9, 7.1) + j * .45, 96 - j * 2, .02);                           // the gauge drains
slide(Lx(9, 9.1), 82, 46, .35, .05); thud(Lx(9, 9.3), .15);                                        // flop
for (let i = 0; i < 4; i++) cajon(Lx(10, 3.2) + i * BEAT * 2, .06);                                 // heavy steps
coin(Lx(10, 9.4), 89, .04); pan_(Lx(10, 9.6), 77, .03);                                             // the fat droplet
thud(Lx(10, 10.4), .1); slide(Lx(10, 10.8), 70, 82, .3, .035);                                     // dump, hop
for (let i = 0; i < 6; i++) coin(Lx(10, 11.8) + i * .14, 98 + (i % 2) * 3, .02);                   // small change jingles
whoosh(Lx(11, -.4), 1.4, .07);
for (let k = 1; k < 18; k++) { const tt = k < 4 ? Lx(11, 6.9) + .6 + (k - 1) * 1.0 : Lx(11, 11.0) + .5 + (k - 4) * .17; if (tt < Lx(12, .1)) coin(tt, 94 + (k % 3) * 3, .018, .4); }   // ATP from the rotor
pan_(Lx(11, 9.7), 82, .04); coin(Lx(11, 9.75), 101, .03);
thud(Lx(12, 2.3), .12); gliss(Lx(12, 2.35), [89, 86, 82, 77, 74, 70], .05, .03);                   // glucose cracks
for (let i = 0; i < 8; i++) coin(Lx(12, 7.7) + i * .14 + .8, 94 + i, .02);                          // a third into ATP
slide(Lx(12, 10.1), 58, 65, 1.4, .02);                                                               // the rest to warmth
whoosh(Lx(14, -1.7), .7, .08);
thud(Lx(14, .6), .1); thud(Lx(14, 2.7), .1);                                                         // two enzymes drop
pan_(Lx(14, 4.9), 82, .03); pan_(Lx(14, 5.5), 77, .03);                                             // offered, handed back
slide(Lx(14, 6.6), 46, 58, .7, .03);                                                                 // the mountain
slide(Lx(14, 9.6), 58, 51, 1.0, .03); gliss(Lx(14, 10.8), [70, 74, 77, 82], .3, .035);              // to a hill; the ball rolls
crackle(Lx(15, 3.9), 6.1, .028);
for (let i = 0; i < 6; i++) tick(Lx(15, 4.0) + i * .9, .03);
thud(Lx(15, 7.3), .1);                                                                               // the dinosaur falls
thud(Lx(15, 10.0), .12); coin(Lx(15, 10.05), 101, .04);                                             // snap back
pop(Lx(15, 11.14), .08, 1200); pan_(Lx(15, 11.2), 86, .04);                                         // CO₂ pops
pop(Lx(16, 1.9), .05, 700); for (let i = 0; i < 3; i++) pop(Lx(16, 2.6) + i * .9, .03, 1100);       // a few lazy bubbles
pop(Lx(16, 5.3), .05, 700); for (let i = 0; i < 30; i++) pop(Lx(16, 5.65) + i * .04, .03, 600 + hash(i) * 1200, (hash(i + 3) - .5) * 1.6);   // foam
for (let i = 0; i < 20; i++) pop(Lx(16, 9.1) + i * .1, .018, 900 + hash(i + 7) * 600, .3);           // catalase
whoosh(Lx(17, -1.6), .8, .06);
tick(Lx(17, 2.7), .05); coin(Lx(17, 2.9), 98, .035);                                                // snip ✓
slide(Lx(17, 5.7), 74, 66, .25, .03);                                                                // sucrose bounces ✗
cajon(Lx(17, 10.6), .08); coin(Lx(17, 10.6), 94, .035);                                             // click: lock and key
slide(Lx(18, 2.27), 58, 65, .8, .025); cajon(Lx(18, 3.1), .08);                                     // the lobes close
for (let j = 0; j < 2; j++) pop(Lx(18, 2.6) + j * .15, .04, 800);                                   // water squeezed out
coin(Lx(18, 7.6), 98, .04); pan_(Lx(18, 7.7), 82, .035);                                            // ✓
slide(Lx(18, 11.6), 74, 62, .5, .025); slide(Lx(18, 12.4), 66, 58, .4, .025);                        // the ghost ✗
pan_(Lx(19, 8.0), 70, .03); tick(Lx(19, 9.1), .05); slide(Lx(19, 9.3), 70, 58, .6, .02);            // caught, an ATP spent
coin(Lx(19, 12.2), 98, .04); pan_(Lx(19, 12.4), 82, .035);                                          // Ile ✓
whoosh(Lx(20, -1.7), .7, .07);
for (let i = 0; i < 6; i++) tick(Lx(20, 1.98) + i * .5, .03);                                       // chomp
for (let i = 0; i < 6; i++) tick(Lx(20, 3.98) + i * .5, .03);
slide(Lx(20, 6.8), 74, 50, 1.2, .025); thud(Lx(20, 9.0), .08);                                       // unfolds ✗
gliss(Lx(20, 10.2), [65, 70, 74, 77], .25, .03);                                                     // the warmth returns
coin(Lx(21, 1.43), 94, .03); for (let j = 0; j < 3; j++) pan_(Lx(21, 4.1) + j * .4, 77 + j * 2, .03);
for (const [j, tt] of [[0, 8.83], [1, 10.73], [2, 12.43]]) pan_(Lx(21, tt), [74, 77, 82][j], .04);  // three properties
whoosh(Lx(22, -1.7), .8, .06);
for (let i = 0; i < 5; i++) coin(Lx(22, 4.0) + i * .55, 94 + (i % 3) * 3, .022);                    // ripples through the heap
whoosh(Lx(22, 9.4), .7, .05); for (let i = 0; i < 7; i++) pan_(Lx(22, 9.9) + i * .22, [70, 74, 77, 82][i % 4] + 12, .025, (i % 3 - 1) * .5);   // inside: busy cells
gliss(DUR - 2.5, [82, 77, 74, 70], .12, .03);                                                        // iris out

// ---------- the sepia wait, on a warped record: every note struck in the window is detuned by a slow wow ----------
WOW = t => 1 + .014 * Math.sin(TAU * .7 * t);
section(Lx(15, 3.9), Lx(15, 10.0), ['Gm', 'Cm7', 'D7', 'Gm'], { pad: .016, bass: 'one', arp: 1, arpV: .03, skip: .35 });
WOW = null;

// ---------- reverb, ducking under the voice, breathing up in the gaps ----------
function verb(x, off) {
  const out = new Float32Array(N), combs = [1201, 1291, 1372, 1453].map(d => ({ d: d + off, b: new Float32Array(d + off), i: 0, s: 0 }));
  for (let n = 0; n < N; n++) { let y = 0; for (const c of combs) { const v = c.b[c.i]; c.s = v * .65 + c.s * .35; c.b[c.i] = x[n] + c.s * .83; c.i = (c.i + 1) % c.d; y += v; } out[n] = y / 4; }
  for (const d of [589 + off, 467 + off]) { const bf = new Float32Array(d); let i = 0; for (let n = 0; n < N; n++) { const v = bf[i], u = out[n] + v * .5; bf[i] = u; out[n] = v - u * .5; i = (i + 1) % d; } }
  return out;
}
function readWav(p) { const b = readFileSync(p); let o = 12, data; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'data') { data = b.subarray(o + 8, o + 8 + n); break; } o += 8 + n; } const s = new Float32Array(data.length / 2); for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768; return s; }
const vo = readWav('assets/atp_vo.wav');
const vl = verb(Lc, 0), vr = verb(Rc, 29);
let voE = 0, duck = 0, peak = 0;
for (let n = 0; n < N; n++) {
  const a = Math.abs(vo[n] || 0); voE = a > voE ? voE + (a - voE) * .01 : voE * .99985;
  const target = Math.min(1, voE * 12); duck += (target - duck) * (target > duck ? .0008 : .00003);
  const t = n / SR, fade = Math.min(1, t / 1.0) * Math.min(1, (DUR - t) / 1.0), g = fade * (1 - .5 * duck);
  Lc[n] = (Lc[n] + vl[n] * .32) * g; Rc[n] = (Rc[n] + vr[n] * .32) * g; peak = Math.max(peak, Math.abs(Lc[n]), Math.abs(Rc[n]));
}
function writeWav(path, l, r, gain) {
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let n = 0; n < N; n++) { buf.writeInt16LE(Math.round(Math.tanh(l(n) * gain) * 32767), 44 + n * 4); buf.writeInt16LE(Math.round(Math.tanh(r(n) * gain) * 32767), 46 + n * 4); }
  writeFileSync(path, buf);
}
const MUSIC = .14 / peak;
writeWav('assets/atp_bgm.wav', n => Lc[n], n => Rc[n], MUSIC);
writeWav('assets/atp_mix.wav', n => Lc[n] * MUSIC + (vo[n] || 0) * 1.05, n => Rc[n] * MUSIC + (vo[n] || 0) * 1.05, 1);
spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'assets/atp_mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', 'assets/atp_mix_n.wav'], { stdio: 'inherit' });
renameSync('assets/atp_mix_n.wav', 'assets/atp_mix.wav');
console.log('wrote assets/atp_bgm.wav and assets/atp_mix.wav');
