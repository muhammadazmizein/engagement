import { GROUND_Y as GY, HOUSE_X } from '../constants';
import { INVITATION } from '../../data/invitation';
import { circle, glow, roundRect } from './shapes';
import { paletteAt } from '../palette';
import { drawBride } from './characters';

const BUNTING_COLORS = ['#e0574a', '#fff', '#f2b84b', '#ffc4d6'];

/** Dua untai bendera segitiga di depan rumah. */
function drawBunting(ctx, x, time, dusk) {
  for (let k = 0; k < 2; k++) {
    const y0 = GY - 140 + k * 12;
    const [ax, ay, cx, cy, bx, by] = [x - 140, y0 + 30, x - 80, y0 + 60, x - 20, y0 + 20];
    ctx.strokeStyle = '#9c6e4a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(cx, cy, bx, by);
    ctx.stroke();
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      const px = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
      const py = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by;
      ctx.fillStyle = BUNTING_COLORS[(i + k) % BUNTING_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(px - 5, py);
      ctx.lineTo(px + 5, py);
      ctx.lineTo(px + Math.sin(time * 3 + i) * 2, py + 11);
      ctx.fill();
      if (dusk > 0 && k === 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, px, py - 1, 10, 'rgba(255,214,140,.95)', dusk * (0.75 + 0.25 * Math.sin(time * 3 + i)));
        ctx.restore();
        ctx.fillStyle = '#fff3c4';
        circle(ctx, px, py - 1, 1.8);
      }
    }
  }
}

function drawChimney(ctx, x, time) {
  ctx.fillStyle = '#b23f35';
  ctx.fillRect(x + 140, GY - 200, 20, 40);
  for (let i = 0; i < 4; i++) {
    const t = (time * 0.5 + i / 4) % 1;
    ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - t)})`;
    circle(ctx, x + 150 + Math.sin(t * 6) * 8 + t * 20, GY - 206 - t * 60, 6 + t * 10);
  }
}

function drawBuilding(ctx, x) {
  // dinding
  ctx.fillStyle = '#fff3df';
  roundRect(ctx, x, GY - 118, 200, 118, 6);
  ctx.fill();
  ctx.fillStyle = '#e8d6bb';
  for (let i = 0; i < 5; i++) ctx.fillRect(x, GY - 100 + i * 20, 200, 2);
}

function drawRoof(ctx, x) {
  ctx.fillStyle = '#e0574a';
  ctx.beginPath();
  ctx.moveTo(x - 22, GY - 112);
  ctx.quadraticCurveTo(x + 100, GY - 230, x + 222, GY - 112);
  ctx.lineTo(x + 222, GY - 104);
  ctx.lineTo(x - 22, GY - 104);
  ctx.fill();
  ctx.fillStyle = '#c94a3f';
  for (let i = 0; i < 6; i++) ctx.fillRect(x - 10 + i * 40, GY - 118, 26, 4);

  // jendela bulat di atap
  ctx.fillStyle = '#9c6e4a';
  circle(ctx, x + 100, GY - 150, 15);
  ctx.fillStyle = '#ffe9a8';
  circle(ctx, x + 100, GY - 150, 11);
  ctx.strokeStyle = '#9c6e4a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 89, GY - 150); ctx.lineTo(x + 111, GY - 150);
  ctx.moveTo(x + 100, GY - 161); ctx.lineTo(x + 100, GY - 139);
  ctx.stroke();
}

function drawDoorAndWindow(ctx, x) {
  ctx.fillStyle = '#4f9a55';
  roundRect(ctx, x + 40, GY - 74, 40, 74, [20, 20, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#f2b84b';
  circle(ctx, x + 72, GY - 36, 3);

  ctx.fillStyle = '#9c6e4a';
  roundRect(ctx, x + 110, GY - 86, 56, 42, 6);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  roundRect(ctx, x + 114, GY - 82, 48, 34, 4);
  ctx.fill();
  // pot bunga
  ctx.fillStyle = '#4f9a55';
  roundRect(ctx, x + 106, GY - 44, 64, 10, 4);
  ctx.fill();
  ctx.fillStyle = '#ff8fa8';
  for (let i = 0; i < 6; i++) circle(ctx, x + 112 + i * 10, GY - 46, 4);
}

/** Janur kuning, penanda acara khas Jawa. */
function drawJanur(ctx, x, time) {
  ctx.strokeStyle = '#e6c24a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 40, GY);
  ctx.lineTo(x - 40, GY - 140);
  ctx.quadraticCurveTo(x - 10, GY - 180 + Math.sin(time * 2) * 4, x + 12, GY - 150);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (let k = 0; k < 6; k++) {
    const s = Math.sin(time * 2 + k) * 3;
    ctx.beginPath();
    ctx.moveTo(x - 40, GY - 128 + k * 15);
    ctx.lineTo(x - 60, GY - 116 + k * 15 + s);
    ctx.moveTo(x - 40, GY - 128 + k * 15);
    ctx.lineTo(x - 22, GY - 118 + k * 15 - s);
    ctx.stroke();
  }
}

/** Cahaya hangat dari jendela & pintu saat senja. */
function drawWindowLight(ctx, x, dusk) {
  if (dusk <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  glow(ctx, x + 138, GY - 65, 60, 'rgba(255,200,110,.8)', dusk * 0.8);
  glow(ctx, x + 100, GY - 150, 30, 'rgba(255,200,110,.8)', dusk * 0.7);
  ctx.restore();
}

/** Rumah calon mempelai wanita di ujung jalan. */
export function drawHouse(ctx, state) {
  const x = HOUSE_X;
  const { time } = state;
  const { dusk } = paletteAt(state.dayT);
  drawBunting(ctx, x, time, dusk);
  drawBuilding(ctx, x);
  drawChimney(ctx, x, time);
  drawRoof(ctx, x);
  drawDoorAndWindow(ctx, x);
  drawJanur(ctx, x, time);
  drawWindowLight(ctx, x, dusk);

  ctx.fillStyle = '#20402e';
  ctx.font = '900 14px "Zen Maru Gothic",sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Rumah ${INVITATION.bride}`, x + 138, GY - 94);

  drawBride(ctx, state, x + 18, GY);
}
