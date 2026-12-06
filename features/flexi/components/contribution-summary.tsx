import { clientName } from "@/components/client-name-field";
import { FrequencyAmounts } from "@/components/frequency-amounts";
import { SchemeBadge } from "@/features/landing/scheme-badge";
import {
  formatCompactCurrency,
  formatCurrency,
  type CurrencyCode,
} from "@/lib/format";
import { participantLabel } from "@/lib/gender";
import { MAX_AGE, MIN_AGE } from "../constants";
import { PLAN_INFO } from "../plans";
import { termLabel } from "../policy";
import type { Quote } from "../quote";
import { isValidAge } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import { ageRangeLabel } from "./contribution-form";

type SummaryProps = {
  selection: Selection;
  age: number;
  quote: Quote;
  sumAssured: number[];
  onChange: SelectionChange;
};

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] text-brand-light/70">{label}</dt>
      <dd className="text-sm font-semibold">{value}</dd>
    </div>
  );
}

export function Unavailable({
  quote,
  currency,
  sumAssured,
  onChange,
}: {
  quote: Exclude<Quote, { status: "ok" }>;
  currency: CurrencyCode;
  sumAssured: number[];
  onChange: SelectionChange;
}) {
  if (quote.status === "invalid-age") {
    return (
      <p className="mt-6 text-lg font-semibold">
        Masukkan usia {MIN_AGE}–{MAX_AGE} tahun untuk melihat kontribusi.
      </p>
    );
  }
  if (quote.status === "plan-unavailable") {
    return (
      <p className="mt-6 text-lg font-semibold">
        {quote.ages
          ? `Plan ini ${ageRangeLabel(quote.ages).toLowerCase()}.`
          : "Plan ini tidak tersedia untuk profil ini."}
      </p>
    );
  }
  const lowest = quote.lowestUpIndex;
  return (
    <div className="mt-6 space-y-3">
      <p className="text-lg font-semibold">
        Kontribusi untuk UP ini di bawah minimum{" "}
        {formatCurrency(quote.minimum, currency)} per tahun.
      </p>
      {lowest !== null && (
        <button
          type="button"
          onClick={() => onChange({ upIndex: lowest })}
          className="rounded-lg bg-white px-3 py-2 text-sm font-bold text-brand-dark transition hover:bg-brand-light"
        >
          Pakai UP terendah yang tersedia:{" "}
          {formatCompactCurrency(sumAssured[lowest], currency)}
        </button>
      )}
    </div>
  );
}

export function ContributionSummary({
  selection,
  age,
  quote,
  sumAssured,
  onChange,
}: SummaryProps) {
  const { name, currency, gender, plan, term, ppp, upIndex } = selection;
  const validAge = isValidAge(age) ? age : undefined;

  return (
    <section
      aria-label="Estimasi kontribusi"
      className="relative overflow-hidden rounded-3xl bg-brand-dark text-white shadow-xl"
    >
      <div className="absolute -top-24 -right-24 size-64 rounded-full bg-brand/70 blur-3xl" />

      <div className="relative p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold">
            {PLAN_INFO[plan].title}
          </span>
          <SchemeBadge scheme="Syariah" />
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold">
            {currency}
          </span>
        </div>

        <p className="mt-4 text-sm text-brand-light/80">
          Estimasi kontribusi untuk
        </p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight break-words">
          {clientName(name)}
        </p>
        <p className="text-sm text-brand-light/80">
          {participantLabel(validAge, gender)}
        </p>

        {quote.status === "ok" ? (
          <FrequencyAmounts
            annual={quote.annual}
            currency={currency}
            frequency={selection.frequency}
            onChange={(frequency) => onChange({ frequency })}
            noun="kontribusi"
          />
        ) : (
          <Unavailable
            quote={quote}
            currency={currency}
            sumAssured={sumAssured}
            onChange={onChange}
          />
        )}

        <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
          <Detail
            label="Uang pertanggungan"
            value={formatCurrency(sumAssured[upIndex], currency)}
          />
          <Detail label="Masa asuransi" value={termLabel(term, validAge)} />
          <Detail label="Masa pembayaran" value={`${ppp} tahun`} />
        </dl>
      </div>

      <div className="relative flex flex-col gap-2 border-t border-white/10 bg-black/15 px-6 py-4 text-xs text-brand-light/90 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Angka ini adalah estimasi. Kontribusi akhir mengikuti hasil
          underwriting perusahaan asuransi.
        </p>
        <p className="shrink-0 font-semibold text-white">
          Glory Premier Agency
        </p>
      </div>
    </section>
  );
}
