import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/Icons";
import { CloudDivider } from "@/components/Playful";
import { ADDRESS, WHATSAPP_DISPLAY, waLinkWith } from "@/data/site";

// Every sentence here says what really happens to the data (backend/server.py, the n8n flow behind it, hitung.js, MapCard.jsx)
// or what the owner answered: who reads it, how long it is kept, where to ask. When one of those changes, change the page and this date.
const UPDATED = "29 Desember 2026";

const NAV = [
    { label: "Beranda", href: "/" },
    { label: "Info pendaftaran", href: "/pendaftaran/" },
    { label: "Form daftar", href: "/formulir/" },
];

function Answer({ to, children }) {
    return (
        <section className="grid gap-4 border-t border-yamet-ink/[0.16] py-9 first:border-t-0 lg:grid-cols-12 lg:gap-16 lg:py-12">
            <h2 className="max-w-[20ch] text-[clamp(1.6rem,2.4vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.02em] lg:col-span-5">{to}</h2>
            <div className="max-w-[62ch] space-y-4 text-[1.1rem] leading-relaxed text-ink-soft lg:col-span-7">{children}</div>
        </section>
    );
}

export default function Privasi() {
    // Equal to the title in scripts/build-pendaftaran.js.
    useEffect(() => {
        document.title = "Kebijakan Privasi | YAMET Palembang Dempo";
    }, []);

    return (
        <div className="min-h-screen bg-paper text-yamet-ink" data-testid="privasi-root">
            <a
                href="#isi"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-yamet-ink focus:px-5 focus:py-3 focus:text-paper"
            >
                Lewati ke konten
            </a>
            <Navbar links={NAV} homeHref="/" />

            <main id="isi">
                <div className="relative bg-sun pb-28 pt-[108px] sm:pb-36 lg:pb-48 lg:pt-[156px]">
                    <div className="wrap">
                        <h1 className="text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">Kebijakan privasi</h1>
                        <p className="mt-5 max-w-[46ch] text-[1.2rem] leading-snug">
                            Halaman ini menjelaskan ke mana isian formulir Anda pergi, siapa yang membacanya, berapa lama
                            disimpan, dan cara memintanya dihapus.
                        </p>
                        <p className="mt-5 text-[1rem]">Terakhir diperbarui {UPDATED}</p>
                    </div>
                    <CloudDivider />
                </div>

                <div className="wrap pb-28 pt-6 lg:pb-44">
                    <Answer to="Data apa yang kami minta?">
                        <p>
                            <strong className="font-semibold text-yamet-ink">Formulir pertanyaan di beranda:</strong> nama Ayah atau Bunda,
                            nomor WhatsApp, dan pertanyaan Anda. Usia anak boleh dikosongkan.
                        </p>
                        <p>
                            <strong className="font-semibold text-yamet-ink">Formulir pendaftaran:</strong> nama lengkap dan nama panggilan
                            anak, tempat dan tanggal lahir, umur, tiga keluhan, nama ayah atau bunda, dan nomor HP (WhatsApp).
                            Usaha yang sudah dicoba dan kendalanya boleh dikosongkan.
                        </p>
                        <p>
                            Waktu pengirimannya ikut tercatat. Data anak dan keterangan kesehatannya dilindungi khusus oleh undang-undang,
                            dan hanya boleh kami simpan dengan persetujuan orang tua atau wali.
                        </p>
                    </Answer>

                    <Answer to="Untuk apa data itu dipakai?">
                        <p>
                            Nomor WhatsApp dipakai untuk menghubungi Anda. Pertanyaan dan usia anak dipakai untuk menyiapkan jawabannya,
                            sedangkan data di formulir pendaftaran untuk mengatur observasi si kecil.
                        </p>
                        <p>Dasarnya adalah persetujuan yang Anda berikan saat mengirim formulir.</p>
                    </Answer>

                    <Answer to="Siapa yang membacanya?">
                        <p>Admin dan pengelola YAMET Palembang Dempo.</p>
                    </Answer>

                    <Answer to="Di mana data itu disimpan?">
                        <p>
                            Di server situs ini. Salinannya masuk ke Google Sheet milik klinik dan dikirim ke pengelola lewat Telegram.
                            Kalau Anda memilih mengirimnya lewat WhatsApp, isinya tersimpan di percakapan Anda dengan admin kami.
                        </p>
                        <p>
                            Google, Telegram, dan WhatsApp adalah layanan perusahaan lain. Server mereka, begitu juga server yang kami
                            sewa, bisa berada di luar Indonesia. Cadangan mingguan server kami disimpan di luar Indonesia.
                        </p>
                    </Answer>

                    <Answer to="Berapa lama disimpan?">
                        <p>Sampai Anda meminta kami menghapusnya.</p>
                        <p>
                            Data yang sudah dihapus masih tersisa di cadangan mingguan server sampai cadangan itu digantikan yang baru, dan
                            di riwayat perubahan Google Sheet.
                        </p>
                    </Answer>

                    <Answer to="Bagaimana cara melihat, memperbaiki, atau menghapusnya?">
                        <p>
                            Kirim pesan ke admin kami lewat WhatsApp, sebaiknya dari nomor yang Anda tulis di formulir supaya kami yakin
                            data itu milik Anda. Dengan cara yang sama, Anda boleh menarik persetujuan kapan saja.
                        </p>
                        <a
                            href={waLinkWith("Halo YAMET Palembang Dempo, saya mau bertanya tentang data yang saya kirim lewat formulir di yametpalembang.com.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pill pill-ink h-14 px-6 text-[1.1rem]"
                            data-testid="privasi-whatsapp"
                        >
                            <WhatsAppIcon className="h-6 w-6" />
                            Chat admin {WHATSAPP_DISPLAY}
                        </a>
                        <p>Hak ini diatur dalam Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.</p>
                    </Answer>

                    <Answer to="Apa yang tercatat saat Anda membuka situs ini?">
                        <p>
                            Situs ini tidak memasang cookie dan tidak memakai pelacak iklan. Penghitung kami mencatat jumlah per hari
                            saja: kunjungan dan asalnya (misalnya Instagram atau Google), klik ke WhatsApp, dan formulir yang masuk.
                            Supaya satu kunjungan tidak terhitung dua kali, peramban Anda menyimpan penanda yang hilang saat tab ditutup.
                        </p>
                        <p>
                            Seperti server situs pada umumnya, server kami mencatat alamat IP, waktu, halaman yang dibuka, halaman
                            asalnya, dan jenis peramban. Catatan lama terhapus sendiri.
                        </p>
                        <p>
                            Peta di beranda dan halaman pendaftaran dimuat dari Google. Saat peta itu tampil, Google menerima alamat IP,
                            jenis peramban, dan alamat halaman yang Anda buka, lalu mengolahnya menurut{" "}
                            <a
                                href="https://policies.google.com/privacy?hl=id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink"
                            >
                                kebijakan privasi Google
                            </a>
                            . Kalau Anda membuka WhatsApp atau Instagram dari situs ini, yang berlaku kebijakan mereka.
                        </p>
                    </Answer>

                    <Answer to="Siapa yang bertanggung jawab?">
                        <p>YAMET Child Development Center Palembang (YAMET Palembang Dempo), {ADDRESS}.</p>
                    </Answer>
                </div>
            </main>

            <Footer base="/" />
        </div>
    );
}
