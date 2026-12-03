import { expect, it } from "vitest";

import { estimate } from "../src";

it.each([
  [0, 0],
  [1, 12000],
  [2, 23000],
  [9, 72000],
  [10, 75000],
  [11, 78000],
  [20, 105000],
])("estimates %i images without any text", (imageCount, time) => {
  expect(estimate(undefined, { imageCount })).toMatchObject({ time, words: 0, chars: 0 });
});

it("uses the image time in the estimate and localized label", () => {
  const text = "word ".repeat(49).trimEnd();
  const options = { wordsPerMinute: 60, locale: "fr" };
  const textOnly = estimate(text, options);
  expect(textOnly).toMatchObject({ minutes: 1, time: 49000 });
  expect(estimate(text, { ...options, imageCount: 1 })).toEqual({
    ...textOnly,
    minutes: 2,
    time: 61000,
    text: "2 min de lecture",
  });
});

it("passes the complete estimate to a custom formatter", () => {
  const result = estimate("", {
    imageCount: 2,
    formatReadingTime: ({ time }) => `${time / 1000} seconds`,
  });

  expect(result).toEqual({ minutes: 1, time: 23000, words: 0, chars: 0, text: "23 seconds" });
});

it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1])(
  "rejects an invalid image count: %s",
  (imageCount) => {
    expect(() => estimate("", { imageCount })).toThrow(RangeError);
  },
);
