import { access, readFile } from "node:fs/promises";

import { estimate } from "lesetid";
import { markdownToHtml, mdxToJs } from "satteri";
import { expect, it } from "vitest";

import { satteriLesetid } from "../src";

const words = Array.from({ length: 967 }, (_, index) => `word${index}`).join(" ");

it("adds the estimation to data", async () => {
  const { data } = await markdownToHtml(words, { mdastPlugins: [satteriLesetid()] });

  expect(data.estimation).toEqual(estimate(words));
  expect(data.estimation?.words).toBe(967);
});

it("counts the text without the Markdown syntax", async () => {
  const markdown = "Some *emphasis*, **strong** text, `code`, and a [link](https://example.com).";
  const { data } = await markdownToHtml(markdown, { mdastPlugins: [satteriLesetid()] });

  expect(data.estimation).toEqual(estimate("Some emphasis, strong text, code, and a link."));
});

it("does not add image time by default or when disabled", async () => {
  const markdown = "Hello world!\n\n![](/photo.png)";
  const defaults = await markdownToHtml(markdown, { mdastPlugins: [satteriLesetid()] });
  const disabled = await markdownToHtml(markdown, {
    mdastPlugins: [satteriLesetid({ includeImages: false })],
  });

  expect(defaults.data.estimation?.time).toBe(600);
  expect(disabled.data.estimation).toEqual(defaults.data.estimation);
});

it("adds time for inline and resolved reference images without changing the text counts", async () => {
  const markdown = [
    "[![nested alt](/photo.png)](/page)",
    "![full alt][photo] ![photo][] ![photo]",
    "![unresolved][missing] [linked reference][photo]",
    "`![](/code.png)`",
    '<img src="/html.png" alt="raw HTML">',
    "[photo]: /photo.png\n[unused]: /unused.png",
  ].join("\n\n");
  const defaults = await markdownToHtml(markdown, { mdastPlugins: [satteriLesetid()] });
  const enabled = await markdownToHtml(markdown, {
    mdastPlugins: [satteriLesetid({ includeImages: true })],
  });

  expect(enabled.data.estimation?.time).toBe(defaults.data.estimation!.time + 42_000);
  expect(enabled.data.estimation?.words).toBe(defaults.data.estimation?.words);
  expect(enabled.data.estimation?.chars).toBe(defaults.data.estimation?.chars);
});

it.each([
  { file: "trail-notes.md", imageTime: 23_000, assets: ["sunrise-ridge.svg", "quiet-lake.svg"] },
  {
    file: "moon-notes.md",
    imageTime: 33_000,
    assets: ["earthrise.svg", "full-moon.svg", "estimate-example.svg"],
  },
])("renders the images in $file and adds $imageTime ms", async ({ file, imageTime, assets }) => {
  const fixture = new URL(`../../../test/fixtures/image-reading-time/${file}`, import.meta.url);
  const markdown = await readFile(fixture, "utf8");
  const { data: baseline } = await markdownToHtml(markdown, { mdastPlugins: [satteriLesetid()] });
  const { data, html } = await markdownToHtml(markdown, {
    mdastPlugins: [satteriLesetid({ includeImages: true })],
  });

  for (const asset of assets) {
    expect(html).toContain(`<img src="./${asset}"`);
    await access(new URL(asset, fixture));
  }
  expect(data.estimation?.time).toBe(baseline.estimation!.time + imageTime);
});

it("counts Markdown images in MDX but not JSX image elements", async () => {
  const { data } = await mdxToJs('![](/markdown.png)\n\n<img src="/jsx.png" />', {
    mdastPlugins: [satteriLesetid({ includeImages: true })],
  });

  expect(data.estimation?.time).toBe(12_000);
});

it("adds the reading time breakdown when requested", async () => {
  const { data } = await markdownToHtml("Hello world!\n\n![](/photo.png)", {
    mdastPlugins: [satteriLesetid({ includeImages: true, includeBreakdown: true })],
  });

  expect(data.estimation?.breakdown).toEqual({
    textTime: 600,
    imageTime: 12_000,
    imageCount: 1,
  });
});

it("keeps image counts separate when reusing one plugin", async () => {
  const options = { mdastPlugins: [satteriLesetid({ includeImages: true })] };
  const first = await markdownToHtml("![](/photo.png)\n\n![](/photo.png)", options);
  const second = await markdownToHtml("Hello world!", options);
  const third = await markdownToHtml("![](/photo.png)", options);

  expect(first.data.estimation?.time).toBe(23_000);
  expect(second.data.estimation?.time).toBe(600);
  expect(third.data.estimation?.time).toBe(12_000);
});

it("passes the lesetid options to estimate", async () => {
  const { data } = await markdownToHtml(words, {
    mdastPlugins: [satteriLesetid({ wordsPerMinute: 100 })],
  });

  expect(data.estimation).toEqual(estimate(words, { wordsPerMinute: 100 }));
  expect(data.estimation?.minutes).toBeGreaterThan(estimate(words).minutes);
});

it("stores the localized reading time label", async () => {
  const { data } = await markdownToHtml("Hello world!", {
    mdastPlugins: [
      satteriLesetid({ formatReadingTime: ({ minutes }) => `${minutes} min de lecture` }),
    ],
  });

  expect(data.estimation?.text).toBe("1 min de lecture");
});

it("uses the requested built-in reading time locale", async () => {
  const { data } = await markdownToHtml("Hej världen!", {
    mdastPlugins: [satteriLesetid({ locale: "sv-SE" })],
  });

  expect(data.estimation?.text).toBe("1 min lästid");
});

it("sets a custom data key", async () => {
  const { data } = await markdownToHtml(words, {
    mdastPlugins: [satteriLesetid({ dataKey: "readingTime" })],
  });

  expect(data.readingTime).toEqual(estimate(words));
  expect(data.estimation).toBeUndefined();
});

it("sets the estimation in the Astro frontmatter", async () => {
  const astro = { frontmatter: { title: "Hello" } as Record<string, unknown> };
  const { data } = await markdownToHtml(words, {
    mdastPlugins: [satteriLesetid()],
    data: { astro },
  });

  expect(astro.frontmatter).toEqual({ title: "Hello", estimation: estimate(words) });
  expect(data.estimation).toBeUndefined();
});

it("uses the custom data key in the Astro frontmatter", async () => {
  const astro = { frontmatter: {} as Record<string, unknown> };
  await markdownToHtml(words, {
    mdastPlugins: [satteriLesetid({ dataKey: "readingTime" })],
    data: { astro },
  });

  expect(astro.frontmatter).toEqual({ readingTime: estimate(words) });
});

it("stores the image-adjusted estimate in Astro frontmatter", async () => {
  const astro = { frontmatter: {} as Record<string, unknown> };
  const { data } = await markdownToHtml("![](/photo.png)", {
    mdastPlugins: [satteriLesetid({ includeImages: true })],
    data: { astro },
  });

  expect(astro.frontmatter.estimation).toMatchObject({ time: 12_000 });
  expect(data.estimation).toBeUndefined();
});

it("rejects an empty data key", () => {
  expect(() => satteriLesetid({ dataKey: "" })).toThrow("`dataKey` must not be empty");
});
