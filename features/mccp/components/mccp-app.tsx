"use client";

import { Calculator, ClipboardList, ShieldCheck } from "lucide-react";
import { LiveModeLink } from "@/components/live/live-screen";
import { ProductTabs } from "@/components/product-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductHero } from "@/features/landing/product-hero";
import { MCCP } from "@/features/landing/products";
import { PLANS } from "../constants";
import { PLAN_INFO } from "../plans";
import type { Rates } from "../rates";
import { useMccpSelection } from "../use-mccp-selection";
import { CalculatorTab } from "./calculator-tab";
import { ClaimsTab } from "./claims-tab";
import { DiseaseTab } from "./disease-tab";

const TABS_ID = "mccp-tabs";

const PLAN_SERIES = PLANS.map(
  (plan) => `${PLAN_INFO[plan].title} · ${PLAN_INFO[plan].badge}`,
);

export function MccpApp({ rates }: { rates: Rates }) {
  const { selection, update, age, quote } = useMccpSelection(rates);

  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ProductHero product={MCCP} />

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
              value: "diseases",
              label: "Daftar penyakit",
              shortLabel: "Penyakit",
              icon: ClipboardList,
              content: <DiseaseTab plan={selection.plan} />,
            },
            {
              value: "claims",
              label: "Simulasi klaim",
              shortLabel: "Klaim",
              icon: ShieldCheck,
              content: (
                <ClaimsTab
                  rates={rates}
                  selection={selection}
                  age={age}
                  onChange={update}
                />
              ),
            },
          ]}
          actions={<LiveModeLink href="/mccp/live" />}
        />
      </main>

      <SiteFooter title="Plan MCCP" items={PLAN_SERIES} />
    </>
  );
}
