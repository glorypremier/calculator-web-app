import { Moon, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductScheme } from "./products";

export function SchemeBadge({
  scheme,
  className,
}: {
  scheme: ProductScheme;
  className?: string;
}) {
  const syariah = scheme === "Syariah";
  const Icon = syariah ? Moon : ShieldCheck;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase",
        syariah ? "bg-brand text-white" : "bg-neutral-100 text-neutral-700",
        className,
      )}
    >
      <Icon className={cn("size-3", syariah && "text-amber-300")} />
      {scheme}
    </span>
  );
}

export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-neutral-300 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-neutral-500 uppercase",
        className,
      )}
    >
      Segera Hadir
    </span>
  );
}
