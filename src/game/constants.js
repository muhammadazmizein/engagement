/** Tinggi area main (satuan logis). Sisa layar diisi langit di atas & padang di bawah. */
export const VIEW_HEIGHT = 360;
/** Layar minimal harus memuat sekian satuan; HP potret dibatasi oleh lebar. */
export const VIEW_MIN_W = 440;
export const VIEW_MIN_H = 390;
/** Bagian sisa tinggi layar yang dipakai untuk padang di bawah jalan (sisanya langit). */
export const BOTTOM_SHARE = 0.32;
export const WORLD_WIDTH = 3250;
export const GROUND_Y = 300;
export const HOUSE_X = 2960;
export const START_X = 120;

export const PHYSICS = {
  gravity: 1800,
  walkSpeed: 230,
  jumpVelocity: -640,
  maxFrameTime: 0.033,
};

export const PLATFORMS = [
  { x: 560, y: 228, w: 110 },
  { x: 760, y: 185, w: 110 },
  { x: 1280, y: 220, w: 140 },
  { x: 1480, y: 168, w: 100 },
  { x: 1950, y: 224, w: 120 },
  { x: 2120, y: 178, w: 120 },
  { x: 2560, y: 214, w: 140 },
];

/** Posisi seserahan [x, y]. */
export const GIFT_SPOTS = [
  [615, 192], [815, 148], [900, 262], [1350, 184],
  [1530, 130], [2010, 188], [2180, 140], [2630, 178],
];
export const TOTAL_GIFTS = GIFT_SPOTS.length;

/** Awan kumulus: x, yf (0 = puncak langit, 1 = dekat horizon), ukuran, seed bentuk. */
export const CLOUDS = [
  { x: 0, yf: 0.62, w: 340, h: 230, seed: 3 },
  { x: 330, yf: 0.18, w: 200, h: 120, seed: 11 },
  { x: 640, yf: 0.88, w: 420, h: 320, seed: 7 },
  { x: 980, yf: 0.4, w: 260, h: 160, seed: 19 },
  { x: 1300, yf: 0.72, w: 360, h: 260, seed: 23 },
  { x: 1620, yf: 0.12, w: 220, h: 130, seed: 31 },
  { x: 1950, yf: 0.55, w: 300, h: 200, seed: 5 },
  { x: 2280, yf: 0.92, w: 440, h: 340, seed: 41 },
  { x: 2600, yf: 0.3, w: 240, h: 150, seed: 13 },
  { x: 2900, yf: 0.78, w: 320, h: 220, seed: 29 },
];
