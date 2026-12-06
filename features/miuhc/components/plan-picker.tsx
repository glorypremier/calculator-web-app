import { Gem } from "lucide-react";
import { ChoiceGroup } from "@/components/choice-group";
import { cn } from "@/lib/utils";
import { PLANS, type Plan } from "../constants";
import { PLAN_INFO } from "../plans";

type PlanPickerProps = {
  value: Plan;
  onChange: (plan: Plan) => void;
  live?: boolean;
};

export function PlanPicker({ value, onChange, live }: PlanPickerProps) {
  return (
    <ChoiceGroup
      label="Tingkat plan medis"
      value={value}
      onChange={onChange}
      className={cn(
        "grid grid-cols-2 gap-2",
        live && "sm:grid-cols-4 wide:grid-cols-7",
      )}
      itemClassName={cn(
        "h-auto flex-col items-stretch justify-start gap-0 rounded-xl border border-border bg-card p-3 text-left font-normal hover:border-primary/50 data-[state=on]:border-primary data-[state=on]:bg-accent/40 data-[state=on]:ring-2 data-[state=on]:ring-primary",
        live && "px-3 py-1 leading-tight",
      )}
      options={PLANS.map((plan) => {
        const info = PLAN_INFO[plan];
        const gem = <Gem className={cn("size-3 shrink-0", info.gemClass)} />;
        return {
          value: plan,
          content: live ? (
            <>
              <span className="flex items-center justify-between gap-1 text-base font-extrabold text-foreground">
                {plan}
                {gem}
              </span>
              <span className="text-sm whitespace-normal text-muted-foreground">
                Limit{" "}
                <span className="whitespace-nowrap">{info.limitLabel}</span>
              </span>
            </>
          ) : (
            <>
              <span className="flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-wide text-neutral-400 uppercase">
                  {info.region}
                </span>
                {gem}
              </span>
              <span className="mt-1 text-base font-extrabold text-foreground">
                {plan}
              </span>
              <span className="mt-1 text-[10px] text-muted-foreground">
                Limit {info.limitLabel}
              </span>
            </>
          ),
        };
      })}
    />
  );
}
