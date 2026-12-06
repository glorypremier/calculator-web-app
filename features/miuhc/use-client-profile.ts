import { useState } from "react";
import type { Gender } from "@/lib/gender";
import type { Plan, Scheme } from "./constants";
import { lookupRate, type RateIndex } from "./rates";

export type ClientProfile = {
  name: string;
  age: string;
  gender: Gender;
  scheme: Scheme;
  plan: Plan;
};

export type ProfileChange = (patch: Partial<ClientProfile>) => void;

const INITIAL_PROFILE: ClientProfile = {
  name: "",
  age: "30",
  gender: "M",
  scheme: "Conventional",
  plan: "Jade ID",
};

export function useClientProfile(rates: RateIndex) {
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const update: ProfileChange = (patch) =>
    setProfile((current) => ({ ...current, ...patch }));

  const age = Number.parseInt(profile.age, 10);
  const rate = lookupRate(
    rates,
    profile.scheme,
    profile.plan,
    profile.gender,
    age,
  );

  return { profile, update, age, rate };
}
