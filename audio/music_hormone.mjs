// audio/music_hormone.mjs: the score for "Pip讲激素调节" (src/scenes/hormone.js), synthesised from scratch.
//   node tools/make.mjs hormone vo && node tools/make.mjs hormone music   → assets/hormone_bgm.wav and assets/hormone_mix.wav
// Its own palette (not mRNA's kalimba/glock, meiosis's e-piano/marimba/harp/flute, tca's vibraphone/guitar/music box,
// amnesia's felt piano/glass harmonica, atp's steel pan/harmonium/cajón/ocarina, mitosis's pizzicato/clarinet/claves,
// watermelon's ukulele/accordion/tuba/bongos/toy piano/slide whistle/recorder, nor antibiotic's harpsichord/bassoon/timpani/
// bells/muted trumpet): a mandolin (a bright Karplus–Strong pick, tremolo on long notes) for the arpeggios, a soft "aah"
// choir pad (saws through two vowel formants), a plucked upright bass, woodblock and egg shaker for the groove, and the
// quarrel itself as call and response: an oboe for glucagon (it pulls up) against a horn for insulin (it presses down).
// The horn also gives the thyroid's chain of command a three-step motif, each step lower and louder; a celesta rings the
// ✓s, the counts and the recap tune. A major, 94 bpm = PROJECT.bpm; the night, the broken islet and the goitre lean into
// F♯ minor. Each section follows a voice line (times read from videos/hormone.json, like the scenes' L(i, d)); the music
// ducks under the voice and breathes up between sections.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const MAN = JSON.parse(readFileSync('videos/hormone.json', 'utf8')), ST = MAN.voice.starts, Lx = (i, d = 0) => ST[i - 1] + d;
const SR = 44100, DUR = MAN.duration, N = Math.round(SR * DUR), BEAT = 60 / MAN.bpm, BAR = 4 * BEAT, TAU = Math.PI * 2;
const Lc = new Float32Array(N), Rc = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
let seed = 71; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function add(t, len, pan, fn) {
  const i0 = Math.floor(t * SR), n = Math.floor(len * SR), gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && i0 + i < N; i++) { if (i0 + i < 0) continue; const v = fn(i / SR); Lc[i0 + i] += v * gl; Rc[i0 + i] += v * gr; }
}
// the scene's shot edges, the same arithmetic as hormone.js
const A_END = Lx(4) - 1.6, B_END = Lx(7) - 1.6, C_END = Lx(13) - 1.6, D_END = Lx(19) - 1.6, R1_END = Lx(20) - 1.6, E_END = Lx(23) - 1.6,
  F_END = Lx(28) - 1.6, G_END = Lx(31) - 1.6, R2_END = Lx(32) - 1.6;

