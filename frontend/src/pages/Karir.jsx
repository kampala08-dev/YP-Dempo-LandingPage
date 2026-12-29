import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/Icons";
import { ArrowBadge, CloudDivider, Sticker } from "@/components/Playful";
import { gallerySrc } from "@/data/gallery";
import LOWONGAN from "@/data/lowongan.json"; // the owner's positions and requirements; scripts/build-pendaftaran.js reads it too
import { ADDRESS, HRD_DISPLAY, HRD_NUMBER, MAPS_LINK, waLinkWith } from "@/data/site";

const EASE = [0.16, 1, 0.3, 1];
const NAV = [
    { label: "Beranda", href: "/" },
    { label: "Lowongan", href: "#lowongan" },
];
// The team after a training, no children in the picture. Not in GALLERY, which is the home page's own gallery.
const FOTO = {
    id: "tim-bersorak",
    w: 1800,
    h: 1200,
    alt: "Anggota tim berdiri melingkar di ruang terapi dan bersorak bersama, tangan mereka terangkat.",
};

const askHrd = waLinkWith("Halo HRD YAMET Palembang Dempo, saya mau bertanya tentang lowongan kerja.", HRD_NUMBER);
const applyFor = (posisi) =>
    waLinkWith(
        `Halo HRD YAMET Palembang Dempo, saya ingin melamar sebagai ${posisi}.\n\nNama:\nPendidikan terakhir:\n\nCV saya kirim setelah pesan ini.`,
        HRD_NUMBER
    );

