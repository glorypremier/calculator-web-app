import type { ReactNode } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export const CARD_CHOICE_CLASS =
  "h-auto rounded-xl border border-border bg-card font-medium whitespace-normal text-neutral-600 hover:border-primary/50 data-[state=on]:border-primary data-[state=on]:bg-accent data-[state=on]:font-semibold data-[state=on]:text-primary";

type ChoiceGroupProps<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; content: ReactNode; disabled?: boolean }[];
  className?: string;
  itemClassName?: string;
};

export function ChoiceGroup<T extends string>({
  label,
  value,
  onChange,
  options,
  className,
  itemClassName,
}: ChoiceGroupProps<T>) {
  return (
    <ToggleGroup
      type="single"
      aria-label={label}
      value={value}
      onValueChange={(next) => next && onChange(next as T)}
      className={cn("w-full", className)}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={itemClassName}
        >
          {option.content}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
