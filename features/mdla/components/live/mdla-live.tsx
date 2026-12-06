"use client";

import { LiveScreen } from "@/components/live/live-screen";
import { useLivePager } from "@/components/live/use-live-pager";
import { MDLA } from "@/features/landing/products";
import type { Rates } from "../../rates";
import { useMdlaSelection } from "../../use-mdla-selection";
import { LiveOverview } from "./live-overview";
import { LiveTable } from "./live-table";

const PAGES = ["Simulasi & manfaat", "Tabel simulasi"];

export function MdlaLive({ rates }: { rates: Rates }) {
  const calculator = useMdlaSelection(rates);
  const pager = useLivePager(PAGES.length);
  const page = { rates, ...calculator };

  return (
    <LiveScreen
      code={MDLA.code}
      name={MDLA.name}
      exitHref="/mdla"
      pages={PAGES}
      pager={pager}
    >
      {pager.page === 0 ? <LiveOverview {...page} /> : <LiveTable {...page} />}
    </LiveScreen>
  );
}
