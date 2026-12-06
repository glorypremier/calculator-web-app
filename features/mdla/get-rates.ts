import { cacheLife } from "next/cache";
import { parseCsv } from "@/lib/csv";
import { fetchSheetCsv, SHEET_CACHE_LIFE } from "@/lib/google-sheets";
import { buildRates, type Rates } from "./rates";

const SHEET_ID = "17XM_AJ0dGYYl6KfxRkg4zFxr2PixJgNdPRmQIc7Ky1o";
const SHEET_TAB = "Datamaster";

export async function getRates(): Promise<Rates> {
  "use cache";
  cacheLife(SHEET_CACHE_LIFE);

  return buildRates(parseCsv(await fetchSheetCsv(SHEET_ID, SHEET_TAB)));
}
