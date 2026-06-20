import { describe, it, expect } from "vitest";
import { products, featuredProducts, categoryArt, CATEGORIES } from "./products";

describe("product catalog invariants", () => {
  it("has products", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("every product id is unique", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every product belongs to a known category", () => {
    for (const p of products) {
      expect(CATEGORIES).toContain(p.category);
    }
  });

  it("every product has a positive price", () => {
    for (const p of products) {
      expect(p.price).toBeGreaterThan(0);
    }
  });

  it("featuredProducts only contains featured items", () => {
    expect(featuredProducts.length).toBeGreaterThan(0);
    for (const p of featuredProducts) {
      expect(p.featured).toBe(true);
    }
  });

  it("has category artwork for every category (no missing illustration)", () => {
    for (const c of CATEGORIES) {
      expect(categoryArt[c]).toMatch(/^\/products\/.+\.svg$/);
    }
  });
});
