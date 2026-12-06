import type { ProductScheme } from "@/features/landing/products";
import { GENDERS } from "@/lib/gender";

export const SCHEMES = ["Conventional", "Syariah"] as const;
export const PLANS = [
  "Jade ID",
  "Jade",
  "Topaz ID",
  "Topaz",
  "Emerald",
  "Ruby",
  "Diamond",
] as const;

export type Scheme = (typeof SCHEMES)[number];
export type Plan = (typeof PLANS)[number];

export const SCHEME_LABELS: Record<Scheme, ProductScheme> = {
  Conventional: "Konvensional",
  Syariah: "Syariah",
};

export const MIN_AGE = 0;
export const MAX_AGE = 85;
export const AGE_COUNT = MAX_AGE - MIN_AGE + 1;

export const EXPECTED_ROWS =
  SCHEMES.length * PLANS.length * GENDERS.length * AGE_COUNT;

export const MONTHLY_RATIO = 0.095;
