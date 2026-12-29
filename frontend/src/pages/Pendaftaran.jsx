import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQ, { FAQS } from "@/components/FAQ";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import MapCard from "@/components/MapCard";
import { WhatsAppIcon } from "@/components/Icons";
import { ArrowBadge, CloudDivider, Doodle, Sticker } from "@/components/Playful";
import Promo from "@/components/Promo";
import { ADDRESS, MAPS_LINK, OPENING_HOURS, WA_DAFTAR_MESSAGE, WHATSAPP_DISPLAY, waLink } from "@/data/site";

const EASE = [0.16, 1, 0.3, 1];
const WA_DAFTAR = WA_DAFTAR_MESSAGE;

const NAV = [
    { label: "Beranda", href: "/" },
    { label: "Dua langkah", href: "#langkah" },
    { label: "Foto kegiatan", href: "#galeri" },
    { label: "Pertanyaan", href: "#faq" },
    { label: "Form daftar", href: "#form" },
];

// What the holistic observation looks at. Dots reuse the development-domain code from the home page.
const DICEK = [
    { label: "Komunikasi dan bicara", dot: "bg-domain-komunikasi" },
    { label: "Motorik kasar", dot: "bg-domain-kasar" },
    { label: "Motorik halus", dot: "bg-domain-halus" },
    { label: "Sosial dan perilaku", dot: "bg-domain-sosial" },
    { label: "Kognitif", dot: "bg-white" },
    { label: "Sensori", dot: "bg-white" },
    { label: "Kemandirian sehari-hari", dot: "bg-white" },
];

const HASIL = ["Diagnosis dari psikolog", "Saran program terapi untuk si kecil"];

// Questions a parent has before registering, reused from the home page FAQ.
const FAQ_DAFTAR = FAQS.filter((f) =>
    ["Apakah perlu rujukan dari dokter?", "Usia berapa anak sudah bisa mulai terapi?", "Berapa estimasi biaya dan paketnya?"].includes(f.q)
);

function DurationBar({ children }) {
    return (
        <div aria-hidden="true" className="relative mt-6 h-7">
            <span className="absolute inset-y-0 left-0 w-[3px] bg-current" />
            <span className="absolute inset-y-0 right-0 w-[3px] bg-current" />
            <span className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 bg-current" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[1rem] font-bold tabular-nums text-yamet-ink">
                {children}
            </span>
        </div>
    );
}

