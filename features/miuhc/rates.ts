import { GENDERS, type Gender } from "@/lib/gender";
import { isOneOf } from "@/lib/utils";
import {
  EXPECTED_ROWS,
  MAX_AGE,
  MIN_AGE,
  MONTHLY_RATIO,
  PLANS,
  SCHEMES,
  type Plan,
  type Scheme,
} from "./constants";

export type Rate = { annual: number; monthly: number };
export type RateIndex = Record<Scheme, Record<Plan, Record<Gender, Rate[]>>>;

type Column = "scheme" | "plan" | "gender" | "age" | "annual" | "monthly";

const COLUMN_ALIASES: Record<Column, string[]> = {
  scheme: ["scheme"],
  plan: ["plan"],
  gender: ["gender"],
  age: ["age"],
  annual: ["annual"],
  monthly: ["monthly", "montly"],
};

const MONTHLY_RATIO_TOLERANCE = 0.001;
const MAX_RATIO_BREAK_SHARE = 0.01;
const RATIO_BREAK_SAMPLE_SIZE = 10;

export function isValidAge(age: number): boolean {
  return Number.isInteger(age) && age >= MIN_AGE && age <= MAX_AGE;
}

export function lookupRate(
  rates: RateIndex,
  scheme: Scheme,
  plan: Plan,
  gender: Gender,
  age: number,
): Rate | null {
  if (!isValidAge(age)) return null;
  return rates[scheme][plan][gender][age - MIN_AGE];
}

function findColumns(header: string[]): Record<Column, number> {
  const names = header.map((cell) => cell.trim().toLowerCase());
  const columns = Object.fromEntries(
    (Object.keys(COLUMN_ALIASES) as Column[]).map((column) => [
      column,
      names.findIndex((name) => COLUMN_ALIASES[column].includes(name)),
    ]),
  ) as Record<Column, number>;

  const missing = (Object.keys(columns) as Column[]).filter(
    (column) => columns[column] === -1,
  );
  if (missing.length) {
    throw new Error(`Kolom tidak ditemukan: ${missing.join(", ")}.`);
  }
  return columns;
}

function createEmptyIndex(): RateIndex {
  return Object.fromEntries(
    SCHEMES.map((scheme) => [
      scheme,
      Object.fromEntries(
        PLANS.map((plan) => [
          plan,
          Object.fromEntries(GENDERS.map((gender) => [gender, [] as Rate[]])),
        ]),
      ),
    ]),
  ) as RateIndex;
}

function assertComplete(index: RateIndex) {
  for (const scheme of SCHEMES) {
    for (const plan of PLANS) {
      for (const gender of GENDERS) {
        const byAge = index[scheme][plan][gender];
        for (let age = MIN_AGE; age <= MAX_AGE; age++) {
          if (!byAge[age - MIN_AGE]) {
            throw new Error(
              `Usia ${age} hilang untuk ${scheme} / ${plan} / ${gender}.`,
            );
          }
        }
      }
    }
  }
}

export function buildRateIndex(rows: string[][]): RateIndex {
  if (!rows.length) throw new Error("Tabel premi kosong.");

  const columns = findColumns(rows[0]);
  const body = rows.slice(1);
  if (body.length !== EXPECTED_ROWS) {
    throw new Error(
      `Tabel premi berisi ${body.length} baris, seharusnya ${EXPECTED_ROWS}.`,
    );
  }

  const index = createEmptyIndex();
  const ratioBreaks: string[] = [];

  body.forEach((cells, position) => {
    const line = position + 2;
    const cell = (column: Column) => (cells[columns[column]] ?? "").trim();

    const scheme = cell("scheme");
    const plan = cell("plan");
    const gender = cell("gender").toUpperCase();
    const age = Number.parseInt(cell("age"), 10);
    const annual = Math.round(Number.parseFloat(cell("annual")));
    const monthly = Math.round(Number.parseFloat(cell("monthly")));

    if (!isOneOf(SCHEMES, scheme)) {
      throw new Error(`Baris ${line}: skema tidak dikenal "${scheme}".`);
    }
    if (!isOneOf(PLANS, plan)) {
      throw new Error(`Baris ${line}: plan tidak dikenal "${plan}".`);
    }
    if (!isOneOf(GENDERS, gender)) {
      throw new Error(`Baris ${line}: gender tidak valid "${gender}".`);
    }
    if (!isValidAge(age)) {
      throw new Error(
        `Baris ${line}: usia di luar rentang ${MIN_AGE}-${MAX_AGE}.`,
      );
    }
    if (!(annual > 0) || !(monthly > 0)) {
      throw new Error(
        `Baris ${line}: premi tidak terbaca ("${cell("annual")}" / "${cell("monthly")}"). Kolom annual dan monthly harus berisi angka tanpa format mata uang.`,
      );
    }

    if (Math.abs(monthly / annual - MONTHLY_RATIO) > MONTHLY_RATIO_TOLERANCE) {
      ratioBreaks.push(
        `baris ${line} ${scheme}/${plan}/${gender}/usia ${age} (${monthly}/${annual})`,
      );
    }

    index[scheme][plan][gender][age - MIN_AGE] = { annual, monthly };
  });

  assertComplete(index);

  if (ratioBreaks.length > EXPECTED_ROWS * MAX_RATIO_BREAK_SHARE) {
    throw new Error(
      `${ratioBreaks.length} baris memiliki rasio premi bulanan tidak wajar. Kemungkinan kolom Annual atau Monthly tertukar.`,
    );
  }
  if (ratioBreaks.length) {
    console.warn(
      `${ratioBreaks.length} baris di luar rasio bulanan ${MONTHLY_RATIO}:\n${ratioBreaks.slice(0, RATIO_BREAK_SAMPLE_SIZE).join("\n")}`,
    );
  }

  return index;
}
