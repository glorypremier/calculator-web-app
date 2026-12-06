import { GENDERS } from "@/lib/gender";

export const CURRENCIES = ["IDR", "USD"] as const;
export const PLANS = ["Amanah", "Berkah", "Cermat"] as const;

export type Currency = (typeof CURRENCIES)[number];
export type Plan = (typeof PLANS)[number];
export type Term = "YRT" | "5" | "10" | "110" | "15" | "25" | "35";
export type PlanRow = { plan: Plan; term: Term; ppp: number };

export const COVER_TO_AGE = 110;

export const PLAN_TERMS: Record<Plan, { term: Term; ppps: number[] }[]> = {
  Amanah: [
    { term: "YRT", ppps: [1] },
    { term: "5", ppps: [5] },
    { term: "10", ppps: [10] },
  ],
  Berkah: [{ term: "110", ppps: [5, 10, 15] }],
  Cermat: [
    { term: "15", ppps: [5, 10] },
    { term: "25", ppps: [5, 10, 15] },
    { term: "35", ppps: [5, 10, 15] },
  ],
};

export const PLAN_ROWS: PlanRow[] = PLANS.flatMap((plan) =>
  PLAN_TERMS[plan].flatMap(({ term, ppps }) =>
    ppps.map((ppp) => ({ plan, term, ppp })),
  ),
);

export const MIN_AGE = 0;
export const MAX_AGE = 70;
export const AGE_COUNT = MAX_AGE - MIN_AGE + 1;

export const EXPECTED_ROWS = GENDERS.length * AGE_COUNT * PLAN_ROWS.length;

export const MIN_CONTRIBUTION: Record<Currency, Record<Plan, number>> = {
  IDR: { Amanah: 4_000_000, Berkah: 5_000_000, Cermat: 5_000_000 },
  USD: { Amanah: 400, Berkah: 500, Cermat: 500 },
};
