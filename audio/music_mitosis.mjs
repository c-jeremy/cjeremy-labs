// audio/music_mitosis.mjs: the score for "Pip讲有丝分裂" (src/scenes/mitosis.js), synthesised from scratch.
//   node tools/make.mjs mitosis vo && node tools/make.mjs mitosis music   → assets/mitosis_bgm.wav and assets/mitosis_mix.wav
// Its own palette (not mRNA's kalimba/glock, meiosis's e-piano/marimba/harp/flute, tca's vibraphone/guitar/music box,
// amnesia's felt piano/glass harmonica, nor atp's steel pan/harmonium/cajón/ocarina): plucked pizzicato strings
// (Karplus–Strong) for the arpeggios, a plucked upright bass, a warm string pad, brushes and a soft kick, claves for every
// fibre that catches a chromosome, a rising "zip" for every split, a clock's tick-tock for the checkpoint's wait, chimes for
// the ticks, and a clarinet for the recap tune, which splits into two voices on its last note (one becomes two).
// D major, 88 bpm = PROJECT.bpm; the wrong split goes to B minor. Each section follows a voice line (times read from
// videos/mitosis.json, like the scenes' L(i, d)); the music ducks under the voice and breathes up between sections.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MAN = JSON.parse(readFileSync('videos/mitosis.json', 'utf8')), ST = MAN.voice.starts, Lx = (i, d = 0) => ST[i - 1] + d;
const SR = 44100, DUR = MAN.duration, N = Math.round(SR * DUR), BEAT = 60 / MAN.bpm, BAR = 4 * BEAT, TAU = Math.PI * 2;
const Lc = new Float32Array(N), Rc = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 47; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function add(t, len, pan, fn) {
  const i0 = Math.floor(t * SR), n = Math.floor(len * SR), gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const v = fn(i / SR); Lc[i0 + i] += v * gl; Rc[i0 + i] += v * gr; }
}
// the scene's shot edges, the same arithmetic as mitosis.js
const A_END = Lx(4) - 1.45, B1_END = Lx(5) - .7, C_END = Lx(16) - 1.45, R1_END = Lx(17) - 1.7, D_END = Lx(21) - 1.5, E_END = Lx(27) - 1.45, F_END = Lx(29) - 1.5, R2_END = Lx(30) - 1.6;

// ---------- instruments ----------
function pizz(t, m, v = .05, pan = 0, len = 1.1, bright = .55, dec = .994) {   // a plucked string (Karplus–Strong)
  const f = hz(m), P = Math.max(2, Math.round(SR / f)), b = new Float32Array(P); let lp = 0, i = 0;
  for (let k = 0; k < P; k++) { lp += ((rnd() * 2 - 1) - lp) * bright; b[k] = lp; }
  add(t, len, pan, tt => { const j = i % P, k = (i + 1) % P, y = (b[j] + b[k]) * .5 * dec; b[j] = y; i++; return v * y * Math.min(1, tt / .002) * (tt > len - .15 ? Math.max(0, (len - tt) / .15) : 1); });
}
const bass = (t, m, v = .13, len = BEAT * 1.8) => pizz(t, m, v, 0, len + .2, .35, .9985);
const pad = (t, len, ms, v = .014) => ms.forEach((m, j) => { for (const det of [-.06, .05]) { const f = hz(m + det); let lp = 0, ph = rnd();
  add(t, len + 1.2, (j / (ms.length - 1 || 1)) * 1.2 - .6, tt => { const a = Math.min(1, tt / .7) * (tt > len ? Math.exp(-(tt - len) / .5) : 1); ph = (ph + f / SR) % 1; lp += ((2 * ph - 1) - lp) * .05; return v * a * lp * 2.2; }); } });
function clar(t, m, len, v = .045, pan = .1) { const f = hz(m); let lp = 0, ph = 0;
  add(t, len + .3, pan, tt => { const a = Math.min(1, tt / .05) * (tt > len ? Math.exp(-(tt - len) / .12) : 1), vib = 1 + .004 * Math.sin(TAU * 5.2 * tt) * Math.min(1, tt / .4);
    ph += f * vib / SR; const x = TAU * ph; lp += ((rnd() * 2 - 1) - lp) * .05;
    return v * a * (Math.sin(x) + .36 * Math.sin(3 * x) + .15 * Math.sin(5 * x) + .06 * Math.sin(7 * x) + .05 * lp); }); }
