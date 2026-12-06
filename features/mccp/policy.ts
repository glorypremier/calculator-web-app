import type { Milestone } from "@/components/policy-timeline";
import { formatRupiah } from "@/lib/format";
import { COVER_TO_AGE, type Ppp } from "./constants";

export function pppLabel(ppp: Ppp): string {
  return ppp === "RP" ? `Sampai usia ${COVER_TO_AGE}` : `${ppp} tahun`;
}

export function policyMilestones(
  ppp: Ppp,
  age: number,
  sumAssured: number,
): Milestone[] {
  const paidAge = ppp === "RP" ? COVER_TO_AGE : age + Number(ppp);
  const milestones: Milestone[] = [
    { label: "Mulai", age, note: "Usia masuk", tone: "start" },
  ];

  if (paidAge < COVER_TO_AGE) {
    milestones.push({
      label: "Lunas",
      age: paidAge,
      note: `Masa bayar ${pppLabel(ppp)}`,
      tone: "paid",
    });
  }

  milestones.push({
    label: paidAge < COVER_TO_AGE ? "Selesai" : "Lunas & selesai",
    age: COVER_TO_AGE,
    note: `100% UP · ${formatRupiah(sumAssured)}`,
    tone: "benefit",
  });

  return milestones;
}
