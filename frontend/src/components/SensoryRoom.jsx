import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";

const EASE = [0.16, 1, 0.3, 1];

// Equipment visible in the real photo (galeri/dsc00076), positioned as % of the
// photo at its natural 2:3 aspect so the pins stay on the objects at every size.
const PINS = [
    { label: "Cincin gantung", x: 31, y: 16, side: "right" },
    { label: "Tangga tali", x: 37, y: 63.5, side: "left" },
    { label: "Dinding panjat", x: 66, y: 52, side: "right" },
    { label: "Palang dinding", x: 89, y: 61, side: "left" },
    { label: "Bola terapi", x: 90, y: 88, side: "left" },
];

function Pin({ label, x, y, side, i }) {
    const reduce = useReducedMotion();
    return (
        <motion.li
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.09 }}
        >
            <span
                aria-hidden="true"
                className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-yamet-ink bg-white"
            />
            <span
                aria-hidden="true"
                className={`absolute top-0 h-[2px] w-5 -translate-y-1/2 bg-white sm:w-8 ${side === "right" ? "left-2" : "right-2"}`}
            />
            <span
                className={`absolute top-0 -translate-y-1/2 whitespace-nowrap rounded-full bg-paper px-2.5 py-1 text-[0.78rem] font-semibold text-yamet-ink shadow-[0_8px_20px_-12px_rgba(25,21,12,0.7)] sm:px-3.5 sm:py-1.5 sm:text-[0.95rem] ${
                    side === "right" ? "left-7 sm:left-10" : "right-7 sm:right-10"
                }`}
            >
                {label}
            </span>
        </motion.li>
    );
}

export default function SensoryRoom() {
    return (
        <section id="ruang-sensori" data-testid="sensory-section" className="relative overflow-hidden bg-sun">
            {/* same wall as the section above: a rule marks the turn on small screens */}
            <div className="wrap lg:hidden" aria-hidden="true">
                <div className="border-t-[3px] border-yamet-ink" />
            </div>
            <div className="wrap grid grid-cols-1 items-center gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:py-0">
                <div className="lg:col-span-5 lg:py-28">
                    <h2 className="text-[clamp(2.4rem,4.8vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                        Ruang sensori lengkap di Palembang.{" "}
                        <span className="tone-muted-sun">Program disusun untuk setiap anak.</span>
                    </h2>
                    <p className="mt-7 max-w-[44ch] text-[1.15rem] leading-relaxed text-yamet-ink">
                        Flying fox, tangga tali, dinding panjat, ayunan papan, ban, dan bola terapi ada di satu ruangan.
                        Setiap sesi memakai alat yang sesuai program si kecil, dan Ayah &amp; Bunda bisa memantau dari
                        ruang tunggu lewat CCTV.
                    </p>
                    <a
                        href={waLink("Halo YAMET Palembang Dempo, saya ingin melihat ruang terapi dan bertanya soal programnya.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-ink mt-9 h-14 px-7 text-[1.1rem]"
                        data-testid="sensory-cta-whatsapp"
                    >
                        <WhatsAppIcon className="h-6 w-6" />
                        Konsultasi via WhatsApp
                    </a>
                </div>

                <figure className="relative -mx-4 sm:mx-auto sm:w-[78%] lg:col-span-7 lg:mx-0 lg:w-auto lg:justify-self-end">
                    <div className="relative mx-auto aspect-[2/3] w-full max-w-[640px] lg:h-[min(100svh,960px)] lg:w-auto lg:max-w-none">
                        <img
                            src="/galeri/dsc00076-1800.webp"
                            srcSet="/galeri/dsc00076-800.webp 800w, /galeri/dsc00076-1800.webp 1800w"
                            sizes="(min-width: 1024px) 640px, 100vw"
                            alt="Ruang sensori YAMET Dempo: seorang anak memanjat tangga tali sambil meraih cincin gantung, diawasi terapis di bawahnya. Di belakang tampak dinding panjat, palang dinding, dan bola terapi."
                            width="1200"
                            height="1800"
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                        <ul className="absolute inset-0" aria-label="Alat di ruang sensori">
                            {PINS.map((p, i) => (
                                <Pin key={p.label} {...p} i={i} />
                            ))}
                        </ul>
                    </div>
                </figure>
            </div>
        </section>
    );
}
