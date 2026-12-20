import { GROUND_Y, HOUSE_X } from '../constants';
import { INVITATION } from '../../data/invitation';
import { circle, heart, nameTag, TAU } from './shapes';

const OUTLINE = '#3b2a24';

/** Lengan/kaki: garis tebal dengan outline. */
function limb(ctx, x1, y1, x2, y2, width, color) {
  ctx.lineCap = 'round';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = width + 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

/** Isi path saat ini lalu beri outline. */
function ink(ctx, color) {
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 1.3;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawFace(ctx, hy, blink, smile) {
  // mata: oval gelap tinggi dengan kilau
  if (blink) {
    ctx.strokeStyle = '#2a1d1a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-1.5, hy + 1); ctx.lineTo(1.5, hy + 1);
    ctx.moveTo(5, hy + 1); ctx.lineTo(8, hy + 1);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2a1d1a';
    ctx.beginPath();
    ctx.ellipse(0, hy, 1.7, 2.7, 0, 0, TAU);
    ctx.ellipse(6.5, hy, 1.6, 2.6, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    circle(ctx, 0.5, hy - 1, 0.7);
    circle(ctx, 7, hy - 1, 0.7);
  }
  // alis
  ctx.strokeStyle = '#3b2a24';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-2, hy - 4.5); ctx.lineTo(1.5, hy - 5);
  ctx.moveTo(5, hy - 5); ctx.lineTo(8.5, hy - 4.5);
  ctx.stroke();
  // hidung
  ctx.strokeStyle = '#c98a6a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(9, hy + 3); ctx.lineTo(9.6, hy + 4.5);
  ctx.stroke();
  // mulut
  ctx.strokeStyle = '#8a3a2a';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  if (smile) ctx.arc(4.5, hy + 6, 2, 0.2, 2.9);
  else { ctx.moveTo(3.5, hy + 7); ctx.lineTo(6, hy + 7); }
  ctx.stroke();
  // pipi merona bergaris
  ctx.strokeStyle = 'rgba(236,110,120,.75)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  for (const cx of [-2.5, 9]) {
    for (let i = 0; i < 3; i++) {
      ctx.moveTo(cx - 1.6 + i * 1.6, hy + 4.6);
      ctx.lineTo(cx - 0.6 + i * 1.6, hy + 3);
    }
  }
  ctx.stroke();
}

/** Calon mempelai pria (pemain). */
export function drawGroom(ctx, { player: p, time }) {
  const { x, y, facing } = p;
  const moving = p.grounded && p.vx;
  const air = !p.grounded;
  const bob = moving ? Math.abs(Math.sin(p.walk)) * 2 : Math.sin(time * 2) * 0.5;
  const blink = time % 3.6 < 0.12;
  const wind = Math.sin(time * 3);

  // bayangan
  ctx.fillStyle = 'rgba(32,64,46,.2)';
  ctx.beginPath();
  ctx.ellipse(x, (p.grounded ? y : GROUND_Y) + 2, 13, 3.5, 0, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  const swing = moving ? Math.sin(p.walk) * 8 : 0;
  const hip = -30 - bob;
  const sh = -54 - bob;
  const hy = -69 - bob;
  const frontFoot = air ? [7, -8] : [swing, -3];
  const backFoot = air ? [-5, -12] : [-swing, -3];

  // tangan belakang
  limb(ctx, -1, sh + 2, air ? -9 : -swing * 0.7 - 1, air ? sh - 6 : sh + 17, 5, '#2f7f8f');
  ctx.fillStyle = '#f6d2b3';
  circle(ctx, air ? -9 : -swing * 0.7 - 1, air ? sh - 7 : sh + 18, 2.6);

  // kaki & sepatu
  limb(ctx, -1, hip, backFoot[0], backFoot[1], 6, '#383a56');
  ctx.beginPath();
  ctx.ellipse(backFoot[0] + 2, backFoot[1] + 1.5, 5, 2.6, 0, 0, TAU);
  ink(ctx, '#6b4632');
  limb(ctx, 2, hip, frontFoot[0], frontFoot[1], 6, '#41446a');
  ctx.beginPath();
  ctx.ellipse(frontFoot[0] + 2, frontFoot[1] + 1.5, 5, 2.6, 0, 0, TAU);
  ink(ctx, '#7a5238');

  // badan: kemeja batik
  ctx.beginPath();
  ctx.roundRect(-9, sh, 19, hip - sh + 3, [7, 7, 3, 3]);
  ink(ctx, '#2f7f8f');
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = '#f2c45a';
  ctx.lineWidth = 1.3;
  for (let i = -3; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-10 + i * 6, sh);
    ctx.quadraticCurveTo(-6 + i * 6, sh + 8, -10 + i * 6 + 14, hip + 4);
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(-3, sh); ctx.lineTo(1, sh + 6); ctx.lineTo(5, sh);
  ink(ctx, '#fff6e6');
  ctx.fillStyle = '#2d2f45';
  ctx.fillRect(-9, hip - 1, 19, 4);

  // leher & kepala
  ctx.fillStyle = '#f0c4a2';
  ctx.fillRect(-1, hy + 9, 5, 6);
  ctx.beginPath();
  ctx.ellipse(1.5, hy + 1, 10, 11.5, 0, 0, TAU);
  ink(ctx, '#f8dcc0');
  ctx.beginPath();
  ctx.ellipse(-7, hy + 2, 2.3, 3.4, 0, 0, TAU);
  ink(ctx, '#f3cfb0');
  drawFace(ctx, hy + 1, blink, true);

  // rambut acak tertiup angin
  ctx.beginPath();
  ctx.moveTo(-9.5, hy + 4);
  ctx.quadraticCurveTo(-13, hy - 10, 0, hy - 13);
  ctx.quadraticCurveTo(12, hy - 13, 12, hy - 3);
  ctx.lineTo(9.5, hy - 4.5); ctx.lineTo(8, hy - 1.5); ctx.lineTo(5.5, hy - 5.5); ctx.lineTo(3, hy - 2);
  ctx.lineTo(0.5, hy - 6); ctx.lineTo(-2, hy - 3); ctx.lineTo(-4, hy - 6); ctx.lineTo(-5, hy - 1); ctx.lineTo(-8, hy - 2);
  ctx.closePath();
  ink(ctx, '#2b211d');
  ctx.beginPath();
  ctx.moveTo(-10, hy - 6); ctx.lineTo(-16 - wind * 2, hy - 9 + wind); ctx.lineTo(-11, hy - 1);
  ink(ctx, '#2b211d');
  ctx.beginPath();
  ctx.moveTo(-8, hy - 10); ctx.lineTo(-14 - wind * 2, hy - 15 + wind); ctx.lineTo(-5, hy - 12);
  ink(ctx, '#2b211d');
  ctx.beginPath();
  ctx.moveTo(-1, hy - 12.5);
  ctx.quadraticCurveTo(-3 + wind, hy - 20, 2 + wind * 1.5, hy - 19);
  ctx.quadraticCurveTo(0, hy - 16, 2, hy - 12.5);
  ink(ctx, '#2b211d');
  ctx.strokeStyle = 'rgba(255,255,255,.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, hy - 4, 9, -2.4, -1.4);
  ctx.stroke();

  // tangan depan
  limb(ctx, 4, sh + 2, air ? 12 : swing * 0.7 + 4, air ? sh - 7 : sh + 17, 5, '#348a9b');
  ctx.beginPath();
  ctx.arc(air ? 12 : swing * 0.7 + 4, air ? sh - 8 : sh + 18, 2.7, 0, TAU);
  ink(ctx, '#f8dcc0');

  ctx.restore();
  nameTag(ctx, INVITATION.groom, x, y - 92 - bob);
}

/** Calon mempelai wanita, berdiri di depan rumah dan melambai saat pemain dekat. */
export function drawBride(ctx, { player, time }, x, y) {
  const b = Math.sin(time * 2) * 0.6;
  const blink = time % 4.1 < 0.12;
  const near = player.x > HOUSE_X - 300;
  const w = Math.sin(time * 2.4);
  const hip = -34;
  const sh = -55 + b;
  const hy = -69 + b;

  ctx.fillStyle = 'rgba(32,64,46,.2)';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 15, 3.5, 0, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-1, 1);

  // rambut panjang di belakang, berkibar
  ctx.beginPath();
  ctx.moveTo(-8, hy - 4);
  ctx.quadraticCurveTo(-16 - w * 2, hy + 16, -14 - w * 4, hip + 2);
  ctx.quadraticCurveTo(-9 - w * 3, hip - 2, -6 - w * 3, hip + 4);
  ctx.quadraticCurveTo(-4, hy + 18, 0, hy + 10);
  ctx.lineTo(4, hy - 8);
  ctx.closePath();
  ink(ctx, '#4a2c22');

  // rok panjang yang mengayun
  ctx.beginPath();
  ctx.moveTo(-7, hip - 4);
  ctx.lineTo(-13 + w * 1.5, -1);
  ctx.quadraticCurveTo(0, 2, 14 + w * 2, -1);
  ctx.lineTo(8, hip - 4);
  ctx.closePath();
  ink(ctx, '#ef93ad');
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#fbd3de';
  ctx.fillRect(-20, -8, 40, 4);
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  for (let i = 0; i < 5; i++) circle(ctx, -9 + i * 5 + w, -15 + (i % 2) * 6, 1.4);
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(-3, 0, 3.5, 2, 0, 0, TAU);
  ink(ctx, '#c97a5a');
  ctx.beginPath();
  ctx.ellipse(5, 0, 3.5, 2, 0, 0, TAU);
  ink(ctx, '#c97a5a');

  // kebaya
  ctx.beginPath();
  ctx.roundRect(-8, sh, 16, hip - sh + 2, [7, 7, 2, 2]);
  ink(ctx, '#fde6ec');
  ctx.strokeStyle = '#e7a3b6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-1, sh + 1);
  ctx.lineTo(3, hip);
  ctx.stroke();
  ctx.fillStyle = '#e0577a';
  circle(ctx, 1, sh + 6, 1.2);
  circle(ctx, 2, sh + 11, 1.2);
  ctx.fillStyle = '#f0c4a2';
  ctx.fillRect(-1, hy + 9, 5, 6);

  // tangan: memegang buket, melambai saat pemain dekat
  limb(ctx, -5, sh + 3, -1, sh + 16, 4.5, '#fde6ec');
  if (near) {
    const wave = Math.sin(time * 8) * 4;
    limb(ctx, 5, sh + 3, 10 + wave * 0.3, sh - 10, 4.5, '#fde6ec');
    ctx.beginPath();
    ctx.arc(10 + wave * 0.5, sh - 12, 2.6, 0, TAU);
    ink(ctx, '#f8dcc0');
  } else {
    limb(ctx, 5, sh + 3, 3, sh + 16, 4.5, '#fde6ec');
  }
  ctx.fillStyle = '#4f9a55';
  circle(ctx, 1, sh + 18, 4);
  ['#fff', '#ffc4d6', '#fff', '#ffe08a'].forEach((c, i) => {
    ctx.fillStyle = c;
    circle(ctx, -2 + i * 2.2, sh + 15 + (i % 2) * 2, 2.4);
  });

  // kepala
  ctx.beginPath();
  ctx.ellipse(1.5, hy + 1, 9.5, 11, 0, 0, TAU);
  ink(ctx, '#f8dcc0');
  drawFace(ctx, hy + 1.5, blink, true);

  // poni & rambut atas
  ctx.beginPath();
  ctx.moveTo(-9, hy + 6);
  ctx.quadraticCurveTo(-12, hy - 12, 1, hy - 12.5);
  ctx.quadraticCurveTo(12, hy - 12, 11.5, hy - 1);
  ctx.quadraticCurveTo(8, hy - 7, 3, hy - 6);
  ctx.quadraticCurveTo(-2, hy - 5, -4, hy - 1);
  ctx.quadraticCurveTo(-6, hy + 2, -6, hy + 8);
  ctx.closePath();
  ink(ctx, '#4a2c22');
  ctx.beginPath();
  ctx.moveTo(-6, hy + 2);
  ctx.quadraticCurveTo(-11 - w, hy + 14, -8 - w * 2, hy + 22);
  ctx.quadraticCurveTo(-6, hy + 14, -5, hy + 6);
  ink(ctx, '#4a2c22');
  ctx.strokeStyle = 'rgba(255,255,255,.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, hy - 3, 9, -2.5, -1.3);
  ctx.stroke();

  // ronce melati & bunga rambut
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(-9 + i * 1.2, hy - 7 + i * 4, 1.9, 0, TAU);
    ink(ctx, '#fff');
  }
  for (let k = 0; k < 5; k++) {
    const a = k * 1.256;
    ctx.beginPath();
    ctx.ellipse(-6 + Math.cos(a) * 2.6, hy - 10 + Math.sin(a) * 2.6, 2.2, 1.4, a, 0, TAU);
    ink(ctx, '#ff9bb5');
  }
  ctx.fillStyle = '#f2b84b';
  circle(ctx, -6, hy - 10, 1.3);

  ctx.restore();
  nameTag(ctx, INVITATION.bride, x, y - 92);
  if (near) heart(ctx, x - 16, y - 106 + Math.sin(time * 4) * 3, 6, '#e0574a');
}

