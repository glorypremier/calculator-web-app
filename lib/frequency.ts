import type { CurrencyCode } from "./format";

export const FREQUENCIES = [
  { id: "annual", label: "Tahunan", unit: "tahun", factor: 1, months: 12 },
  {
    id: "semiannual",
    label: "Semesteran",
    unit: "semester",
    factor: 0.525,
    months: 6,
  },
  {
    id: "quarterly",
    label: "Triwulanan",
    unit: "triwulan",
    factor: 0.275,
    months: 3,
  },
  { id: "monthly", label: "Bulanan", unit: "bulan", factor: 0.095, months: 1 },
] as const;

export type Frequency = (typeof FREQUENCIES)[number]["id"];

export type Discount = { normal: number; saving: number; percent: number };

const roundTo = (amount: number, currency: CurrencyCode) => {
  const scale = currency === "IDR" ? 1 : 100;
  return Math.round(amount * scale) / scale;
};

const findFrequency = (frequency: Frequency) =>
  FREQUENCIES.find(({ id }) => id === frequency)!;

export function frequencyAmount(
  annual: number,
  frequency: Frequency,
  currency: CurrencyCode,
): number {
  return roundTo(annual * findFrequency(frequency).factor, currency);
}

export function frequencyDiscount(
  price: number,
  monthly: number,
  frequency: Frequency,
  currency: CurrencyCode,
): Discount | null {
  const normal = roundTo(monthly * findFrequency(frequency).months, currency);
  const saving = roundTo(normal - price, currency);
  if (saving <= 0) return null;
  return { normal, saving, percent: Math.round((saving / normal) * 1000) / 10 };
}
