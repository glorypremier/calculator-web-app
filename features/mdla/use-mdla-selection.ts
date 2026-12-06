import { useState } from "react";
import { quoteFor } from "./quote";
import type { Rates } from "./rates";
import {
  INITIAL_SELECTION,
  normalizeSelection,
  type SelectionChange,
} from "./selection";

export function useMdlaSelection(rates: Rates) {
  const [selection, setSelection] = useState(INITIAL_SELECTION);

  const update: SelectionChange = (patch) =>
    setSelection((current) => normalizeSelection({ ...current, ...patch }));

  const age = Number.parseInt(selection.age, 10);
  const quote = quoteFor(rates, selection, age);

  return { selection, update, age, quote };
}
