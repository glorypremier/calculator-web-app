export const PLANS = ["A", "B", "C"] as const;
export const TERMS = ["20", "30", "40", "50", "60", "70", "80", "90"] as const;
export const PPPS = [5, 10, 15, 20] as const;

export type Plan = (typeof PLANS)[number];
export type Term = (typeof TERMS)[number];
export type PlanRow = { plan: Plan; term: Term; ppp: number };

export const PLAN_TERMS: Record<Plan, Term[]> = {
  A: ["20", "30"],
  B: ["20", "30", "40", "50", "60"],
  C: [...TERMS],
};

export const PLAN_ROWS: PlanRow[] = PLANS.flatMap((plan) =>
  PLAN_TERMS[plan].flatMap((term) => PPPS.map((ppp) => ({ plan, term, ppp }))),
);

export const MIN_AGE = 0;
export const MAX_AGE = 70;
export const COVER_TO_AGE = 110;
export const MIN_PREMIUM = 5_000_000;
