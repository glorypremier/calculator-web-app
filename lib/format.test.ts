import { describe, expect, it } from "vitest";
import { formatCompactCurrency, formatCurrency, formatRupiah } from "./format";

describe("formatRupiah", () => {
  it("formats whole rupiah with dot separators", () => {
    expect(formatRupiah(6_150_800)).toBe("Rp 6.150.800");
  });

  it("drops fractional digits", () => {
    expect(formatRupiah(584_326.4)).toBe("Rp 584.326");
  });
});

describe("formatCurrency", () => {
  it("formats rupiah like formatRupiah", () => {
    expect(formatCurrency(36_800_000, "IDR")).toBe(formatRupiah(36_800_000));
  });

  it("shows whole dollars without cents and other amounts with cents", () => {
    expect(formatCurrency(13_374, "USD")).toBe("US$13.374");
    expect(formatCurrency(40.66, "USD")).toBe("US$40,66");
    expect(formatCurrency(1_270.5, "USD")).toBe("US$1.270,50");
  });
});

describe("formatCompactCurrency", () => {
  it("abbreviates rupiah amounts", () => {
    expect(formatCompactCurrency(1_500_000_000, "IDR")).toBe("Rp 1,5 M");
    expect(formatCompactCurrency(500_000_000, "IDR")).toBe("Rp 500 jt");
  });

  it("abbreviates dollar amounts with a plain $ sign", () => {
    expect(formatCompactCurrency(100_000, "USD")).toBe("$100 rb");
    expect(formatCompactCurrency(1_000_000, "USD")).toBe("$1 jt");
    expect(formatCompactCurrency(5_000_000, "USD")).toBe("$5 jt");
  });

  it("never shows a trailing ,0 for whole units", () => {
    expect(formatCompactCurrency(1_000_000_000, "IDR")).toBe("Rp 1 M");
    expect(formatCompactCurrency(10_000_000_000, "IDR")).toBe("Rp 10 M");
  });
});
