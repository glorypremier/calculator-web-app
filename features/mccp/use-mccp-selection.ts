import { useState } from "react";
import { quoteFor } from "./quote";
import type { Rates } from "./rates";
import { INITIAL_SELECTION, type SelectionChange } from "./selection";

export function useMccpSelection(rates: Rates) {
  const [selection, setSelection] = useState(INITIAL_SELECTION);

  const update: SelectionChange = (patch) =>
    setSelection((current) => ({ ...current, ...patch }));

  const age = Number.parseInt(selection.age, 10);
  const quote = quoteFor(rates, selection, age);

  return { selection, update, age, quote };
}
