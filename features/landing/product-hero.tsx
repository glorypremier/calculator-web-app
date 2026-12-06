import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Product } from "./products";
import { SchemeBadge } from "./scheme-badge";

export function ProductHero({ product }: { product: Product }) {
  const { code, name, type, icon: Icon, schemes, description } = product;

  return (
    <div className="space-y-4">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="transition hover:text-brand">
              Beranda
            </Link>
          </li>
          <li className="flex items-center gap-1.5">
            <ChevronRight aria-hidden className="size-3.5" />
            <span aria-current="page" className="font-semibold text-foreground">
              {code}
            </span>
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-foreground to-gray-800 p-6 text-white shadow-xl sm:p-8">
        <div className="absolute -top-16 -right-16 size-48 rounded-full bg-primary/20 blur-2xl" />
        <Icon
          aria-hidden
          className="absolute -right-8 -bottom-10 size-48 text-white/5 sm:size-64"
        />
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-lg sm:size-20">
            <Icon className="size-8 sm:size-10" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-brand-light">
                {type}
              </span>
              {schemes.map((scheme) => (
                <SchemeBadge key={scheme} scheme={scheme} />
              ))}
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              {code}
            </h1>
            <p className="text-lg font-semibold text-brand-light">{name}</p>
            <p className="mt-2 max-w-2xl text-sm text-neutral-300 sm:text-base">
              {description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
