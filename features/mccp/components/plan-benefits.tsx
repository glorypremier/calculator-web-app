import {
  Activity,
  BedDouble,
  HeartHandshake,
  PiggyBank,
  Ribbon,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Plan } from "../constants";
import { PLAN_INFO, planCoverage, type CoverageId } from "../plans";

const ICONS: Record<CoverageId, LucideIcon> = {
  "late-stage": Activity,
  death: HeartHandshake,
  maturity: PiggyBank,
  "early-stage": Stethoscope,
  icu: BedDouble,
  "cancer-renewal": Ribbon,
};

export const MATURITY_NOTE =
  "Manfaat akhir masa pertanggungan dibayarkan jika polis masih aktif, setelah memperhitungkan manfaat akselerasi yang telah dibayarkan.";

export function CoverageList({
  plan,
  sumAssured,
  live,
  className,
}: {
  plan: Plan;
  sumAssured: number;
  live?: boolean;
  className?: string;
}) {
  const coverage = planCoverage(plan, sumAssured);

  if (live) {
    return (
      <ul
        className={cn(
          "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",
          className,
        )}
      >
        {coverage.map(({ id, label, amount }) => {
          const Icon = ICONS[id];
          return (
            <li key={id} className="rounded-xl border bg-card p-3 shadow-sm">
              <span className="flex items-center gap-1.5 text-sm text-neutral-500">
                <span className="rounded-md bg-accent p-1 text-primary">
                  <Icon className="size-3.5" />
                </span>
                {label}
              </span>
              <span className="mt-1 block text-base leading-snug font-extrabold">
                {formatRupiah(amount)}
              </span>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2", className)}>
      {coverage.map(({ id, label, rule, amount }) => {
        const Icon = ICONS[id];
        return (
          <li
            key={id}
            className="flex items-start gap-3 rounded-xl border bg-accent/60 p-4"
          >
            <div className="rounded-lg bg-accent p-2 text-primary">
              <Icon className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="block text-xs font-medium text-neutral-500">
                {label}
              </span>
              <span className="block text-base font-extrabold">
                {formatRupiah(amount)}
              </span>
              <span className="block text-xs text-muted-foreground">
                {rule}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function PlanBenefits({
  plan,
  sumAssured,
}: {
  plan: Plan;
  sumAssured: number;
}) {
  const info = PLAN_INFO[plan];

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
      <div className="border-b pb-4">
        <h3 className="text-lg font-bold">Manfaat {info.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{info.summary}</p>
      </div>

      <CoverageList plan={plan} sumAssured={sumAssured} />

      <p className="text-xs leading-relaxed text-muted-foreground">
        {MATURITY_NOTE} Seluruh manfaat mengikuti ketentuan polis.
      </p>
    </section>
  );
}
