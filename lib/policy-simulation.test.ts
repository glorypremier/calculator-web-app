import { describe, expect, it } from "vitest";
import { simulatePolicy, totalContributions } from "./policy-simulation";

const UP = 1_000_000_000;
const berkah = {
  age: 30,
  annual: 19_100_000,
  ppp: 10,
  years: 80,
  sumAssured: UP,
  payouts: [
    { year: 20, amount: 38_200_000, label: "20%" },
    { year: 30, amount: 191_000_000, label: "100%" },
  ],
};

describe("simulatePolicy", () => {
  it("lists each year up to the last payout, then collapses the rest", () => {
    const rows = simulatePolicy(berkah);
    expect(rows).toHaveLength(31);
    expect(rows[0]).toMatchObject({
      fromYear: 1,
      fromAge: 31,
      contribution: 19_100_000,
      totalPaid: 19_100_000,
      deathBenefit: UP,
      payout: null,
    });
    expect(rows[9]).toMatchObject({ totalPaid: 191_000_000, paidOff: true });
    expect(rows[10]).toMatchObject({ contribution: 0, totalPaid: 191_000_000 });
    expect(rows[19].payout?.amount).toBe(38_200_000);
    expect(rows[29].payout?.amount).toBe(191_000_000);
    expect(rows[30]).toMatchObject({
      fromYear: 31,
      toYear: 80,
      fromAge: 61,
      toAge: 110,
      totalPaid: 191_000_000,
      payout: null,
    });
  });

  it("lists payment years then collapses the rest when nothing is paid out", () => {
    const rows = simulatePolicy({ ...berkah, years: 20, payouts: [] });
    expect(rows).toHaveLength(11);
    expect(rows.at(-1)).toMatchObject({ fromYear: 11, toYear: 20, toAge: 50 });
  });

  it("does not mark paid off when payment lasts the whole term", () => {
    const rows = simulatePolicy({ ...berkah, ppp: 10, years: 10, payouts: [] });
    expect(rows).toHaveLength(10);
    expect(rows.some((row) => row.paidOff)).toBe(false);
  });
});

describe("totalContributions", () => {
  it("caps payment years at the term", () => {
    expect(totalContributions(berkah)).toBe(191_000_000);
    expect(totalContributions({ ...berkah, ppp: 5, years: 1 })).toBe(
      19_100_000,
    );
  });
});
