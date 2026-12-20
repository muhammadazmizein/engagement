import { GROUND_Y as GY, HOUSE_X, PLATFORMS, WORLD_WIDTH } from '../constants';
import { paletteAt } from '../palette';
import { SIGNS } from '../../data/invitation';
import { circle, glow, roundRect, star, TAU, wind } from './shapes';
import { drawHouse } from './house';
import { drawChick, drawGroom } from './characters';
import { drawButterflies, drawParticles } from './effects';

const FLOWER_COLORS = ['#fff', '#ffe08a', '#ffc4d6'];

function drawBigTrees(ctx) {
  const s = 1.15;
  for (let x = 200; x < WORLD_WIDTH; x += 620) {
    ctx.fillStyle = '#6b4a36';
    ctx.beginPath();
    ctx.moveTo(x - 8 * s, GY);
    ctx.lineTo(x - 5 * s, GY - 70 * s);
    ctx.lineTo(x + 5 * s, GY - 70 * s);
    ctx.lineTo(x + 9 * s, GY);
    ctx.fill();
    ctx.fillStyle = '#3f8a4f';
    circle(ctx, x, GY - 96 * s, 38 * s);
    circle(ctx, x - 32 * s, GY - 78 * s, 28 * s);
    circle(ctx, x + 32 * s, GY - 78 * s, 28 * s);
    circle(ctx, x - 14 * s, GY - 120 * s, 26 * s);
    circle(ctx, x + 18 * s, GY - 118 * s, 24 * s);
    ctx.fillStyle = '#5aa75a';
    circle(ctx, x - 14 * s, GY - 124 * s, 15 * s);
    circle(ctx, x + 20 * s, GY - 104 * s, 14 * s);
    circle(ctx, x - 30 * s, GY - 86 * s, 12 * s);
  }
}

function drawFence(ctx, { cam, viewW }) {
  ctx.fillStyle = '#c79a6b';
  for (let x = Math.floor(cam / 90) * 90; x < cam + viewW + 90; x += 90) {
    if ((x / 90) % 4 === 1) continue; // celah pagar
    roundRect(ctx, x, GY - 28, 7, 28, 2); ctx.fill();
    roundRect(ctx, x + 40, GY - 28, 7, 28, 2); ctx.fill();
    roundRect(ctx, x - 4, GY - 22, 56, 5, 2); ctx.fill();
    roundRect(ctx, x - 4, GY - 11, 56, 5, 2); ctx.fill();
  }
}

function drawGround(ctx, { cam, viewW, bottom, time }) {
  const depth = bottom - GY + 2;
  const g = ctx.createLinearGradient(0, GY, 0, GY + Math.max(depth, 60));
  g.addColorStop(0, '#7cc46a');
  g.addColorStop(0.35, '#5aa85a');
  g.addColorStop(1, '#2f6e3c');
  ctx.fillStyle = g;
  ctx.fillRect(cam - 10, GY, viewW + 20, depth);

  // jalan setapak
  ctx.fillStyle = '#ecd39a';
  roundRect(ctx, cam - 10, GY + 10, viewW + 20, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#d8b77a';
  for (let x = Math.floor(cam / 34) * 34; x < cam + viewW + 40; x += 34) {
    ctx.beginPath();
    ctx.ellipse(x + ((x * 13) % 20), GY + 18 + ((x * 7) % 5), 4, 2.4, 0, 0, TAU);
    ctx.fill();
  }

  // padang di bawah jalan (terlihat di layar HP potret)
  if (depth < 50) return;
  ctx.lineCap = 'round';
  for (let row = 0, y = GY + 42; y < bottom + 10; row++, y += 22) {
    const step = 11 - Math.min(row, 4);
    ctx.strokeStyle = row % 2 ? '#3f8a4f' : '#4a9a4f';
    ctx.lineWidth = 2 + row * 0.25;
    for (let x = Math.floor(cam / step) * step; x < cam + viewW + 12; x += step) {
      const h = 10 + ((x * 31 + row * 17) % 9) + row * 2;
      const sway = wind(x, time) * (1 + row * 0.15);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + sway * 0.4, y - h * 0.5, x + sway, y - h);
      ctx.stroke();
    }
    for (let x = Math.floor(cam / 70) * 70 + row * 23; x < cam + viewW + 70; x += 70) {
      const fx = x + wind(x, time);
      ctx.fillStyle = FLOWER_COLORS[(Math.abs(x / 70 + row) | 0) % 3];
      for (let k = 0; k < 5; k++) circle(ctx, fx + Math.cos(k * 1.26) * 3.4, y - 14 + Math.sin(k * 1.26) * 3.4, 2.5);
      ctx.fillStyle = '#f2b84b';
      circle(ctx, fx, y - 14, 1.8);
    }
  }
}

/** Pulau melayang dengan akar menjuntai. */
function drawPlatforms(ctx, { time }) {
  for (const p of PLATFORMS) {
    ctx.fillStyle = '#8a6248';
    ctx.beginPath();
    ctx.moveTo(p.x + 4, p.y + 8);
    ctx.quadraticCurveTo(p.x + p.w * 0.5, p.y + 52, p.x + p.w - 4, p.y + 8);
    ctx.fill();

    ctx.strokeStyle = '#6b4a36';
    ctx.lineWidth = 2;
    for (let k = 1; k < 4; k++) {
      const rx = p.x + (p.w * k) / 4;
      const ry = p.y + 18 + Math.sin(k) * 6;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + Math.sin(time * 2 + k) * 4, ry + 14, rx - 2, ry + 24);
      ctx.stroke();
    }

    ctx.fillStyle = '#7cc46a';
    roundRect(ctx, p.x - 3, p.y - 5, p.w + 6, 15, 8);
    ctx.fill();
    ctx.fillStyle = '#a8e08a';
    roundRect(ctx, p.x + 4, p.y - 5, p.w - 8, 4, 3);
    ctx.fill();
    ctx.fillStyle = '#fff';
    circle(ctx, p.x + 14, p.y - 6, 2.4);
    ctx.fillStyle = '#ffc4d6';
    circle(ctx, p.x + p.w - 18, p.y - 6, 2.4);
  }
}

