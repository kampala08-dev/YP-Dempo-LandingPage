import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GOOGLE_REVIEW_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "../data/site";
import { StarIcon } from "./Icons";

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

const INITIAL = 9;

export default function Testimonials() {
    const [all, setAll] = useState(false);
    const shown = all ? TESTIMONIALS : TESTIMONIALS.slice(0, INITIAL);

    return (
        <section id="testimoni" data-testid="testimonials-section" className="bg-paper py-20 sm:py-24 lg:py-32">
            <div className="wrap">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="max-w-[18ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                        Kata Ayah &amp; Bunda.{" "}
                        <span className="tone-muted-paper">
                            {GOOGLE_RATING} dari {GOOGLE_REVIEW_COUNT} ulasan Google.
                        </span>
                    </h2>
                    <a
                        href={GOOGLE_REVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-outline h-12 shrink-0 px-6 text-[1.02rem]"
                        data-testid="testimonials-google-link"
                    >
                        <StarIcon className="h-5 w-5" />
                        Baca di Google
                        <ArrowUpRight className="h-4 w-4" />
                    </a>
                </div>

                <ul className="mt-14 gap-x-12 sm:columns-2 lg:mt-20 lg:columns-3" data-testid="testimonials-list">
                    {shown.map((t) => (
                        <li key={t.id} className="mb-10 break-inside-avoid border-t-[3px] border-yamet-ink pt-6">
                            <blockquote>
                                <p className="text-[1.2rem] leading-[1.45] text-yamet-ink">{t.quote}</p>
                                <footer className="mt-4 flex items-center gap-2 text-[1rem] font-semibold text-ink-soft">
                                    <span className="flex text-brown" role="img" aria-label="5 bintang">
                                        {[0, 1, 2, 3, 4].map((s) => (
                                            <StarIcon key={s} className="h-4 w-4" />
                                        ))}
                                    </span>
                                    {t.parent}
                                </footer>
                            </blockquote>
                        </li>
                    ))}
                </ul>

                {!all && TESTIMONIALS.length > INITIAL && (
                    <button
                        type="button"
                        onClick={() => setAll(true)}
                        className="pill pill-ink h-12 px-6 text-[1.02rem]"
                        data-testid="testimonials-more"
                    >
                        Lihat {TESTIMONIALS.length - INITIAL} ulasan lainnya
                    </button>
                )}
            </div>
        </section>
    );
}
