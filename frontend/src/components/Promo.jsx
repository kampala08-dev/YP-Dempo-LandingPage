import React, { useEffect, useState } from "react";
import axios from "axios";
import { Sticker } from "./Playful";

// Owner's announcements (25 Dec 2026; discount extended 30 Dec). Real deadlines in WIB; each card removes itself once its date has passed.
const PROMO_ENDS_AT = Date.parse("2027-01-04T00:00:00+07:00"); // through 3 January 2027
const ASSESSMENT_ENDS_AT = Date.parse("2027-01-09T00:00:00+07:00"); // through 8 January 2027
// The live number comes from the clinic's sheet through /api/quota. This one shows only when that gives no number.
const ASSESSMENT_SEATS_FALLBACK = 4;

const CARD = "relative rounded-[28px] border-[3px] border-yamet-ink p-5 lg:flex lg:items-center lg:justify-between lg:px-7";
const TITLE = "text-[1.9rem] font-bold leading-[1.02] tracking-[-0.03em]";

// The countdown as toy blocks, like the ones in the YAMET logo.
const BLOCKS = ["-rotate-6 bg-domain-kasar", "rotate-3 bg-domain-halus", "-rotate-3 bg-domain-sosial", "rotate-6 bg-domain-komunikasi"];

// Confetti around the 50% sticker: x and y in % of the sticker, tilt in degrees, shape and colour.
const STRIP = "h-2.5 w-5 rounded-[3px]";
const DOT = "h-3 w-3 rounded-full";
const CONFETTI = [
    [-28, 2, 35, `${STRIP} bg-white`],
    [-11, 19, -30, `${STRIP} bg-domain-kasar`],
    [2, -3, 0, `${DOT} bg-domain-sosial`],
    [88, -4, 0, `${DOT} bg-domain-halus`],
    [97, 11, 40, `${STRIP} bg-domain-kasar`],
    [101, 36, 0, `${DOT} bg-white`],
    [90, 91, 0, `${DOT} bg-domain-kasar`],
    [66, 102, 25, `${STRIP} bg-domain-halus`],
    [41, 101, 0, `${DOT} bg-sun`],
];

/** The discount in one line, for the form page: that is where "Klaim promo" leads. */
export function PromoNote() {
    if (Date.now() >= PROMO_ENDS_AT) return null;
    return (
        <p className="mt-7 flex items-center gap-4 rounded-[28px] border-[3px] border-yamet-ink bg-paper p-4 text-[1.1rem] font-semibold leading-snug" data-testid="promo-catatan">
            <Sticker domain="komunikasi" className="h-[4.5rem] w-[4.5rem] shrink-0 -rotate-6 text-[1.4rem] font-black leading-none tracking-[-0.04em] text-white">
                50%
            </Sticker>{" "}
            <span>
                Diskon uang pangkal untuk pendaftar sampai <span className="whitespace-nowrap">3 Januari 2027</span>
            </span>
        </p>
    );
}

