import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AGE_GROUPS, ageWaMessage } from "../data/ages";
import { DOMAINS, DOMAIN_ORDER } from "../data/domains";
import { waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";
import { CloudDivider } from "./Playful";

const EASE = [0.16, 1, 0.3, 1];

// The ruler laid on its side: the same age tags, the same tick language.
function AgeTabs({ active, onSelect }) {
    const refs = useRef({});
    const ids = AGE_GROUPS.map((g) => g.id);
    const railRef = useRef(null);

    // Keep the selected tab centred in the rail (it scrolls sideways on phones).
    useEffect(() => {
        const tab = refs.current[active];
        const rail = railRef.current;
        if (!tab || !rail) return;
        rail.scrollTo({ left: tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    }, [active]);

    const onKey = (e) => {
        const i = ids.indexOf(active);
        let next = null;
        if (e.key === "ArrowRight") next = ids[(i + 1) % ids.length];
        if (e.key === "ArrowLeft") next = ids[(i - 1 + ids.length) % ids.length];
        if (e.key === "Home") next = ids[0];
        if (e.key === "End") next = ids[ids.length - 1];
        if (next) {
            e.preventDefault();
            onSelect(next);
            refs.current[next]?.focus();
        }
    };

    return (
        <div id="pilih-usia" className="relative scroll-mt-24 lg:scroll-mt-28">
            <div ref={railRef} className="rail -mx-4 -mt-2 scroll-px-4 overflow-x-auto px-4 pb-5 pt-2 sm:-mx-2 sm:px-2">
                <div role="tablist" aria-label="Usia anak" className="flex min-w-max gap-2.5" onKeyDown={onKey}>
                    {AGE_GROUPS.map((g) => (
                        <button
                            key={g.id}
                            ref={(el) => (refs.current[g.id] = el)}
                            role="tab"
                            id={`tab-${g.id}`}
                            aria-selected={g.id === active}
                            aria-controls={`panel-${g.id}`}
                            tabIndex={g.id === active ? 0 : -1}
                            onClick={() => onSelect(g.id)}
                            className="age-tag min-h-[44px] scroll-mx-4 px-5 py-2.5 text-[1.02rem] [&[aria-selected=true]]:bg-sun"
                            data-testid={`growth-tab-${g.id}`}
                        >
                            {g.label}
                        </button>
                    ))}
                </div>
            </div>
            {/* horizontal scale under the tabs */}
            <div
                aria-hidden="true"
                className="h-4 border-t-[3px] border-yamet-ink"
                style={{
                    backgroundImage: "repeating-linear-gradient(to right, #19150C 0 2px, transparent 2px 18px)",
                    backgroundSize: "100% 55%",
                    backgroundRepeat: "no-repeat",
                }}
            />
        </div>
    );
}

function Stage({ stage }) {
    return (
        <article className="min-w-0">
            <h3 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.03em]">{stage.ageLabel}</h3>
            <p className="mt-3 max-w-[38ch] text-[1.15rem] leading-snug text-ink-soft">{stage.intro}</p>
            <dl className="mt-7 divide-y divide-yamet-ink/[0.12] border-y border-yamet-ink/[0.12]">
                {stage.cats.map((c) => (
                    <div key={c.key} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[10rem_1fr]">
                        <dt className="flex items-start gap-2.5 text-[0.98rem] font-semibold text-yamet-ink">
                            <span aria-hidden="true" className={`mt-[0.3em] h-3 w-3 shrink-0 rounded-full ring-2 ring-yamet-ink ${DOMAINS[c.key]?.dot || "bg-white"}`} />
                            {c.title}
                        </dt>
                        <dd className="text-[1.02rem] leading-snug text-ink-soft">{c.points.join(" · ")}</dd>
                    </div>
                ))}
            </dl>
            {stage.stimulasi.length > 0 && (
                <div className="mt-6">
                    <h4 className="text-[1rem] font-bold">Stimulasi di rumah</h4>
                    <ul className="mt-2.5 space-y-1.5">
                        {stage.stimulasi.map((s) => (
                            <li key={s} className="flex gap-3 text-[1.02rem] leading-snug text-ink-soft">
                                <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-yamet-ink" />
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </article>
    );
}

export default function GrowthJourney({ activeAge, onSelectAge }) {
    const reduce = useReducedMotion();
    const group = AGE_GROUPS.find((g) => g.id === activeAge) || AGE_GROUPS[0];

    return (
        <section id="tumbuh-kembang" data-testid="growth-section" className="relative bg-paper pb-28 sm:pb-36 lg:pb-48">
            <div className="wrap">
                <div className="grid gap-8 pt-10 sm:pt-12 lg:grid-cols-12 lg:items-end lg:pt-14">
                    <h2 className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] lg:col-span-8">
                        Tahap tumbuh kembang, usia demi usia.{" "}
                        <span className="tone-muted-sun">Kalau ada yang belum muncul, tanyakan ke tim kami.</span>
                    </h2>
                </div>

                <div className="mt-12 lg:mt-16">
                    <AgeTabs active={group.id} onSelect={(id) => onSelectAge(id)} />
                </div>

                {/* The reading board: cream paper on the yellow wall */}
                <div className="mt-10 rounded-[28px] border-[3px] border-yamet-ink bg-white px-5 py-8 sm:px-10 sm:py-10 lg:mt-12 lg:px-14 lg:py-14" data-testid="growth-board">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={group.id}
                        id={`panel-${group.id}`}
                        role="tabpanel"
                        aria-labelledby={`tab-${group.id}`}
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="grid gap-14 md:grid-cols-2 md:gap-12 lg:gap-20"
                    >
                        {group.stageData.map((s) => (
                            <Stage key={s.id} stage={s} />
                        ))}
                    </motion.div>
                </AnimatePresence>

                <div className="mt-12 border-t border-yamet-ink/[0.14] pt-7" data-testid="growth-related-therapies">
                    <h4 className="text-[1rem] font-bold">Ada yang belum muncul? Terapi yang biasanya membantu:</h4>
                    <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {DOMAIN_ORDER.map((k) => (
                            <li key={k}>
                                <a
                                    href={`#layanan-${DOMAINS[k].serviceId}`}
                                    className="group inline-flex items-center gap-2.5 rounded-full text-[1.02rem]"
                                >
                                    <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-yamet-ink ${DOMAINS[k].dot}`} />
                                    <span className="text-ink-soft">{DOMAINS[k].label}</span>
                                    <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-soft" />
                                    <span className="font-semibold underline decoration-yamet-ink/25 decoration-2 underline-offset-4 transition-colors group-hover:decoration-yamet-ink">
                                        {DOMAINS[k].therapy}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-10 flex flex-col gap-5 border-t-[3px] border-yamet-ink pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[46ch] text-[1rem] text-ink-soft">
                        Disarikan dari Denver II. Panduan edukatif, bukan diagnosis. Setiap anak tumbuh dengan kecepatannya sendiri.
                    </p>
                    <a
                        href={waLink(ageWaMessage(group))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-ink h-14 shrink-0 px-7 text-[1.1rem]"
                        data-testid="growth-cta-whatsapp"
                    >
                        <WhatsAppIcon className="h-6 w-6" />
                        Tanya soal usia {group.long}
                    </a>
                </div>
                </div>
            </div>
            <CloudDivider fill="#F4C20D" puff />
        </section>
    );
}
