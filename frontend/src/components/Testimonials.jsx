import React, { useState } from "react";
import { Instagram } from "lucide-react";
import { GOOGLE_REVIEW_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, INSTAGRAM_URL } from "../data/site";
import { StarIcon, WhatsAppIcon } from "./Icons";

// Clips of parents from Instagram @yametpalembang (public/video/<id>.mp4 and .webp).
// Cut so that no child's name is heard or shown on screen; keep names out of the labels too.
const VIDEOS = [
    { id: "testimoni-1", label: "Video: seorang ibu bercerita tentang kemajuan anaknya" },
    { id: "testimoni-2", label: "Video: seorang ibu bercerita tentang laporan perkembangan anaknya" },
    { id: "testimoni-3", label: "Video: seorang ibu bercerita tentang ruang terapi dan fasilitasnya" },
];

// Real chats from the "Parents" highlight on Instagram @yametpalembang, word for word (c3 is an excerpt).
// Children's names became ❤️. Never write a real one here: this repo is public.
const CHATS = [
    {
        id: "c1",
        via: "WhatsApp",
        messages: [
            { text: "Sdh mulai bs tampil dan ikut kegiatan sekolah" },
            { text: "Ga pernah tidur di sekolah dan mlm selalu on time tidurnya" },
            { reply: true, text: "Wahh Masyaa Allah hebat ❤️ 👍" },
            { reply: true, text: "Alhamdulillah ya Ma 😁" },
            { text: "Mksh byk y ats bantuannya bru bbrp bln udh keliatan bgt progress nya" },
        ],
    },
    {
        id: "c2",
        via: "Instagram",
        messages: [
            {
                text: "Assalamualaikum dok, setelah 1 th di yamet alhamdulillah bs berkomunikasi dengan anakku dok, mungkin pencapaian yg sederhana bagi ortu lainnya tp bagi sya hal yg sgt mengharukan dan membahagiakan\nMksh dok udh dtg ke palembang membawa yamet🙏",
            },
        ],
    },
    {
        id: "c3",
        via: "WhatsApp",
        messages: [
            {
                text: "Dulu waktu saya buat keputusan untuk mendaftarkan ❤️ terapi, saya ditentang semua pihak, katanya nggak perlu. Tapi alhamdulillah sekarang semua ikut senang dengan perkembangan ❤️. Dari yang awalnya nggak ada kosakata sama sekali dan sering tantrum, sekarang sudah banyak kosakata, jarang tantrum, bisa dikasih instruksi dan diajak ngobrol.",
            },
        ],
    },
];

