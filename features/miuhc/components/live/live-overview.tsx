import { Landmark } from "lucide-react";
import { PLAN_INFO } from "../../plans";
import type { Rate } from "../../rates";
import type { ClientProfile, ProfileChange } from "../../use-client-profile";
import {
  AgeField,
  GenderField,
  NameField,
  SchemeField,
} from "../client-fields";
import {
  CoverageBadge,
  PlanBenefitList,
  PlanHighlights,
} from "../plan-benefits";
import { PlanPicker } from "../plan-picker";
import { LivePremiumCard } from "./live-premium-card";

export type LivePageProps = {
  profile: ClientProfile;
  update: ProfileChange;
  age: number;
  rate: Rate | null;
};

export function LiveOverview({ profile, update, age, rate }: LivePageProps) {
  const { plan, scheme } = profile;

  return (
    <div className="flex flex-1 flex-col gap-3">
      <section className="space-y-3 rounded-2xl border bg-card p-3 shadow-sm">
        <div className="grid grid-cols-[1fr_6rem] gap-3 *:nth-[n+3]:col-span-2 sm:grid-cols-[minmax(0,1fr)_6rem_auto_auto] sm:*:nth-[n+3]:col-span-1 wide:grid-cols-[2fr_1fr_1.5fr_1.5fr]">
          <NameField profile={profile} onChange={update} hideLabel />
          <AgeField profile={profile} onChange={update} hideLabel />
          <GenderField profile={profile} onChange={update} hideLabel />
          <SchemeField profile={profile} onChange={update} hideLabel />
        </div>
        <PlanPicker
          live
          value={plan}
          onChange={(next) => update({ plan: next })}
        />
      </section>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 wide:grid-cols-6">
        <LivePremiumCard
          profile={profile}
          age={age}
          rate={rate}
          className="sm:col-span-2"
        />
        <PlanHighlights live plan={plan} className="contents" />
      </div>

      <section className="flex-1 border-t px-1 pt-3">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-base font-bold">
            Manfaat plan {PLAN_INFO[plan].title}
          </h2>
          <CoverageBadge live plan={plan} />
          <p className="text-sm text-muted-foreground wide:ml-auto">
            Premi estimasi; premi final mengikuti underwriting.
          </p>
        </div>
        <PlanBenefitList live plan={plan} className="wide:grid-cols-4">
          {scheme === "Syariah" && (
            <li className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 leading-snug text-amber-800 shadow-sm">
              <Landmark className="mt-0.5 size-4 shrink-0 text-amber-600" />
              <span>
                <strong>Tambahan syariah:</strong> rawat jalan saat Haji &amp;
                Umroh Rp 5.000.000/tahun, co-pay 20%.
              </span>
            </li>
          )}
        </PlanBenefitList>
      </section>
    </div>
  );
}
