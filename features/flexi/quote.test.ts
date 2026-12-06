import { describe, expect, it } from "vitest";
import { isPlanAvailable, planAgeRange, quoteFor } from "./quote";
import { planRowIndex } from "./rates";
import { INITIAL_SELECTION, type Selection } from "./selection";
import { buildRates, contributionFor } from "./test-fixtures";

const rates = buildRates();

function selection(patch: Partial<Selection>): Selection {
  return { ...INITIAL_SELECTION, ...patch };
}

describe("plan availability", () => {
  it("treats a plan with no data at an age as unavailable", () => {
    expect(isPlanAvailable(rates, "IDR", "F", 17, "Amanah")).toBe(false);
    expect(isPlanAvailable(rates, "IDR", "F", 18, "Amanah")).toBe(true);
    expect(isPlanAvailable(rates, "IDR", "F", 0, "Berkah")).toBe(true);
  });

  it("finds the ages a plan is offered", () => {
    expect(planAgeRange(rates, "USD", "M", "Amanah")).toEqual({
      min: 18,
      max: 70,
    });
    expect(planAgeRange(rates, "USD", "M", "Cermat")).toEqual({
      min: 0,
      max: 70,
    });
  });
});

describe("quoteFor", () => {
  it("quotes the annual contribution for the selection", () => {
    const index = planRowIndex("Berkah", "110", 10);
    expect(quoteFor(rates, selection({ upIndex: 2 }), 30)).toEqual({
      status: "ok",
      annual: contributionFor(index, 30, 2),
    });
  });

  it("flags an invalid age", () => {
    expect(quoteFor(rates, selection({}), Number.NaN)).toEqual({
      status: "invalid-age",
    });
    expect(quoteFor(rates, selection({}), 71)).toEqual({
      status: "invalid-age",
    });
  });

  it("flags a plan not offered at the age", () => {
    const amanah = selection({ plan: "Amanah", term: "YRT", ppp: 1 });
    expect(quoteFor(rates, amanah, 12)).toEqual({
      status: "plan-unavailable",
      ages: { min: 18, max: 70 },
    });
  });

  it("flags a sum assured below the minimum contribution and names the lowest one", () => {
    const amanah = selection({
      plan: "Amanah",
      term: "10",
      ppp: 10,
      upIndex: 0,
      currency: "USD",
    });
    expect(quoteFor(rates, amanah, 25)).toEqual({
      status: "below-minimum",
      minimum: 400,
      lowestUpIndex: 1,
    });
  });
});
