import type { Metadata } from "next";
import { MdlaApp } from "@/features/mdla/components/mdla-app";
import { getRates } from "@/features/mdla/get-rates";

export const metadata: Metadata = { title: "Kalkulator MDLA" };

export default async function MdlaPage() {
  return <MdlaApp rates={await getRates()} />;
}
