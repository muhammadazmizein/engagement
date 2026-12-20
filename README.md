# Undangan Lamaran Azmi & Gina

Undangan lamaran digital berbentuk game platformer: temani Azmi dan si anak ayam menyusuri
padang rumput, kumpulkan seserahan, dan baca papan berisi detail acara sampai tiba di rumah Gina.

Ada dua versi, masing-masing proyek React + Vite yang berdiri sendiri:

| Folder | Keterangan |
|---|---|
| [`undangan-lamaran-fullscreen/`](undangan-lamaran-fullscreen) | **Versi utama.** Layar penuh, mobile-first, gaya lukisan pedesaan anime, langit pagi → senja, kartu undangan dengan hitung mundur, kalender & bagikan. |
| [`undangan-lamaran/`](undangan-lamaran) | Versi pertama: game di dalam bingkai dengan tombol di bawahnya. |

## Menjalankan

```bash
cd undangan-lamaran-fullscreen
npm install
npm run dev
```

Data undangan (nama, tanggal, alamat, link peta) ada di `src/data/invitation.js` pada tiap proyek.
