import {
  PolicySimulationTable,
  SimulationUnavailable,
} from "@/components/policy-simulation-table";
import { SectionHeading } from "@/components/section-heading";
import { formatCompactCurrency } from "@/lib/format";
import { MAX_AGE, MIN_AGE } from "../constants";
import { PLAN_INFO } from "../plans";
import { policyPlan, termLabel } from "../policy";
import type { Quote } from "../quote";
import { isValidAge, type RateIndex } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import {
  PlanField,
  ProfileFields,
  SumAssuredField,
  TermFields,
} from "./contribution-form";

type SimulationProps = {
  rates: RateIndex;
  selection: Selection;
  age: number;
  quote: Quote;
};

export function PolicySimulation({
  rates,
  selection,
  age,
  quote,
  live,
}: SimulationProps & { live?: boolean }) {
  if (!isValidAge(age)) {
    return (
      <SimulationUnavailable>
        {`Masukkan usia ${MIN_AGE}–${MAX_AGE} tahun untuk melihat simulasi kontribusi.`}
      </SimulationUnavailable>
    );
  }
  if (quote.status !== "ok") {
    return (
      <SimulationUnavailable>
        Kontribusi tidak tersedia untuk pilihan ini. Sesuaikan plan, masa, atau
        UP.
      </SimulationUnavailable>
    );
  }

  const { currency, plan, term, ppp, upIndex } = selection;
  const sumAssured = rates[currency].sumAssured[upIndex];

  return (
    <PolicySimulationTable
      live={live}
      plan={policyPlan(plan, term, ppp, age, quote.annual, sumAssured)}
      currency={currency}
      noun="kontribusi"
      title={`Simulasi ${PLAN_INFO[plan].title}`}
      description={`UP ${formatCompactCurrency(sumAssured, currency)} · Masa asuransi ${termLabel(term, age)} · Bayar ${ppp} tahun`}
    />
  );
}

export function ContributionTableTab({
  onChange,
  ...props
}: SimulationProps & { onChange: SelectionChange }) {
  const form = { ...props, onChange };

  return (
    <div className="space-y-6">
      <SectionHeading title="Tabel simulasi kontribusi">
        Ilustrasi kontribusi dan manfaat per tahun polis untuk plan yang
        dipilih.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm lg:col-span-5">
          <ProfileFields selection={props.selection} onChange={onChange} />
          <PlanField {...form} />
          <TermFields
            selection={props.selection}
            age={props.age}
            onChange={onChange}
          />
          <SumAssuredField {...form} />
        </section>
        <div className="lg:col-span-7">
          <PolicySimulation {...props} />
        </div>
      </div>
    </div>
  );
}
