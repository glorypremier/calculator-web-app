import { BenefitList, DeathBenefit } from "@/components/benefits";
import { PolicyTimeline } from "@/components/policy-timeline";
import { MDLA_BENEFITS, PLAN_INFO } from "../../plans";
import { policyMilestones } from "../../policy";
import { hasCover, type Quote } from "../../quote";
import type { Rates } from "../../rates";
import type { Selection, SelectionChange } from "../../selection";
import { MaturityBenefit } from "../plan-benefits";
import {
  AgeField,
  GenderField,
  NameField,
  PaymentField,
  PlanField,
  SumAssuredField,
  TermField,
} from "../premium-form";
import { LivePremiumCard } from "./live-premium-card";

export type LivePageProps = {
  rates: Rates;
  selection: Selection;
  update: SelectionChange;
  age: number;
  quote: Quote;
};

export function LiveForm({ rates, selection, update, age }: LivePageProps) {
  const fields = { selection, onChange: update, hideLabel: true };
  const form = { rates, selection, age, onChange: update, live: true };

  return (
    <section className="space-y-3 rounded-2xl border bg-card p-3 shadow-sm">
      <div className="grid grid-cols-[2fr_1fr] gap-3 *:last:col-span-2 sm:grid-cols-[2fr_1fr_1.5fr] sm:*:last:col-span-1">
        <NameField {...fields} />
        <AgeField {...fields} />
        <GenderField {...fields} />
      </div>
      <div className="grid grid-cols-1 items-end gap-3 wide:grid-cols-[9fr_5fr_4fr]">
        <PlanField {...form} />
        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[5fr_4fr] wide:contents">
          <TermField {...form} />
          <PaymentField {...form} />
        </div>
      </div>
      <SumAssuredField {...form} />
    </section>
  );
}

export function LiveOverview(props: LivePageProps) {
  const { rates, selection, age, quote } = props;
  const { plan, term, ppp, upIndex } = selection;
  const sumAssured = rates.sumAssured[upIndex];

  return (
    <div className="flex flex-1 flex-col gap-3">
      <LiveForm {...props} />

      <div className="grid grid-cols-1 gap-3 wide:grid-cols-[5fr_7fr] wide:xl:grid-cols-2">
        <LivePremiumCard {...props} />
        {hasCover(quote) && (
          <PolicyTimeline
            live
            milestones={policyMilestones(plan, term, ppp, age, sumAssured)}
          />
        )}
      </div>

      <section className="flex flex-1 flex-col border-t px-1 pt-3">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-base font-bold">
            Manfaat {PLAN_INFO[plan].title}
          </h2>
          <DeathBenefit sumAssured={sumAssured} currency="IDR" />
          <MaturityBenefit plan={plan} sumAssured={sumAssured} />
        </div>
        <BenefitList
          live
          titlesOnly
          benefits={MDLA_BENEFITS}
          className="sm:grid-cols-4"
        />
        <p className="mt-auto pt-2 text-right text-sm text-muted-foreground">
          Premi estimasi; premi final mengikuti underwriting.
        </p>
      </section>
    </div>
  );
}
