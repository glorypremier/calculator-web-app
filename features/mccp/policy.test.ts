import { describe, expect, it } from "vitest";
import { policyMilestones, pppLabel } from "./policy";

const UP = 1_000_000_000;

describe("pppLabel", () => {
  it("names RP as paying until age 85", () => {
    expect(pppLabel("15")).toBe("15 tahun");
    expect(pppLabel("RP")).toBe("Sampai usia 85");
  });
});

describe("policyMilestones", () => {
  it("marks start, payment end and cover end at 85", () => {
    expect(
      policyMilestones("10", 35, UP).map((m) => [m.label, m.age, m.note]),
    ).toEqual([
      ["Mulai", 35, "Usia masuk"],
      ["Lunas", 45, "Masa bayar 10 tahun"],
      [
        "Selesai",
        85,
        expect.stringMatching(/^100% UP · Rp\s?1\.000\.000\.000$/),
      ],
    ]);
  });

  it("merges payment end and cover end for RP", () => {
    expect(policyMilestones("RP", 30, UP).map((m) => [m.label, m.age])).toEqual(
      [
        ["Mulai", 30],
        ["Lunas & selesai", 85],
      ],
    );
  });
});
