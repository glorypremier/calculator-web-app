import type { Metadata } from "next";
import { MccpApp } from "@/features/mccp/components/mccp-app";
import { getRates } from "@/features/mccp/get-rates";

export const metadata: Metadata = { title: "Kalkulator MCCP" };

export default async function MccpPage() {
  return <MccpApp rates={await getRates()} />;
}
