import { INVITATION, SIGNS } from '../data/invitation';
import { AudioPlayer } from './audio';
import { BOTTOM_SHARE, GIFT_SPOTS, HOUSE_X, PHYSICS, START_X, VIEW_HEIGHT, VIEW_MIN_H, VIEW_MIN_W, WORLD_WIDTH } from './constants';
import { clamp, resolveLanding } from './physics';
import { burst, createPetals, puff, updateParticles, updatePetals } from './particles';
import { drawBackground } from './draw/background';
import { drawWorld } from './draw/world';
import { drawAtmosphere, drawForeground, drawPetals } from './draw/effects';

const CELEBRATION_COLORS = ['#ff8fa8', '#f2b84b', '#fff', '#ffc4d6'];
const GIFT_COLORS = ['#f2b84b', '#ff8fa8', '#fff'];

/** State satu kali perjalanan (direset saat "Main lagi"). */
function createRunState() {
  return {
    player: { x: START_X, y: 300, vx: 0, vy: 0, grounded: true, facing: 1, walk: 0 },
    chick: { x: START_X - 40, y: 300, vy: 0, grounded: true },
    gifts: GIFT_SPOTS.map(([x, y]) => ({ x, y, got: false })),
    seen: new Set(),
    particles: [],
    ended: false,
  };
}

/**
 * Engine game berbasis canvas, terpisah dari React.
 * Komunikasi ke UI lewat callback:
 *  - onGiftsChange(count)
 *  - onProgress(0..1)
 *  - onSign({ key, title, text })
 *  - onFinish({ gifts })
 */
export class GameEngine {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;
    this.audio = new AudioPlayer(INVITATION.musicUrl);
    this.keys = { left: 0, right: 0 };
    this.jumpQueued = false;
    this.timeouts = new Set();
    this.signCounter = 0;
    this.lastProgress = -1;
    this.scale = 1;

    this.state = {
      time: 0,
      cam: 0,
      viewW: 640,
      viewH: VIEW_HEIGHT,
      offsetY: 0, // posisi y layar untuk y dunia = 0
      top: 0, // y dunia di tepi atas layar
      bottom: VIEW_HEIGHT, // y dunia di tepi bawah layar
      dayT: 0, // 0 = pagi, 1 = senja (mengikuti progres, dihaluskan)
      started: false,
      petals: createPetals(),
      ...createRunState(),
    };

