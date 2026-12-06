import { CARD_CHOICE_CLASS, ChoiceGroup } from "@/components/choice-group";
import { Field } from "@/components/field";
import { DiscountBadge, PriceDiscount } from "@/components/price-discount";
import { formatCurrency, type CurrencyCode } from "@/lib/format";
import {
  FREQUENCIES,
  frequencyAmount,
  frequencyDiscount,
  type Frequency,
} from "@/lib/frequency";
import { cn } from "@/lib/utils";

type FrequencyProps = {
  frequency: Frequency;
  onChange: (frequency: Frequency) => void;
};

export function FrequencyField({ frequency, onChange }: FrequencyProps) {
  return (
    <Field label="Frekuensi pembayaran">
      <ChoiceGroup
        label="Frekuensi pembayaran"
        value={frequency}
        onChange={onChange}
        className="grid grid-cols-2 gap-2"
        itemClassName={cn(
          CARD_CHOICE_CLASS,
          "h-auto flex-col gap-0 py-2 data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background",
        )}
        options={FREQUENCIES.map(({ id, label, factor }) => ({
          value: id,
          content: (
            <>
              <span>{label}</span>
              <span className="text-[10px] font-normal opacity-70">
                Faktor {factor.toLocaleString("id-ID")}
              </span>
            </>
          ),
        }))}
      />
    </Field>
  );
}

export function FrequencyAmounts({
  annual,
  currency,
  frequency,
  onChange,
  noun,
  live,
}: FrequencyProps & {
  annual: number;
  currency: CurrencyCode;
  noun: string;
  live?: boolean;
}) {
  const chosen = FREQUENCIES.find(({ id }) => id === frequency)!;
  const amount = (id: Frequency) =>
    formatCurrency(frequencyAmount(annual, id, currency), currency);
  const discount = (id: Frequency) =>
    frequencyDiscount(
      frequencyAmount(annual, id, currency),
      frequencyAmount(annual, "monthly", currency),
      id,
      currency,
    );
  const chosenDiscount = discount(frequency);
  const longAmounts = FREQUENCIES.some(({ id }) => amount(id).length > 13);

  return (
    <div className={cn(live && "@container")}>
      <div
        className={
          live
            ? "mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1"
            : "mt-6 space-y-1"
        }
      >
        {chosenDiscount && (
          <PriceDiscount
            discount={chosenDiscount}
            currency={currency}
            className="basis-full"
          />
        )}
        <p
          className={cn(
            "font-black tracking-tight tabular-nums",
            live
              ? "text-[min(3rem,11.5cqi)] leading-none"
              : "text-4xl sm:text-5xl",
          )}
        >
          {amount(frequency)}
        </p>
        <p className="text-sm whitespace-nowrap text-brand-light">
          per {chosen.unit}
          {!live &&
            frequency !== "annual" &&
            ` · ${noun} tahunan ${formatCurrency(annual, currency)}`}
        </p>
      </div>
      <div
        role="group"
        aria-label="Frekuensi pembayaran"
        className={cn(
          "grid grid-cols-2 gap-2",
          !live && "mt-6 sm:grid-cols-4",
          live && "mt-3",
          live &&
            (longAmounts
              ? "@min-[38.5rem]:grid-cols-4"
              : "@min-[33rem]:grid-cols-4"),
        )}
      >
        {FREQUENCIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === frequency}
            onClick={() => onChange(id)}
            className={cn(
              "rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left transition hover:border-white/30",
              id === frequency && "border-white/40 bg-white/15",
              live && "px-2.5 py-1.5",
            )}
          >
            <span
              className={cn(
                "block text-brand-light/80",
                live ? "text-sm" : "text-[11px]",
              )}
            >
              {label}
            </span>
            <span className="block text-sm font-bold whitespace-nowrap tabular-nums">
              {amount(id)}
            </span>
            {discount(id) && (
              <DiscountBadge
                percent={discount(id)!.percent}
                className="mt-1 inline-block"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
