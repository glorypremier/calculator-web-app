import { cacheLife } from "next/cache";
import { parseCsv } from "@/lib/csv";
import { fetchSheetCsv, SHEET_CACHE_LIFE } from "@/lib/google-sheets";
import { buildRates, type Rates } from "./rates";

const SHEET_ID = "1Fo6lIIBrFAfYbTuf1jux4UZiuto0kysmGz42DtOQy2M";
const SHEET_TAB = "Datamaster";

export async function getRates(): Promise<Rates> {
  "use cache";
  cacheLife(SHEET_CACHE_LIFE);

  return buildRates(parseCsv(await fetchSheetCsv(SHEET_ID, SHEET_TAB)));
}
