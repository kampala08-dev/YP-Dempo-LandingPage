import React, { useState } from "react";
import axios from "axios";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { LEAD_FORMS } from "../data/leadForms";
import { waLinkWith } from "../data/site";
import { WhatsAppIcon } from "./Icons";

// REACT_APP_BACKEND_URL is set but empty in production: the API is on the same origin (/api, proxied by nginx).
// Only when the variable is missing altogether does the form hand the message to WhatsApp instead.
const BACKEND = process.env.REACT_APP_BACKEND_URL;
const API = BACKEND === undefined ? null : `${BACKEND}/api`;

const PHONE = /^(\+?62|0)8\d{7,11}$/;

const field =
    "mt-2 block w-full scroll-mt-8 rounded-2xl border-2 border-[#807E79] bg-white px-4 py-3.5 text-[1.05rem] text-yamet-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#6B5F4C] focus:border-yamet-ink focus:shadow-[0_0_0_4px_rgba(25,21,12,0.14)] aria-[invalid=true]:border-[#8a1c14]";

function Field({ name, label, note, rows, wide, error, ...input }) {
    const Box = rows ? "textarea" : "input";
    return (
        <div className={wide ? "sm:col-span-2" : ""}>
            <label className="text-[1rem] font-semibold text-yamet-ink" htmlFor={name}>
                {label} {note && <span className="font-normal text-brown">({note})</span>}
            </label>
            <Box
                id={name}
                rows={rows}
                aria-invalid={!!error}
                aria-describedby={error ? `err-${name}` : undefined}
                data-testid={`form-${name.replace(/_/g, "-")}`}
                className={`${field} resize-none`}
                {...input}
            />
            {error && <p id={`err-${name}`} className="mt-1.5 text-[0.95rem] font-medium text-[#8a1c14]">{error}</p>}
        </div>
    );
}

/** `onSent` gets the answers once they have arrived, for a page that shows its own thank-you in place of the form. Without it the form says so itself. */
export default function LeadForm({ variant = "kontak", className = "", onSent }) {
    const v = LEAD_FORMS[variant];
    const fields = v.groups.flatMap((g) => g.fields);
    const [form, setForm] = useState({});
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);
    const [failed, setFailed] = useState(false);

    const answers = Object.fromEntries(fields.map(({ name }) => [name, (form[name] ?? "").trim()]));
    const phone = answers.whatsapp.replace(/[\s.()-]/g, "");

    const handle = (k) => (e) => {
        setForm((s) => ({ ...s, [k]: e.target.value }));
        if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
    };

    const submit = async (e) => {
        e.preventDefault();
        if (submitting) return;
        const next = {};
        for (const { name, error, or } of fields) {
            if (error && !answers[name] && !(or && answers[or])) next[name] = error;
        }
        if (answers.whatsapp && !PHONE.test(phone)) next.whatsapp = "Nomor belum lengkap. Contoh: 081234567890.";
        setErrors(next);
        const first = fields.find(({ name }) => next[name]);
        if (first) {
            document.getElementById(first.name)?.focus();
            return;
        }
        setFailed(false);
        toast.dismiss(); // or "belum terkirim" from an earlier try hangs over the thank-you
        if (!API) {
            window.open(waLinkWith(v.message(answers)), "_blank", "noopener,noreferrer");
            return;
        }
        setSubmitting(true);
        try {
            await axios.post(`${API}/leads`, v.lead({ ...answers, whatsapp: phone }));
        } catch (err) {
            setSubmitting(false);
            setFailed(true);
            toast.error("Pesan belum terkirim. Isian Anda masih tersimpan di form.");
            return;
        }
        if (onSent) {
            onSent(answers); // and stay locked: a second tap, while the thank-you comes in, would send it all again
            return;
        }
        setSubmitting(false);
        setDone(true);
        toast.success("Terima kasih! Tim YAMET akan menghubungi Anda lewat WhatsApp.");
        setForm({});
    };

    return (
        <form
            onSubmit={submit}
            noValidate
            autoComplete="off" // or Back puts old text into boxes that this form believes are empty; a field's own autoComplete still counts
            data-testid="contact-form"
            className={`rounded-[28px] border-[3px] border-yamet-ink bg-paper p-5 sm:p-8 lg:p-10 ${className}`}
        >
            <div className="space-y-10">
                {v.groups.map((group) => {
                    const Group = group.legend ? "fieldset" : "div";
                    return (
                        <Group key={group.legend ?? variant} className="min-w-0">
                            {group.legend && (
                                <legend className="mb-4 text-[1.35rem] font-bold leading-tight tracking-[-0.02em]">
                                    {group.legend}{" "}
                                    {group.note && <span className="inline-block text-[1rem] font-normal tracking-normal text-brown">({group.note})</span>}
                                </legend>
                            )}
                            <div className="grid gap-5 sm:grid-cols-2">
                                {group.fields.map(({ or, ...f }) => (
                                    <Field key={f.name} {...f} value={form[f.name] ?? ""} onChange={handle(f.name)} error={or && answers[or] ? undefined : errors[f.name]} />
                                ))}
                            </div>
                        </Group>
                    );
                })}
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={submitting} data-testid="form-submit" className="pill pill-ink h-14 px-7 text-[1.1rem] disabled:cursor-wait disabled:opacity-75">
                    {submitting ? <Send className="hovering h-6 w-6 fill-paper stroke-yamet-ink" /> : done ? <CheckCircle2 className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                    {submitting ? "Mengirim…" : done ? v.done : API ? v.submit : v.submitWa}
                </button>
            </div>
            {failed && (
                <div role="alert" className="mt-5 rounded-2xl border-2 border-[#8a1c14] bg-white p-4" data-testid="form-failed">
                    <p className="text-[1.02rem] font-semibold text-[#8a1c14]">Pesan belum terkirim.</p>
                    <p className="mt-1 text-[1rem] text-ink-soft">Isian Anda tidak hilang. Coba kirim lagi, atau kirim isinya langsung lewat WhatsApp.</p>
                    <a href={waLinkWith(v.message(answers))} target="_blank" rel="noopener noreferrer" className="pill pill-ink mt-3 h-12 px-5 text-[1.02rem]" data-testid="form-failed-whatsapp">
                        <WhatsAppIcon className="h-5 w-5" />
                        Kirim lewat WhatsApp
                    </a>
                </div>
            )}
            <p className="mt-4 max-w-[52ch] text-[0.95rem] text-yamet-ink/80">
                {v.consent} Cara kami menyimpan dan memakai data ini ada di{" "}
                {/* A new tab, because leaving would empty the form. `opener` hands it the visit marker, or hitung.js would count a second visit. */}
                <a href="/privasi/" target="_blank" rel="opener" className="underline decoration-yamet-ink/30 decoration-2 underline-offset-4 hover:decoration-yamet-ink">
                    kebijakan privasi
                </a>
                .
            </p>
        </form>
    );
}
