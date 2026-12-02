import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
    ADDRESS,
    OPENING_HOURS,
    INSTAGRAM_HANDLE,
    INSTAGRAM_URL,
    MAPS_EMBED_URL,
    MAPS_LINK,
    WHATSAPP_DISPLAY,
    waLink,
} from "../data/site";
import { WhatsAppIcon } from "./Icons";
import LeadForm from "./LeadForm";

export default function Contact() {
    return (
        <section id="kontak" data-testid="contact-section" className="bg-sun py-20 sm:py-24 lg:py-32">
            <div className="wrap">
                <h2 className="max-w-[18ch] text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    Mau tanya dulu?{" "}
                    <span className="tone-muted-sun">Chat tim kami, atau tinggalkan nomor.</span>
                </h2>

                <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
                    {/* Direct line + facts */}
                    <div className="lg:col-span-5">
                        <a
                            href={waLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pill pill-ink h-16 w-full px-8 text-[1.25rem] sm:w-auto"
                            data-testid="contact-whatsapp"
                        >
                            <WhatsAppIcon className="h-7 w-7" />
                            Chat {WHATSAPP_DISPLAY}
                        </a>
                        <p className="mt-3 text-[1rem] text-yamet-ink">Dibalas admin kami di jam buka.</p>

                        <dl className="mt-10 divide-y divide-yamet-ink/15 border-y border-yamet-ink/15 text-[1.08rem]">
                            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                                <dt className="font-semibold">Alamat</dt>
                                <dd>
                                    <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink" data-testid="contact-address">
                                        {ADDRESS}
                                    </a>
                                </dd>
                            </div>
                            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                                <dt className="font-semibold">Jam buka</dt>
                                <dd>
                                    <ul className="space-y-1" data-testid="contact-hours">
                                        {OPENING_HOURS.map((h) => (
                                            <li key={h.day} className="flex justify-between gap-4">
                                                <span>{h.day}</span>
                                                <span className={`tabular-nums ${h.closed ? "text-brown" : ""}`}>{h.hours}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                            <div className="grid grid-cols-[7rem_1fr] gap-4 py-5">
                                <dt className="font-semibold">Instagram</dt>
                                <dd>
                                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink">
                                        {INSTAGRAM_HANDLE}
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <LeadForm className="lg:col-span-7" />
                </div>

                <div className="mt-16 overflow-hidden rounded-[28px] border-[3px] border-yamet-ink bg-paper lg:mt-20">
                    <iframe
                        title="Peta lokasi YAMET Palembang Dempo"
                        src={MAPS_EMBED_URL}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="block h-[320px] w-full sm:h-[420px]"
                        data-testid="contact-map"
                    />
                    <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 border-t-[3px] border-yamet-ink px-6 py-4 text-[1.05rem] font-semibold hover:bg-sun">
                        Buka di Google Maps
                        <ArrowUpRight className="h-5 w-5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
