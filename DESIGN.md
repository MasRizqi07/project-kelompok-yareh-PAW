# DESIGN.md — Warkop Ya'reh Design System

## 1. Aesthetic Direction
**Surabaya 24H Heritage Brew & Night-Glow Bistro** — memadukan kehangatan visual warung kopi rakyat (`#f6efe6` / `#9e2323` yang selaras dengan kode awal) dan kilau neon malam operasional 24 jam (`#0f0c0a` / `#f59e0b` sesuai fasad papan nama Warkop Ya'reh & maskot bebek kopi).

## 2. Typography
- **Display**: `Playfair Display` (headings utama, aksen editorial)
- **UI & Body**: `Plus Jakarta Sans` (keterbacaan tinggi di perangkat mobile & desktop)
- **Monospace**: `JetBrains Mono` (harga IDR, jam operasional, kode antrean, timer OTP, saldo poin)

## 3. Color Tokens
### Mode Siang Hangat (Default)
- `--bg-canvas`: `#f6efe6`
- `--bg-surface`: `#fffaf3`
- `--bg-elevated`: `#ffffff`
- `--text-primary`: `#1f1612`
- `--text-muted`: `#63564c`
- `--brand-crimson`: `#9e2323`
- `--brand-crimson-deep`: `#641919`
- `--brand-amber`: `#d97706`
- `--brand-gold`: `#f59e0b`

### Mode Malam 24 Jam
- `--bg-canvas`: `#0f0c0a`
- `--bg-surface`: `#181310`
- `--bg-elevated`: `#221b17`
- `--text-primary`: `#f8f1e7`
- `--text-muted`: `#b8a99a`
- `--brand-crimson`: `#dc2626`
- `--brand-amber`: `#f59e0b`

### Aksen Role Portal (`login.html`)
- **User (Pelanggan)**: Amber Gold `#d97706` / `#f59e0b`
- **Client (Mitra Tenant)**: Emerald Teal `#059669` / `#10b981`
- **Admin (Kasir & Staff)**: Crimson Red `#b91c1c` / `#ef4444`
- **Owner (Pemilik)**: Royal Indigo-Amber `#4f46e5` / `#f59e0b`

## 4. Motion & Tactile Interaction Rules
1. **Page Rendering Preloader**: Spinner cincin ganda bertema seduhan kopi + progres visual singkat dengan batas waktu pengaman dan dukungan `prefers-reduced-motion`.
2. **Cursor-Origin Ripple**: Setiap tombol interaktif memunculkan gelombang warna tepat pada koordinat `(x, y)` klik kursor disertai transisi warna aktif.
3. **Accessibility**: Fokus keyboard (`focus-visible`) memakai outline kontras tinggi `#f59e0b`, seluruh teks memenuhi rasio kontras WCAG 2.1 AA, dan animasi non-esensial berhenti otomatis jika `prefers-reduced-motion: reduce` aktif.
