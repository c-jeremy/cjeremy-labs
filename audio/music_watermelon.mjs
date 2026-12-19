// audio/music_watermelon.mjs: the score for "Pip讲无籽西瓜" (src/scenes/watermelon.js), synthesised from scratch.
//   node tools/make.mjs watermelon vo && node tools/make.mjs watermelon music   → assets/watermelon_bgm.wav and assets/watermelon_mix.wav
// Its own palette (not mRNA's kalimba/glock, meiosis's e-piano/marimba/harp/flute, tca's vibraphone/guitar/music box,
// amnesia's felt piano/glass harmonica, atp's steel pan/harmonium/cajón/ocarina, nor mitosis's pizzicato/clarinet/claves):
// a ukulele (bright Karplus–Strong) for strums and arpeggios, a musette accordion for the pad, a soft tuba for the bass
// (oom-pah in the melon field), bongos and a shaker for the groove, a toy piano for the sparkles and the snow, a slide
// whistle and a spring "boing" for the gags, a fly's buzz, and a recorder for the recap tune, whose last note opens into
// three voices (three sets of chromosomes). F major, 92 bpm = PROJECT.bpm; the 3n cell's failed pairing goes off-key
// (D minor with a D-flat), the winter thins to accordion and toy piano. Each section follows a voice line (times read from
// videos/watermelon.json, like the scenes' L(i, d)); the music ducks under the voice and breathes up between sections.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MAN = JSON.parse(readFileSync('videos/watermelon.json', 'utf8')), ST = MAN.voice.starts, Lx = (i, d = 0) => ST[i - 1] + d;
const SR = 44100, DUR = MAN.duration, N = Math.round(SR * DUR), BEAT = 60 / MAN.bpm, BAR = 4 * BEAT, TAU = Math.PI * 2;
const Lc = new Float32Array(N), Rc = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 71; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function add(t, len, pan, fn) {
  const i0 = Math.floor(t * SR), n = Math.floor(len * SR), gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const v = fn(i / SR); Lc[i0 + i] += v * gl; Rc[i0 + i] += v * gr; }
}
// the scene's shot edges, the same arithmetic as watermelon.js
const A_END = Lx(4) - 1.5, B_END = Lx(9) - 1.6, C_END = Lx(15) - 1.8, R1_END = Lx(16) - 1.7, D_END = Lx(19) - 1.6, E_END = Lx(27) - 1.8, R2_END = Lx(28) - 1.8, F_END = Lx(31) - 1.8;

// ---------- instruments ----------
function uke(t, m, v = .045, pan = 0, len = .75, bright = .82, dec = .9915) {   // a nylon-string ukulele (Karplus–Strong, bright and short)
  const f = hz(m), P = Math.max(2, Math.round(SR / f)), b = new Float32Array(P); let lp = 0, i = 0;
  for (let k = 0; k < P; k++) { lp += ((rnd() * 2 - 1) - lp) * bright; b[k] = lp; }
  add(t, len, pan, tt => { const j = i % P, k = (i + 1) % P, y = (b[j] + b[k]) * .5 * dec; b[j] = y; i++; return v * y * Math.min(1, tt / .002) * (tt > len - .12 ? Math.max(0, (len - tt) / .12) : 1); });
}
const strum = (t, ms, v = .03, dir = 1, len = .7) => (dir > 0 ? ms : [...ms].reverse()).forEach((m, i) => uke(t + i * .014, m + 12, v * (1 - i * .08), (i / 3 - .5) * .5 * dir, len));
function accord(t, len, ms, v = .012) {                                            // musette accordion: two reeds a hair apart, a bellows swell
  ms.forEach((m, j) => { for (const det of [-.07, .07]) { const f = hz(m + det); let ph = rnd(), lp = 0;
    add(t, len + .5, (j / (ms.length - 1 || 1)) * 1.0 - .5, tt => { const a = Math.min(1, tt / .18) * (1 + .12 * Math.sin(TAU * .5 * tt)) * (tt > len ? Math.exp(-(tt - len) / .18) : 1);
      ph = (ph + f / SR) % 1; const x = .6 * (2 * ph - 1) + .4 * (ph < .5 ? 1 : -1); lp += (x - lp) * .09; return v * a * lp * 1.8; }); } });
}
function tuba(t, m, v = .12, len = BEAT * .9) { const f = hz(m); let ph = 0;               // a soft, round brass bass
  add(t, len + .2, 0, tt => { const a = Math.min(1, tt / .03) * Math.exp(-tt * 1.4) * (tt > len ? Math.exp(-(tt - len) / .06) : 1); ph += f / SR; const x = TAU * ph;
    return v * a * (Math.sin(x) + .45 * Math.sin(2 * x) + .2 * Math.sin(3 * x) + .07 * Math.sin(4 * x)); }); }
