import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateValuation } from "../src/utils/valuationCalculator";
import { carModels } from "../src/utils/carData";

const baseParams = {
  make: "maruti",
  model: "swift",
  year: 2022,
  kilometers: 30000,
  ownerNumber: 1,
  fuelType: "petrol",
  transmission: "manual",
  bodyType: "hatchback",
  condition: "good" as const,
  accidentHistory: false,
  serviceRecords: true,
  hasMechanicalIssues: false,
  hasPaintWork: false,
  hasDents: false,
  registrationState: "pb",
  registrationCity: "ludhiana",
  challanPending: false,
  insuranceType: "comprehensive",
  purchasePrice: 850000,
};

describe("valuationCalculator", () => {
  it("computes a valid valuation within range on happy path", () => {
    const res = calculateValuation(baseParams);
    assert.ok(Number.isFinite(res.estimatedValue) && res.estimatedValue >= 50000);
    assert.ok(res.valueRange.min <= res.estimatedValue);
    assert.ok(res.estimatedValue <= res.valueRange.max);
  });

  it("handles NaN, Infinity, and fractional years without throwing", () => {
    for (const badYear of [NaN, Infinity, -Infinity, 2022.5, 1900, 2099]) {
      const res = calculateValuation({ ...baseParams, year: badYear });
      assert.ok(Number.isFinite(res.estimatedValue), `Expected finite value for year=${badYear}`);
      assert.ok(res.estimatedValue >= 50000);
    }
  });

  it("clamps negative or NaN kilometers so they never award a low-mileage bonus", () => {
    const neg = calculateValuation({ ...baseParams, kilometers: -50000 });
    const zero = calculateValuation({ ...baseParams, kilometers: 0 });
    const nanKm = calculateValuation({ ...baseParams, kilometers: NaN });
    assert.equal(neg.estimatedValue, zero.estimatedValue);
    assert.ok(Number.isFinite(nanKm.estimatedValue));
    assert.ok((neg.multiplierBreakdown?.kmMultiplier ?? 0) <= 1.15);
  });

  it("reflects vehicle condition (excellent > good > fair > poor)", () => {
    const exc = calculateValuation({ ...baseParams, condition: "excellent" });
    const good = calculateValuation({ ...baseParams, condition: "good" });
    const fair = calculateValuation({ ...baseParams, condition: "fair" });
    const poor = calculateValuation({ ...baseParams, condition: "poor" });
    assert.ok(exc.estimatedValue > good.estimatedValue, `excellent (${exc.estimatedValue}) should exceed good (${good.estimatedValue})`);
    assert.ok(good.estimatedValue > fair.estimatedValue, `good (${good.estimatedValue}) should exceed fair (${fair.estimatedValue})`);
    assert.ok(fair.estimatedValue > poor.estimatedValue, `fair (${fair.estimatedValue}) should exceed poor (${poor.estimatedValue})`);
  });

  it("reflects transmission type (automatic > manual)", () => {
    const manual = calculateValuation({ ...baseParams, transmission: "manual" });
    const automatic = calculateValuation({ ...baseParams, transmission: "automatic" });
    assert.ok(automatic.estimatedValue > manual.estimatedValue, `automatic (${automatic.estimatedValue}) should exceed manual (${manual.estimatedValue})`);
  });

  it("ignores unrealistically tiny purchasePrice (<50000) so depreciation is never absurdly negative", () => {
    const res = calculateValuation({ ...baseParams, purchasePrice: 1000 });
    assert.ok((res.depreciation ?? 0) >= 0, `Expected non-negative depreciation, got ${res.depreciation}`);
    assert.ok((res.depreciationPercentage ?? 0) >= 0, `Expected non-negative depreciationPercentage, got ${res.depreciationPercentage}`);
  });

  it("produces deterministic comparables across identical invocations", () => {
    const a = calculateValuation(baseParams);
    const b = calculateValuation(baseParams);
    assert.deepEqual(a.comparables, b.comparables);
  });

  it("maps every model in carData to an explicit baseValue instead of the 11.5L/55L fallback", () => {
    // Models whose genuine ex-showroom base happens to be 11.5L or 55L
    const genuineFallbackPriceModels = new Set([
      "maruti-brezza", "maruti-ciaz", "volkswagen-vento", "skoda-rapid",
      "honda-wr-v", "honda-wrv", "toyota-urban-cruiser", "toyota-urban_cruiser",
      "mercedes-gla", "audi-a4", "mini-cooper-se", "mini-countryman",
      "hyundai-aura", "renault-duster", "citroen-c3-aircross", "mahindra-xuv3xo",
    ]);
    // Check notable models that previously fell back to 11.5L or 55L
    const renaultKwid = calculateValuation({ ...baseParams, make: "renault", model: "kwid", purchasePrice: undefined });
    assert.ok(renaultKwid.originalValue! < 800000, `renault-kwid should not fall back to 11.5L (got ${renaultKwid.originalValue})`);

    const bydSeal = calculateValuation({ ...baseParams, make: "byd", model: "seal", purchasePrice: undefined });
    assert.ok(bydSeal.originalValue! > 3000000, `byd-seal should not fall back to 11.5L (got ${bydSeal.originalValue})`);

    const jeepWrangler = calculateValuation({ ...baseParams, make: "jeep", model: "wrangler", purchasePrice: undefined });
    assert.ok(jeepWrangler.originalValue! > 5000000, `jeep-wrangler should not fall back to 11.5L (got ${jeepWrangler.originalValue})`);

    const scorpioN = calculateValuation({ ...baseParams, make: "mahindra", model: "scorpioN", purchasePrice: undefined });
    assert.ok(scorpioN.originalValue! >= 1400000, `mahindra-scorpioN should map cleanly (got ${scorpioN.originalValue})`);

    const unmapped = carModels.filter((m) => {
      const key = `${m.makeId}-${m.id}`;
      if (genuineFallbackPriceModels.has(key)) return false;
      const r = calculateValuation({ ...baseParams, make: m.makeId, model: m.id, purchasePrice: undefined });
      return r.originalValue === 1150000 || r.originalValue === 5500000;
    });
    assert.equal(unmapped.length, 0, `Unmapped models falling back to 11.5L/55L: ${unmapped.map(m => `${m.makeId}-${m.id}`).join(", ")}`);
  });
});
