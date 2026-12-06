import { PriceDiscount } from "@/components/price-discount";
import { SchemeBadge } from "@/features/landing/scheme-badge";
import { formatRupiah } from "@/lib/format";
import { frequencyDiscount } from "@/lib/frequency";
import { GENDER_LABELS } from "@/lib/gender";
import { cn } from "@/lib/utils";
import { MAX_AGE, MIN_AGE, SCHEME_LABELS } from "../../constants";
import { PLAN_INFO } from "../../plans";
import { ageLabel } from "../premium-summary";
import type { LivePageProps } from "./live-overview";

export function LivePremiumCard({
  profile,
  age,
  rate,
  className,
}: Omit<LivePageProps, "update"> & { className?: string }) {
  const { name, gender, scheme, plan } = profile;
  const discount =
    rate && frequencyDiscount(rate.annual, rate.monthly, "annual", "IDR");

  return (
    <section
      aria-label="Estimasi premi"
      className={cn(
        "relative overflow-hidden rounded-2xl bg-brand-dark p-4 text-white shadow-lg",
        className,
      )}
    >
      <div className="absolute -top-16 -right-16 size-40 rounded-full bg-brand/70 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <p className="mr-auto min-w-0 text-lg font-bold break-words">
            {name.trim() || "Nasabah"}
          </p>
          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-semibold">
            Plan {PLAN_INFO[plan].title}
          </span>
          <SchemeBadge
            scheme={SCHEME_LABELS[scheme]}
            className="shrink-0 text-sm"
          />
        </div>

        {discount && (
          <PriceDiscount discount={discount} currency="IDR" className="mt-2" />
        )}

        {rate ? (
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-4xl font-black tracking-tight tabular-nums">
              {formatRupiah(rate.annual)}
            </span>
            <span className="text-sm text-brand-light">per tahun</span>
          </p>
        ) : (
          <p className="mt-2 text-base font-semibold">
            Masukkan usia {MIN_AGE}–{MAX_AGE} tahun untuk melihat premi.
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-brand-light">
          {rate && (
            <p>
              <span className="text-lg font-bold text-white tabular-nums">
                {formatRupiah(rate.monthly)}
              </span>{" "}
              per bulan
            </p>
          )}
          <p className="text-brand-light/80">
            {ageLabel(age)}, {GENDER_LABELS[gender]}
          </p>
        </div>
      </div>
    </section>
  );
}