const bongo = (t, hi = true, v = .06, pan = .2) => { const f0 = hi ? 340 : 230; let ph = 0; add(t, .25, pan, tt => { ph += f0 * (1 + .5 * Math.exp(-tt * 40)) / SR; return v * Math.sin(TAU * ph) * Math.exp(-tt * (hi ? 22 : 15)) + v * .2 * (rnd() * 2 - 1) * Math.exp(-tt * 200); }); };
const shaker = (t, v = .012, pan = -.3) => { let hp = 0, p = 0; add(t, .09, pan, tt => { const x = rnd() * 2 - 1; hp = .55 * (hp + x - p); p = x; return v * hp * Math.min(1, tt / .015) * Math.exp(-tt * 45); }); };
const wood = (t, v = .06, pan = 0, f = 880) => add(t, .12, pan, tt => v * (Math.sin(TAU * f * tt) + .4 * Math.sin(TAU * f * 1.71 * tt)) * Math.exp(-tt * 45));
const toy = (t, m = 84, v = .035, pan = 0) => { const f = hz(m); add(t, 1.4, pan, tt => v * Math.min(1, tt / .001) * (Math.exp(-tt / .35) * Math.sin(TAU * f * tt) + .35 * Math.exp(-tt / .06) * Math.sin(TAU * f * 3.93 * tt) + .12 * Math.exp(-tt / .02) * Math.sin(TAU * f * 9.1 * tt))); };
function recorder(t, m, len, v = .05, pan = .1) { const f = hz(m); let ph = 0, lp = 0;
  add(t, len + .25, pan, tt => { const a = Math.min(1, tt / .06) * (tt > len ? Math.exp(-(tt - len) / .08) : 1), vib = 1 + .005 * Math.sin(TAU * 5.4 * tt) * Math.min(1, tt / .35);
    ph += f * vib / SR; const x = TAU * ph; lp += ((rnd() * 2 - 1) - lp) * .12;
    return v * a * (Math.sin(x) + .12 * Math.sin(2 * x) + .05 * Math.sin(3 * x) + .05 * lp) + v * .5 * lp * Math.exp(-tt * 40); }); }
const slideW = (t, m0, m1, len, v = .03, pan = 0) => { let ph = 0; add(t, len + .08, pan, tt => { const k = Math.min(1, tt / len), f = hz(m0 + (m1 - m0) * (k * k * (3 - 2 * k))) * (1 + .006 * Math.sin(TAU * 6 * tt)); ph += f / SR; return v * Math.sin(TAU * ph) * Math.min(1, tt / .02) * (tt > len ? Math.exp(-(tt - len) / .04) : 1); }); };
const boing = (t, m = 62, v = .04, pan = 0) => { let ph = 0; const f = hz(m); add(t, .6, pan, tt => { ph += f * (1 + .25 * Math.sin(TAU * 9 * tt) * Math.exp(-tt * 5)) / SR; return v * Math.sin(TAU * ph) * Math.exp(-tt * 5); }); };
const pop = (t, v = .05, f0 = 700, pan = 0) => add(t, .12, pan, tt => v * Math.sin(TAU * f0 * (1 + 1.4 * Math.min(1, tt * 25)) * tt) * Math.exp(-tt * 28));
const thud = (t, v = .16) => add(t, .5, 0, tt => v * Math.sin(TAU * (46 + 70 * Math.exp(-tt * 16)) * tt) * Math.exp(-tt * 6));
const chop = (t, v = .1) => { thud(t, v); wood(t, v * .6, 0, 520); };
const buzz = (t, len, v = .02, pan = .3) => { let ph = 0; add(t, len, pan, tt => { ph = (ph + (190 + 14 * Math.sin(TAU * 7 * tt)) / SR) % 1; return v * (2 * ph - 1) * (.6 + .4 * Math.sin(TAU * 31 * tt)) * Math.sin(Math.PI * Math.min(1, tt / len)); }); };
const honk = (t, v = .035) => { accord(t, .3, [50, 51], v); };                                    // the ✗: a sour accordion squeeze
function whoosh(t, len, v = .07) { let lp = 0, bp = 0; add(t, len, 0, tt => { const k = tt / len, c = .03 + .3 * k; lp += ((rnd() * 2 - 1) - lp) * c; bp += (lp - bp) * .4; return v * Math.sin(k * Math.PI) * (lp - bp) * 3; }); }
const drip = (t, v = .04, pan = 0) => { let ph = 0; add(t, .15, pan, tt => { ph += (900 + 1400 * Math.min(1, tt * 18)) / SR; return v * Math.sin(TAU * ph) * Math.exp(-tt * 30); }); };
const sparkle = (t, n = 5, base = 84, v = .022) => { for (let i = 0; i < n; i++) toy(t + i * .07, base + [0, 4, 7, 12, 16, 19][i % 6], v * (1 - i * .08), (i / n) - .5); };
const gliss = (t, ms, step = .07, v = .03) => ms.forEach((m, i) => uke(t + i * step, m, v, (i / ms.length) - .5, .6, .9));

