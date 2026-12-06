export const PLANS = ["1", "2"] as const;
export const PPPS = ["10", "15", "20", "RP"] as const;

export type Plan = (typeof PLANS)[number];
export type Ppp = (typeof PPPS)[number];
export type PlanRow = { plan: Plan; term: string; ppp: Ppp };

export const COVER_TO_AGE = 85;

export const PLAN_ROWS: PlanRow[] = PLANS.flatMap((plan) =>
  PPPS.map((ppp) => ({ plan, term: String(COVER_TO_AGE), ppp })),
);

export const MIN_AGE = 0;
export const MAX_AGE = 60;
export const MIN_PREMIUM = 5_000_000;
