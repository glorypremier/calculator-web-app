"use client";

import {
  Ban,
  CalendarDays,
  CircleCheck,
  CircleX,
  Hourglass,
  Search,
  ShieldPlus,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  DISEASE_CATEGORIES,
  filterDiseases,
  type DiseaseCategory,
  type DiseaseCategoryId,
} from "../diseases";
import { SectionHeading } from "@/components/section-heading";

type CategoryFilter = DiseaseCategoryId | "all";

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "cover-1", label: "Umum (Langsung Dicover)" },
  { id: "cover-12", label: "Menunggu 12 Bulan" },
  { id: "cover-24", label: "Menunggu 2 Tahun" },
  { id: "exclude", label: "Tidak Dicover (Pengecualian)" },
];

const CATEGORY_STYLES: Record<
  DiseaseCategoryId,
  {
    title: string;
    icon: LucideIcon;
    titleClass: string;
    badge?: string;
    badgeClass?: string;
  }
> = {
  "cover-1": {
    title: "1. Semua Penyakit Umum",
    icon: ShieldPlus,
    titleClass: "text-primary",
    badge: "Setelah Eliminasi Umum",
    badgeClass: "bg-accent text-primary",
  },
  "cover-12": {
    title: "2. Dijamin Setelah 12 Bulan",
    icon: Hourglass,
    titleClass: "text-amber-600",
    badge: "Masa Tunggu 1 Tahun",
    badgeClass: "bg-amber-100 text-amber-700",
  },
  "cover-24": {
    title: "3. Dijamin Setelah 2 Tahun",
    icon: CalendarDays,
    titleClass: "text-blue-600",
    badge: "Masa Tunggu 2 Tahun",
    badgeClass: "bg-blue-100 text-blue-700",
  },
  exclude: {
    title: "Batasan Pengecualian Absolut",
    icon: Ban,
    titleClass: "text-red-600",
  },
};

function CategoryBody({ category }: { category: DiseaseCategory }) {
  const diseases = category.groups.flatMap((group) => group.diseases);

  switch (category.id) {
    case "cover-1":
      return (
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 text-xs sm:grid-cols-2">
          {category.groups.map((group) => (
            <div key={group.title}>
              <h4 className="mb-2 font-bold text-neutral-700">{group.title}</h4>
              <ul className="list-inside list-disc space-y-1 text-neutral-600">
                {group.diseases.map((disease) => (
                  <li key={disease.label}>{disease.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "cover-12":
      return (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs text-neutral-600 sm:grid-cols-2">
          {diseases.map((disease) => (
            <li key={disease.label} className="border-b border-neutral-50 py-1">
              {disease.label}
            </li>
          ))}
        </ul>
      );
    case "cover-24":
      return (
        <ul className="space-y-2 text-xs text-neutral-600">
          {diseases.map((disease) => (
            <li
              key={disease.label}
              className="flex flex-wrap items-center justify-between gap-x-4"
            >
              <span className="font-bold">{disease.label}</span>
              <span className="text-neutral-400 italic">
                {disease.description}
              </span>
            </li>
          ))}
        </ul>
      );
    case "exclude":
      return (
        <ul className="divide-y text-xs">
          {diseases.map((disease) => (
            <li key={disease.label} className="py-3 first:pt-0 last:pb-0">
              <span className="block font-bold text-red-700">
                {disease.label}
              </span>
              <span className="mt-0.5 block text-[11px] text-neutral-500">
                {disease.description}
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

function CategoryCard({ category }: { category: DiseaseCategory }) {
  const style = CATEGORY_STYLES[category.id];
  const Icon = style.icon;

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b bg-muted/50 px-5 py-3">
        <span
          className={cn(
            "flex items-center gap-1.5 text-xs font-extrabold tracking-wider uppercase",
            style.titleClass,
          )}
        >
          <Icon className="size-3.5" />
          {style.title}
        </span>
        {style.badge && (
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-[10px] font-bold",
              style.badgeClass,
            )}
          >
            {style.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <CategoryBody category={category} />
      </div>
    </div>
  );
}

type ColumnProps = {
  covered: boolean;
  categories: DiseaseCategory[];
};

function Column({ covered, categories }: ColumnProps) {
  if (!categories.length) return null;
  const Icon = covered ? CircleCheck : CircleX;

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "flex items-center gap-3 rounded-2xl border p-5",
          covered
            ? "border-emerald-200 bg-emerald-50"
            : "border-red-200 bg-red-50",
        )}
      >
        <span
          className={cn(
            "rounded-xl p-2.5 text-white",
            covered ? "bg-emerald-500" : "bg-red-500",
          )}
        >
          <Icon className="size-5" />
        </span>
        <div>
          <h3
            className={cn(
              "text-lg font-extrabold",
              covered ? "text-emerald-900" : "text-red-900",
            )}
          >
            {covered
              ? "Penyakit Yang Dicover"
              : "Penyakit / Kondisi Tidak Dicover"}
          </h3>
          <p
            className={cn(
              "text-xs",
              covered ? "text-emerald-700" : "text-red-700",
            )}
          >
            {covered
              ? "Daftar penyakit yang dijamin setelah melewati masa eliminasi/tunggu"
              : "Daftar diagnosa medis, tindakan estetika, atau bawaan yang mutlak dikecualikan"}
          </p>
        </div>
      </div>
      {categories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}

export function DiseaseTab() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const visible = filterDiseases(DISEASE_CATEGORIES, filter, query);

  return (
    <div className="space-y-8">
      <SectionHeading title="Ketentuan penyakit">
        Penyakit yang dijamin MiUHC beserta masa tunggunya, dan kondisi yang
        tidak dijamin.
      </SectionHeading>

      <section className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold">Cari Status Penyakit Medis</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Ketik nama diagnosa medis untuk melihat status cover &amp; masa
              tunggu
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs font-bold transition",
                  filter === id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-neutral-600 hover:bg-neutral-200",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-400" />
          <Input
            type="search"
            aria-label="Cari nama penyakit"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama penyakit (contoh: Kanker, Tifus, Diabetes, Gigi, dll)..."
            className="h-12 rounded-xl pl-11"
          />
        </div>
      </section>

      {visible.length ? (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <Column
            covered
            categories={visible.filter((category) => category.covered)}
          />
          <Column
            covered={false}
            categories={visible.filter((category) => !category.covered)}
          />
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Tidak ada penyakit yang cocok dengan pencarian.
        </p>
      )}

      <p className="rounded-2xl border bg-muted/50 p-5 text-xs text-muted-foreground">
        Daftar ini adalah ringkasan. Ketentuan lengkap mengikuti polis
        MiUltimate HealthCare.
      </p>
    </div>
  );
}
