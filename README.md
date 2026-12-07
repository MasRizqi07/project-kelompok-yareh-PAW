# Warkop Ya'reh — Platform Digital Layanan Masyarakat & Ekosistem UMKM 24 Jam

Website dan portal multi-peran resmi untuk mitra UMKM **Warkop Ya'reh Surabaya** (Cabang Wonokromo & Cabang Prapen), dikembangkan sebagai produk digital layanan masyarakat oleh kelompok mahasiswa: **Rizqi**, **Rifqi**, dan **Alfredo** (Mata Kuliah Ibu Rahmi).

## Cabang Mitra Resmi
1. **Cabang 1 — Wonokromo (Jetis Kulon)**
   - Alamat: Jl. Raya Jetis Kulon I No.38, Wonokromo, Kec. Wonokromo, Surabaya, Jawa Timur 60243
   - Jam Operasional: Buka 24 Jam (Jam ramai utama: ~09.00 & ~17.00)
   - Tenant Kolaborasi: Bebek Kak Toan & @N 99 Store
2. **Cabang 2 — Prapen**
   - Alamat: Jl. Raya Prapen No.39, Prapen, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60239
   - Jam Operasional: Buka 24 Jam
   - Kontak: `0821-3735-4606` | Instagram/TikTok: `@warkopyareh2prapen`
   - Tenant Kolaborasi: Bebek Goreng Kak Toan 2 & D'Seafood Surabaya

## Struktur Direktori
```text
warkop ya'reh/
├── index.html          # Halaman utama (Landing Page lengkap, katalog, reservasi, loyalty, aspirasi)
├── login.html          # Halaman Login & Workspace 4 Peran (User, Client, Admin, Owner)
├── beranda.html        # Redirect kompatibilitas menuju index.html
├── style.css           # Entry stylesheet (mengimpor modul CSS)
├── script.js           # Entry script kompatibilitas
├── PRD.md              # Product Requirements Document & peta kebutuhan mitra
├── DESIGN.md           # Design System, token warna dual-ambience, tipografi, & standar animasi
├── README.md           # Dokumentasi proyek & panduan tim
├── css/
│   ├── tokens.css      # Variabel warna, font, radius, elevasi, dan mode Siang/Malam 24H
│   ├── animations.css  # Preloader spinner, ripple kursor, shimmer tombol, toast, & reduced-motion
│   ├── components.css  # Navbar adaptif, tombol interaktif, modal, laci keranjang, footer
│   ├── landing.css     # Styling seluruh section landing page
│   └── auth.css        # Styling portal login multi-role & dashboard pasca-login
├── js/
│   ├── data.js         # Data cabang, katalog menu IDR, kamus ID/EN, event, & akun demo 4 peran
│   ├── ui-feedback.js  # Preloader rendering, sistem Toast notifikasi, & efek ripple warna tombol
│   ├── landing.js      # Logika interaktif halaman utama (menu, keranjang, reservasi, loyalty, aspirasi)
│   └── auth.js         # Logika autentikasi & workspace interaktif User, Client, Admin, Owner
└── img/                # Aset foto cabang, logo bebek kopi, biji kopi, & foto menu
```

## Fitur Utama
- **Animasi Preloader & Notifikasi Loading**: Dual-ring coffee roast spinner saat rendering awal serta spinner inline + toast notification saat aksi pengguna.
- **Tombol Reaktif Kursor**: Efek ripple berasal tepat dari posisi klik kursor, elevasi halus, dan perubahan warna aktif yang kontras.
- **Dual Ambience (`Siang Hangat` & `Malam 24 Jam`)** serta **Bilingual (`ID` / `EN`)**.
- **Katalog Menu & Slip Order WhatsApp + Hitung Kembalian**: Mendukung kustomisasi rasa/takaran (seperti level manis dan kuah mie nyemek) serta pemesanan terhubung ke tenant kolaborasi.
- **Kanal Aspirasi Layanan Masyarakat**: Pengunjung dapat mengirim masukan kebersihan, musik, colokan, atau kasir yang otomatis tersinkron ke dashboard **Owner** dan **Admin** melalui `localStorage`.
- **Portal Login Multi-Peran (`login.html`)**: Halaman autentikasi dan preview workspace interaktif untuk **User**, **Client**, **Admin**, dan **Owner**.

## Cara Menjalankan Lokal
Cukup buka `index.html` di browser modern, atau jalankan server lokal:
```powershell
python -m http.server 8080
```
Lalu akses `http://localhost:8080/index.html` dan `http://localhost:8080/login.html`.
