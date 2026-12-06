import { PolicyTimeline } from "@/components/policy-timeline";
import { SectionHeading } from "@/components/section-heading";
import { policyMilestones } from "../policy";
import { hasCover, type Quote } from "../quote";
import type { Rates } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import { PlanBenefits } from "./plan-benefits";
import { PremiumForm } from "./premium-form";
import { PremiumSummary } from "./premium-summary";

export function CalculatorTab({
  rates,
  selection,
  age,
  quote,
  onChange,
}: {
  rates: Rates;
  selection: Selection;
  age: number;
  quote: Quote;
  onChange: SelectionChange;
}) {
  const { plan, term, ppp, upIndex } = selection;
  const sumAssured = rates.sumAssured[upIndex];

  return (
    <div className="space-y-6">
      <SectionHeading title="Hitung estimasi premi">
        Berdasarkan tabel premi resmi MDLA. Isi data tertanggung dan pilih plan
        untuk melihat premi beserta manfaatnya.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PremiumForm
            rates={rates}
            selection={selection}
            age={age}
            onChange={onChange}
          />
        </div>
        <div className="space-y-8 lg:col-span-7">
          <PremiumSummary
            selection={selection}
            age={age}
            quote={quote}
            sumAssured={rates.sumAssured}
            onChange={onChange}
          />
          {hasCover(quote) && (
            <PolicyTimeline
              milestones={policyMilestones(plan, term, ppp, age, sumAssured)}
            />
          )}
          <PlanBenefits plan={plan} sumAssured={sumAssured} />
        </div>
      </div>
    </div>
  );
}
