import { act } from "react";
import { createRoot } from "react-dom/client";
import LOWONGAN from "./data/lowongan.json";
import Karir from "./pages/Karir";

jest.mock("./data/lowongan.json", () => [
    { posisi: "Terapis", dibuka: true, pendidikan: ["S1"] },
    { posisi: "Admin", dibuka: false, pendidikan: ["S1"] },
]);

global.IS_REACT_ACT_ENVIRONMENT = true;

async function openPage() {
    const page = document.createElement("div");
    await act(async () => createRoot(page).render(<Karir />));
    const positions = [...page.querySelectorAll("#lowongan li")].filter((li) => li.querySelector("h3"));
    return { page, text: page.querySelector("#lowongan").textContent, positions };
}

test("an open position is applied for by name, at HRD's number; a closed one cannot be applied for", async () => {
    const { text, positions } = await openPage();
    expect(positions.map((li) => li.querySelector("h3").textContent)).toEqual(["Terapis", "Admin"]);
    const [apply, none] = positions.map((li) => li.querySelector("a[href^='https://wa.me/']"));
    expect(apply.href).toMatch(/^https:\/\/wa\.me\/6281372394004\?text=.*Terapis/);
    expect(none).toBeNull();
    expect(positions[1].textContent).toContain("tidak dibuka");
    expect(text).not.toContain("Belum ada posisi");
});

test("every WhatsApp button on the page goes to HRD, never to the parents' number", async () => {
    const { page } = await openPage();
    const numbers = [...page.querySelectorAll("a[href^='https://wa.me/']")].map((a) => a.pathname);
    expect(numbers).toEqual(Array(4).fill("/6281372394004")); // header, phone menu, position, footer
});

test("with every position closed the page says so", async () => {
    LOWONGAN[0].dibuka = false;
    const { text, positions } = await openPage();
    expect(text).toContain("Belum ada posisi yang dibuka");
    expect(positions.every((li) => !li.querySelector("a[href^='https://wa.me/']"))).toBe(true);
});
