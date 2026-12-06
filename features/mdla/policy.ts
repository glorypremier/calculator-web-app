import type { Milestone } from "@/components/policy-timeline";
import type { Payout, PolicyPlan } from "@/lib/policy-simulation";
import type { Plan, Term } from "./constants";
import { PLAN_INFO } from "./plans";

export function termLabel(term: Term): string {
  return `${term} tahun`;
}

export function policyPlan(
  plan: Plan,
  term: Term,
  ppp: number,
  age: number,
  annual: number,
  sumAssured: number,
): PolicyPlan {
  const years = Number(term);
  const payouts: Record<Plan, Payout[]> = {
    A: [],
    B: [
      {
        year: years,
        amount: annual * Math.min(ppp, years),
        label: "100% premi",
      },
    ],
    C: [{ year: years, amount: sumAssured, label: "100% UP" }],
  };
  return { age, annual, ppp, years, sumAssured, payouts: payouts[plan] };
}

export function policyMilestones(
  plan: Plan,
  term: Term,
  ppp: number,
  age: number,
  sumAssured: number,
): Milestone[] {
  const years = Number(term);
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

  milestones.push({
    label: ppp < years ? "Selesai" : "Lunas & selesai",
    age: age + years,
    note: PLAN_INFO[plan].maturity(sumAssured),
    tone: plan === "A" ? "end" : "benefit",
  });

  return milestones;
}
