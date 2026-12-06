import type { Frequency } from "@/lib/frequency";
import type { Gender } from "@/lib/gender";
import { PLAN_TERMS, type Plan, type Term } from "./constants";

export type Selection = {
  name: string;
  gender: Gender;
  age: string;
  plan: Plan;
  term: Term;
  ppp: number;
  upIndex: number;
  frequency: Frequency;
};

export type SelectionChange = (patch: Partial<Selection>) => void;

export const INITIAL_SELECTION: Selection = {
  name: "",
  gender: "M",
  age: "30",
  plan: "B",
  term: "20",
  ppp: 10,
  upIndex: 0,
  frequency: "annual",
};

export function normalizeSelection(selection: Selection): Selection {
  const terms = PLAN_TERMS[selection.plan];
  return terms.includes(selection.term)
    ? selection
    : { ...selection, term: terms[0] };
}
