import { readFile } from "node:fs/promises";

import { expect, expectTypeOf, it } from "vitest";

import type { Estimation, EstimationWithBreakdown } from "../src";
import { estimate, isAnsi } from "../src";
import type { HtmlEstimationOptions } from "../src/html";
import { estimateHtml } from "../src/html";

it("decodes HTML entities and keeps inline text together while separating blocks", () => {
  const markup = "<div>read<em>ing</em>&nbsp;time</div><p>one<br>two</p>three&#32;four";

  expect(estimateHtml(markup)).toEqual(estimate("reading time one two three four"));
});

it("separates the text of adjacent form controls", () => {
  const markup = [
    "<button>Save</button><button>Cancel</button>",
    "<label>Name</label><textarea>Draft</textarea>",
    "<select><optgroup label='Group'><option>one</option><option>two</option></optgroup></select>",
  ].join("");

  expect(estimateHtml(markup)).toEqual(estimate("Save Cancel Name Draft one two"));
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

it.each([
  { includeImages: true, imageCount: 1, imageTime: 12_000 },
  { includeImages: false, imageCount: 0, imageTime: 0 },
])(
  "keeps words apart across an inline image with includeImages: $includeImages",
  ({ includeImages, imageCount, imageTime }) => {
    const result = estimateHtml('<p>one<img src="photo.jpg" alt="image description">two</p>', {
      includeImages,
      includeBreakdown: true,
    });

    expect(result).toMatchObject({
      words: 2,
      time: 600 + imageTime,
      breakdown: { textTime: 600, imageTime, imageCount },
    });
  },
);

it("uses the custom isWord predicate on text extracted from HTML", () => {
  const result = estimateHtml("<p>one—<em>two</em></p>", {
    isWord: (char) => char === "—" || isAnsi(char),
  });

  expect(result).toMatchObject({ words: 2, time: 600 });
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

it.each([
  {
    file: "moon-notes.html",
    text: "Two views of the Moon Earthrise, drawn for this fixture. Full Moon, drawn for this fixture. Here is the TypeScript example. See the image credits and licenses.",
    imageCount: 3,
    imageTime: 33_000,
  },
  {
    file: "contact-sheet.html",
    text: "Image credits and licenses",
    imageCount: 11,
    imageTime: 78_000,
  },
  {
    file: "image-markup-guide.html",
    text: 'Reading HTML These are examples, not images: <img src="quiet-lake.svg"> End of example.',
    imageCount: 0,
    imageTime: 0,
  },
  {
    file: "mixed-image-namespaces.html",
    text: "Two kinds of image",
    imageCount: 1,
    imageTime: 12_000,
  },
  {
    file: "japanese-field-notes.html",
    text: "月 夜空 満月 画像出典",
    imageCount: 1,
    imageTime: 12_000,
  },
])("estimates the text and adds $imageTime ms of image time for $file", async (fixture) => {
  const url = new URL(`../../../test/fixtures/image-reading-time/${fixture.file}`, import.meta.url);
  const markup = await readFile(url, "utf8");
  const textOnly = estimate(fixture.text);
  const enabled = estimateHtml(markup, { includeBreakdown: true });
  const disabled = estimateHtml(markup, { includeImages: false, includeBreakdown: true });

  expect(enabled).toMatchObject({
    time: textOnly.time + fixture.imageTime,
    words: textOnly.words,
    chars: textOnly.chars,
    breakdown: {
      textTime: textOnly.time,
      imageTime: fixture.imageTime,
      imageCount: fixture.imageCount,
    },
  });
  expect(disabled).toEqual({
    ...textOnly,
    breakdown: { textTime: textOnly.time, imageTime: 0, imageCount: 0 },
  });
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