// ---------- instruments ----------
function reson(f, q) {                                                     // a two-pole band-pass, about unity gain at f
  const w = TAU * f / SR, r = Math.exp(-w / (2 * q)), a1 = -2 * r * Math.cos(w), a2 = r * r, g = Math.hypot(1 - r * Math.cos(2 * w), r * Math.sin(2 * w));
  let y1 = 0, y2 = 0; return x => { const y = x * (1 - r) - a1 * y1 - a2 * y2; y2 = y1; y1 = y; return y * g; };
}
function mando(t, m, v = .04, pan = 0, len = .9) {                         // mandolin: a bright pick with a little click
  const f = hz(m), P = Math.max(2, Math.round(SR / f)), b = new Float32Array(P); let i = 0, lp = 0;
  for (let k = 0; k < P; k++) { lp += ((rnd() * 2 - 1) - lp) * .72; b[k] = lp; }
  add(t, len, pan, tt => { const j = i % P, k = (i + 1) % P, y = (b[j] * .55 + b[k] * .45) * .9972; b[j] = y; i++;
    return v * (y + (tt < .004 ? (rnd() * 2 - 1) * .5 * (1 - tt / .004) : 0)) * (tt > len - .08 ? Math.max(0, (len - tt) / .08) : 1); });
}
const trem = (t, m, len, v = .022, pan = 0) => { for (let k = 0; k * BEAT / 4 < len; k++) mando(t + k * BEAT / 4, m, v * (k % 2 ? .75 : 1) * (.7 + .3 * Math.sin(Math.PI * Math.min(1, k * BEAT / 4 / len))), pan, BEAT / 4 + .05); };
function choir(t, len, ms, v = .008) {                                     // an "aah" pad: detuned saws through two vowel formants
  ms.forEach((m, j) => { for (const det of [-.07, .07]) { const f = hz(m + det), F1 = reson(760, 5), F2 = reson(1180, 7), F3 = reson(2600, 9); let ph = rnd();
    add(t, len + .8, (j / (ms.length - 1 || 1)) - .5, tt => { const a = Math.min(1, tt / .5) * (tt > len ? Math.exp(-(tt - len) / .35) : 1), vib = 1 + .004 * Math.sin(TAU * 4.8 * tt + j * 2 + det * 20);
      ph = (ph + f * vib / SR) % 1; const x = 2 * ph - 1; return v * a * (F1(x) * 1.0 + F2(x) * .6 + F3(x) * .2) * 2.2; }); } });
}
function ubass(t, m, v = .08, len = BEAT * .95, pan = -.1) {               // upright bass: a dark pluck and the body's thump
  const f = hz(m), P = Math.max(2, Math.round(SR / f)), b = new Float32Array(P); let i = 0, lp = 0;
  for (let k = 0; k < P; k++) { lp += ((rnd() * 2 - 1) - lp) * .3; b[k] = lp; }
  add(t, len + .1, pan, tt => { const j = i % P, k = (i + 1) % P, y = (b[j] * .5 + b[k] * .5) * .9955; b[j] = y; i++;
    return v * (y * 1.6 + .5 * Math.sin(TAU * f * tt) * Math.exp(-tt * 7)) * (tt > len ? Math.exp(-(tt - len) / .04) : 1); });
}
function oboe(t, m, len, v = .035, pan = .25, bend = 0) {                  // oboe: a narrow pulse through a nasal band; glucagon's voice
  const f0 = hz(m), F1 = reson(1150, 4), F2 = reson(2900, 6); let ph = 0;
  add(t, len + .15, pan, tt => { const a = Math.min(1, tt / .05) * (tt > len ? Math.exp(-(tt - len) / .06) : 1), vib = 1 + .007 * Math.sin(TAU * 5.4 * tt) * Math.min(1, tt / .35),
    f = f0 * Math.pow(2, bend * Math.min(1, tt / Math.max(.01, len)) / 12) * vib; ph = (ph + f / SR) % 1; const x = ph < .16 ? 1 : -.19;
    return v * a * (F1(x) * 1.4 + F2(x) * .5 + x * .08); });
}
function horn(t, m, len, v = .04, pan = -.25, bend = 0) {                  // French horn: a saw whose filter opens with the breath; insulin's voice
  const f0 = hz(m); let ph = 0, lp = 0, lp2 = 0;
  add(t, len + .25, pan, tt => { const a = Math.min(1, tt / .09) * (tt > len ? Math.exp(-(tt - len) / .12) : 1), c = .015 + .07 * a * Math.min(1, tt / .15),
    f = f0 * Math.pow(2, bend * Math.min(1, tt / Math.max(.01, len)) / 12) * (1 + .003 * Math.sin(TAU * 4.6 * tt)); ph = (ph + f / SR) % 1;
    lp += ((2 * ph - 1) - lp) * c; lp2 += (lp - lp2) * c * 1.6; return v * a * lp2 * 3.2; });
}
const cel = (t, m = 81, v = .024, pan = 0, len = 2.4) => { const f = hz(m); add(t, len, pan, tt => v * Math.min(1, tt / .002) * (Math.exp(-tt / 1.0) * Math.sin(TAU * f * tt)
  + .35 * Math.exp(-tt / .45) * Math.sin(TAU * f * 2 * tt + .4) + .4 * Math.exp(-tt / .08) * Math.sin(TAU * f * 4.01 * tt) + .12 * Math.exp(-tt / .04) * Math.sin(TAU * f * 6.9 * tt))); };
