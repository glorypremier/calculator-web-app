import type { Metadata } from "next";
import { MdlaLive } from "@/features/mdla/components/live/mdla-live";
import { getRates } from "@/features/mdla/get-rates";

export const metadata: Metadata = { title: "Mode Live MDLA" };

export default async function MdlaLivePage() {
  return <MdlaLive rates={await getRates()} />;
}
