import { circle, heart, star, TAU } from './shapes';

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
