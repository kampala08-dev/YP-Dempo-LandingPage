// /pendaftaran/ is the same React app served from its own file. A plain copy of the home page tells
// Google and WhatsApp previews that it *is* the home page, so the copy gets its own identity here.
const fs = require("fs");
const path = require("path");

const BUILD = path.join(__dirname, "..", "build");
const PAGE_URL = "https://yametpalembang.com/pendaftaran/";
const TITLE = "Pendaftaran Observasi dan Asesmen | YAMET Palembang Dempo"; // keep equal to document.title in Pendaftaran.jsx
const DESCRIPTION =
  "Daftar observasi anak di YAMET Palembang Dempo: observasi 60–90 menit bersama tim terapis, lalu asesmen bersama psikolog. Daftar lewat formulir atau WhatsApp.";

// Shown until React takes over, and to crawlers without JavaScript. Wording comes from Pendaftaran.jsx.
const FALLBACK = `
<h1>Daftar observasi untuk si kecil</h1>
<p>Sebelum terapi dimulai ada dua langkah: observasi bersama tim terapis, lalu asesmen bersama psikolog.</p>
<p>Pendaftaran: <a href="https://wa.me/6281288080896">WhatsApp +62 812-8808-0896</a></p>
<h2>1. Observasi bersama tim terapis</h2>
<p>Tim terapis mengamati si kecil selama 60–90 menit dan mengecek tumbuh kembangnya secara holistik: komunikasi dan bicara, motorik kasar, motorik halus, sosial dan perilaku, kognitif, sensori, dan kemandirian sehari-hari.</p>
<h2>2. Asesmen bersama psikolog</h2>
<p>Setelah observasi, psikolog melakukan asesmen untuk menegakkan diagnosis, lalu memberi saran program terapi yang sesuai untuk si kecil.</p>
<h2>Setelah itu, terapi dimulai</h2>
<p>Setiap sesi terapi 60 menit: 50 menit bersama anak dan 10 menit laporan untuk Ayah &amp; Bunda.</p>
<h2>Alamat dan jam buka</h2>
<p>Jl. Dempo Luar No.558, 17 Ilir, Palembang. Senin–Jumat 08.00–18.00 WIB · Sabtu 08.00–15.00 WIB · Minggu tutup</p>
<p><a href="/">Beranda YAMET Palembang Dempo</a></p>
`;

const REPLACEMENTS = [
  [/(?<=<title>)[^<]*/, TITLE],
  [/(?<=<meta name="description" content=")[^"]*/, DESCRIPTION],
  [/(?<=<link rel="canonical" href=")[^"]*/, PAGE_URL],
  [/(?<=<meta property="og:title" content=")[^"]*/, TITLE],
  [/(?<=<meta property="og:description" content=")[^"]*/, DESCRIPTION],
  [/(?<=<meta property="og:url" content=")[^"]*/, PAGE_URL],
  [/(?<=<div id="root">\s*<main[^>]*>)[\s\S]*?(?=<\/main>)/, FALLBACK],
];

const home = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
const page = REPLACEMENTS.reduce((html, [pattern, value]) => {
  // Fail the build instead of quietly publishing a second home page. The live site keeps the previous build.
  if (!pattern.test(html)) throw new Error(`build/index.html no longer matches ${pattern}`);
  return html.replace(pattern, () => value);
}, home);

fs.mkdirSync(path.join(BUILD, "pendaftaran"), { recursive: true });
fs.writeFileSync(path.join(BUILD, "pendaftaran", "index.html"), page);
