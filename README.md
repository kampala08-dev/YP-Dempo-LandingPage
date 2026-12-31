# YAMET Palembang Dempo — Landing Page

Landing page interaktif untuk **YAMET Child Development Center — Palembang Dempo**, pusat tumbuh kembang & terapi anak. Dibangun untuk membantu orang tua mengenali kebutuhan si kecil dan mengajak mereka berkonsultasi lewat WhatsApp.

> ⭐ 5,0 dari 127 ulasan Google · Jl. Dempo Luar No.558, 17 Ilir, Palembang

---

## ✨ Fitur Utama

Desain "Ruang Kuning" (Des 2026): warna kuning oker dari dinding ruang terapi YAMET, tinta hampir hitam, hijau matras, dan satu keluarga huruf (Gabarito, di-host sendiri). Gaya terinspirasi playfolly.com.

- **Hero "Si kecil sudah sampai mana?"**: foto asli anak yang digandeng terapis (latar dibuang) di samping penggaris usia 0–5 tahun. Setiap label usia membawa orang tua ke tahap tumbuh kembang usia itu.
- **Tahap Tumbuh Kembang (0–5 tahun)**: 6 kelompok usia, milestone berbasis **Denver II**, saran stimulasi di rumah, dan tombol WhatsApp dengan pesan sesuai usia.
- **Ruang Sensori**: foto asli ruang sensori dengan label alat (cincin gantung, tangga tali, dinding panjat, palang dinding, bola terapi).
- **Galeri Kegiatan**: 12 foto asli kegiatan terapi dalam deretan yang bisa digeser + lightbox.
- **6 Layanan Terapi** + daftar kondisi yang sering ditangani.
- **Cara Kerja 5 langkah** + diagram satu sesi (50 menit terapi, 10 menit laporan).
- **Ulasan asli** Google Maps (5,0 · 127 ulasan), FAQ, kontak, form lead ke backend, dan peta.
- **WhatsApp-first** dan **mobile-first**; menghormati `prefers-reduced-motion`.

## 🛠️ Teknologi

**Frontend**
- React 19 · Create React App + [CRACO](https://craco.js.org/)
- Tailwind CSS · shadcn/ui (Radix UI)
- Framer Motion (animasi) · Lenis (smooth scroll)
- lucide-react (ikon) · sonner (toast)

**Backend**
- FastAPI + MongoDB — penyimpanan lead (`POST` / `GET` `/api/leads`)
- Penghitung kunjungan dan klik WhatsApp tanpa cookie (`POST /api/track`, dikirim `public/hitung.js`), rekap angkanya di `GET /api/report`
- Sisa kuota asesmen di halaman pendaftaran (`GET /api/quota`), angkanya ditulis lewat `PUT /api/quota`
- ⚠️ Belum ada login: di server publik, tutup `GET /api/leads`, `/api/report`, dan `PUT /api/quota` dari luar

**Tooling**
- Yarn · sharp (optimasi gambar)

## 📁 Struktur Proyek

```
YP-Dempo-LandingPage/
├── frontend/                 # Aplikasi React (landing page)
│   ├── public/               # index.html, logo, foto anak (WebP)
│   ├── src/
│   │   ├── App.js            # root + smooth scroll (Lenis)
│   │   ├── components/       # Hero, GrowthJourney, SensoryRoom, Gallery, Services, dll.
│   │   ├── data/             # site.js (kontak/link), growth.js + ages.js (milestone)
│   │   ├── hooks/            # useLenis.js
│   │   └── index.css         # tema (Tailwind + CSS variables)
│   ├── craco.config.js
│   └── tailwind.config.js
├── backend/                  # FastAPI + MongoDB (lead capture)
│   ├── server.py
│   └── requirements.txt
├── RUN_LOCAL_WINDOWS.md      # panduan menjalankan di Windows
└── START-LANDING-PAGE.bat    # shortcut menjalankan di Windows
```

## 🚀 Menjalankan Secara Lokal

**Prasyarat:** Node.js 18+, Yarn. (Backend opsional: Python 3.11+ & MongoDB.)

### Frontend
```bash
cd frontend
yarn install
yarn start          # http://localhost:3000
```
Buat file `frontend/.env`:
```
REACT_APP_BACKEND_URL=http://localhost:8000
```

### Backend (opsional — untuk form lead)
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --port 8000
```
Buat file `backend/.env`:
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=yamet
CORS_ORIGINS=http://localhost:3000
# Opsional: webhook n8n untuk notifikasi pendaftar. Rahasia, jangan di-commit.
# LEAD_WEBHOOK_URL=
```

> 💡 Pengguna Windows bisa langsung memakai **`START-LANDING-PAGE.bat`** atau ikuti **`RUN_LOCAL_WINDOWS.md`**.

## 📦 Build Produksi

```bash
cd frontend
yarn build          # output ke frontend/build (static)
```
Hasil build bisa dideploy ke Vercel / Netlify / Cloudflare Pages / server statis mana pun.

## 🔐 Environment & Keamanan

Semua file `.env` **di-`.gitignore`** dan **tidak** disertakan di repo. Jangan pernah commit kredensial. Variabel yang dibutuhkan tercantum di bagian **Menjalankan Secara Lokal** di atas.

## 📝 Catatan

- Konten & UI dalam **Bahasa Indonesia**, ditujukan untuk orang tua di Palembang.
- Milestone bersifat **panduan edukatif** (diadaptasi dari Denver II), bukan diagnosis.

---

© YAMET Palembang Dempo. Semua hak dilindungi.
