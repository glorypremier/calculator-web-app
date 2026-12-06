import type { Metadata } from "next";
import { MiuhcApp } from "@/features/miuhc/components/miuhc-app";
import { getRates } from "@/features/miuhc/get-rates";

export const metadata: Metadata = { title: "Kalkulator MiUHC" };

export default async function MiuhcPage() {
  return <MiuhcApp rates={await getRates()} />;
}
