import { GENDERS } from "@/lib/gender";
import { MAX_AGE, MIN_AGE, PLAN_ROWS } from "./constants";
import { buildRates } from "./rates";

export const HEADER = [
  "gender",
  "age",
  "plan",
  "term",
  "ppp",
  "500",
  "1000",
  "2000",
];

export const EXPECTED_ROWS =
  GENDERS.length * (MAX_AGE - MIN_AGE + 1) * PLAN_ROWS.length;

export function premiumFor(rowIndex: number, age: number, column: number) {
  return 5_000_000 + rowIndex * 100_000 + age * 1_000 + column * 500_000;
}

export function validRows(): string[][] {
  const rows: string[][] = [];
  for (const gender of GENDERS) {
    for (let age = MIN_AGE; age <= MAX_AGE; age++) {
      PLAN_ROWS.forEach(({ plan, term, ppp }, rowIndex) => {
        const cells = [0, 1, 2].map((column) =>
          age < 40 && column === 0
            ? ""
            : String(premiumFor(rowIndex, age, column)),
        );
        rows.push([gender, String(age), plan, term, ppp, ...cells]);
      });
    }
  }
  return [HEADER, ...rows];
}

export function buildFixtureRates() {
  return buildRates(validRows());
}

export function rowIndex(plan: string, ppp: string) {
  return PLAN_ROWS.findIndex((row) => row.plan === plan && row.ppp === ppp);
}
