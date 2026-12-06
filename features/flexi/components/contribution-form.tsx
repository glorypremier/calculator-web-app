import { Cake, SlidersHorizontal } from "lucide-react";
import { useId } from "react";
import { CARD_CHOICE_CLASS, ChoiceGroup } from "@/components/choice-group";
import { ClientNameField } from "@/components/client-name-field";
import {
  Field,
  IconInput,
  LIVE_CHIP_ROW_CLASS,
  LiveInlineField,
} from "@/components/field";
import { FrequencyField } from "@/components/frequency-amounts";
import { GenderChoice } from "@/components/gender-choice";
import { formatCompactCurrency, formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  CURRENCIES,
  MAX_AGE,
  MIN_AGE,
  MIN_CONTRIBUTION,
  PLAN_TERMS,
  PLANS,
  type Term,
} from "../constants";
import { PLAN_INFO } from "../plans";
import { termLabel } from "../policy";
import { isPlanAvailable, planAgeRange, type AgeRange } from "../quote";
import { isValidAge, lookupContributions, type RateIndex } from "../rates";
import type { Selection, SelectionChange } from "../selection";

type FormProps = {
  rates: RateIndex;
  selection: Selection;
  age: number;
  onChange: SelectionChange;
  live?: boolean;
};

type ProfileFieldProps = Pick<FormProps, "selection" | "onChange"> & {
  hideLabel?: boolean;
};

export function ageRangeLabel({ min, max }: AgeRange) {
  return max === MAX_AGE
    ? `Tersedia mulai usia ${min} tahun`
    : `Tersedia untuk usia ${min}–${max} tahun`;
}

export function NameField({
  selection,
  onChange,
  hideLabel,
}: ProfileFieldProps) {
  return (
    <ClientNameField
      value={selection.name}
      onChange={(name) => onChange({ name })}
      hideLabel={hideLabel}
    />
  );
}

export function CurrencyField({
  selection,
  onChange,
  hideLabel,
}: ProfileFieldProps) {
  return (
    <Field label="Mata uang" hideLabel={hideLabel}>
      <ChoiceGroup
        label="Mata uang"
        value={selection.currency}
        onChange={(currency) => onChange({ currency })}
        className="grid grid-cols-2 gap-3 rounded-xl bg-muted p-1.5"
        itemClassName="h-9 rounded-lg font-bold text-neutral-500 hover:bg-transparent hover:text-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow"
        options={CURRENCIES.map((currency) => ({
          value: currency,
          content: currency,
        }))}
      />
    </Field>
  );
}

export function AgeField({
  selection,
  onChange,
  hideLabel,
}: ProfileFieldProps) {
  const id = useId();
  return (
    <Field label="Usia masuk (tahun)" htmlFor={id} hideLabel={hideLabel}>
      <IconInput
        id={id}
        icon={Cake}
        type="number"
        inputMode="numeric"
        min={MIN_AGE}
        max={MAX_AGE}
        value={selection.age}
        onChange={(event) => onChange({ age: event.target.value })}
      />
    </Field>
  );
}

export function GenderField({
  selection,
  onChange,
  hideLabel,
}: ProfileFieldProps) {
  return (
    <Field label="Jenis kelamin" hideLabel={hideLabel}>
      <GenderChoice
        value={selection.gender}
        onChange={(gender) => onChange({ gender })}
      />
    </Field>
  );
}

export function ProfileFields({
  className,
  ...props
}: ProfileFieldProps & { className?: string }) {
  return (
    <div className={cn("space-y-6", className)}>
      <CurrencyField {...props} />
      <AgeField {...props} />
      <GenderField {...props} />
    </div>
  );
}

export function PlanField({
  rates,
  selection,
  age,
  onChange,
  live,
}: FormProps) {
  const { currency, gender } = selection;
  return (
    <Field label="Plan" hideLabelOnTablet={live}>
      <ChoiceGroup
        label="Plan"
        value={selection.plan}
        onChange={(plan) => onChange({ plan })}
        className={cn("grid gap-2", live ? "grid-cols-3" : "grid-cols-1")}
        itemClassName={cn(
          CARD_CHOICE_CLASS,
          "flex-col items-stretch gap-1 p-3 text-left font-normal data-[state=on]:font-normal",
          live && "gap-0 px-3 py-1.5 leading-tight",
        )}
        options={PLANS.map((plan) => {
          const info = PLAN_INFO[plan];
          const available =
            !isValidAge(age) ||
            isPlanAvailable(rates, currency, gender, age, plan);
          const ages = planAgeRange(rates, currency, gender, plan);
          const note = available || !ages ? null : ageRangeLabel(ages);
          return {
            value: plan,
            disabled: !available,
            content: live ? (
              <>
                <span className="text-base font-extrabold text-foreground">
                  {info.title}
                </span>
                <span className="text-sm text-muted-foreground">
                  {note ?? info.badge}
                </span>
              </>
            ) : (
              <>
                <span className="flex items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-foreground">
                    {info.title}
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold tracking-wide text-amber-800 uppercase">
                    {info.badge}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground">
                  {note ?? info.summary}
                </span>
              </>
            ),
          };
        })}
      />
    </Field>
  );
}