const brush = (t, v = .03, pan = .2) => { let hp = 0, p = 0; add(t, .26, pan, tt => { const x = rnd() * 2 - 1; hp = .7 * (hp + x - p); p = x; return v * hp * Math.min(1, tt / .03) * Math.exp(-tt * 13); }); };
const kick = (t, v = .1) => add(t, .35, 0, tt => v * Math.sin(TAU * (48 + 60 * Math.exp(-tt * 30)) * tt) * Math.exp(-tt * 10));
const clave = (t, v = .035, f = 2400, pan = 0) => add(t, .07, pan, tt => v * Math.sin(TAU * f * tt) * Math.exp(-tt * 80));
const wood = (t, v = .07, pan = 0) => add(t, .14, pan, tt => v * (Math.sin(TAU * 620 * tt) + .5 * Math.sin(TAU * 1130 * tt)) * Math.exp(-tt * 40));
const zip = (t, m0 = 72, m1 = 88, len = .2, v = .03, pan = 0) => { let ph = 0; add(t, len + .05, pan, tt => { const k = Math.min(1, tt / len), f = hz(m0 + (m1 - m0) * k); ph += f / SR; return v * Math.sin(TAU * ph) * Math.sin(Math.PI * Math.min(1, tt / (len + .05))); }); };
const chime = (t, m = 93, v = .04, pan = 0) => { const f = hz(m); add(t, 2.2, pan, tt => v * Math.exp(-tt / .6) * Math.min(1, tt / .002) * Math.sin(TAU * f * tt + 1.4 * Math.exp(-tt * 3) * Math.sin(TAU * f * 3.5 * tt))); };
const pop = (t, v = .05, f0 = 700, pan = 0) => add(t, .12, pan, tt => v * Math.sin(TAU * f0 * (1 + 1.4 * Math.min(1, tt * 25)) * tt) * Math.exp(-tt * 28));
const thud = (t, v = .16) => add(t, .5, 0, tt => v * Math.sin(TAU * (46 + 70 * Math.exp(-tt * 16)) * tt) * Math.exp(-tt * 6));
const honk = (t, v = .04) => { clar(t, 50, .32, v, 0); clar(t, 51, .32, v * .8, 0); };            // the ✗: a low, sour clarinet
function whoosh(t, len, v = .07) { let lp = 0, bp = 0; add(t, len, 0, tt => { const k = tt / len, c = .03 + .3 * k; lp += ((rnd() * 2 - 1) - lp) * c; bp += (lp - bp) * .4; return v * Math.sin(k * Math.PI) * (lp - bp) * 3; }); }
const slide = (t, m0, m1, len, v = .04) => { let ph = 0; add(t, len + .1, 0, tt => { const k = Math.min(1, tt / len), f = hz(m0 + (m1 - m0) * k); ph += f / SR; return v * Math.sin(TAU * ph) * Math.min(1, tt / .02) * (tt > len ? Math.exp(-(tt - len) / .05) : 1); }); };
function gurgle(t, len, v = .04) { for (let i = 0; i < len * 14; i++) pop(t + rnd() * len, v * (.5 + rnd() * .5), 300 + rnd() * 500, rnd() * .6 - .3); }
const gliss = (t, ms, step = .07, v = .035) => ms.forEach((m, i) => pizz(t + i * step, m, v, (i / ms.length) - .5, .9, .7));

// ---------- harmony: D major (and B minor) ----------
const CH = { D: [62, 66, 69, 74], Dmaj7: [62, 66, 69, 73], G: [55, 62, 67, 71], Gmaj7: [55, 62, 66, 71], A: [57, 64, 69, 73], Asus: [57, 64, 69, 74], A7: [57, 64, 67, 73],
  Bm: [59, 66, 71, 74], Bm7: [59, 66, 69, 74], Em7: [52, 62, 67, 71], Fsm7: [54, 61, 64, 69], C: [60, 64, 67, 72], Fs7: [54, 61, 64, 70] };
