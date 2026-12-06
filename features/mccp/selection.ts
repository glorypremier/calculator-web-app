import type { Frequency } from "@/lib/frequency";
import type { Gender } from "@/lib/gender";
import type { Plan, Ppp } from "./constants";

export type Selection = {
  name: string;
  gender: Gender;
  age: string;
  plan: Plan;
  ppp: Ppp;
  upIndex: number;
  frequency: Frequency;
};

export type SelectionChange = (patch: Partial<Selection>) => void;

export const INITIAL_SELECTION: Selection = {
  name: "",
  gender: "M",
  age: "30",
  plan: "2",
  ppp: "10",
  upIndex: 1,
  frequency: "annual",
};
