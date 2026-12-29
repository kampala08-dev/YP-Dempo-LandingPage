import React from "react";
import { WA_DAFTAR_MESSAGE, waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";
import { CloudDivider } from "./Playful";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

export const FAQS = [
    {
        q: "Usia berapa anak sudah bisa mulai terapi?",
        a: "YAMET menerima anak usia 0 sampai 15 tahun. Bayi pun bisa mulai terapi kalau sudah terlihat ada keterlambatan. Makin cepat dimulai, makin baik hasilnya untuk tumbuh kembang si kecil.",
    },
    {
        q: "Berapa durasi dan frekuensi sesi terapinya?",
        a: "Satu sesi 60 menit: 50 menit terapi bersama anak, lalu 10 menit terapis menjelaskan ke Ayah atau Bunda apa yang dilatih hari itu. Berapa kali seminggu ditentukan setelah observasi dan asesmen, sesuai kebutuhan anak.",
    },
    {
        q: "Apakah perlu rujukan dari dokter?",
        a: "Tidak wajib. Ayah dan Bunda bisa langsung datang untuk konsultasi awal. Kalau sudah punya hasil pemeriksaan dari dokter spesialis anak atau psikiater, bawa saja. Hasil itu kami pakai sebagai bahan tambahan untuk menyusun program.",
    },
    {
        q: "Bagaimana cara mendaftar?",
        wa: { label: "Daftar lewat WhatsApp", text: WA_DAFTAR_MESSAGE },
        a: "Hubungi kami lewat WhatsApp. Admin akan mengatur jadwal observasi bersama tim terapis, lalu asesmen bersama psikolog, dan menjelaskan langkah berikutnya.",
    },
    {
        q: "Berapa estimasi biaya dan paketnya?",
        wa: { label: "Tanya biaya lewat WhatsApp", text: "Halo YAMET Palembang Dempo, saya ingin bertanya soal biaya dan paket terapi." },
        a: "Biayanya tergantung jenis terapi dan jumlah sesi per bulan, jadi berbeda untuk tiap anak. Untuk paket dan biaya terbaru, tanyakan lewat WhatsApp.",
    },
];

export default function FAQ({ items = FAQS }) {
    return (
        <section id="faq" data-testid="faq-section" className="relative bg-paper pb-28 sm:pb-36 lg:pb-48">
            <div className="wrap">
                <div className="grid gap-10 border-t-[3px] border-yamet-ink pt-16 lg:grid-cols-12 lg:pt-24">
                <h2 className="text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.03em] lg:col-span-4">
                    Yang sering ditanyakan.
                </h2>
                <Accordion type="single" collapsible className="lg:col-span-8" data-testid="faq-accordion">
                    {items.map((f, i) => (
                        <AccordionItem
                            key={f.q}
                            value={`item-${i}`}
                            className="border-b border-yamet-ink/[0.16]"
                            data-testid={`faq-item-${i}`}
                        >
                            <AccordionTrigger
                                data-testid={`faq-trigger-${i}`}
                                className="gap-6 py-6 text-left text-[1.3rem] font-semibold leading-snug text-yamet-ink hover:no-underline sm:text-[1.45rem]"
                            >
                                {f.q}
                            </AccordionTrigger>
                            <AccordionContent
                                data-testid={`faq-content-${i}`}
                                className="max-w-[62ch] pb-7 text-[1.1rem] leading-relaxed text-ink-soft"
                            >
                                {f.a}
                                {f.wa && (
                                    <a
                                        href={waLink(f.wa.text)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="pill pill-ink mt-4 flex h-12 w-fit px-5 text-[1.02rem]"
                                    >
                                        <WhatsAppIcon className="h-5 w-5" />
                                        {f.wa.label}
                                    </a>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
                </div>
            </div>
            <CloudDivider fill="#F4C20D" puff />
        </section>
    );
}
