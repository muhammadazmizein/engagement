# Undangan Lamaran — game platformer (React + Vite)

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run build    # hasil produksi di folder dist/
npm run preview  # cek hasil build
```

## Mengganti data undangan

Semua nama, tanggal, alamat, link peta, dan teks papan ada di **`src/data/invitation.js`**.

## Struktur

```
src/
├── App.jsx                  # menyusun semua komponen
├── main.jsx                 # entry point React
├── data/invitation.js       # data undangan & teks papan
├── hooks/
│   ├── useGame.js           # menghubungkan engine game dengan state React
│   └── useKeyboardControls.js
├── game/                    # engine game (JavaScript biasa, tanpa React)
│   ├── GameEngine.js        # loop, update, input, callback ke UI
│   ├── constants.js         # ukuran dunia, fisika, platform, seserahan
│   ├── physics.js           # pendaratan ke tanah/platform
│   ├── particles.js         # bintang, hati, debu, kelopak bunga
│   ├── audio.js             # efek suara & musik (Web Audio)
│   └── draw/                # semua gambar canvas
│       ├── shapes.js        # bentuk dasar (lingkaran, hati, bintang…)
│       ├── background.js    # langit, awan, burung, bukit
│       ├── world.js         # tanah, pagar, platform, papan, seserahan
│       ├── house.js         # rumah mempelai wanita
│       ├── characters.js    # mempelai pria, wanita, anak ayam
│       └── effects.js       # partikel, kupu-kupu, kelopak
├── components/              # UI React (tiap komponen punya CSS sendiri)
│   ├── Header/  GameStage/  Hud/  SignBubble/
│   ├── Overlay/ StartOverlay/  EndOverlay/
│   └── ControlPad/  Footer/
└── styles/global.css        # variabel warna, font, tombol .btn
```

Engine tidak bergantung pada React: ia menggambar ke canvas dan memberi kabar ke UI lewat
callback (`onGiftsChange`, `onProgress`, `onSign`, `onFinish`). React hanya mengurus HUD,
gelembung papan, kartu pembuka/penutup, dan tombol sentuh.
