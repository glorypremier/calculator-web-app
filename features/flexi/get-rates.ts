import { cacheLife } from "next/cache";
import { parseCsv } from "@/lib/csv";
import { fetchSheetCsv, SHEET_CACHE_LIFE } from "@/lib/google-sheets";
import { CURRENCIES, type Currency } from "./constants";
import { buildCurrencyRates, type RateIndex } from "./rates";

const SHEET_IDS: Record<Currency, string> = {
  IDR: "1_JaIfK4IO523Hijsu6b4jUwh1dxjxkk-2yrQdnv6BUE",
  USD: "1nn54OZSMwv4uFHXKr7p5r5d0Ehy1Jt51Tx_Uaftb58M",
};
const SHEET_TAB = "Datamaster";

export async function getRates(): Promise<RateIndex> {
  "use cache";
  cacheLife(SHEET_CACHE_LIFE);

  const tables = await Promise.all(
    CURRENCIES.map(async (currency) => [
      currency,
      buildCurrencyRates(
        parseCsv(await fetchSheetCsv(SHEET_IDS[currency], SHEET_TAB)),
        currency,
      ),
    ]),
  );
  return Object.fromEntries(tables) as RateIndex;
}
