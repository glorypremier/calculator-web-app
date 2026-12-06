import { describe, expect, it } from "vitest";
import { frequencyAmount, frequencyDiscount } from "./frequency";

describe("frequencyAmount", () => {
  it("applies the draft factors and rounds rupiah to whole numbers", () => {
    expect(frequencyAmount(6_900_000, "annual", "IDR")).toBe(6_900_000);
    expect(frequencyAmount(6_900_000, "semiannual", "IDR")).toBe(3_622_500);
    expect(frequencyAmount(6_900_000, "quarterly", "IDR")).toBe(1_897_500);
    expect(frequencyAmount(6_900_000, "monthly", "IDR")).toBe(655_500);
    expect(frequencyAmount(19_100_001, "monthly", "IDR")).toBe(1_814_500);
  });

  it("rounds dollars to cents", () => {
    expect(frequencyAmount(428, "monthly", "USD")).toBe(40.66);
    expect(frequencyAmount(13_374, "quarterly", "USD")).toBe(3_677.85);
  });
});

describe("frequencyDiscount", () => {
  it("compares each price against paying monthly", () => {
    const discount = (
      price: number,
      id: "annual" | "semiannual" | "quarterly",
    ) => frequencyDiscount(price, 3_287_000, id, "IDR");

    expect(discount(34_600_000, "annual")).toEqual({
      normal: 39_444_000,
      saving: 4_844_000,
      percent: 12.3,
    });
    expect(discount(18_165_000, "semiannual")?.saving).toBe(1_557_000);
    expect(discount(9_515_000, "quarterly")?.saving).toBe(346_000);
  });

  it("keeps dollar cents", () => {
    expect(frequencyDiscount(428, 40.66, "annual", "USD")).toMatchObject({
      normal: 487.92,
      saving: 59.92,
    });
  });

  it("has no discount for monthly payments", () => {
    expect(frequencyDiscount(655_500, 655_500, "monthly", "IDR")).toBeNull();
  });
});
