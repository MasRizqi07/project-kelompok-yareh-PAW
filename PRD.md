# PRD.md — Product Requirements Document (Warkop Ya'reh Digital Ecosystem)

## 1. Konteks Proyek
- **Mata Kuliah / Dosen**: Produk Digital Layanan Masyarakat — Ibu Rahmi
- **Tim Pengembang**: Rizqi (Lead & Engineering), Rifqi (UI/UX & Frontend), Alfredo (Riset Mitra, Konten, & QA)
- **Mitra UMKM**: Warkop Ya'reh (Cabang Jetis Kulon Wonokromo & Cabang Prapen, Surabaya)

## 2. Masalah Mitra & Publik (Berdasarkan Riset Awal)
1. **Belum Ada Pusat Informasi Resmi**: Tidak ada website resmi di Google Maps; Cabang Wonokromo belum mencantumkan nomor telepon dan status profil bisnis belum diklaim.
2. **Transparansi Fasilitas & Menu**: Pengunjung yang bekerja/nugas 1,5–4 jam butuh kepastian jam ramai, WiFi, colokan, area lantai 1/2, harga Rp 1–25.000, serta paket tenant **Bebek Kak Toan** & **D'Seafood**.
3. **Kendala Layanan Operasional (Dari Ulasan Google Maps)**:
   - Suara musik di lantai bawah terasa terlalu kencang bagi sebagian pengunjung.
   - Kebersihan dan ketersediaan kursi bersandar di lantai 2 perlu pemantauan rutin.
   - Penambahan colokan & konsistensi resep (misal takaran kuah *mie nyemek*).
   - Insiden keterlambatan uang kembalian saat kasir ramai.

## 3. Lingkup Fitur MVP (Yang Dibangun di Codebase)
1. **Landing Page Komprehensif (`index.html`)**: Profil mitra 24 jam, kolaborasi tenant, katalog menu & kustomizer pesanan, slip order WhatsApp + kalkulator kembalian, info dua cabang + grafik jam ramai + reservasi meja, jadwal komunitas, kartu loyalty 3D, dan form **Aspirasi & Layanan Masyarakat**.
2. **Portal Autentikasi Multi-Peran (`login.html`)**: Login & demo workspace interaktif untuk **User**, **Client (Mitra Tenant)**, **Admin (Kasir/Staff 24H)**, dan **Owner (Pemilik)** yang langsung terhubung dengan data aspirasi dari Landing Page.
3. **Panduan Validasi Lapangan**: Seluruh harga final menu, nomor kontak Cabang Wonokromo, dan SOP takaran siap diperbarui segera setelah wawancara Minggu ke-1 bersama pemilik dan staf Warkop Ya'reh.
