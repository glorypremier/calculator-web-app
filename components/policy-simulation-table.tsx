import { ChartNoAxesColumnIncreasing } from "lucide-react";
import { formatAmount, formatCurrency, type CurrencyCode } from "@/lib/format";
import {
  simulatePolicy,
  totalContributions,
  type PolicyPlan,
} from "@/lib/policy-simulation";
import { cn } from "@/lib/utils";

type Noun = "kontribusi" | "premi";

const range = (from: number, to: number) =>
  from === to ? String(from) : `${from}–${to}`;

function Amount({ value }: { value: number }) {
  return value === 0 ? (
    <span className="text-neutral-400">0</span>
  ) : (
    formatAmount(value)
  );
}

function SummaryStat({
  label,
  value,
  live,
  highlight,
}: {
  label: string;
  value: string;
  live?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-3 shadow-sm",
        highlight ? "border-amber-300 bg-amber-50" : "bg-card",
      )}
    >
      <span
        className={cn(
          "block font-medium text-neutral-500",
          live ? "text-sm" : "text-xs",
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "block font-extrabold tabular-nums",
          live ? "text-lg" : "text-base",
          highlight && "text-amber-800",
        )}
      >
        {value}
      </span>
    </div>
  );
}

export function PolicySimulationTable({
  plan,
  currency,
  noun,
  title,
  description,
  live,
  className,
}: {
  plan: PolicyPlan;
  currency: CurrencyCode;
  noun: Noun;
  title: string;
  description: string;
  live?: boolean;
  className?: string;
}) {
  const rows = simulatePolicy(plan);
  const totalPayout = plan.payouts.reduce((sum, { amount }) => sum + amount, 0);
  const cell = live
    ? "px-1.5 py-1.5 max-sm:px-1 max-sm:py-0 wide:px-2"
    : "px-2 py-1.5 sm:px-3";
  const stack = live && "max-sm:block";
  const stackedRow =
    live &&
    "max-sm:grid max-sm:grid-flow-col max-sm:grid-cols-[3.5rem_1fr_1fr] max-sm:grid-rows-[auto_auto] max-sm:py-1.5";

  return (
    <section
      className={cn(
        "space-y-4 rounded-2xl border bg-card shadow-sm",
        live ? "p-3 sm:p-4" : "p-4 sm:p-6",
        className,
      )}
    >
      <div>
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <ChartNoAxesColumnIncreasing className="size-5 text-primary" />
          {title}
        </h3>
        <p
          className={cn("text-muted-foreground", live ? "text-sm" : "text-xs")}
        >
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <SummaryStat
          live={live}
          label={`Total ${noun} dibayar`}
          value={formatCurrency(totalContributions(plan), currency)}
        />
        <SummaryStat
          live={live}
          label="Manfaat meninggal dunia"
          value={formatCurrency(plan.sumAssured, currency)}
        />
        <SummaryStat
          live={live}
          highlight={totalPayout > 0}
          label="Total manfaat hidup"
          value={
            totalPayout > 0
              ? formatCurrency(totalPayout, currency)
              : "Tidak ada"
          }
        />
      </div>

      <div className="overflow-x-auto rounded-xl border">
        <table
          className={cn(
            "w-full text-right tabular-nums",
            live ? "text-sm wide:text-base" : "text-xs sm:text-sm",
            stack,
          )}
        >
          <caption className="sr-only">
            {title}, {description}
          </caption>
          <thead
            className={cn(
              "bg-brand-dark text-white",
              live ? "text-sm" : "text-[11px]",
              stack,
            )}
          >
            <tr className={cn("uppercase", stackedRow)}>
              <th scope="col" className={cn(cell, "text-center font-bold")}>
                Usia
              </th>
              <th scope="col" className={cn(cell, "text-center font-bold")}>
                Tahun polis
              </th>
              <th scope="col" className={cn(cell, "font-bold")}>
                {noun} per tahun
              </th>
              <th scope="col" className={cn(cell, "font-bold")}>
                Total {noun} dibayar
              </th>
              <th scope="col" className={cn(cell, "font-bold")}>
                Manfaat meninggal dunia
              </th>
              <th scope="col" className={cn(cell, "font-bold")}>
                Manfaat hidup
              </th>
            </tr>
          </thead>
          <tbody className={cn("whitespace-nowrap", stack)}>
            {rows.map((row) => (
              <tr
                key={row.fromYear}
                className={cn(
                  "border-t",
                  row.payout ? "bg-amber-50" : "even:bg-muted/50",
                  stackedRow,
                )}
              >
                <th
                  scope="row"
                  className={cn(cell, "text-center font-semibold")}
                >
                  {range(row.fromAge, row.toAge)}
                </th>
                <td className={cn(cell, "text-center")}>
                  {range(row.fromYear, row.toYear)}
                </td>
                <td className={cell}>
                  {row.paidOff && (
                    <span
                      className={cn(
                        "mr-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 font-bold text-primary uppercase",
                        live
                          ? "text-sm max-sm:mr-0 max-sm:ml-auto max-sm:block max-sm:w-fit"
                          : "text-[10px]",
                      )}
                    >
                      Lunas
                    </span>
                  )}
                  <Amount value={row.contribution} />
                </td>
                <td className={cn(cell, "font-semibold")}>
                  {formatAmount(row.totalPaid)}
                </td>
                <td className={cell}>{formatAmount(row.deathBenefit)}</td>
                <td className={cn(cell, live && "whitespace-normal")}>
                  {row.payout ? (
                    <span className="font-extrabold text-amber-800">
                      {formatAmount(row.payout.amount)}
                      <span
                        className={cn(
                          "ml-1.5 font-semibold text-amber-700",
                          live ? "ml-0 block text-sm" : "text-[11px]",
                        )}
                      >
                        {row.payout.label}
                      </span>
                    </span>
                  ) : (
                    <Amount value={0} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={cn("text-muted-foreground", live ? "text-sm" : "text-xs")}>
        Usia pada akhir tahun polis. Angka dalam {currency}. Ilustrasi
        berdasarkan {noun} estimasi; {noun} final mengikuti underwriting.
      </p>
    </section>
  );
}

export function SimulationUnavailable({ children }: { children: string }) {
  return (
    <p className="rounded-2xl border border-dashed bg-card p-6 text-base font-semibold text-muted-foreground">
      {children}
    </p>
  );
}
