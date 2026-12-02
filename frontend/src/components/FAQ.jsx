import React from "react";
import { waLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

export const FAQS = [
    {
        q: "Usia berapa anak sudah bisa mulai terapi?",
        a: "YAMET melayani anak dari usia 0 hingga 15 tahun. Terapi dapat dimulai sejak dini — bahkan untuk bayi yang terdeteksi mengalami keterlambatan perkembangan. Semakin dini intervensi dilakukan, semakin optimal hasilnya bagi tumbuh kembang si kecil.",
    },
    {
        q: "Berapa durasi dan frekuensi sesi terapinya?",
        a: "Setiap sesi berlangsung 60 menit — terdiri dari 50 menit terapi bersama anak dan 10 menit laporan kepada orang tua, sehingga Anda selalu memahami perkembangan serta aktivitas yang dilakukan si kecil. Frekuensi sesi ditentukan berdasarkan kebutuhan anak setelah observasi & asesmen awal.",
    },
    {
        q: "Apakah perlu rujukan dari dokter?",
        a: "Tidak wajib. Anda dapat langsung datang untuk konsultasi awal. Namun, jika sudah memiliki hasil pemeriksaan dokter spesialis anak atau psikiater, kami akan dengan senang hati menjadikannya sebagai referensi tambahan untuk mendukung program terapi anak.",
    },
    {
        q: "Bagaimana cara mendaftar?",
        wa: { label: "Daftar lewat WhatsApp", text: "Halo YAMET Palembang Dempo, saya ingin mendaftarkan anak saya untuk observasi." },
        a: "Cukup hubungi WhatsApp kami untuk konsultasi. Tim YAMET akan membantu menjadwalkan observasi & asesmen awal sesuai ketersediaan Anda, lalu menjelaskan langkah-langkah selanjutnya dengan ramah dan jelas.",
    },
    {
        q: "Berapa estimasi biaya dan paketnya?",
        wa: { label: "Tanya biaya lewat WhatsApp", text: "Halo YAMET Palembang Dempo, saya ingin bertanya soal biaya dan paket terapi." },
        a: "Biaya disesuaikan dengan jenis terapi yang dibutuhkan dan jumlah sesi per bulan, sehingga fleksibel mengikuti kebutuhan dan kondisi setiap anak. Untuk informasi paket dan biaya terbaru, silakan hubungi kami via WhatsApp — tim YAMET akan dengan senang hati membantu.",
    },
];

export default function FAQ({ items = FAQS }) {
    return (
        <section id="faq" data-testid="faq-section" className="bg-paper pb-20 sm:pb-24 lg:pb-32">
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
        </section>
    );
}
