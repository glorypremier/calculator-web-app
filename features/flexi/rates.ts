import {
  datamasterRowIndex,
  isAgeWithin,
  lookupAmounts,
  parseDatamaster,
  type Amounts,
  type Datamaster,
  type DatamasterSpec,
} from "@/lib/datamaster";
import type { Gender } from "@/lib/gender";
import {
  MAX_AGE,
  MIN_AGE,
  PLAN_ROWS,
  type Currency,
  type Plan,
  type Term,
} from "./constants";

export type Contributions = Amounts;
export type CurrencyRates = Datamaster;
export type RateIndex = Record<Currency, CurrencyRates>;

const SPEC: DatamasterSpec = {
  name: "Tabel kontribusi",
  rows: PLAN_ROWS,
  minAge: MIN_AGE,
  maxAge: MAX_AGE,
};

export function isValidAge(age: number): boolean {
  return isAgeWithin(age, SPEC);
}

export function planRowIndex(plan: string, term: string, ppp: number): number {
  return datamasterRowIndex(SPEC, plan, term, ppp);
}

export function lookupContributions(
  rates: RateIndex,
  currency: Currency,
  gender: Gender,
  age: number,
  plan: Plan,
  term: Term,
  ppp: number,
): Contributions | null {
  return lookupAmounts(rates[currency], SPEC, gender, age, plan, term, ppp);
}

export function buildCurrencyRates(
  rows: string[][],
  currency: Currency,
): CurrencyRates {
  return parseDatamaster(rows, { ...SPEC, name: `${SPEC.name} ${currency}` });
}
