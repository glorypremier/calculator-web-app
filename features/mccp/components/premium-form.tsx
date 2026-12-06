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
import { formatCompactCurrency, formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { MAX_AGE, MIN_AGE, MIN_PREMIUM, PLANS, PPPS } from "../constants";
import { PLAN_INFO } from "../plans";
import { pppLabel } from "../policy";
import { lookupPremiums, type Rates } from "../rates";
import type { Selection, SelectionChange } from "../selection";

type FormProps = {
  rates: Rates;
  selection: Selection;
  age: number;
  onChange: SelectionChange;
  live?: boolean;
};

type ProfileProps = Pick<FormProps, "selection" | "onChange"> & {
  hideLabel?: boolean;
};

type ChoiceProps = Pick<FormProps, "selection" | "onChange" | "live">;

export function NameField({ selection, onChange, hideLabel }: ProfileProps) {
  return (
    <ClientNameField
      value={selection.name}
      onChange={(name) => onChange({ name })}
      hideLabel={hideLabel}
    />
  );
}

export function AgeField({ selection, onChange, hideLabel }: ProfileProps) {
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

export function GenderField({ selection, onChange, hideLabel }: ProfileProps) {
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
}: ProfileProps & { className?: string }) {
  return (
    <div className={cn("space-y-6", className)}>
      <AgeField {...props} />
      <GenderField {...props} />
    </div>
  );
}

export function PlanField({ selection, onChange, live }: ChoiceProps) {
  return (
    <Field label="Plan" hideLabelOnTablet={live}>
      <ChoiceGroup
        label="Plan"
        value={selection.plan}
        onChange={(plan) => onChange({ plan })}
        className={cn("grid gap-2", live ? "grid-cols-2" : "grid-cols-1")}
        itemClassName={cn(
          CARD_CHOICE_CLASS,
          "flex-col items-stretch gap-1 p-3 text-left font-normal data-[state=on]:font-normal",
          live && "gap-0 px-3 py-1.5 leading-tight",
        )}
        options={PLANS.map((plan) => {
          const info = PLAN_INFO[plan];
          return {
            value: plan,
            content: live ? (
              <>
                <span className="text-base font-extrabold text-foreground">
                  {info.title}
                </span>
                <span className="text-sm text-muted-foreground">
                  {info.badge}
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
                  {info.summary}
                </span>
              </>
            ),
          };
        })}
      />
    </Field>
  );
}

export function PaymentField({ selection, onChange, live }: ChoiceProps) {
  return (
    <Field label="Masa pembayaran">
      <ChoiceGroup
        label="Masa pembayaran"
        value={selection.ppp}
        onChange={(ppp) => onChange({ ppp })}
        className={
          live
            ? "grid auto-cols-fr grid-flow-col gap-1.5"
            : "grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2"
        }
        itemClassName={cn(
          CARD_CHOICE_CLASS,
          live ? "h-11 px-2 text-sm leading-tight" : "h-11 px-2",
        )}
        options={PPPS.map((ppp) => ({ value: ppp, content: pppLabel(ppp) }))}
      />
    </Field>
  );
}

export function SumAssuredField({
  rates,
  selection,
  age,
  onChange,
  live,
}: FormProps) {
  const { gender, plan, ppp } = selection;
  const premiums = lookupPremiums(rates, gender, age, plan, ppp);
  const someUnavailable =
    premiums?.some((value) => value === null) &&
    premiums.some((value) => value !== null);

  const choices = (
    <ChoiceGroup
      label="Uang pertanggungan"
      value={String(selection.upIndex)}
      onChange={(upIndex) => onChange({ upIndex: Number(upIndex) })}
      className={
        live ? LIVE_CHIP_ROW_CLASS : "grid grid-cols-3 gap-2 sm:grid-cols-4"
      }
      itemClassName={cn(
        CARD_CHOICE_CLASS,
        "h-10 px-1",
        live ? "text-sm whitespace-nowrap" : "text-xs",
      )}
      options={rates.sumAssured.map((amount, index) => ({
        value: String(index),
        disabled: premiums?.[index] === null,
        content: formatCompactCurrency(amount, "IDR"),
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
          UP yang tidak aktif menghasilkan premi di bawah minimum{" "}
          {formatRupiah(MIN_PREMIUM)} per tahun.
        </p>
      )}
    </Field>
  );
}

export function PremiumForm(props: FormProps) {
  const { selection, onChange } = props;
  return (
    <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <SlidersHorizontal className="size-5 text-primary" />
          Data tertanggung &amp; plan
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Premi menyesuaikan data yang diisi.
        </p>
      </div>

      <NameField selection={selection} onChange={onChange} />
      <ProfileFields selection={selection} onChange={onChange} />
      <PlanField selection={selection} onChange={onChange} />
      <PaymentField selection={selection} onChange={onChange} />
      <SumAssuredField {...props} />
      <FrequencyField
        frequency={selection.frequency}
        onChange={(frequency) => onChange({ frequency })}
      />
    </section>
  );
}
