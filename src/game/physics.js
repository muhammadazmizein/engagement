import { GROUND_Y, PLATFORMS } from './constants';

/**
 * Mendaratkan objek ke tanah atau platform.
 * @param {{x:number,y:number,vy:number,grounded:boolean}} body
 * @param {number} prevY posisi y sebelum frame ini (untuk cek dari atas)
 */
export function resolveLanding(body, prevY) {
  body.grounded = false;
  if (body.y >= GROUND_Y) {
    body.y = GROUND_Y;
    body.vy = 0;
    body.grounded = true;
  }
  for (const p of PLATFORMS) {
    const fallingOnto = body.vy >= 0 && prevY <= p.y + 1 && body.y >= p.y;
    const withinX = body.x > p.x - 10 && body.x < p.x + p.w + 10;
    if (fallingOnto && withinX) {
      body.y = p.y;
      body.vy = 0;
      body.grounded = true;
    }
  }
}

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
