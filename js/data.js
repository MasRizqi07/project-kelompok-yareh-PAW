/* ==========================================================================
   Warkop Ya'reh Centralized Data & Bilingual Dictionary
   Grounded in real Surabaya partner data (Wonokromo & Prapen)
   ========================================================================== */

window.YAREH_DATA = {
  branches: {
    wonokromo: {
      id: "wonokromo",
      shortName: "Cabang Wonokromo",
      fullName: "Warkop Ya'reh 1 — Jetis Kulon, Wonokromo",
      address: "Jl. Raya Jetis Kulon I No.38, Wonokromo, Kec. Wonokromo, Surabaya, Jawa Timur 60243",
      hours: "Buka 24 Jam",
      priceRange: "Rp 1–25.000",
      rating: "3.9",
      reviewCount: 19,
      phoneDisplay: "Konfirmasi Admin Cabang (Sedang Verifikasi)",
      whatsapp: "6282137354606",
      mapsUrl: "https://www.google.com/maps/place/WARKOP+YA'REH/@-7.3074441,112.7313715,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd7fb00278009f5:0x37e10408b0b4127a!8m2!3d-7.3074441!4d112.7313715!16s%2Fg%2F11mm08k244",
      partners: ["Bebek Kak Toan", "@N 99 Store"],
      zones: ["Lantai 1 Sofa & Kipas", "Lantai 2 Area Atas", "Parkir Gratis", "Toilet Tersedia"],
      peakNote: "Jam ramai sekitar 09.00 & 17.00 (durasi rata-rata 1,5–4 jam)",
      busyHours: [
        { label: "06", value: 42 },
        { label: "09", value: 84 },
        { label: "12", value: 58 },
        { label: "15", value: 66 },
        { label: "18", value: 92 },
        { label: "21", value: 88 },
        { label: "00", value: 68 },
        { label: "03", value: 36 }
      ]
    },
    prapen: {
      id: "prapen",
      shortName: "Cabang Prapen",
      fullName: "Warkop Ya'reh 2 — Raya Prapen, Tenggilis Mejoyo",
      address: "Jl. Raya Prapen No.39, Prapen, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60239",
      hours: "Buka 24 Jam",
      priceRange: "Rp 1–25.000",
      rating: "4.1",
      reviewCount: 8,
      phoneDisplay: "0821-3735-4606",
      whatsapp: "6282137354606",
      mapsUrl: "https://www.google.com/maps/place/WARKOP+YA'REH+2+PRAPEN/@-7.3150494,112.7515097,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd7fb00085cd47d:0x97eec2bf1e6b2cd6!8m2!3d-7.3150494!4d112.7540846!16s%2Fg%2F11n586p0vr",
      partners: ["Bebek Goreng Kak Toan 2", "D'Seafood Surabaya"],
      zones: ["Area Indoor WiFi", "Spot Colokan Nugas", "Pojok Kuliner Tenant", "Makan & Bawa Pulang"],
      peakNote: "Ramai saat pulang kerja sore & malam; cocok nugas atau istirahat",
      busyHours: [
        { label: "06", value: 36 },
        { label: "09", value: 68 },
        { label: "12", value: 54 },
        { label: "15", value: 76 },
        { label: "18", value: 95 },
        { label: "21", value: 90 },
        { label: "00", value: 64 },
        { label: "03", value: 28 }
      ]
    }
  },

  orderModes: {
    dinein: {
      id: "dinein",
      title: "Makan & Ngopi di Tempat",
      desc: "Pesan langsung dari meja Lantai 1 atau Lantai 2 tanpa antre ke kasir.",
      ctaText: "Pilih Menu untuk Meja"
    },
    takeaway: {
      id: "takeaway",
      title: "Ambil Sendiri / Es Batu",
      desc: "Mampir cepat beli kopi, es batu, atau minuman dingin siap bawa pulang.",
      ctaText: "Siapkan Pesanan Takeaway"
    },
    tenant: {
      id: "tenant",
      title: "Pesan Bareng Bebek & Seafood",
      desc: "Gabungkan minuman Warkop Ya'reh dengan menu Bebek Kak Toan atau D'Seafood.",
      ctaText: "Lihat Paket Kolaborasi"
    },
    cowork: {
      id: "cowork",
      title: "Ruang Nugas & Nongkrong 24H",
      desc: "Cek info jam ramai, spot colokan listrik, dan area tenang sebelum datang.",
      ctaText: "Cek Zona & Reservasi"
    }
  },

  menu: [
    {
      id: "kopi-susu-yareh",
      name: "Kopi Susu Ya'reh Hangat",
      category: "kopi",
      price: 10000,
      prepTime: "3–5 mnt",
      badge: "Andalan",
      tags: ["favorit", "nugas"],
      image: "img/menu/menu-kopi.jpg",
      description: "Seduhan kopi susu creamy dengan takaran manis pas untuk teman kerja atau santai."
    },
    {
      id: "es-kopi-susu",
      name: "Es Kopi Susu Gula Aren",
      category: "kopi",
      price: 12000,
      prepTime: "3–5 mnt",
      badge: "Favorit Malam",
      tags: ["favorit", "nugas"],
      image: "img/menu/menu-es-kopi.jpg",
      description: "Kopi dingin segar dengan es batu kristal; cocok dibawa pulang atau menemani nugas."
    },
    {
      id: "kopi-hitam-tubruk",
      name: "Kopi Hitam Seduh 24 Jam",
      category: "kopi",
      price: 5000,
      prepTime: "2–4 mnt",
      badge: "Hemat <10rb",
      tags: ["favorit", "hemat"],
      emoji: "☕",
      description: "Kopi hitam pekat khas warkop Surabaya, mantap menemani begadang shift malam."
    },
    {
      id: "extra-joss-susu",
      name: "Extra Joss Susu Dingin",
      category: "segar",
      price: 6000,
      prepTime: "2 mnt",
      badge: "Real Review",
      tags: ["hemat", "favorit"],
      emoji: "⚡",
      description: "Minuman energi favorit pelanggan Wonokromo, segar dengan campuran susu kental manis."
    },
    {
      id: "milkshake-juice",
      name: "Milkshake & Aneka Juice Segar",
      category: "segar",
      price: 12000,
      prepTime: "4–6 mnt",
      badge: "Pilihan Rasa",
      tags: ["nugas"],
      emoji: "🥤",
      description: "Varian cokelat, stroberi, atau jus buah segar tanpa pengawet sesuai stok harian."
    },
    {
      id: "teh-tarik-es",
      name: "Es Teh Manis / Teh Tarik",
      category: "segar",
      price: 5000,
      prepTime: "2 mnt",
      badge: "Hemat <10rb",
      tags: ["hemat"],
      emoji: "🧊",
      description: "Teh seduh wangi yang menyegarkan, tersedia varian hangat maupun ekstra es batu."
    },
    {
      id: "mie-nyemek-yareh",
      name: "Mie Nyemek Telur Ya'reh",
      category: "makanan",
      price: 12000,
      prepTime: "6–8 mnt",
      badge: "SOP Takaran Pas",
      tags: ["favorit"],
      emoji: "🍜",
      description: "Bisa pilih tingkat kuah (kental nyemek / sedang) dan level pedas sesuai selera."
    },
    {
      id: "penyetan-telur",
      name: "Nasi Penyetan Telur & Sambal",
      category: "makanan",
      price: 8000,
      prepTime: "5–7 mnt",
      badge: "Hemat <10rb",
      tags: ["hemat", "favorit"],
      emoji: "🍳",
      description: "Menu kenyang paling ramah kantong mahasiswa dengan sambal ulek segar khas Surabaya."
    },
    {
      id: "roti-bakar",
      name: "Roti Bakar Manis & Keju",
      category: "camilan",
      price: 11000,
      prepTime: "5–7 mnt",
      badge: "Teman Ngopi",
      tags: ["nugas"],
      image: "img/menu/menu-roti.jpg",
      description: "Roti panggang hangat dengan isian cokelat, pisang, atau keju untuk teman nongkrong."
    },
    {
      id: "choco-cake",
      name: "Choco Cake Potong",
      category: "camilan",
      price: 13000,
      prepTime: "Siap Saji",
      badge: "Camilan Manis",
      tags: ["nugas"],
      image: "img/menu/menu-kue.jpg",
      description: "Kue cokelat lembut dengan lapisan krim cokelat untuk pelengkap waktu santai."
    },
    {
      id: "paket-bebek-kak-toan",
      name: "Paket Bebek Goreng Kak Toan + Es Teh",
      category: "tenant",
      price: 23000,
      prepTime: "8–12 mnt",
      badge: "Kolab Tenant",
      tags: ["tenant", "favorit"],
      emoji: "🦆",
      description: "Kolaborasi resmi dengan Bebek Goreng Kak Toan (tersedia di Wonokromo & Prapen)."
    },
    {
      id: "paket-dseafood-prapen",
      name: "Paket Kumpul D'Seafood + Kopi/Teh",
      category: "tenant",
      price: 25000,
      prepTime: "10–14 mnt",
      badge: "Khusus Prapen",
      tags: ["tenant"],
      emoji: "🦐",
      description: "Nikmati olahan laut D'Seafood Prapen dalam satu area hangout bersama Warkop Ya'reh 2."
    }
  ],

  events: [
    {
      id: "nobar-surabaya",
      title: "Nobar Bola & Kumpul Bonek Santai",
      date: "Sabtu, 19:30 WIB",
      branch: "Cabang Wonokromo",
      slotsLeft: 14,
      price: "Gratis (Min. Pesan Minuman)",
      tag: "Komunitas"
    },
    {
      id: "nugas-malam",
      title: "Sesi Nugas Bareng & Kopi 24 Jam",
      date: "Setiap Rabu & Jumat, 20:00 WIB",
      branch: "Cabang Prapen",
      slotsLeft: 9,
      price: "Gratis WiFi + Zona Tenang",
      tag: "Mahasiswa"
    },
    {
      id: "bukber-keluarga",
      title: "Reservasi Meja Kumpul Keluarga x Bebek Kak Toan",
      date: "Setiap Hari (Booking H-1)",
      branch: "Wonokromo & Prapen",
      slotsLeft: 6,
      price: "Paket Hemat Mulai Rp 23.000/org",
      tag: "Keluarga"
    }
  ],

  loyaltyTiers: {
    bronze: {
      name: "Warga Baru (Bronze)",
      minSpend: 0,
      perks: "Kumpulkan 1 poin tiap transaksi Rp 5.000 • Info promo cabang",
      badge: "TIER 01"
    },
    silver: {
      name: "Sobat Ngopi (Silver)",
      minSpend: 150000,
      perks: "Gratis upgrade ukuran es / ekstra es batu • Prioritas reservasi colokan",
      badge: "TIER 02"
    },
    gold: {
      name: "Juragan Nongkrong (Gold)",
      minSpend: 350000,
      perks: "Diskon 10% Paket Kolab Bebek Kak Toan & D'Seafood • Gratis 1 kopi/bulan",
      badge: "TIER 03"
    },
    platinum: {
      name: "Sultan 24 Jam (Platinum)",
      minSpend: 700000,
      perks: "Gratis Penyetan/Mie Nyemek tiap 10 transaksi • Akses prioritas event nobar",
      badge: "TIER 04"
    }
  },

  roles: {
    user: {
      id: "user",
      label: "User / Pelanggan",
      short: "Pelanggan",
      icon: "☕",
      badge: "PORTAL PELANGGAN • WARGA YA'REH",
      headline: "Nikmati Kopi Rakyat 24 Jam & Pantau Poin Kamu",
      desc: "Masuk sebagai pengunjung untuk memantau poin jajan, menyimpan menu favorit (seperti takaran Mie Nyemek & kopi), dan melihat status aspirasi yang kamu kirim.",
      perks: [
        "Simpan preferensi pesanan (tingkat gula, es batu terpisah, kuah nyemek).",
        "Lihat riwayat transaksi di Cabang Wonokromo & Prapen.",
        "Pantau status tindak lanjut aspirasi/keluhan langsung dari pengelola."
      ],
      identifierLabel: "Nomor WhatsApp atau Email",
      identifierPlaceholder: "contoh: 081234567890 atau rizqi@student.ac.id",
      demoAccount: {
        name: "Rizqi Pratama (Mahasiswa)",
        identifier: "081234567890",
        pin: "yareh123",
        branch: "Cabang Wonokromo",
        points: 185,
        tier: "Sobat Ngopi (Silver)"
      }
    },
    client: {
      id: "client",
      label: "Client / Mitra Tenant",
      short: "Mitra Tenant",
      icon: "🤝",
      badge: "PORTAL CLIENT • TENANT & KOMUNITAS",
      headline: "Sinkronisasi Pesanan Kolaborasi Tenant dalam Satu Atap",
      desc: "Portal khusus mitra kuliner yang berlokasi bersama Warkop Ya'reh (Bebek Goreng Kak Toan, D'Seafood Surabaya, @N 99 Store) dan penyelenggara event warga.",
      perks: [
        "Pantau pesanan gabungan minuman Warkop + makanan Tenant tanpa miskomunikasi.",
        "Atur ketersediaan menu paket kolaborasi di jam ramai (09.00 & 17.00).",
        "Kelola jadwal bukber, nobar, atau pasar murah bersama pengelola cabang."
      ],
      identifierLabel: "Kode Mitra Tenant / Email Usaha",
      identifierPlaceholder: "contoh: KAKTOAN-SBY atau dseafood@mitra.id",
      demoAccount: {
        name: "Koordinator Bebek Kak Toan 2",
        identifier: "KAKTOAN-SBY",
        pin: "mitra2026",
        branch: "Wonokromo & Prapen",
        activePartner: "Bebek Kak Toan & D'Seafood"
      }
    },
    admin: {
      id: "admin",
      label: "Admin / Kasir & Staff",
      short: "Kasir / Staff",
      icon: "🧾",
      badge: "PORTAL ADMIN • OPERASIONAL SHIFT 24 JAM",
      headline: "Kendali Antrean Kasir, Kalkulator Kembalian, & SOP Shift",
      desc: "Alat bantu praktis bagi kasir, barista, dan staf dapur 24 jam untuk menghindari keterlambatan uang kembalian serta menjaga konsistensi resep & kebersihan lantai 2.",
      perks: [
        "Kalkulator Kembalian Instan agar tidak ada kembalian tertahan saat jam sibuk.",
        "Checklist kebersihan pergantian shift (Lantai 1, Lantai 2, kipas, toilet).",
        "Panduan SOP takaran menu (Mie Nyemek, Es Kopi Susu, kontrol volume musik)."
      ],
      identifierLabel: "ID Karyawan / Kasir Shift",
      identifierPlaceholder: "contoh: KSR-WNK-01",
      demoAccount: {
        name: "Dimas (Kasir & Barista Shift Sore)",
        identifier: "KSR-WNK-01",
        pin: "shift24h",
        branch: "Cabang Wonokromo",
        shift: "Sore (15:00 – 23:00 WIB)"
      }
    },
    owner: {
      id: "owner",
      label: "Owner / Pemilik Usaha",
      short: "Owner",
      icon: "👑",
      badge: "PORTAL OWNER • EKSEKUTIF PEMILIK WARUNG",
      headline: "Pantau Dua Cabang & Inbox Aspirasi Pengunjung Real-Time",
      desc: "Dashboard pemilik untuk memonitor performa Cabang Wonokromo & Prapen, membaca masukan pengunjung sebelum muncul di Google Maps, dan mengawasi kedisiplinan shift.",
      perks: [
        "Inbox langsung dari form Layanan Masyarakat (kebersihan, musik, colokan, kasir).",
        "Ringkasan performa & perbandingan rating Cabang Wonokromo vs Prapen.",
        "Kontrol status verifikasi Google Maps & informasi resmi kedua outlet."
      ],
      identifierLabel: "Akun Pemilik / Nomor HP Owner",
      identifierPlaceholder: "contoh: owner@warkopyareh.id",
      demoAccount: {
        name: "Bapak/Ibu Pemilik Warkop Ya'reh",
        identifier: "owner@warkopyareh.id",
        pin: "owner999",
        branch: "Semua Cabang (Wonokromo & Prapen)"
      }
    }
  },

  translations: {
    id: {
      nav_about: "Mengenal Kami",
      nav_menu: "Menu",
      nav_outlet: "Outlet",
      nav_explore: "Jelajahi",
      nav_loyalty: "Loyalty",
      nav_aspirasi: "Aspirasi",
      btn_login: "Masuk Portal",
      hero_status: "Buka 24 Jam • Wonokromo & Prapen, Surabaya",
      hero_prefix: "Tempat Warga Surabaya",
      hero_desc:
        "Warkop rakyat 24 jam dengan harga merakyat Rp 1–25.000. Nikmati kopi seduh, WiFi kencang, area dua lantai, dan kuliner kolaborasi Bebek Kak Toan serta D'Seafood dalam satu tempat.",
      hero_cta_menu: "Lihat Menu & Pesan",
      hero_cta_outlet: "Cek 2 Cabang Terdekat",
      sec_ecosystem_eyebrow: "EKOSISTEM MITRA & LAYANAN PUBLIK",
      sec_ecosystem_title: "Bukan Sekadar Warkop — Ruang Singgah 24 Jam Warga Surabaya",
      sec_menu_eyebrow: "KATALOG TRANSPARAN RP 1–25.000",
      sec_menu_title: "Menu Andalan & Kolaborasi Tenant",
      sec_outlet_eyebrow: "2 CABANG STRATEGIS SURABAYA",
      sec_outlet_title: "Pilih Lokasi Wonokromo atau Prapen",
      sec_community_eyebrow: "KOMUNITAS & POIN WARGA",
      sec_community_title: "Agenda Kumpul & Kartu Loyalty Ya'reh",
      sec_aspirasi_eyebrow: "LAYANAN MASYARAKAT & KUALITAS",
      sec_aspirasi_title: "Suara Pengunjung Langsung ke Pemilik"
    },
    en: {
      nav_about: "About Us",
      nav_menu: "Menu",
      nav_outlet: "Outlets",
      nav_explore: "Community",
      nav_loyalty: "Loyalty",
      nav_aspirasi: "Feedback",
      btn_login: "Portal Login",
      hero_status: "Open 24 Hours • Wonokromo & Prapen, Surabaya",
      hero_prefix: "Surabaya's 24/7 Spot to",
      hero_desc:
        "A 24-hour neighborhood coffee hub priced at IDR 1–25,000. Enjoy local brews, reliable WiFi, two-story seating, and partner meals from Bebek Kak Toan and D'Seafood.",
      hero_cta_menu: "Explore Menu & Order",
      hero_cta_outlet: "View 2 Surabaya Branches",
      sec_ecosystem_eyebrow: "PARTNER ECOSYSTEM & COMMUNITY SERVICE",
      sec_ecosystem_title: "More Than a Warkop — A 24/7 Third Space for Surabaya",
      sec_menu_eyebrow: "TRANSPARENT MENU IDR 1–25,000",
      sec_menu_title: "Signature Drinks & Partner Kitchens",
      sec_outlet_eyebrow: "2 SURABAYA LOCATIONS",
      sec_outlet_title: "Choose Wonokromo or Prapen Branch",
      sec_community_eyebrow: "COMMUNITY & REWARDS",
      sec_community_title: "Local Meetups & Ya'reh Loyalty Pass",
      sec_aspirasi_eyebrow: "PUBLIC SERVICE FEEDBACK CHANNEL",
      sec_aspirasi_title: "Direct Visitor Feedback to the Owner"
    }
  }
};
