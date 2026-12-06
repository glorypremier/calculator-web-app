"use client";

import { Calculator, Table2 } from "lucide-react";
import { LiveModeLink } from "@/components/live/live-screen";
import { ProductTabs } from "@/components/product-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductHero } from "@/features/landing/product-hero";
import { FLEXI } from "@/features/landing/products";
import { PLANS } from "../constants";
import { PLAN_INFO } from "../plans";
import type { RateIndex } from "../rates";
import { useFlexiSelection } from "../use-flexi-selection";
import { CalculatorTab } from "./calculator-tab";
import { ContributionTableTab } from "./contribution-table-tab";

const TABS_ID = "flexi-tabs";

const PLAN_SERIES = PLANS.map(
  (plan) => `${PLAN_INFO[plan].title} · ${PLAN_INFO[plan].badge}`,
);

export function FlexiApp({ rates }: { rates: RateIndex }) {
  const { selection, update, age, quote } = useFlexiSelection(rates);

  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ProductHero product={FLEXI} />

        <ProductTabs
          id={TABS_ID}
          tabs={[
            {
              value: "calculator",
              label: "Kalkulator & manfaat",
              shortLabel: "Kalkulator",
              icon: Calculator,
              content: (
                <CalculatorTab
                  rates={rates}
                  selection={selection}
                  age={age}
                  quote={quote}
                  onChange={update}
                />
              ),
            },
            {
              value: "table",
              label: "Tabel kontribusi",
              shortLabel: "Tabel",
              icon: Table2,
              content: (
                <ContributionTableTab
                  rates={rates}
                  selection={selection}
                  age={age}
                  quote={quote}
                  onChange={update}
                />
              ),
            },
          ]}
          actions={<LiveModeLink href="/flexi/live" />}
        />
      </main>

      <SiteFooter title="Seri Plan FLEXI" items={PLAN_SERIES} />
    </>
  );
}
