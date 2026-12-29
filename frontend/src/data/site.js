// Site-wide constants for YAMET Palembang Dempo

export const WHATSAPP_NUMBER = "6281288080896";
export const WHATSAPP_DISPLAY = "0812-8808-0896";

// WhatsApp HRD, khusus pelamar kerja (dari pemilik, 29 Des 2026). Nomor di atas untuk orang tua.
export const HRD_NUMBER = "6281372394004";
export const HRD_DISPLAY = "0813-7239-4004";

// Semua tombol WhatsApp membuka form pendaftaran dari pemilik (WA_DAFTAR_MESSAGE, di bawah).
// Argumen `message` diabaikan dengan sengaja: pemilik meminta satu pesan yang sama untuk semua tombol.
export const waLink = () => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_DAFTAR_MESSAGE)}`;

// Hanya untuk form di situs (membawa isian orang tua ke WhatsApp), halaman privasi, dan halaman karir (ke HRD), yang bukan pendaftaran.
export const waLinkWith = (text, number = WHATSAPP_NUMBER) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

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

// Direct ke tempat YAMET Dempo: embed pakai id tempat yang sama dengan short-link resmi di bawah.
// Jangan pakai pencarian nama: hasilnya dua cabang, dan peta jatuh di tengah keduanya tanpa penanda.
export const MAPS_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.4!2d104.7591358!3d-2.9812891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b77a1e21397d9%3A0xfcb96b7237915846!2sYAMET%20Child%20Development%20Center%20Palembang!5e0!3m2!1sid!2sid!4v1798131600000!5m2!1sid!2sid";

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
