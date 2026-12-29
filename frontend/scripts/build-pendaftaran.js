// /pendaftaran/, /formulir/, /karir/ and /privasi/ are the same React app served from their own files. A plain copy of the home page
// tells Google and WhatsApp previews that it *is* the home page, so each copy gets its own identity here.
const fs = require("fs");
const path = require("path");

const BUILD = path.join(__dirname, "..", "build");
const LOWONGAN = require("../src/data/lowongan.json").filter((l) => l.dibuka);

const WITHOUT_HERO = [/<link rel="preload" href="\/hero\/[^>]*>/, ""]; // the home page's photo, for pages that do not show it

// `title`: keep equal to document.title in the page's component.
// `fallback`: shown until React takes over, and to crawlers without JavaScript. Wording comes from the same component.
const PAGES = [
  {
    dir: "pendaftaran",
    title: "Pendaftaran Observasi dan Asesmen | YAMET Palembang Dempo",
    description:
      "Daftar observasi anak di YAMET Palembang Dempo: observasi 60–90 menit bersama tim terapis, lalu asesmen bersama psikolog. Daftar lewat formulir atau WhatsApp.",
    fallback: `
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
`,
    extra: [],
  },
  {
    dir: "formulir",
    title: "Formulir Pendaftaran | YAMET Palembang Dempo",
    description:
      "Isi formulir pendaftaran observasi anak di YAMET Palembang Dempo. Admin kami menghubungi Anda lewat WhatsApp untuk mengatur jadwal.",
    fallback: `
<h1>Formulir pendaftaran</h1>
<p>Admin kami menghubungi Anda lewat WhatsApp untuk mengatur jadwal.</p>
<p>Formulirnya tidak muncul? Daftar lewat <a href="https://wa.me/6281288080896">WhatsApp +62 812-8808-0896</a>.</p>
<p><a href="/pendaftaran/">Info pendaftaran</a></p>
`,
    extra: [
      [/(?=<link rel="canonical")/, '<meta name="robots" content="noindex">'], // searches should land on /pendaftaran/, which explains the steps
      WITHOUT_HERO,
    ],
  },
  {
    dir: "karir",
    title: "Karir dan Lowongan Kerja | YAMET Palembang Dempo",
    description:
      "Lowongan kerja di YAMET Palembang Dempo, pusat tumbuh kembang dan terapi anak di Palembang: posisi yang dibuka, syaratnya, dan cara melamar ke HRD lewat WhatsApp.",
    fallback: `
<h1>Bergabung dengan tim YAMET Palembang Dempo</h1>
<p>Kami pusat tumbuh kembang dan terapi untuk anak usia 0–15 tahun. Lamaran dikirim ke HRD lewat <a href="https://wa.me/6281372394004">WhatsApp +62 813-7239-4004</a>.</p>
<h2>Lowongan saat ini</h2>
${LOWONGAN.map((l) => `<h3>${l.posisi}</h3>
<p>${l.tugas || ""} Pendidikan: ${l.pendidikan.join("; atau ")}. ${l.catatan || ""}</p>`).join("\n") || "<p>Saat ini belum ada lowongan yang dibuka.</p>"}
<p>Tempat kerja: Jl. Dempo Luar No.558, 17 Ilir, Palembang.</p>
<p><a href="/">Beranda YAMET Palembang Dempo</a></p>
`,
    extra: [WITHOUT_HERO],
  },
  {
    dir: "privasi",
    title: "Kebijakan Privasi | YAMET Palembang Dempo",
    description:
      "Ke mana isian formulir di situs YAMET Palembang Dempo pergi, siapa yang membacanya, berapa lama disimpan, dan cara memintanya dihapus.",
    fallback: `
<h1>Kebijakan privasi</h1>
<p>Isian formulir di situs ini dibaca admin dan pengelola YAMET Palembang Dempo, dan disimpan sampai Anda meminta kami menghapusnya.</p>
<p>Tempatnya di server situs ini, dengan salinan di Google Sheet milik klinik dan Telegram pengelola. Servernya bisa berada di luar Indonesia, dan cadangan mingguannya disimpan di luar Indonesia.</p>
<p>Untuk melihat, memperbaiki, atau menghapusnya, kirim pesan ke admin lewat <a href="https://wa.me/6281288080896">WhatsApp +62 812-8808-0896</a>.</p>
<p><a href="/">Beranda YAMET Palembang Dempo</a></p>
`,
    extra: [WITHOUT_HERO],
  },
];

const home = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
for (const { dir, title, description, fallback, extra } of PAGES) {
  const url = `https://yametpalembang.com/${dir}/`;
  const page = [
    [/(?<=<title>)[^<]*/, title],
    [/(?<=<meta name="description" content=")[^"]*/, description],
    [/(?<=<link rel="canonical" href=")[^"]*/, url],
    [/(?<=<meta property="og:title" content=")[^"]*/, title],
    [/(?<=<meta property="og:description" content=")[^"]*/, description],
    [/(?<=<meta property="og:url" content=")[^"]*/, url],
    [/(?<=<div id="root">\s*<main[^>]*>)[\s\S]*?(?=<\/main>)/, fallback],
    ...extra,
  ].reduce((html, [pattern, value]) => {
    // Fail the build instead of quietly publishing a second home page. The live site keeps the previous build.
    if (!pattern.test(html)) throw new Error(`build/index.html no longer matches ${pattern}`);
    return html.replace(pattern, () => value);
  }, home);

  fs.mkdirSync(path.join(BUILD, dir), { recursive: true });
  fs.writeFileSync(path.join(BUILD, dir, "index.html"), page);
}
