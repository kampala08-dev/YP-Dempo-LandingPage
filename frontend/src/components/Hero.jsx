import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AGE_GROUPS } from "../data/ages";
import { waLink, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_URL } from "../data/site";
import { WhatsAppIcon, StarIcon } from "./Icons";

const EASE = [0.16, 1, 0.3, 1];

/**
 * The age ruler: a measured vertical scale beside the real child.
 * Oldest checkpoint at the top, youngest at the bottom (height grows with age).
 * Each tag is a button: it selects the age and takes the parent to its milestones.
 */
function AgeRuler({ active, onSelect }) {
    const reduce = useReducedMotion();
    const groups = [...AGE_GROUPS].reverse();

    return (
        <div className="relative flex h-full" data-testid="hero-age-ruler">
            {/* Double-headed dimension arrow with dashed caps */}
            <div aria-hidden="true" className="relative mr-3 w-3 sm:mr-4">
                <span className="absolute -left-6 top-0 w-12 border-t-2 border-dashed border-yamet-ink/70" />
                <span className="absolute -left-6 bottom-0 w-12 border-t-2 border-dashed border-yamet-ink/70" />
                <motion.span
                    className="absolute bottom-1 left-1/2 top-1 w-[2px] -translate-x-1/2 origin-bottom bg-yamet-ink"
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
                />
                <svg className="absolute -top-0.5 left-1/2 h-3 w-3 -translate-x-1/2" viewBox="0 0 12 12">
                    <path d="M6 0 12 10H0Z" fill="currentColor" className="text-yamet-ink" />
                </svg>
                <svg className="absolute -bottom-0.5 left-1/2 h-3 w-3 -translate-x-1/2" viewBox="0 0 12 12">
                    <path d="M6 12 0 2h12Z" fill="currentColor" className="text-yamet-ink" />
                </svg>
            </div>

            {/* The scale: a rule with minor ticks, a major tick per checkpoint */}
            <div className="relative flex-1">
                <motion.div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-5 origin-bottom border-l-[3px] border-yamet-ink sm:w-6"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(to top, #19150C 0 2px, transparent 2px 16px)",
                        backgroundSize: "55% 100%",
                        backgroundRepeat: "no-repeat",
                    }}
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
                />
                <ul className="relative flex h-full flex-col justify-between py-[6%]" aria-label="Pilih usia anak">
                    {groups.map((g, i) => {
                        const isActive = g.id === active;
                        return (
                            <motion.li
                                key={g.id}
                                className="flex items-center"
                                initial={reduce ? false : { opacity: 0, x: 12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, ease: EASE, delay: 0.55 + (groups.length - 1 - i) * 0.08 }}
                            >
                                {/* major tick + connector + dot */}
                                <span aria-hidden="true" className="h-[3px] w-6 bg-yamet-ink sm:w-9" />
                                <span aria-hidden="true" className="h-[2px] w-3 bg-yamet-ink/70 sm:w-6" />
                                <span aria-hidden="true" className="-ml-1 mr-2 h-2.5 w-2.5 rounded-full bg-yamet-ink sm:mr-3" />
                                <button
                                    type="button"
                                    className="age-tag px-3 py-1.5 text-[0.82rem] sm:px-4 sm:py-2 sm:text-[0.95rem] lg:text-[1.02rem]"
                                    aria-pressed={isActive}
                                    onClick={() => onSelect(g.id, { scroll: true })}
                                    data-testid={`hero-age-${g.id}`}
                                >
                                    {g.label}
                                    <span className="sr-only">: lihat tahap tumbuh kembangnya</span>
                                </button>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export default function Hero({ activeAge, onSelectAge }) {
    const reduce = useReducedMotion();
    const rise = (delay) =>
        reduce
            ? {}
            : {
                  initial: { opacity: 0, y: 22 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, ease: EASE, delay },
              };

    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative overflow-hidden bg-sun pt-[76px] lg:pt-[92px]"
        >
            <div className="wrap relative pb-12 pt-6 lg:flex lg:min-h-[min(calc(100svh-92px),860px)] lg:items-center lg:py-12">
                {/* Copy: left half; the headline may reach just past it, as in the comp */}
                <div className="relative z-20 lg:w-[54%]">
                    <motion.h1
                        {...rise(0)}
                        data-testid="hero-headline"
                        className="max-w-[11ch] text-[clamp(3rem,6.3vw,6.1rem)] font-bold leading-[0.98] tracking-[-0.035em] text-yamet-ink"
                    >
                        Si kecil sudah sampai mana?
                    </motion.h1>

                    <motion.p
                        {...rise(0.08)}
                        data-testid="hero-subheadline"
                        className="mt-6 max-w-[18ch] text-[clamp(1.5rem,2.7vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-brown"
                    >
                        Kenali tahap tumbuh kembangnya, lalu tanya tim kami.
                    </motion.p>

                    <motion.div {...rise(0.16)} className="mt-9 flex flex-col items-start gap-5">
                        <a
                            href={waLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="hero-cta-whatsapp"
                            className="pill pill-ink h-[3.75rem] px-8 text-[1.2rem] sm:h-16 sm:px-9 sm:text-[1.3rem]"
                        >
                            <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
                            Tanya via WhatsApp
                        </a>
                        <a
                            href={GOOGLE_REVIEW_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2.5 rounded-full text-[1.15rem] font-semibold text-yamet-ink"
                            data-testid="hero-rating"
                        >
                            <StarIcon className="h-6 w-6" />
                            <span className="tabular-nums">{GOOGLE_RATING}</span>
                            <span aria-hidden="true">·</span>
                            <span className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 transition-colors group-hover:decoration-yamet-ink">
                                {GOOGLE_REVIEW_COUNT} ulasan Google
                            </span>
                        </a>
                        <p className="max-w-[34ch] text-[1.05rem] font-medium leading-snug text-brown" data-testid="hero-identity">
                            YAMET Child Development Center: pusat tumbuh kembang dan terapi anak di Palembang Dempo.
                        </p>
                    </motion.div>
                </div>

                {/* Child + ruler: the right part of the wall, from the comp's 46% line to the edge */}
                <div className="relative mt-10 lg:absolute lg:bottom-[5%] lg:left-[45%] lg:right-10 lg:top-[4%] lg:mt-0">
                    <div className="relative mx-auto flex h-[420px] max-w-[560px] items-end sm:h-[540px] lg:h-full lg:max-w-none">
                        <motion.img
                            src="/hero/anak-terapis.webp"
                            alt="Seorang anak melompat di atas ban sambil digandeng terapis YAMET di ruang terapi."
                            width="690"
                            height="850"
                            fetchPriority="high"
                            className="relative z-10 h-[80%] w-auto min-w-0 max-w-[64%] shrink select-none object-contain object-bottom lg:h-[84%] lg:max-w-[70%]"
                            draggable="false"
                            initial={reduce ? false : { opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                        />
                        <div className="relative ml-1 h-full w-[150px] shrink-0 pb-6 pt-1 sm:ml-3 sm:w-[190px] lg:w-[210px]">
                            <AgeRuler active={activeAge} onSelect={onSelectAge} />
                        </div>
                    </div>
                    <p className="mt-2 text-right text-[0.95rem] italic text-brown lg:absolute lg:-bottom-6 lg:right-0 lg:mt-0" data-testid="hero-disclaimer">
                        Ketuk usia si kecil. Panduan edukatif, bukan diagnosis.
                    </p>
                </div>
            </div>
        </section>
    );
}
