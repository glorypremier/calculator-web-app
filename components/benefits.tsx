import { CircleCheck, HeartHandshake, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { formatCurrency, type CurrencyCode } from "@/lib/format";
import { cn } from "@/lib/utils";

export type Benefit = { title: string; description: string };

export function BenefitHighlight({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-accent/60 p-4">
      <div className="rounded-lg bg-accent p-2 text-primary">
        <Icon className="size-4" />
      </div>
      <div>
        <span className="block text-xs font-medium text-neutral-500">
          {label}
        </span>
        <span className="text-base font-extrabold">{value}</span>
      </div>
    </div>
  );
}

export function BenefitBadge({
  icon: Icon,
  children,
  className,
}: {
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-xl border border-primary/20 bg-accent px-3 py-1.5 text-sm font-bold text-primary",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" />
      {children}
    </div>
  );
}

export function DeathBenefit({
  sumAssured,
  currency,
  className,
}: {
  sumAssured: number;
  currency: CurrencyCode;
  className?: string;
}) {
  return (
    <BenefitBadge icon={HeartHandshake} className={className}>
      Meninggal dunia: 100% UP · {formatCurrency(sumAssured, currency)}
    </BenefitBadge>
  );
}

export function BenefitList({
  benefits,
  live,
  titlesOnly,
  className,
}: {
  benefits: Benefit[];
  live?: boolean;
  titlesOnly?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        live
          ? "grid grid-cols-1 gap-2 text-sm sm:grid-cols-2"
          : "grid grid-cols-1 gap-3 text-xs md:grid-cols-2",
        className,
      )}
    >
      {benefits.map(({ title, description }) => (
        <li
          key={title}
          className={cn(
            "flex items-start gap-2",
            live
              ? "rounded-xl border bg-card p-3 shadow-sm"
              : "rounded-lg border bg-muted/50 p-3",
          )}
        >
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <span
            className={cn(
              "text-neutral-700",
              live ? "leading-snug" : "leading-relaxed",
            )}
          >
            <strong className="block text-foreground">{title}</strong>
            {!titlesOnly && description}
          </span>
        </li>
      ))}
    </ul>
  );
}
