/**
 * DATA UNDANGAN.
 * Semua komponen dan game membaca dari sini.
 */
/** Alamat per baris agar rapi di layar HP. */
const ADDRESS_LINES = ['Taman Raya Rajeg', 'Blok C-06/30, RT 003/RW 005', 'Mekarsari, Rajeg', 'Kabupaten Tangerang, Banten'];

export const INVITATION = {
  groom: 'Azmi',
  bride: 'Gina',
  groomFullName: 'Muhammad Azmi Zein',
  brideFullName: 'Gina Saskia Mouriska',
  day: 'Sabtu, 30 Januari 2027',
  time: '09.00 – 13.00 WIB',
  dateISO: '2027-01-30T09:00:00+07:00',
  durationHours: 4, // untuk "Simpan ke kalender"
  place: 'Kediaman Keluarga Gina',
  addressLines: ADDRESS_LINES,
  address: ADDRESS_LINES.join(', '),
  /**
   * Lagu latar: taruh file MP3 di public/music/ dengan nama ini.
   * Jika file tidak ada, game memakai musik bawaan.
   */
  musicUrl: '/music/lagu.mp3',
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

/** Link Google Calendar berisi tanggal, waktu, dan lokasi acara. */
export function calendarUrl() {
  const inv = INVITATION;
  const start = new Date(inv.dateISO);
  const end = new Date(start.getTime() + inv.durationHours * 36e5);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Lamaran ${inv.groom} & ${inv.bride}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: `${inv.place}, ${inv.address}`,
    details: invitationText(),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
