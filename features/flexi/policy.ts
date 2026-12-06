import type { Milestone } from "@/components/policy-timeline";
import type { Payout, PolicyPlan } from "@/lib/policy-simulation";
import { COVER_TO_AGE, type Plan, type Term } from "./constants";

const BERKAH_LATE_ENTRY_AGE = 61;

export function termYears(term: Term, age: number): number {
  if (term === "YRT") return 1;
  if (term === "110") return COVER_TO_AGE - age;
  return Number(term);
}

export function termLabel(term: Term, age?: number): string {
  if (term === "YRT") return "1 tahun (YRT)";
  if (term === "110") {
    return age === undefined
      ? `Hingga usia ${COVER_TO_AGE}`
      : `Hingga usia ${COVER_TO_AGE} (${termYears(term, age)} tahun)`;
  }
  return `${term} tahun`;
}

type BerkahPayout = { year: number; percent: number };

export function berkahPayouts(age: number): BerkahPayout[] {
  return age < BERKAH_LATE_ENTRY_AGE
    ? [
        { year: 20, percent: 20 },
        { year: 30, percent: 100 },
      ]
    : [{ year: 15, percent: 30 }];
}

function planPayouts(
  plan: Plan,
  age: number,
  years: number,
  totalPaid: number,
  sumAssured: number,
): Payout[] {
  if (plan === "Berkah") {
    return berkahPayouts(age).map(({ year, percent }) => ({
      year,
      amount: (totalPaid * percent) / 100,
      label: `${percent}% total kontribusi`,
    }));
  }
  if (plan === "Cermat") {
    return [{ year: years, amount: sumAssured, label: "100% UP" }];
  }
  return [];
}

export function policyPlan(
  plan: Plan,
  term: Term,
  ppp: number,
  age: number,
  annual: number,
  sumAssured: number,
): PolicyPlan {
  const years = termYears(term, age);
  const totalPaid = annual * Math.min(ppp, years);
  return {
    age,
    annual,
    ppp,
    years,
    sumAssured,
    payouts: planPayouts(plan, age, years, totalPaid, sumAssured),
  };
}

export function policyMilestones(
  plan: Plan,
  term: Term,
  ppp: number,
  age: number,
): Milestone[] {
  const years = termYears(term, age);
  const milestones: Milestone[] = [
    { label: "Mulai", age, note: "Usia masuk", tone: "start" },
  ];

  if (ppp < years) {
    milestones.push({
      label: "Lunas",
      age: age + ppp,
      note: `Masa bayar ${ppp} tahun`,
      tone: "paid",
    });
  }

  if (plan === "Berkah") {
    for (const { year, percent } of berkahPayouts(age)) {
      milestones.push({
        label: `Kembali ${percent}%`,
        age: age + year,
        note: `Total kontribusi, akhir tahun polis ke-${year}`,
        tone: "benefit",
      });
    }
  }

  milestones.push(
    plan === "Cermat"
      ? {
          label: "Manfaat akhir",
          age: age + years,
          note: "100% UP dibayarkan",
          tone: "benefit",
        }
      : {
          label: ppp < years ? "Selesai" : "Lunas & selesai",
          age: age + years,
          note: `Masa asuransi ${years} tahun`,
          tone: "end",
        },
  );

  return milestones;
}
