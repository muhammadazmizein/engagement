import { CLOUDS } from '../constants';
import { lerp, paletteAt } from '../palette';
import { circle, roundRect, TAU } from './shapes';

/*
 * Latar digambar dengan koordinat y dunia (y = 300 adalah tanah) dan x layar.
 * state.top / state.bottom = batas atas & bawah layar dalam koordinat dunia.
 */

const HORIZON_Y = 235;

/* ---------- awan kumulus (dirender sekali ke canvas terpisah) ---------- */

function seededRandom(seed) {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Awan bertumpuk bergaya lukisan: dasar datar, tepi tegas, sisi terang & bayangan jelas. */
function paintCloud({ w, h, seed }, pal) {
  const RES = 3;
  const canvas = document.createElement('canvas');
  canvas.width = w * RES;
  canvas.height = h * RES;
  const g = canvas.getContext('2d');
  g.scale(RES, RES);

  const rand = seededRandom(seed);
  const base = h - 6;
  const count = 14 + Math.floor(w / 28);
  const blobs = [];
  for (let i = 0; i < count; i++) {
    const u = 0.14 + rand() * 0.72;
    const dome = Math.max(0.15, 1 - Math.abs(u - 0.5) * 1.8);
    const r = w * (0.08 + rand() * 0.07) * (0.75 + dome * 0.6);
    const y = base - r * 0.55 - rand() * dome * (h - r * 1.8);
    blobs.push({ x: u * w, y: Math.max(y, r + 2), r });
  }
  blobs.sort((a, b) => b.y - a.y);

  g.beginPath();
  g.rect(0, 0, w, base);
  g.clip();

  // 1. siluet penuh dengan warna bayangan
  g.fillStyle = pal.cloudShade;
  for (const b of blobs) {
    g.beginPath();
    g.arc(b.x, b.y, b.r, 0, TAU);
    g.fill();
  }
  // 2. sisi terang: lingkaran yang sama digeser ke atas-kiri (tepi tetap tegas)
  const body = g.createLinearGradient(0, 0, 0, base);
  body.addColorStop(0, pal.cloudLight);
  body.addColorStop(1, '#eef2f8');
  g.fillStyle = body;
  for (const b of blobs) {
    g.beginPath();
    g.arc(b.x - b.r * 0.08, b.y - b.r * 0.16, b.r * 0.9, 0, TAU);
    g.fill();
  }
  // 3. kilau di puncak tiap gumpalan
  g.fillStyle = 'rgba(255,255,255,.85)';
  for (const b of blobs) {
    g.beginPath();
    g.arc(b.x - b.r * 0.22, b.y - b.r * 0.38, b.r * 0.45, 0, TAU);
    g.fill();
  }
  // 4. perut awan sedikit lebih gelap
  g.globalCompositeOperation = 'source-atop';
  const belly = g.createLinearGradient(0, base - h * 0.3, 0, base);
  belly.addColorStop(0, pal.cloudShade.replace('rgb(', 'rgba(').replace(')', ',0)'));
  belly.addColorStop(1, pal.cloudShade);
  g.globalAlpha = 0.75;
  g.fillStyle = belly;
  g.fillRect(0, 0, w, base);
  return canvas;
}

const cloudCache = { key: null, sprites: [] };

function cloudSprites(dayT) {
  const key = Math.round(dayT * 4); // dilukis ulang hanya 5x sepanjang perjalanan
  if (cloudCache.key !== key) {
    const pal = paletteAt(key / 4);
    cloudCache.sprites = CLOUDS.map((c) => paintCloud(c, pal));
    cloudCache.key = key;
  }
  return cloudCache.sprites;
}

function drawClouds(ctx, s) {
  const sprites = cloudSprites(s.dayT);
  const span = 3200;
  // langit tinggi (HP potret) → awan lebih besar & menjulang
  const k = Math.max(1, Math.min(1.6, (HORIZON_Y - s.top) / 320));
  CLOUDS.forEach((c, i) => {
    const w = c.w * k;
    const h = c.h * k;
    const x = (((c.x - s.cam * 0.06 + s.time * 5) % span) + span) % span - 460;
    if (x > s.viewW + 20 || x + w < -20) return;
    const bottom = lerp(s.top + 24 + h * 0.75, 175, c.yf);
    ctx.drawImage(sprites[i], x, bottom - h, w, h);
  });
}

/* ---------- langit, matahari, sinar ---------- */

function sunPosition(s, pal) {
  const x = s.viewW * 0.76 - s.cam * 0.02;
  const y = lerp(Math.max(s.top + 70, 40), HORIZON_Y - 18, pal.sunY);
  return [x, y];
}

function drawSky(ctx, s, pal) {
  const g = ctx.createLinearGradient(0, s.top, 0, HORIZON_Y + 20);
  g.addColorStop(0, pal.skyTop);
  g.addColorStop(0.6, pal.skyMid);
  g.addColorStop(1, pal.skyHorizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, s.top, s.viewW, s.bottom - s.top);
}

function drawSun(ctx, s, pal) {
  const [x, y] = sunPosition(s, pal);
  const glow = ctx.createRadialGradient(x, y, 10, x, y, 300);
  glow.addColorStop(0, pal.sun);
  glow.addColorStop(0.25, 'rgba(255,240,200,.35)');
  glow.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 300, y - 300, 600, 600);
  ctx.fillStyle = pal.sun;
  circle(ctx, x, y, 24);
}

