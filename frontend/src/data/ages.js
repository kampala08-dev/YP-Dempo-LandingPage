// Age checkpoints on the ruler (hero + "Tumbuh Kembang" section).
// Each group pairs two stages from growth.js so every label maps to real
// milestone content. Order: youngest first (the ruler draws it bottom-up).
import { GROWTH_STAGES, STIMULASI } from "./growth";

const byId = Object.fromEntries(GROWTH_STAGES.map((s) => [s.id, s]));

export const AGE_GROUPS = [
    { id: "0-2-bln", label: "0–3 bln", long: "0–3 bulan", stages: ["0-1-bulan", "2-bulan"] },
    { id: "4-6-bln", label: "4–8 bln", long: "4–8 bulan", stages: ["4-bulan", "6-bulan"] },
    { id: "9-12-bln", label: "9–14 bln", long: "9–14 bulan", stages: ["9-bulan", "12-bulan"] },
    { id: "15-18-bln", label: "15–23 bln", long: "15–23 bulan", stages: ["15-bulan", "18-bulan"] },
    { id: "2-3-thn", label: "2–3 thn", long: "2–3 tahun", stages: ["2-tahun", "3-tahun"] },
    { id: "4-5-thn", label: "4–5 thn", long: "4–5 tahun", stages: ["4-tahun", "5-tahun"] },
].map((g) => ({
    ...g,
    stageData: g.stages.map((id) => ({ ...byId[id], stimulasi: STIMULASI[id] || [] })),
}));

export const DEFAULT_AGE_GROUP = "2-3-thn";

export const ageWaMessage = (group) =>
    `Halo YAMET Palembang Dempo, anak saya usia ${group.long}. Saya ingin bertanya apakah tumbuh kembangnya sudah sesuai usia.`;
