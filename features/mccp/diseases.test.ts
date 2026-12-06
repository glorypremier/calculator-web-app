import { describe, expect, it } from "vitest";
import { DISEASE_LISTS, searchDiseases } from "./diseases";

const [late, early] = DISEASE_LISTS;

describe("DISEASE_LISTS", () => {
  it("holds 85 late-stage and 65 early-stage illnesses", () => {
    expect(late.diseases).toHaveLength(85);
    expect(early.diseases).toHaveLength(65);
  });

  it("covers early-stage illnesses on Plan 2 only", () => {
    expect(late.plans).toEqual(["1", "2"]);
    expect(early.plans).toEqual(["2"]);
  });
});

describe("searchDiseases", () => {
  it("returns every illness numbered from 1 for an empty query", () => {
    const result = searchDiseases(late.diseases, " ");
    expect(result).toHaveLength(85);
    expect(result[0]).toEqual({
      number: 1,
      label: "Adrenalektomi untuk Adenoma Adrenal",
    });
  });

  it("keeps the original number and ignores case", () => {
    expect(searchDiseases(late.diseases, "KANKER")).toEqual([
      { number: 24, label: "Kanker" },
    ]);
    expect(
      searchDiseases(early.diseases, "kanker").map(({ number }) => number),
    ).toEqual([28, 29, 30]);
  });
});
