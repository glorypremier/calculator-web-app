import { Mars, Venus } from "lucide-react";
import { ChoiceGroup } from "@/components/choice-group";
import { GENDER_LABELS, GENDERS, type Gender } from "@/lib/gender";

const GENDER_ICONS = { M: Mars, F: Venus };

export function GenderChoice({
  value,
  onChange,
}: {
  value: Gender;
  onChange: (gender: Gender) => void;
}) {
  return (
    <ChoiceGroup
      label="Jenis kelamin"
      value={value}
      onChange={onChange}
      className="grid grid-cols-2 gap-2"
      itemClassName="h-11 rounded-xl border border-border bg-card font-medium text-neutral-600 data-[state=on]:border-primary data-[state=on]:bg-accent data-[state=on]:font-semibold data-[state=on]:text-primary"
      options={GENDERS.map((gender) => {
        const Icon = GENDER_ICONS[gender];
        return {
          value: gender,
          content: (
            <>
              <Icon />
              {GENDER_LABELS[gender]}
            </>
          ),
        };
      })}
    />
  );
}