export function TermFields({
  selection,
  age,
  onChange,
  live,
}: Omit<FormProps, "rates">) {
  const terms = PLAN_TERMS[selection.plan];
  const ppps = terms.find(({ term }) => term === selection.term)!.ppps;
  const groupClassName = live
    ? "grid auto-cols-fr grid-flow-col gap-2"
    : "grid grid-cols-1 gap-2";
  const itemClassName = cn(
    CARD_CHOICE_CLASS,
    live ? "h-13 px-2 sm:not-wide:h-11" : "h-11 px-2",
  );

  return (
    <div
      className={live ? "contents" : "grid grid-cols-1 gap-6 sm:grid-cols-2"}
    >
      <Field label="Masa asuransi">
        <ChoiceGroup
          label="Masa asuransi"
          value={selection.term}
          onChange={(term: Term) => onChange({ term })}
          className={groupClassName}
          itemClassName={itemClassName}
          options={terms.map(({ term }) => ({
            value: term,
            content: termLabel(term, isValidAge(age) ? age : undefined),
          }))}
        />
      </Field>
      <Field label="Masa pembayaran">
        <ChoiceGroup
          label="Masa pembayaran"
          value={String(selection.ppp)}
          onChange={(ppp) => onChange({ ppp: Number(ppp) })}
          className={groupClassName}
          itemClassName={itemClassName}
          options={ppps.map((ppp) => ({
            value: String(ppp),
            content: `${ppp} tahun`,
          }))}
        />
      </Field>
    </div>
  );
}

export function SumAssuredField({
  rates,
  selection,
  age,
  onChange,
  live,
}: FormProps) {
  const { currency, gender, plan, term, ppp } = selection;
  const contributions = lookupContributions(
    rates,
    currency,
    gender,
    age,
    plan,
    term,
    ppp,
  );
  const someUnavailable =
    contributions?.some((value) => value === null) &&
    contributions.some((value) => value !== null);

  const choices = (
    <ChoiceGroup
      label="Uang pertanggungan"
      value={String(selection.upIndex)}
      onChange={(upIndex) => onChange({ upIndex: Number(upIndex) })}
      className={
        live ? LIVE_CHIP_ROW_CLASS : "grid grid-cols-2 gap-2 sm:grid-cols-5"
      }
      itemClassName={cn(
        CARD_CHOICE_CLASS,
        "h-10 px-1",
        live ? "text-sm whitespace-nowrap" : "text-xs",
      )}
      options={rates[currency].sumAssured.map((amount, index) => ({
        value: String(index),
        disabled: contributions?.[index] === null,
        content: formatCompactCurrency(amount, currency),
      }))}
    />
  );

  if (live) {
    return (
      <LiveInlineField label="Uang pertanggungan">{choices}</LiveInlineField>
    );
  }

  return (
    <Field label="Uang pertanggungan (UP)">
      {choices}
      {someUnavailable && (
        <p className="text-xs text-muted-foreground">
          UP yang tidak aktif menghasilkan kontribusi di bawah minimum{" "}
          {formatCurrency(MIN_CONTRIBUTION[currency][plan], currency)} per
          tahun.
        </p>
      )}
    </Field>
  );
}

export function ContributionForm(props: FormProps) {
  return (
    <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <SlidersHorizontal className="size-5 text-primary" />
          Data peserta &amp; plan
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Kontribusi menyesuaikan data yang diisi.
        </p>
      </div>

      <NameField selection={props.selection} onChange={props.onChange} />
      <ProfileFields selection={props.selection} onChange={props.onChange} />
      <PlanField {...props} />
      <TermFields
        selection={props.selection}
        age={props.age}
        onChange={props.onChange}
      />
      <SumAssuredField {...props} />
      <FrequencyField
        frequency={props.selection.frequency}
        onChange={(frequency) => props.onChange({ frequency })}
      />
    </section>
  );
}
