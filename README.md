# Prasidra

Aplikasi web (PWA) untuk belajar dan latihan Tryout SKD CPNS 2026: materi TWK, TIU, TKP, latihan soal, pembahasan, dan glosarium. Gratis, bisa dipakai offline.

Live: https://iwyusdaz.github.io/CPNS

Dibuat oleh I Wayan Usada.

## Struktur

```text
index.html      halaman utama
manifest.json   konfigurasi PWA (nama, ikon)
sw.js           service worker (cache offline)
css/            gaya tampilan
js/core/        konfigurasi dan logika inti
js/data/        bank soal dan materi
js/modules/     modul fitur
assets/         font dan gambar
```

## Menjalankan di komputer

Buka lewat server lokal, bukan klik ganda file:

```bash
npx serve .
```

## Fitur online (belum aktif)

Ranking, jumlah pengguna online, dinding traktir, saran, dan survei butuh backend. Sampai backend tersambung, fitur itu disembunyikan dan sisanya berjalan offline. Untuk mengaktifkan, isi `window.PRASIDRA_ENDPOINT` di `js/core/config.js`, lalu hapus `css/prasidra-offline.css` dan `js/core/prasidra-offline.js` dari `index.html`.

## Link yang perlu diisi

Cari `#TODO-link-` di `index.html` dan `js/` lalu ganti dengan link asli: Instagram, LinkedIn, aplikasi lain, Saweria, dan buku rekomendasi.

## Setiap kali update

Naikkan versi `V` di `sw.js` (misal `prasidra-v1` ke `prasidra-v2`) supaya HP pengguna mengambil file terbaru.
