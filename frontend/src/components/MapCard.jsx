import React from "react";
import { ArrowUpRight } from "lucide-react";
import { MAPS_EMBED_URL, MAPS_LINK } from "../data/site";

// Google Maps card under the form, shared by the home page and the registration page.
export default function MapCard() {
    return (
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
    );
}
