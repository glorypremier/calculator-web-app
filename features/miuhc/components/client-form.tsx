import Image from "next/image";
import { UserPen } from "lucide-react";
import { Field } from "@/components/field";
import {
  AgeField,
  GenderField,
  NameField,
  SchemeField,
  type FieldProps,
} from "./client-fields";
import { PlanPicker } from "./plan-picker";

export function ClientForm({ profile, onChange }: FieldProps) {
  return (
    <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <UserPen className="size-5 text-primary" />
          Data nasabah
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Premi dan manfaat menyesuaikan data yang diisi.
        </p>
      </div>

      <NameField profile={profile} onChange={onChange} />
      <AgeField profile={profile} onChange={onChange} />
      <GenderField profile={profile} onChange={onChange} />
      <SchemeField profile={profile} onChange={onChange} />

      <Field label="Plan">
        <PlanPicker
          value={profile.plan}
          onChange={(plan) => onChange({ plan })}
        />
      </Field>

      <div className="flex items-center gap-3 rounded-xl border bg-muted/50 p-4 text-xs text-muted-foreground">
        <Image
          src="/images/glo-mascot.jpeg"
          alt="Glo, maskot Glory Premier Agency"
          width={96}
          height={96}
          className="h-24 w-auto shrink-0 object-contain"
        />
        <div>
          <span className="font-bold text-foreground">Halo, saya Glo!</span>
          <p className="mt-0.5">
            Semua data perhitungan premi diolah secara otomatis berdasarkan
            parameter umur, jenis kelamin, dan plan pertanggungan terpilih
            sesuai tabel premi resmi.
          </p>
        </div>
      </div>
    </section>
  );
}
