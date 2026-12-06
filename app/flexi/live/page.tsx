import type { Metadata } from "next";
import { FlexiLive } from "@/features/flexi/components/live/flexi-live";
import { getRates } from "@/features/flexi/get-rates";

export const metadata: Metadata = { title: "Mode Live FLEXI" };

export default async function FlexiLivePage() {
  return <FlexiLive rates={await getRates()} />;
}