    this.frame = this.frame.bind(this);
    this.resize = this.resize.bind(this);
    this.handleCanvasPointer = this.handleCanvasPointer.bind(this);

    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(canvas);
    this.resize();
    canvas.addEventListener('pointerdown', this.handleCanvasPointer);

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.frame);
  }

  /* ---------- API publik ---------- */

  start() {
    this.audio.init();
    this.audio.chime();
    this.state.started = true;
  }

  restart() {
    this.clearTimeouts();
    Object.assign(this.state, createRunState());
    this.state.started = true;
    this.callbacks.onGiftsChange?.(0);
    this.emitProgress(true);
  }

  setKey(direction, pressed) {
    if (direction in this.keys) this.keys[direction] = pressed ? 1 : 0;
  }

  jump() {
    this.jumpQueued = true;
  }

  setMusic(on) {
    this.audio.setMusic(on);
  }

  get giftCount() {
    return this.state.gifts.filter((g) => g.got).length;
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointerdown', this.handleCanvasPointer);
    this.clearTimeouts();
    this.audio.destroy();
  }

  /* ---------- internal ---------- */

  get playing() {
    return this.state.started && !this.state.ended;
  }

  handleCanvasPointer() {
    if (this.playing) this.jump();
  }

  /**
   * Skala dipilih agar layar memuat minimal VIEW_MIN_W x VIEW_MIN_H satuan.
   * Di HP potret, sisa tinggi dibagi: sebagian besar jadi langit, sisanya padang di bawah jalan.
   */
  resize() {
    const s = this.state;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = (this.canvas.width = Math.round(this.canvas.clientWidth * dpr));
    const h = (this.canvas.height = Math.round(this.canvas.clientHeight * dpr));
    if (!w || !h) return;
    this.scale = Math.min(h / VIEW_MIN_H, w / VIEW_MIN_W);
    s.viewW = w / this.scale;
    s.viewH = h / this.scale;
    const extraBottom = Math.max(0, s.viewH - VIEW_HEIGHT) * BOTTOM_SHARE;
    s.offsetY = s.viewH - VIEW_HEIGHT - extraBottom;
    s.top = -s.offsetY;
    s.bottom = VIEW_HEIGHT + extraBottom;
  }

  later(fn, ms) {
    const id = setTimeout(() => {
      this.timeouts.delete(id);
      fn();
    }, ms);
    this.timeouts.add(id);
  }

  clearTimeouts() {
    this.timeouts.forEach(clearTimeout);
    this.timeouts.clear();
  }

  emitProgress(force = false) {
    const p = clamp((this.state.player.x - START_X) / (HOUSE_X - 190), 0, 1);
    const rounded = Math.round(p * 1000) / 1000;
    if (force || rounded !== this.lastProgress) {
      this.lastProgress = rounded;
      this.callbacks.onProgress?.(rounded);
    }
  }

  frame(now) {
    const dt = Math.min(PHYSICS.maxFrameTime, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.update(dt);
    this.render();
    this.rafId = requestAnimationFrame(this.frame);
  }

  update(dt) {
    const s = this.state;
    s.time += dt;

    this.updatePlayer(dt);
    this.updateChick(dt);
    this.collectGifts();
    this.checkSigns();
    this.checkArrival();

    s.particles = updateParticles(s.particles, dt);
    updatePetals(s.petals, dt, s.time, s.viewW, s.viewH, s.ended);

    const target = Math.max(0, Math.min(WORLD_WIDTH - s.viewW, s.player.x - s.viewW * 0.38));
    s.cam += (target - s.cam) * Math.min(1, dt * 6);

    const journey = clamp((s.player.x - START_X) / (HOUSE_X - 190), 0, 1);
    s.dayT += (journey - s.dayT) * Math.min(1, dt * 1.5);

    if (s.started && s.player.vx) this.emitProgress();
  }

  updatePlayer(dt) {
    const s = this.state;
    const p = s.player;

    if (!this.playing) {
      p.vx = 0;
    } else {
      const dir = this.keys.right - this.keys.left;
      p.vx = dir * PHYSICS.walkSpeed;
      if (dir) p.facing = dir;
      if (this.jumpQueued && p.grounded) {
        p.vy = PHYSICS.jumpVelocity;
        p.grounded = false;
        this.audio.jump();
        puff(s.particles, p.x, p.y, 6);
      }
    }
    this.jumpQueued = false;

    const prevY = p.y;
    p.vy += PHYSICS.gravity * dt;
    p.x = clamp(p.x + p.vx * dt, 30, WORLD_WIDTH - 40);
    p.y += p.vy * dt;

    const wasInAir = !p.grounded;
    resolveLanding(p, prevY);
    if (wasInAir && p.grounded) puff(s.particles, p.x, p.y, 5);

    p.walk = p.grounded && p.vx ? p.walk + dt * 12 : 0;
  }

  /** Anak ayam mengikuti di belakang dan ikut melompat. */
  updateChick(dt) {
    const { player: p, chick: c } = this.state;
    const targetX = p.x - 38 * p.facing;
    const prevY = c.y;

    c.x += (targetX - c.x) * Math.min(1, dt * 5);
    c.vy += PHYSICS.gravity * dt;
    c.y += c.vy * dt;
    resolveLanding(c, prevY);

    const playerAbove = p.y < c.y - 20;
    if (c.grounded && (Math.abs(targetX - c.x) > 6 || playerAbove)) {
      c.vy = playerAbove ? -620 : -260;
      c.grounded = false;
    }
  }

  collectGifts() {
    const s = this.state;
    const p = s.player;
    for (const g of s.gifts) {
      if (g.got || Math.abs(g.x - p.x) >= 28 || Math.abs(g.y - (p.y - 32)) >= 42) continue;
      g.got = true;
      this.audio.gift();
      burst(s.particles, g.x, g.y, GIFT_COLORS, 16);
      this.callbacks.onGiftsChange?.(this.giftCount);
    }
  }

  checkSigns() {
    const s = this.state;
    SIGNS.forEach((sign, i) => {
      if (s.player.x <= sign.x - 20 || s.seen.has(i)) return;
      s.seen.add(i);
      this.audio.sign();
      this.callbacks.onSign?.({ key: ++this.signCounter, title: sign.title, text: sign.text });
    });
  }

  checkArrival() {
    const s = this.state;
    if (!this.playing || s.player.x <= HOUSE_X - 70) return;

    s.ended = true;
    this.audio.chime();
    for (let i = 0; i < 7; i++) {
      this.later(() => {
        burst(s.particles, HOUSE_X - 30 + Math.random() * 80, 160 + Math.random() * 80, CELEBRATION_COLORS, 30);
      }, i * 170);
    }
    this.later(() => {
      this.emitProgress(true);
      this.callbacks.onFinish?.({ gifts: this.giftCount });
    }, 1600);
  }

  render() {
    const { ctx, state, scale } = this;
    // lapisan dunia: y dunia digeser agar jalan berada di bagian bawah layar
    ctx.setTransform(scale, 0, 0, scale, 0, state.offsetY * scale);
    drawBackground(ctx, state);
    drawWorld(ctx, state);
    drawForeground(ctx, state);
    // lapisan layar
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawPetals(ctx, state);
    drawAtmosphere(ctx, state);
  }
}
