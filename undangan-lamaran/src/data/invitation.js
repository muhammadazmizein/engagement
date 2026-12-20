/**
 * DATA UNDANGAN.
 * Semua komponen dan game membaca dari sini.
 */
export const INVITATION = {
  groom: 'Azmi',
  bride: 'Gina',
  groomFullName: 'Muhammad Azmi Zein',
  brideFullName: 'Gina Saskia Mouriska',
  day: 'Minggu, 31 Januari 2027',
  time: '09.00 – 13.00 WIB',
  dateISO: '2027-01-31T09:00:00+07:00',
  place: 'Kediaman Keluarga Gina',
  address: 'Taman Raya Rajeg Blok C-06/30, RT 003/RW 005, Mekarsari, Rajeg, Kabupaten Tangerang, Banten',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-6.1261274%2C106.5336688', // titik lokasi acara
};

/** Papan yang muncul di sepanjang jalan. `x` = posisi di dunia game. */
export const SIGNS = [
  {
    x: 380,
    title: 'Halo!',
    text: `Bantu ${INVITATION.groom} berjalan ke rumah ${INVITATION.bride}. Kumpulkan seserahan di sepanjang jalan ya.`,
  },
  {
    x: 1050,
    title: 'Kabar bahagia',
    text: `${INVITATION.groom} akan datang melamar ${INVITATION.bride}, dan kami ingin kamu ikut menyaksikan.`,
  },
  { x: 1700, title: 'Kapan?', text: `${INVITATION.day}, pukul ${INVITATION.time}` },
  { x: 2350, title: 'Di mana?', text: `${INVITATION.place}, ${INVITATION.address}` },
];

/** Teks yang disalin lewat tombol "Salin detail". */
export function invitationText() {
  const inv = INVITATION;
  return `Undangan Lamaran ${inv.groom} & ${inv.bride}\n${inv.day}, ${inv.time}\n${inv.place}, ${inv.address}`;
}

/** Jumlah hari menuju acara (dibulatkan ke atas). */
export function daysUntilEvent(now = new Date()) {
  return Math.ceil((new Date(INVITATION.dateISO) - now) / 864e5);
}