function OpenPosition({ posisi, tugas, pendidikan, catatan }) {
    return (
        <li>
            <div
                className="dealt grid gap-8 rounded-[28px] bg-mat p-6 text-white sm:p-9 lg:grid-cols-12 lg:gap-x-12 lg:rounded-[40px] lg:p-14"
                style={{ "--tilt": "-1.5deg" }}
            >
                <div className="lg:col-span-6">
                    <h3 className="[overflow-wrap:anywhere] text-[clamp(3.4rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">{posisi}</h3>
                    {tugas && <p className="mt-5 max-w-[44ch] text-[1.15rem] leading-relaxed">{tugas}</p>}
                </div>

                <div className="rounded-[20px] bg-paper p-6 text-yamet-ink sm:p-8 lg:col-span-6 lg:row-span-2 lg:rounded-[28px]">
                    <h4 className="text-[1.05rem] font-bold">Pendidikan{pendidikan.length > 1 && ", salah satu dari"}</h4>
                    <ul className="mt-3 divide-y divide-yamet-ink/15 border-y border-yamet-ink/15 text-[1.25rem] font-semibold leading-snug">
                        {pendidikan.map((p) => (
                            <li key={p} className="py-4">{p}</li>
                        ))}
                    </ul>
                    {catatan && <p className="mt-4 text-[1.1rem]">{catatan}</p>}
                    <h4 className="mt-8 text-[1.05rem] font-bold">Tempat kerja</h4>
                    <a
                        href={MAPS_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-[1.1rem] underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink"
                    >
                        {ADDRESS}
                    </a>
                </div>

                <div className="on-dark self-end lg:col-span-6">
                    <a href={applyFor(posisi)} target="_blank" rel="noopener noreferrer" className="pill pill-sun min-h-16 py-3 pl-6 pr-4 text-[1.15rem] sm:text-[1.25rem]">
                        <WhatsAppIcon className="h-7 w-7 shrink-0" />
                        Lamar sebagai {posisi}
                        <ArrowBadge className="bg-yamet-ink text-sun" />
                    </a>
                    <p className="mt-4 max-w-[44ch] text-[1.02rem] text-white/80">
                        Isi nama dan pendidikan Anda di pesan yang sudah disiapkan, lalu kirim CV di chat yang sama. Nomor HRD:{" "}
                        <span className="whitespace-nowrap">{HRD_DISPLAY}</span>.
                    </p>
                </div>
            </div>
        </li>
    );
}

function ClosedPosition({ posisi, pendidikan }) {
    return (
        <li className="flex flex-col gap-3 rounded-[28px] border-[3px] border-yamet-ink/20 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-9 lg:rounded-[40px] lg:px-14">
            <div>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-[1.05] tracking-[-0.025em]">{posisi}</h3>
                <p className="mt-2 text-[1.1rem] text-ink-soft">{pendidikan.join("; atau ")}</p>
            </div>
            <p className="shrink-0 text-[1.1rem] font-semibold">Saat ini tidak dibuka</p>
        </li>
    );
}

export default function Karir() {
    const reduce = useReducedMotion();
    const enter = (delay) =>
        reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

    // Equal to the title in scripts/build-pendaftaran.js.
    useEffect(() => {
        document.title = "Karir dan Lowongan Kerja | YAMET Palembang Dempo";
    }, []);

    return (
        <div className="min-h-screen bg-paper text-yamet-ink" data-testid="karir-root">
            <a
                href="#lowongan"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-yamet-ink focus:px-5 focus:py-3 focus:text-paper"
            >
                Lewati ke konten
            </a>
            <Navbar links={NAV} homeHref="/" waHref={askHrd} waLabel="Tanya HRD via WhatsApp" />

            <main>
                <section className="relative overflow-hidden bg-sun pt-[76px] lg:pt-[92px]" data-testid="karir-hero">
                    <div className="wrap relative grid pb-24 sm:pb-32 lg:grid-cols-12 lg:gap-x-12 lg:pb-44">
                        <div aria-hidden="true" className="relative select-none pt-7 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-10">
                            <div className="drift -rotate-[5deg] [--drift:13vh]">
                                <motion.p {...enter(0)} className="text-center text-[34vw] font-black leading-[0.82] tracking-[-0.045em] text-white lg:text-left lg:text-[min(19.5vw,16rem)]">
                                    Karir
                                </motion.p>
                            </div>
                            <Sticker domain="halus" className="drift absolute left-[2%] top-[2%] h-[16vw] w-[16vw] -rotate-12 [--drift:20vh] [--spin:-70deg] lg:left-[74%] lg:top-[-2%] lg:h-24 lg:w-24" />
                        </div>

                        <motion.div {...enter(0.15)} className="relative z-10 -mt-[2vw] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
                            <img
                                src={gallerySrc(FOTO, 800)}
                                srcSet={[480, 800, 1800].map((w) => `${gallerySrc(FOTO, w)} ${w}w`).join(", ")}
                                sizes="(min-width: 1024px) 710px, 92vw"
                                alt={FOTO.alt}
                                width={FOTO.w}
                                height={FOTO.h}
                                fetchPriority="high"
                                className="h-auto w-full rotate-[2.5deg] rounded-[24px] lg:rounded-[32px]"
                            />
                            <Sticker domain="sosial" className="absolute -bottom-[5vw] right-[4%] h-[17vw] w-[17vw] rotate-12 lg:-bottom-10 lg:h-28 lg:w-28" />
                        </motion.div>

                        <motion.div {...enter(0.25)} className="relative z-10 mt-9 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-8">
                            <h1 className="text-[clamp(2.1rem,3.6vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                                Bergabung dengan tim YAMET Palembang Dempo.
                            </h1>
                            <p className="mt-4 max-w-[36ch] text-[1.15rem] leading-snug">
                                Kami pusat tumbuh kembang dan terapi untuk anak usia 0–15 tahun.
                            </p>
                            <a href="#lowongan" className="pill pill-ink mt-7 h-14 px-7 text-[1.1rem]">
                                Lihat lowongan
                            </a>
                        </motion.div>
                    </div>
                    <CloudDivider />
                </section>

                <section id="lowongan" className="bg-paper pb-28 pt-10 sm:pb-32 lg:pb-44 lg:pt-14">
                    <div className="wrap">
                        <h2 className="max-w-[24ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                            Lowongan saat ini.{" "}
                            <span className="tone-muted-paper">
                                {LOWONGAN.some((l) => l.dibuka) ? "Lamar langsung ke HRD lewat WhatsApp." : "Belum ada posisi yang dibuka."}
                            </span>
                        </h2>
                        <ul className="mt-10 space-y-5 lg:mt-14 lg:space-y-6">
                            {LOWONGAN.map((l) => (l.dibuka ? <OpenPosition key={l.posisi} {...l} /> : <ClosedPosition key={l.posisi} {...l} />))}
                        </ul>
                    </div>
                </section>
            </main>

            <Footer base="/" waHref={askHrd} waLabel={`WhatsApp HRD ${HRD_DISPLAY}`} />
        </div>
    );
}