function drawSunRays(ctx, s, pal) {
  const [x, y] = sunPosition(s, pal);
  const len = Math.min(900, s.bottom - y + 200);
  const fade = ctx.createRadialGradient(x, y, 0, x, y, len);
  fade.addColorStop(0, 'rgba(255,246,220,.9)');
  fade.addColorStop(0.5, 'rgba(255,246,220,.35)');
  fade.addColorStop(1, 'rgba(255,246,220,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = fade;
  for (let i = 0; i < 5; i++) {
    const a = 1.95 + i * 0.26 + Math.sin(s.time * 0.2 + i) * 0.03;
    const spread = 0.05 + (i % 2) * 0.04;
    ctx.globalAlpha = pal.rays * (0.45 + 0.55 * Math.sin(s.time * 0.5 + i * 1.7) ** 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, len, a - spread, a + spread);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawBirds(ctx, s) {
  ctx.strokeStyle = 'rgba(40,60,90,.7)';
  ctx.lineWidth = 1.6;
  const loop = s.viewW + 200;
  for (let i = 0; i < 4; i++) {
    const bx = (((s.time * 22 + i * 55 - s.cam * 0.1) % loop) + loop) % loop - 100;
    const by = 70 + i * 13 + Math.sin(s.time * 2 + i) * 4;
    const wing = Math.sin(s.time * 8 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by - wing);
    ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 4, bx + 6, by - wing);
    ctx.stroke();
  }
}

/* ---------- gunung & bukit ---------- */

function drawRidge(ctx, s, { parallax, base, amp, color, sharp }) {
  const offset = s.cam * parallax;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-10, s.bottom);
  for (let x = -10; x <= s.viewW + 20; x += 10) {
    const u = x + offset;
    const peak = Math.pow(Math.abs(Math.sin(u * 0.0032 + 0.7)), sharp) * 0.7;
    const y = base - amp * (peak + Math.sin(u * 0.009 + 1.3) * 0.18 + Math.sin(u * 0.023) * 0.06);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(s.viewW + 20, s.bottom);
  ctx.fill();
}

const hillY = (u, { base, amp, freq }) => base - amp * (Math.sin(u * freq) * 0.6 + Math.sin(u * freq * 2.3 + 1) * 0.4);

/** Lapisan bukit parallax dengan cahaya di punggungnya. */
function drawHills(ctx, s, hill) {
  const { parallax, base, amp, top, low, rim } = hill;
  const g = ctx.createLinearGradient(0, base - amp, 0, Math.max(s.bottom, 320));
  g.addColorStop(0, top);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-10, s.bottom);
  const offset = s.cam * parallax;
  const points = [];
  for (let x = -10; x <= s.viewW + 20; x += 14) {
    const y = hillY(x + offset, hill);
    points.push([x, y]);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(s.viewW + 20, s.bottom);
  ctx.fill();

  ctx.strokeStyle = rim;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py + 1.5) : ctx.moveTo(px, py + 1.5)));
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawPuffTree(ctx, x, y, s, dark, light) {
  ctx.fillStyle = '#5d4433';
  roundRect(ctx, x - 3 * s, y - 30 * s, 6 * s, 30 * s, 2);
  ctx.fill();
  ctx.fillStyle = dark;
  circle(ctx, x, y - 38 * s, 18 * s);
  circle(ctx, x - 13 * s, y - 28 * s, 13 * s);
  circle(ctx, x + 13 * s, y - 28 * s, 13 * s);
  ctx.fillStyle = light;
  circle(ctx, x - 5 * s, y - 44 * s, 9 * s);
  circle(ctx, x + 8 * s, y - 36 * s, 6 * s);
}

function drawPoplar(ctx, x, y, s, dark, light) {
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.ellipse(x, y - 30 * s, 8 * s, 30 * s, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = light;
  ctx.beginPath();
  ctx.ellipse(x - 2.5 * s, y - 36 * s, 3.5 * s, 18 * s, 0, 0, TAU);
  ctx.fill();
}

/** Pohon kecil di punggung bukit, diletakkan di posisi dunia agar ikut bergeser mulus. */
function drawHillTrees(ctx, s, hill, scale, dark, light) {
  const STEP = 36;
  const offset = s.cam * hill.parallax;
  for (let u = Math.floor((offset - 40) / STEP) * STEP; u < offset + s.viewW + 40; u += STEP) {
    const r = Math.abs(Math.round(u / STEP) * 7919) % 11;
    const x = u - offset;
    const y = hillY(u, hill);
    if (r === 0) drawPuffTree(ctx, x, y + 4, scale, dark, light);
    else if (r === 4 || r === 5) drawPoplar(ctx, x, y + 3, scale, dark, light);
  }
}

/** Semua lapisan latar, dari langit sampai bukit terdekat. */
export function drawBackground(ctx, s) {
  const pal = paletteAt(s.dayT);
  drawSky(ctx, s, pal);
  drawSun(ctx, s, pal);
  drawClouds(ctx, s);
  drawBirds(ctx, s);

  drawRidge(ctx, s, { parallax: 0.04, base: 205, amp: 95, color: pal.mountainFar, sharp: 3 });
  drawRidge(ctx, s, { parallax: 0.08, base: 222, amp: 60, color: pal.mountainNear, sharp: 2 });
  drawSunRays(ctx, s, pal);

  const far = { parallax: 0.14, base: 232, amp: 18, freq: 0.006, top: pal.hillFar, low: pal.hillFarLow, rim: pal.rim };
  drawHills(ctx, s, far);
  drawHillTrees(ctx, s, far, 0.4, pal.hillFarLow, pal.hillFar);

  const mid = { parallax: 0.24, base: 248, amp: 20, freq: 0.008, top: pal.hillMid, low: pal.hillMidLow, rim: pal.rim };
  drawHills(ctx, s, mid);
  drawHillTrees(ctx, s, mid, 0.6, pal.hillMidLow, pal.hillMid);

  drawHills(ctx, s, { parallax: 0.42, base: 268, amp: 14, freq: 0.013, top: pal.hillNear, low: pal.hillNearLow, rim: pal.rim });
}
