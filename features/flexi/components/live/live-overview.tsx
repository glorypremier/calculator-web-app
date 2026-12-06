import { BenefitList, DeathBenefit } from "@/components/benefits";
import { PolicyTimeline } from "@/components/policy-timeline";
import { policyMilestones } from "../../policy";
import type { Quote } from "../../quote";
import { isValidAge, type RateIndex } from "../../rates";
import type { Selection, SelectionChange } from "../../selection";
import { PLAN_INFO } from "../../plans";
import {
  AgeField,
  CurrencyField,
  GenderField,
  NameField,
  PlanField,
  SumAssuredField,
  TermFields,
} from "../contribution-form";
import { LiveContributionCard } from "./live-contribution-card";

export type LivePageProps = {
  rates: RateIndex;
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
      <div className="grid grid-cols-[2fr_1fr] gap-3 sm:grid-cols-[2fr_1fr_1.5fr_1.5fr]">
        <NameField {...fields} />
        <AgeField {...fields} />
        <GenderField {...fields} />
        <CurrencyField {...fields} />
      </div>
      <div className="grid grid-cols-1 items-end gap-3 wide:grid-cols-[2fr_1fr_1fr]">
        <PlanField {...form} />
        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 wide:contents">
          <TermFields {...form} />
        </div>
      </div>
      <SumAssuredField {...form} />
    </section>
  );
}

export function LiveOverview(props: LivePageProps) {
  const { rates, selection, age } = props;
  const { plan, currency, upIndex } = selection;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <LiveForm {...props} />

      <div className="grid grid-cols-1 gap-3 wide:grid-cols-[5fr_7fr] wide:xl:grid-cols-2">
        <LiveContributionCard {...props} />
        {isValidAge(age) && (
          <PolicyTimeline
            live
            milestones={policyMilestones(
              plan,
              selection.term,
              selection.ppp,
              age,
            )}
          />
        )}
      </div>

      <section className="flex-1 border-t px-1 pt-3">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-base font-bold">
            Manfaat {PLAN_INFO[plan].title}
          </h2>
          <DeathBenefit
            sumAssured={rates[currency].sumAssured[upIndex]}
            currency={currency}
          />
          <p className="text-sm text-muted-foreground wide:ml-auto">
            Kontribusi estimasi; kontribusi final mengikuti underwriting.
          </p>
        </div>
        <BenefitList
          live
          titlesOnly
          benefits={PLAN_INFO[plan].benefits}
          className="sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] sm:not-wide:*:py-2"
        />
      </section>
    </div>
  );
}
