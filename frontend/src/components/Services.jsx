import React from "react";
import { Plus } from "lucide-react";
import { waLink } from "../data/site";
import { ArrowBadge, Sticker } from "./Playful";

// Daftar layanan terapi resmi YAMET Dempo (dari pemilik klinik, 8 Okt 2026).
// "points" = fokus tiap terapi.
const SERVICES = [
    { id: "wicara", title: "Terapi Wicara", domain: "komunikasi", card: "bg-domain-komunikasi text-white", chip: "bg-white/20", badge: "bg-white text-yamet-ink",
      plain: "Untuk anak yang terlambat bicara atau ucapannya belum jelas.", points: ["Pemahaman & ekspresi bahasa", "Artikulasi", "Pragmatik", "Oral motor training"] },
    { id: "sensori", title: "Terapi Sensori Integrasi", card: "bg-yamet-ink text-white", chip: "bg-white/15", badge: "bg-sun text-yamet-ink",
      plain: "Untuk anak yang mudah terganggu rangsangan atau sulit tenang dan fokus.", points: ["Regulasi sensori", "Fokus & atensi", "Sensory play"] },
    { id: "okupasi", title: "Terapi Okupasi", domain: "halus", card: "bg-domain-halus text-white", chip: "bg-white/20", badge: "bg-white text-yamet-ink",
      plain: "Untuk melatih gerak tangan dan kemandirian sehari-hari.", points: ["Motorik halus & kasar", "Kemandirian (makan, menulis, berpakaian)"] },
    { id: "perilaku", title: "Terapi Perilaku", domain: "sosial", card: "bg-domain-sosial text-white", chip: "bg-white/20", badge: "bg-white text-yamet-ink",
      plain: "Untuk anak yang sulit mengikuti arahan atau bermain bersama teman.", points: ["Manajemen perilaku", "Kepatuhan instruksi", "Pretend play", "Keterampilan sosial"] },
    { id: "pedagogik", title: "Terapi Pedagogik", card: "bg-paper text-yamet-ink", chip: "bg-yamet-ink/10", badge: "bg-yamet-ink text-paper",
      plain: "Untuk anak yang kesulitan membaca, menulis, atau berhitung.", points: ["Remedial", "Literasi & numerasi", "Strategi belajar", "Fungsi eksekutif"] },
    { id: "fisioterapi", title: "Fisioterapi", domain: "kasar", card: "bg-domain-kasar text-white", chip: "bg-white/20", badge: "bg-white text-yamet-ink",
      plain: "Untuk kekuatan otot, postur, dan keseimbangan.", points: ["Kekuatan & kontrol otot", "Postur", "Keseimbangan & koordinasi"] },
];

const CONDITIONS = [
    {
        title: "Speech delay",
        desc: "Anak belum bicara sesuai usianya. Misalnya belum mengoceh, kata yang dikuasai masih sedikit, atau sulit merangkai kalimat. Terapi wicara melatih kemampuan bicara, bahasa, dan komunikasinya.",
    },
    {
        title: "Autisme / ASD",
        desc: "Autisme memengaruhi cara anak berkomunikasi, bergaul, dan berperilaku. Tandanya antara lain jarang menatap mata, mengulang-ulang gerakan, atau sangat peka terhadap suara dan sentuhan. Terapi perilaku dan sensori integrasi yang dimulai sejak dini sangat membantu.",
    },
    {
        title: "Gangguan artikulasi",
        desc: "Anak sulit mengucapkan bunyi atau huruf tertentu, sehingga ucapannya sulit dipahami orang lain. Lewat latihan, ia belajar mengucapkannya dengan lebih jelas.",
    },
    {
        title: "Keterlambatan tumbuh kembang",
        desc: "Kemampuan seperti duduk, berjalan, bicara, atau bermain belum muncul pada usia yang semestinya. Observasi dan asesmen menunjukkan bagian mana yang perlu dilatih lebih dulu.",
    },
    {
        title: "Kesulitan motorik",
        desc: "Anak kesulitan dengan gerakan besar seperti berjalan, melompat, dan menjaga keseimbangan, atau gerakan halus seperti menggenggam, menulis, dan menggunting. Fisioterapi dan terapi okupasi melatih kekuatan, koordinasi, dan kemandiriannya.",
    },
    {
        title: "Kesulitan fokus & perilaku",
        desc: "Anak sulit memusatkan perhatian, mudah teralihkan, atau emosinya sulit dikendalikan. Terapi perilaku dan dukungan psikologis membantunya lebih fokus dan tenang.",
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

                <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
                    {SERVICES.map((s) => (
                        <li key={s.id} id={`layanan-${s.id}`} className="scroll-mt-28" data-testid={`service-${s.id}`}>
                            <a
                                href={waLink(`Halo YAMET Palembang Dempo, saya ingin bertanya tentang ${s.title} untuk anak saya.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Tanya soal ${s.title} lewat WhatsApp`}
                                className={`dealt group flex h-full min-h-[300px] flex-col rounded-[28px] p-6 transition-transform duration-200 ease-out hover:-translate-y-1 focus-visible:rounded-[28px] active:scale-[0.98] sm:p-7 ${s.card}`}
                            >
                                <span className="flex items-start justify-between gap-4">
                                    <span className="max-w-[24ch] text-[1.1rem] leading-snug">{s.plain}</span>
                                    {s.domain ? (
                                        <Sticker domain={s.domain} className="wiggle h-14 w-14 shrink-0 [&_path]:fill-white/25" />
                                    ) : (
                                        <span aria-hidden="true" className="h-14 w-14 shrink-0" />
                                    )}
                                </span>
                                <ul className="mt-5 flex flex-wrap gap-1.5">
                                    {s.points.map((p) => (
                                        <li key={p} className={`rounded-full px-3 py-1 text-[0.92rem] font-medium ${s.chip}`}>
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                                <span className="mt-auto flex items-end justify-between gap-4 pt-8">
                                    <h3 className="text-[clamp(1.75rem,2.6vw,2.2rem)] font-bold leading-[1] tracking-[-0.025em]">{s.title}</h3>
                                    <ArrowBadge className={`h-11 w-11 transition-transform duration-200 group-hover:rotate-45 ${s.badge}`} />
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
