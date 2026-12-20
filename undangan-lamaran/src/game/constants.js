/** Tinggi dunia game dalam satuan logis; canvas diskalakan agar tinggi ini pas. */
export const VIEW_HEIGHT = 360;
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

/** Awan latar [x, y, skala]. */
export const CLOUDS = [
  [80, 70, 1.3], [420, 40, 1], [760, 90, 1.6], [1150, 55, 1.1],
  [1500, 85, 1.4], [1900, 45, 1], [2250, 75, 1.5],
];