function drawSigns(ctx, { seen, time }) {
  SIGNS.forEach((sign, i) => {
    const read = seen.has(i);
    ctx.save();
    ctx.translate(sign.x, GY);
    ctx.rotate(Math.sin(time * 2 + i) * 0.03);

    ctx.fillStyle = '#7a5238';
    roundRect(ctx, -3, -64, 6, 64, 2);
    ctx.fill();
    ctx.fillStyle = read ? '#fff6d8' : '#f4dfb4';
    roundRect(ctx, -40, -94, 80, 36, 10);
    ctx.fill();
    ctx.strokeStyle = '#9c6e4a';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = read ? '#e0574a' : '#9c6e4a';
    ctx.beginPath();
    ctx.moveTo(-46, -92);
    ctx.lineTo(0, -108);
    ctx.lineTo(46, -92);
    ctx.fill();

    ctx.fillStyle = '#20402e';
    ctx.font = '700 13px "Zen Maru Gothic",sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(sign.title, 0, -71);

    if (!read) star(ctx, 0, -118 + Math.sin(time * 4) * 3, 6, '#f2b84b');
    ctx.restore();
  });
}

/** Kado seserahan yang melayang. */
function drawGifts(ctx, { gifts, time }) {
  for (const g of gifts) {
    if (g.got) continue;
    const y = g.y + Math.sin(time * 3 + g.x) * 4;
    ctx.fillStyle = 'rgba(255,240,180,.4)';
    circle(ctx, g.x, y, 20 + Math.sin(time * 5 + g.x) * 2);

    ctx.fillStyle = '#f27b8e';
    roundRect(ctx, g.x - 12, y - 9, 24, 20, 5);
    ctx.fill();
    ctx.fillStyle = '#e0574a';
    roundRect(ctx, g.x - 13, y - 11, 26, 7, 3);
    ctx.fill();

    ctx.fillStyle = '#ffe08a';
    ctx.fillRect(g.x - 2.5, y - 11, 5, 22);
    ctx.beginPath();
    ctx.ellipse(g.x - 6, y - 14, 6, 4, -0.5, 0, TAU);
    ctx.ellipse(g.x + 6, y - 14, 6, 4, 0.5, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.translate(g.x + 14, y - 14);
    ctx.rotate(time * 2);
    star(ctx, 0, 0, 4, '#fff');
    ctx.restore();
  }
}

/** Rumput & bunga kecil di depan karakter. */
function drawForegroundGrass(ctx, { cam, viewW, time }) {
  ctx.strokeStyle = '#4a9a4f';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let x = Math.floor(cam / 7) * 7; x < cam + viewW + 10; x += 7) {
    const h = 8 + ((x * 13) % 9);
    const sway = wind(x, time) * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, GY + 4);
    ctx.quadraticCurveTo(x + sway * 0.4, GY - h * 0.5, x + sway, GY - h);
    ctx.stroke();
  }

  for (let x = Math.floor(cam / 46) * 46; x < cam + viewW + 46; x += 46) {
    const color = FLOWER_COLORS[((x / 46) % 3) | 0];
    const sway = wind(x, time);
    const fx = x + 20 + sway;
    ctx.strokeStyle = '#4a9a4f';
    ctx.beginPath();
    ctx.moveTo(x + 20, GY + 4);
    ctx.lineTo(fx, GY - 12);
    ctx.stroke();
    ctx.fillStyle = color;
    for (let k = 0; k < 5; k++) circle(ctx, fx + Math.cos(k * 1.26) * 3, GY - 12 + Math.sin(k * 1.26) * 3, 2.2);
    ctx.fillStyle = '#f2b84b';
    circle(ctx, fx, GY - 12, 1.6);
  }
}

/** Kunang-kunang di sekitar rumah saat senja. */
function drawFireflies(ctx, { cam, viewW, time, dayT }) {
  const dusk = paletteAt(dayT).dusk;
  if (dusk <= 0 || cam + viewW < HOUSE_X - 400) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 18; i++) {
    const x = HOUSE_X - 380 + ((i * 97) % 640) + Math.sin(time * 0.7 + i * 2.1) * 26;
    const y = 160 + ((i * 53) % 130) + Math.cos(time * 0.9 + i) * 14;
    const blink = 0.5 + 0.5 * Math.sin(time * 2.5 + i * 1.3);
    glow(ctx, x, y, 9, 'rgba(255,236,150,.9)', dusk * blink);
    ctx.fillStyle = `rgba(255,250,210,${dusk * blink})`;
    circle(ctx, x, y, 1.4);
  }
  ctx.restore();
}

/** Semua yang ikut bergerak bersama kamera (koordinat dunia). */
export function drawWorld(ctx, state) {
  ctx.save();
  ctx.translate(-state.cam, 0);

  drawBigTrees(ctx);
  drawFence(ctx, state);
  drawGround(ctx, state);
  drawPlatforms(ctx, state);
  drawSigns(ctx, state);
  drawGifts(ctx, state);
  drawHouse(ctx, state);
  drawChick(ctx, state);
  drawGroom(ctx, state);
  drawButterflies(ctx, state);
  drawForegroundGrass(ctx, state);
  drawFireflies(ctx, state);
  drawParticles(ctx, state.particles);

  ctx.restore();
}
