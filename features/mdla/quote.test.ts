import { describe, expect, it } from "vitest";
import { PLAN_ROWS } from "./constants";
import { hasCover, isTermAvailable, quoteFor } from "./quote";
import { INITIAL_SELECTION, type Selection } from "./selection";
import { buildFixtureRates, premiumFor } from "./test-fixtures";

const rates = buildFixtureRates();

function selection(patch: Partial<Selection>): Selection {
  return { ...INITIAL_SELECTION, ...patch };
}

describe("isTermAvailable", () => {
  it("offers a term only while cover ends by age 110", () => {
    expect(isTermAvailable(rates, "M", 60, "C", "50")).toBe(true);
    expect(isTermAvailable(rates, "M", 61, "C", "50")).toBe(false);
    expect(isTermAvailable(rates, "F", 70, "A", "30")).toBe(true);
  });
});

describe("quoteFor", () => {
  it("quotes the annual premium for the selection", () => {
    const index = PLAN_ROWS.findIndex(
      (row) => row.plan === "B" && row.term === "20" && row.ppp === 10,
    );
    expect(quoteFor(rates, selection({ upIndex: 2 }), 30)).toEqual({
      status: "ok",
      annual: premiumFor(index, 30, 2),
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

  it("flags a term that runs past age 110 and names the longest one left", () => {
    expect(quoteFor(rates, selection({ plan: "C", term: "90" }), 45)).toEqual({
      status: "term-unavailable",
      longestTerm: "60",
    });
    expect(quoteFor(rates, selection({ plan: "B", term: "60" }), 70)).toEqual({
      status: "term-unavailable",
      longestTerm: "40",
    });
  });

  it("flags a sum assured below the minimum premium and names the lowest one", () => {
    expect(quoteFor(rates, selection({ upIndex: 0 }), 25)).toEqual({
      status: "below-minimum",
      lowestUpIndex: 1,
    });
  });
});

describe("hasCover", () => {
  it("is true only when the selected term covers the profile", () => {
    expect(hasCover(quoteFor(rates, selection({}), 30))).toBe(true);
    expect(hasCover(quoteFor(rates, selection({ upIndex: 0 }), 25))).toBe(true);
    expect(
      hasCover(quoteFor(rates, selection({ plan: "C", term: "90" }), 45)),
    ).toBe(false);
    expect(hasCover(quoteFor(rates, selection({}), 71))).toBe(false);
  });
});
