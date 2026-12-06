import type { Metadata } from "next";
import { FlexiApp } from "@/features/flexi/components/flexi-app";
import { getRates } from "@/features/flexi/get-rates";

export const metadata: Metadata = { title: "Kalkulator FLEXI" };

export default async function FlexiPage() {
  return <FlexiApp rates={await getRates()} />;
}
