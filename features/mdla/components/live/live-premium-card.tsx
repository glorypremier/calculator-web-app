import { clientName } from "@/components/client-name-field";
import { FrequencyAmounts } from "@/components/frequency-amounts";
import { SchemeBadge } from "@/features/landing/scheme-badge";
import { formatCompactCurrency } from "@/lib/format";
import { participantLabel } from "@/lib/gender";
import { PLAN_INFO } from "../../plans";
import { termLabel } from "../../policy";
import { isValidAge } from "../../rates";
import { Unavailable } from "../premium-summary";
import type { LivePageProps } from "./live-overview";

export function LivePremiumCard({
  rates,
  selection,
  age,
  quote,
  update,
}: LivePageProps) {
  const { name, gender, plan, term, ppp, upIndex } = selection;

  return (
    <section
      aria-label="Estimasi premi"
      className="relative overflow-hidden rounded-2xl bg-brand-dark p-4 text-white shadow-lg"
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
          <SchemeBadge scheme="Konvensional" className="shrink-0 text-sm" />
        </div>
        <p className="text-sm text-brand-light/80">
          {participantLabel(isValidAge(age) ? age : undefined, gender)} · UP{" "}
          {formatCompactCurrency(rates.sumAssured[upIndex], "IDR")} ·{" "}
          {termLabel(term)}, bayar {ppp} tahun
        </p>

        {quote.status === "ok" ? (
          <FrequencyAmounts
            live
            annual={quote.annual}
            currency="IDR"
            frequency={selection.frequency}
            onChange={(frequency) => update({ frequency })}
            noun="premi"
          />
        ) : (
          <Unavailable
            quote={quote}
            selection={selection}
            age={age}
            sumAssured={rates.sumAssured}
            onChange={update}
          />
        )}
      </div>
    </section>
  );
}
