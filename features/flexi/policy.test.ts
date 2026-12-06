import { describe, expect, it } from "vitest";
import {
  berkahPayouts,
  policyMilestones,
  policyPlan,
  termLabel,
  termYears,
} from "./policy";
import { INITIAL_SELECTION, normalizeSelection } from "./selection";

describe("terms", () => {
  it("converts each term to years of cover", () => {
    expect(termYears("YRT", 30)).toBe(1);
    expect(termYears("110", 30)).toBe(80);
    expect(termYears("25", 30)).toBe(25);
  });

  it("labels terms", () => {
    expect(termLabel("YRT")).toBe("1 tahun (YRT)");
    expect(termLabel("110", 30)).toBe("Hingga usia 110 (80 tahun)");
    expect(termLabel("110")).toBe("Hingga usia 110");
    expect(termLabel("35")).toBe("35 tahun");
  });
});

describe("berkahPayouts", () => {
  it("returns 20% at year 20 and 100% at year 30 up to entry age 60", () => {
    const regular = [
      { year: 20, percent: 20 },
      { year: 30, percent: 100 },
    ];
    expect(berkahPayouts(0)).toEqual(regular);
    expect(berkahPayouts(60)).toEqual(regular);
  });

  it("returns 30% at year 15 from entry age 61", () => {
    expect(berkahPayouts(61)).toEqual([{ year: 15, percent: 30 }]);
    expect(berkahPayouts(70)).toEqual([{ year: 15, percent: 30 }]);
  });
});

describe("policyMilestones", () => {
  const payouts = (age: number, ppp: number) =>
    policyMilestones("Berkah", "110", ppp, age)
      .filter((m) => m.label.startsWith("Kembali"))
      .map((m) => [m.label, m.age, m.note]);

  it("marks Berkah payouts between payment end and age 110", () => {
    expect(
      policyMilestones("Berkah", "110", 10, 30).map((m) => [m.label, m.age]),
    ).toEqual([
      ["Mulai", 30],
      ["Lunas", 40],
      ["Kembali 20%", 50],
      ["Kembali 100%", 60],
      ["Selesai", 110],
    ]);
  });

  it.each([5, 10, 15])(
    "shows the Berkah payout share for every %i-year payment term",
    (ppp) => {
      expect(payouts(60, ppp)).toEqual([
        ["Kembali 20%", 80, "Total kontribusi, akhir tahun polis ke-20"],
        ["Kembali 100%", 90, "Total kontribusi, akhir tahun polis ke-30"],
      ]);
      expect(payouts(61, ppp)).toEqual([
        ["Kembali 30%", 76, "Total kontribusi, akhir tahun polis ke-15"],
      ]);
    },
  );

  it("gives Amanah and Cermat no contribution return", () => {
    const labels = [
      ...policyMilestones("Amanah", "10", 10, 30),
      ...policyMilestones("Cermat", "25", 10, 30),
    ].map((m) => m.label);
    expect(labels.some((label) => label.startsWith("Kembali"))).toBe(false);
  });

  it("ends Cermat with the 100% UP maturity benefit", () => {
    const last = policyMilestones("Cermat", "15", 5, 40).at(-1);
    expect(last).toMatchObject({
      label: "Manfaat akhir",
      age: 55,
      tone: "benefit",
    });
  });

  it("merges payment end and cover end when they coincide", () => {
    expect(
      policyMilestones("Amanah", "YRT", 1, 30).map((m) => [m.label, m.age]),
    ).toEqual([
      ["Mulai", 30],
      ["Lunas & selesai", 31],
    ]);
  });
});

describe("policyPlan", () => {
  const UP = 1_000_000_000;

  it("returns a share of total contributions on Berkah", () => {
    expect(policyPlan("Berkah", "110", 10, 30, 19_100_000, UP)).toMatchObject({
      years: 80,
      payouts: [
        { year: 20, amount: 38_200_000, label: "20% total kontribusi" },
        { year: 30, amount: 191_000_000, label: "100% total kontribusi" },
      ],
    });
    expect(policyPlan("Berkah", "110", 5, 65, 10_000_000, UP).payouts).toEqual([
      { year: 15, amount: 15_000_000, label: "30% total kontribusi" },
    ]);
  });

  it("pays 100% UP at the end of the term on Cermat", () => {
    expect(policyPlan("Cermat", "25", 10, 30, 46_800_000, UP).payouts).toEqual([
      { year: 25, amount: UP, label: "100% UP" },
    ]);
  });

  it("pays nothing back on Amanah", () => {
    expect(policyPlan("Amanah", "YRT", 1, 30, 4_300_000, UP)).toMatchObject({
      years: 1,
      payouts: [],
    });
  });
});

describe("normalizeSelection", () => {
  it("picks the first term and payment term a plan offers", () => {
    expect(
      normalizeSelection({ ...INITIAL_SELECTION, plan: "Amanah" }),
    ).toMatchObject({
      term: "YRT",
      ppp: 1,
    });
  });

  it("keeps the payment term when the new term offers it", () => {
    expect(
      normalizeSelection({ ...INITIAL_SELECTION, plan: "Cermat" }),
    ).toMatchObject({
      term: "15",
      ppp: 10,
    });
    expect(
      normalizeSelection({
        ...INITIAL_SELECTION,
        plan: "Cermat",
        term: "15",
        ppp: 15,
      }),
    ).toMatchObject({ term: "15", ppp: 5 });
  });
});
