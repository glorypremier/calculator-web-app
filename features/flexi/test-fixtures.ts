import { GENDERS } from "@/lib/gender";
import { MAX_AGE, MIN_AGE, PLAN_ROWS, type Currency } from "./constants";
import { buildCurrencyRates, type RateIndex } from "./rates";

export const HEADER = [
  "gender",
  "age",
  "plan",
  "term",
  "ppp",
  "100",
  "200",
  "500",
];

export function contributionFor(rowIndex: number, age: number, column: number) {
  return 1_000_000 + rowIndex * 100_000 + age * 1_000 + column * 500_000;
}

function cellsFor(plan: string, rowIndex: number, age: number): string[] {
  return [0, 1, 2].map((column) => {
    if (plan === "Amanah" && (age < 18 || (age < 40 && column === 0)))
      return "";
    return String(contributionFor(rowIndex, age, column));
  });
}

export function validRows(): string[][] {
  const rows: string[][] = [];
  for (const gender of GENDERS) {
    for (let age = MIN_AGE; age <= MAX_AGE; age++) {
      PLAN_ROWS.forEach(({ plan, term, ppp }, rowIndex) => {
        rows.push([
          gender,
          String(age),
          plan,
          term,
          String(ppp),
          ...cellsFor(plan, rowIndex, age),
        ]);
      });
    }
  }
  return [HEADER, ...rows];
}

export function buildRates(): RateIndex {
  return Object.fromEntries(
    (["IDR", "USD"] as Currency[]).map((currency) => [
      currency,
      buildCurrencyRates(validRows(), currency),
    ]),
  ) as RateIndex;
}
