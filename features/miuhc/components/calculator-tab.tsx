"use client";

import type { RateIndex } from "../rates";
import { useClientProfile } from "../use-client-profile";
import { ClientForm } from "./client-form";
import { PlanBenefits } from "./plan-benefits";
import { PremiumSummary } from "./premium-summary";
import { SectionHeading } from "@/components/section-heading";

export function CalculatorTab({ rates }: { rates: RateIndex }) {
  const { profile, update, age, rate } = useClientProfile(rates);

  return (
    <div className="space-y-6">
      <SectionHeading title="Hitung estimasi premi">
        Berdasarkan tarif resmi 2026. Isi data nasabah dan pilih plan untuk
        melihat premi beserta manfaatnya.
      </SectionHeading>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ClientForm profile={profile} onChange={update} />
        </div>
        <div className="space-y-8 lg:col-span-7">
          <PremiumSummary profile={profile} age={age} rate={rate} />
          <PlanBenefits plan={profile.plan} scheme={profile.scheme} />
        </div>
      </div>
    </div>
  );
}
