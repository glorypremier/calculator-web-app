import type { Gender } from "@/lib/gender";
import {
  MAX_AGE,
  MIN_AGE,
  MIN_CONTRIBUTION,
  PLAN_ROWS,
  type Currency,
  type Plan,
} from "./constants";
import { isValidAge, lookupContributions, type RateIndex } from "./rates";
import type { Selection } from "./selection";

export type AgeRange = { min: number; max: number };

export type Quote =
  | { status: "invalid-age" }
  | { status: "plan-unavailable"; ages: AgeRange | null }
  | { status: "below-minimum"; minimum: number; lowestUpIndex: number | null }
  | { status: "ok"; annual: number };

export function isPlanAvailable(
  rates: RateIndex,
  currency: Currency,
  gender: Gender,
  age: number,
  plan: Plan,
): boolean {
  return PLAN_ROWS.some(
    (row) =>
      row.plan === plan &&
      lookupContributions(
        rates,
        currency,
        gender,
        age,
        plan,
        row.term,
        row.ppp,
      )?.some((value) => value !== null),
  );
}

export function planAgeRange(
  rates: RateIndex,
  currency: Currency,
  gender: Gender,
  plan: Plan,
): AgeRange | null {
  const ages = Array.from(
    { length: MAX_AGE - MIN_AGE + 1 },
    (_, i) => MIN_AGE + i,
  ).filter((age) => isPlanAvailable(rates, currency, gender, age, plan));
  return ages.length ? { min: ages[0], max: ages[ages.length - 1] } : null;
}

export function quoteFor(
  rates: RateIndex,
  selection: Selection,
  age: number,
): Quote {
  const { currency, gender, plan, term, ppp, upIndex } = selection;
  if (!isValidAge(age)) return { status: "invalid-age" };

  if (!isPlanAvailable(rates, currency, gender, age, plan)) {
    return {
      status: "plan-unavailable",
      ages: planAgeRange(rates, currency, gender, plan),
    };
  }

  const contributions = lookupContributions(
    rates,
    currency,
    gender,
    age,
    plan,
    term,
    ppp,
  )!;
  const annual = contributions[upIndex];
  if (annual == null) {
    const lowest = contributions.findIndex((value) => value !== null);
    return {
      status: "below-minimum",
      minimum: MIN_CONTRIBUTION[currency][plan],
      lowestUpIndex: lowest === -1 ? null : lowest,
    };
  }

  return { status: "ok", annual };
}