// ---------- harmony: F major (and D minor) ----------
const CH = { F: [53, 60, 65, 69], Fmaj7: [53, 60, 64, 69], Bb: [53, 58, 62, 65], Bbmaj7: [53, 57, 62, 65], C: [55, 60, 64, 67], C7: [55, 58, 64, 67],
  Dm: [57, 62, 65, 69], Dm7: [57, 60, 65, 69], Gm7: [55, 58, 62, 65], Am: [57, 60, 64, 69], A7: [55, 61, 64, 69], E7: [56, 59, 62, 68], Db: [56, 61, 65, 68] };
const ROOT = { F: 41, Fmaj7: 41, Bb: 46, Bbmaj7: 46, C: 36, C7: 36, Dm: 38, Dm7: 38, Gm7: 43, Am: 45, A7: 45, E7: 40, Db: 37 };
// style: accordion v, bass ('one' | 'pulse' | 'walk' | 'oompah'), uke arp (+ pattern) or strum, bongo/shaker groove
function section(t0, t1, prog, st = {}) {
  let bar = 0;
  for (let t = t0; t < t1 - .25; t += BAR, bar++) {
    const name = prog[bar % prog.length], ch = CH[name], len = Math.min(BAR, t1 - t), r = ROOT[name];
    accord(t, len, ch, st.pad ?? .011);
    for (let b = 0; b < 4; b++) {
      const tb = t + b * BEAT; if (tb >= t1 - .05) break;
      if (st.bass === 'one' && b === 0) tuba(tb, r, .1, BEAT * 3.2);
      if (st.bass === 'pulse' && b % 2 === 0) tuba(tb, r, .1, BEAT * 1.6);
      if (st.bass === 'walk') tuba(tb, r + [0, 4, 7, 9][b], .09, BEAT * .85);
      if (st.bass === 'oompah') { if (b % 2 === 0) tuba(tb, b === 0 ? r : r + 7, .11, BEAT * .7); else strum(tb, ch, .018, 1, .25); }
      if (st.groove) { if (b === 0) bongo(tb, false, st.groove); if (b === 2) bongo(tb, false, st.groove * .8, -.2); if (b === 1 || b === 3) bongo(tb + BEAT / 2, true, st.groove * .7);
        for (let e = 0; e < 2; e++) shaker(tb + e * BEAT / 2, st.groove * (e ? .14 : .2)); }
      if (st.strum && (b === 0 || b === 2)) strum(tb, ch, st.strum, b === 0 ? 1 : -1);
      if (st.arp) {
        const pat = st.pat || [0, 2, 1, 3, 2, 1, 3, 2], per = st.eighths === false ? 1 : 2;
        for (let e = 0; e < per; e++) { const i = b * per + e, m = ch[pat[i % pat.length]] + 12 + (st.oct || 0); if (st.skip && hash(i + bar * 16 + t0) < st.skip) continue;
          uke(tb + e * BEAT / per + (st.lurch ? .06 * Math.sin(i * 2.3) : 0), m + (st.lurch && hash(i * 7 + bar) < .2 ? 1 : 0), (st.arpV ?? .045) * (e ? .8 : 1), ((i % 4) - 1.5) * .25); }
      }
    }
  }
}

