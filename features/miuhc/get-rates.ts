import { cacheLife } from "next/cache";
import { parseCsv } from "@/lib/csv";
import { fetchSheetCsv, SHEET_CACHE_LIFE } from "@/lib/google-sheets";
import { buildRateIndex, type RateIndex } from "./rates";

const SHEET_ID = "1AHEsFDX09525ZbKcjaYyr3KD0VWJCJwlnoJ-8eSL5BY";
const SHEET_TAB = "Datamaster";

export async function getRates(): Promise<RateIndex> {
  "use cache";
  cacheLife(SHEET_CACHE_LIFE);

  return buildRateIndex(parseCsv(await fetchSheetCsv(SHEET_ID, SHEET_TAB)));
}
