const PETAL_COLORS = ['#ffc4d6', '#fff', '#ffe08a', '#fffbe8'];

/** Ledakan bintang & hati (saat ambil seserahan / sampai rumah). */
export function burst(list, x, y, colors, count) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 60 + Math.random() * 190;
    list.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 90,
      life: 0.8 + Math.random() * 0.7,
      color: colors[i % colors.length],
      isHeart: i % 3 === 0,
      isDust: false,
      rot: 0,
    });
  }
}

/** Kepulan debu kecil (saat lompat / mendarat). */
export function puff(list, x, y, count) {
  for (let i = 0; i < count; i++) {
    list.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y - 3,
      vx: (Math.random() - 0.5) * 60,
      vy: -10 - Math.random() * 20,
      life: 0.45,
      color: 'rgba(255,255,255,.85)',
      isHeart: false,
      isDust: true,
      rot: 0,
    });
  }
}

/** Menggerakkan partikel; mengembalikan daftar yang masih hidup. */
export function updateParticles(list, dt) {
  for (const q of list) {
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vy += (q.isDust ? -20 : 300) * dt;
    if (q.isDust) q.vx *= 0.96;
    q.life -= dt;
    q.rot += dt * 4;
  }
  return list.filter((q) => q.life > 0);
}

export function createPetals(count = 34) {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 1400,
    y: Math.random() * 900,
    size: 0.6 + Math.random() * 0.8,
    phase: Math.random() * 6,
    color: PETAL_COLORS[i % PETAL_COLORS.length],
  }));
}

/** Kelopak bunga beterbangan (koordinat layar, bukan dunia). */
export function updatePetals(petals, dt, time, viewW, viewH, fast) {
  for (const p of petals) {
    p.x += (28 + (fast ? 60 : 0)) * p.size * dt;
    p.y += (14 + Math.sin(time + p.phase) * 12) * p.size * dt;
    if (p.x > viewW + 20) {
      p.x = -20;
      p.y = Math.random() * viewH * 0.8;
    }
    if (p.y > viewH + 10) p.y = -10;
  }
}
