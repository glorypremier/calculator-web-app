import type { Metadata } from "next";
import { MiuhcLive } from "@/features/miuhc/components/live/miuhc-live";
import { getRates } from "@/features/miuhc/get-rates";

export const metadata: Metadata = { title: "Mode Live MiUHC" };

export default async function MiuhcLivePage() {
  return <MiuhcLive rates={await getRates()} />;
}
