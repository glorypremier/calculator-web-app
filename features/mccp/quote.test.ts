import { describe, expect, it } from "vitest";
import { hasCover, quoteFor } from "./quote";
import { INITIAL_SELECTION, type Selection } from "./selection";
import { buildFixtureRates, premiumFor, rowIndex } from "./test-fixtures";

const rates = buildFixtureRates();

function selection(patch: Partial<Selection>): Selection {
  return { ...INITIAL_SELECTION, ...patch };
}

describe("quoteFor", () => {
  it("quotes the annual premium for the selection", () => {
    expect(
      quoteFor(rates, selection({ plan: "2", ppp: "RP", upIndex: 2 }), 30),
    ).toEqual({
      status: "ok",
      annual: premiumFor(rowIndex("2", "RP"), 30, 2),
    });
  });

  it("flags an invalid age", () => {
    expect(quoteFor(rates, selection({}), Number.NaN)).toEqual({
      status: "invalid-age",
    });
    expect(quoteFor(rates, selection({}), 61)).toEqual({
      status: "invalid-age",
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
  it("is true for any valid age", () => {
    expect(hasCover(quoteFor(rates, selection({}), 30))).toBe(true);
    expect(hasCover(quoteFor(rates, selection({ upIndex: 0 }), 25))).toBe(true);
    expect(hasCover(quoteFor(rates, selection({}), 61))).toBe(false);
  });
});
