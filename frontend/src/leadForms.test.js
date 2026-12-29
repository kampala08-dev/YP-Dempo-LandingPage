import { LEAD_FORMS } from "./data/leadForms";

const { groups, lead, message } = LEAD_FORMS.daftar;
const answersWith = (value) => Object.fromEntries(groups.flatMap((g) => g.fields).map((f) => [f.name, value(f)]));

test("every answer of a registration reaches the clinic, by the API and by the WhatsApp fallback", () => {
    const answers = answersWith((f) => `<${f.name}>`);
    const body = lead(answers);
    for (const answer of Object.values(answers)) {
        expect(Object.values(body).join("\n")).toContain(answer);
        expect(message(answers)).toContain(answer);
    }
    expect(body.concern).toMatch(/^\[Pendaftaran observasi\] /); // n8n tells registrations from questions by this tag
});

test("a registration filled to the brim fits the limits of LeadCreate in backend/server.py", () => {
    const body = lead(answersWith((f) => "x".repeat(f.maxLength ?? 2000)));
    expect(body.parent_name.length).toBeLessThanOrEqual(120);
    expect(body.child_age.length).toBeLessThanOrEqual(40);
    expect(body.concern.length).toBeLessThanOrEqual(2000);
});
