import React from "react";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "../data/site";
import { Sticker } from "./Playful";

const ITEMS = [
    ["Ruang sensori lengkap", "komunikasi"],
    ["Program untuk setiap anak", "kasar"],
    [`${GOOGLE_RATING} dari ${GOOGLE_REVIEW_COUNT} ulasan Google`, "sosial"],
    ["Usia 0–15 tahun", "halus"],
];

function Row({ className = "" }) {
    return (
        <div className={`marquee-track flex w-max items-center ${className}`}>
            {[0, 1, 2].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center">
                    {ITEMS.map(([text, domain]) => (
                        <li key={text} className="flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10">
                            <span className="whitespace-nowrap text-[1.7rem] font-black uppercase tracking-[-0.01em] sm:text-[2.6rem]">{text}</span>
                            <Sticker domain={domain} className="h-10 w-10 sm:h-14 sm:w-14" />
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    );
}

// Two crossing ribbons of running text. Decorative: every fact here is stated elsewhere on the page.
export default function Marquee() {
    return (
        <div aria-hidden="true" className="relative overflow-hidden bg-sun py-12 sm:py-16" data-testid="marquee">
            <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[4deg] bg-domain-komunikasi py-3 text-yamet-ink sm:py-4">
                <Row className="marquee-reverse" />
            </div>
            <div className="relative bg-paper py-3 text-yamet-ink sm:py-4">
                <Row />
            </div>
        </div>
    );
}
