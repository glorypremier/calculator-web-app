import { afterEach, describe, expect, it, vi } from "vitest";
import { GENDERS } from "@/lib/gender";
import {
  EXPECTED_ROWS,
  MAX_AGE,
  MIN_AGE,
  MONTHLY_RATIO,
  PLANS,
  SCHEMES,
} from "./constants";
import { buildRateIndex, isValidAge, lookupRate } from "./rates";

const HEADER = ["scheme", "plan", "gender", "age", "annual", "monthly"];

function annualFor(planIndex: number, age: number) {
  return 1_000_000 + planIndex * 500_000 + age * 10_000;
}

function validRows(): string[][] {
  const rows: string[][] = [];
  for (const scheme of SCHEMES) {
    PLANS.forEach((plan, planIndex) => {
      for (const gender of GENDERS) {
        for (let age = MIN_AGE; age <= MAX_AGE; age++) {
          const annual = annualFor(planIndex, age) + (gender === "F" ? 1 : 0);
          rows.push([
            scheme,
            plan,
            gender,
            String(age),
            String(annual),
            String(Math.round(annual * MONTHLY_RATIO)),
          ]);
        }
      }
    });
  }
  return [HEADER, ...rows];
}

function withRow(rowNumber: number, patch: Record<number, string>) {
  const rows = validRows();
  rows[rowNumber] = rows[rowNumber].map((cell, i) => patch[i] ?? cell);
  return rows;
}

afterEach(() => vi.restoreAllMocks());

describe("buildRateIndex", () => {
  it("indexes every scheme, plan, gender and age", () => {
    const rates = buildRateIndex(validRows());
    for (const scheme of SCHEMES) {
      for (const plan of PLANS) {
        for (const gender of GENDERS) {
          expect(rates[scheme][plan][gender]).toHaveLength(
            MAX_AGE - MIN_AGE + 1,
          );
        }
      }
    }
    expect(validRows()).toHaveLength(EXPECTED_ROWS + 1);
  });

  it("accepts the misspelled montly header and untidy header casing", () => {
    const rows = validRows();
    rows[0] = [" Scheme", "PLAN", "Gender ", "Age", "Annual", "Montly"];
    expect(() => buildRateIndex(rows)).not.toThrow();
  });

  it("rejects an empty table", () => {
    expect(() => buildRateIndex([])).toThrow("kosong");
  });

  it("rejects a missing column", () => {
    const rows = validRows().map((row) => row.slice(0, 5));
    expect(() => buildRateIndex(rows)).toThrow("monthly");
  });

  it("rejects a row count other than the expected one", () => {
    const rows = validRows();
    rows.pop();
    expect(() => buildRateIndex(rows)).toThrow(`seharusnya ${EXPECTED_ROWS}`);
  });

  it.each([
    ["an unknown scheme", { 0: "Hybrid" }, "skema tidak dikenal"],
    ["an unknown plan", { 1: "Bronze" }, "plan tidak dikenal"],
    ["an invalid gender", { 2: "X" }, "gender tidak valid"],
    ["an age below the table", { 3: "-1" }, "usia di luar rentang"],
    ["an age above the table", { 3: "86" }, "usia di luar rentang"],
    [
      "a currency formatted premium",
      { 4: "Rp 1.000.000" },
      "premi tidak terbaca",
    ],
    ["a zero premium", { 5: "0" }, "premi tidak terbaca"],
  ])("rejects %s", (_, patch, message) => {
    expect(() => buildRateIndex(withRow(1, patch))).toThrow(message);
  });

  it("rejects a table with a missing age even when the row count matches", () => {
    const rows = withRow(6, { 3: "6" });
    expect(() => buildRateIndex(rows)).toThrow("Usia 5 hilang");
  });

  it("rejects swapped annual and monthly columns", () => {
    const rows = validRows().map((row, i) =>
      i === 0 ? row : [row[0], row[1], row[2], row[3], row[5], row[4]],
    );
    expect(() => buildRateIndex(rows)).toThrow("tertukar");
  });

  it("warns without failing on a few rows off the monthly ratio", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const rows = withRow(1, { 5: "1" });
    expect(() => buildRateIndex(rows)).not.toThrow();
    expect(warn).toHaveBeenCalledOnce();
  });
});

describe("lookupRate", () => {
  const rates = buildRateIndex(validRows());

  it.each([MIN_AGE, 30, MAX_AGE])("returns the exact rate at age %i", (age) => {
    const annual = annualFor(PLANS.indexOf("Jade"), age);
    expect(lookupRate(rates, "Syariah", "Jade", "M", age)).toEqual({
      annual,
      monthly: Math.round(annual * MONTHLY_RATIO),
    });
  });

  it("separates genders", () => {
    const male = lookupRate(rates, "Conventional", "Ruby", "M", 40);
    const female = lookupRate(rates, "Conventional", "Ruby", "F", 40);
    expect(female!.annual - male!.annual).toBe(1);
  });

  it.each([MIN_AGE - 1, MAX_AGE + 1, 30.5, Number.NaN])(
    "returns null for age %s",
    (age) => {
      expect(lookupRate(rates, "Conventional", "Jade ID", "M", age)).toBeNull();
    },
  );
});

describe("isValidAge", () => {
  it("accepts whole ages inside the table only", () => {
    expect(isValidAge(MIN_AGE)).toBe(true);
    expect(isValidAge(MAX_AGE)).toBe(true);
    expect(isValidAge(MAX_AGE + 1)).toBe(false);
    expect(isValidAge(1.5)).toBe(false);
  });
});
