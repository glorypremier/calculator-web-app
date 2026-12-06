import type { Gender } from "@/lib/gender";
import { PLAN_TERMS, PPPS, type Plan, type Term } from "./constants";
import { isValidAge, lookupPremiums, type Rates } from "./rates";
import type { Selection } from "./selection";

export type Quote =
  | { status: "invalid-age" }
  | { status: "term-unavailable"; longestTerm: Term | null }
  | { status: "below-minimum"; lowestUpIndex: number | null }
  | { status: "ok"; annual: number };

export function hasCover(quote: Quote): boolean {
  return quote.status === "ok" || quote.status === "below-minimum";
}

export function isTermAvailable(
  rates: Rates,
  gender: Gender,
  age: number,
  plan: Plan,
  term: Term,
): boolean {
  return PPPS.some((ppp) =>
    lookupPremiums(rates, gender, age, plan, term, ppp)?.some(
      (value) => value !== null,
    ),
  );
}

export function quoteFor(
  rates: Rates,
  selection: Selection,
  age: number,
): Quote {
  const { gender, plan, term, ppp, upIndex } = selection;
  if (!isValidAge(age)) return { status: "invalid-age" };

  if (!isTermAvailable(rates, gender, age, plan, term)) {
    const available = PLAN_TERMS[plan].filter((option) =>
      isTermAvailable(rates, gender, age, plan, option),
    );
    return {
      status: "term-unavailable",
      longestTerm: available.at(-1) ?? null,
    };
  }

  const premiums = lookupPremiums(rates, gender, age, plan, term, ppp)!;
  const annual = premiums[upIndex];
  if (annual == null) {
    const lowest = premiums.findIndex((value) => value !== null);
    return {
      status: "below-minimum",
      lowestUpIndex: lowest === -1 ? null : lowest,
    };
  }

  return { status: "ok", annual };
}
