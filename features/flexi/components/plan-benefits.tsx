import { HeartHandshake, Quote } from "lucide-react";
import { BenefitHighlight, BenefitList } from "@/components/benefits";
import { formatCurrency, type CurrencyCode } from "@/lib/format";
import type { Plan } from "../constants";
import { PLAN_INFO } from "../plans";

export function PlanBenefits({
  plan,
  sumAssured,
  currency,
}: {
  plan: Plan;
  sumAssured: number;
  currency: CurrencyCode;
}) {
  const info = PLAN_INFO[plan];

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h3 className="text-lg font-bold">Manfaat {info.title}</h3>
        <p className="mt-1 text-xs font-semibold text-primary">
          {info.tagline}
        </p>
      </div>

      <blockquote className="flex items-start gap-2 text-sm text-neutral-600 italic">
        <Quote className="mt-0.5 size-4 shrink-0 text-primary" />
        {info.quote}
      </blockquote>

      <BenefitHighlight
        icon={HeartHandshake}
        label="Manfaat meninggal dunia"
        value={`100% UP · ${formatCurrency(sumAssured, currency)}`}
      />

      <BenefitList benefits={info.benefits} />
    </section>
  );
}
