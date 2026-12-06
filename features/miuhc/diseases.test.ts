import { describe, expect, it } from "vitest";
import { DISEASE_CATEGORIES, filterDiseases } from "./diseases";

const labelsOf = (categories: ReturnType<typeof filterDiseases>) =>
  categories.flatMap((category) =>
    category.groups.flatMap((group) => group.diseases.map((d) => d.label)),
  );

describe("filterDiseases", () => {
  it("returns every category for all with an empty query", () => {
    const result = filterDiseases(DISEASE_CATEGORIES, "all", "");
    expect(result.map((category) => category.id)).toEqual(
      DISEASE_CATEGORIES.map((category) => category.id),
    );
  });

  it("limits results to the selected category", () => {
    const result = filterDiseases(DISEASE_CATEGORIES, "exclude", "");
    expect(result.map((category) => category.id)).toEqual(["exclude"]);
  });

  it("matches the label case-insensitively", () => {
    expect(
      labelsOf(filterDiseases(DISEASE_CATEGORIES, "all", "KATARAK")),
    ).toEqual(["Katarak"]);
  });

  it("matches search tags", () => {
    expect(
      labelsOf(filterDiseases(DISEASE_CATEGORIES, "all", "kencing manis")),
    ).toEqual(["Diabetes mellitus"]);
  });

  it("matches the description", () => {
    expect(
      labelsOf(filterDiseases(DISEASE_CATEGORIES, "all", "lasik")),
    ).toEqual(["Kelainan Mata & Penglihatan"]);
  });

  it("drops groups and categories without matches", () => {
    const result = filterDiseases(DISEASE_CATEGORIES, "all", "parkinson");
    expect(result).toHaveLength(1);
    expect(result[0].groups).toHaveLength(1);
    expect(result[0].groups[0].title).toBe("Penyakit Saraf & Autoimun");
  });

  it("returns nothing when no category matches the query", () => {
    expect(filterDiseases(DISEASE_CATEGORIES, "all", "zzzz")).toEqual([]);
  });

  it("returns nothing when the selected category has no match", () => {
    expect(filterDiseases(DISEASE_CATEGORIES, "exclude", "parkinson")).toEqual(
      [],
    );
  });
});
