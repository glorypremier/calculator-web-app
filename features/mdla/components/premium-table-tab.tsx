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
import { isValidAge, type Rates } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import {
  PaymentField,
  PlanField,
  ProfileFields,
  SumAssuredField,
  TermField,
} from "./premium-form";

type SimulationProps = {
  rates: Rates;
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
        {`Masukkan usia ${MIN_AGE}–${MAX_AGE} tahun untuk melihat simulasi premi.`}
      </SimulationUnavailable>
    );
  }
  if (quote.status !== "ok") {
    return (
      <SimulationUnavailable>
        Premi tidak tersedia untuk pilihan ini. Sesuaikan masa pertanggungan,
        masa pembayaran, atau UP.
      </SimulationUnavailable>
    );
  }

  const { plan, term, ppp, upIndex } = selection;
  const sumAssured = rates.sumAssured[upIndex];

  return (
    <PolicySimulationTable
      live={live}
      plan={policyPlan(plan, term, ppp, age, quote.annual, sumAssured)}
      currency="IDR"
      noun="premi"
      title={`Simulasi MyLife ${PLAN_INFO[plan].title}`}
      description={`UP ${formatCompactCurrency(sumAssured, "IDR")} · Masa pertanggungan ${termLabel(term)} · Bayar ${ppp} tahun`}
    />
  );
}

export function PremiumTableTab({
  onChange,
  ...props
}: SimulationProps & { onChange: SelectionChange }) {
  const { selection } = props;
  const form = { ...props, onChange };

  return (
    <div className="space-y-6">
      <SectionHeading title="Tabel simulasi premi">
        Ilustrasi premi dan manfaat per tahun polis untuk plan yang dipilih.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm lg:col-span-5">
          <ProfileFields selection={selection} onChange={onChange} />
          <PlanField selection={selection} onChange={onChange} />
          <TermField {...form} />
          <PaymentField selection={selection} onChange={onChange} />
          <SumAssuredField {...form} />
        </section>
        <div className="lg:col-span-7">
          <PolicySimulation {...props} />
        </div>
      </div>
    </div>
  );
}
