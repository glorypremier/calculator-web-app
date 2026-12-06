import { Activity, HeartPulse, Shield, type LucideIcon } from "lucide-react";

export type ProductScheme = "Konvensional" | "Syariah";

export type Product = {
  code: string;
  name: string;
  type: string;
  icon: LucideIcon;
  schemes: ProductScheme[];
  description: string;
  href?: string;
};

export const MIUHC: Product = {
  code: "MiUHC",
  name: "MiUltimate HealthCare",
  type: "Asuransi Kesehatan",
  icon: HeartPulse,
  schemes: ["Konvensional", "Syariah"],
  description:
    "Simulasi premi rawat inap dengan pilihan plan Jade hingga Diamond.",
  href: "/miuhc",
};

export const MDLA: Product = {
  code: "MDLA",
  name: "Manulife Dynamic Life Assurance",
  type: "Asuransi Jiwa",
  icon: Shield,
  schemes: ["Konvensional"],
  description: "Simulasi premi perlindungan jiwa untuk masa depan keluarga.",
  href: "/mdla",
};

export const FLEXI: Product = {
  code: "FLEXI",
  name: "Manulife Perlindungan Syariah",
  type: "Asuransi Jiwa",
  icon: Shield,
  schemes: ["Syariah"],
  description: "Simulasi kontribusi perlindungan jiwa berbasis syariah.",
  href: "/flexi",
};

export const MCCP: Product = {
  code: "MCCP",
  name: "Manulife Critical Care Protection",
  type: "Asuransi Penyakit Kritis",
  icon: Activity,
  schemes: ["Konvensional"],
  description: "Simulasi premi perlindungan atas risiko penyakit kritis.",
  href: "/mccp",
};

export const PRODUCTS: Product[] = [MIUHC, MDLA, FLEXI, MCCP];

export const INTRO =
  "Pusat kalkulator simulasi premi untuk agen Glory Premier Agency.";
