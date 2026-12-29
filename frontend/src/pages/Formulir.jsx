import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Send } from "lucide-react";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Sticker } from "@/components/Playful";
import { PromoNote } from "@/components/Promo";
import { OPENING_HOURS } from "@/data/site";

const NAV = [
    { label: "Beranda", href: "/" },
    { label: "Info pendaftaran", href: "/pendaftaran/" },
];
const HEADING = "text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]";
const ARRIVE = "animate-in fade-in slide-in-from-bottom-10 duration-500 ease-out fill-mode-backwards motion-reduce:animate-none";
const OPEN_DAYS = OPENING_HOURS.filter((h) => !h.closed).map((h) => `${h.day} ${h.hours}`);

/** Lets a new state rise over the old one, as one page of the app does over the other (index.css). */
function rise(change) {
    const swap = () => flushSync(change);
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) swap();
    else document.startViewTransition(swap).ready.catch(() => {}); // skipped when, say, the phone was locked meanwhile: the swap itself still happens
}

/** Takes the place of the form once the clinic has it. The number is shown so that a parent can spot a typo. */
function ThankYou({ whatsapp, icon }) {
    const heading = useRef(null);
    const shownAt = useRef(0);

    // The long form above the reader is gone: go to the top, and let a screen reader start at the heading.
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        heading.current.focus({ preventScroll: true });
        shownAt.current = performance.now();
    }, []);

    return (
        <div className="mx-auto max-w-[760px] text-center" data-testid="terima-kasih">
            <Send className="take-off pointer-events-none invisible fixed z-[70] -ml-10 -mt-10 h-20 w-20 fill-paper stroke-yamet-ink" strokeWidth={1.2} style={icon} />
            <Sticker
                domain="sosial"
                className="mx-auto h-36 w-36 -rotate-6 animate-in zoom-in-50 spin-in-[-40deg] delay-300 duration-700 [animation-timing-function:cubic-bezier(0.34,1.56,0.64,1)] fill-mode-backwards motion-reduce:animate-none lg:h-44 lg:w-44"
            />
            <h1 ref={heading} tabIndex={-1} className={`mt-8 outline-none ${HEADING} ${ARRIVE} delay-300`}>
                Terima kasih, formulir Anda sudah terkirim.
            </h1>
            <p className={`mx-auto mt-6 max-w-[40ch] text-[1.25rem] leading-snug ${ARRIVE} [animation-delay:390ms]`}>
                Admin kami akan menghubungi Anda lewat WhatsApp di nomor <strong className="whitespace-nowrap">{whatsapp}</strong> untuk
                mengatur jadwal observasi.
            </p>
            <p className={`mt-6 text-[1.05rem] ${ARRIVE} [animation-delay:480ms]`}>
                Kami menghubungi di jam buka:
                {OPEN_DAYS.map((d) => (
                    <span key={d} className="block font-semibold tabular-nums">{d}</span>
                ))}
            </p>
            <div className={`mt-9 ${ARRIVE} [animation-delay:570ms]`}>
                {/* It can come up right where the submit button was: the second half of a double tap is not meant for it. */}
                <a href="/" onClick={(e) => performance.now() - shownAt.current < 800 && e.preventDefault()} className="pill pill-ink h-14 px-7 text-[1.1rem]">
                    Kembali ke beranda
                </a>
            </div>
        </div>
    );
}

export default function Formulir() {
    const [sent, setSent] = useState(null);

    // The paper plane in the button takes off from where it is.
    const thank = (answers) => {
        const { x, y, width, height } = document.querySelector("[type=submit] svg").getBoundingClientRect();
        rise(() => setSent({ ...answers, icon: { left: x + width / 2, top: y + height / 2 } }));
    };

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

            <main id="isi" className={`wrap pt-[108px] lg:pt-[156px] ${sent ? "pb-16" : "pb-28 lg:pb-44"}`}>
                {sent ? (
                    <ThankYou whatsapp={sent.whatsapp} icon={sent.icon} />
                ) : (
                    <div className="grid gap-9 lg:grid-cols-12 lg:gap-16">
                        <div className="self-start lg:sticky lg:top-[124px] lg:col-span-5">
                            <h1 className={HEADING}>Formulir pendaftaran</h1>
                            <p className="mt-3 max-w-[34ch] text-[1.2rem] leading-snug lg:mt-6">
                                Admin kami menghubungi Anda lewat WhatsApp untuk mengatur jadwal.
                            </p>
                            <PromoNote />
                        </div>
                        <LeadForm variant="daftar" className="lg:col-span-7" onSent={thank} />
                    </div>
                )}
            </main>

            {/* Nothing below the thank-you: a page still scrolling when the form goes could otherwise carry the reader past it. */}
            {!sent && <Footer base="/" />}
            <Toaster position="top-center" closeButton toastOptions={{ style: { fontFamily: "Gabarito, system-ui, sans-serif", borderRadius: "18px", fontSize: "1rem" } }} />
        </div>
    );
}