export default function Pendaftaran() {
    const reduce = useReducedMotion();
    const enter = (delay) =>
        reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

    useEffect(() => {
        const prev = document.title;
        document.title = "Pendaftaran Observasi dan Asesmen | YAMET Palembang Dempo";
        return () => {
            document.title = prev;
        };
    }, []);

    return (
        <div className="min-h-screen bg-paper text-yamet-ink" data-testid="pendaftaran-root">
            <a
                href="#langkah"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-yamet-ink focus:px-5 focus:py-3 focus:text-paper"
            >
                Lewati ke konten
            </a>
            <Navbar links={NAV} homeHref="/" waMessage={WA_DAFTAR} />

            <main>
                {/* Hero */}
                <section className="relative overflow-hidden bg-sun pt-[76px] lg:pt-[92px]" data-testid="daftar-hero">
                    <div className="wrap relative pb-28 sm:pb-36 lg:pb-44">
                        <div aria-hidden="true" className="relative select-none pt-7 lg:pt-10">
                            <div className="-rotate-[5deg]">
                                <motion.p {...enter(0)} className="text-center text-[27vw] font-black leading-[0.82] tracking-[-0.045em] text-white lg:text-[min(21vw,19rem)]">
                                    Daftar
                                </motion.p>
                            </div>
                            <Sticker domain="komunikasi" className="absolute left-[4%] top-[-4%] h-[17vw] w-[17vw] -rotate-12 lg:left-[12%] lg:top-[4%] lg:h-28 lg:w-28" />
                            <Sticker domain="sosial" className="absolute right-[3%] top-[6%] h-[15vw] w-[15vw] rotate-12 lg:right-[12%] lg:top-[10%] lg:h-24 lg:w-24" />
                        </div>

                        <motion.div {...enter(0.15)} className="relative z-10 mx-auto mt-8 max-w-[760px] text-center lg:mt-10">
                            <h1 className="text-[clamp(2.3rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em]" data-testid="daftar-headline">
                                Daftar observasi untuk si kecil.
                            </h1>
                            <p className="mx-auto mt-5 max-w-[46ch] text-[1.2rem] leading-snug">
                                Sebelum terapi dimulai ada dua langkah: observasi bersama tim terapis, lalu asesmen bersama
                                psikolog.
                            </p>
                            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                                <a href={waLink(WA_DAFTAR)} target="_blank" rel="noopener noreferrer" className="pill pill-ink h-14 pl-6 pr-3 text-[1.1rem]" data-testid="daftar-cta-whatsapp">
                                    <WhatsAppIcon className="h-6 w-6" />
                                    Daftar via WhatsApp
                                    <ArrowBadge />
                                </a>
                                <a href="#form" className="pill pill-outline h-14 px-7 text-[1.1rem]" data-testid="daftar-cta-form">
                                    Isi form pendaftaran
                                </a>
                            </div>
                            <Promo />
                        </motion.div>
                    </div>
                    <CloudDivider className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[64px] sm:h-[96px] lg:h-[118px]" />
                </section>

                {/* Two steps */}
                <section id="langkah" className="bg-paper pb-20 pt-10 sm:pb-24 lg:pb-32 lg:pt-14" data-testid="daftar-langkah">
                    <div className="wrap">
                        <h2 className="max-w-[20ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                            Dua langkah sebelum terapi dimulai.
                        </h2>

                        <ol className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
                            {/* Step 1: observation */}
                            <li className="flex flex-col rounded-[28px] bg-domain-kasar p-6 text-white sm:p-9" data-testid="langkah-observasi">
                                <div className="flex items-start justify-between gap-4">
                                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[1.7rem] font-black tabular-nums text-yamet-ink">1</span>
                                    <Sticker domain="kasar" className="h-16 w-16 [&_path]:fill-white/25" />
                                </div>
                                <h3 className="mt-6 text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-[1.02] tracking-[-0.025em]">
                                    Observasi bersama tim terapis
                                </h3>
                                <DurationBar>60–90 menit</DurationBar>
                                <p className="mt-6 max-w-[46ch] text-[1.15rem] leading-relaxed">
                                    Tim terapis mengamati si kecil selama 60–90 menit dan mengecek tumbuh kembangnya secara
                                    holistik. Artinya menyeluruh, bukan hanya satu keluhan.
                                </p>
                                <div className="mt-7 rounded-[20px] bg-white p-5 text-yamet-ink sm:p-6">
                                    <h4 className="text-[1.05rem] font-bold">Yang dicek saat observasi</h4>
                                    <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                        {DICEK.map((d) => (
                                            <li key={d.label} className="flex items-center gap-2.5 text-[1.05rem]">
                                                <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-yamet-ink ${d.dot}`} />
                                                {d.label}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </li>

                            {/* Step 2: assessment */}
                            <li className="flex flex-col rounded-[28px] bg-domain-sosial p-6 text-white sm:p-9" data-testid="langkah-asesmen">
                                <div className="flex items-start justify-between gap-4">
                                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[1.7rem] font-black tabular-nums text-yamet-ink">2</span>
                                    <Sticker domain="sosial" className="h-16 w-16 [&_path]:fill-white/25" />
                                </div>
                                <h3 className="mt-6 text-[clamp(1.9rem,3.2vw,2.6rem)] font-bold leading-[1.02] tracking-[-0.025em]">
                                    Asesmen bersama psikolog
                                </h3>
                                <p className="mt-6 max-w-[46ch] text-[1.15rem] leading-relaxed">
                                    Setelah observasi, psikolog melakukan asesmen untuk menegakkan diagnosis, lalu memberi
                                    saran program terapi yang sesuai untuk si kecil.
                                </p>
                                <div className="mt-auto pt-7">
                                    <div className="rounded-[20px] bg-white p-5 text-yamet-ink sm:p-6">
                                        <h4 className="text-[1.05rem] font-bold">Yang Ayah &amp; Bunda dapat</h4>
                                        <ul className="mt-3 space-y-2.5">
                                            {HASIL.map((h) => (
                                                <li key={h} className="flex items-center gap-2.5 text-[1.05rem]">
                                                    <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-yamet-ink" />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </li>
                        </ol>

                        {/* What follows */}
                        <div className="mt-6 flex flex-col gap-6 rounded-[28px] border-[3px] border-yamet-ink bg-white p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between" data-testid="langkah-lanjut">
                            <div>
                                <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.05] tracking-[-0.025em]">
                                    Setelah itu, terapi dimulai.
                                </h3>
                                <p className="mt-2 max-w-[56ch] text-[1.1rem] leading-relaxed text-ink-soft">
                                    Program dijalankan sesuai saran psikolog. Setiap sesi terapi 60 menit: 50 menit bersama
                                    anak dan 10 menit laporan untuk Ayah &amp; Bunda.
                                </p>
                            </div>
                            <a href="/#layanan" className="pill pill-outline h-14 shrink-0 px-7 text-[1.1rem]">
                                Lihat layanan terapi
                            </a>
                        </div>
                    </div>
                </section>

                {/* Real session photos, the same gallery as the home page */}
                <Gallery />

                <div className="bg-paper pt-16 sm:pt-20" aria-hidden="true" />
                <FAQ items={FAQ_DAFTAR} />

                {/* Register */}
                <section className="bg-sun py-20 sm:py-24 lg:py-32" data-testid="daftar-form">
                    <div className="wrap">
                        <h2 className="max-w-[20ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                            Daftar sekarang.{" "}
                            <span className="tone-muted-sun">Admin kami menghubungi Anda untuk mengatur jadwal.</span>
                        </h2>

                        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
                            <div className="lg:col-span-5">
                                <a href={waLink(WA_DAFTAR)} target="_blank" rel="noopener noreferrer" className="pill pill-ink h-16 w-full px-8 text-[1.25rem] sm:w-auto" data-testid="daftar-whatsapp">
                                    <WhatsAppIcon className="h-7 w-7" />
                                    Chat {WHATSAPP_DISPLAY}
                                </a>
                                <p className="mt-3 text-[1rem]">Dibalas admin kami di jam buka.</p>
                                <Doodle kind="loop" className="mt-6 hidden h-12 w-32 lg:block" />

                                <dl className="mt-8 divide-y divide-yamet-ink/15 border-y border-yamet-ink/15 text-[1.08rem]">
                                    <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                                        <dt className="font-semibold">Jam buka</dt>
                                        <dd>
                                            <ul className="space-y-1">
                                                {OPENING_HOURS.map((h) => (
                                                    <li key={h.day} className="flex justify-between gap-4">
                                                        <span>{h.day}</span>
                                                        <span className={`tabular-nums ${h.closed ? "text-brown" : ""}`}>{h.hours}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </dd>
                                    </div>
                                    <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                                        <dt className="font-semibold">Alamat</dt>
                                        <dd>
                                            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink">
                                                {ADDRESS}
                                            </a>
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            {/* The anchor sits on the form itself: on a phone the contact details above it fill the first screen. */}
                            <LeadForm id="form" variant="daftar" className="scroll-mt-28 lg:col-span-7" />
                        </div>

                        <MapCard />
                    </div>
                </section>
            </main>

            <Footer base="/" waMessage={WA_DAFTAR} />
            <Toaster position="top-center" closeButton toastOptions={{ style: { fontFamily: "Gabarito, system-ui, sans-serif", borderRadius: "18px", fontSize: "1rem" } }} />
        </div>
    );
}
