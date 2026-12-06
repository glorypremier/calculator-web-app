"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type ProductTab = {
  value: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  content: ReactNode;
};

const PANEL_CLASS = "mt-6 data-[state=inactive]:hidden";

const TRIGGER_CLASS =
  "h-auto flex-1 gap-2 rounded-lg px-3 py-2.5 font-semibold text-primary sm:flex-none sm:px-4 data-active:bg-primary data-active:text-primary-foreground data-active:shadow-md";

export function ProductTabs({
  id,
  tabs,
  value,
  onValueChange,
  actions,
}: {
  id?: string;
  tabs: ProductTab[];
  value?: string;
  onValueChange?: (value: string) => void;
  actions?: ReactNode;
}) {
  return (
    <Tabs
      id={id}
      value={value}
      defaultValue={tabs[0].value}
      onValueChange={onValueChange}
      className="mt-6 scroll-mt-20 gap-0"
    >
      <div className="sticky top-0 z-40 -mx-4 flex flex-wrap items-center justify-between gap-3 bg-background/95 px-4 py-3 backdrop-blur sm:top-20 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <TabsList className="h-auto w-full gap-1 rounded-xl bg-accent p-1 sm:w-auto">
          {tabs.map(({ value, label, shortLabel, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className={TRIGGER_CLASS}>
              <Icon />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{shortLabel}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {actions}
      </div>

      {tabs.map(({ value, content }) => (
        <TabsContent
          key={value}
          value={value}
          forceMount
          className={PANEL_CLASS}
        >
          {content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
