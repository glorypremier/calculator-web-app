export type Payout = { year: number; amount: number; label: string };

export type PolicyPlan = {
  age: number;
  annual: number;
  ppp: number;
  years: number;
  sumAssured: number;
  payouts: Payout[];
};

export type SimulationRow = {
  fromYear: number;
  toYear: number;
  fromAge: number;
  toAge: number;
  contribution: number;
  totalPaid: number;
  deathBenefit: number;
  payout: Payout | null;
  paidOff: boolean;
};

export function totalContributions({ annual, ppp, years }: PolicyPlan): number {
  return annual * Math.min(ppp, years);
}

export function simulatePolicy(plan: PolicyPlan): SimulationRow[] {
  const { age, annual, ppp, years, sumAssured, payouts } = plan;
  const lastPayoutYear = Math.max(0, ...payouts.map(({ year }) => year));
  const listedYears = Math.min(years, Math.max(ppp, lastPayoutYear));

  const rows: SimulationRow[] = Array.from(
    { length: listedYears },
    (_, index) => {
      const year = index + 1;
      return {
        fromYear: year,
        toYear: year,
        fromAge: age + year,
        toAge: age + year,
        contribution: year <= ppp ? annual : 0,
        totalPaid: annual * Math.min(year, ppp),
        deathBenefit: sumAssured,
        payout: payouts.find((payout) => payout.year === year) ?? null,
        paidOff: year === ppp && ppp < years,
      };
    },
  );

  if (listedYears < years) {
    rows.push({
      fromYear: listedYears + 1,
      toYear: years,
      fromAge: age + listedYears + 1,
      toAge: age + years,
      contribution: 0,
      totalPaid: totalContributions(plan),
      deathBenefit: sumAssured,
      payout: null,
      paidOff: false,
    });
  }

  return rows;
}
