import { PriceDiscount } from "@/components/price-discount";
import { SchemeBadge } from "@/features/landing/scheme-badge";
import { formatRupiah } from "@/lib/format";
import { frequencyDiscount } from "@/lib/frequency";
import { GENDER_LABELS } from "@/lib/gender";
import { MAX_AGE, MIN_AGE, SCHEME_LABELS } from "../constants";
import { PLAN_INFO } from "../plans";
import type { Rate } from "../rates";
import type { ClientProfile } from "../use-client-profile";

type PremiumSummaryProps = {
  profile: ClientProfile;
  age: number;
  rate: Rate | null;
};

export function ageLabel(age: number) {
  return Number.isInteger(age) ? `${age} tahun` : "Usia belum diisi";
}

export function PremiumSummary({ profile, age, rate }: PremiumSummaryProps) {
  const { name, gender, scheme, plan } = profile;
  const discount =
    rate && frequencyDiscount(rate.annual, rate.monthly, "annual", "IDR");

  return (
    <section
      aria-label="Estimasi premi"
      className="relative overflow-hidden rounded-3xl bg-brand-dark text-white shadow-xl"
    >
      <div className="absolute -top-24 -right-24 size-64 rounded-full bg-brand/70 blur-3xl" />

      <div className="relative p-6 sm:p-8">
        <p className="text-sm text-brand-light/80">Estimasi premi untuk</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight break-words">
          {name.trim() || "Nasabah"}
        </p>
        <p className="text-sm text-brand-light/80">
          {ageLabel(age)}, {GENDER_LABELS[gender]}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold">
            Plan {PLAN_INFO[plan].title}
          </span>
          <SchemeBadge scheme={SCHEME_LABELS[scheme]} />
        </div>

        {rate ? (
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              {discount && (
                <PriceDiscount
                  discount={discount}
                  currency="IDR"
                  className="mb-1"
                />
              )}
              <p className="text-4xl font-black tracking-tight tabular-nums sm:text-5xl">
                {formatRupiah(rate.annual)}
              </p>
              <p className="mt-1 text-sm text-brand-light">per tahun</p>
            </div>
            <div className="sm:text-right">
              <p className="text-2xl font-bold tracking-tight tabular-nums">
                {formatRupiah(rate.monthly)}
              </p>
              <p className="mt-1 text-sm text-brand-light">per bulan</p>
            </div>
          </div>
        ) : (
          <p className="mt-8 text-lg font-semibold">
            Masukkan usia {MIN_AGE}–{MAX_AGE} tahun untuk melihat premi.
          </p>
        )}
      </div>

      <div className="relative flex flex-col gap-2 border-t border-white/10 bg-black/15 px-6 py-4 text-xs text-brand-light/90 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Angka ini adalah estimasi. Premi akhir mengikuti hasil underwriting
          perusahaan asuransi.
        </p>
        <p className="shrink-0 font-semibold text-white">
          Glory Premier Agency
        </p>
      </div>
    </section>
  );
}
