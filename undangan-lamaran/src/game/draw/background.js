import { CLOUDS, VIEW_HEIGHT } from '../constants';
import { circle, roundRect } from './shapes';

const CLOUD_BLOBS = [[0, 0, 26], [24, -14, 30], [54, -22, 34], [86, -10, 28], [108, 4, 20], [-20, 8, 18], [40, 8, 26], [76, 10, 22]];

function drawCloud(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(150,190,220,.55)';
  for (const [bx, by, r] of CLOUD_BLOBS) circle(ctx, x + bx * s, y + (by + 8) * s, r * s);
  ctx.fillStyle = '#fff';
  for (const [bx, by, r] of CLOUD_BLOBS) circle(ctx, x + bx * s, y + by * s, r * s);
  ctx.fillStyle = 'rgba(255,250,235,.9)';
  for (const [bx, by, r] of CLOUD_BLOBS.slice(1, 4)) circle(ctx, x + (bx - 6) * s, y + (by - 8) * s, r * 0.55 * s);
}

/** Lapisan bukit parallax; mengembalikan titik-titik puncaknya. */
function drawHills(ctx, { cam, viewW }, { parallax, base, amp, freq, top, bottom, rim }) {
  const g = ctx.createLinearGradient(0, base - amp, 0, VIEW_HEIGHT);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-10, VIEW_HEIGHT);
  const offset = cam * parallax;
  const points = [];
  for (let x = -10; x <= viewW + 20; x += 16) {
    const y = base - amp * (Math.sin((x + offset) * freq) * 0.6 + Math.sin((x + offset) * freq * 2.3 + 1) * 0.4);
    points.push([x, y]);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW + 20, VIEW_HEIGHT);
  ctx.fill();

  if (rim) {
    ctx.strokeStyle = rim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py + 1.5) : ctx.moveTo(px, py + 1.5)));
    ctx.stroke();
  }
  return points;
}

function drawPuffTree(ctx, x, y, s, dark, light) {
  ctx.fillStyle = '#6b4a36';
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

function drawSky(ctx, { viewW, time }) {
  const g = ctx.createLinearGradient(0, 0, 0, 280);
  g.addColorStop(0, '#4aa8e6');
  g.addColorStop(0.55, '#93d2f3');
  g.addColorStop(1, '#e9f7fb');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, viewW, VIEW_HEIGHT);

  // sinar matahari
  ctx.save();
  ctx.globalAlpha = 0.16 + 0.05 * Math.sin(time * 0.7);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 4; i++) {
    const x = viewW * 0.15 + i * 90;
    ctx.beginPath();
    ctx.moveTo(x, -10);
    ctx.lineTo(x + 40, -10);
    ctx.lineTo(x + 220, VIEW_HEIGHT);
    ctx.lineTo(x + 150, VIEW_HEIGHT);
    ctx.fill();
  }
  ctx.restore();
}

function drawClouds(ctx, { cam, viewW, time }) {
  const span = 2600;
  for (const [cx, cy, scale] of CLOUDS) {
    const x = (((cx - cam * 0.08 + time * 6) % span) + span) % span - 200;
    if (x < viewW + 150) drawCloud(ctx, x, cy, scale * 0.85);
  }
}

function drawBirds(ctx, { cam, viewW, time }) {
  ctx.strokeStyle = '#2f5f7a';
  ctx.lineWidth = 1.6;
  const loop = viewW + 200;
  for (let i = 0; i < 3; i++) {
    const bx = (((time * 22 + i * 60 - cam * 0.1) % loop) + loop) % loop - 100;
    const by = 60 + i * 14 + Math.sin(time * 2 + i) * 4;
    const wing = Math.sin(time * 8 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by - wing);
    ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 4, bx + 6, by - wing);
    ctx.stroke();
  }
}

/** Latar (koordinat layar): langit, awan, burung, bukit berlapis. */
export function drawBackground(ctx, state) {
  drawSky(ctx, state);
  drawClouds(ctx, state);
  drawBirds(ctx, state);

  drawHills(ctx, state, { parallax: 0.08, base: 210, amp: 26, freq: 0.004, top: '#a9cfe0', bottom: '#c9e6ee' });

  const mid = drawHills(ctx, state, { parallax: 0.22, base: 238, amp: 22, freq: 0.008, top: '#9fd88b', bottom: '#7cc46a', rim: '#c7ef9f' });
  const seed = Math.floor((state.cam * 0.22) / 144);
  for (let i = 0; i < mid.length; i += 9) {
    if ((i * 7 + seed) % 5 < 2) drawPuffTree(ctx, mid[i][0], mid[i][1] + 4, 0.55, '#5aa25a', '#7cc46a');
  }

  drawHills(ctx, state, { parallax: 0.42, base: 262, amp: 16, freq: 0.013, top: '#7fc56c', bottom: '#5faf5a', rim: '#a8e08a' });
}
