import { BenefitList, DeathBenefit } from "@/components/benefits";
import { MDLA_BENEFITS, PLAN_INFO } from "../../plans";
import { MaturityBenefit } from "../plan-benefits";
import { PolicySimulation } from "../premium-table-tab";
import { LiveForm, type LivePageProps } from "./live-overview";

export function LiveTable(props: LivePageProps) {
  const { rates, selection } = props;
  const { plan, upIndex } = selection;
  const info = PLAN_INFO[plan];
  const sumAssured = rates.sumAssured[upIndex];

  return (
    <div className="flex flex-1 flex-col gap-3">
      <LiveForm {...props} />

      <div className="grid grid-cols-1 items-start gap-3 wide:grid-cols-[8fr_4fr]">
        <PolicySimulation live {...props} />

        <section className="space-y-3 rounded-2xl border bg-card p-4 shadow-sm">
          <div>
            <h2 className="text-base font-bold">Manfaat {info.title}</h2>
            <p className="text-sm text-muted-foreground">{info.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <DeathBenefit sumAssured={sumAssured} currency="IDR" />
            <MaturityBenefit plan={plan} sumAssured={sumAssured} />
          </div>
          <BenefitList
            live
            titlesOnly
            benefits={MDLA_BENEFITS}
            className="wide:grid-cols-1"
          />
        </section>
      </div>
    </div>
  );
}
