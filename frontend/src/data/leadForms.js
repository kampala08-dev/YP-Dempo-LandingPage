// The two lead forms: a general question (home page) and a registration (the owner's own list, Dec 2026).
// `lead` packs the answers into the four fields the API knows; `message` is the same for WhatsApp, used when sending fails.
//
// Per input: `error` makes it mandatory, unless the input named in `or` is filled. `rows` makes it a multi-line box,
// `wide` gives it the full width. `maxLength` keeps a registration within the API limits (see leadForms.test.js).

const WHATSAPP = {
    name: "whatsapp",
    placeholder: "08xxxxxxxxxx",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    error: "Tulis nomor WhatsApp yang bisa kami hubungi.",
};

// Same numbering as the owner's WhatsApp form (WA_DAFTAR_MESSAGE), so the admin reads one list whichever way it came in.
const registration = (f) =>
    [
        `1. Nama lengkap anak: ${f.child_name}`,
        `2. Nama panggilan: ${f.nickname}`,
        `3. TTL: ${f.birth}`,
        `4. Umur: ${f.child_age}`,
        "5. Keluhan:",
        `a. ${f.concern_a}`,
        `b. ${f.concern_b}`,
        `c. ${f.concern_c}`,
        `6. Nama ayah: ${f.father || "-"}`,
        `7. Nama bunda: ${f.mother || "-"}`,
        `8. Usaha/ikhtiar yang sudah dilakukan: ${f.efforts || "-"}`,
        `9. Kendala ketika melakukan usaha tsb: ${f.obstacles || "-"}`,
    ].join("\n");

export const LEAD_FORMS = {
    kontak: {
        groups: [
            {
                fields: [
                    { name: "parent_name", label: "Nama Ayah / Bunda", placeholder: "Misal: Bunda Siti", autoComplete: "name", error: "Tulis nama Ayah atau Bunda." },
                    { ...WHATSAPP, label: "Nomor WhatsApp" },
                    { name: "child_age", label: "Usia anak", note: "boleh dikosongkan", placeholder: "Misal: 2 tahun 6 bulan", wide: true },
                    {
                        name: "concern",
                        label: "Apa yang ingin ditanyakan?",
                        placeholder: "Misal: anak 2 tahun belum bisa menyebut kata, apakah perlu terapi wicara?",
                        rows: 4,
                        wide: true,
                        error: "Ceritakan singkat kebutuhan si kecil.",
                    },
                ],
            },
        ],
        lead: (f) => f,
        message: (f) =>
            [`Halo YAMET Palembang Dempo, saya ${f.parent_name}.`, f.child_age && `Usia anak: ${f.child_age}.`, f.concern].filter(Boolean).join(" "),
        submit: "Kirim, minta dihubungi",
        submitWa: "Kirim lewat WhatsApp",
        done: "Terkirim, kami segera menghubungi",
        consent: "Dengan mengirim, Anda sebagai orang tua atau wali setuju data ini disimpan dan dipakai YAMET untuk menjawab pertanyaan Anda, dan dihubungi admin kami lewat WhatsApp.",
    },
    daftar: {
        groups: [
            {
                legend: "Data anak",
                fields: [
                    { name: "child_name", label: "Nama lengkap anak", autoComplete: "off", maxLength: 80, error: "Tulis nama lengkap si kecil." },
                    { name: "nickname", label: "Nama panggilan", autoComplete: "off", maxLength: 40, error: "Tulis nama panggilan si kecil." },
                    { name: "birth", label: "Tempat, tanggal lahir", placeholder: "Misal: Palembang, 10 Juni 2024", autoComplete: "off", maxLength: 80, error: "Tulis tempat dan tanggal lahir si kecil." },
                    { name: "child_age", label: "Umur", placeholder: "Misal: 2 tahun 6 bulan", autoComplete: "off", maxLength: 40, error: "Tulis umur si kecil." },
                ],
            },
            {
                legend: "Keluhan",
                note: "tuliskan minimal 3, masing-masing maks. 200 karakter",
                fields: [
                    { name: "concern_a", label: "Keluhan pertama", placeholder: "Misal: usia 2 tahun belum bicara", rows: 2, wide: true, maxLength: 200, error: "Tulis keluhan pertama." },
                    { name: "concern_b", label: "Keluhan kedua", placeholder: "Misal: sulit fokus, mudah teralihkan", rows: 2, wide: true, maxLength: 200, error: "Tulis keluhan kedua." },
                    { name: "concern_c", label: "Keluhan ketiga", placeholder: "Misal: emosinya sulit dikendalikan", rows: 2, wide: true, maxLength: 200, error: "Tulis keluhan ketiga." },
                ],
            },
            {
                legend: "Orang tua",
                fields: [
                    { name: "father", label: "Nama ayah", autoComplete: "off", maxLength: 50, error: "Tulis nama ayah atau bunda.", or: "mother" },
                    { name: "mother", label: "Nama bunda", autoComplete: "off", maxLength: 50 },
                    { ...WHATSAPP, label: "Nomor HP (WhatsApp)", wide: true },
                ],
            },
            {
                legend: "Yang sudah dicoba",
                note: "boleh dikosongkan",
                fields: [
                    { name: "efforts", label: "Usaha/ikhtiar yang sudah dilakukan selama ini", note: "maks. 400 karakter", rows: 3, wide: true, maxLength: 400 },
                    { name: "obstacles", label: "Kendala ketika melakukan usaha tersebut", note: "maks. 400 karakter", rows: 3, wide: true, maxLength: 400 },
                ],
            },
        ],
        lead: (f) => ({
            parent_name: [f.father && `${f.father} (ayah)`, f.mother && `${f.mother} (bunda)`].filter(Boolean).join(", "),
            whatsapp: f.whatsapp,
            child_age: f.child_age,
            concern: `[Pendaftaran observasi] ${registration(f)}`,
        }),
        message: (f) =>
            `Halo YAMET Palembang Dempo, saya mau daftar Observasi dan Assessment tumbuh kembang anak.\n\n${registration(f)}\nNo HP: ${f.whatsapp}`,
        submit: "Daftar observasi",
        submitWa: "Daftar lewat WhatsApp",
        consent: "Dengan mendaftar, Anda sebagai orang tua atau wali setuju data ini disimpan dan dipakai YAMET untuk pendaftaran observasi, dan dihubungi admin kami lewat WhatsApp.",
    },
};
