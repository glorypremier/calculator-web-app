import { SectionHeading } from "@/components/section-heading";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { claimScenarios, type ClaimRow, type ClaimScenario } from "../claims";
import type { Plan } from "../constants";
import type { Rates } from "../rates";
import type { Selection, SelectionChange } from "../selection";
import { PlanField, SumAssuredField } from "./premium-form";

function formatRow({ amount, tone }: ClaimRow) {
  if (typeof amount === "string") return amount;
  return tone === "deduct" ? `− ${formatRupiah(amount)}` : formatRupiah(amount);
}

export function ScenarioCard({
  scenario,
  number,
  plan,
  live,
}: {
  scenario: ClaimScenario;
  number: number;
  plan: Plan;
  live?: boolean;
}) {
  const unavailable = scenario.plan2Only && plan !== "2";
  const small = live ? "text-sm" : "text-xs";
  const tiny = live ? "text-sm" : "text-[11px]";

  return (
    <article
      className={cn(
        "flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-sm",
        unavailable && "border-dashed opacity-60",
      )}
    >
      <header>
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-bold tracking-wide text-primary uppercase",
              small,
            )}
          >
            Skenario {number}
          </span>
          {unavailable && (
            <span
              className={cn(
                "rounded-md bg-amber-100 px-2 py-0.5 font-bold text-amber-800",
                tiny,
              )}
            >
              Tersedia di Plan 2
            </span>
          )}
        </div>
        <h3 className="mt-0.5 text-base leading-snug font-bold">
          {scenario.title}
        </h3>
      </header>

      <div className={cn("text-neutral-700", small)}>
        <span
          className={cn(
            "mb-0.5 block font-bold tracking-wide text-neutral-400 uppercase",
            tiny,
          )}
        >
          Kejadian
        </span>
        {scenario.events.length > 1 ? (
          <ul className="list-inside list-disc space-y-0.5 leading-snug">
            {scenario.events.map((event) => (
              <li key={event}>{event}</li>
            ))}
          </ul>
        ) : (
          <p className="leading-snug">{scenario.events[0]}</p>
        )}
      </div>

      <table className={cn("w-full tabular-nums", small)}>
        <caption className="sr-only">Nominal {scenario.title}</caption>
        <tbody>
          {scenario.rows.map((row) => (
            <tr
              key={row.label}
              className={
                row.tone === "total"
                  ? "border-t font-extrabold text-foreground"
                  : "text-neutral-700"
              }
            >
              <th
                scope="row"
                className={cn(
                  "py-1 pr-3 text-left",
                  row.tone === "total" ? "font-extrabold" : "font-normal",
                )}
              >
                {row.label}
              </th>
              <td
                className={cn(
                  "py-1 text-right",
                  row.tone === "deduct" && "text-red-600",
                  row.tone === "total" && "text-primary",
                )}
              >
                {formatRow(row)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p
        className={cn(
          "mt-auto rounded-lg bg-muted/60 px-3 py-2 leading-snug text-muted-foreground",
          small,
        )}
      >
        {scenario.note}
      </p>
    </article>
  );
}

export function ClaimScenarios({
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
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2", className)}>
      {claimScenarios(plan, sumAssured).map((scenario, index) => (
        <ScenarioCard
          key={scenario.id}
          scenario={scenario}
          number={index + 1}
          plan={plan}
          live={live}
        />
      ))}
    </div>
  );
}

export function ClaimsTab({
  rates,
  selection,
  age,
  onChange,
}: {
  rates: Rates;
  selection: Selection;
  age: number;
  onChange: SelectionChange;
}) {
  return (
    <div className="space-y-6">
      <SectionHeading title="Simulasi klaim">
        Contoh kejadian dan nominal klaim untuk plan dan UP yang dipilih.
      </SectionHeading>

      <section className="grid grid-cols-1 gap-6 rounded-2xl border bg-card p-6 shadow-sm lg:grid-cols-2">
        <PlanField selection={selection} onChange={onChange} />
        <SumAssuredField
          rates={rates}
          selection={selection}
          age={age}
          onChange={onChange}
        />
      </section>

      <ClaimScenarios
        plan={selection.plan}
        sumAssured={rates.sumAssured[selection.upIndex]}
        className="gap-6"
      />

      <p className="rounded-2xl border bg-muted/50 p-5 text-xs text-muted-foreground">
        Ilustrasi. Klaim dibayarkan sesuai definisi penyakit dan ketentuan polis
        MCCP.
      </p>
    </div>
  );
}
