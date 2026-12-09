/**
 * Generates Rihla's original sound effects as small 16-bit mono WAV files.
 * No third-party audio, so there are no licensing worries.
 *
 *   node scripts/generate-sounds.js
 */
const fs = require('fs');
const path = require('path');

const RATE = 22050;
const OUT = path.join(__dirname, '..', 'assets', 'sounds');

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI -> Hz

/** A bell-ish tone: fundamental + soft harmonics with an exponential decay. */
function bell(buf, start, freq, dur, vol = 0.5, decay = 6) {
  const s0 = Math.floor(start * RATE);
  const n = Math.floor(dur * RATE);
  for (let i = 0; i < n && s0 + i < buf.length; i++) {
    const t = i / RATE;
    const attack = Math.min(1, t / 0.006);
    const env = attack * Math.exp(-decay * t);
    const v =
      Math.sin(2 * Math.PI * freq * t) * 0.7 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.2 * Math.exp(-3 * t) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.1 * Math.exp(-8 * t);
    buf[s0 + i] += v * env * vol;
  }
}

/** A short, soft "pluck"/click used for UI taps. */
function click(buf, start, freq, vol = 0.35) {
  const s0 = Math.floor(start * RATE);
  const n = Math.floor(0.05 * RATE);
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    buf[s0 + i] += Math.sin(2 * Math.PI * freq * t) * Math.exp(-70 * t) * vol;
  }
}

/** Filtered-noise swoosh, rising. */
function swoosh(buf, start, dur, vol = 0.25) {
  const s0 = Math.floor(start * RATE);
  const n = Math.floor(dur * RATE);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const p = t / dur;
    const alpha = 0.02 + 0.25 * p; // cutoff opens up
    lp += alpha * ((Math.random() * 2 - 1) - lp);
    const env = Math.sin(Math.PI * p);
    buf[s0 + i] += lp * env * vol * 2;
  }
}

function render(name, seconds, draw) {
  const buf = new Float32Array(Math.ceil(seconds * RATE));
  draw(buf);
  // normalise to -1 dBFS and add tiny fade out
  let peak = 0;
  for (const v of buf) peak = Math.max(peak, Math.abs(v));
  const gain = peak > 0 ? 0.89 / peak : 1;
  const fade = Math.floor(0.02 * RATE);
  const data = Buffer.alloc(buf.length * 2);
  for (let i = 0; i < buf.length; i++) {
    let v = buf[i] * gain;
    if (i > buf.length - fade) v *= (buf.length - i) / fade;
    data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(v * 32767))), i * 2);
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(RATE, 24);
  header.writeUInt32LE(RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(OUT, `${name}.wav`), Buffer.concat([header, data]));
  console.log(`  ✓ ${name}.wav`);
}

fs.mkdirSync(OUT, { recursive: true });
console.log('Generating sounds →', OUT);

// UI tap
render('tap', 0.08, (b) => click(b, 0, 1400));

// Place checked: bright rising two-note chime (E6 → B6)
render('check', 0.7, (b) => {
  bell(b, 0, NOTE(88), 0.6, 0.5, 7);
  bell(b, 0.08, NOTE(95), 0.6, 0.55, 6);
});

// Place unchecked: soft falling note
render('uncheck', 0.4, (b) => {
  bell(b, 0, NOTE(79), 0.35, 0.4, 10);
  bell(b, 0.06, NOTE(74), 0.35, 0.35, 10);
});

// District completed: major arpeggio (C6 E6 G6 C7)
render('district', 1.2, (b) => {
  [84, 88, 91, 96].forEach((n, i) => bell(b, i * 0.09, NOTE(n), 1.0, 0.45, 4));
});

// City completed: little fanfare with a sustained final chord
render('city', 2.6, (b) => {
  const seq = [
    [72, 0.0], [76, 0.12], [79, 0.24], [84, 0.36],
    [79, 0.6], [84, 0.72],
  ];
  seq.forEach(([n, t]) => bell(b, t, NOTE(n), 0.8, 0.45, 4));
  [72, 76, 79, 84, 88].forEach((n) => bell(b, 0.95, NOTE(n), 1.6, 0.3, 1.8));
  [96, 100, 103].forEach((n, i) => bell(b, 1.05 + i * 0.07, NOTE(n), 0.8, 0.12, 5));
});

// Journey start: swoosh into a warm open chord
render('start', 1.6, (b) => {
  swoosh(b, 0, 0.55, 0.3);
  [67, 74, 79, 83].forEach((n, i) => bell(b, 0.42 + i * 0.05, NOTE(n), 1.1, 0.32, 2.6));
});

console.log('Done.');
