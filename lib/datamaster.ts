import { GENDERS, type Gender } from "./gender";
import { isOneOf } from "./utils";

export type PaymentPeriod = number | string;
export type DatamasterRow = { plan: string; term: string; ppp: PaymentPeriod };
export type Amounts = (number | null)[];
export type Datamaster = {
  sumAssured: number[];
  byGender: Record<Gender, Amounts[][]>;
};
export type DatamasterSpec = {
  name: string;
  rows: readonly DatamasterRow[];
  minAge: number;
  maxAge: number;
};

const COLUMNS = ["gender", "age", "plan", "term", "ppp"] as const;
const PLAIN_NUMBER = /^\d+(\.\d+)?$/;
const WHOLE_NUMBER = /^\d+$/;

export function isAgeWithin(age: number, { minAge, maxAge }: DatamasterSpec) {
  return Number.isInteger(age) && age >= minAge && age <= maxAge;
}

export function datamasterRowIndex(
  { rows }: DatamasterSpec,
  plan: string,
  term: string,
  ppp: PaymentPeriod,
): number {
  return rows.findIndex(
    (row) =>
      row.plan === plan && row.term === term && String(row.ppp) === String(ppp),
  );
}

export function lookupAmounts(
  table: Datamaster,
  spec: DatamasterSpec,
  gender: Gender,
  age: number,
  plan: string,
  term: string,
  ppp: PaymentPeriod,
): Amounts | null {
  if (!isAgeWithin(age, spec)) return null;
  return (
    table.byGender[gender][age - spec.minAge][
      datamasterRowIndex(spec, plan, term, ppp)
    ] ?? null
  );
}

export function parseDatamaster(
  rows: string[][],
  spec: DatamasterSpec,
): Datamaster {
  const { name, minAge, maxAge } = spec;
  const ageCount = maxAge - minAge + 1;
  const expectedRows = GENDERS.length * ageCount * spec.rows.length;

  function fail(message: string): never {
    throw new Error(`${name}: ${message}`);
  }

  if (!rows.length) fail("tabel kosong.");

  const header = rows[0].map((cell) => cell.trim());
  const names = header.map((cell) => cell.toLowerCase());
  const columns = Object.fromEntries(
    COLUMNS.map((column) => [column, names.indexOf(column)]),
  ) as Record<(typeof COLUMNS)[number], number>;

  const missing = COLUMNS.filter((column) => columns[column] === -1);
  if (missing.length) fail(`kolom tidak ditemukan: ${missing.join(", ")}.`);

  const sumAssuredColumns = names.flatMap((name, index) =>
    name === "" || isOneOf(COLUMNS, name) ? [] : [index],
  );
  if (!sumAssuredColumns.length) {
    fail("kolom uang pertanggungan tidak ditemukan.");
  }

  const sumAssured = sumAssuredColumns.map((index) => {
    if (!WHOLE_NUMBER.test(header[index])) {
      fail(
        `judul kolom "${header[index]}" harus berupa nilai uang pertanggungan tanpa format.`,
      );
    }
    return Number(header[index]);
  });
  if (sumAssured.some((amount, i) => i > 0 && amount <= sumAssured[i - 1])) {
    fail("kolom uang pertanggungan harus urut dari kecil ke besar.");
  }

  const body = rows.slice(1);
  if (body.length !== expectedRows) {
    fail(`berisi ${body.length} baris, seharusnya ${expectedRows}.`);
  }

  const byGender = Object.fromEntries(
    GENDERS.map((gender) => [
      gender,
      Array.from({ length: ageCount }, () => [] as Amounts[]),
    ]),
  ) as Record<Gender, Amounts[][]>;

  body.forEach((cells, position) => {
    const line = position + 2;
    const cell = (index: number) => (cells[index] ?? "").trim();

    const gender = cell(columns.gender).toUpperCase();
    const age = Number(cell(columns.age));
    const plan = cell(columns.plan);
    const term = cell(columns.term);
    const ppp = cell(columns.ppp);

    if (!isOneOf(GENDERS, gender)) {
      fail(
        `baris ${line}: jenis kelamin tidak valid "${cell(columns.gender)}".`,
      );
    }
    if (!isAgeWithin(age, spec)) {
      fail(`baris ${line}: usia di luar rentang ${minAge}-${maxAge}.`);
    }
    const rowIndex = datamasterRowIndex(spec, plan, term, ppp);
    if (rowIndex === -1) {
      fail(
        `baris ${line}: kombinasi plan "${plan}", term "${term}", ppp "${ppp}" tidak dikenal.`,
      );
    }

    const byAge = byGender[gender][age - minAge];
    if (byAge[rowIndex]) {
      fail(
        `baris ${line}: data ganda untuk ${gender} usia ${age} ${plan} ${term}/${ppp}.`,
      );
    }

    byAge[rowIndex] = sumAssuredColumns.map((index) => {
      const raw = cell(index);
      if (raw === "") return null;
      if (!PLAIN_NUMBER.test(raw) || !(Number(raw) > 0)) {
        fail(`baris ${line}: nilai "${raw}" harus berupa angka tanpa format.`);
      }
      return Number(raw);
    });
  });

  return { sumAssured, byGender };
}
