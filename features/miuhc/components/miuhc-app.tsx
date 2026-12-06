"use client";

import { Calculator, ClipboardList } from "lucide-react";
import { LiveModeLink } from "@/components/live/live-screen";
import { ProductTabs } from "@/components/product-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductHero } from "@/features/landing/product-hero";
import { MIUHC } from "@/features/landing/products";
import type { RateIndex } from "../rates";
import { CalculatorTab } from "./calculator-tab";
import { DiseaseTab } from "./disease-tab";

const HEALTH_SERIES = [
  "MiUHC Jade / Jade ID (Asia Coverage)",
  "MiUHC Topaz / Topaz ID (Asia Expanded Coverage)",
  "MiUHC Emerald (Worldwide Coverage)",
  "MiUHC Ruby (Worldwide Coverage)",
  "MiUHC Diamond (Worldwide Coverage)",
];

export function MiuhcApp({ rates }: { rates: RateIndex }) {
  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <ProductHero product={MIUHC} />

        <ProductTabs
          tabs={[
            {
              value: "calculator",
              label: "Kalkulator & manfaat",
              shortLabel: "Kalkulator",
              icon: Calculator,
              content: <CalculatorTab rates={rates} />,
            },
            {
              value: "diseases",
              label: "Ketentuan penyakit",
              shortLabel: "Ketentuan",
              icon: ClipboardList,
              content: <DiseaseTab />,
            },
          ]}
          actions={<LiveModeLink href="/miuhc/live" />}
        />
      </main>

      <SiteFooter title="Seri Plan MiUHC" items={HEALTH_SERIES} />
    </>
  );
}
