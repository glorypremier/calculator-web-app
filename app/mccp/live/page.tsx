import type { Metadata } from "next";
import { MccpLive } from "@/features/mccp/components/live/mccp-live";
import { getRates } from "@/features/mccp/get-rates";

export const metadata: Metadata = { title: "Mode Live MCCP" };

export default async function MccpLivePage() {
  return <MccpLive rates={await getRates()} />;
}
