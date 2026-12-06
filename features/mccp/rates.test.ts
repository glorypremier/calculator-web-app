import { describe, expect, it } from "vitest";
import { buildRates, lookupPremiums } from "./rates";
import {
  buildFixtureRates,
  EXPECTED_ROWS,
  HEADER,
  premiumFor,
  rowIndex,
  validRows,
} from "./test-fixtures";

describe("buildRates", () => {
  it("reads sum assured headers and every row, including RP", () => {
    const rates = buildRates(validRows());
    expect(validRows()).toHaveLength(EXPECTED_ROWS + 1);
    expect(rates.sumAssured).toEqual([500, 1000, 2000]);
    const index = rowIndex("2", "RP");
    expect(rates.byGender.F[50][index]).toEqual(
      [0, 1, 2].map((c) => premiumFor(index, 50, c)),
    );
  });

  it("names MCCP in its errors", () => {
    expect(() => buildRates([])).toThrow("Tabel premi MCCP: tabel kosong");
  });

  it("rejects a missing row", () => {
    expect(() => buildRates(validRows().slice(0, -1))).toThrow(
      `seharusnya ${EXPECTED_ROWS}`,
    );
  });

  it("rejects a masa pembayaran MCCP does not offer", () => {
    const rows = validRows();
    rows[1] = ["M", "0", "1", "85", "5", ...rows[1].slice(5)];
    expect(() => buildRates(rows)).toThrow('ppp "5" tidak dikenal');
  });

  it("rejects a term other than cover to age 85", () => {
    const rows = validRows();
    rows[1] = ["M", "0", "1", "80", "10", ...rows[1].slice(5)];
    expect(() => buildRates(rows)).toThrow("tidak dikenal");
  });

  it("rejects a sum assured header that is not a plain number", () => {
    const rows = validRows();
    rows[0] = [...HEADER.slice(0, 5), "Rp0,5 M", "1000", "2000"];
    expect(() => buildRates(rows)).toThrow('judul kolom "Rp0,5 M"');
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
    const index = rowIndex("1", "15");
    expect(lookupPremiums(rates, "M", 45, "1", "15")).toEqual(
      [0, 1, 2].map((c) => premiumFor(index, 45, c)),
    );
  });

  it("keeps blank cells as unavailable", () => {
    expect(lookupPremiums(rates, "F", 30, "2", "RP")?.[0]).toBeNull();
  });

  it("returns null outside the age range", () => {
    expect(lookupPremiums(rates, "M", 61, "1", "10")).toBeNull();
    expect(lookupPremiums(rates, "M", 2.5, "1", "10")).toBeNull();
  });
});
