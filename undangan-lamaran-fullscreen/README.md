# Undangan Lamaran — versi layar penuh

Game undangan lamaran bergaya lukisan pedesaan anime: awan kumulus menjulang, gunung berkabut,
rumput tersapu angin, dan langit yang berubah dari pagi ke senja keemasan selama perjalanan.
Dirancang untuk HP (potret & lanskap), tetap rapi di desktop.

## Menjalankan

```bash
npm install
npm run dev      # buka alamat yang muncul; tambahkan --host untuk dicoba dari HP di Wi-Fi yang sama
npm run build    # hasil produksi di folder dist/
npm run preview
```

## Mengganti data undangan

Semua nama, tanggal, alamat, link peta, durasi acara (untuk kalender), dan teks papan ada di
**`src/data/invitation.js`**.

## Struktur

```
src/
├── App.jsx                     # menyusun layar: game, HUD, papan, kontrol, layar pembuka & kartu
├── data/invitation.js          # data undangan, teks papan, link kalender
├── hooks/
│   ├── useGame.js              # menghubungkan engine dengan state React
│   ├── useKeyboardControls.js
│   ├── useFullscreen.js        # tombol layar penuh (Android & desktop)
│   └── useCountdown.js         # hitung mundur live
├── game/                       # engine (JavaScript biasa, tanpa React)
│   ├── GameEngine.js           # loop, kamera, viewport adaptif, callback ke UI
│   ├── constants.js            # ukuran dunia, fisika, platform, seserahan, awan
│   ├── palette.js              # warna pagi → siang → senja
│   ├── physics.js / particles.js / audio.js
│   └── draw/
│       ├── background.js       # langit, matahari, awan kumulus, gunung, bukit
│       ├── world.js            # tanah, padang, pagar, platform, papan, seserahan, kunang-kunang
│       ├── house.js            # rumah mempelai wanita (jendela & lampu menyala saat senja)
│       ├── characters.js       # mempelai pria, wanita, anak ayam
│       ├── effects.js          # partikel, kelopak, rumput depan, cahaya senja & vignette
│       └── shapes.js           # bentuk dasar, angin, cahaya
└── components/
    ├── GameStage/              # panggung layar penuh + tekstur kertas
    ├── Hud/                    # seserahan, jalur perjalanan, musik, layar penuh
    ├── SignBubble/             # catatan kertas saat melewati papan
    ├── TitleScreen/            # layar pembuka
    ├── TouchControls/          # tombol ◀ ▶ dan lompat (hanya di perangkat sentuh)
    ├── InvitationSheet/        # kartu undangan + hitung mundur
    └── Icons/                  # ikon SVG
```

## Catatan layar penuh

- Halaman selalu memenuhi layar (`100dvh`, aman untuk poni/notch HP).
- Di Android, menekan "Mulai perjalanan" otomatis masuk mode layar penuh.
- iPhone tidak mengizinkan mode layar penuh untuk halaman web; tampilannya tetap penuh di dalam
  Safari, dan benar-benar penuh jika dibuka lewat "Tambahkan ke Layar Utama".