/** Anak ayam yang mengikuti pemain. */
export function drawChick(ctx, { chick, player, time }) {
  const { x, y } = chick;
  const squash = chick.grounded ? 1 : 1.08;
  const f = player.facing;

  ctx.fillStyle = 'rgba(32,64,46,.18)';
  ctx.beginPath();
  ctx.ellipse(x, GROUND_Y + 2, 8, 2.5, 0, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 / squash, squash);
  ctx.fillStyle = '#ffe27a';
  circle(ctx, 0, -10, 10);
  ctx.fillStyle = '#fff1b0';
  circle(ctx, -2, -13, 5);
  // paruh
  ctx.fillStyle = '#f29b4b';
  ctx.beginPath();
  ctx.moveTo(8 * f, -11);
  ctx.lineTo(13 * f, -9);
  ctx.lineTo(8 * f, -7);
  ctx.fill();
  // mata & pipi
  ctx.fillStyle = '#2a1d1a';
  circle(ctx, 4 * f, -12, 1.5);
  ctx.fillStyle = 'rgba(255,130,140,.6)';
  circle(ctx, 2 * f, -7, 2);
  // sayap mengepak
  ctx.fillStyle = '#ffd24a';
  ctx.beginPath();
  ctx.ellipse(-4 * f, -9, 4, 2.5, Math.sin(time * 12) * 0.4, 0, TAU);
  ctx.fill();
  // kaki
  ctx.fillStyle = '#f29b4b';
  ctx.fillRect(-3, -1, 1.5, 2);
  ctx.fillRect(2, -1, 1.5, 2);
  ctx.restore();
}
