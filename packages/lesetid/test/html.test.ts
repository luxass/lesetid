import { readFile } from "node:fs/promises";

import { expect, expectTypeOf, it } from "vitest";

import type { Estimation, EstimationWithBreakdown } from "../src";
import { estimate } from "../src";
import type { HtmlEstimationOptions } from "../src/html";
import { estimateHtml } from "../src/html";

it("decodes HTML entities and keeps inline text together while separating blocks", () => {
  const markup = "<div>read<em>ing</em>&nbsp;time</div><p>one<br>two</p>three&#32;four";

  expect(estimateHtml(markup)).toEqual(estimate("reading time one two three four"));
});

it("uses the parsed tree even when optional closing tags are omitted", () => {
  const markup = "<ul><li>one<li><b>two</b></ul><table><tr><td>three<td>four</table>";

  expect(estimateHtml(markup)).toEqual(estimate("one two three four"));
});

it("counts real HTML images including picture fallbacks without counting alt text", () => {
  const markup = [
    "<p>Hello world!</p>",
    '<IMG src="https://example.invalid/photo.jpg" alt="Do not count these words">',
    '<picture><source srcset="https://example.invalid/large.jpg 2x">',
    '<img src="https://example.invalid/photo.jpg" alt="Another description"></picture>',
  ].join("");

  expect(estimateHtml(markup)).toEqual(estimate("Hello world!", { imageCount: 2 }));
  expect(estimateHtml(markup, { includeImages: false })).toEqual(estimate("Hello world!"));
  expect(estimateHtml("<img>").time).toBe(12_000);
});

it("ignores image-like text in comments, attributes, and SVG images", () => {
  const markup = [
    '<p title="<img src=pretend>">Hello world!</p>',
    '<!-- <img src="comment.jpg"> -->',
    '<svg><image href="svg.jpg"/><title>SVG description</title></svg>',
  ].join("");

  expect(estimateHtml(markup)).toEqual(estimate("Hello world!"));
  expect(estimateHtml("&lt;img&gt;").time).toBe(estimate("<img>").time);
});

it("counts HTML images inside an SVG foreignObject but not SVG image elements", () => {
  const markup = "<svg><image/><foreignObject><img></foreignObject></svg>";

  expect(estimateHtml(markup).time).toBe(12_000);
});

it("ignores hidden and inert subtrees and non-reading elements", () => {
  const markup = [
    "<title>Page title</title><p>Only visi<span hidden>not visible <img></span>ble.</p>",
    '<div hidden="until-found">Hidden text <img></div>',
    '<div inert="false">Inert text <img></div>',
    '<script>const text = "<img> script text";</script>',
    '<style>p::before { content: "<img> style text"; }</style>',
    "<template>Template text <img></template>",
    "<noscript>Fallback text <img></noscript>",
    "<iframe>Frame fallback <img></iframe>",
  ].join("");

  expect(estimateHtml(markup)).toEqual(estimate("Only visible."));
});

it("handles complete HTML documents and respects a hidden body", () => {
  const head = "<!doctype html><html><head><title>Page title</title></head>";
  const body = "<p>Article text</p><img src=photo.jpg></body></html>";

  expect(estimateHtml(head + "<body>" + body)).toEqual(estimate("Article text", { imageCount: 1 }));
  expect(estimateHtml(head + "<body hidden>" + body)).toEqual(estimate());
});

it("does not evaluate inline CSS", () => {
  expect(estimateHtml('<div style="display: none">Still counted <img></div>')).toEqual(
    estimate("Still counted", { imageCount: 1 }),
  );
});

it("adds 33 seconds for the three visible images in the Moon notes HTML fixture", async () => {
  const fixture = new URL(
    "../../../test/fixtures/image-reading-time/moon-notes.html",
    import.meta.url,
  );
  const markup = await readFile(fixture, "utf8");
  const estimateWithImages = estimateHtml(markup, { includeBreakdown: true });
  const textOnly = estimateHtml(markup, { includeImages: false, includeBreakdown: true });

  expect(estimateWithImages.breakdown).toEqual({
    textTime: textOnly.time,
    imageTime: 33_000,
    imageCount: 3,
  });
  expect(estimateWithImages.time).toBe(textOnly.time + 33_000);
  expect(estimateWithImages.words).toBe(textOnly.words);
  expect(estimateWithImages.chars).toBe(textOnly.chars);
});

it("forwards the breakdown option with the extracted text and image counts", () => {
  const markup = "<p>Hello world!</p><img>";
  const options = { wordsPerMinute: 60, includeBreakdown: true } as const;
  const withBreakdown = estimateHtml(markup, options);
  expectTypeOf(withBreakdown).toEqualTypeOf<EstimationWithBreakdown>();
  expect(withBreakdown.breakdown).toBeDefined();
  expect(withBreakdown).toEqual(estimate("Hello world!", { ...options, imageCount: 1 }));
  expect(estimateHtml(markup, { ...options, includeImages: false })).toEqual(
    estimate("Hello world!", options),
  );

  const dynamicOptions: HtmlEstimationOptions = { includeBreakdown: false };
  const withoutBreakdown = estimateHtml(markup, dynamicOptions);
  expectTypeOf(withoutBreakdown).toEqualTypeOf<Estimation>();
  expect(withoutBreakdown.breakdown).toBeUndefined();
});
