import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AGE_GROUPS } from "../data/ages";
import { waLink, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_URL } from "../data/site";
import { WhatsAppIcon, StarIcon } from "./Icons";
import { ArrowBadge, CloudDivider, Doodle, Sticker } from "./Playful";

const EASE = [0.16, 1, 0.3, 1];

// Where the mouse is inside the hero, from -1 to 1. The stickers read it in index.css (.follow).
function trackPointer(e) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((2 * (e.clientX - box.left)) / box.width - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", ((2 * (e.clientY - box.top)) / box.height - 1).toFixed(3));
}

/** Age chooser: six tags; each selects the age and jumps to its milestones. */
function AgePicker({ active, onSelect }) {
    const groups = [...AGE_GROUPS].reverse();
    return (
        <div data-testid="hero-age-picker">
            <p id="pilih-usia-label" className="text-[1.15rem] font-semibold leading-tight text-yamet-ink">
                Pilih usia si kecil
            </p>
            <ul className="mt-3 grid grid-cols-3 gap-2 lg:grid-cols-2 lg:gap-2.5" aria-labelledby="pilih-usia-label">
                {groups.map((g) => (
                    <li key={g.id}>
                        <button
                            type="button"
                            className="age-tag min-h-[44px] w-full justify-center px-2 text-[0.92rem] sm:text-[1rem]"
                            aria-pressed={g.id === active}
                            onClick={() => onSelect(g.id, { scroll: true })}
                            data-testid={`hero-age-${g.id}`}
                        >
                            {g.label}
                            <span className="sr-only">: lihat tahap tumbuh kembangnya</span>
                        </button>
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-[0.95rem] italic text-brown" data-testid="hero-disclaimer">
                Panduan edukatif, bukan diagnosis.
            </p>
        </div>
    );
}

export default function Hero({ activeAge, onSelectAge }) {
    const reduce = useReducedMotion();
    const enter = (delay, from = { opacity: 0, y: 22 }) =>
        reduce ? {} : { initial: from, animate: { opacity: 1, y: 0, scale: 1, rotate: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

    return (
        <section id="top" data-testid="hero-section" onPointerMove={trackPointer} className="relative isolate overflow-hidden bg-sun pt-[76px] lg:pt-[92px]">
            <div className="wrap relative pb-24 sm:pb-32 lg:h-[min(calc(100svh-92px),820px)] lg:min-h-[700px] lg:pb-0">
                {/* The name, big and tilted, behind everything */}
                <div aria-hidden="true" className="relative select-none pt-7 lg:absolute lg:inset-x-0 lg:top-[5%] lg:pt-0">
                    {/* the tilt lives on the wrapper: the entrance animation owns the inner transform */}
                    <div className="drift -rotate-[5deg] [--drift:13vh]">
                        <motion.p
                            {...enter(0, { opacity: 0, y: 40 })}
                            className="text-center text-[27vw] font-black leading-[0.82] tracking-[-0.045em] text-white lg:text-[min(23.5vw,21.5rem)]"
                        >
                            YAMET
                        </motion.p>
                    </div>
                    <Sticker domain="komunikasi" className="drift follow absolute left-[6%] top-[-6%] h-[17vw] w-[17vw] -rotate-12 [--drift:20vh] [--reach:22px] [--spin:-70deg] lg:left-[14%] lg:top-[-12%] lg:h-28 lg:w-28" />
                    <Sticker domain="kasar" className="drift follow absolute right-[3%] top-[2%] h-[15vw] w-[15vw] rotate-12 [--drift:7vh] [--reach:-16px] [--spin:80deg] lg:right-[11%] lg:top-[-4%] lg:h-24 lg:w-24" />
                    <Sticker domain="sosial" className="drift follow absolute left-[82%] top-[78%] z-20 h-[14vw] w-[14vw] rotate-6 [--drift:-6vh] [--reach:30px] [--spin:50deg] lg:left-[72%] lg:top-[70%] lg:h-[5.5rem] lg:w-[5.5rem]" />
                </div>

                {/* Real photo, standing in front of the name */}
                <div className="relative -mt-[9vw] flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[52%] xl:h-[64%]">
                    <div className="relative aspect-[1153/1000] w-full max-w-[400px] sm:max-w-[500px] lg:h-full lg:w-auto lg:max-w-none">
                        {/* The same photo with its room, faint, behind the name (-z-10; the section is `isolate`).
                            Position = where the cut-out sits in the full frame (grading-tools/latar_hero.py prints it) */}
                        <motion.div
                            {...enter(0.15, { opacity: 0, y: 36 })}
                            aria-hidden="true"
                            className="drift pointer-events-none absolute left-[-21.77%] top-[-30%] -z-10 w-[136.24%] select-none [--drift:5vh]"
                        >
                            <img src="/hero/latar-ruang.webp" alt="" width="938" height="776" decoding="async" draggable="false" className="block w-full opacity-20" />
                        </motion.div>
                        <motion.img
                            {...enter(0.15, { opacity: 0, y: 36 })}
                            src="/hero/anak-terapis.webp"
                            alt="Terapis YAMET memperlihatkan mainan menara cincin warna-warni kepada seorang anak yang duduk di papan goyang."
                            width="1153"
                            height="1000"
                            fetchPriority="high"
                            draggable="false"
                            className="relative z-10 block h-full w-full select-none"
                        />
                    </div>
                </div>

                {/* What this is and what to do */}
                <motion.div {...enter(0.25)} className="relative z-30 mt-6 lg:absolute lg:bottom-[11%] lg:left-10 lg:mt-0 lg:w-[330px]">
                    <h1 data-testid="hero-headline" className="text-[2.1rem] font-bold leading-[1.02] tracking-[-0.03em] text-yamet-ink lg:text-[2.35rem]">
                        Si kecil sudah sampai mana?
                    </h1>
                    <p data-testid="hero-subheadline" className="mt-3 text-[1.1rem] leading-snug text-yamet-ink">
                        YAMET Child Development Center, pusat tumbuh kembang dan terapi anak di Palembang Dempo. Kenali
                        tahap usianya, lalu tanya tim kami.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
                        <a
                            href={waLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="hero-cta-whatsapp"
                            className="pill pill-ink h-14 pl-6 pr-3 text-[1.1rem]"
                        >
                            <WhatsAppIcon className="h-6 w-6" />
                            Tanya via WhatsApp
                            <ArrowBadge />
                        </a>
                        <Doodle kind="loop" className="hidden h-12 w-32 text-yamet-ink lg:block" />
                    </div>
                    <a
                        href={GOOGLE_REVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-5 inline-flex items-center gap-2.5 rounded-full text-[1.08rem] font-semibold text-yamet-ink"
                        data-testid="hero-rating"
                    >
                        <StarIcon className="h-5 w-5" />
                        <span className="tabular-nums">{GOOGLE_RATING}</span>
                        <span aria-hidden="true">·</span>
                        <span className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 transition-colors group-hover:decoration-yamet-ink">
                            {GOOGLE_REVIEW_COUNT} ulasan Google
                        </span>
                    </a>
                </motion.div>

                {/* Choose the age */}
                <motion.div {...enter(0.35)} className="relative z-30 mt-10 lg:absolute lg:bottom-[19%] lg:right-10 lg:mt-0 lg:w-[270px]">
                    <Doodle kind="swoop" className="absolute -left-[8.5rem] top-0 hidden h-12 w-32 text-yamet-ink xl:block" />
                    <AgePicker active={activeAge} onSelect={onSelectAge} />
                </motion.div>
            </div>

            {/* The next section rises into the hero as a cloud, in front of the photo's feet */}
            <CloudDivider />
        </section>
    );
}