const wblock = (t, m = 84, v = .03, pan = 0) => { const f = hz(m); add(t, .12, pan, tt => v * (Math.sin(TAU * f * tt + 3 * Math.exp(-tt * 300)) * Math.exp(-tt * 55) + .3 * (rnd() * 2 - 1) * Math.exp(-tt * 900))); };
const shaker = (t, len = .09, v = .012, pan = .3) => { let hp = 0, p = 0; add(t, len, pan, tt => { const x = rnd() * 2 - 1; hp = .55 * (hp + x - p); p = x; const k = tt / len; return v * hp * Math.min(1, k * 8) * Math.pow(1 - k, 1.6); }); };
const shake = (t, n, step, v = .016) => { for (let i = 0; i < n; i++) shaker(t + i * step, step * 1.4, v * (i % 2 ? .7 : 1), .3 - .6 * (i % 2)); };
const blip = (t, m = 84, v = .016, pan = 0, len = .08) => { const f = hz(m); let ph = 0; add(t, len * 1.4, pan, tt => { ph = (ph + f / SR) % 1; return v * Math.sin(TAU * ph) * Math.exp(-tt / len * 2.5) * Math.min(1, tt / .002); }); };
const zap = (t, m0, m1, len, v = .014, pan = 0) => { let ph = 0; add(t, len, pan, tt => { const k = tt / len; ph = (ph + hz(m0 + (m1 - m0) * k) / SR) % 1; return v * Math.sin(TAU * ph) * (1 - k) * Math.min(1, tt / .004); }); };
const thump = (t, v = .08, m = 33) => { add(t, .5, 0, tt => v * Math.sin(TAU * hz(m) * tt * (1 + .6 * Math.exp(-tt * 18))) * Math.exp(-tt * 7)); };
function whoosh(t, len, v = .05) { let lp = 0, bp = 0; add(t, len, 0, tt => { const k = tt / len, c = .03 + .3 * k; lp += ((rnd() * 2 - 1) - lp) * c; bp += (lp - bp) * .4; return v * Math.sin(k * Math.PI) * (lp - bp) * 3; }); }
const gliss = (t, ms, step = .07, v = .026) => ms.forEach((m, i) => mando(t + i * step, m, v, (i / ms.length) - .5, .8));
const sparkle = (t, ms, step = .09, v = .014) => ms.forEach((m, i) => cel(t + i * step, m, v, (i / Math.max(1, ms.length - 1)) - .5, 1.6));
const count = (t, n, step, m0 = 76, dm = 1, v = .013) => { for (let i = 0; i < n; i++) cel(t + i * step, m0 + i * dm, v, (i / Math.max(1, n - 1)) - .5, 1.0); };
const yes = (t, v = .024) => { cel(t, 88, v, .2); cel(t + .09, 93, v * .7, -.2); };                       // the ✓
const no = (t, v = .03) => { oboe(t, 64, .2, v, 0); oboe(t + .26, 60, .5, v, 0, -1); };                  // the ✗: a sagging oboe
const bonk = (t, v = .03) => { wblock(t, 64, v); wblock(t + .07, 59, v * .6); };                       // bounced off
// the quarrel: the horn presses down (insulin), the oboe pulls up (glucagon)
const press = (t, v = .036, r = 57) => { horn(t, r + 7, BEAT * .45, v); horn(t + BEAT * .5, r + 4, BEAT * .45, v); horn(t + BEAT, r, BEAT * .9, v); };
const pull = (t, v = .03, r = 69) => { oboe(t, r, BEAT * .45, v); oboe(t + BEAT * .5, r + 4, BEAT * .45, v); oboe(t + BEAT, r + 7, BEAT * .9, v); };
// the chain of command: three steps, each lower and louder (amplification)
const command = (t, v = .03, step = BEAT) => { [[76, 1], [69, 1.35], [64, 1.8]].forEach(([m, k], i) => horn(t + i * step, m - 12, step * .85, v * k, -.3 + i * .3)); };

// ---------- harmony: A major (and F♯ minor) ----------
const CH = { A: [57, 61, 64, 69], Amaj7: [57, 61, 64, 68], D: [54, 57, 62, 66], Dmaj7: [54, 57, 61, 62], E: [52, 56, 59, 64], E7: [52, 56, 59, 62], Esus: [52, 57, 59, 64],
  Fm: [54, 57, 61, 66], Fm7: [52, 57, 61, 64], Bm: [54, 59, 62, 66], Bm7: [54, 57, 62, 64], Cm: [52, 56, 61, 64], C7: [53, 56, 59, 65], G: [55, 59, 62, 67] };   // Fm = F♯m, Cm = C♯m
const ROOT = { A: 45, Amaj7: 45, D: 38, Dmaj7: 38, E: 40, E7: 40, Esus: 40, Fm: 42, Fm7: 42, Bm: 47, Bm7: 47, Cm: 37, C7: 37, G: 43 };
// style: choir pad v, bass ('one' | 'pulse' | 'walk'), mandolin arp (+ pattern), woodblock/shaker groove
function section(t0, t1, prog, st = {}) {
  let bar = 0;
  for (let t = t0; t < t1 - .25; t += BAR, bar++) {
    const name = prog[bar % prog.length], ch = CH[name], len = Math.min(BAR, t1 - t), r = ROOT[name];
    choir(t, len, ch, st.pad ?? .006);
    for (let b = 0; b < 4; b++) {
      const tb = t + b * BEAT; if (tb >= t1 - .05) break;
      if (st.bass === 'one' && b === 0) ubass(tb, r, .085, BEAT * 3.0);
      if (st.bass === 'pulse' && b % 2 === 0) ubass(tb, r + (b ? 7 : 0), .08, BEAT * 1.4);
      if (st.bass === 'walk') ubass(tb, r + [0, 4, 7, 9][b] - (name.startsWith('Fm') || name.startsWith('Bm') || name.startsWith('Cm') ? [0, 1, 0, 1][b] : 0), .075, BEAT * .8);
      if (st.groove) { if (b === 1 || b === 3) wblock(tb, b === 1 ? 84 : 79, st.groove * .6, .15); shaker(tb, BEAT * .4, st.groove * .35); shaker(tb + BEAT / 2, BEAT * .3, st.groove * .25, -.3); }
      if (st.arp) {
        const pat = st.pat || [0, 2, 1, 3, 2, 1, 3, 2], per = st.eighths === false ? 1 : 2;
        for (let e = 0; e < per; e++) { const i = b * per + e, m = ch[pat[i % pat.length]] + 12 + (st.oct || 0); if (st.skip && hash(i + bar * 16 + t0) < st.skip) continue;
          mando(tb + e * BEAT / per, m, (st.arpV ?? .032) * (e ? .8 : 1), ((i % 4) - 1.5) * .25, .85); }
      }
    }
  }
}

