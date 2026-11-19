/* Money helpers for the calculation engine.
 *
 * All amounts inside the engine are whole øre (integers): 24.609,27 kr is 2460927.
 * Computers can't store most decimal numbers exactly (0.1 + 0.2 isn't 0.3), and on a payslip a
 * single øre off is a wrong answer, so we only turn amounts into kroner when showing them.
 *
 * Pure functions only: no screen, no storage, no network. Shared by the app and the tests.
 */

// half away from zero: 0.5 → 1, -0.5 → -1 (the way payroll rounds, unlike Math.round)
function half(x) {
  return Math.sign(x) * Math.round(Math.abs(x));
}

/** kroner (a number like 24609.27) → øre (2460927). Exact for anything written with 2 decimals. */
export function toOre(kr) {
  if (typeof kr !== "number" || !Number.isFinite(kr)) throw new TypeError("toOre: not a number: " + kr);
  // "24609.27e2" is read as an exact decimal, which avoids 24609.27 * 100 = 2460926.9999…
  return half(Number(kr + "e2"));
}

/** øre → kroner, as a number (for showing only, never for calculating further). */
export function toKr(ore) {
  return ore / 100;
}

/** percent of an amount, to the nearest øre: pct(100000, 8) = 8000 (8 % of 1.000 kr). */
export function pct(ore, percent) {
  return half(Number((ore * percent / 100).toFixed(6)));
}

/**
 * Round an amount to a step, the way payroll systems do.
 *   step: in øre. 100 = whole kroner, 1000 = whole 10 kr.
 *   mode: "nearest" (half away from zero), "down" (towards zero) or "up" (away from zero).
 * Example (DataLøn): AM-bidrag to whole kroner, taxable income down to 10 kr, A-skat up to whole kroner.
 */
export function roundTo(ore, step = 100, mode = "nearest") {
  if (!Number.isInteger(ore)) throw new TypeError("roundTo: øre must be a whole number: " + ore);
  if (!Number.isInteger(step) || step <= 0) throw new RangeError("roundTo: bad step: " + step);
  const sign = Math.sign(ore), a = Math.abs(ore), rest = a % step;
  if (rest === 0) return ore;
  const down = a - rest, up = down + step;
  const r = mode === "down" ? down : mode === "up" ? up : mode === "nearest" ? (rest * 2 >= step ? up : down) : NaN;
  if (Number.isNaN(r)) throw new RangeError("roundTo: bad mode: " + mode);
  return sign * r || 0;
}

const FORMATS = {
  da: new Intl.NumberFormat("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
};

/** øre → "24.609,27 kr" (Danish) or "24,609.27 kr" (English). */
export function formatKr(ore, lang = "da") {
  return (FORMATS[lang] || FORMATS.da).format(ore / 100) + " kr";
}
