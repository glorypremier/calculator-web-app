import { describe, expect, it } from "vitest";
import { PLAN_ROWS } from "./constants";
import { buildRates, lookupPremiums } from "./rates";
import {
  buildFixtureRates,
  EXPECTED_ROWS,
  HEADER,
  premiumFor,
  validRows,
} from "./test-fixtures";

const rowIndex = (plan: string, term: string, ppp: number) =>
  PLAN_ROWS.findIndex(
    (row) => row.plan === plan && row.term === term && row.ppp === ppp,
  );

describe("buildRates", () => {
  it("reads sum assured headers and every row", () => {
    const rates = buildRates(validRows());
    expect(validRows()).toHaveLength(EXPECTED_ROWS + 1);
    expect(rates.sumAssured).toEqual([1000, 2000, 5000]);
    const index = rowIndex("C", "40", 15);
    expect(rates.byGender.F[50][index]).toEqual(
      [0, 1, 2].map((c) => premiumFor(index, 50, c)),
    );
  });

  it("names MDLA in its errors", () => {
    expect(() => buildRates([])).toThrow("Tabel premi MDLA: tabel kosong");
  });

  it("rejects a missing row", () => {
    expect(() => buildRates(validRows().slice(0, -1))).toThrow(
      `seharusnya ${EXPECTED_ROWS}`,
    );
  });

  it("rejects a plan and term combination MDLA does not offer", () => {
    const rows = validRows();
    rows[1] = ["M", "0", "A", "40", "5", ...rows[1].slice(5)];
    expect(() => buildRates(rows)).toThrow("tidak dikenal");
  });

  it("rejects a sum assured header that is not a plain number", () => {
    const rows = validRows();
    rows[0] = [...HEADER.slice(0, 5), "Rp1 M", "2000", "5000"];
    expect(() => buildRates(rows)).toThrow('judul kolom "Rp1 M"');
  });

  it("rejects formatted premiums", () => {
    const rows = validRows();
    rows[10][6] = "Rp 5.000.000";
    expect(() => buildRates(rows)).toThrow("tanpa format");
  });
});

describe("lookupPremiums", () => {
  const rates = buildFixtureRates();

  it("returns the row for a profile", () => {
    const index = rowIndex("B", "30", 20);
    expect(lookupPremiums(rates, "M", 45, "B", "30", 20)).toEqual(
      [0, 1, 2].map((c) => premiumFor(index, 45, c)),
    );
  });

  it("keeps blank cells as unavailable", () => {
    expect(lookupPremiums(rates, "M", 70, "C", "50", 5)).toEqual([
      null,
      null,
      null,
    ]);
    expect(lookupPremiums(rates, "F", 30, "A", "20", 10)?.[0]).toBeNull();
  });

  it("returns null outside the age range", () => {
    expect(lookupPremiums(rates, "M", 71, "A", "20", 5)).toBeNull();
    expect(lookupPremiums(rates, "M", 2.5, "A", "20", 5)).toBeNull();
  });
});
