# Prasada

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

Ranking, jumlah pengguna online, dinding traktir, saran, dan survei butuh backend. Sampai backend tersambung, fitur itu disembunyikan dan sisanya berjalan offline. Untuk mengaktifkan, isi `window.PRASADA_ENDPOINT` di `js/core/config.js`, lalu hapus `css/prasada-offline.css` dan `js/core/prasada-offline.js` dari `index.html`.

## Link yang perlu diisi

Sudah terpasang: X (@wayanhq) dan Saweria. Masih placeholder: `#TODO-link-app-lain` (aplikasi lain) dan `#TODO-link-buku` (buku rekomendasi) — cari di `index.html` lalu ganti dengan link asli.

## Setiap kali update

Naikkan versi `V` di `sw.js` (misal `prasada-v1` ke `prasada-v2`) supaya HP pengguna mengambil file terbaru.
