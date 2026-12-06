import { BenefitList, DeathBenefit } from "@/components/benefits";
import { PLAN_INFO } from "../../plans";
import { PolicySimulation } from "../contribution-table-tab";
import { LiveForm, type LivePageProps } from "./live-overview";

export function LiveTable(props: LivePageProps) {
  const { rates, selection } = props;
  const { currency, plan, upIndex } = selection;
  const info = PLAN_INFO[plan];

  return (
    <div className="flex flex-1 flex-col gap-3">
      <LiveForm {...props} />

      <div className="grid grid-cols-1 items-start gap-3 wide:grid-cols-[8fr_4fr]">
        <PolicySimulation live {...props} />

        <section className="space-y-3 rounded-2xl border bg-card p-4 shadow-sm">
          <div>
            <h2 className="text-base font-bold">Manfaat {info.title}</h2>
            <p className="text-sm font-semibold text-primary">{info.tagline}</p>
          </div>
          <DeathBenefit
            sumAssured={rates[currency].sumAssured[upIndex]}
            currency={currency}
          />
          <BenefitList
            live
            benefits={info.benefits}
            className="wide:grid-cols-1"
          />
        </section>
      </div>
    </div>
  );
}