// A: the porch, the chop, the white dots; 22 and 33; under the microscope
section(0, Lx(2, 0), ['F', 'Dm7', 'Bb', 'C'], { pad: .01, bass: 'pulse', groove: .06, arp: 1, arpV: .04, skip: .3 });
section(Lx(2, 0), Lx(3, -.4), ['Bb', 'C', 'Am', 'Dm'], { pad: .012, bass: 'pulse', groove: .05, arp: 1, arpV: .045 });
section(Lx(3, -.4), A_END, ['Gm7', 'C', 'F', 'Fmaj7'], { pad: .013, bass: 'one', arp: 1, arpV: .032, oct: 12, skip: .35 });
// B: the four kinds of structural change; the cat's cry; the bar-eyed fly; swap vs cross over; mostly harmful
section(A_END, Lx(6, 0), ['F', 'C', 'Dm', 'Bb'], { pad: .011, bass: 'walk', groove: .065, arp: 1, arpV: .042, skip: .2 });
section(Lx(6, 0), Lx(7, 0), ['Dm', 'Am', 'Bb', 'C'], { pad: .013, bass: 'one', arp: 1, arpV: .035, skip: .35 });
section(Lx(7, 0), Lx(8, 0), ['F', 'Bb', 'Gm7', 'C'], { pad: .011, bass: 'pulse', groove: .055, arp: 1, arpV: .04 });
section(Lx(8, 0), B_END, ['Dm', 'Bb', 'Gm7', 'A7'], { pad: .014, bass: 'one', arp: 1, arpV: .03, skip: .45, eighths: false });
// C: sets of chromosomes; diploid, polyploid; bananas, potatoes, wheat; haploids and drones
section(B_END, Lx(10, 0), ['F', 'Am', 'Bb', 'C'], { pad: .011, bass: 'pulse', groove: .055, arp: 1, arpV: .042, skip: .25 });
section(Lx(10, 0), Lx(11, 0), ['Bb', 'C', 'F', 'Dm'], { pad: .012, bass: 'one', arp: 1, arpV: .038, skip: .3 });
section(Lx(11, 0), Lx(12, 0), ['F', 'C', 'Dm', 'Bb'], { pad: .011, bass: 'walk', groove: .06, arp: 1, arpV: .042 });
section(Lx(12, 0), Lx(13, 0), ['F', 'Bb', 'C', 'F'], { pad: .011, bass: 'pulse', groove: .07, strum: .02, arp: 1, arpV: .035, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(13, 0), Lx(14, 0), ['Gm7', 'C', 'Am', 'Dm'], { pad: .012, bass: 'one', arp: 1, arpV: .035, skip: .35 });
section(Lx(14, 0), C_END, ['Dm', 'Bb', 'C', 'C'], { pad: .013, bass: 'one', arp: 1, arpV: .03, skip: .45, eighths: false });
// R1: the recap — a hush, the recorder's tune
section(C_END, R1_END, ['Fmaj7', 'Bb', 'Dm7', 'C', 'Fmaj7'], { pad: .014, bass: 'one' });
// D: colchicine — a little mysterious, then the doubling lifts; seeds, seedlings, the fridge
section(R1_END, Lx(17, 0), ['Dm', 'Bbmaj7', 'Gm7', 'A7'], { pad: .013, bass: 'one', arp: 1, arpV: .032, skip: .4 });
section(Lx(17, 0), Lx(18, 0), ['F', 'C', 'Dm', 'Bb'], { pad: .011, bass: 'pulse', groove: .05, arp: 1, arpV: .04, skip: .2 });
section(Lx(18, 0), D_END, ['Bb', 'C', 'F', 'F'], { pad: .011, bass: 'pulse', groove: .055, arp: 1, arpV: .04, skip: .25 });
// E: the melon field — oom-pah; winter; year two; the 3n cell goes off-key; one in a thousand; every year; heritable or not
const WIN0 = Lx(21, 8.4), WIN1 = Lx(22, -.5);
section(D_END, WIN0, ['F', 'C', 'Bb', 'F', 'Dm', 'Gm7', 'C7', 'F'], { pad: .01, bass: 'oompah', groove: .05, arp: 1, arpV: .036, skip: .3 });
section(WIN0, WIN1, ['Fmaj7', 'Bbmaj7'], { pad: .015 });
for (let i = 0; i < 9; i++) toy(WIN0 + .4 + i * .21 + hash(i) * .1, [96, 93, 89, 91, 88, 84, 86, 81, 84][i], .02, hash(i + 3) - .5);   // snow
section(WIN1, Lx(23, 0), ['F', 'Bb', 'C', 'F'], { pad: .01, bass: 'oompah', groove: .05, arp: 1, arpV: .036, skip: .25 });
section(Lx(23, 0), Lx(23, 8.4), ['Dm', 'Db', 'Dm', 'E7'], { pad: .013, bass: 'one', arp: 1, arpV: .034, skip: .25, lurch: 1 });
section(Lx(23, 8.4), Lx(24, 0), ['Db', 'E7', 'Db', 'A7'], { pad: .014, bass: 'walk', arp: 1, arpV: .03, skip: .15, lurch: 1 });
section(Lx(24, 0), Lx(24, 9.2), ['Dm', 'Bb', 'Gm7', 'A7'], { pad: .013, bass: 'one', arp: 1, arpV: .03, skip: .45, eighths: false });
section(Lx(24, 9.2), Lx(25, 0), ['F', 'C'], { pad: .012, bass: 'one', arp: 1, arpV: .035, oct: 12, skip: .3 });
section(Lx(25, 0), Lx(25, 7.7), ['F', 'Am', 'Bb', 'C'], { pad: .011, bass: 'oompah', groove: .05, arp: 1, arpV: .036, skip: .25 });
section(Lx(25, 7.7), Lx(26, 0), ['Fmaj7', 'Dm7'], { pad: .014, bass: 'one' });
section(Lx(26, 0), E_END, ['F', 'Bb', 'C', 'F'], { pad: .011, bass: 'pulse', groove: .05, arp: 1, arpV: .04 });
// R2: the second recap, the tune again
section(E_END, R2_END, ['Fmaj7', 'Bb', 'Dm7', 'C', 'Fmaj7'], { pad: .014, bass: 'one', arp: 1, arpV: .022, skip: .6 });
// F: haploid breeding — brisk and clean
section(R2_END, Lx(29, 0), ['Bb', 'C', 'F', 'Dm'], { pad: .011, bass: 'pulse', groove: .055, arp: 1, arpV: .04, skip: .2 });
section(Lx(29, 0), Lx(30, 0), ['F', 'C', 'Bb', 'C'], { pad: .011, bass: 'walk', groove: .06, arp: 1, arpV: .042 });
section(Lx(30, 0), F_END, ['F', 'Dm', 'Bb', 'C'], { pad: .011, bass: 'pulse', groove: .05, strum: .016, arp: 1, arpV: .035, skip: .3 });
// G: the porch at evening, the tune comes back and lands on three voices
section(F_END, DUR - 3.4, ['F', 'Bb', 'Gm7', 'C'], { pad: .012, bass: 'pulse', groove: .045, arp: 1, arpV: .04, skip: .2 });
accord(DUR - 3.4, 2.8, CH.Fmaj7, .016); strum(DUR - 3.4, CH.F, .03); tuba(DUR - 3.4, 41, .1, 2.6);

// ---------- the recap tune: its last note opens into three voices ----------
const TUNE = [[0, 72, 1], [1, 77, .5], [1.5, 76, .5], [2, 74, 1], [3, 77, .5], [3.5, 81, 1.8]];
const tune = (t, v = .045) => { TUNE.forEach(([b, m, d]) => recorder(t + b * BEAT, m, d * BEAT * .95, v)); recorder(t + 3.5 * BEAT + .06, 77, 1.8 * BEAT, v * .7, -.35); recorder(t + 3.5 * BEAT + .12, 72, 1.8 * BEAT, v * .6, .4); };
tune(Lx(15, 1.0)); tune(Lx(15, 7.6), .038);
tune(Lx(27, 1.2)); tune(Lx(27, 8.0), .038);
tune(Lx(31, 5.4), .046);

// ---------- stingers on the picture ----------
// A
chop(Lx(1, 1.35), .12); boing(Lx(1, 2.3), 60, .035); pop(Lx(1, 4.0), .05, 650); slideW(Lx(1, 4.4), 72, 79, .25, .02);
thud(Lx(1, 6.6), .08); gliss(Lx(1, 7.2), [77, 81, 84, 89, 93, 89, 84, 81], .14, .022); honk(Lx(1, 10.6));
whoosh(Lx(2, .8), 1.2, .05); toy(Lx(2, 1.9), 89, .035); toy(Lx(2, 2.0), 93, .03);
for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) toy(Lx(2, 4.0 + i * 2.2) + j * .18, [77, 81, 84][j] + 12 * i, .018, (j - 1) * .4);   // 2 rows, then 3
toy(Lx(2, 9.4), 84, .03); toy(Lx(2, 9.6), 84, .025); honk(Lx(2, 11.6), .03);
pop(Lx(3, 2.4), .05, 420); pop(Lx(3, 4.2), .05, 820); sparkle(Lx(3, 7.0), 4, 84, .018);
// B
slideW(Lx(4, 6.0), 79, 67, .5, .025); pop(Lx(4, 9.1), .04, 700); pop(Lx(4, 9.25), .04, 760);        // deletion, duplication
slideW(Lx(5, .5), 72, 84, .9, .02); slideW(Lx(5, 1.5), 84, 72, .9, .02);                             // inversion: turned round
pop(Lx(5, 5.4), .04, 600, -.4); pop(Lx(5, 5.6), .04, 900, .4); wood(Lx(5, 5.8), .04);                 // translocation: swap
slideW(Lx(6, 1.6), 67, 60, .4, .025); slideW(Lx(6, 4.2), 79, 84, .25, .02); slideW(Lx(6, 4.5), 84, 76, .5, .02);   // the tip lost; a mew
buzz(Lx(6, 6.6), 1.4, .018); thud(Lx(6, 7.9), .06); pop(Lx(6, 9.4), .04, 720); boing(Lx(6, 11.0), 67, .03);
sparkle(Lx(7, 8.2), 5, 84, .018);
for (let i = 0; i < 3; i++) honk(Lx(8, 3.0 + i * 1.6), .026); slideW(Lx(8, 9.4), 72, 65, .8, .015);
// C
for (let i = 0; i < 12; i++) pop(Lx(9, .8) + i * .12, .02, 600 + i * 40, (i / 12) - .5); pop(Lx(9, 4.6), .05, 500); honk(Lx(9, 5.2), .025);
for (let i = 0; i < 4; i++) toy(Lx(9, 8.0) + i * .5, [77, 81, 84, 89][i], .025, (i - 1.5) * .3);
buzz(Lx(10, 1.6), 1.2, .016); thud(Lx(10, 2.8), .05); for (let i = 0; i < 4; i++) toy(Lx(10, 8.0) + i * .9, [84, 86, 88, 89][i], .022);
pop(Lx(11, 2.0), .04, 560); pop(Lx(11, 2.2), .04, 720); chop(Lx(11, 3.0), .05);
for (let g = 0; g < 3; g++) for (let j = 0; j < [3, 4, 6][g]; j++) toy(Lx(11, 7.0 + g * 1.4) + j * .08, 77 + j * 2 + g * 3, .016, (j / 6) - .5);
for (let i = 0; i < 3; i++) strum(Lx(12, 1.0 + i * 2.6), CH[['F', 'Bb', 'C'][i]], .022);
boing(Lx(12, 9.8), 55, .04); sparkle(Lx(12, 10.4), 4, 84, .018);
buzz(Lx(13, 5.0), 1.6, .014); pop(Lx(13, 2.4), .04, 900);
slideW(Lx(14, 3.0), 79, 72, .5, .02); slideW(Lx(14, 6.4), 72, 62, 1.2, .02); honk(Lx(14, 8.6), .03);
// R1
for (let i = 0; i < 5; i++) toy(Lx(15, [1.3, 2.9, 4.5, 5.9, 7.2][i]), [77, 79, 81, 84, 89][i], .03, (i - 2) * .3);
// D
sparkle(Lx(16, 2.0), 3, 81, .018); for (let i = 0; i < 4; i++) pop(Lx(16, 5.0) + i * .35, .03, 900 + i * 80);
slideW(Lx(16, 7.4), 79, 70, .6, .02); honk(Lx(16, 7.9), .03);
drip(Lx(17, 1.0), .04); for (let i = 0; i < 4; i++) wood(Lx(17, 3.0) + i * .45, .035, (i / 4) - .5, 1100);   // replicate
slideW(Lx(17, 6.0), 65, 77, .9, .02); honk(Lx(17, 7.6), .025); sparkle(Lx(17, 11.0), 5, 84, .022);
drip(Lx(18, 1.45), .04, -.3); drip(Lx(18, 3.2), .04, .1); thud(Lx(18, 5.2), .05); for (let i = 0; i < 5; i++) toy(Lx(18, 6.2) + i * .12, 96 - i * 2, .014, .4);
toy(Lx(18, 10.0), 89, .03); toy(Lx(18, 10.15), 93, .025);
// E
drip(Lx(19, 5.6), .045); gliss(Lx(19, 6.8), [65, 69, 72, 77, 81, 84], .2, .025); sparkle(Lx(19, 8.8), 5, 84, .02);
for (let i = 0; i < 4; i++) boing(Lx(19, 9.0) + i * .14, 62 + i * 3, .014, (i - 1.5) * .3);
toy(Lx(20, -.2), 84, .03); slideW(Lx(20, 2.5), 70, 82, .6, .016); for (let i = 0; i < 6; i++) shaker(Lx(20, 3.2) + i * .22, .03, .3);   // the brush
slideW(Lx(20, 3.6), 82, 70, .6, .016); for (let i = 0; i < 6; i++) shaker(Lx(20, 4.4) + i * .2, .03, -.2);
pop(Lx(20, 7.2), .04, 760); toy(Lx(20, 9.6), 77, .03); toy(Lx(20, 9.75), 81, .03); toy(Lx(20, 9.9), 84, .03);   // 22 + 11 = 33
slideW(Lx(21, .1), 60, 72, 1.5, .018); pop(Lx(21, 1.9), .04, 600); for (let i = 0; i < 3; i++) toy(Lx(21, 3.0) + i * .1, [77, 81, 84][i], .025);
for (let i = 0; i < 3; i++) pop(Lx(22, .4) + i * .35, .03, 520 + i * 60); gliss(Lx(22, 1.8), [65, 69, 72, 77, 81], .3, .022);
slideW(Lx(22, 4.4), 70, 82, .6, .016); for (let i = 0; i < 8; i++) shaker(Lx(22, 5.2) + i * .22, .03, .2);
for (let i = 0; i < 9; i++) toy(Lx(22, 10.0) + i * .22, 89 + (i % 3) * 3, .012, (i / 9) - .5); slideW(Lx(22, 11.9), 60, 72, 1.3, .018);
for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) pop(Lx(23, 2.4 + k * .3 + j * .08), .025, 500 + k * 150 + j * 40, (k - 1) * .4);
for (let k = 0; k < 3; k++) honk(Lx(23, 7.2 + k * .15), .02);
for (let i = 0; i < 10; i++) boing(Lx(23, 8.5) + i * .11, 55 + ((i * 5) % 13), .012, hash(i) - .5);   // the tangle
slideW(Lx(23, 10.0), 72, 60, .8, .02, -.3); slideW(Lx(23, 10.2), 72, 79, .7, .018, .3);
for (let i = 0; i < 11; i++) pop(Lx(24, .3) + i * .2, .02, 600 + i * 30, (i / 11) - .5);
for (let i = 0; i < 24; i++) shaker(Lx(24, 3.1) + i * .062, .02, (i / 24) - .5); toy(Lx(24, 4.5), 96, .04); toy(Lx(24, 4.6), 101, .03);
slideW(Lx(24, 5.6), 72, 55, 1.6, .016);
whoosh(Lx(24, 9.0), .8, .04); toy(Lx(24, 11.6), 84, .03); toy(Lx(24, 11.75), 88, .03); toy(Lx(24, 11.9), 91, .03);   // the idea
for (let i = 0; i < 4; i++) pop(Lx(25, .3 + i * .6), .035, 520 + i * 90, (i - 1.5) * .3);
for (let i = 0; i < 8; i++) toy(Lx(25, 3.0 + i * .5), [77, 81, 84, 81, 77, 81, 84, 89][i], .018, (i / 8) - .5);
whoosh(Lx(25, 7.6), 1.0, .035); slideW(Lx(25, 8.3), 65, 72, 1.0, .012);
pop(Lx(26, .7), .04, 560); sparkle(Lx(26, 2.6), 4, 84, .022);
for (let i = 0; i < 6; i++) shaker(Lx(26, 5.0) + i * .17, .03, .3); pop(Lx(26, 6.3), .05, 480); pop(Lx(26, 8.0), .04, 620);
slideW(Lx(26, 9.4), 77, 70, .5, .014); pop(Lx(26, 9.9), .04, 520); honk(Lx(26, 10.4), .03);
// R2
for (let i = 0; i < 5; i++) toy(Lx(27, [.5, 3.4, 5.2, 7.4, 9.6][i]), [77, 81, 79, 84, 89][i], .028, (i - 2) * .3);
// F
drip(Lx(28, .5), .03); pop(Lx(28, 2.2), .04, 640); pop(Lx(28, 4.6), .035, 540); pop(Lx(28, 4.8), .035, 600); pop(Lx(28, 5.6), .04, 720);
slideW(Lx(28, 6.6), 74, 84, .9, .016); for (let i = 0; i < 3; i++) pop(Lx(28, 7.8 + i * .25), .03, 700 + i * 90);
drip(Lx(28, 9.7), .04); sparkle(Lx(28, 10.4), 5, 84, .02);
pop(Lx(29, .4), .04, 560); toy(Lx(29, 1.6), 84, .025); toy(Lx(29, 2.1), 84, .025);
for (let i = 0; i < 4; i++) toy(Lx(29, 4.0 + i * .15), 81, .02, (i - 1.5) * .3);
for (let i = 0; i < 7; i++) wood(Lx(29, 5.6) + i * .34, .03, (i / 7) - .5, 700 + i * 50);           // the long climb
wood(Lx(29, 8.6), .04, 0, 900); wood(Lx(29, 9.0), .045, 0, 1200); sparkle(Lx(29, 10.0), 4, 84, .022);
for (let i = 0; i < 3; i++) pop(Lx(30, .2 + i * .15), .03, 600 + i * 80); pop(Lx(30, 2.6), .04, 500); boing(Lx(30, 3.6), 55, .04);
sparkle(Lx(30, 4.6), 5, 84, .018); pop(Lx(30, 6.0), .04, 640); pop(Lx(30, 8.6), .04, 560); pop(Lx(30, 9.3), .04, 760);
whoosh(Lx(30, 10.0), .5, .035); for (let i = 0; i < 4; i++) toy(Lx(30, 11.0 + i * .12), 81, .02, (i - 1.5) * .3);
// G
chop(Lx(31, 1.5), .04); toy(Lx(31, 2.2), 89, .02); whoosh(Lx(31, 3.3), .7, .03);
for (let i = 0; i < 3; i++) toy(Lx(31, 4.1 + i * .4), [77, 81, 84][i], .028, (i - 1) * .3);
toy(Lx(31, 7.4), 89, .03); toy(Lx(31, 7.55), 93, .03);
gliss(DUR - 2.5, [89, 84, 81, 77], .12, .028);                                                  // iris out

