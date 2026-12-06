import { PolicyTimeline } from "@/components/policy-timeline";
import { SectionHeading } from "@/components/section-heading";
import type { Quote } from "../quote";
import { isValidAge, type RateIndex } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import { ContributionForm } from "./contribution-form";
import { ContributionSummary } from "./contribution-summary";
import { policyMilestones } from "../policy";
import { PlanBenefits } from "./plan-benefits";

export function CalculatorTab({
  rates,
  selection,
  age,
  quote,
  onChange,
}: {
  rates: RateIndex;
  selection: Selection;
  age: number;
  quote: Quote;
  onChange: SelectionChange;
}) {
  const sumAssured = rates[selection.currency].sumAssured;

  return (
    <div className="space-y-6">
      <SectionHeading title="Hitung estimasi kontribusi">
        Berdasarkan tabel kontribusi resmi FLEXI. Isi data peserta dan pilih
        plan untuk melihat kontribusi beserta manfaatnya.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ContributionForm
            rates={rates}
            selection={selection}
            age={age}
            onChange={onChange}
          />
        </div>
        <div className="space-y-8 lg:col-span-7">
          <ContributionSummary
            selection={selection}
            age={age}
            quote={quote}
            sumAssured={sumAssured}
            onChange={onChange}
          />
          {isValidAge(age) && (
            <PolicyTimeline
              milestones={policyMilestones(
                selection.plan,
                selection.term,
                selection.ppp,
                age,
              )}
            />
          )}
          <PlanBenefits
            plan={selection.plan}
            sumAssured={sumAssured[selection.upIndex]}
            currency={selection.currency}
          />
        </div>
      </div>
    </div>
  );
}
