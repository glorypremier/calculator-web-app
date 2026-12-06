import {
  isAgeWithin,
  lookupAmounts,
  parseDatamaster,
  type Amounts,
  type Datamaster,
  type DatamasterSpec,
} from "@/lib/datamaster";
import type { Gender } from "@/lib/gender";
import { MAX_AGE, MIN_AGE, PLAN_ROWS, type Plan, type Term } from "./constants";

export type Rates = Datamaster;

const SPEC: DatamasterSpec = {
  name: "Tabel premi MDLA",
  rows: PLAN_ROWS,
  minAge: MIN_AGE,
  maxAge: MAX_AGE,
};

export function isValidAge(age: number): boolean {
  return isAgeWithin(age, SPEC);
}

export function buildRates(rows: string[][]): Rates {
  return parseDatamaster(rows, SPEC);
}

export function lookupPremiums(
  rates: Rates,
  gender: Gender,
  age: number,
  plan: Plan,
  term: Term,
  ppp: number,
): Amounts | null {
  return lookupAmounts(rates, SPEC, gender, age, plan, term, ppp);
}
