export const TAU = Math.PI * 2;

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

export function heart(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y - s * 0.3, x - s, y - s * 0.3, x - s, y + s * 0.2);
  ctx.bezierCurveTo(x - s, y + s * 0.7, x, y + s, x, y + s * 1.2);
  ctx.bezierCurveTo(x, y + s, x + s, y + s * 0.7, x + s, y + s * 0.2);
  ctx.bezierCurveTo(x + s, y - s * 0.3, x, y - s * 0.3, x, y + s * 0.3);
  ctx.fill();
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const len = i % 2 ? r * 0.35 : r;
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
  }
  ctx.fill();
}

/** Label nama putih bergaris di atas karakter. */
export function nameTag(ctx, text, x, y) {
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = 'rgba(32,64,46,.6)';
  ctx.lineWidth = 3;
  ctx.font = '700 12px "Zen Maru Gothic",sans-serif';
  ctx.textAlign = 'center';
  ctx.strokeText(text, x, y);
  ctx.fillText(text, x, y);
}

/** Ayunan angin: goyang pelan + hembusan yang menyapu dari kiri ke kanan. */
export function wind(x, time) {
  const gust = Math.max(0, Math.sin((x - time * 170) * 0.0045));
  return Math.sin(time * 2.2 + x * 0.04) * 3 + gust ** 6 * 10;
}

/** Titik cahaya lembut (dipakai dengan composite 'lighter'). */
export function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
