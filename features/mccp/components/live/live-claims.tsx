import { Carousel } from "@/components/carousel";
import { claimScenarios } from "../../claims";
import { ScenarioCard } from "../claims-tab";
import { PlanField, SumAssuredField } from "../premium-form";
import type { LivePageProps } from "./live-overview";

export function LiveClaims({ rates, selection, update, age }: LivePageProps) {
  const form = { rates, selection, age, onChange: update, live: true };
  const { plan, upIndex } = selection;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <section className="grid grid-cols-1 items-end gap-3 rounded-2xl border bg-card p-3 shadow-sm wide:xl:grid-cols-[2fr_3fr]">
        <PlanField {...form} />
        <SumAssuredField {...form} />
      </section>
      <Carousel
        label="Simulasi klaim"
        itemLabel="Skenario"
        itemClassName="basis-full sm:basis-[calc((100%-0.75rem)/2)] wide:basis-[calc((100%-1.5rem)/3)]"
      >
        {claimScenarios(plan, rates.sumAssured[upIndex]).map(
          (scenario, index) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              number={index + 1}
              plan={plan}
              live
            />
          ),
        )}
      </Carousel>
    </div>
  );
}
