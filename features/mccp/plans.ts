import { formatCompactCurrency } from "@/lib/format";
import type { Plan } from "./constants";

export type PlanInfo = { title: string; badge: string; summary: string };

export const PLAN_INFO: Record<Plan, PlanInfo> = {
  "1": {
    title: "Plan 1",
    badge: "Tahap akhir",
    summary:
      "Manfaat meninggal dunia, penyakit kritis tahap akhir, dan manfaat akhir masa pertanggungan.",
  },
  "2": {
    title: "Plan 2",
    badge: "Plus tahap awal & ICU",
    summary:
      "Plan 1 ditambah penyakit kritis tahap awal, manfaat ICU, dan pembaruan manfaat kanker tahap awal.",
  },
};

export type CoverageId =
  | "late-stage"
  | "death"
  | "maturity"
  | "early-stage"
  | "icu"
  | "cancer-renewal";

export type Coverage = {
  id: CoverageId;
  label: string;
  rule: string;
  amount: number;
};

const ACCELERATED_SHARE = 0.25;

const ACCELERATED: { id: CoverageId; label: string; cap: number }[] = [
  {
    id: "early-stage",
    label: "Penyakit kritis tahap awal",
    cap: 1_500_000_000,
  },
  { id: "icu", label: "Perawatan ICU/ICCU/PICU", cap: 250_000_000 },
  {
    id: "cancer-renewal",
    label: "Pembaruan kanker tahap awal",
    cap: 1_500_000_000,
  },
];

export function coverageNote(plan: Plan): string {
  const base = "akhir masa + nilai tunai jika ada";
  if (plan === "1") return `Seluruh manfaat 100% UP (${base}).`;

  const [early, icu] = ACCELERATED.map(({ cap }) =>
    formatCompactCurrency(cap, "IDR"),
  );
  return `Manfaat dasar 100% UP (${base}). Akselerasi 25% UP, maks. ${early} (ICU maks. ${icu}).`;
}

export function planCoverage(plan: Plan, sumAssured: number): Coverage[] {
  const base: Coverage[] = [
    {
      id: "late-stage",
      label: "85 penyakit kritis tahap akhir",
      rule: "100% UP",
      amount: sumAssured,
    },
    {
      id: "death",
      label: "Meninggal dunia",
      rule: "100% UP",
      amount: sumAssured,
    },
    {
      id: "maturity",
      label: "Akhir masa pertanggungan",
      rule: "100% UP + nilai tunai jika ada",
      amount: sumAssured,
    },
  ];
  if (plan === "1") return base;

  return [
    ...base,
    ...ACCELERATED.map(({ id, label, cap }) => ({
      id,
      label,
      rule: `25% UP, maks. ${formatCompactCurrency(cap, "IDR")}`,
      amount: Math.min(sumAssured * ACCELERATED_SHARE, cap),
    })),
  ];
}
