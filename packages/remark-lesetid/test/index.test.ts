import { readFile } from "node:fs/promises";

import { remark } from "remark";
import { expect, it } from "vitest";
import { createVolapyk } from "volapyk";

import type { Options } from "../src";
import remarkLesetid from "../src";
import astroRemarkLesetid from "../src/astro";

async function runRemark(input: string, options: Options) {
  return remark().use(remarkLesetid, options).process(input);
}

it("should estimate reading time", async () => {
  const volapyk = createVolapyk({
    chars: "preset:ansi",
    type: "text",
    words: 967,
  });

  const { data } = await runRemark(volapyk, { dataKey: "estimation" });
  const { minutes, time } = data.estimation!;

  expect(minutes).toBe(5);
  expect(time).toBe(290100);
});

it("should estimate reading time with custom options", async () => {
  const volapyk = createVolapyk({
    chars: "preset:ansi",
    type: "text",
    words: 200,
  });

  const { data } = await runRemark(volapyk, { dataKey: "estimation", wordsPerMinute: 100 });
  const { minutes, time } = data.estimation!;

  expect(minutes).toBe(2);
  expect(time).toBe(120000);
});

it("stores the localized reading time label", async () => {
  const { data } = await runRemark("Hello world!", {
    dataKey: "estimation",
    formatReadingTime: ({ minutes }) => `${minutes} min de lecture`,
  });

  expect(data.estimation?.text).toBe("1 min de lecture");
});

it("uses the requested built-in reading time locale", async () => {
  const { data } = await runRemark("Hej verden!", { dataKey: "estimation", locale: "da-DK" });

  expect(data.estimation?.text).toBe("1 min. læsetid");
});

it("defaults the data key when other options are passed", async () => {
  const { data } = await runRemark("Hello world!", { wordsPerMinute: 100 });

  expect(data.estimation).toMatchObject({ words: 2 });
});

it("rejects an empty data key", () => {
  expect(() => remark().use(remarkLesetid, { dataKey: "" }).freeze()).toThrow("Missing dataKey");
});

const markdownWithImages = [
  "![Inline](/image.png)",
  "![Full][photo] ![photo][] ![photo]",
  "[![](/image.png)](/page)",
  "![missing][unknown]",
  "`![literal](/code.png)`",
  '<img src="/raw.png">',
  "[photo]: /image.png\n[unused]: /unused.png",
].join("\n\n");

it("adds time for Markdown image occurrences only when opted in", async () => {
  const { data: defaults } = await runRemark(markdownWithImages, {});
  const { data: disabled } = await runRemark(markdownWithImages, { includeImages: false });
  const { data: enabled } = await runRemark(markdownWithImages, { includeImages: true });

  expect(defaults.estimation).toBeDefined();
  expect(disabled.estimation).toEqual(defaults.estimation);
  expect(enabled.estimation).toMatchObject({
    words: defaults.estimation!.words,
    chars: defaults.estimation!.chars,
    time: defaults.estimation!.time + 50000,
  });
});

it.each([
  { file: "trail-notes.md", imageTime: 23_000 },
  { file: "moon-notes.md", imageTime: 33_000 },
])("adds $imageTime ms of image time for $file", async ({ file, imageTime }) => {
  const fixture = new URL(`../../../test/fixtures/image-reading-time/${file}`, import.meta.url);
  const markdown = await readFile(fixture, "utf8");
  const { data: baseline } = await runRemark(markdown, {});
  const { data: enabled } = await runRemark(markdown, { includeImages: true });

  expect(enabled.estimation?.time).toBe(baseline.estimation!.time + imageTime);
});

it("adds the reading time breakdown when requested", async () => {
  const { data } = await runRemark("Hello world!\n\n![](/photo.png)", {
    includeImages: true,
    includeBreakdown: true,
  });

  expect(data.estimation?.breakdown).toEqual({
    textTime: 600,
    imageTime: 12_000,
    imageCount: 1,
  });
});

it("includes image time in the Remark Astro frontmatter", async () => {
  const value = "![Inline](/image.png)";
  const { data: baseline } = await remark()
    .use(astroRemarkLesetid)
    .process({ value, data: { astro: {} } });
  const { data: enabled } = await remark()
    .use(astroRemarkLesetid, { includeImages: true })
    .process({ value, data: { astro: {} } });

  const textEstimation = baseline.astro?.frontmatter?.estimation;
  expect(textEstimation).toBeDefined();
  expect(enabled.astro?.frontmatter?.estimation).toEqual({
    ...textEstimation,
    time: textEstimation!.time + 12000,
  });
});
