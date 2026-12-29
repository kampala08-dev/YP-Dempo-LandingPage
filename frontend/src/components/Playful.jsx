import React from "react";
import { Activity, ArrowUpRight, Hand, MessageCircle, Smile } from "lucide-react";

// Shared playful pieces: scalloped stickers, the cloud divider, the arrow badge
// and hand-drawn arrows. Shapes are generated here so they stay crisp at any size.

const scallop = (() => {
    const pts = [];
    for (let i = 0; i <= 144; i++) {
        const t = (i / 144) * Math.PI * 2;
        const r = 44 * (1 + 0.085 * Math.cos(12 * t));
        pts.push(`${(50 + r * Math.cos(t)).toFixed(2)},${(50 + r * Math.sin(t)).toFixed(2)}`);
    }
    return `M${pts.join("L")}Z`;
})();

const ICONS = { komunikasi: MessageCircle, halus: Hand, kasar: Activity, sosial: Smile };
const FILLS = { komunikasi: "#C9341A", halus: "#24761F", kasar: "#1F6BB3", sosial: "#6E44B5" };

/** A scalloped sticker in a development-domain colour. Decorative with that domain's icon; with children (a number, say) it is content. */
export function Sticker({ domain, className = "", style, children }) {
    const Icon = ICONS[domain];
    return (
        <span aria-hidden={children == null ? "true" : undefined} className={`pointer-events-none inline-grid place-items-center ${/\babsolute\b/.test(className) ? "" : "relative"} ${className}`} style={style}>
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <path d={scallop} fill={FILLS[domain]} />
            </svg>
            {children == null ? <Icon className="relative h-[46%] w-[46%] text-white" strokeWidth={2.4} /> : <span className="relative">{children}</span>}
        </span>
    );
}

const cloud = (() => {
    const W = 1440;
    const n = 11;
    const base = (x) => 92 - 62 * Math.sin((Math.PI * x) / W);
    let d = `M0 121V${base(0).toFixed(1)}`;
    for (let i = 0; i < n; i++) {
        const x1 = ((i + 1) * W) / n;
        const xm = ((i + 0.5) * W) / n;
        d += `Q${xm.toFixed(1)} ${(base(xm) - 44).toFixed(1)} ${x1.toFixed(1)} ${base(x1).toFixed(1)}`;
    }
    return `${d}V121Z`;
})();

/** Scalloped cloud that carries the next section's colour up into this one (a `relative` section). `puff` lets it swell as it scrolls in. */
export function CloudDivider({ fill = "#FFF7E6", puff = false }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 block h-[64px] w-full sm:h-[96px] lg:h-[118px] ${puff ? "puff" : ""}`}
        >
            <path d={cloud} fill={fill} />
        </svg>
    );
}

/** The round arrow at the end of a pill button. */
export function ArrowBadge({ className = "bg-sun text-yamet-ink" }) {
    return (
        <span aria-hidden="true" className={`arrow-badge grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full ${className}`}>
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.6} />
        </span>
    );
}

/** Hand-drawn arrows. `loop` curls once before pointing right; `swoop` arcs to the left. */
export function Doodle({ kind = "loop", className = "" }) {
    const d =
        kind === "loop"
            ? "M4 30c22 8 44 2 50-12 5-12-8-18-14-8-7 12 8 26 34 22 20-3 38-12 50-22m-18-2 18 2-6 17"
            : "M118 44C96 16 60 6 14 20m18-16L13 20l20 10";
    return (
        <svg aria-hidden="true" viewBox="0 0 132 52" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} />
        </svg>
    );
}
