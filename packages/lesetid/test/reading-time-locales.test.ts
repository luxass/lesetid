import { describe, expect, it } from "vitest";

import { estimate } from "../src";

describe("reading time locales", () => {
  it.each([
    ["da", "2 min. læsetid"],
    ["de", "2 Min. Lesezeit"],
    ["en", "2 min read"],
    ["es", "2 min de lectura"],
    ["fi", "Lukuaika: 2 min"],
    ["fr", "2 min de lecture"],
    ["nb", "2 min lesetid"],
    ["nn", "2 min lesetid"],
    ["no-NO", "2 min lesetid"],
    ["sv", "2 min lästid"],
    ["DA-dk", "2 min. læsetid"],
    ["en-u-nu-arab", "٢ min read"],
  ])("formats the label for %s without changing the numeric estimate", (locale, text) => {
    expect(estimate("Hello world!", { locale, wordsPerMinute: 1 })).toEqual({
      minutes: 2,
      time: 120000,
      words: 2,
      chars: 0,
      text,
    });
  });

  it.each([undefined, "it-IT", "und-DK", "da_DK", ""])(
    "keeps the default label for locale %j",
    (locale) => {
      expect(estimate("Hello", { locale, wordsPerMinute: 0.001 }).text).toBe("1000 min read");
    },
  );

  it("localizes the zero-minute label for empty text", () => {
    expect(estimate("", { locale: "fr-CA" }).text).toBe("0 min de lecture");
  });

  it("gives the custom formatter precedence even when it returns an empty label", () => {
    const result = estimate("Hello world!", { locale: "da", formatReadingTime: () => "" });

    expect(result.text).toBe("");
  });
});
