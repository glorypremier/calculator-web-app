"use client";

import { Calculator, Table2 } from "lucide-react";
import { LiveModeLink } from "@/components/live/live-screen";
import { ProductTabs } from "@/components/product-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductHero } from "@/features/landing/product-hero";
import { MDLA } from "@/features/landing/products";
import { PLANS } from "../constants";
import { PLAN_INFO } from "../plans";
import type { Rates } from "../rates";
import { useMdlaSelection } from "../use-mdla-selection";
import { CalculatorTab } from "./calculator-tab";
import { PremiumTableTab } from "./premium-table-tab";

const TABS_ID = "mdla-tabs";

const PLAN_SERIES = PLANS.map(
  (plan) => `${PLAN_INFO[plan].title} · ${PLAN_INFO[plan].badge}`,
);

export function MdlaApp({ rates }: { rates: Rates }) {
  const { selection, update, age, quote } = useMdlaSelection(rates);

  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ProductHero product={MDLA} />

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
              label: "Tabel premi",
              shortLabel: "Tabel",
              icon: Table2,
              content: (
                <PremiumTableTab
                  rates={rates}
                  selection={selection}
                  age={age}
                  quote={quote}
                  onChange={update}
                />
              ),
            },
          ]}
          actions={<LiveModeLink href="/mdla/live" />}
        />
      </main>

      <SiteFooter title="Seri Plan MyLife" items={PLAN_SERIES} />
    </>
  );
}
