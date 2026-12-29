import React, { useEffect, useRef, useState } from "react";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Sticker } from "@/components/Playful";
import { PromoNote } from "@/components/Promo";
import { OPENING_HOURS } from "@/data/site";
import { pauseSmoothScroll, resumeSmoothScroll } from "@/hooks/useLenis";

const NAV = [
    { label: "Beranda", href: "/" },
    { label: "Info pendaftaran", href: "/pendaftaran/" },
];
const HEADING = "text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]";
const OPEN_DAYS = OPENING_HOURS.filter((h) => !h.closed).map((h) => `${h.day} ${h.hours}`);

/** Takes the place of the form once the clinic has it. The number is shown so that a parent can spot a typo. */
function ThankYou({ whatsapp }) {
    const heading = useRef(null);

    // The long form above the reader is gone: go to the top, and let a screen reader start at the heading.
    useEffect(() => {
        pauseSmoothScroll(); // or a wheel scroll that is still gliding carries the page past the message
        window.scrollTo({ top: 0, behavior: "instant" });
        resumeSmoothScroll();
        heading.current.focus({ preventScroll: true });
    }, []);

    return (
        <div className="mx-auto max-w-[760px] text-center" data-testid="terima-kasih">
            <Sticker
                domain="sosial"
                className="mx-auto h-36 w-36 -rotate-6 animate-in zoom-in-50 spin-in-[-40deg] duration-700 [animation-timing-function:cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:animate-none lg:h-44 lg:w-44"
            />
            <h1 ref={heading} tabIndex={-1} className={`mt-8 outline-none ${HEADING}`}>
                Terima kasih, formulir Anda sudah terkirim.
            </h1>
            <p className="mx-auto mt-6 max-w-[40ch] text-[1.25rem] leading-snug">
                Admin kami akan menghubungi Anda lewat WhatsApp di nomor <strong className="whitespace-nowrap">{whatsapp}</strong> untuk
                mengatur jadwal observasi.
            </p>
            <p className="mt-6 text-[1.05rem]">
                Kami menghubungi di jam buka:
                {OPEN_DAYS.map((d) => (
                    <span key={d} className="block font-semibold tabular-nums">{d}</span>
                ))}
            </p>
            <a href="/" className="pill pill-ink mt-9 h-14 px-7 text-[1.1rem]">
                Kembali ke beranda
            </a>
        </div>
    );
}

export default function Formulir() {
    const [sent, setSent] = useState(null);

    // Until it is sent, equal to the title in scripts/build-pendaftaran.js.
    useEffect(() => {
        document.title = `${sent ? "Formulir terkirim" : "Formulir Pendaftaran"} | YAMET Palembang Dempo`;
    }, [sent]);

    return (
        <div className="min-h-screen bg-sun text-yamet-ink" data-testid="formulir-root">
            <a
                href="#isi"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-yamet-ink focus:px-5 focus:py-3 focus:text-paper"
            >
                Lewati ke konten
            </a>
            <Navbar links={NAV} homeHref="/" />

            <main id="isi" className="wrap pb-28 pt-[108px] lg:pb-44 lg:pt-[156px]">
                {sent ? (
                    <ThankYou whatsapp={sent.whatsapp} />
                ) : (
                    <div className="grid gap-9 lg:grid-cols-12 lg:gap-16">
                        <div className="self-start lg:sticky lg:top-[124px] lg:col-span-5">
                            <h1 className={HEADING}>Formulir pendaftaran</h1>
                            <p className="mt-3 max-w-[34ch] text-[1.2rem] leading-snug lg:mt-6">
                                Admin kami menghubungi Anda lewat WhatsApp untuk mengatur jadwal.
                            </p>
                            <PromoNote />
                        </div>
                        <LeadForm variant="daftar" className="lg:col-span-7" onSent={setSent} />
                    </div>
                )}
            </main>

            <Footer base="/" />
            <Toaster position="top-center" closeButton toastOptions={{ style: { fontFamily: "Gabarito, system-ui, sans-serif", borderRadius: "18px", fontSize: "1rem" } }} />
        </div>
    );
}
