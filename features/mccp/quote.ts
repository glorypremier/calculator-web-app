import { isValidAge, lookupPremiums, type Rates } from "./rates";
import type { Selection } from "./selection";

export type Quote =
  | { status: "invalid-age" }
  | { status: "below-minimum"; lowestUpIndex: number | null }
  | { status: "ok"; annual: number };

export function hasCover(quote: Quote): boolean {
  return quote.status !== "invalid-age";
}

export function quoteFor(
  rates: Rates,
  selection: Selection,
  age: number,
): Quote {
  const { gender, plan, ppp, upIndex } = selection;
  if (!isValidAge(age)) return { status: "invalid-age" };

  const premiums = lookupPremiums(rates, gender, age, plan, ppp)!;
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
