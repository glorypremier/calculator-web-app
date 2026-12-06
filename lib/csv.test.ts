import { describe, expect, it } from "vitest";
import { parseCsv } from "./csv";

describe("parseCsv", () => {
  it("splits rows and fields", () => {
    expect(parseCsv("a,b\nc,d\n")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("keeps commas and line breaks inside quoted fields", () => {
    expect(parseCsv('"Jade, ID","line\nbreak"\n')).toEqual([
      ["Jade, ID", "line\nbreak"],
    ]);
  });

  it("unescapes doubled quotes", () => {
    expect(parseCsv('"say ""hi"""\n')).toEqual([['say "hi"']]);
  });

  it("handles CRLF line endings and a missing trailing newline", () => {
    expect(parseCsv("a,b\r\nc,d")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("drops blank rows", () => {
    expect(parseCsv("a,b\n\n , \nc,d\n")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("keeps empty fields inside a row", () => {
    expect(parseCsv("a,,c\n")).toEqual([["a", "", "c"]]);
  });
});
