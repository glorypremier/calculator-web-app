export type CurrencyCode = "IDR" | "USD";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const COMPACT_UNITS = [
  [1e12, "T"],
  [1e9, "M"],
  [1e6, "jt"],
  [1e3, "rb"],
] as const;

const NBSP = String.fromCharCode(0xa0);

const COMPACT_PREFIX: Record<CurrencyCode, string> = {
  IDR: `Rp${NBSP}`,
  USD: "$",
};

const oneDecimal = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 1,
});

const plain = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

export function formatAmount(amount: number): string {
  return plain.format(amount);
}

export function formatRupiah(amount: number): string {
  return rupiah.format(amount);
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  if (currency === "IDR") return formatRupiah(amount);
  const cents = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCompactCurrency(
  amount: number,
  currency: CurrencyCode,
): string {
  const [divisor, unit] = COMPACT_UNITS.find(
    ([threshold]) => amount >= threshold,
  ) ?? [1, ""];
  const value = oneDecimal.format(amount / divisor);
  return `${COMPACT_PREFIX[currency]}${value}${unit && `${NBSP}${unit}`}`;
}
