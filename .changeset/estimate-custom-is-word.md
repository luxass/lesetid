---
"lesetid": patch
---

Apply a custom `isWord` predicate in `estimate()`. Before, only `count()` used it, so `estimate()` could report a different word count than `count()` for the same options.
