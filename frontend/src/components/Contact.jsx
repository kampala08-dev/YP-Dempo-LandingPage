import React, { useState } from "react";
import axios from "axios";
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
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

// Without a backend URL the form hands the message to WhatsApp instead of posting it.
const BACKEND = process.env.REACT_APP_BACKEND_URL;
const API = BACKEND ? `${BACKEND}/api` : null;

const PHONE = /^(\+?62|0)8\d{7,11}$/;
const formMessage = (f) =>
    [
        `Halo YAMET Palembang Dempo, saya ${f.parent_name.trim()}.`,
        f.child_age.trim() && `Usia anak: ${f.child_age.trim()}.`,
        f.concern.trim(),
    ]
        .filter(Boolean)
        .join(" ");

const field =
    "mt-2 block w-full rounded-2xl border-2 border-[#807E79] bg-white px-4 py-3.5 text-[1.05rem] text-yamet-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#6B5F4C] focus:border-yamet-ink focus:shadow-[0_0_0_4px_rgba(25,21,12,0.14)] aria-[invalid=true]:border-[#8a1c14]";
const label = "text-[1rem] font-semibold text-yamet-ink";

export default function Contact() {
    const [form, setForm] = useState({ parent_name: "", whatsapp: "", child_age: "", concern: "" });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);
    const [failed, setFailed] = useState(false);

    const handle = (k) => (e) => {
        setForm((s) => ({ ...s, [k]: e.target.value }));
        if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
    };

    const submit = async (e) => {
        e.preventDefault();
        if (submitting) return;
        const next = {};
        if (!form.parent_name.trim()) next.parent_name = "Tulis nama Ayah atau Bunda.";
        if (!form.whatsapp.trim()) next.whatsapp = "Tulis nomor WhatsApp yang bisa kami hubungi.";
        else if (!PHONE.test(form.whatsapp.replace(/[\s.()-]/g, "")))
            next.whatsapp = "Nomor belum lengkap. Contoh: 081234567890.";
        if (!form.concern.trim()) next.concern = "Ceritakan singkat kebutuhan si kecil.";
        setErrors(next);
        if (Object.keys(next).length) {
            const first = ["parent_name", "whatsapp", "concern"].find((k) => next[k]);
            document.getElementById(first)?.focus();
            return;
        }
        setFailed(false);
        if (!API) {
            window.open(waLink(formMessage(form)), "_blank", "noopener,noreferrer");
            return;
        }
        setSubmitting(true);
        try {
            await axios.post(`${API}/leads`, form);
            setDone(true);
            toast.success("Terima kasih! Tim YAMET akan menghubungi Anda lewat WhatsApp.");
            setForm({ parent_name: "", whatsapp: "", child_age: "", concern: "" });
        } catch (err) {
            setFailed(true);
            toast.error("Pesan belum terkirim. Isian Anda masih tersimpan di form.");
        } finally {
            setSubmitting(false);
        }
    };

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

                    {/* Lead form → backend */}
                    <form onSubmit={submit} noValidate data-testid="contact-form" className="rounded-[28px] border-[3px] border-yamet-ink bg-paper p-5 sm:p-8 lg:col-span-7 lg:p-10">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className={label} htmlFor="parent_name">Nama Ayah / Bunda</label>
                                <input id="parent_name" type="text" autoComplete="name" value={form.parent_name} onChange={handle("parent_name")} aria-invalid={!!errors.parent_name} aria-describedby={errors.parent_name ? "err-name" : undefined} data-testid="form-parent-name" placeholder="Misal: Bunda Siti" className={field} />
                                {errors.parent_name && <p id="err-name" className="mt-1.5 text-[0.95rem] font-medium text-[#8a1c14]">{errors.parent_name}</p>}
                            </div>
                            <div>
                                <label className={label} htmlFor="whatsapp">Nomor WhatsApp</label>
                                <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={form.whatsapp} onChange={handle("whatsapp")} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? "err-wa" : undefined} data-testid="form-whatsapp" placeholder="08xxxxxxxxxx" className={field} />
                                {errors.whatsapp && <p id="err-wa" className="mt-1.5 text-[0.95rem] font-medium text-[#8a1c14]">{errors.whatsapp}</p>}
                            </div>
                            <div className="sm:col-span-2">
                                <label className={label} htmlFor="child_age">
                                    Usia anak <span className="font-normal text-brown">(boleh dikosongkan)</span>
                                </label>
                                <input id="child_age" type="text" value={form.child_age} onChange={handle("child_age")} data-testid="form-child-age" placeholder="Misal: 2 tahun 6 bulan" className={field} />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={label} htmlFor="concern">Apa yang ingin ditanyakan?</label>
                                <textarea id="concern" rows={4} value={form.concern} onChange={handle("concern")} aria-invalid={!!errors.concern} aria-describedby={errors.concern ? "err-concern" : undefined} data-testid="form-concern" placeholder="Misal: anak 2 tahun belum bisa menyebut kata, apakah perlu terapi wicara?" className={`${field} resize-none`} />
                                {errors.concern && <p id="err-concern" className="mt-1.5 text-[0.95rem] font-medium text-[#8a1c14]">{errors.concern}</p>}
                            </div>
                        </div>
                        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                            <button type="submit" disabled={submitting} data-testid="form-submit" className="pill pill-ink h-14 px-7 text-[1.1rem] disabled:cursor-wait disabled:opacity-75">
                                {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : done ? <CheckCircle2 className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                                {submitting ? "Mengirim…" : done ? "Terkirim, kami segera menghubungi" : API ? "Kirim, minta dihubungi" : "Kirim lewat WhatsApp"}
                            </button>
                        </div>
                        {failed && (
                            <div role="alert" className="mt-5 rounded-2xl border-2 border-[#8a1c14] bg-white p-4" data-testid="form-failed">
                                <p className="text-[1.02rem] font-semibold text-[#8a1c14]">Pesan belum terkirim.</p>
                                <p className="mt-1 text-[1rem] text-ink-soft">
                                    Isian Anda tidak hilang. Coba kirim lagi, atau kirim isinya langsung lewat WhatsApp.
                                </p>
                                <a
                                    href={waLink(formMessage(form))}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="pill pill-ink mt-3 h-12 px-5 text-[1.02rem]"
                                    data-testid="form-failed-whatsapp"
                                >
                                    <WhatsAppIcon className="h-5 w-5" />
                                    Kirim lewat WhatsApp
                                </a>
                            </div>
                        )}
                        <p className="mt-4 max-w-[52ch] text-[0.95rem] text-yamet-ink/80">
                            Dengan mengirim, Anda setuju dihubungi tim YAMET lewat WhatsApp untuk keperluan konsultasi.
                        </p>
                    </form>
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
