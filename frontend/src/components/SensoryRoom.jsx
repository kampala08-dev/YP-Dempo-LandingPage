import React from "react";
import { waLink } from "../data/site";
import { gallerySrc } from "../data/gallery";
import { WhatsAppIcon } from "./Icons";

// Real photos of the sensory room in use, all 2:3 (public/galeri/<id>-480.webp and -800.webp).
// No names, ages or diagnoses in the alt text.
const PHOTOS = [
    { id: "dsc00489", alt: "Seorang anak memanjat tangga tali sambil memegang cincin, dijaga terapis yang memegangi tangga dari bawah." },
    { id: "dsc00234", alt: "Seorang anak duduk di ayunan sambil berpegangan pada tali, dengan palang dinding dan jaring panjat di belakangnya." },
    { id: "si-papan-goyang", alt: "Seorang anak berdiri dengan satu kaki di atas papan goyang, didampingi terapis yang berjongkok di depannya." },
    { id: "dsc00742", alt: "Seorang anak berjalan di atas silinder kuning besar sambil berpegangan pada tangan terapis." },
    { id: "dsc00262", alt: "Seorang anak dengan mata tertutup berjalan di titian warna-warni, didampingi terapis." },
    { id: "dsc00325", alt: "Dua anak berlatih keseimbangan, satu dengan mata tertutup, masing-masing didampingi terapis. Di depan tampak bola terapi besar." },
];

export default function SensoryRoom() {
    return (
        <section id="ruang-sensori" data-testid="sensory-section" className="relative overflow-clip bg-sun">
            <div className="lag wrap grid grid-cols-1 items-center gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:py-0">
                <div className="lg:col-span-5 lg:py-28">
                    <h2 className="text-[clamp(2.4rem,4.8vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                        Ruang sensori lengkap di Palembang.{" "}
                        <span className="tone-muted-sun">Program disusun untuk setiap anak.</span>
                    </h2>
                    <p className="mt-7 max-w-[44ch] text-[1.15rem] leading-relaxed text-yamet-ink">
                        Flying fox, tangga tali, dinding panjat, ayunan papan, ban, dan bola terapi ada di satu ruangan.
                        Setiap sesi memakai alat yang sesuai program si kecil, dan Ayah &amp; Bunda bisa memantau dari
                        ruang tunggu lewat CCTV.
                    </p>
                    <a
                        href={waLink("Halo YAMET Palembang Dempo, saya ingin melihat ruang terapi dan bertanya soal programnya.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill-ink mt-9 h-14 px-7 text-[1.1rem]"
                        data-testid="sensory-cta-whatsapp"
                    >
                        <WhatsAppIcon className="h-6 w-6" />
                        Konsultasi via WhatsApp
                    </a>
                </div>

                <ul
                    aria-label="Suasana ruang sensori YAMET Dempo"
                    className="tossed grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:col-span-7 lg:py-20"
                >
                    {PHOTOS.map((p) => (
                        <li key={p.id} className="aspect-[2/3] overflow-hidden rounded-[16px] bg-yamet-ink/5 sm:rounded-[20px]">
                            <img
                                src={gallerySrc(p, 800)}
                                srcSet={`${gallerySrc(p, 480)} 480w, ${gallerySrc(p, 800)} 800w`}
                                sizes="(min-width: 1024px) 230px, (min-width: 640px) 31vw, 46vw"
                                alt={p.alt}
                                width="800"
                                height="1200"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
