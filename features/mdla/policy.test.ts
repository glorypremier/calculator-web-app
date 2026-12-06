import { describe, expect, it } from "vitest";
import { policyMilestones, policyPlan } from "./policy";
import { INITIAL_SELECTION, normalizeSelection } from "./selection";

const UP = 1_000_000_000;

describe("policyMilestones", () => {
  it("marks start, payment end and cover end", () => {
    expect(
      policyMilestones("A", "30", 10, 35, UP).map((m) => [
        m.label,
        m.age,
        m.note,
      ]),
    ).toEqual([
      ["Mulai", 35, "Usia masuk"],
      ["Lunas", 45, "Masa bayar 10 tahun"],
      ["Selesai", 65, "Tanpa manfaat akhir"],
    ]);
  });

  it("ends Plan B with the premium refund and Plan C with the sum assured", () => {
    expect(policyMilestones("B", "40", 5, 30, UP).at(-1)).toMatchObject({
      age: 70,
      note: "100% premi kembali",
      tone: "benefit",
    });
    expect(policyMilestones("C", "20", 5, 30, UP).at(-1)?.note).toMatch(
      /^100% UP · Rp\s?1\.000\.000\.000$/,
    );
  });

  it("merges payment end and cover end when they coincide", () => {
    expect(
      policyMilestones("A", "20", 20, 30, UP).map((m) => [m.label, m.age]),
    ).toEqual([
      ["Mulai", 30],
      ["Lunas & selesai", 50],
    ]);
  });
});

describe("policyPlan", () => {
  it("pays nothing back on plan A", () => {
    expect(policyPlan("A", "20", 10, 30, 7_000_000, UP).payouts).toEqual([]);
  });

  it("returns 100% of premiums at the end of the term on plan B", () => {
    expect(policyPlan("B", "20", 10, 30, 7_900_000, UP)).toMatchObject({
      years: 20,
      payouts: [{ year: 20, amount: 79_000_000, label: "100% premi" }],
    });
  });

  it("pays 100% UP at the end of the term on plan C", () => {
    expect(policyPlan("C", "30", 10, 30, 31_900_000, UP).payouts).toEqual([
      { year: 30, amount: UP, label: "100% UP" },
    ]);
  });
});

describe("normalizeSelection", () => {
  it("keeps a term the new plan offers", () => {
    expect(
      normalizeSelection({ ...INITIAL_SELECTION, plan: "C", term: "60" }),
    ).toMatchObject({ plan: "C", term: "60" });
  });

  it("falls back to the plan's first term", () => {
    expect(
      normalizeSelection({ ...INITIAL_SELECTION, plan: "A", term: "60" }),
    ).toMatchObject({ plan: "A", term: "20" });
  });
});