// Ulasan asli orang tua dari Google Maps (rating 5,0 · 127 ulasan).
// Diedit ringan untuk keterbacaan; makna & nada tetap sesuai aslinya.
const TESTIMONIALS = [
    {
        id: "t1",
        quote:
            "Pelayanan di Yamet sudah sangat baik, baik dari admin maupun para terapisnya. Terima kasih untuk para terapis yang begitu sabar mengajari anak kami.",
        parent: "Sherli Dewi",
    },
    {
        id: "t2",
        quote:
            "Tempatnya nyaman, dilengkapi CCTV dan ruang tunggu ber-sofa. Terapisnya edukatif, penjelasannya detail dan mudah dipahami, adminnya cepat tanggap saat kami butuh informasi. Terima kasih Yamet 🫶🏻",
        parent: "Astari Indah",
    },
    {
        id: "t3",
        quote:
            "Yamet salah satu tempat ikhtiar kami. Alhamdulillah pelayanannya ramah, tempat terapinya lengkap, dan dijelaskan dengan rinci mengenai terapi untuk anak kami. Kami orang tua pun merasa nyaman dan aman 🥰",
        parent: "Isti Meilani",
    },
    {
        id: "t4",
        quote:
            "Klinik Yamet tempat terapi yang baik, pelayanannya baik, admin dan terapisnya sangat ramah. Ruang tunggu orang tuanya nyaman, luas, bersih, dilengkapi CCTV jadi orang tua bisa memantau anak saat terapi.",
        parent: "Bella Julia",
    },
    {
        id: "t5",
        quote:
            "Tempat terapi yang profesional untuk anak. Setelah sekian lama mencoba ke sana-sini, akhirnya ketemu Yamet yang pas untuk perkembangan buah hati saya. Gurunya baik-baik dan sayang dengan anak-anak.",
        parent: "Veriani Halim",
    },
    {
        id: "t6",
        quote:
            "Terapis berpengalaman dan staf yang ramah, dilengkapi fasilitas serta tempat yang aman dan nyaman. Pilihan cocok bagi orang tua yang ingin memberikan perhatian lebih untuk anak tercinta 🧸❤️",
        parent: "Meu Tia",
    },
    {
        id: "t7",
        quote:
            "Tempat terapi anak yang recommended banget — fasilitasnya nyaman, bersih, dan perlengkapannya super lengkap sesuai standar. Dilengkapi CCTV jadi kita bisa melihat anak selama terapi. Good place, good mood buat anak-anak 😍👍🏻",
        parent: "Septiani Wulandary",
    },
    {
        id: "t8",
        quote:
            "Rumah terapi untuk ABK ternyaman di Palembang. Ruang tunggu untuk orang tua besar, full AC, terapisnya care banget sama muridnya. Yang paling utama, setiap ruangan terapi full CCTV jadi kami orang tua tetap bisa memantau ❤️. Sukses untuk Yamet!",
        parent: "Imelda Rohman",
    },
    {
        id: "t9",
        quote:
            "Terima kasih Yamet Palembang, terkhusus dokter & tim yang terlibat. Hampir 1 bulan anak kami terapi di sini, cukup banyak perubahan positif untuk tumbuh kembangnya.",
        parent: "Tri Mulia Franchika",
    },
    {
        id: "t10",
        quote:
            "Makasih, dokter dan perawatnya care banget sama anak saya. Info yang diberikan jelas dan simpel untuk kami. Terima kasih Yamet, semoga ada perkembangan lebih signifikan untuk anak saya.",
        parent: "Fitri Afriyanti",
    },
    {
        id: "t11",
        quote:
            "Tempat terapi ABK yang sangat bagus: bersih, aman, nyaman, terapis dan adminnya sangat ramah. Anak saya tipe yang susah adaptasi di tempat baru, malah sangat suka dan menikmati terapi di Yamet. Kemajuannya pun melesat cepat.",
        parent: "Marlina Nirmala",
    },
    {
        id: "t12",
        quote:
            "Tempat terapi anak ABK yang terpercaya. Ditangani langsung oleh dokter yang handal dan para terapis yang mumpuni. Lokasi strategis di tengah kota, mudah dicari.",
        parent: "Friska Nanda Indriani",
    },
    {
        id: "t13",
        quote:
            "Anak saya terapi di sini dari awal Yamet buka di Palembang sampai sekarang. Alhamdulillah sejauh ini sudah banyak perkembangannya.",
        parent: "Rani Nurdiana",
    },
    {
        id: "t14",
        quote:
            "Tempat terapi anak terbaik. Pelayanan terapisnya ramah dan baik.",
        parent: "Julekak Pekak",
    },
    {
        id: "t15",
        quote:
            "Rekomendasi tempat terapi yang bagus untuk anak di Palembang — melayani terapi SI, ABA, preschool skills, dan lainnya.",
        parent: "Bunda Davi",
    },
];

const INITIAL = 6;

const H3 = "text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.025em]";

// Only one parent talks at a time
const pauseOthers = (e) =>
    e.currentTarget
        .closest("ul")
        .querySelectorAll("video")
        .forEach((v) => v !== e.currentTarget && v.pause());

