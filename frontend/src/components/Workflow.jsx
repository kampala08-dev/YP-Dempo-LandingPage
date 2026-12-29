import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowBadge, CloudDivider } from "./Playful";

const EASE = [0.16, 1, 0.3, 1];

const STEPS = [
    { title: "Observasi Anak", desc: "60–90 menit bersama tim terapis: tumbuh kembang si kecil dicek secara menyeluruh." },
    { title: "Asesmen Psikolog", desc: "Psikolog menegakkan diagnosis dan memberi saran program terapi." },
    { title: "Program Individual", desc: "Program disusun khusus untuk si kecil dari hasil asesmen." },
    { title: "Sesi Terapi Rutin", desc: "Terapi rutin sesuai program, dengan cara yang menyenangkan untuk anak." },
    { title: "Evaluasi & Laporan", desc: "Perkembangannya dicek berkala dan dilaporkan ke Ayah & Bunda." },
];

// The line through the five stops: down the side on phones, across on a wide screen.
const LINE = "absolute bottom-4 left-[17px] top-4 w-[2px] lg:bottom-auto lg:left-0 lg:right-0 lg:top-[17px] lg:h-[2px] lg:w-auto";

// One session measured like a dimension drawing: 50 minutes therapy + 10 minutes report.
function SessionBar() {
    const reduce = useReducedMotion();
    return (
        <figure className="mt-20 lg:mt-28" data-testid="session-bar">
            <figcaption className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.025em]">
                Satu sesi, 60 menit.
            </figcaption>
            <div className="mt-8">
                {/* overall dimension */}
                <div aria-hidden="true" className="relative mb-3 h-6">
                    <span className="absolute inset-y-0 left-0 w-[2px] bg-white/60" />
                    <span className="absolute inset-y-0 right-0 w-[2px] bg-white/60" />
                    <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-white/60" />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yamet-ink px-3 text-[0.95rem] font-semibold tabular-nums text-white/80">
                        60 menit
                    </span>
                </div>
                <div className="flex h-20 overflow-hidden rounded-full sm:h-24">
                    <motion.div
                        className="flex origin-left items-center bg-sun px-6 text-yamet-ink sm:px-8"
                        style={{ width: `${(50 / 60) * 100}%` }}
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "-20% 0px" }}
                        transition={{ duration: 1, ease: EASE }}
                    >
                        <span className="text-[1.1rem] font-bold sm:text-[1.35rem]">
                            <span className="tabular-nums">50</span> menit terapi bersama anak
                        </span>
                    </motion.div>
                    <div className="flex flex-1 items-center justify-center bg-white px-2 text-center text-yamet-ink">
                        <span className="text-[0.78rem] font-bold leading-tight sm:text-[1.15rem]">
                            <span className="tabular-nums">10</span> mnt <span className="block sm:inline">laporan</span>
                        </span>
                    </div>
                </div>
                <p className="mt-5 max-w-[60ch] text-[1.1rem] leading-relaxed text-white/75">
                    Di setiap akhir sesi, terapis menjelaskan apa yang dilatih hari itu dan bagaimana perkembangannya,
                    supaya Ayah &amp; Bunda bisa melanjutkan stimulasinya di rumah.
                </p>
            </div>
        </figure>
    );
}

export default function Workflow() {
    return (
        <section id="alur" data-testid="workflow-section" className="sheet on-dark bg-yamet-ink pb-32 pt-20 text-white sm:pb-40 sm:pt-24 lg:pb-52 lg:pt-32">
            <div className="wrap">
                <h2 className="max-w-[20ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    Dari observasi sampai laporan.{" "}
                    <span className="text-white/55">Tanpa rujukan dokter pun bisa mulai.</span>
                </h2>

                {/* The process as stops on one line */}
                <ol className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-6">
                    <span aria-hidden="true" className={`${LINE} bg-white/25`} />
                    <span aria-hidden="true" className={`${LINE} draw bg-sun`} />
                    {STEPS.map((s, i) => (
                        <li key={s.title} className="relative pl-14 lg:pl-0 lg:pt-16">
                            <span
                                aria-hidden="true"
                                className="stop absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-sun text-[1.05rem] font-bold tabular-nums text-yamet-ink"
                                style={{ "--i": i }}
                            >
                                {i + 1}
                            </span>
                            <h3 className="pt-1 text-[1.45rem] font-bold leading-tight tracking-[-0.02em] lg:pt-0">{s.title}</h3>
                            <p className="mt-2 max-w-[30ch] text-[1.02rem] leading-snug text-white/70">{s.desc}</p>
                        </li>
                    ))}
                </ol>

                <SessionBar />

                <a href="/pendaftaran/" className="pill pill-sun mt-12 h-14 pl-7 pr-3 text-[1.1rem]" data-testid="workflow-cta-daftar">
                    Daftar observasi
                    <ArrowBadge className="bg-yamet-ink text-sun" />
                </a>
            </div>
            <CloudDivider fill="#F4C20D" puff />
        </section>
    );
}
