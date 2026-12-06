import { User } from "lucide-react";
import { useId } from "react";
import { Field, IconInput } from "@/components/field";

export function clientName(name: string) {
  return name.trim() || "Nasabah";
}

export function ClientNameField({
  value,
  onChange,
  hideLabel,
}: {
  value: string;
  onChange: (name: string) => void;
  hideLabel?: boolean;
}) {
  const id = useId();
  return (
    <Field label="Nama lengkap" htmlFor={id} hideLabel={hideLabel}>
      <IconInput
        id={id}
        icon={User}
        value={value}
        placeholder="Masukkan nama nasabah"
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}
