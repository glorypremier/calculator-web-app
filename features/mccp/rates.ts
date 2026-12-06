import {
  isAgeWithin,
  lookupAmounts,
  parseDatamaster,
  type Amounts,
  type Datamaster,
  type DatamasterSpec,
} from "@/lib/datamaster";
import type { Gender } from "@/lib/gender";
import {
  COVER_TO_AGE,
  MAX_AGE,
  MIN_AGE,
  PLAN_ROWS,
  type Plan,
  type Ppp,
} from "./constants";

export type Rates = Datamaster;

const SPEC: DatamasterSpec = {
  name: "Tabel premi MCCP",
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
  ppp: Ppp,
): Amounts | null {
  return lookupAmounts(
    rates,
    SPEC,
    gender,
    age,
    plan,
    String(COVER_TO_AGE),
    ppp,
  );
}
