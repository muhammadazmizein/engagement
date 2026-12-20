/**
 * Warna berubah sepanjang perjalanan: pagi cerah → siang hangat → senja keemasan.
 * Setiap warna punya 3 titik: [awal, tengah, rumah].
 */
const STOPS = [0, 0.55, 1];

const COLORS = {
  skyTop: ['#2f7fd0', '#3d74c2', '#4a58a4'],
  skyMid: ['#7fc0ef', '#9cc3e6', '#e8a08c'],
  skyHorizon: ['#e4f3f6', '#f8e7c8', '#ffd08e'],
  sun: ['#fffbe8', '#fff0c8', '#ffb36b'],
  mountainFar: ['#a9c4dd', '#b3bfd6', '#b498b6'],
  mountainNear: ['#8db2c9', '#97abc3', '#987ea2'],
  hillFar: ['#93cba0', '#9cc79a', '#a7a87f'],
  hillMid: ['#6db866', '#76b462', '#869c53'],
  hillNear: ['#4f9e4e', '#559a4b', '#5e8643'],
  rim: ['#d7f5a8', '#f0f0b0', '#ffd08a'],
  cloudShade: ['#aebfd8', '#c2c3d8', '#d79aa0'],
  cloudLight: ['#fffdf6', '#fff8e6', '#ffe2b8'],
};

const NUMBERS = {
  sunY: [0.12, 0.3, 0.92], // 0 = puncak langit, 1 = horizon
  warmth: [0, 0.05, 0.17], // lapisan jingga di atas semuanya
  rays: [0.1, 0.12, 0.2],
  dusk: [0, 0, 1], // cahaya kunang-kunang, jendela, lampu
};

const DARK = [46, 90, 53];

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;

const PARSED = Object.fromEntries(Object.entries(COLORS).map(([k, v]) => [k, v.map(hexToRgb)]));

function segment(t) {
  const i = t < STOPS[1] ? 0 : 1;
  return [i, (t - STOPS[i]) / (STOPS[i + 1] - STOPS[i])];
}

let cachedT = -1;
let cached = null;

/** Palet untuk progres t (0..1). Hasilnya di-cache per 1%. */
export function paletteAt(t) {
  const q = Math.round(Math.max(0, Math.min(1, t)) * 100) / 100;
  if (q === cachedT) return cached;
  const [i, lt] = segment(q);
  const out = {};
  for (const [key, stops] of Object.entries(PARSED)) {
    const c = mix(stops[i], stops[i + 1], lt);
    out[key] = rgb(c);
    if (key.startsWith('hill')) out[`${key}Low`] = rgb(mix(c, DARK, 0.45));
  }
  for (const [key, stops] of Object.entries(NUMBERS)) out[key] = stops[i] + (stops[i + 1] - stops[i]) * lt;
  cachedT = q;
  cached = out;
  return out;
}

export const lerp = (a, b, t) => a + (b - a) * t;