export default function Testimonials() {
    const [all, setAll] = useState(false);
    const shown = all ? TESTIMONIALS : TESTIMONIALS.slice(0, INITIAL);

    return (
        <section id="testimoni" data-testid="testimonials-section" className="overflow-clip bg-sun py-20 sm:py-24 lg:py-32">
            <div className="wrap">
                <h2 className="max-w-[18ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    Kata Ayah &amp; Bunda.{" "}
                    <span className="tone-muted-sun">
                        {GOOGLE_RATING} dari {GOOGLE_REVIEW_COUNT} ulasan Google.
                    </span>
                </h2>

                <h3 className={`mt-14 lg:mt-20 ${H3}`}>Video testimoni</h3>
                {/* A swipe rail on phones, three across from sm up. !overscroll-y-auto: see Gallery.jsx */}
                <ul
                    className="rail arrive -mx-4 mt-4 flex scroll-px-4 gap-4 overflow-x-auto !overscroll-y-auto px-4 py-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0"
                    data-testid="testimonials-videos"
                    data-lenis-prevent-horizontal
                >
                    {VIDEOS.map((v, i) => (
                        <li key={v.id} className="w-[74vw] shrink-0 snap-start sm:w-auto" style={{ "--i": i }}>
                            <video
                                controls
                                playsInline
                                preload="none"
                                src={`/video/${v.id}.mp4`}
                                poster={`/video/${v.id}.webp`}
                                width="540"
                                height="960"
                                aria-label={v.label}
                                onPlay={pauseOthers}
                                className="block aspect-[2/3] h-auto w-full rounded-[24px] border-[3px] border-yamet-ink bg-yamet-ink object-cover object-bottom focus-visible:rounded-[24px] [&:fullscreen]:rounded-none [&:fullscreen]:border-0 [&:fullscreen]:object-contain [&:fullscreen]:object-center"
                            />
                        </li>
                    ))}
                </ul>

                <h3 className={`mt-16 lg:mt-20 ${H3}`}>Testimoni chat</h3>
                <p className="mt-2 text-[1.05rem] text-ink-soft">Disalin dari chat orang tua. Nama anak disamarkan dengan ❤️.</p>
                <ul className="mt-6 grid gap-5 lg:grid-cols-3" data-testid="testimonials-chats">
                    {CHATS.map((c) => (
                        <li key={c.id}>
                            <div className="dealt flex h-full flex-col overflow-hidden rounded-[24px] border-[3px] border-yamet-ink bg-mat">
                                <p className="flex items-center gap-3 bg-yamet-ink px-4 pb-3 pt-2.5 text-paper">
                                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-yamet-ink">
                                        {c.via === "WhatsApp" ? <WhatsAppIcon /> : <Instagram className="h-5 w-5" aria-hidden="true" />}
                                    </span>
                                    <span className="leading-tight">
                                        <span className="block text-[1.1rem] font-semibold">Orang tua</span>
                                        <span className="text-[0.95rem] text-white/70">lewat {c.via}</span>
                                    </span>
                                </p>
                                <div className="flex flex-1 flex-col gap-2 p-4">
                                    {c.messages.map((m) => (
                                        <p
                                            key={m.text}
                                            className={`max-w-[90%] whitespace-pre-line rounded-[18px] px-4 py-2.5 text-[1.1rem] leading-snug ${
                                                m.reply ? "self-end rounded-tr-[4px] bg-mat-soft" : "self-start rounded-tl-[4px] bg-white"
                                            }`}
                                        >
                                            {m.reply && <span className="sr-only">Balasan YAMET: </span>}
                                            {m.text}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <h3 className={`mt-16 lg:mt-20 ${H3}`}>Ulasan Google</h3>
                <ul className="mt-6 gap-x-5 sm:columns-2 lg:columns-3" data-testid="testimonials-list">
                    {shown.map((t) => (
                        <li key={t.id} className="break-inside-avoid pb-9">
                            <blockquote className="dealt relative rounded-[24px] border-[3px] border-yamet-ink bg-paper p-6 sm:p-7">
                                <p className="text-[1.2rem] leading-snug text-yamet-ink">“{t.quote}”</p>
                                <footer className="mt-4 flex items-center gap-3 text-[1rem] font-semibold text-yamet-ink">
                                    <span className="flex text-brown" role="img" aria-label="5 bintang">
                                        {[0, 1, 2, 3, 4].map((s) => (
                                            <StarIcon key={s} className="h-4 w-4" />
                                        ))}
                                    </span>
                                    {t.parent}
                                </footer>
                                {/* The bubble's tail: starts on the bottom border and hides that bit of it */}
                                <svg viewBox="0 0 32 26" aria-hidden="true" className="absolute left-7 top-full h-[26px] w-8 fill-paper stroke-yamet-ink">
                                    <path d="M3 0C4 10 4 17 2 24 13 20 24 12 29 0" strokeWidth="3" strokeLinejoin="round" />
                                </svg>
                            </blockquote>
                        </li>
                    ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-3">
                    {!all && (
                        <button
                            type="button"
                            onClick={() => setAll(true)}
                            className="pill pill-ink h-12 px-6 text-[1.02rem]"
                            data-testid="testimonials-more"
                        >
                            Lihat {TESTIMONIALS.length - INITIAL} ulasan lainnya
                        </button>
                    )}
                    <a
                        href={GOOGLE_REVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-outline h-12 px-6 text-[1.02rem]"
                        data-testid="testimonials-google-link"
                    >
                        Baca ulasan di Google
                    </a>
                    <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-outline h-12 px-6 text-[1.02rem]"
                        data-testid="testimonials-instagram-link"
                    >
                        Lihat di Instagram
                    </a>
                </div>
            </div>
        </section>
    );
}
