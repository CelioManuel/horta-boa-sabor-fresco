import { describe, expect, test } from "bun:test";
import { normalizeQuantity } from "../src/lib/quantity";

describe("exact package quantities", () => {
  test("preserves a directly entered quantity of 25", () => {
    expect(normalizeQuantity(25, 50)).toBe(25);
  });
  test("keeps zero and negative quantities at one", () => {
    expect(normalizeQuantity(0, 50)).toBe(1);
    expect(normalizeQuantity(-10, 50)).toBe(1);
  });
  test("limits quantities to available stock", () => {
    expect(normalizeQuantity(50, 20)).toBe(20);
  });
  test("accepts only whole packages", () => {
    expect(normalizeQuantity(5.8, 20)).toBe(5);
  });
  test("recovers an empty or invalid entry", () => {
    expect(normalizeQuantity(Number.NaN, 20)).toBe(1);
  });
});