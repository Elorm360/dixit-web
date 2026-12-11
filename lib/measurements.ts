/**
 * The body measurements DIXIT asks for. Shared by the "How to measure" page,
 * the optional section of the consultation form, the enquiry email and the
 * dashboard. The numbers match the markers on the measurement chart.
 */
export const MEASUREMENTS = [
  { key: "neck", label: "Neck", part: "top", how: "Around the base of the neck, where a collar sits. Keep one finger under the tape." },
  { key: "shoulder", label: "Shoulder", part: "top", how: "Across the back, from the edge of one shoulder to the edge of the other." },
  { key: "chest", label: "Chest", part: "top", how: "Around the fullest part of the chest, under the arms, tape level all round." },
  { key: "stomach", label: "Stomach", part: "top", how: "Around the fullest part of the stomach, usually at the navel. Breathe normally." },
  { key: "top_length", label: "Top length", part: "top", how: "From the top of the shoulder, next to the neck, down to where the top or kaftan should end." },
  { key: "sleeve", label: "Sleeve length", part: "top", how: "From the edge of the shoulder down to the wrist bone, arm relaxed at your side." },
  { key: "arm", label: "Around arm", part: "top", how: "Around the fullest part of the upper arm." },
  { key: "wrist", label: "Wrist", part: "top", how: "Around the wrist, just below the wrist bone." },
  { key: "waist", label: "Trouser waist", part: "trousers", how: "Around where you wear your trousers, usually just above the hip bones." },
  { key: "hips", label: "Hips", part: "trousers", how: "Around the fullest part of the seat, feet together." },
  { key: "thigh", label: "Thigh", part: "trousers", how: "Around the fullest part of one thigh, just below the crotch." },
  { key: "trouser_length", label: "Trouser length", part: "trousers", how: "From the trouser waist, down the outside of the leg, to where the trousers should end." },
  { key: "bottom", label: "Trouser bottom", part: "trousers", how: "Around the trouser opening at the ankle. Easiest to measure from a pair you like." },
] as const;

export type MeasurementKey = (typeof MEASUREMENTS)[number]["key"];

export const MEASUREMENT_UNITS = [
  { value: "in", label: "Inches" },
  { value: "cm", label: "Centimetres" },
] as const;

export type MeasurementUnit = (typeof MEASUREMENT_UNITS)[number]["value"];

/** As stored on an enquiry: the unit plus any measurements the client gave. */
export type Measurements = { unit: MeasurementUnit; values: Partial<Record<MeasurementKey, number>> };

const MAX = { in: 120, cm: 300 } as const;

/**
 * Reads the optional measurement fields ("m_chest", "measure_unit"…) from a
 * submitted form. Returns null when nothing was filled in, or an error message.
 */
export function parseMeasurements(body: Record<string, unknown>): { value: Measurements | null } | { error: string } {
  const unit: MeasurementUnit = body.measure_unit === "cm" ? "cm" : "in";
  const values: Measurements["values"] = {};
  for (const m of MEASUREMENTS) {
    const raw = typeof body[`m_${m.key}`] === "string" ? (body[`m_${m.key}`] as string).trim().replace(",", ".") : "";
    if (!raw) continue;
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0 || n > MAX[unit]) return { error: `${m.label}: please enter a number in ${unit === "in" ? "inches" : "centimetres"}.` };
    values[m.key] = Math.round(n * 10) / 10;
  }
  return { value: Object.keys(values).length ? { unit, values } : null };
}

/** "Chest 40 in" lines for emails, exports and the dashboard. */
export function measurementRows(m: Measurements | null | undefined) {
  if (!m?.values) return [];
  return MEASUREMENTS.map((d, i) => ({ key: d.key, number: i + 1, label: d.label, value: m.values[d.key] }))
    .filter((r) => r.value != null)
    .map((r) => ({ ...r, value: `${r.value} ${m.unit}` }));
}
