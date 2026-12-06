import { Cake, Moon, Shield } from "lucide-react";
import { useId } from "react";
import { ChoiceGroup } from "@/components/choice-group";
import { ClientNameField } from "@/components/client-name-field";
import { Field, IconInput } from "@/components/field";
import { GenderChoice } from "@/components/gender-choice";
import { MAX_AGE, MIN_AGE, SCHEME_LABELS, SCHEMES } from "../constants";
import type { ClientProfile, ProfileChange } from "../use-client-profile";

export type FieldProps = {
  profile: ClientProfile;
  onChange: ProfileChange;
  hideLabel?: boolean;
};

const SCHEME_ICONS = { Conventional: Shield, Syariah: Moon };

export function NameField({ profile, onChange, hideLabel }: FieldProps) {
  return (
    <ClientNameField
      value={profile.name}
      onChange={(name) => onChange({ name })}
      hideLabel={hideLabel}
    />
  );
}

export function AgeField({ profile, onChange, hideLabel }: FieldProps) {
  const id = useId();
  return (
    <Field label="Usia (tahun)" htmlFor={id} hideLabel={hideLabel}>
      <IconInput
        id={id}
        icon={Cake}
        type="number"
        inputMode="numeric"
        min={MIN_AGE}
        max={MAX_AGE}
        value={profile.age}
        onChange={(event) => onChange({ age: event.target.value })}
      />
    </Field>
  );
}

export function GenderField({ profile, onChange, hideLabel }: FieldProps) {
  return (
    <Field label="Jenis kelamin" hideLabel={hideLabel}>
      <GenderChoice
        value={profile.gender}
        onChange={(gender) => onChange({ gender })}
      />
    </Field>
  );
}

export function SchemeField({ profile, onChange, hideLabel }: FieldProps) {
  return (
    <Field label="Prinsip pengelolaan" hideLabel={hideLabel}>
      <ChoiceGroup
        label="Prinsip pengelolaan proteksi"
        value={profile.scheme}
        onChange={(scheme) => onChange({ scheme })}
        className="grid grid-cols-2 gap-3 rounded-xl bg-muted p-1.5"
        itemClassName="h-10 rounded-lg font-bold text-neutral-500 hover:bg-transparent hover:text-foreground data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow"
        options={SCHEMES.map((scheme) => {
          const Icon = SCHEME_ICONS[scheme];
          return {
            value: scheme,
            content: (
              <>
                <Icon
                  className={scheme === "Syariah" ? "text-amber-500" : ""}
                />
                {SCHEME_LABELS[scheme]}
              </>
            ),
          };
        })}
      />
    </Field>
  );
}
