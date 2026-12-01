import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validatePlate, normalizePlate, formatPlate } from "../src/lib/plate";
import { slugify, toPublicSlug, resolveLegacySlug } from "../src/lib/articleSlug";
import { escapeHtml, sanitizeHref } from "../src/lib/sanitize";

describe("NumberPlateInput validation & DB alignment", () => {
  it("accepts valid standard, BH, defense, diplomatic, and temporary plates", () => {
    assert.equal(validatePlate("PB10AB1234", { category: null, vintageMode: false }).valid, true);
    assert.equal(validatePlate("22BH1234AB", { category: null, vintageMode: false }).valid, true);
    assert.equal(validatePlate("05D123456H", { category: null, vintageMode: false }).valid, true);
    assert.equal(validatePlate("27CD45", { category: null, vintageMode: false }).valid, true);
    assert.equal(validatePlate("PB10TR1234", { category: null, vintageMode: false }).valid, true);
  });

  it("rejects vintage plates shorter than 4 chars to match DB CHECK (length BETWEEN 4 AND 20)", () => {
    assert.equal(validatePlate("PB", { category: null, vintageMode: true }).valid, false);
    assert.equal(validatePlate("PB1", { category: null, vintageMode: true }).valid, false);
    assert.equal(validatePlate("PB12", { category: null, vintageMode: true }).valid, true);
  });

  it("normalizes and formats without catastrophic ReDoS backtracking", () => {
    const t0 = performance.now();
    const norm = normalizePlate("pb-10 ab 1234" + "X".repeat(50000));
    formatPlate("A".repeat(10000));
    assert.ok(norm.length <= 13);
    assert.ok(performance.now() - t0 < 50);
  });
});

describe("Sanitization helpers (XSS / unsafe URI defense)", () => {
  it("escapes HTML special characters in report fields", () => {
    const escaped = escapeHtml(`<img src=x onerror="alert('xss')">&`);
    assert.equal(escaped.includes("<"), false);
    assert.equal(escaped.includes(">"), false);
    assert.equal(escaped.includes('"'), false);
    assert.equal(escaped.includes("'"), false);
  });

  it("blocks javascript:, data:, vbscript:, and protocol-relative URLs in sanitizeHref", () => {
    assert.equal(sanitizeHref("javascript:alert(1)"), null);
    assert.equal(sanitizeHref("  JaVaScRiPt:alert(1)"), null);
    assert.equal(sanitizeHref("data:text/html,<script>alert(1)</script>"), null);
    assert.equal(sanitizeHref("vbscript:msgbox(1)"), null);
    assert.equal(sanitizeHref("//evil.example/phish"), null);
    assert.equal(sanitizeHref("https://carpricepro.in/articles"), "https://carpricepro.in/articles");
    assert.equal(sanitizeHref("mailto:info@carpricepro.in"), "mailto:info@carpricepro.in");
    assert.equal(sanitizeHref("/brands"), "/brands");
  });
});

describe("Article slugs", () => {
  it("generates clean URL slugs and resolves legacy slugs", () => {
    assert.equal(slugify("What's New in 2026?!"), "whats-new-in-2026");
    assert.equal(
      resolveLegacySlug("how-to-get-the-best-price-when-selling-your-used-car"),
      "best-price-selling-used-car"
    );
    assert.equal(toPublicSlug("best-price-selling-used-car"), "how-to-get-the-best-price-when-selling-your-used-car");
  });
});
