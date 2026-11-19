import { test } from "node:test";
import assert from "node:assert/strict";
import { toOre, toKr, pct, roundTo, formatKr } from "../www/js/engine/money.js";

test("toOre is exact for amounts with 2 decimals", () => {
  assert.equal(toOre(24609.27), 2460927);
  assert.equal(toOre(0.1 + 0.2), 30);     // 0.30000000000000004 still becomes 30 øre
  assert.equal(toOre(1.005), 101);        // half away from zero, not 100
  assert.equal(toOre(-1.005), -101);
  assert.equal(toOre(0), 0);
  assert.throws(() => toOre(NaN), TypeError);
  assert.throws(() => toOre("12"), TypeError);
});

test("toKr turns øre back into kroner", () => {
  assert.equal(toKr(2460927), 24609.27);
});

test("pct rounds to the nearest øre", () => {
  assert.equal(pct(100000, 8), 8000);     // 8 % of 1.000 kr = 80 kr
  assert.equal(pct(12345, 8), 988);       // 9,876 øre → 988
  assert.equal(pct(-12345, 8), -988);
  assert.equal(pct(3000000, 37), 1110000);
});

test("roundTo follows payroll rounding (DataLøn examples)", () => {
  // AM-bidrag to whole kroner, nearest
  assert.equal(roundTo(196850, 100, "nearest"), 196900);
  assert.equal(roundTo(196849, 100, "nearest"), 196800);
  // taxable income down to the nearest 10 kr
  assert.equal(roundTo(2263999, 1000, "down"), 2263000);
  // A-skat up to whole kroner
  assert.equal(roundTo(837601, 100, "up"), 837700);
  assert.equal(roundTo(837600, 100, "up"), 837600);
  // negative amounts mirror positive ones; no -0
  assert.equal(roundTo(-150, 100, "nearest"), -200);
  assert.equal(roundTo(-50, 100, "down"), 0);
  assert.ok(Object.is(roundTo(-50, 100, "down"), 0));
  assert.throws(() => roundTo(1.5), TypeError);
  assert.throws(() => roundTo(100, 0), RangeError);
  assert.throws(() => roundTo(150, 100, "sideways"), RangeError);
});

test("formatKr writes amounts the Danish or English way", () => {
  assert.equal(formatKr(2460927), "24.609,27 kr");
  assert.equal(formatKr(2460927, "en"), "24,609.27 kr");
  assert.equal(formatKr(-5000), "-50,00 kr");
  assert.equal(formatKr(0), "0,00 kr");
});
