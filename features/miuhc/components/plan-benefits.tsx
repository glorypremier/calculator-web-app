import {
  Banknote,
  BedDouble,
  CircleCheck,
  Globe,
  Landmark,
  PlaneLanding,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Plan, Scheme } from "../constants";
import { PLAN_INFO } from "../plans";

type LiveProps = { live?: boolean; className?: string };

type Highlight = {
  label: string;
  value: string;
  icon: LucideIcon;
  iconClass: string;
};

function highlightsFor(plan: Plan): Highlight[] {
  const info = PLAN_INFO[plan];
  return [
    {
      label: "Batas manfaat tahunan",
      value: info.annualLimit,
      icon: Banknote,
      iconClass: "bg-amber-100 text-amber-700",
    },
    {
      label: "Limit booster",
      value: info.booster,
      icon: Rocket,
      iconClass: "bg-accent text-primary",
    },
    {
      label: "Kamar rawat inap",
      value: info.room,
      icon: BedDouble,
      iconClass: "bg-blue-100 text-blue-700",
    },
    {
      label: "Darurat di luar wilayah",
      value: info.outsideArea,
      icon: PlaneLanding,
      iconClass: "bg-red-100 text-red-700",
    },
  ];
}

export function PlanHighlights({
  plan,
  live,
  className,
}: { plan: Plan } & LiveProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2", className)}>
      {highlightsFor(plan).map(({ label, value, icon: Icon, iconClass }) =>
        live ? (
          <div key={label} className="rounded-xl border bg-card p-3 shadow-sm">
            <span className="flex items-center gap-1.5 text-sm text-neutral-500">
              <span className={cn("rounded-md p-1", iconClass)}>
                <Icon className="size-3.5" />
              </span>
              {label}
            </span>
            <span className="mt-1 block text-base leading-snug font-extrabold">
              {value}
            </span>
          </div>
        ) : (
          <div
            key={label}
            className="flex items-start gap-3 rounded-xl border bg-muted/50 p-4"
          >
            <div className={cn("rounded-lg p-2", iconClass)}>
              <Icon className="size-4" />
            </div>
            <div>
              <span className="block text-xs font-medium text-neutral-500">
                {label}
              </span>
              <span className="text-base font-extrabold">{value}</span>
            </div>
          </div>
        ),
      )}
    </div>
  );
}

export function CoverageBadge({ plan, live }: { plan: Plan } & LiveProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-xl border border-primary/20 bg-accent px-3 py-1.5 text-xs font-bold text-primary",
        live && "text-sm",
      )}
    >
      <Globe className="size-3.5 shrink-0" />
      {PLAN_INFO[plan].coverageArea}
    </div>
  );
}

export function PlanBenefitList({
  plan,
  live,
  className,
  children,
}: { plan: Plan; children?: ReactNode } & LiveProps) {
  return (
    <ul
      className={cn(
        live
          ? "grid grid-cols-1 gap-2 text-sm sm:grid-cols-2"
          : "grid grid-cols-1 gap-3 text-xs md:grid-cols-2",
        className,
      )}
    >
      {PLAN_INFO[plan].benefits.map((benefit) => (
        <li
          key={benefit}
          className={cn(
            live
              ? "flex items-start gap-2 rounded-xl border bg-card p-3 shadow-sm"
              : "flex items-start gap-2 rounded-lg border bg-muted/50 p-3",
          )}
        >
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <span
            className={cn(
              "leading-relaxed text-neutral-700",
              live && "leading-snug",
            )}
          >
            {benefit}
          </span>
        </li>
      ))}
      {children}
    </ul>
  );
}

export function SyariahExtra() {
  return (
    <div className="flex items-start gap-3 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 p-4">
      <Landmark className="mt-0.5 size-6 shrink-0 text-amber-600" />
      <div>
        <span className="block text-sm font-bold text-amber-800">
          Manfaat tambahan syariah
        </span>
        <p className="mt-1 text-xs text-amber-700">
          Mendapatkan <strong>Manfaat Rawat Jalan saat Haji dan Umroh</strong>{" "}
          sebesar <strong>Rp 5.000.000/tahun</strong> dengan sistem{" "}
          <em>Co-pay</em> 20% (Nasabah hanya membayar 20% dari total tagihan
          medis rawat jalan tersebut).
        </p>
      </div>
    </div>
  );
}

export function PlanBenefits({ plan, scheme }: { plan: Plan; scheme: Scheme }) {
  return (
    <section className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b pb-4">
        <div>
          <h3 className="text-lg font-bold">
            Manfaat utama plan {PLAN_INFO[plan].title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Manfaat utama asuransi medis rawat inap &amp; perlindungan premium
          </p>
        </div>
        <CoverageBadge plan={plan} />
      </div>

      <PlanHighlights plan={plan} />

      <div className="space-y-4">
        <h4 className="text-sm font-bold text-neutral-700">Manfaat lainnya</h4>
        <PlanBenefitList plan={plan} />
      </div>

      {scheme === "Syariah" && <SyariahExtra />}
    </section>
  );
}
