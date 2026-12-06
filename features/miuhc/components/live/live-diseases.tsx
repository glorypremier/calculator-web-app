import { CircleCheck, CircleX, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  DISEASE_CATEGORIES,
  type DiseaseCategory,
  type DiseaseCategoryId,
} from "../../diseases";

const LIST_CLASS = "list-disc space-y-1 pl-5 leading-snug text-neutral-700";

const byId = (id: DiseaseCategoryId) =>
  DISEASE_CATEGORIES.find((category) => category.id === id)!;

const labelsOf = (category: DiseaseCategory) =>
  category.groups.flatMap((group) => group.diseases);

function Column({
  title,
  icon: Icon,
  covered,
  className,
  children,
}: {
  title: string;
  icon: LucideIcon;
  covered: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border bg-card p-4 text-sm shadow-sm",
        covered
          ? "border-t-4 border-t-emerald-500"
          : "border-t-4 border-t-red-500",
        className,
      )}
    >
      <h2
        className={cn(
          "mb-2 flex items-center gap-1.5 text-base font-bold",
          covered ? "text-emerald-800" : "text-red-800",
        )}
      >
        <Icon className="size-4 shrink-0" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export function LiveDiseases() {
  const immediate = byId("cover-1");
  const after12 = byId("cover-12");
  const after24 = byId("cover-24");
  const excluded = byId("exclude");

  return (
    <div className="grid flex-1 grid-cols-1 items-start gap-3 sm:grid-cols-2 wide:grid-cols-4">
      <Column
        title="Dijamin setelah masa tunggu umum"
        icon={CircleCheck}
        covered
      >
        <ul className={cn(LIST_CLASS, "space-y-2")}>
          {immediate.groups.map((group) => (
            <li key={group.title}>
              <span className="font-semibold text-foreground">
                {group.title}:
              </span>{" "}
              {group.diseases.map((disease) => disease.label).join(", ")}
            </li>
          ))}
        </ul>
      </Column>

      <div className="space-y-3 sm:col-span-2">
        <Column title="Dijamin setelah 12 bulan" icon={CircleCheck} covered>
          <ul className={cn(LIST_CLASS, "space-y-0 gap-x-6 sm:columns-2")}>
            {labelsOf(after12).map((disease) => (
              <li key={disease.label} className="mb-1 break-inside-avoid">
                {disease.label}
              </li>
            ))}
          </ul>
        </Column>
        <Column title="Dijamin setelah 2 tahun" icon={CircleCheck} covered>
          <ul className={LIST_CLASS}>
            {labelsOf(after24).map((disease) => (
              <li key={disease.label}>
                <span className="font-semibold text-foreground">
                  {disease.label}
                </span>
                {disease.description && `: ${disease.description}`}
              </li>
            ))}
          </ul>
        </Column>
      </div>

      <Column title="Tidak dijamin" icon={CircleX} covered={false}>
        <ul className={LIST_CLASS}>
          {labelsOf(excluded).map((disease) => (
            <li key={disease.label}>{disease.label}</li>
          ))}
        </ul>
      </Column>
    </div>
  );
}
