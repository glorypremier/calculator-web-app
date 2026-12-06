import type { Frequency } from "@/lib/frequency";
import type { Gender } from "@/lib/gender";
import { PLAN_TERMS, type Currency, type Plan, type Term } from "./constants";

export type Selection = {
  name: string;
  currency: Currency;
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
  currency: "IDR",
  gender: "M",
  age: "30",
  plan: "Berkah",
  term: "110",
  ppp: 10,
  upIndex: 0,
  frequency: "annual",
};

export function normalizeSelection(selection: Selection): Selection {
  const terms = PLAN_TERMS[selection.plan];
  const { term, ppps } =
    terms.find((option) => option.term === selection.term) ?? terms[0];
  const ppp = ppps.includes(selection.ppp) ? selection.ppp : ppps[0];
  return { ...selection, term, ppp };
}