export default function Promo() {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const [seats, setSeats] = useState(null); // null while waiting: the line stays hidden, so no number changes in front of the visitor
    useEffect(() => {
        axios
            .get(`${process.env.REACT_APP_BACKEND_URL ?? ""}/api/quota`, { timeout: 4000 })
            .then(({ data }) => setSeats(Number.isInteger(data?.left) ? data.left : ASSESSMENT_SEATS_FALLBACK))
            .catch(() => setSeats(ASSESSMENT_SEATS_FALLBACK));
    }, []);

    const left = Math.ceil((PROMO_ENDS_AT - now) / 1000);
    const showPromo = left > 0;
    const showAssessment = now < ASSESSMENT_ENDS_AT;
    if (!showPromo && !showAssessment) return null;

    const countdown = [
        ["Hari", Math.floor(left / 86400)],
        ["Jam", Math.floor(left / 3600) % 24],
        ["Menit", Math.floor(left / 60) % 60],
        ["Detik", left % 60],
    ];

    return (
        <div className="mx-auto mt-14 flex max-w-[440px] flex-col gap-4 text-left lg:max-w-none" data-testid="promo">
            {showPromo && (
                <div className={`${CARD} on-dark bg-yamet-ink text-paper`} data-testid="promo-diskon">
                    <div>
                        <h2 className={TITLE}>
                            Diskon <span className="block">uang pangkal</span>{" "}
                            <span className="absolute -top-10 right-2 h-[min(31vw,8rem)] w-[min(31vw,8rem)] lg:left-[15.5rem] lg:right-auto lg:h-36 lg:w-36">
                                {CONFETTI.map(([x, y, tilt, look]) => (
                                    <span
                                        key={`${x},${y}`}
                                        aria-hidden="true"
                                        className={`absolute animate-in zoom-in-50 delay-700 duration-700 ease-out fill-mode-backwards motion-reduce:animate-none ${look}`}
                                        style={{ left: `${x}%`, top: `${y}%`, transform: `rotate(${tilt}deg)`, "--tw-enter-translate-x": `${50 - x}px`, "--tw-enter-translate-y": `${50 - y}px` }}
                                    />
                                ))}
                                <Sticker domain="komunikasi" className="h-full w-full rotate-[10deg] text-[min(10.5vw,2.7rem)] font-black leading-none tracking-[-0.05em] text-white animate-in zoom-in-50 spin-in-[-40deg] delay-500 duration-700 [animation-timing-function:cubic-bezier(0.34,1.56,0.64,1)] fill-mode-backwards motion-reduce:animate-none lg:text-[3rem]">
                                    50%
                                </Sticker>
                            </span>
                        </h2>
                        <p className="mt-2 max-w-[24ch] text-[1.1rem] leading-snug">
                            untuk pendaftar sampai <span className="whitespace-nowrap">3 Januari 2027</span>
                        </p>
                    </div>
                    <div className="mt-6 lg:mt-0 lg:w-[19rem]">
                        {/* The date above says the same thing, so screen readers skip the ticking digits. */}
                        <div aria-hidden="true" className="grid grid-cols-4 gap-2.5 text-center" data-testid="promo-countdown">
                            {countdown.map(([label, value], i) => (
                                <div key={label}>
                                    <span className={`grid h-[4.25rem] place-items-center rounded-[18px] text-[2.1rem] font-black leading-none tabular-nums text-white shadow-[inset_0_-6px_0_rgba(25,21,12,0.28)] ${BLOCKS[i]}`}>
                                        {String(value).padStart(2, "0")}
                                    </span>
                                    <span className="mt-2 block text-[0.95rem]">{label}</span>
                                </div>
                            ))}
                        </div>
                        <a href="/formulir/" className="pill pill-sun mt-5 h-14 w-full text-[1.15rem]" data-testid="promo-klaim">
                            Klaim promo
                        </a>
                    </div>
                </div>
            )}

            {showAssessment && (
                <div className={`${CARD} bg-paper`} data-testid="promo-asesmen">
                    <div>
                        <h2 className={TITLE}>Asesmen Tumbuh Kembang Anak</h2>
                        <p className="mt-2 text-[1.1rem]">7–8 Januari 2027</p>
                    </div>
                    <p className={`mt-4 flex min-h-[4.5rem] items-center gap-3 text-[1.15rem] font-semibold lg:mt-0 ${seats === null ? "invisible" : ""}`}>
                        {seats === 0 ? (
                            "Kuota sudah penuh"
                        ) : (
                            <>
                                Sisa kuota hanya{" "}
                                <Sticker domain="komunikasi" className="h-[4.5rem] w-[4.5rem] shrink-0 -rotate-6 text-[2rem] font-black leading-none text-white">
                                    {seats}
                                </Sticker>
                            </>
                        )}
                    </p>
                </div>
            )}
        </div>
    );
}
