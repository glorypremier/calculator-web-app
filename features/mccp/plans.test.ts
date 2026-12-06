import { describe, expect, it } from "vitest";
import { planCoverage } from "./plans";

const amounts = (plan: "1" | "2", sumAssured: number) =>
  Object.fromEntries(
    planCoverage(plan, sumAssured).map(({ id, amount }) => [id, amount]),
  );

describe("planCoverage", () => {
  it("pays 100% UP for Plan 1's three benefits only", () => {
    expect(amounts("1", 2_000_000_000)).toEqual({
      "late-stage": 2_000_000_000,
      death: 2_000_000_000,
      maturity: 2_000_000_000,
    });
  });

  it("adds Plan 2's accelerated benefits at 25% UP", () => {
    expect(amounts("2", 500_000_000)).toMatchObject({
      "early-stage": 125_000_000,
      icu: 125_000_000,
      "cancer-renewal": 125_000_000,
    });
  });

  it("caps ICU at Rp250 juta and the early-stage benefits at Rp1.5 M", () => {
    expect(amounts("2", 2_000_000_000)).toMatchObject({
      "early-stage": 500_000_000,
      icu: 250_000_000,
      "cancer-renewal": 500_000_000,
    });
    expect(amounts("2", 10_000_000_000)).toMatchObject({
      "late-stage": 10_000_000_000,
      "early-stage": 1_500_000_000,
      icu: 250_000_000,
      "cancer-renewal": 1_500_000_000,
    });
  });
});