// A: the bowl, the spoonful in the blood; ten times as much, yet the level barely moves; the quarrel
section(0, Lx(2, 0), ['A', 'D', 'A', 'E'], { pad: .005, bass: 'pulse', arp: 1, arpV: .03, skip: .3 });
section(Lx(2, 0), Lx(3, -.4), ['Fm', 'D', 'Bm7', 'E'], { pad: .007, bass: 'walk', groove: .03, arp: 1, arpV: .032 });
section(Lx(3, -.4), A_END, ['A', 'Fm', 'D', 'E'], { pad: .007, bass: 'pulse', groove: .035, arp: 1, arpV: .03, skip: .25 });
// B: where blood sugar comes from, where it goes, the band
section(A_END, Lx(5, 0), ['D', 'A', 'E', 'A'], { pad: .006, bass: 'walk', groove: .03, arp: 1, arpV: .032, skip: .15 });
section(Lx(5, 0), Lx(6, 0), ['A', 'D', 'Bm7', 'E'], { pad: .006, bass: 'pulse', groove: .03, arp: 1, arpV: .034 });
section(Lx(6, 0), B_END, ['Fm', 'Bm', 'D', 'E'], { pad: .008, bass: 'one', arp: 1, arpV: .028, skip: .35 });
// C: the islets; one B cell senses the sugar; the stream and its target cells; the doors; glycogen; a five-minute life
section(B_END, Lx(8, -.3), ['Dmaj7', 'A', 'Dmaj7', 'E'], { pad: .008, bass: 'one', arp: 1, arpV: .03, skip: .3, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
section(Lx(8, -.3), Lx(9, -.4), ['A', 'E', 'Fm', 'D'], { pad: .006, bass: 'pulse', groove: .03, arp: 1, arpV: .032 });
section(Lx(9, -.4), Lx(10, -.5), ['D', 'A', 'Bm7', 'E'], { pad: .006, bass: 'walk', arp: 1, arpV: .032, skip: .15 });
section(Lx(10, -.5), Lx(11, -.5), ['A', 'D', 'A', 'E'], { pad: .006, bass: 'pulse', groove: .035, arp: 1, arpV: .034 });
section(Lx(11, -.5), Lx(12, -.5), ['D', 'E', 'Cm', 'Fm'], { pad: .007, bass: 'walk', arp: 1, arpV: .032, skip: .2 });
section(Lx(12, -.5), C_END, ['A', 'E', 'D', 'A'], { pad: .006, bass: 'pulse', groove: .03, arp: 1, arpV: .03, skip: .2 });
// D: the night — the brain drinks; glucagon wakes the liver; muscle won't share; the nagging; the nerve and adrenaline; the loop
section(C_END, Lx(14, -.3), ['Fm7', 'Dmaj7', 'Fm7', 'Esus'], { pad: .01, bass: 'one', arp: 1, arpV: .022, skip: .5, eighths: false });
section(Lx(14, -.3), Lx(15, -.4), ['Fm', 'D', 'Bm7', 'E'], { pad: .008, bass: 'walk', arp: 1, arpV: .03, skip: .2 });
section(Lx(15, -.4), Lx(16, -.4), ['Bm7', 'Fm', 'D', 'C7'], { pad: .008, bass: 'one', arp: 1, arpV: .026, skip: .35 });
section(Lx(16, -.4), Lx(17, -.2), ['A', 'Fm', 'D', 'E'], { pad: .007, bass: 'pulse', groove: .035, arp: 1, arpV: .03, skip: .2 });
section(Lx(17, -.2), Lx(18, 0), ['Fm', 'D', 'Bm', 'C7'], { pad: .008, bass: 'walk', groove: .03, arp: 1, arpV: .03, skip: .15 });
section(Lx(18, 0), D_END, ['D', 'A', 'E', 'A'], { pad: .008, bass: 'pulse', arp: 1, arpV: .03, skip: .2 });
// R1: the recap — a hush, the celesta's tune
section(D_END, R1_END, ['Amaj7', 'D', 'Fm7', 'E', 'Amaj7', 'D', 'Fm7', 'E'], { pad: .01, bass: 'one' });
// E: when it breaks — the islet attacked; 1921 and 1922; the cell that won't listen
section(R1_END, Lx(20, 10.0), ['Fm', 'Bm', 'Fm', 'C7'], { pad: .009, bass: 'one', arp: 1, arpV: .026, skip: .4 });
section(Lx(20, 10.0), Lx(21, 7.2), ['Bm7', 'Fm7', 'Dmaj7', 'Esus'], { pad: .011, bass: 'one', arp: 1, arpV: .02, skip: .55, eighths: false });
section(Lx(21, 7.2), Lx(22, -.3), ['D', 'A', 'Bm7', 'E', 'A'], { pad: .009, bass: 'pulse', arp: 1, arpV: .03, skip: .3 });
section(Lx(22, -.3), E_END, ['Bm7', 'Fm', 'D', 'C7'], { pad: .008, bass: 'walk', arp: 1, arpV: .028, skip: .3 });
// F: the thyroid's chain of command — the snow; TRH; TSH and the butterfly; warmth; the tiers
section(E_END, Lx(24, -.3), ['A', 'Fm7', 'Dmaj7', 'E'], { pad: .008, bass: 'one', arp: 1, arpV: .026, skip: .35, oct: 12, eighths: false });
section(Lx(24, -.3), Lx(25, 0), ['D', 'A', 'E', 'Fm'], { pad: .007, bass: 'walk', arp: 1, arpV: .03, skip: .2 });
section(Lx(25, 0), Lx(26, 0), ['D', 'E', 'A', 'A'], { pad: .007, bass: 'pulse', groove: .035, arp: 1, arpV: .034 });
section(Lx(26, 0), Lx(27, -.3), ['A', 'D', 'A', 'E'], { pad: .009, bass: 'pulse', groove: .03, arp: 1, arpV: .032, skip: .15 });
section(Lx(27, -.3), F_END, ['D', 'A', 'Bm7', 'E'], { pad: .007, bass: 'walk', arp: 1, arpV: .03, skip: .2, pat: [0, 3, 2, 3, 1, 3, 2, 3] });
// G: the brake; no iodine, no brake; the salt and the two spoons
section(F_END, Lx(29, -.3), ['A', 'E', 'D', 'A'], { pad: .007, bass: 'pulse', arp: 1, arpV: .03, skip: .2 });
section(Lx(29, -.3), Lx(29, 6.8), ['Fm', 'Bm', 'Fm', 'C7'], { pad: .009, bass: 'one', arp: 1, arpV: .026, skip: .35 });
section(Lx(29, 6.8), Lx(30, -.3), ['Bm', 'C7', 'Fm', 'C7'], { pad: .01, bass: 'walk', arp: 1, arpV: .03, skip: .1 });
section(Lx(30, -.3), G_END, ['A', 'D', 'E', 'A'], { pad: .007, bass: 'pulse', groove: .03, arp: 1, arpV: .032, skip: .2 });
// R2: the second recap, the tune again
section(G_END, R2_END, ['Amaj7', 'D', 'Fm7', 'E', 'Amaj7'], { pad: .01, bass: 'one', arp: 1, arpV: .018, skip: .6 });
// H: the next evening — the quarrel tiny and on time; the sun and moon go round
section(R2_END, DUR - 3.2, ['A', 'D', 'Fm', 'E'], { pad: .007, bass: 'pulse', groove: .028, arp: 1, arpV: .03, skip: .2 });
choir(DUR - 3.2, 2.6, CH.Amaj7, .007); gliss(DUR - 3.2, [57, 61, 64, 69, 73], .05, .019); ubass(DUR - 3.2, 45, .055, 2.4);

// ---------- the recap tune: horn and oboe agree on the last note ----------
const TUNE = [[0, 73, 1], [1, 76, .5], [1.5, 74, .5], [2, 73, 1], [3, 71, .5], [3.5, 69, 1.8]];
const tune = (t, v = .03) => { TUNE.forEach(([b, m, d]) => cel(t + b * BEAT, m + 12, v, .1, d * BEAT + 1.0)); TUNE.forEach(([b, m, d]) => mando(t + b * BEAT + .01, m, v * .5, -.2, d * BEAT));
  horn(t + 3.5 * BEAT, 57, 1.6 * BEAT, v * .9, -.4); oboe(t + 3.5 * BEAT, 69, 1.6 * BEAT, v * .7, .4); };
tune(Lx(19, .8)); tune(Lx(19, 7.6), .026);
tune(Lx(31, .5)); tune(Lx(31, 6.6), .025);
tune(Lx(32, 13.6), .021);

// ---------- stingers on the picture ----------
// A
mando(Lx(1, 1.4), 81, .02); mando(Lx(1, 1.55), 85, .016); count(Lx(1, 3.3), 6, .22, 79, 2, .01);          // chopsticks; starch snipped
sparkle(Lx(1, 4.9), [88, 85, 81, 76, 73], .22, .012); whoosh(Lx(1, 6.6), .7, .025); cel(Lx(1, 7.3), 81, .02);   // into the blood; the spoon
wblock(Lx(1, 12.4), 86, .03); cel(Lx(1, 12.5), 88, .018);                                                 // the gauge
for (let i = 0; i < 10; i++) mando(Lx(2, 2.5) + i * .19, 69 + i * 2, .018, (i / 9) - .5, .5);            // ten spoonfuls fly in
horn(Lx(2, 5.2), 57, 1.6, .02, -.2, 2); mando(Lx(2, 7.9), 76, .022); mando(Lx(2, 8.2), 78, .022); mando(Lx(2, 8.5), 81, .026);   // the lift; who?
horn(Lx(3, 1.4), 57, .5, .03); oboe(Lx(3, 2.9), 76, .4, .026); press(Lx(3, 4.8)); pull(Lx(3, 6.4));      // the two cells; the quarrel
yes(Lx(3, 11.6), .02);
// B
mando(Lx(4, 1.8), 76, .02); mando(Lx(4, 2.0), 81, .02); blip(Lx(4, 4.6), 79, .012); mando(Lx(4, 6.6), 78, .02); mando(Lx(4, 6.8), 83, .02);
cel(Lx(5, 1.6), 81, .016); sparkle(Lx(5, 2.6), [88, 91, 93], .3, .01); cel(Lx(5, 4.7), 78, .016); cel(Lx(5, 7.7), 76, .016);
yes(Lx(6, 2.6), .016); oboe(Lx(6, 4.6), 66, 1.0, .026, .2, -2); for (let i = 0; i < 4; i++) wblock(Lx(6, 7.2 + i * .45), 72, .016);
horn(Lx(6, 9.6), 50, 1.4, .022, -.2);
// C
whoosh(Lx(7, .8), .8, .025); sparkle(Lx(7, 1.6), [76, 81, 85, 88, 81, 85, 88, 93, 85, 88, 93, 97], .11, .009);
whoosh(Lx(7, 4.9), 1.0, .035); horn(Lx(7, 7.6), 57, .6, .028); oboe(Lx(7, 9.7), 76, .5, .024);
gliss(Lx(8, 2.8), [69, 73, 76, 81], .3, .02); count(Lx(8, 4.6), 4, .25, 81, 2, .01); wblock(Lx(8, 6.5), 79, .032); wblock(Lx(8, 6.6), 72, .02);
for (let i = 0; i < 6; i++) cel(Lx(8, 8.0) + i * .07, 93 - (i % 2) * 3, .008, (i / 6) - .5, .8);
for (let i = 0; i < 4; i++) { mando(Lx(8, 9.7) + i * .4, 81 + i * 2, .02, (i - 1.5) * .3, .5); blip(Lx(8, 9.8) + i * .4, 93, .008); }
bonk(Lx(9, 3.5)); yes(Lx(9, 6.9)); whoosh(Lx(9, 9.2), 1.0, .03); sparkle(Lx(9, 10.4), [81, 85, 88], .2, .01);
blip(Lx(10, 1.0), 84, .014); for (let i = 0; i < 6; i++) blip(Lx(10, 2.5) + i * .12, 88, .006); for (let i = 0; i < 4; i++) wblock(Lx(10, 5.0) + i * .3, 76 + i * 3, .018);
gliss(Lx(10, 9.0), [69, 73, 76, 81, 85, 88], .09, .02);
count(Lx(11, 2.4), 6, .2, 76, 1, .01); no(Lx(11, 6.9), .024); horn(Lx(11, 8.9), 64, .9, .024, -.2, -5); yes(Lx(11, 10.6), .018);
for (let i = 0; i < 6; i++) wblock(Lx(12, 1.0) + i * BEAT * .5, i % 2 ? 77 : 84, .016);                      // tick-tock: a short life
for (let i = 0; i < 4; i++) horn(Lx(12, 6.4) + i * BEAT, 57, BEAT * .4, .022); cel(Lx(12, 9.9), 81, .016);
// D
for (let i = 0; i < 12; i++) wblock(Lx(13, -.4) + i * .28, 84 - (i % 2) * 5, .012);                          // the clock spins
sparkle(Lx(13, 3.4), [73, 78, 81, 85], .12, .011); for (let i = 0; i < 6; i++) cel(Lx(13, 6.6) + i * .16, 88 - i * 2, .009, 0, 1.0);
horn(Lx(13, 7.9), 52, 2.2, .022, -.2, -3);
oboe(Lx(14, .3), 73, .5, .022); for (let i = 0; i < 6; i++) oboe(Lx(14, 2.0) + i * .12, 78 + (i % 2) * 2, .1, .016); whoosh(Lx(14, 2.6), .8, .035);
wblock(Lx(14, 4.9), 81, .024); gliss(Lx(14, 5.2), [88, 85, 81, 78, 76, 73], .15, .018); sparkle(Lx(14, 6.6), [81, 85, 88], .4, .01);
for (let i = 0; i < 8; i++) mando(Lx(14, 8.2) + i * .4, 69 + i * 2, .018, (i / 8) - .5, .5);
thump(Lx(15, 4.2), .05, 40); thump(Lx(15, 5.0), .05, 40); sparkle(Lx(15, 4.3), [85, 88, 91], .4, .008); bonk(Lx(15, 7.3)); no(Lx(15, 7.6), .026);
press(Lx(16, .6), .028); pull(Lx(16, 1.4), .024); horn(Lx(16, 2.2), 57, .4, .02); oboe(Lx(16, 2.9), 76, .4, .018);
horn(Lx(16, 5.8), 64, 1.2, .026, -.2, -2); wblock(Lx(16, 7.0), 64, .028); oboe(Lx(16, 9.0), 73, 1.2, .022, .2, 2); cel(Lx(16, 10.2), 88, .02);
for (let i = 0; i < 6; i++) mando(Lx(16, 10.6) + i * .22, 81, .014, .3 - i * .1, .3);
cel(Lx(17, .6), 76, .014); zap(Lx(17, 2.8), 64, 88, 2.2, .01); wblock(Lx(17, 6.8), 74, .024);
for (let i = 0; i < 4; i++) horn(Lx(17, 7.2) + i * .5, 64 + (i % 2) * 2, .3, .028, .3);
oboe(Lx(17, 9.2), 76, .6, .024); horn(Lx(17, 9.4), 64, .6, .028); yes(Lx(17, 10.4), .018);
for (let i = 0; i < 8; i++) mando(Lx(18, 1.9) + i * .38, [69, 73, 76, 81, 76, 73, 69, 64][i], .02, Math.sin(i * .8) * .5, .6);       // round the loop
for (const [o, k, up] of [[5.6, 1, 0], [6.4, 1, 1], [7.4, .7, 0], [8.4, .7, 1], [9.6, .45, 0], [10.6, .45, 1]]) up ? oboe(Lx(18, o), 76, .35, .02 * k) : horn(Lx(18, o), 57, .35, .024 * k);
cel(Lx(18, 11.6), 81, .018); cel(Lx(18, 11.75), 85, .014);
// R1
mando(Lx(19, 1.3), 81, .018); horn(Lx(19, 2.6), 57, .5, .024); oboe(Lx(19, 7.6), 76, .4, .02); wblock(Lx(19, 12.8), 81, .02);
// E
for (let i = 0; i < 7; i++) { wblock(Lx(20, 1.3) + i * .24, 60 + (i % 3) * 2, .018, (i / 7) - .5); blip(Lx(20, 1.35) + i * .24, 72, .008); }
oboe(Lx(20, 3.4), 69, 1.2, .022, .1, -2); whoosh(Lx(20, 4.4), .9, .035); horn(Lx(20, 6.2), 54, 1.6, .026, -.2, 3); horn(Lx(20, 6.2), 61, 1.6, .016, .2, 3);
choir(Lx(20, 10.2), 2.4, [54, 57, 62], .005);
whoosh(Lx(21, 4.4), .8, .02); sparkle(Lx(21, 5.4), [85, 81, 78, 73], .25, .01); yes(Lx(21, 6.7), .02); whoosh(Lx(21, 7.2), 1.0, .03);
sparkle(Lx(21, 11.4), [81, 78, 76, 73], .4, .01); sparkle(Lx(21, 12.4), [81, 85, 88, 93, 97], .18, .011);
for (let i = 0; i < 5; i++) wblock(Lx(22, .4 + i * .5), 74, .018, (i - 2) * .25); oboe(Lx(22, 3.9), 66, 1.0, .02, .2, -1);
whoosh(Lx(22, 7.8), 1.0, .03); count(Lx(22, 8.2), 8, .12, 76, 0, .008); horn(Lx(22, 10.8), 54, 1.2, .02, -.1);
// F
cel(Lx(23, .6), 81, .014); command(Lx(23, 3.0), .02, .8); whoosh(Lx(23, 5.6), .8, .035);
for (let i = 0; i < 10; i++) cel(Lx(23, 6.4) + i * .37, 93 + (i % 3) * 2 - (i % 2) * 5, .006, hash(i) - .5, 1.2); shake(Lx(23, 7.0), 10, .08, .01);
sparkle(Lx(23, 8.8), [76, 81, 85], .12, .011); whoosh(Lx(23, 9.8), 1.8, .025);
cel(Lx(24, 0), 76, .016); for (let i = 0; i < 3; i++) cel(Lx(24, 1.0 + i * .6), 81 + i * 4, .014, (i - 1) * .4); horn(Lx(24, 8.9), 57, 1.0, .026);
for (let i = 0; i < 12; i++) mando(Lx(25, .4) + i * .3, 76 + (i % 4) * 2, .016, (i / 12) - .5, .4); whoosh(Lx(25, 4.9), 2.0, .03);
wblock(Lx(25, 7.6), 79, .024); wblock(Lx(25, 7.95), 79, .02); wblock(Lx(25, 8.3), 84, .02);
choir(Lx(26, .2), 2.0, [57, 64, 69], .005); for (let i = 0; i < 8; i++) mando(Lx(26, .7) + i * .2, 81 + (i % 3) * 4, .012, hash(i + 3) - .5, .5);
for (let i = 0; i < 6; i++) cel(Lx(26, 4.5 + i * .3), 76 + i * 2, .012, (i / 5) - .5); shake(Lx(26, 7.0), 8, .1, .012);
whoosh(Lx(26, 8.0), .7, .025); sparkle(Lx(26, 9.6), [69, 73, 76, 81, 85, 88], .3, .01);
command(Lx(27, -.2), .022, 1.1); command(Lx(27, 3.0), .02, .8);
count(Lx(27, 6.4), 3, .12, 88, 0, .012); count(Lx(27, 7.2), 9, .06, 85, 0, .009); for (let i = 0; i < 18; i++) cel(Lx(27, 8.0) + i * .03, 79 + (i % 6) * 2, .006, hash(i) - .5, .9);
wblock(Lx(27, 9.2), 86, .02); wblock(Lx(27, 9.5), 84, .014);
// G
for (let i = 0; i < 3; i++) horn(Lx(28, 2.9) + i * .6, [52, 57, 64][i], .5, .02 * (1.5 - i * .3), .3 - i * .3);                    // back up the chain
wblock(Lx(28, 5.0), 64, .026); wblock(Lx(28, 6.0), 64, .026); gliss(Lx(28, 7.8), [81, 78, 76, 73], .5, .016);
horn(Lx(28, 10.2), 57, 1.6, .02, -.2, -2); cel(Lx(28, 12.2), 81, .016); cel(Lx(28, 12.35), 85, .012);
for (let i = 0; i < 4; i++) cel(Lx(29, .5 + i * .3), 85 + i * 3, .014, (i - 1.5) * .3); bonk(Lx(29, 2.9)); zap(Lx(29, 3.0), 76, 64, .5, .01);
gliss(Lx(29, 5.0), [88, 85, 81, 76, 73, 69], .2, .016);
for (let i = 0; i < 16; i++) mando(Lx(29, 6.9) + i * .12, 73 + (i % 4) * 2 + Math.floor(i / 4), .01 + i * .0008, hash(i) - .5, .3);
horn(Lx(29, 9.2), 54, 2.2, .024, -.2, 2); horn(Lx(29, 9.2), 60, 2.2, .018, .2, 2); thump(Lx(29, 11.0), .06, 35);
shake(Lx(30, .1), 12, BEAT / 4, .016); cel(Lx(30, 3.7), 85, .016); wblock(Lx(30, 4.2), 67, .022);
cel(Lx(30, 7.1), 85, .016); wblock(Lx(30, 7.7), 72, .02); yes(Lx(30, 8.2), .02); sparkle(Lx(30, 11.0), [81, 85, 88, 93], .22, .011);
// R2
mando(Lx(31, 1.2), 81, .016); for (let i = 0; i < 3; i++) horn(Lx(31, 6.4 + i), [64, 57, 52][i], .6, .018 * (1 + i * .3));
wblock(Lx(31, 10.3), 64, .02); wblock(Lx(31, 10.7), 64, .02); cel(Lx(31, 11.8), 81, .018);
// H
mando(Lx(32, .3), 81, .014); mando(Lx(32, .45), 85, .012); horn(Lx(32, 3.4), 57, .3, .012); oboe(Lx(32, 4.6), 76, .3, .01); horn(Lx(32, 5.8), 57, .25, .009);
sparkle(Lx(32, 8.8), [73, 76, 81, 85, 88], .7, .01); cel(Lx(32, 12.8), 88, .016); cel(Lx(32, 12.95), 93, .012);
gliss(DUR - 2.5, [85, 81, 76, 73, 69], .1, .016); cel(DUR - 1.4, 81, .011);                       // iris out

// ---------- reverb, ducking under the voice, breathing up in the gaps ----------
function verb(x, off) {
  const out = new Float32Array(N), combs = [1201, 1291, 1372, 1453].map(d => ({ d: d + off, b: new Float32Array(d + off), i: 0, s: 0 }));
  for (let n = 0; n < N; n++) { let y = 0; for (const c of combs) { const v = c.b[c.i]; c.s = v * .65 + c.s * .35; c.b[c.i] = x[n] + c.s * .83; c.i = (c.i + 1) % c.d; y += v; } out[n] = y / 4; }
  for (const d of [589 + off, 467 + off]) { const bf = new Float32Array(d); let i = 0; for (let n = 0; n < N; n++) { const v = bf[i], u = out[n] + v * .5; bf[i] = u; out[n] = v - u * .5; i = (i + 1) % d; } }
  return out;
}
function readWav(p) { const b = readFileSync(p); let o = 12, data; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'data') { data = b.subarray(o + 8, o + 8 + n); break; } o += 8 + n; } const s = new Float32Array(data.length / 2); for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768; return s; }
const vo = readWav('assets/hormone_vo.wav');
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
writeWav('assets/hormone_bgm.wav', n => Lc[n], n => Rc[n], MUSIC);
writeWav('assets/hormone_mix.wav', n => Lc[n] * MUSIC + (vo[n] || 0) * 1.05, n => Rc[n] * MUSIC + (vo[n] || 0) * 1.05, 1);
spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', 'assets/hormone_mix.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', 'assets/hormone_mix_n.wav'], { stdio: 'inherit' });
renameSync('assets/hormone_mix_n.wav', 'assets/hormone_mix.wav');
console.log('wrote assets/hormone_bgm.wav and assets/hormone_mix.wav');
