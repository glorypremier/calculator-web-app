"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Plan } from "../constants";
import { DISEASE_LISTS, searchDiseases, type DiseaseList } from "../diseases";

const planLabel = (plans: Plan[]) =>
  plans.length > 1 ? "Plan 1 & 2" : `Hanya Plan ${plans[0]}`;

function DiseaseCard({
  list,
  plan,
  query,
  live,
}: {
  list: DiseaseList;
  plan: Plan;
  query: string;
  live?: boolean;
}) {
  const matches = searchDiseases(list.diseases, query);
  const excluded = !list.plans.includes(plan);
  const badge = cn(
    "rounded-md px-2 py-0.5 font-bold",
    live ? "text-sm" : "text-xs",
  );

  return (
    <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex flex-wrap items-center gap-2 border-b bg-muted/50 px-4 py-3">
        <h3 className={cn("mr-auto font-bold", live ? "text-base" : "text-lg")}>
          {list.diseases.length} {list.title.toLowerCase()}
        </h3>
        <span className={cn(badge, "bg-accent text-primary")}>
          {list.benefit}
        </span>
        <span
          className={cn(
            badge,
            excluded
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800",
          )}
        >
          {planLabel(list.plans)}
        </span>
      </div>

      <div className="p-4">
        {excluded && (
          <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Tidak termasuk dalam Plan {plan}.
          </p>
        )}
        {matches.length ? (
          <ol
            className={cn(
              "gap-x-6 text-neutral-700 sm:columns-2",
              live ? "text-sm" : "text-xs",
            )}
          >
            {matches.map(({ number, label }) => (
              <li
                key={number}
                className="flex break-inside-avoid gap-2 py-0.5 leading-snug"
              >
                <span className="w-6 shrink-0 text-right text-neutral-400 tabular-nums">
                  {number}.
                </span>
                {label}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-muted-foreground">
            Tidak ada penyakit yang cocok.
          </p>
        )}
      </div>
    </section>
  );
}

export function DiseaseLists({ plan, live }: { plan: Plan; live?: boolean }) {
  const [query, setQuery] = useState("");

  return (
    <div className={live ? "space-y-3" : "space-y-6"}>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-400" />
        <Input
          type="search"
          aria-label="Cari nama penyakit"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari nama penyakit (contoh: Kanker, Stroke, Jantung)..."
          className={cn("rounded-xl bg-card pl-11", live ? "h-11" : "h-12")}
        />
      </div>
      <div
        className={cn(
          "grid grid-cols-1 items-start lg:grid-cols-2",
          live ? "gap-3" : "gap-6",
        )}
      >
        {DISEASE_LISTS.map((list) => (
          <DiseaseCard
            key={list.id}
            list={list}
            plan={plan}
            query={query}
            live={live}
          />
        ))}
      </div>
    </div>
  );
}

export function DiseaseTab({ plan }: { plan: Plan }) {
  return (
    <div className="space-y-6">
      <SectionHeading title="Daftar penyakit">
        Penyakit kritis yang dijamin MCCP. Tahap akhir dijamin di Plan 1 &amp;
        2, tahap awal hanya di Plan 2.
      </SectionHeading>
      <DiseaseLists plan={plan} />
      <p className="rounded-2xl border bg-muted/50 p-5 text-xs text-muted-foreground">
        Sesuai RIPLAY Personal. Diagnosis dan tingkat keparahan harus memenuhi
        definisi penyakit dalam polis.
      </p>
    </div>
  );
}
