import React, { useCallback, useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { GALLERY, gallerySrc } from "../data/gallery";
import { pauseSmoothScroll, resumeSmoothScroll } from "../hooks/useLenis";

const SWIPE_MIN_PX = 50;

// Real session photos on the therapy-room mat green: a horizontal rail of
// tall cards. No visible captions: the caption only names the photo for screen readers.
export default function Gallery() {
    const [index, setIndex] = useState(null);
    const [loadedId, setLoadedId] = useState(null);
    const [edge, setEdge] = useState({ start: true, end: false });
    const touchStart = useRef(null);
    const opener = useRef(null);
    const rail = useRef(null);
    const open = index !== null;
    const count = GALLERY.length;

    const go = useCallback((step) => setIndex((i) => (i === null ? i : (i + step + count) % count)), [count]);

    useEffect(() => {
        if (!open) return undefined;
        pauseSmoothScroll();
        const onKey = (e) => {
            if (e.key === "ArrowRight") go(1);
            else if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            resumeSmoothScroll();
        };
    }, [open, go]);

    useEffect(() => {
        if (!open || loadedId !== GALLERY[index].id) return;
        [index - 1, index + 1].forEach((i) => {
            const img = new Image();
            img.src = gallerySrc(GALLERY[(i + count) % count], 1800);
        });
    }, [open, index, count, loadedId]);

    // Rail arrows reflect whether there is more to scroll in each direction
    useEffect(() => {
        const el = rail.current;
        if (!el) return undefined;
        const update = () =>
            setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
        update();
        el.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            el.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    const scrollRail = (dir) => {
        const el = rail.current;
        if (!el) return;
        el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 320), behavior: "smooth" });
    };

    const onTouchStart = (e) => {
        touchStart.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    };
    const onTouchEnd = (e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || e.touches.length > 0) return;
        if ((window.visualViewport?.scale ?? 1) > 1.01) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    };

    const active = open ? GALLERY[index] : null;
    const arrow =
        "pill h-12 w-12 bg-white/10 text-white hover:bg-white/20 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white/10";

    return (
        <section id="galeri" data-testid="gallery-section" className="sheet on-dark bg-mat py-20 text-white sm:py-24 lg:py-28">
            <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="max-w-[22ch] text-[clamp(2.4rem,4.8vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    Begini suasana sesi di YAMET.{" "}
                    <span className="tone-muted-mat">Geser untuk melihat kegiatan lainnya.</span>
                </h2>
                <div className="flex shrink-0 gap-2.5">
                    <button type="button" onClick={() => scrollRail(-1)} disabled={edge.start} aria-label="Geser ke foto sebelumnya" className={arrow}>
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => scrollRail(1)} disabled={edge.end} aria-label="Geser ke foto berikutnya" className={arrow}>
                        <ArrowRight className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Only sideways belongs to the photos. Lenis's stylesheet contains both directions, and then a finger on them can't scroll the page: hence !overscroll-y-auto. */}
            <ul
                ref={rail}
                className="rail arrive mt-10 flex scroll-px-4 gap-4 overflow-x-auto !overscroll-y-auto px-4 pb-2 pt-2 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:scroll-px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]"
                data-testid="gallery-grid"
                data-lenis-prevent-horizontal
            >
                {GALLERY.map((item, i) => {
                    const portrait = item.h > item.w;
                    return (
                        <li key={item.id} className="shrink-0 snap-start" style={{ "--i": Math.min(i, 5) }}>
                            <button
                                type="button"
                                onClick={(e) => {
                                    opener.current = e.currentTarget;
                                    setIndex(i);
                                }}
                                aria-label={`Perbesar foto: ${item.caption}`}
                                data-testid={`gallery-item-${i}`}
                                className="group block text-left focus-visible:rounded-[22px]"
                            >
                                <span
                                    className={`block overflow-hidden rounded-[20px] bg-white/5 ${
                                        portrait
                                            ? "h-[340px] w-[255px] sm:h-[440px] sm:w-[330px]"
                                            : "h-[340px] w-[300px] sm:h-[440px] sm:w-[620px]"
                                    }`}
                                >
                                    <img
                                        src={gallerySrc(item, 800)}
                                        srcSet={`${gallerySrc(item, 480)} 480w, ${gallerySrc(item, 800)} 800w`}
                                        sizes="(min-width: 640px) 620px, 300px"
                                        width={item.w}
                                        height={item.h}
                                        alt={item.alt}
                                        loading="lazy"
                                        decoding="async"
                                        style={{ objectPosition: item.pos }}
                                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                    />
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <DialogPrimitive.Root open={open} onOpenChange={(v) => !v && setIndex(null)}>
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[#0d1711]/95 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                    <DialogPrimitive.Content
                        data-lenis-prevent
                        data-testid="gallery-lightbox"
                        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
                        onTouchStart={onTouchStart}
                        onTouchEnd={onTouchEnd}
                        onTouchCancel={() => {
                            touchStart.current = null;
                        }}
                        onCloseAutoFocus={(e) => {
                            e.preventDefault();
                            opener.current?.focus({ preventScroll: true });
                        }}
                        className="on-dark fixed inset-0 z-[70] flex flex-col items-center justify-center px-4 py-16 focus:outline-none sm:px-24"
                    >
                        {active && (
                            <>
                                <DialogPrimitive.Title className="sr-only">{active.caption}</DialogPrimitive.Title>
                                <DialogPrimitive.Description className="sr-only">{active.alt}</DialogPrimitive.Description>
                                <img
                                    key={active.id}
                                    src={gallerySrc(active, 1800)}
                                    alt={active.alt}
                                    width={active.w}
                                    height={active.h}
                                    fetchPriority="high"
                                    onLoad={() => setLoadedId(active.id)}
                                    style={{ width: `min(100%, calc(76vh * ${active.w} / ${active.h}))` }}
                                    className="h-auto max-h-[76vh] max-w-full rounded-2xl object-contain"
                                />
                                <p className="mt-5 flex items-center gap-3 text-[1.05rem] text-white" aria-live="polite" aria-atomic="true">
                                    <span className="sr-only">{active.caption}</span>
                                    <span className="tabular-nums text-white/55" aria-hidden="true" data-testid="gallery-counter">
                                        {index + 1} / {count}
                                    </span>
                                    <span className="sr-only">
                                        Foto {index + 1} dari {count}
                                    </span>
                                </p>
                                <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className="pill absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 bg-yamet-ink/80 text-white hover:bg-yamet-ink sm:left-8">
                                    <ArrowLeft className="h-5 w-5" />
                                </button>
                                <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className="pill absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 bg-yamet-ink/80 text-white hover:bg-yamet-ink sm:right-8">
                                    <ArrowRight className="h-5 w-5" />
                                </button>
                                <DialogPrimitive.Close aria-label="Tutup" className="pill absolute right-3 top-3 h-12 w-12 bg-white text-yamet-ink hover:bg-sun sm:right-8 sm:top-8">
                                    <X className="h-5 w-5" />
                                </DialogPrimitive.Close>
                            </>
                        )}
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </section>
    );
}
