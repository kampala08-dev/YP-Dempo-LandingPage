import { act } from "react";
import { createRoot } from "react-dom/client";
import LeadForm from "./components/LeadForm";
import { LEAD_FORMS } from "./data/leadForms";

// A new field is new data about a family: write it into pages/Privasi.jsx (and its date) before changing this list.
test("the forms ask for nothing that the privacy page does not name", () => {
    const asked = (form) => LEAD_FORMS[form].groups.flatMap((group) => group.fields.map((field) => field.name));
    expect(asked("kontak")).toEqual(["parent_name", "whatsapp", "child_age", "concern"]);
    expect(asked("daftar")).toEqual([
        "child_name", "nickname", "birth", "child_age", "concern_a", "concern_b", "concern_c", "father", "mother", "whatsapp", "efforts", "obstacles",
    ]);
});

test.each(Object.keys(LEAD_FORMS))("the %s form links to the privacy page without leaving the form", async (variant) => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    const page = document.createElement("div");
    await act(async () => createRoot(page).render(<LeadForm variant={variant} />));
    const link = page.querySelector('a[href="/privasi/"]');
    expect([link.target, link.rel]).toEqual(["_blank", "opener"]);
});
