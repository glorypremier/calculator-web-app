import "server-only";

export const SHEET_CACHE_LIFE = { stale: 300, revalidate: 1800, expire: 86400 };

const ATTEMPTS = 3;
const RETRY_DELAY_MS = 600;

export async function fetchSheetCsv(
  sheetId: string,
  tab: string,
): Promise<string> {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`;
  let lastError: unknown;

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < ATTEMPTS) {
        await new Promise((resolve) =>
          setTimeout(resolve, RETRY_DELAY_MS * attempt),
        );
      }
    }
  }

  throw new Error(`Gagal mengambil sheet "${tab}".`, { cause: lastError });
}