// ---------- reverb, ducking under the voice, breathing up in the gaps ----------
function verb(x, off) {
  const out = new Float32Array(N), combs = [1201, 1291, 1372, 1453].map(d => ({ d: d + off, b: new Float32Array(d + off), i: 0, s: 0 }));
  for (let n = 0; n < N; n++) { let y = 0; for (const c of combs) { const v = c.b[c.i]; c.s = v * .65 + c.s * .35; c.b[c.i] = x[n] + c.s * .83; c.i = (c.i + 1) % c.d; y += v; } out[n] = y / 4; }
  for (const d of [589 + off, 467 + off]) { const bf = new Float32Array(d); let i = 0; for (let n = 0; n < N; n++) { const v = bf[i], u = out[n] + v * .5; bf[i] = u; out[n] = v - u * .5; i = (i + 1) % d; } }
  return out;
}
function readWav(p) { const b = readFileSync(p); let o = 12, data; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'data') { data = b.subarray(o + 8, o + 8 + n); break; } o += 8 + n; } const s = new Float32Array(data.length / 2); for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768; return s; }
const vo = readWav('assets/watermelon_vo.wav');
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
writeWav('assets/watermelon_bgm.wav', n => Lc[n], n => Rc[n], MUSIC);
writeWav('assets/watermelon_mix.wav', n => Lc[n] * MUSIC + (vo[n] || 0) * 1.05, n => Rc[n] * MUSIC + (vo[n] || 0) * 1.05, 1);
spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'assets/watermelon_mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', 'assets/watermelon_mix_n.wav'], { stdio: 'inherit' });
renameSync('assets/watermelon_mix_n.wav', 'assets/watermelon_mix.wav');
console.log('wrote assets/watermelon_bgm.wav and assets/watermelon_mix.wav');
