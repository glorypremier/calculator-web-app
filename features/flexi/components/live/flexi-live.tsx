"use client";

import { LiveScreen } from "@/components/live/live-screen";
import { useLivePager } from "@/components/live/use-live-pager";
import { FLEXI } from "@/features/landing/products";
import type { RateIndex } from "../../rates";
import { useFlexiSelection } from "../../use-flexi-selection";
import { LiveOverview } from "./live-overview";
import { LiveTable } from "./live-table";

const PAGES = ["Simulasi & manfaat", "Tabel simulasi"];

export function FlexiLive({ rates }: { rates: RateIndex }) {
  const calculator = useFlexiSelection(rates);
  const pager = useLivePager(PAGES.length);
  const page = { rates, ...calculator };

  return (
    <LiveScreen
      code={FLEXI.code}
      name={FLEXI.name}
      exitHref="/flexi"
      pages={PAGES}
      pager={pager}
    >
      {pager.page === 0 ? <LiveOverview {...page} /> : <LiveTable {...page} />}
    </LiveScreen>
  );
}