const ROOT = { D: 38, Dmaj7: 38, G: 43, Gmaj7: 43, A: 45, Asus: 45, A7: 45, Bm: 47, Bm7: 47, Em7: 40, Fsm7: 42, C: 36, Fs7: 42 };
// style: pad v, bass ('one' | 'pulse' | 'walk'), pizz arp + pattern, brushes/kick groove
function section(t0, t1, prog, st = {}) {
  let bar = 0;
  for (let t = t0; t < t1 - .25; t += BAR, bar++) {
    const name = prog[bar % prog.length], ch = CH[name], len = Math.min(BAR, t1 - t), r = ROOT[name];
    pad(t, len, ch, st.pad ?? .014);
    for (let b = 0; b < 4; b++) {
      const tb = t + b * BEAT; if (tb >= t1 - .05) break;
      if (st.bass === 'one' && b === 0) bass(tb, r, .12, BEAT * 3.5);
      if (st.bass === 'pulse' && b % 2 === 0) bass(tb, r, .11);
      if (st.bass === 'walk') bass(tb, r + [0, 4, 7, 9][b], .1, BEAT * .9);
      if (st.groove) { if (b === 0 || b === 2) kick(tb, st.groove); if (b === 1 || b === 3) brush(tb, st.groove * .35); brush(tb + BEAT / 2, st.groove * .15, -.2); }
      if (st.arp) {
        const pat = st.pat || [0, 2, 1, 3, 2, 1, 3, 2], per = st.eighths === false ? 1 : 2;
        for (let e = 0; e < per; e++) { const i = b * per + e, m = ch[pat[i % pat.length]] + 12 + (st.oct || 0); if (st.skip && hash(i + bar * 16 + t0) < st.skip) continue;
          pizz(tb + e * BEAT / per, m, (st.arpV ?? .05) * (e ? .8 : 1), ((i % 4) - 1.5) * .25); }
      }
    }
  }
}

