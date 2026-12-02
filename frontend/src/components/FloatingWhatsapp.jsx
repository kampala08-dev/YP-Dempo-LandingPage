import React, { useEffect, useState } from "react";
import { waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";

// Appears once the hero's own call to action has scrolled away.
export default function FloatingWhatsapp() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp YAMET Palembang Dempo"
            data-testid="floating-whatsapp"
            tabIndex={show ? 0 : -1}
            className={`pill pill-ink fixed bottom-4 right-4 z-40 h-14 border-2 border-sun px-5 text-[1.05rem] transition-[opacity,transform] duration-300 focus-visible:shadow-[0_0_0_3px_#FFF7E6,0_0_0_6px_#19150C] focus-visible:outline-none sm:bottom-6 sm:right-6 ${
                show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
            }`}
        >
            <WhatsAppIcon className="h-6 w-6" />
            <span className="hidden sm:inline">Chat WhatsApp</span>
        </a>
    );
}
