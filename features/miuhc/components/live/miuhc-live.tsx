"use client";

import { LiveScreen } from "@/components/live/live-screen";
import { useLivePager } from "@/components/live/use-live-pager";
import { MIUHC } from "@/features/landing/products";
import type { RateIndex } from "../../rates";
import { useClientProfile } from "../../use-client-profile";
import { LiveDiseases } from "./live-diseases";
import { LiveOverview } from "./live-overview";

const PAGES = ["Simulasi & manfaat", "Daftar penyakit"];

export function MiuhcLive({ rates }: { rates: RateIndex }) {
  const calculator = useClientProfile(rates);
  const pager = useLivePager(PAGES.length);

  return (
    <LiveScreen
      code={MIUHC.code}
      name={MIUHC.name}
      exitHref="/miuhc"
      pages={PAGES}
      pager={pager}
    >
      {pager.page === 0 ? <LiveOverview {...calculator} /> : <LiveDiseases />}
    </LiveScreen>
  );
}
