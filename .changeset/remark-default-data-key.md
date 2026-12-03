---
"remark-lesetid": patch
---

Default `dataKey` to `"estimation"` whenever it is omitted. Before, passing any options without `dataKey`, such as `{ wordsPerMinute: 100 }`, threw "Missing dataKey". An empty `dataKey` still throws.
