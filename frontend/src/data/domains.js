// Four development domains (Denver II categories in growth.js), each with a
// distinct hue: the logo red, green and blue (deepened to >= 3:1 on paper) plus a
// violet for Sosial, because the logo yellow disappears on the yellow wall.
// The same code marks the related therapy in "Layanan", so a parent can follow
// an unmet milestone to the therapy that usually works on it. Colour is never
// the only cue: every mark sits next to its text label.
export const DOMAINS = {
    komunikasi: { label: "Komunikasi", dot: "bg-domain-komunikasi", therapy: "Terapi Wicara", serviceId: "wicara" },
    gerakHalus: { label: "Motorik halus", dot: "bg-domain-halus", therapy: "Terapi Okupasi", serviceId: "okupasi" },
    gerakKasar: { label: "Motorik kasar", dot: "bg-domain-kasar", therapy: "Fisioterapi", serviceId: "fisioterapi" },
    sosial: { label: "Sosial", dot: "bg-domain-sosial", therapy: "Terapi Perilaku", serviceId: "perilaku" },
};

export const DOMAIN_ORDER = ["komunikasi", "gerakHalus", "gerakKasar", "sosial"];

// Therapies that work across domains carry an open (paper) mark.
export const CROSS_DOMAIN_DOT = "bg-paper";
