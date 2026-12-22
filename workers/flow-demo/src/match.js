// Matching and qualifying are plain rules, so the same inquiry always gives the same answer and each reason can be shown.
import { SCENARIOS } from "./scenarios.js";

const num = (v) => {
  if (v === null || v === undefined || v === "" || typeof v === "boolean") return null;
  const n = typeof v === "number" ? v : Number(String(v).replace(/[^0-9.]/g, "") || NaN);
  return Number.isFinite(n) ? n : null;
};
const bool = (v) => (v === true || v === "true" ? true : v === false || v === "false" ? false : null);
const text = (v) => {
  const s = typeof v === "string" ? v.trim() : "";
  return !s || /^(null|none|unknown|n\/a)$/i.test(s) ? null : s.slice(0, 80);
};
const pick = (v, list) => list.find((x) => x.toLowerCase() === String(v ?? "").trim().toLowerCase()) ?? null;

export function clean(key, raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const base = { name: text(r.name), date: text(r.date) };
  if (key === "apartments")
    return { ...base, bedrooms: num(r.bedrooms), budget: num(r.budget), area: pick(r.area, ["Midtown", "Eastside", "Riverside"]), pets: bool(r.pets), parking: bool(r.parking) || null };
  if (key === "cars")
    return { ...base, people: num(r.people), budget: num(r.budget), days: num(r.days), type: pick(r.type, ["compact", "sedan", "suv", "van"]), automatic: bool(r.automatic) || null };
  return { ...base, job: pick(r.job, ["plumbing", "hvac", "electrical"]), emergency: bool(r.emergency) === true, budget: num(r.budget), address: text(r.address) };
}

export function match(key, need) {
  const out = [];
  for (const it of SCENARIOS[key].items) {
    const why = [];
    const miss = [];
    const test = (ok, code) => (ok ? why : miss).push(code);
    if (need.budget !== null) test(it.price <= need.budget, "budget");
    if (key === "apartments") {
      if (need.bedrooms !== null) test(it.bedrooms === need.bedrooms, "bedrooms");
      if (need.area) test(it.area === need.area, "area");
      if (need.pets === true) test(it.pets, "pets");
      if (need.parking) test(it.parking, "parking");
    } else if (key === "cars") {
      if (need.people !== null) test(it.people >= need.people, "people");
      if (need.type) test(it.type === need.type, "type");
      if (need.automatic) test(it.automatic, "automatic");
    } else {
      if (!need.job || it.job !== need.job || it.emergency !== need.emergency) continue;
      why.push("job", need.emergency ? "today" : "slot");
    }
    // hard limits: never offer what cannot work
    if (miss.includes("pets") || miss.includes("people")) continue;
    if (key === "apartments" && need.bedrooms !== null && it.bedrooms < need.bedrooms) continue;
    if (why.length === 0) continue;
    out.push({ ...it, why, miss });
  }
  out.sort((a, b) => a.miss.length - b.miss.length || b.why.length - a.why.length || a.price - b.price);
  const full = out.filter((x) => !x.miss.length);
  return (full.length ? full : out.filter((x) => x.miss.length === 1)).slice(0, 2);
}

export function qualify(key, need, options, isInquiry) {
  const missing = SCENARIOS[key].ask.filter((f) => need[f] === null || need[f] === undefined);
  if (!isInquiry) return { status: "not_a_lead", missing: [] };
  if (need.emergency) return { status: "urgent", missing };
  if (options.length && !options[0].miss.length && missing.length <= 1) return { status: "hot", missing };
  if (missing.length >= 2) return { status: "needs_info", missing };
  return { status: options.length ? "warm" : "no_match", missing };
}