// A: the sill, the trip, the days, the roots; the lens of splitting cells; 46 and 46
section(0, Lx(2, 0), ['D', 'Bm7', 'G', 'A'], { pad: .013, bass: 'pulse', groove: .07, arp: 1, arpV: .045, skip: .3 });
section(Lx(2, 0), Lx(3, -.4), ['G', 'A', 'Fsm7', 'Bm'], { pad: .015, bass: 'pulse', groove: .06, arp: 1, arpV: .05 });
section(Lx(3, -.4), A_END, ['Gmaj7', 'A', 'Bm', 'Dmaj7'], { pad: .017, bass: 'one', arp: 1, arpV: .035, oct: 12, skip: .35 });
// B1: the cycle ring
section(A_END, B1_END, ['Bm7', 'G', 'D', 'A'], { pad: .014, bass: 'pulse', groove: .05, arp: 1, arpV: .045, skip: .2 });
// B2: interphase — grow, the haul, the copy, the centrosome
section(B1_END, Lx(6, 0), ['Em7', 'A', 'D', 'Bm7'], { pad: .015, bass: 'one', arp: 1, arpV: .04, skip: .4 });
section(Lx(6, 0), Lx(6, 3.9), ['D', 'A'], { pad: .013, bass: 'walk', groove: .08, arp: 1, arpV: .045 });
section(Lx(6, 3.9), Lx(7, -.4), ['G', 'Gmaj7', 'Em7', 'A'], { pad: .016, bass: 'pulse', arp: 1, arpV: .04, oct: 12, skip: .3 });
section(Lx(7, -.4), Lx(9, -1.5), ['D', 'Bm7', 'G', 'A', 'D', 'Fsm7', 'G', 'A'], { pad: .014, bass: 'pulse', groove: .06, arp: 1, arpV: .045, skip: .25 });
// C: the four phases, building; the checkpoint hush; anaphase drive; telophase settles; the pinch
section(Lx(9, -1.5), Lx(10, 0), ['Bm', 'G', 'D', 'A'], { pad: .016, bass: 'one', arp: 1, arpV: .04, skip: .3 });
section(Lx(10, 0), Lx(11, 0), ['G', 'A', 'Bm', 'A'], { pad: .015, bass: 'pulse', groove: .06, arp: 1, arpV: .045 });
section(Lx(11, 0), Lx(12, 2.3), ['D', 'G', 'A', 'D'], { pad: .014, bass: 'walk', groove: .07, arp: 1, arpV: .045, skip: .2 });
section(Lx(12, 2.3), Lx(12, 9.6), ['Bm7', 'Em7'], { pad: .016, bass: 'one' });
section(Lx(12, 9.6), Lx(13, 1.6), ['G', 'A'], { pad: .015, bass: 'one', arp: 1, arpV: .035, skip: .3 });
section(Lx(13, 1.6), Lx(14, 0), ['D', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A'], { pad: .014, bass: 'walk', groove: .09, arp: 1, arpV: .05 });
section(Lx(14, 0), Lx(15, 0), ['Gmaj7', 'D', 'Em7', 'A'], { pad: .016, bass: 'one', arp: 1, arpV: .035, skip: .35 });
section(Lx(15, 0), C_END, ['Bm', 'G', 'A', 'A', 'D'], { pad: .015, bass: 'pulse', groove: .06, arp: 1, arpV: .04 });
// R1: the recap — a hush, the clarinet's tune
section(C_END, R1_END, ['Dmaj7', 'G', 'Bm7', 'A', 'Dmaj7'], { pad: .018, bass: 'one' });
// D: the plant cell — brighter, woody; the knocks, the lasso, the twang; vesicles; the new wall
section(R1_END, Lx(18, 0), ['D', 'G', 'D', 'A'], { pad: .014, bass: 'pulse', groove: .06, arp: 1, arpV: .045, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(18, 0), Lx(18, 7.6), ['Em7', 'A', 'Em7', 'A'], { pad: .014, bass: 'one', arp: 1, arpV: .035, skip: .4 });
section(Lx(18, 8.6), Lx(20, 0), ['G', 'D', 'Em7', 'A', 'G', 'D', 'C', 'A'], { pad: .015, bass: 'pulse', groove: .06, arp: 1, arpV: .045 });
section(Lx(20, 0), D_END, ['D', 'Bm7', 'G', 'A', 'D'], { pad: .015, bass: 'walk', groove: .07, arp: 1, arpV: .045, skip: .2 });
// E: the lab — light and curious; the field; the hush (dead cells); the strip; the columns and the ring
section(D_END, Lx(22, 0), ['Gmaj7', 'A', 'Fsm7', 'Bm7'], { pad: .015, bass: 'one', arp: 1, arpV: .04, skip: .35 });
section(Lx(22, 0), Lx(24, 0), ['D', 'G', 'A', 'D', 'Bm', 'G', 'Em7', 'A'], { pad: .013, bass: 'pulse', groove: .055, arp: 1, arpV: .04, pat: [0, 2, 3, 2, 1, 2, 3, 2], skip: .25 });
section(Lx(24, 0), Lx(25, 1.1), ['G', 'A', 'Bm', 'D'], { pad: .016, bass: 'one', arp: 1, arpV: .04, oct: 12, skip: .3 });
section(Lx(25, 1.1), Lx(25, 6.7), ['Em7', 'Bm7'], { pad: .015 });
section(Lx(25, 6.7), Lx(26, 0), ['G', 'A'], { pad: .015, bass: 'one', arp: 1, arpV: .04 });
section(Lx(26, 0), E_END, ['D', 'G', 'A', 'D'], { pad: .015, bass: 'pulse', groove: .05, arp: 1, arpV: .045 });
// F: when it goes wrong — B minor, slow; then the checkpoint saves it, back to D
section(E_END, Lx(28, 0), ['Bm', 'G', 'Em7', 'Fs7'], { pad: .018, bass: 'one', arp: 1, arpV: .03, skip: .5, eighths: false });
section(Lx(28, 0), F_END, ['G', 'A', 'D', 'A'], { pad: .016, bass: 'pulse', groove: .06, arp: 1, arpV: .045 });
// R2: the second recap, the tune again
section(F_END, R2_END, ['Dmaj7', 'G', 'Bm7', 'A', 'Dmaj7'], { pad: .018, bass: 'one', arp: 1, arpV: .025, skip: .6 });
// G: home at evening, the tune comes back and lands
section(R2_END, DUR - 3.4, ['D', 'G', 'Bm7', 'A'], { pad: .016, bass: 'pulse', groove: .05, arp: 1, arpV: .045 });
pad(DUR - 3.4, 2.8, CH.Dmaj7, .02); pizz(DUR - 3.4, 74, .05, -.2); pizz(DUR - 3.37, 78, .04, .2); pizz(DUR - 3.34, 81, .035, 0); bass(DUR - 3.4, 38, .1, 2.8);

// ---------- the recap tune: it splits into two voices on its last note ----------
const TUNE = [[0, 69, 1], [1, 74, .5], [1.5, 73, .5], [2, 71, 1], [3, 74, .5], [3.5, 78, 1.6]];
const tune = (t, v = .042) => { TUNE.forEach(([b, m, d]) => clar(t + b * BEAT, m, d * BEAT * .95, v)); clar(t + 3.5 * BEAT + .05, 74, 1.6 * BEAT, v * .8, -.3); };
tune(Lx(16, 1.0)); tune(Lx(16, 8.0), .036);
tune(Lx(29, 1.2)); tune(Lx(29, 8.4), .036);
tune(Lx(31, 5.4), .044);

// ---------- stingers on the picture ----------
// A
slide(.95, 79, 67, .4, .035); thud(1.42, .12); wood(1.45, .05);                                  // the trip
pizz(2.85, 86, .04, .3);                                                                         // the plaster on
gliss(Lx(1, 2.2), [74, 78, 81, 86, 90, 86, 81, 78, 74, 78, 81, 86], .11, .025);                  // days pass
chime(Lx(1, 3.4), 93, .035); gliss(Lx(1, 5.7), [69, 74, 78, 81, 86, 81, 78, 74, 78, 81, 86, 90, 86, 81, 78, 81, 86, 90], .16, .022);   // the roots grow
whoosh(Lx(2, .5), 1.4, .05); zip(Lx(2, 2.5), 69, 86, .3, .03); chime(Lx(2, 3.4), 90, .03);
for (let i = 0; i < 60; i++) { const f = Math.pow(hash(i * 5.3 + 2), .7); pop(Lx(2, 4.0) + f * 6.6, .022, 600 + 600 * hash(i + 3), hash(i + 7) - .5); }
for (let i = 0; i < 12; i++) pizz(Lx(3, 2.4) + i * .16, [74, 78, 81, 86][i % 4] + 12, .02, (i % 3 - 1) * .4, .5, .7);   // 46 pop in
zip(Lx(3, 6.3), 62, 86, 1.8, .03); chime(Lx(3, 8.8), 86, .03); chime(Lx(3, 8.9), 90, .025);
honk(Lx(3, 11.2)); honk(Lx(3, 12.15)); chime(Lx(3, 13.1), 93, .04); chime(Lx(3, 13.3), 97, .035);
// B1
whoosh(Lx(4, 10.5), .9, .05); pop(Lx(4, 11.4), .06, 500); chime(Lx(4, 11.5), 90, .03); whoosh(Lx(4, 12.0), 1.4, .06);
// B2
for (let i = 0; i < 8; i++) pop(Lx(5, 3.5) + hash(i) * 1.6, .025, 900 + 400 * hash(i + 1), hash(i + 2) - .5);   // proteins puff
slide(Lx(6, 1.0), 50, 62, 2.6, .025); whoosh(Lx(6, 3.5), .8, .06);                               // the haul, off screen
for (let i = 0; i < 8; i++) zip(Lx(6, 5.9) + hash(i * 3.3 + 1) * 1.1, 74, 86, .5, .02, (i / 8) - .5);   // bubbles open
chime(Lx(6, 9.5), 88, .03); clave(Lx(6, 10.0), .03, 1800);
for (let i = 0; i < 6; i++) zip(Lx(7, 2.5) + i * .45, 69, 81, .5, .022, (i / 6) - .5);           // sisters zip out
for (let i = 0; i < 6; i++) clave(Lx(7, 8.15) + i * .3, .03, 2200 + i * 120, (i / 6) - .5);       // count the six
chime(Lx(7, 10.6), 86, .03); chime(Lx(8, 5.6), 90, .035); slide(Lx(8, 8.1), 74, 86, 1.2, .015);
// C
for (let i = 0; i < 6; i++) clave(Lx(11, 2.6) + i * .42, .035, 2600, (i / 6) - .5);               // fibres catch
for (let i = 0; i < 6; i++) clave(Lx(11, 10.7) + i * .38, .03, 2200 + i * 120);                  // count on the plate
for (let i = 0; i < 8; i++) { clave(Lx(12, 6.5) + i * .4, .03, i % 2 ? 1700 : 2100, i % 2 ? .3 : -.3); }   // tick… tock…
clave(Lx(12, 9.6), .045, 2600); chime(Lx(12, 9.7), 93, .045);                                    // caught
for (let i = 0; i < 6; i++) zip(Lx(13, 3.15) + i * .03, 74, 90, .22, .02, (i / 6) - .5);          // the centromeres split
slide(Lx(13, 5.3), 62, 74, 4.2, .012);
for (let i = 0; i < 12; i++) clave(Lx(13, 11.0) + i * .17, .025, 2000 + i * 80, ((i % 2) - .5) * .6);   // twelve
chime(Lx(14, 1.0), 86, .03); chime(Lx(14, 1.1), 90, .025); chime(Lx(14, 10.0), 93, .025);
slide(Lx(15, .8), 57, 69, 7.4, .012); pop(Lx(15, 8.9), .07, 420); chime(Lx(15, 9.4), 90, .035); chime(Lx(15, 9.5), 93, .03);
// R1
for (let i = 0; i < 5; i++) pizz(Lx(16, [1.3, 2.9, 4.5, 5.9, 7.2][i]), [74, 76, 78, 81, 86][i], .04, (i - 2) * .3, .9, .7);
// D
chime(Lx(17, 2.9), 62, .03); honk(Lx(17, 3.0), .03);
for (let i = 0; i < 6; i++) clave(Lx(17, 5.8) + i * .35, .028, 2600, (i / 6) - .5);
for (const d of [2.7, 3.2, 3.7]) wood(Lx(18, d), .08, -.4);                                    // knock knock knock
slide(Lx(18, 5.6), 45, 52, 2.0, .025); slide(Lx(18, 7.6), 86, 55, .35, .04); thud(Lx(18, 8.1), .14);   // heave, twang, splat
for (let i = 0; i < 14; i++) pop(Lx(19, 6.0) + i * .11, .025, 700 + i * 30, (i / 14) - .5);        // vesicles line up
zip(Lx(19, 8.9), 62, 74, .9, .02); slide(Lx(20, 1.2), 62, 74, 3.2, .012);
clave(Lx(20, 4.4), .04, 2400, -.5); clave(Lx(20, 4.45), .04, 2400, .5); chime(Lx(20, 9.3), 90, .035); chime(Lx(20, 9.45), 93, .03);
// E
for (let i = 0; i < 8; i++) pop(Lx(21, 8.8) + hash(i) * .8, .025, 800 + 300 * hash(i + 4), hash(i + 5) - .5);
clave(Lx(22, -.6), .04, 3000); clave(Lx(22, -.45), .04, 3200);                                 // snip
gurgle(Lx(22, 2.4), 1.6, .022); pop(Lx(22, 4.0), .05, 380); clave(Lx(22, 5.0), .03, 1500); clave(Lx(22, 5.6), .03, 1300);
gurgle(Lx(22, 10.8), 1.6, .018); honk(Lx(22, 13.6), .03);
for (let i = 0; i < 3; i++) pop(Lx(23, 2.75) + i * .45, .05, 520);                               // plip plip plip
slide(Lx(23, 4.0), 74, 81, 1.4, .012); thud(Lx(23, 10.0), .1); slide(Lx(23, 11.7), 69, 62, 1.0, .015);
whoosh(Lx(24, .2), 1.3, .04); gliss(Lx(24, 2.2), [74, 78, 81, 86, 90, 93], .08, .03);
chime(Lx(24, 6.9), 90, .028); chime(Lx(24, 9.1), 93, .028); honk(Lx(25, 5.9), .03);
for (let i = 0; i < 5; i++) pizz(Lx(25, 7.0) + i * .3, [74, 76, 78, 81, 86][i], .045, (i - 2) * .3, .9, .7);
chime(Lx(25, 9.4), 93, .04);
for (let i = 0; i < 16; i++) clave(Lx(26, .5) + i * .2, .018, 1800 + i * 60, ((i % 2) - .5) * .5);   // they stack up
gliss(Lx(26, 6.2), [69, 74, 78, 81, 86, 90, 93, 98], .22, .025);
// F
for (let i = 0; i < 5; i++) zip(Lx(27, 2.4) + i * .04, 74, 86, .22, .018, (i / 5) - .5); honk(Lx(27, 5.1), .035); honk(Lx(27, 10.5), .035);
for (let i = 0; i < 4; i++) { bass(Lx(27, 11.6) + i * .55, 35 + i, .1, .4); pop(Lx(27, 11.6) + i * .55, .04, 300); }   // the clump grows
chime(Lx(28, 1.4), 93, .045); for (let i = 0; i < 6; i++) zip(Lx(28, 3.0) + i * .04, 74, 90, .22, .02, (i / 6) - .5);
chime(Lx(28, 5.9), 90, .035); chime(Lx(28, 6.1), 93, .03);
for (let i = 0; i < 70; i++) { const f = Math.pow(hash(i * 3.7 + 9), .7); pop(Lx(28, 6.8) + f * 3.3, .02, 600 + 700 * hash(i + 2), hash(i + 8) - .5); }
// R2
chime(Lx(29, 1.6), 86, .025); chime(Lx(29, 4.4), 90, .03); chime(Lx(29, 6.0), 86, .025); chime(Lx(29, 9.8), 90, .03); chime(Lx(29, 11.2), 93, .03);
// G
chime(Lx(30, .6), 93, .03);
[3.6, 4.3, 5.0, 5.8].forEach((d, i) => { pop(Lx(30, d), .04, 500 + i * 140); pizz(Lx(30, d), [74, 78, 81, 86][i], .04, (i - 1.5) * .3); });
chime(Lx(30, 8.0), 86, .03);
for (let g = 0; g < 6; g++) for (let j = 0; j < Math.min(8, 1 << g); j++) pop(Lx(30, 10.9) + g * .32 + j * .03, .018, 500 + g * 150 + j * 20, (j / 8) - .5);
zip(Lx(31, 3.4), 69, 81, .8, .02); zip(Lx(31, 5.4), 74, 90, .3, .025); chime(Lx(31, 8.6), 93, .04); chime(Lx(31, 8.8), 97, .035);
gliss(DUR - 2.5, [86, 81, 78, 74], .12, .03);                                                    // iris out

// ---------- reverb, ducking under the voice, breathing up in the gaps ----------
function verb(x, off) {
  const out = new Float32Array(N), combs = [1201, 1291, 1372, 1453].map(d => ({ d: d + off, b: new Float32Array(d + off), i: 0, s: 0 }));
  for (let n = 0; n < N; n++) { let y = 0; for (const c of combs) { const v = c.b[c.i]; c.s = v * .65 + c.s * .35; c.b[c.i] = x[n] + c.s * .83; c.i = (c.i + 1) % c.d; y += v; } out[n] = y / 4; }
  for (const d of [589 + off, 467 + off]) { const bf = new Float32Array(d); let i = 0; for (let n = 0; n < N; n++) { const v = bf[i], u = out[n] + v * .5; bf[i] = u; out[n] = v - u * .5; i = (i + 1) % d; } }
  return out;
}
function readWav(p) { const b = readFileSync(p); let o = 12, data; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'data') { data = b.subarray(o + 8, o + 8 + n); break; } o += 8 + n; } const s = new Float32Array(data.length / 2); for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768; return s; }
const vo = readWav('assets/mitosis_vo.wav');
const vl = verb(Lc, 0), vr = verb(Rc, 29);
let voE = 0, duck = 0, peak = 0;
for (let n = 0; n < N; n++) {
  const a = Math.abs(vo[n] || 0); voE = a > voE ? voE + (a - voE) * .01 : voE * .99985;
  const target = Math.min(1, voE * 12); duck += (target - duck) * (target > duck ? .0008 : .00003);
  const t = n / SR, fade = Math.min(1, t / 1.0) * Math.min(1, (DUR - t) / 1.0), g = fade * (1 - .5 * duck);
  Lc[n] = (Lc[n] + vl[n] * .3) * g; Rc[n] = (Rc[n] + vr[n] * .3) * g; peak = Math.max(peak, Math.abs(Lc[n]), Math.abs(Rc[n]));
}
function writeWav(path, l, r, gain) {
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  for (let n = 0; n < N; n++) { buf.writeInt16LE(Math.round(Math.tanh(l(n) * gain) * 32767), 44 + n * 4); buf.writeInt16LE(Math.round(Math.tanh(r(n) * gain) * 32767), 46 + n * 4); }
  writeFileSync(path, buf);
}
const MUSIC = .14 / peak;
writeWav('assets/mitosis_bgm.wav', n => Lc[n], n => Rc[n], MUSIC);
writeWav('assets/mitosis_mix.wav', n => Lc[n] * MUSIC + (vo[n] || 0) * 1.05, n => Rc[n] * MUSIC + (vo[n] || 0) * 1.05, 1);
spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'assets/mitosis_mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', 'assets/mitosis_mix_n.wav'], { stdio: 'inherit' });
renameSync('assets/mitosis_mix_n.wav', 'assets/mitosis_mix.wav');
console.log('wrote assets/mitosis_bgm.wav and assets/mitosis_mix.wav');
