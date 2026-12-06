import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Product } from "./products";
import { ComingSoonBadge, SchemeBadge } from "./scheme-badge";

const CARD_CLASS =
  "flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm";

export function ProductCard({ product }: { product: Product }) {
  const { code, name, type, icon: Icon, schemes, description, href } = product;

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
          <Icon className="size-6" />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {schemes.map((scheme) => (
            <SchemeBadge key={scheme} scheme={scheme} />
          ))}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-extrabold tracking-tight">{code}</h3>
        <p className="text-sm font-semibold text-neutral-600">{name}</p>
        <p className="mt-1 text-xs font-bold tracking-wider text-brand uppercase">
          {type}
        </p>
      </div>
      <p className="mt-3 flex-1 text-sm text-neutral-600">{description}</p>
      <div className="mt-5 border-t pt-4">
        {href ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand">
            Buka Kalkulator
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </span>
        ) : (
          <ComingSoonBadge />
        )}
      </div>
    </>
  );

  return href ? (
    <Link
      href={href}
      className={cn(
        CARD_CLASS,
        "group transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md",
      )}
    >
      {body}
    </Link>
  ) : (
    <div aria-disabled className={cn(CARD_CLASS, "opacity-70")}>
      {body}
    </div>
  );
}
