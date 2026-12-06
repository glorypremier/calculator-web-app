import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  hideLabel,
  hideLabelOnTablet,
  children,
}: {
  label: string;
  htmlFor?: string;
  hideLabel?: boolean;
  hideLabelOnTablet?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        !hideLabel && "space-y-2",
        hideLabelOnTablet && "sm:not-wide:space-y-0",
      )}
    >
      <Label
        htmlFor={htmlFor}
        className={cn(
          "text-sm font-semibold text-neutral-700",
          hideLabel && "sr-only",
          hideLabelOnTablet && "sm:not-wide:sr-only",
        )}
      >
        {label}
      </Label>
      {children}
    </div>
  );
}

export const LIVE_CHIP_ROW_CLASS =
  "grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] wide:grid-flow-col wide:auto-cols-fr wide:grid-cols-none";

export function LiveInlineField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
      <span className="text-sm font-semibold text-neutral-700 sm:w-min sm:shrink-0 sm:leading-tight xl:w-auto">
        {label}
      </span>
      {children}
    </div>
  );
}

export function IconInput({
  icon: Icon,
  ...props
}: { icon: LucideIcon } & ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
      <Input className="h-11 rounded-xl pl-10" {...props} />
    </div>
  );
}
