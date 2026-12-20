import { circle, heart, star, TAU, wind } from './shapes';
import { paletteAt } from '../palette';

export function drawParticles(ctx, particles) {
  for (const q of particles) {
    ctx.globalAlpha = Math.min(1, q.life * 1.5);
    if (q.isDust) {
      ctx.fillStyle = q.color;
      circle(ctx, q.x, q.y, 4 + (0.45 - q.life) * 10);
    } else if (q.isHeart) {
      heart(ctx, q.x, q.y, 5, q.color);
    } else {
      ctx.save();
      ctx.translate(q.x, q.y);
      ctx.rotate(q.rot);
      star(ctx, 0, 0, 4, q.color);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}

const BUTTERFLY_COLORS = ['#fff', '#ffe08a', '#ffc4d6', '#c8e7ff'];

export function drawButterflies(ctx, { cam, viewW, time }) {
  BUTTERFLY_COLORS.forEach((color, i) => {
    const bx = cam + ((time * 30 + i * 300) % (viewW + 100)) - 50;
    const by = 200 + Math.sin(time * 1.5 + i * 2) * 40 + i * 12;
    const flap = Math.abs(Math.sin(time * 14 + i)) * 5 + 1;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(bx - flap / 2, by, flap, 4, 0, 0, TAU);
    ctx.ellipse(bx + flap / 2, by, flap, 4, 0, 0, TAU);
    ctx.fill();
  });
}

/** Kelopak bunga di depan semuanya (koordinat layar). */
export function drawPetals(ctx, { petals, time }) {
  for (const p of petals) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(time * p.size + p.phase);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4 * p.size + 1, 2 * p.size + 0.6, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Rumput besar buram di tepi bawah layar, bergerak lebih cepat dari kamera
 * sehingga terasa seperti lensa film. Koordinat: x layar, y dunia.
 */
export function drawForeground(ctx, { cam, viewW, bottom, time }) {
  const loop = viewW + 240;
  const height = 34 + Math.max(0, bottom - 330) * 0.22;
  ctx.fillStyle = 'rgba(30,70,40,.92)';
  for (let k = 0; k < 9; k++) {
    const x = (((k * 173 - cam * 1.3) % loop) + loop) % loop - 120;
    const h = height * (0.7 + ((k * 37) % 10) / 22);
    for (let b = -3; b <= 3; b++) {
      const bx = x + b * 7;
      const sway = wind(bx + cam, time) * 1.6 + b * 4;
      ctx.beginPath();
      ctx.moveTo(bx - 4, bottom + 4);
      ctx.quadraticCurveTo(bx + sway * 0.3, bottom - h * 0.6, bx + sway, bottom - h * (1 - Math.abs(b) * 0.12));
      ctx.quadraticCurveTo(bx + sway * 0.3 + 3, bottom - h * 0.5, bx + 4, bottom + 4);
      ctx.fill();
    }
  }
}

/** Lapisan cahaya senja dan vignette lembut di atas semuanya (koordinat layar). */
export function drawAtmosphere(ctx, { viewW, viewH, dayT }) {
  const { warmth } = paletteAt(dayT);
  if (warmth > 0) {
    const g = ctx.createLinearGradient(0, 0, 0, viewH);
    g.addColorStop(0, `rgba(255,150,90,${warmth * 0.6})`);
    g.addColorStop(1, `rgba(255,170,80,${warmth})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);
  }
  const r = Math.hypot(viewW, viewH) / 2;
  const v = ctx.createRadialGradient(viewW / 2, viewH * 0.45, r * 0.55, viewW / 2, viewH * 0.45, r);
  v.addColorStop(0, 'rgba(20,30,50,0)');
  v.addColorStop(1, 'rgba(20,30,50,.28)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, viewW, viewH);
}
