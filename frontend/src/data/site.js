// Site-wide constants for YAMET Palembang Dempo

export const WHATSAPP_NUMBER = "6281288080896";
export const WHATSAPP_DISPLAY = "0812-8808-0896";

// Semua tombol WhatsApp membuka form pendaftaran dari pemilik (WA_DAFTAR_MESSAGE, di bawah).
// Argumen `message` diabaikan dengan sengaja: pemilik meminta satu pesan yang sama untuk semua tombol.
export const waLink = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_DAFTAR_MESSAGE)}`;

// Hanya untuk form di situs: membawa isian orang tua ke WhatsApp.
export const waLinkWith = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS = [
    { label: "Tumbuh Kembang", href: "#tumbuh-kembang" },
    { label: "Ruang Sensori", href: "#ruang-sensori" },
    { label: "Layanan", href: "#layanan" },
    { label: "Cara Kerja", href: "#alur" },
    { label: "Ulasan", href: "#testimoni" },
    { label: "Kontak", href: "#kontak" },
];

export const ADDRESS =
    "Jl. Dempo Luar No.558, 17 Ilir, Kec. Ilir Tim. I, Kota Palembang, Sumatera Selatan 30125";
export const ADDRESS_SHORT = "Jl. Dempo Luar No.558, Palembang";

export const OPENING_HOURS = [
    { day: "Senin – Jumat", hours: "08.00 – 18.00" },
    { day: "Sabtu", hours: "08.00 – 15.00" },
    { day: "Minggu", hours: "Tutup", closed: true },
];

export const INSTAGRAM_HANDLE = "@yametpalembang";
export const INSTAGRAM_URL = "https://instagram.com/yametpalembang";

// Direct ke tempat YAMET (bukan query alamat teks). Embed pakai nama bisnis
// + koordinat asli; tautan pakai short-link resmi Google Maps.
export const MAPS_EMBED_URL =
    "https://www.google.com/maps?q=YAMET+Child+Development+Center+Palembang&center=-2.9812891,104.7591358&z=16&output=embed";

export const MAPS_LINK = "https://maps.app.goo.gl/Dw8MyZpjp7bq1xmG9";

// Google Business / Maps reviews (dikonfirmasi pemilik, Des 2026)
export const GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/Dw8MyZpjp7bq1xmG9";
export const GOOGLE_RATING = "5,0";
export const GOOGLE_REVIEW_COUNT = 127;

// Pesan pendaftaran observasi & asesmen: template isian dari pemilik (Des 2026), ditulis apa adanya.
// _*...*_ adalah format tebal-miring WhatsApp.
export const WA_DAFTAR_MESSAGE = [
    "Assalamualaikum! :)",
    "Halo Yamet Palembang..",
    "Saya mau daftar Observasi dan Assessment tumbuh kembang anak..",
    "",
    "_*Mohon isi form singkat berikut*_",
    "1. Nama lengkap anak :",
    "2. Nama panggilan :",
    "3. TTL :",
    "4. Umur :",
    "5. Keluhan ( tuliskan minimal 3)",
    "     a.",
    "     b.",
    "     c.",
    "6. Nama ayah :",
    "7. Nama bunda :",
    "8. Usaha/ikhtiar yang sudah dilakukan selama ini :",
    "9. Kendala ketika melakukan usaha tsb :",
    "Tau YAMET Child Development Center dari ? :",
].join("\n");
