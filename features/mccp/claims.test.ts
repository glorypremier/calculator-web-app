import { describe, expect, it } from "vitest";
import { claimScenarios } from "./claims";

const M = 1_000_000_000;
const byId = (plan: "1" | "2", sumAssured: number) =>
  Object.fromEntries(
    claimScenarios(plan, sumAssured).map((scenario) => [scenario.id, scenario]),
  );
const amounts = (scenario: ReturnType<typeof claimScenarios>[number]) =>
  scenario.rows.map(({ amount }) => amount);

describe("claimScenarios", () => {
  it("lists seven scenarios, the first four for Plan 2 only", () => {
    expect(
      claimScenarios("2", M).map(({ id, plan2Only }) => [id, plan2Only]),
    ).toEqual([
      ["early-cancer", true],
      ["early-heart", true],
      ["icu", true],
      ["cancer-renewal", true],
      ["late-stage", false],
      ["death", false],
      ["maturity", false],
    ]);
  });

  it("matches the UP 1 M example on Plan 2", () => {
    const scenarios = byId("2", M);
    expect(amounts(scenarios["early-cancer"])).toEqual([M, 250e6, 750e6]);
    expect(amounts(scenarios.icu)).toEqual([M, 250e6, 750e6]);
    expect(amounts(scenarios["cancer-renewal"])).toEqual([250e6, 250e6, 500e6]);
    expect(amounts(scenarios["late-stage"])).toEqual([M, M, 250e6, 750e6]);
    expect(amounts(scenarios.death)).toEqual([M, 250e6, 750e6]);
  });

  it("scales with UP and caps ICU at Rp250 juta", () => {
    const scenarios = byId("2", 2 * M);
    expect(amounts(scenarios["early-heart"])).toEqual([2 * M, 500e6, 1.5 * M]);
    expect(amounts(scenarios.icu)).toEqual([2 * M, 250e6, 1.75 * M]);
  });

  it("pays full UP without a prior accelerated claim on Plan 1", () => {
    const scenarios = byId("1", M);
    expect(amounts(scenarios["late-stage"])).toEqual([M, M, M]);
    expect(amounts(scenarios.death)).toEqual([M, M]);
  });
});
