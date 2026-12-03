import { defaultTreeAdapter, html as htmlNames, parse } from "parse5";
import type { DefaultTreeAdapterTypes } from "parse5";

import type { Estimation, EstimationWithBreakdown, Options } from "./index";
import { estimate } from "./index";

/** Controls HTML image detection and the underlying reading time estimate. */
export interface HtmlEstimationOptions extends Omit<Options, "imageCount"> {
  /** Includes a viewing time adjustment for HTML images. Defaults to true. */
  includeImages?: boolean;
}

const skippedReadingElements = new Set([
  "head",
  "iframe",
  "noscript",
  "script",
  "style",
  "template",
  "title",
]);
// Block and form control elements. Their text must not run into neighbouring text.
const htmlWordBoundaryElements = new Set([
  "address",
  "article",
  "aside",
  "blockquote",
  "br",
  "button",
  "caption",
  "dd",
  "details",
  "dialog",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hgroup",
  "hr",
  "label",
  "legend",
  "li",
  "main",
  "menu",
  "nav",
  "ol",
  "optgroup",
  "option",
  "p",
  "pre",
  "search",
  "section",
  "select",
  "summary",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "tr",
  "ul",
]);

function collectHtmlReadingContent(markup: string, includeImages: boolean) {
  const document = parse(markup);
  const textParts: string[] = [];
  let imageCount = 0;

  // A string marks the end of a block so the traversal can stay iterative.
  const nodes: (DefaultTreeAdapterTypes.ChildNode | string)[] = document.childNodes.toReversed();
  for (let node = nodes.pop(); node !== undefined; node = nodes.pop()) {
    if (typeof node === "string") {
      textParts.push(node);
    } else if (defaultTreeAdapter.isTextNode(node)) {
      textParts.push(node.value);
    } else if (defaultTreeAdapter.isElementNode(node)) {
      const isHtml = node.namespaceURI === htmlNames.NS.HTML;
      if (
        skippedReadingElements.has(node.tagName) ||
        node.attrs.some(
          ({ name, namespace }) =>
            namespace === undefined && (name === "hidden" || name === "inert"),
        )
      ) {
        continue;
      }

      if (isHtml && node.tagName === "img") {
        // Keep adjacent words separate even when images add no viewing time.
        textParts.push(" ");
        if (includeImages) {
          imageCount++;
        }
      }
      if (isHtml && htmlWordBoundaryElements.has(node.tagName)) {
        textParts.push(" ");
        nodes.push(" ");
      }
      for (const child of node.childNodes.toReversed()) {
        nodes.push(child);
      }
    }
  }

  return { text: textParts.join("").replaceAll(/\s+/gu, " ").trim(), imageCount };
}

/** Estimates HTML reading time with a breakdown when requested. Images are never fetched. */
export function estimateHtml(
  markup: string,
  options: HtmlEstimationOptions & { includeBreakdown: true },
): EstimationWithBreakdown;
export function estimateHtml(markup: string, options?: HtmlEstimationOptions): Estimation;
export function estimateHtml(
  markup: string,
  { includeImages = true, ...options }: HtmlEstimationOptions = {},
): Estimation {
  const { text, imageCount } = collectHtmlReadingContent(markup, includeImages);
  return estimate(text, { ...options, imageCount });
}
