import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  dark: {
    container: "bg-linear-to-r from-foreground to-gray-800",
    glows: [
      "-top-16 -right-16 bg-primary/20",
      "-bottom-16 -left-16 bg-primary/10",
    ],
    badge: "bg-primary text-primary-foreground",
    description: "text-neutral-300",
  },
  green: {
    container: "bg-linear-to-r from-emerald-800 to-primary",
    glows: ["-top-16 -right-16 bg-white/10"],
    badge: "bg-foreground text-white",
    description: "text-emerald-100",
  },
};

type PageHeroProps = {
  tone: keyof typeof TONES;
  badge: string;
  title: string;
  children: ReactNode;
};

export function PageHero({ tone, badge, title, children }: PageHeroProps) {
  const styles = TONES[tone];

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl p-6 text-white shadow-xl sm:p-8",
        styles.container,
      )}
    >
      {styles.glows.map((glow) => (
        <div
          key={glow}
          className={cn("absolute size-48 rounded-full blur-2xl", glow)}
        />
      ))}
      <div className="relative z-10">
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-bold tracking-widest uppercase",
            styles.badge,
          )}
        >
          {badge}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p
          className={cn(
            "mt-2 max-w-3xl text-sm sm:text-base",
            styles.description,
          )}
        >
          {children}
        </p>
      </div>
    </section>
  );
}
