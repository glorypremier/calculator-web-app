import { HeartHandshake, PiggyBank } from "lucide-react";
import {
  BenefitBadge,
  BenefitHighlight,
  BenefitList,
} from "@/components/benefits";
import { formatRupiah } from "@/lib/format";
import type { Plan } from "../constants";
import { MDLA_BENEFITS, PLAN_INFO } from "../plans";

export function PlanBenefits({
  plan,
  sumAssured,
}: {
  plan: Plan;
  sumAssured: number;
}) {
  const info = PLAN_INFO[plan];

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h3 className="text-lg font-bold">Manfaat {info.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{info.summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <BenefitHighlight
          icon={HeartHandshake}
          label="Manfaat meninggal dunia"
          value={`100% UP · ${formatRupiah(sumAssured)}`}
        />
        <BenefitHighlight
          icon={PiggyBank}
          label="Manfaat akhir masa pertanggungan"
          value={info.maturity(sumAssured)}
        />
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-bold">Keunggulan MyLife</h4>
        <BenefitList benefits={MDLA_BENEFITS} />
      </div>
    </section>
  );
}

export function MaturityBenefit({
  plan,
  sumAssured,
}: {
  plan: Plan;
  sumAssured: number;
}) {
  return (
    <BenefitBadge icon={PiggyBank}>
      Manfaat akhir: {PLAN_INFO[plan].maturity(sumAssured)}
    </BenefitBadge>
  );
}
