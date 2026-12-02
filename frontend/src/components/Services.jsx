import React from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { waLink } from "../data/site";
import { DOMAINS, DOMAIN_ORDER, CROSS_DOMAIN_DOT } from "../data/domains";

// Daftar layanan terapi resmi YAMET Dempo (dari pemilik klinik, 8 Okt 2026).
// "points" = fokus tiap terapi.
const SERVICES = [
    { id: "wicara", title: "Terapi Wicara", dot: DOMAINS.komunikasi.dot, points: ["Pemahaman & ekspresi bahasa", "Artikulasi", "Pragmatik", "Oral motor training"] },
    { id: "sensori", title: "Terapi Sensori Integrasi", dot: CROSS_DOMAIN_DOT, points: ["Regulasi sensori", "Fokus & atensi", "Sensory play"] },
    { id: "okupasi", title: "Terapi Okupasi", dot: DOMAINS.gerakHalus.dot, points: ["Motorik halus & kasar", "Kemandirian (makan, menulis, berpakaian)"] },
    { id: "perilaku", title: "Terapi Perilaku", dot: DOMAINS.sosial.dot, points: ["Manajemen perilaku", "Kepatuhan instruksi", "Pretend play", "Keterampilan sosial"] },
    { id: "pedagogik", title: "Terapi Pedagogik", dot: CROSS_DOMAIN_DOT, points: ["Remedial", "Literasi & numerasi", "Strategi belajar", "Fungsi eksekutif"] },
    { id: "fisioterapi", title: "Fisioterapi", dot: DOMAINS.gerakKasar.dot, points: ["Kekuatan & kontrol otot", "Postur", "Keseimbangan & koordinasi"] },
];

const CONDITIONS = [
    {
        title: "Speech delay",
        desc: "Anak belum mengeluarkan kata atau kalimat sesuai usianya: belum mengoceh, kosakata terbatas, atau sulit merangkai kalimat. Terapi wicara membantu memancing kemampuan bicara, bahasa, dan komunikasinya.",
    },
    {
        title: "Autisme / ASD",
        desc: "Kondisi perkembangan yang memengaruhi cara anak berkomunikasi, berinteraksi, dan berperilaku, misalnya kontak mata terbatas, perilaku berulang, atau sensitif terhadap rangsangan. Intervensi dini lewat terapi perilaku dan sensori integrasi sangat membantu.",
    },
    {
        title: "Gangguan artikulasi",
        desc: "Anak kesulitan melafalkan bunyi atau huruf tertentu sehingga ucapannya sulit dimengerti orang lain. Melalui latihan terarah, ia dibimbing mengucapkan bunyi dengan lebih jelas dan percaya diri.",
    },
    {
        title: "Keterlambatan tumbuh kembang",
        desc: "Pencapaian perkembangan seperti duduk, berjalan, bicara, atau bermain belum muncul sesuai tahapan usianya. Observasi dan asesmen membantu menemukan area yang perlu lebih dulu distimulasi.",
    },
    {
        title: "Kesulitan motorik",
        desc: "Anak kesulitan pada gerakan besar (berjalan, melompat, keseimbangan) maupun gerakan halus (menggenggam, menulis, menggunting). Fisioterapi dan terapi okupasi melatih kekuatan, koordinasi, serta kemandiriannya.",
    },
    {
        title: "Kesulitan fokus & perilaku",
        desc: "Anak sulit memusatkan perhatian, mudah teralihkan, atau menunjukkan emosi yang sulit dikendalikan. Pendekatan perilaku dan dukungan psikologis membantunya menjadi lebih fokus, tenang, dan adaptif.",
    },
];

export default function Services() {
    return (
        <section id="layanan" data-testid="services-section" className="bg-sun py-20 sm:py-24 lg:py-32">
            <div className="wrap">
                <h2 className="max-w-[20ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    Enam terapi di satu tempat.{" "}
                    <span className="tone-muted-sun">Dipilih dari hasil asesmen si kecil.</span>
                </h2>

                <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem] text-yamet-ink lg:mt-16" aria-label="Kode warna aspek perkembangan">
                    {DOMAIN_ORDER.map((k) => (
                        <li key={k} className="inline-flex items-center gap-2">
                            <span aria-hidden="true" className={`h-3 w-3 rounded-full ring-2 ring-yamet-ink ${DOMAINS[k].dot}`} />
                            {DOMAINS[k].label}
                        </li>
                    ))}
                    <li className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className={`h-3 w-3 rounded-full ring-2 ring-yamet-ink ${CROSS_DOMAIN_DOT}`} />
                        Lintas aspek
                    </li>
                </ul>

                <ul className="mt-6 border-t-[3px] border-yamet-ink">
                    {SERVICES.map((s) => (
                        <li key={s.id} id={`layanan-${s.id}`} className="scroll-mt-28 border-b border-yamet-ink/[0.14]" data-testid={`service-${s.id}`}>
                            <a
                                href={waLink(`Halo YAMET Palembang Dempo, saya ingin bertanya tentang ${s.title} untuk anak saya.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-6 transition-colors duration-200 hover:bg-white/35 sm:gap-x-6 sm:px-3 lg:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:py-8"
                            >
                                <span aria-hidden="true" className={`h-4 w-4 rounded-full ring-2 ring-yamet-ink sm:h-5 sm:w-5 ${s.dot}`} />
                                <h3 className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.025em]">
                                    {s.title}
                                </h3>
                                <ul className="col-span-3 col-start-1 flex flex-wrap gap-2 sm:col-span-2 sm:col-start-2 lg:col-span-1 lg:col-start-3 lg:row-start-1">
                                    {s.points.map((p) => (
                                        <li
                                            key={p}
                                            className="rounded-full border border-yamet-ink/25 px-3 py-1 text-[0.95rem] font-medium text-ink-soft"
                                        >
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                                <span className="col-start-3 row-start-1 inline-flex items-center gap-1.5 rounded-full text-[1rem] font-semibold lg:col-start-4">
                                    <span className="hidden sm:inline">Tanya</span>
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12">
                    <h3 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.025em] lg:col-span-4">
                        Kondisi yang sering kami tangani
                    </h3>
                    <div className="grid gap-x-10 md:grid-cols-2 lg:col-span-8" data-testid="conditions-list">
                        {CONDITIONS.map((c) => (
                            <details key={c.title} className="group border-b border-yamet-ink/[0.14] py-1 [&_summary::-webkit-details-marker]:hidden">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-[1.25rem] font-semibold">
                                    {c.title}
                                    <Plus className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                                </summary>
                                <p className="pb-5 text-[1.05rem] leading-relaxed text-ink-soft">{c.desc}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
