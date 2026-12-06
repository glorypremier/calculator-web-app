import { CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";

export type Milestone = {
  label: string;
  age: number;
  note: string;
  tone: "start" | "paid" | "benefit" | "end";
};

const TONE_CLASS: Record<Milestone["tone"], string> = {
  start: "bg-foreground",
  paid: "bg-primary",
  benefit: "bg-amber-500",
  end: "bg-red-500",
};

export function PolicyTimeline({
  milestones,
  live,
  className,
}: {
  milestones: Milestone[];
  live?: boolean;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border bg-card shadow-sm",
        live
          ? "space-y-4 p-4 sm:not-wide:space-y-3 sm:not-wide:py-3"
          : "space-y-5 p-6",
        className,
      )}
    >
      <h3
        className={cn(
          "flex items-center gap-2 font-bold",
          live ? "text-base" : "text-lg",
        )}
      >
        <CalendarClock className="size-5 text-primary" />
        Linimasa polis
      </h3>

      <div className="relative">
        <div
          aria-hidden
          className="absolute top-1 bottom-1 left-[5px] w-0.5 bg-border sm:top-[5px] sm:right-[10%] sm:bottom-auto sm:left-[10%] sm:h-0.5 sm:w-auto"
        />
        <ol
          className={cn(
            "relative grid gap-5 sm:auto-cols-fr sm:grid-flow-col",
            live ? "sm:gap-3" : "sm:gap-2",
          )}
        >
          {milestones.map(({ label, age, note, tone }, index) => (
            <li
              key={`${label}-${index}`}
              className="relative flex gap-3 sm:flex-col sm:items-center sm:gap-2 sm:text-center"
            >
              <span
                className={cn(
                  "relative mt-0.5 size-3 shrink-0 rounded-full ring-4 ring-card sm:mt-0",
                  TONE_CLASS[tone],
                )}
              />
              <div>
                <p
                  className={cn(
                    "font-bold text-neutral-500",
                    live ? "text-sm leading-snug" : "text-xs uppercase",
                  )}
                >
                  {label}
                </p>
                <p
                  className={cn(
                    "font-extrabold",
                    live ? "text-lg leading-tight" : "text-base",
                  )}
                >
                  Usia {age}
                </p>
                <p
                  className={cn(
                    "text-muted-foreground",
                    live ? "text-sm leading-snug" : "text-xs",
                  )}
                >
                  {note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
