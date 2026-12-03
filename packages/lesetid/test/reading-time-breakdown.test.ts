import { expect, expectTypeOf, it } from "vitest";

import { estimate } from "../src";

it("does not add a breakdown unless requested", () => {
  expect(estimate("Hello world!", { imageCount: 2 })).not.toHaveProperty("breakdown");
  expect(estimate("Hello world!", { includeBreakdown: false })).not.toHaveProperty("breakdown");
});

it("breaks the total into text time and image time in milliseconds", () => {
  const result = estimate("Hello world!", { imageCount: 2, includeBreakdown: true });

  expectTypeOf(result.breakdown).not.toBeUndefined();
  expect(result.breakdown).toEqual({ textTime: 600, imageTime: 23_000, imageCount: 2 });
  expect(result.time).toBe(result.breakdown.textTime + result.breakdown.imageTime);
});

it("keeps image-only and text-only time separate", () => {
  expect(estimate(undefined, { imageCount: 1, includeBreakdown: true }).breakdown).toEqual({
    textTime: 0,
    imageTime: 12_000,
    imageCount: 1,
  });
  expect(estimate("Hello", { includeBreakdown: true }).breakdown).toEqual({
    textTime: 300,
    imageTime: 0,
    imageCount: 0,
  });
});

it("makes the breakdown available to the custom formatter", () => {
  const result = estimate("Hello world!", {
    imageCount: 2,
    includeBreakdown: true,
    formatReadingTime: ({ breakdown }) => `${breakdown?.imageCount} images`,
  });

  expect(result.text).toBe("2 images");
});
