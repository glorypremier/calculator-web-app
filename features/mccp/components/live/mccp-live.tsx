"use client";

import { LiveScreen } from "@/components/live/live-screen";
import { useLivePager } from "@/components/live/use-live-pager";
import { MCCP } from "@/features/landing/products";
import type { Rates } from "../../rates";
import { useMccpSelection } from "../../use-mccp-selection";
import { DiseaseLists } from "../disease-tab";
import { LiveClaims } from "./live-claims";
import { LiveOverview } from "./live-overview";

const PAGES = ["Simulasi & manfaat", "Daftar penyakit", "Simulasi klaim"];

export function MccpLive({ rates }: { rates: Rates }) {
  const calculator = useMccpSelection(rates);
  const pager = useLivePager(PAGES.length);
  const page = { rates, ...calculator };

  return (
    <LiveScreen
      code={MCCP.code}
      name={MCCP.name}
      exitHref="/mccp"
      pages={PAGES}
      pager={pager}
    >
      {pager.page === 0 && <LiveOverview {...page} />}
      {pager.page === 1 && (
        <DiseaseLists live plan={calculator.selection.plan} />
      )}
      {pager.page === 2 && <LiveClaims {...page} />}
    </LiveScreen>
  );
}
