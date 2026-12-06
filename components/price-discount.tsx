import { formatAmount, formatCurrency, type CurrencyCode } from "@/lib/format";
import type { Discount } from "@/lib/frequency";
import { cn } from "@/lib/utils";

export function DiscountBadge({
  percent,
  className,
}: {
  percent: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-md bg-amber-300 px-1.5 py-0.5 text-[11px] leading-none font-bold whitespace-nowrap text-amber-950",
        className,
      )}
    >
      Hemat {formatAmount(percent)}%
    </span>
  );
}

export function PriceDiscount({
  discount: { normal, saving, percent },
  currency,
  className,
}: {
  discount: Discount;
  currency: CurrencyCode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-light",
        className,
      )}
    >
      <s className="text-brand-light/70 tabular-nums">
        <span className="sr-only">Harga bila dibayar bulanan: </span>
        {formatCurrency(normal, currency)}
      </s>
      <DiscountBadge percent={percent} />
      <span>
        Hemat {formatCurrency(saving, currency)} dibanding bayar bulanan
      </span>
    </p>
  );
}
