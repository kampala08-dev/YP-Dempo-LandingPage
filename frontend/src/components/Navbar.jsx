import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";

export default function Navbar({ links = NAV_LINKS, homeHref = "#top", waMessage, waHref = waLink(waMessage), waLabel = "Konsultasi via WhatsApp" }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const toggleRef = useRef(null);
    const closeRef = useRef(null);
    const menuRef = useRef(null);
    const wasOpen = useRef(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        // Focus moves into the menu on open and back to the toggle on close; Tab stays inside.
        // (after the menu has become visible: a hidden element cannot take focus)
        const t = open ? setTimeout(() => closeRef.current?.focus(), 60) : null;
        if (!open && wasOpen.current) toggleRef.current?.focus();
        wasOpen.current = open;
        const onKey = (e) => {
            if (!open) return;
            if (e.key === "Escape") setOpen(false);
            if (e.key === "Tab" && menuRef.current) {
                const items = menuRef.current.querySelectorAll("a[href], button");
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            if (t) clearTimeout(t);
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <>
        <header
            data-testid="navbar"
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
                scrolled ? "bg-sun shadow-[0_10px_30px_-24px_rgba(25,21,12,0.6)]" : "bg-transparent"
            }`}
        >
            <nav className="wrap flex h-[76px] items-center justify-between gap-6 lg:h-[92px]" aria-label="Navigasi utama">
                <a href={homeHref} className="shrink-0 rounded-xl" aria-label="YAMET Palembang Dempo, ke atas halaman" data-testid="nav-logo">
                    <img
                        src="/logo-yamet.png"
                        alt="YAMET Child Development Center Palembang Dempo"
                        width="1100"
                        height="502"
                        className={`w-auto transition-[height] duration-300 ${scrolled ? "h-11 lg:h-12" : "h-12 lg:h-16"}`}
                    />
                </a>

                <ul className="hidden items-center gap-1 xl:flex">
                    {links.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                className="whitespace-nowrap rounded-full px-3.5 py-2 text-[1.0625rem] font-medium text-yamet-ink transition-colors duration-200 hover:bg-yamet-ink/[0.07]"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2">
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="nav-cta-whatsapp"
                        className="pill pill-ink h-11 whitespace-nowrap px-4 text-[0.98rem] sm:h-12 sm:px-5"
                    >
                        <WhatsAppIcon className="h-5 w-5" />
                        <span className="hidden sm:inline">Chat WhatsApp</span>
                        <span className="sm:hidden">Chat</span>
                    </a>
                    <button
                        type="button"
                        ref={toggleRef}
                        onClick={() => setOpen(true)}
                        className="pill h-11 w-11 bg-yamet-ink/[0.08] text-yamet-ink hover:bg-yamet-ink/[0.14] xl:hidden"
                        aria-label="Buka menu"
                        aria-expanded={open}
                        aria-controls="menu-ponsel"
                        data-testid="nav-mobile-toggle"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                </div>
            </nav>
        </header>

            {/* Mobile menu: the yellow wall, big type. A sibling of the header, so it always covers the screen. */}
            <div
                id="menu-ponsel"
                ref={menuRef}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-sun transition-[opacity,visibility] duration-300 xl:hidden ${
                    open ? "visible opacity-100" : "invisible opacity-0"
                }`}
            >
                <div className="wrap flex h-[76px] shrink-0 items-center justify-between">
                    <img src="/logo-yamet.png" alt="" className="h-12 w-auto" />
                    <button
                        type="button"
                        ref={closeRef}
                        onClick={() => setOpen(false)}
                        className="pill h-11 w-11 bg-yamet-ink text-paper"
                        aria-label="Tutup menu"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <ul className="wrap mt-6 flex flex-col gap-1">
                    {links.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="block py-2 text-[2.25rem] font-bold leading-tight tracking-[-0.02em] text-yamet-ink"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="wrap mt-auto pb-10 pt-4">
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-ink h-14 w-full text-lg"
                    >
                        <WhatsAppIcon className="h-6 w-6" />
                        {waLabel}
                    </a>
                </div>
            </div>
        </>
    );
}
