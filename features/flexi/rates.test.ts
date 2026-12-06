import { describe, expect, it } from "vitest";
import { EXPECTED_ROWS, PLAN_ROWS } from "./constants";
import { buildCurrencyRates, lookupContributions, planRowIndex } from "./rates";
import { contributionFor, HEADER, validRows } from "./test-fixtures";

function withCell(rowNumber: number, column: number, value: string) {
  const rows = validRows();
  rows[rowNumber] = rows[rowNumber].map((cell, i) =>
    i === column ? value : cell,
  );
  return rows;
}

describe("buildCurrencyRates", () => {
  it("reads sum assured headers and every row", () => {
    const rates = buildCurrencyRates(validRows(), "IDR");
    expect(rates.sumAssured).toEqual([100, 200, 500]);
    expect(validRows()).toHaveLength(EXPECTED_ROWS + 1);
    const index = planRowIndex("Berkah", "110", 10);
    expect(rates.byGender.F[30][index]).toEqual(
      [0, 1, 2].map((c) => contributionFor(index, 30, c)),
    );
  });

  it("keeps blank cells as unavailable", () => {
    const rates = buildCurrencyRates(validRows(), "IDR");
    expect(rates.byGender.M[10][planRowIndex("Amanah", "YRT", 1)]).toEqual([
      null,
      null,
      null,
    ]);
    expect(
      rates.byGender.M[30][planRowIndex("Amanah", "5", 5)]?.[0],
    ).toBeNull();
  });

  it("ignores empty extra columns and untidy header casing", () => {
    const rows = validRows().map((row) => [...row, "", "", ""]);
    rows[0] = [
      " Gender",
      "AGE",
      "Plan ",
      "Term",
      "PPP",
      "100",
      "200",
      "500",
      "",
      "",
      "",
    ];
    rows[5][10] = "z";
    expect(() => buildCurrencyRates(rows, "USD")).not.toThrow();
  });

  it("rejects an empty table", () => {
    expect(() => buildCurrencyRates([], "IDR")).toThrow("tabel kosong");
  });

  it("rejects a missing column", () => {
    const rows = validRows().map((row) => row.filter((_, i) => i !== 3));
    expect(() => buildCurrencyRates(rows, "IDR")).toThrow(
      "kolom tidak ditemukan: term",
    );
  });

  it("rejects a sum assured header that is not a plain number", () => {
    const rows = validRows();
    rows[0] = [...HEADER.slice(0, 5), "Rp 100", "200", "500"];
    expect(() => buildCurrencyRates(rows, "IDR")).toThrow(
      'judul kolom "Rp 100"',
    );
  });

  it("rejects sum assured columns out of order", () => {
    const rows = validRows();
    rows[0] = [...HEADER.slice(0, 5), "200", "100", "500"];
    expect(() => buildCurrencyRates(rows, "IDR")).toThrow("urut");
  });

  it("rejects a missing row", () => {
    expect(() => buildCurrencyRates(validRows().slice(0, -1), "IDR")).toThrow(
      `seharusnya ${EXPECTED_ROWS}`,
    );
  });

  it("rejects a duplicated row", () => {
    const rows = validRows();
    rows[2] = rows[1];
    expect(() => buildCurrencyRates(rows, "IDR")).toThrow("data ganda");
  });

  it("rejects an unknown plan combination", () => {
    expect(() => buildCurrencyRates(withCell(1, 3, "20"), "IDR")).toThrow(
      "tidak dikenal",
    );
  });

  it("rejects an invalid gender or age", () => {
    expect(() => buildCurrencyRates(withCell(1, 0, "X"), "IDR")).toThrow(
      "jenis kelamin",
    );
    expect(() => buildCurrencyRates(withCell(1, 1, "71"), "IDR")).toThrow(
      "usia",
    );
  });

  it("rejects formatted contributions", () => {
    const rows = withCell(PLAN_ROWS.length + 10, 6, "Rp 1.000.000");
    expect(() => buildCurrencyRates(rows, "USD")).toThrow(
      "Tabel kontribusi USD",
    );
  });
});

describe("lookupContributions", () => {
  const rates = {
    IDR: buildCurrencyRates(validRows(), "IDR"),
    USD: buildCurrencyRates(validRows(), "USD"),
  };

  it("returns the row for a profile", () => {
    const index = planRowIndex("Cermat", "25", 15);
    expect(
      lookupContributions(rates, "USD", "M", 45, "Cermat", "25", 15),
    ).toEqual([0, 1, 2].map((c) => contributionFor(index, 45, c)));
  });

  it("returns null outside the age range", () => {
    expect(
      lookupContributions(rates, "IDR", "M", 71, "Berkah", "110", 5),
    ).toBeNull();
    expect(
      lookupContributions(rates, "IDR", "M", 2.5, "Berkah", "110", 5),
    ).toBeNull();
  });
});
