---
"lesetid": minor
---

Add `estimateHtml()` in the new `lesetid/html` entry point. It parses an HTML string, counts `<img>` elements, and skips hidden content and non-reading elements. Install `parse5` 7 or 8 to use it. It is an optional peer dependency, so the main entry point stays free of runtime dependencies.

Add an `includeBreakdown` option that reports text time, image time, and the image count separately. It works with `estimate()`, `estimateHtml()`, and the Remark and Sätteri plugins.
