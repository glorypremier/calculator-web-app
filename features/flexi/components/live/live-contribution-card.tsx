import { clientName } from "@/components/client-name-field";
import { FrequencyAmounts } from "@/components/frequency-amounts";
import { SchemeBadge } from "@/features/landing/scheme-badge";
import { formatCompactCurrency } from "@/lib/format";
import { participantLabel } from "@/lib/gender";
import { cn } from "@/lib/utils";
import { PLAN_INFO } from "../../plans";
import { isValidAge } from "../../rates";
import { Unavailable } from "../contribution-summary";
import type { LivePageProps } from "./live-overview";

export function LiveContributionCard({
  rates,
  selection,
  age,
  quote,
  update,
  className,
}: LivePageProps & { className?: string }) {
  const { name, currency, gender, plan, upIndex } = selection;
  const sumAssured = rates[currency].sumAssured;

  return (
    <section
      aria-label="Estimasi kontribusi"
      className={cn(
        "relative overflow-hidden rounded-2xl bg-brand-dark p-4 text-white shadow-lg",
        className,
      )}
    >
      <div className="absolute -top-16 -right-16 size-40 rounded-full bg-brand/70 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="mr-auto min-w-0 text-lg font-bold break-words">
            {clientName(name)}
          </p>
          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-semibold">
            {PLAN_INFO[plan].title}
          </span>
          <SchemeBadge scheme="Syariah" className="shrink-0 text-sm" />
        </div>
        <p className="text-sm text-brand-light/80">
          {participantLabel(isValidAge(age) ? age : undefined, gender)} · UP{" "}
          {formatCompactCurrency(sumAssured[upIndex], currency)} · {currency}
        </p>

        {quote.status === "ok" ? (
          <FrequencyAmounts
            live
            annual={quote.annual}
            currency={currency}
            frequency={selection.frequency}
            onChange={(frequency) => update({ frequency })}
            noun="kontribusi"
          />
        ) : (
          <Unavailable
            quote={quote}
            currency={currency}
            sumAssured={sumAssured}
            onChange={update}
          />
        )}
      </div>
    </section>
  );
}
