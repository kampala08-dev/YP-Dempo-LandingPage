import React from "react";
import { ADDRESS_SHORT, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_LINKS, OPENING_HOURS, WHATSAPP_DISPLAY, waLink } from "../data/site";

const GUIDES = [
    { label: "Klinik tumbuh kembang anak di Palembang", href: "/klinik-tumbuh-kembang-anak-palembang/" },
    { label: "Terapi wicara untuk speech delay", href: "/terapi-wicara-speech-delay-palembang/" },
    { label: "Terapi untuk anak autisme (ASD)", href: "/terapi-autisme-asd-palembang/" },
    { label: "Terapi untuk anak ADHD", href: "/terapi-adhd-anak-palembang/" },
    { label: "Terapi sensori integrasi", href: "/terapi-sensori-integrasi-palembang/" },
    { label: "Tanda tumbuh kembang per usia", href: "/tahapan-tumbuh-kembang-anak-per-usia/" },
    { label: "Kapan anak perlu ke dokter dulu?", href: "/kapan-anak-perlu-ke-dokter/" },
];

const link = "text-white/80 underline decoration-white/0 decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60";

export default function Footer({ base = "", waMessage, waHref = waLink(waMessage), waLabel = `WhatsApp ${WHATSAPP_DISPLAY}` }) {
    const year = new Date().getFullYear();
    return (
        <footer data-testid="footer" className="sheet on-dark overflow-hidden bg-yamet-ink text-white">
            <div className="wrap grid gap-12 pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-12 lg:pt-28">
                <div className="lg:col-span-4">
                    <p className="text-[1.45rem] font-bold leading-tight tracking-[-0.02em]">YAMET Child Development Center</p>
                    <p className="text-[1.45rem] font-bold leading-tight tracking-[-0.02em] text-sun">Palembang Dempo</p>
                    <p className="mt-4 max-w-[34ch] text-[1.02rem] leading-relaxed text-white/70">
                        Pusat tumbuh kembang dan terapi anak usia 0–15 tahun di {ADDRESS_SHORT}.
                    </p>
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="pill pill-sun mt-7 min-h-12 px-6 py-2 text-[1.02rem]">
                        {waLabel}
                    </a>
                </div>

                <nav aria-label="Bagian halaman" className="lg:col-span-2">
                    <h2 className="text-[1rem] font-semibold text-white/55">Halaman</h2>
                    <ul className="mt-4 space-y-2.5 text-[1.02rem]">
                        {NAV_LINKS.map((l) => (
                            <li key={l.href}>
                                <a href={`${base}${l.href}`} className={link}>{l.label}</a>
                            </li>
                        ))}
                        <li>
                            <a href="/pendaftaran/" className={link}>Pendaftaran</a>
                        </li>
                        <li>
                            <a href="/karir/" className={link}>Karir</a>
                        </li>
                    </ul>
                </nav>

                <nav aria-label="Panduan orang tua" className="lg:col-span-3">
                    <h2 className="text-[1rem] font-semibold text-white/55">Panduan orang tua</h2>
                    <ul className="mt-4 space-y-2.5 text-[1.02rem]">
                        {GUIDES.map((g) => (
                            <li key={g.href}>
                                <a href={g.href} className={link}>{g.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="lg:col-span-3">
                    <h2 className="text-[1rem] font-semibold text-white/55">Jam buka</h2>
                    <ul className="mt-4 space-y-2 text-[1.02rem]">
                        {OPENING_HOURS.map((h) => (
                            <li key={h.day} className="flex justify-between gap-4 text-white/80">
                                <span>{h.day}</span>
                                <span className="tabular-nums">{h.hours}</span>
                            </li>
                        ))}
                    </ul>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-block text-[1.02rem] ${link}`}>
                        Instagram {INSTAGRAM_HANDLE}
                    </a>
                </div>
            </div>

            <div className="wrap">
                <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-[0.95rem] text-white/55 sm:flex-row sm:justify-between">
                    <p>© {year} YAMET Palembang Dempo</p>
                    <a href="/privasi/" className={`-my-1 self-start py-1 ${link}`}>Kebijakan privasi</a>
                    <p>Informasi di situs ini bersifat edukatif, bukan pengganti pemeriksaan dokter.</p>
                </div>
            </div>

            {/* The closing wordmark, cropped by the page edge */}
            <p
                aria-hidden="true"
                className="pointer-events-none -mb-[0.18em] select-none whitespace-nowrap text-center text-[12.4vw] font-bold leading-[0.82] tracking-[-0.05em] text-sun"
            >
                Tumbuh bersama
            </p>
        </footer>
    );
}
