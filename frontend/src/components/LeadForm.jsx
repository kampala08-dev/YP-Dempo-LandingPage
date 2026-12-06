import React, { useState } from "react";
import axios from "axios";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { waLinkWith } from "../data/site";
import { WhatsAppIcon } from "./Icons";

// REACT_APP_BACKEND_URL is set but empty in production: the API is on the same origin (/api, proxied by nginx).
// Only when the variable is missing altogether does the form hand the message to WhatsApp instead.
const BACKEND = process.env.REACT_APP_BACKEND_URL;
const API = BACKEND === undefined ? null : `${BACKEND}/api`;

const PHONE = /^(\+?62|0)8\d{7,11}$/;

// Two uses of the same lead form: a general question (contact) and a registration for observation.
const VARIANTS = {
    kontak: {
        intro: "",
        tag: "",
        ageRequired: false,
        concernLabel: "Apa yang ingin ditanyakan?",
        concernPlaceholder: "Misal: anak 2 tahun belum bisa menyebut kata, apakah perlu terapi wicara?",
        concernError: "Ceritakan singkat kebutuhan si kecil.",
        submit: "Kirim, minta dihubungi",
        submitWa: "Kirim lewat WhatsApp",
        done: "Terkirim, kami segera menghubungi",
        consent: "Dengan mengirim, Anda setuju dihubungi tim YAMET lewat WhatsApp untuk keperluan konsultasi.",
    },
    daftar: {
        intro: " Saya ingin mendaftar observasi untuk anak saya.",
        tag: "[Pendaftaran observasi] ",
        ageRequired: true,
        concernLabel: "Apa yang paling Anda khawatirkan?",
        concernPlaceholder: "Misal: usia 2 tahun belum bicara. Sudah pernah periksa ke dokter anak.",
        concernError: "Ceritakan singkat kondisi si kecil.",
        submit: "Daftar observasi",
        submitWa: "Daftar lewat WhatsApp",
        done: "Terdaftar, admin kami segera menghubungi",
        consent: "Dengan mendaftar, Anda setuju dihubungi admin YAMET lewat WhatsApp untuk mengatur jadwal observasi.",
    },
};

const field =
    "mt-2 block w-full rounded-2xl border-2 border-[#807E79] bg-white px-4 py-3.5 text-[1.05rem] text-yamet-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#6B5F4C] focus:border-yamet-ink focus:shadow-[0_0_0_4px_rgba(25,21,12,0.14)] aria-[invalid=true]:border-[#8a1c14]";
const label = "text-[1rem] font-semibold text-yamet-ink";
const errorText = "mt-1.5 text-[0.95rem] font-medium text-[#8a1c14]";

export default function LeadForm({ variant = "kontak", className = "" }) {
    const v = VARIANTS[variant];
    const [form, setForm] = useState({ parent_name: "", whatsapp: "", child_age: "", concern: "" });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);
    const [failed, setFailed] = useState(false);

    const message = (f) =>
        [
            `Halo YAMET Palembang Dempo, saya ${f.parent_name.trim()}.${v.intro}`,
            f.child_age.trim() && `Usia anak: ${f.child_age.trim()}.`,
            f.concern.trim(),
        ]
            .filter(Boolean)
            .join(" ");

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
        if (v.ageRequired && !form.child_age.trim()) next.child_age = "Tulis usia si kecil.";
        if (!form.concern.trim()) next.concern = v.concernError;
        setErrors(next);
        if (Object.keys(next).length) {
            const first = ["parent_name", "whatsapp", "child_age", "concern"].find((k) => next[k]);
            document.getElementById(first)?.focus();
            return;
        }
        setFailed(false);
        if (!API) {
            window.open(waLinkWith(message(form)), "_blank", "noopener,noreferrer");
            return;
        }
        setSubmitting(true);
        try {
            await axios.post(`${API}/leads`, { ...form, concern: `${v.tag}${form.concern}` });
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
        <form
            onSubmit={submit}
            noValidate
            data-testid="contact-form"
            className={`rounded-[28px] border-[3px] border-yamet-ink bg-paper p-5 sm:p-8 lg:p-10 ${className}`}
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label className={label} htmlFor="parent_name">Nama Ayah / Bunda</label>
                    <input id="parent_name" type="text" autoComplete="name" value={form.parent_name} onChange={handle("parent_name")} aria-invalid={!!errors.parent_name} aria-describedby={errors.parent_name ? "err-name" : undefined} data-testid="form-parent-name" placeholder="Misal: Bunda Siti" className={field} />
                    {errors.parent_name && <p id="err-name" className={errorText}>{errors.parent_name}</p>}
                </div>
                <div>
                    <label className={label} htmlFor="whatsapp">Nomor WhatsApp</label>
                    <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" value={form.whatsapp} onChange={handle("whatsapp")} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? "err-wa" : undefined} data-testid="form-whatsapp" placeholder="08xxxxxxxxxx" className={field} />
                    {errors.whatsapp && <p id="err-wa" className={errorText}>{errors.whatsapp}</p>}
                </div>
                <div className="sm:col-span-2">
                    <label className={label} htmlFor="child_age">
                        Usia anak {!v.ageRequired && <span className="font-normal text-brown">(boleh dikosongkan)</span>}
                    </label>
                    <input id="child_age" type="text" value={form.child_age} onChange={handle("child_age")} aria-invalid={!!errors.child_age} aria-describedby={errors.child_age ? "err-age" : undefined} data-testid="form-child-age" placeholder="Misal: 2 tahun 6 bulan" className={field} />
                    {errors.child_age && <p id="err-age" className={errorText}>{errors.child_age}</p>}
                </div>
                <div className="sm:col-span-2">
                    <label className={label} htmlFor="concern">{v.concernLabel}</label>
                    <textarea id="concern" rows={4} value={form.concern} onChange={handle("concern")} aria-invalid={!!errors.concern} aria-describedby={errors.concern ? "err-concern" : undefined} data-testid="form-concern" placeholder={v.concernPlaceholder} className={`${field} resize-none`} />
                    {errors.concern && <p id="err-concern" className={errorText}>{errors.concern}</p>}
                </div>
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={submitting} data-testid="form-submit" className="pill pill-ink h-14 px-7 text-[1.1rem] disabled:cursor-wait disabled:opacity-75">
                    {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : done ? <CheckCircle2 className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                    {submitting ? "Mengirim…" : done ? v.done : API ? v.submit : v.submitWa}
                </button>
            </div>
            {failed && (
                <div role="alert" className="mt-5 rounded-2xl border-2 border-[#8a1c14] bg-white p-4" data-testid="form-failed">
                    <p className="text-[1.02rem] font-semibold text-[#8a1c14]">Pesan belum terkirim.</p>
                    <p className="mt-1 text-[1rem] text-ink-soft">Isian Anda tidak hilang. Coba kirim lagi, atau kirim isinya langsung lewat WhatsApp.</p>
                    <a href={waLinkWith(message(form))} target="_blank" rel="noopener noreferrer" className="pill pill-ink mt-3 h-12 px-5 text-[1.02rem]" data-testid="form-failed-whatsapp">
                        <WhatsAppIcon className="h-5 w-5" />
                        Kirim lewat WhatsApp
                    </a>
                </div>
            )}
            <p className="mt-4 max-w-[52ch] text-[0.95rem] text-yamet-ink/80">{v.consent}</p>
        </form>
    );
}
