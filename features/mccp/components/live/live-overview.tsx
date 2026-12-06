import { PolicyTimeline } from "@/components/policy-timeline";
import { coverageNote, PLAN_INFO } from "../../plans";
import { policyMilestones } from "../../policy";
import { hasCover, type Quote } from "../../quote";
import type { Rates } from "../../rates";
import type { Selection, SelectionChange } from "../../selection";
import { CoverageList } from "../plan-benefits";
import {
  AgeField,
  GenderField,
  NameField,
  PaymentField,
  PlanField,
  SumAssuredField,
} from "../premium-form";
import { LivePremiumCard } from "./live-premium-card";

export type LivePageProps = {
  rates: Rates;
  selection: Selection;
  update: SelectionChange;
  age: number;
  quote: Quote;
};

export function LiveOverview(props: LivePageProps) {
  const { rates, selection, update, age, quote } = props;
  const { plan, ppp, upIndex } = selection;
  const sumAssured = rates.sumAssured[upIndex];
  const fields = { selection, onChange: update, hideLabel: true };
  const form = { rates, selection, age, onChange: update, live: true };

  return (
    <div className="flex flex-1 flex-col gap-3">
      <section className="space-y-3 rounded-2xl border bg-card p-3 shadow-sm">
        <div className="grid grid-cols-[2fr_1fr] gap-3 *:last:col-span-2 sm:grid-cols-[2fr_1fr_1.5fr] sm:*:last:col-span-1">
          <NameField {...fields} />
          <AgeField {...fields} />
          <GenderField {...fields} />
        </div>
        <div className="grid grid-cols-1 items-end gap-3 wide:grid-cols-2">
          <PlanField {...form} />
          <PaymentField {...form} />
        </div>
        <SumAssuredField {...form} />
      </section>

      <div className="grid grid-cols-1 gap-3 wide:grid-cols-2">
        <LivePremiumCard {...props} />
        {hasCover(quote) && (
          <PolicyTimeline
            live
            milestones={policyMilestones(ppp, age, sumAssured)}
          />
        )}
      </div>

      <section className="border-t px-1 pt-3">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <h2 className="text-base font-bold">
            Manfaat {PLAN_INFO[plan].title}
          </h2>
          <p className="text-sm text-muted-foreground">
            Premi estimasi; premi final mengikuti underwriting.
          </p>
        </div>
        <CoverageList live plan={plan} sumAssured={sumAssured} />
        <p className="mt-2 text-sm text-muted-foreground">
          {coverageNote(plan)}
        </p>
      </section>
    </div>
  );
}
