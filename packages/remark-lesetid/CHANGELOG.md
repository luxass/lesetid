# remark-lesetid

## 3.1.0

### Minor Changes

- [#369](https://github.com/luxass/lesetid/pull/369) [`cc1ba63`](https://github.com/luxass/lesetid/commit/cc1ba63c631c7f7d6cbd5e27b180eb08471e7114) Thanks [@luxass-devbox](https://github.com/apps/luxass-devbox)! - Add opt-in image viewing time to the core estimate and automatic Markdown image counting to the Remark and Sätteri plugins.

### Patch Changes

- [#369](https://github.com/luxass/lesetid/pull/369) [`cc1ba63`](https://github.com/luxass/lesetid/commit/cc1ba63c631c7f7d6cbd5e27b180eb08471e7114) Thanks [@luxass-devbox](https://github.com/apps/luxass-devbox)! - Default `dataKey` to `"estimation"` whenever it is omitted. Before, passing any options without `dataKey`, such as `{ wordsPerMinute: 100 }`, threw "Missing dataKey". An empty `dataKey` still throws.
- Updated dependencies [[`5da49b0`](https://github.com/luxass/lesetid/commit/5da49b06bc46e6abd131f5d39a0a42c4cf5d4026), [`c27f51e`](https://github.com/luxass/lesetid/commit/c27f51ea0a24eeb29a1b2bef0c95829b6ae32c3e), [`c27f51e`](https://github.com/luxass/lesetid/commit/c27f51ea0a24eeb29a1b2bef0c95829b6ae32c3e), [`cc1ba63`](https://github.com/luxass/lesetid/commit/cc1ba63c631c7f7d6cbd5e27b180eb08471e7114), [`6cb21b2`](https://github.com/luxass/lesetid/commit/6cb21b27a3404130296492678c6999973fc674fc)]:
  - lesetid@3.1.0

## 3.0.0

### Major Changes

- [#353](https://github.com/luxass/lesetid/pull/353) [`5f8cf1f`](https://github.com/luxass/lesetid/commit/5f8cf1fc93a1b1ad57b39ffae25a497c4da78ebc) Thanks [@luxass](https://github.com/luxass)! - Publish `remark-lesetid` as ESM only, like remark and unified. Load it with `import`. The CommonJS build never worked in 2.x, because `require("remark-lesetid")` returned `undefined`. On Node.js 22.12 or later, `require("remark-lesetid").default` loads the plugin from the ESM build.

- [#353](https://github.com/luxass/lesetid/pull/353) [`5f8cf1f`](https://github.com/luxass/lesetid/commit/5f8cf1fc93a1b1ad57b39ffae25a497c4da78ebc) Thanks [@luxass](https://github.com/luxass)! - Require Node.js 22 or later. Node.js 20 reached its end of life in April 2026.

### Patch Changes

- Updated dependencies [[`5f8cf1f`](https://github.com/luxass/lesetid/commit/5f8cf1fc93a1b1ad57b39ffae25a497c4da78ebc)]:
  - lesetid@3.0.0

## 2.1.1

### Patch Changes

- [`f6d98a8`](https://github.com/luxass/lesetid/commit/f6d98a82cfea30e9ca35e3b1dc0860a892389c00) Thanks [@luxass](https://github.com/luxass)! - chore: publish

- Updated dependencies [[`f6d98a8`](https://github.com/luxass/lesetid/commit/f6d98a82cfea30e9ca35e3b1dc0860a892389c00)]:
  - lesetid@2.1.1

## 2.1.0

### Minor Changes

- [#315](https://github.com/luxass/lesetid/pull/315) [`003bf15`](https://github.com/luxass/lesetid/commit/003bf15c2723010c5a829e1158e5d4bc159f68da) Thanks [@luxass](https://github.com/luxass)! - chore: update dependencies

### Patch Changes

- Updated dependencies [[`003bf15`](https://github.com/luxass/lesetid/commit/003bf15c2723010c5a829e1158e5d4bc159f68da)]:
  - lesetid@2.1.0

## 2.0.8

### Patch Changes

- [#301](https://github.com/luxass/lesetid/pull/301) [`2b15440`](https://github.com/luxass/lesetid/commit/2b1544021fb11b9744f8380d8403a340939f27d2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - chore: update dependencies

- [`0caf9da`](https://github.com/luxass/lesetid/commit/0caf9da3a5cdc5b55f0c4d99e7e12d6a9df64d65) Thanks [@luxass](https://github.com/luxass)! - chore: update dependencies

- Updated dependencies [[`2b15440`](https://github.com/luxass/lesetid/commit/2b1544021fb11b9744f8380d8403a340939f27d2), [`0caf9da`](https://github.com/luxass/lesetid/commit/0caf9da3a5cdc5b55f0c4d99e7e12d6a9df64d65)]:
  - lesetid@2.0.8

## 2.0.7

### Patch Changes

- [`ce15365`](https://github.com/luxass/lesetid/commit/ce15365a36335db5d1d364c48292f2f1d4bad56d) Thanks [@luxass](https://github.com/luxass)! - Update package dependencies

- Updated dependencies [[`ce15365`](https://github.com/luxass/lesetid/commit/ce15365a36335db5d1d364c48292f2f1d4bad56d)]:
  - lesetid@2.0.7

## 2.0.6

### Patch Changes

- Updated dependencies [[`490db0d`](https://github.com/luxass/lesetid/commit/490db0dcf5dcc133e442f33402f59cc44e826fff)]:
  - lesetid@2.0.6

## 2.0.5

### Patch Changes

- Updated dependencies [[`0cc1880`](https://github.com/luxass/lesetid/commit/0cc1880e8482f8f7d8015eaf706b58d8b5eda5f1)]:
  - lesetid@2.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [[`c4296e6`](https://github.com/luxass/lesetid/commit/c4296e667ab10126c679d0dda470d94533e3adb5)]:
  - lesetid@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [[`5646a55`](https://github.com/luxass/lesetid/commit/5646a55736f42248326944e8eea73f05f62c376f)]:
  - lesetid@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [[`b4f1dd3`](https://github.com/luxass/lesetid/commit/b4f1dd366efc9ec734c5268b964d7f3173b7e2ce)]:
  - lesetid@2.0.2

## 2.0.1

### Patch Changes

- [`1d23580`](https://github.com/luxass/lesetid/commit/1d23580ef89d91221ebc24f1b022a17ee73392ef) Thanks [@luxass](https://github.com/luxass)! - chore: update dependencies

- Updated dependencies [[`1d23580`](https://github.com/luxass/lesetid/commit/1d23580ef89d91221ebc24f1b022a17ee73392ef)]:
  - lesetid@2.0.1

## 2.0.0

### Major Changes

- [`2f69532`](https://github.com/luxass/lesetid/commit/2f69532e01ce7010858c8f97658e982c448e2b73) Thanks [@luxass](https://github.com/luxass)! - feat!: drop support for node 18

### Patch Changes

- [`4818dfd`](https://github.com/luxass/lesetid/commit/4818dfdedcfc21ce08bac8018697144aa144f42f) Thanks [@luxass](https://github.com/luxass)! - chore: update dependecies

- [`3284141`](https://github.com/luxass/lesetid/commit/3284141feaa63f76856e8eb053c6f23f89006890) Thanks [@luxass](https://github.com/luxass)! - feat: switch to tsdown

- Updated dependencies [[`4818dfd`](https://github.com/luxass/lesetid/commit/4818dfdedcfc21ce08bac8018697144aa144f42f), [`2f69532`](https://github.com/luxass/lesetid/commit/2f69532e01ce7010858c8f97658e982c448e2b73), [`3284141`](https://github.com/luxass/lesetid/commit/3284141feaa63f76856e8eb053c6f23f89006890)]:
  - lesetid@2.0.0

## 1.4.0

### Minor Changes

- [#119](https://github.com/luxass/lesetid/pull/119) [`c34f44f`](https://github.com/luxass/lesetid/commit/c34f44fd1e710a91aa183a625660ddf293db5122) Thanks [@luxass](https://github.com/luxass)! - feat: pass options from remark plugin down to lesetid

- [#121](https://github.com/luxass/lesetid/pull/121) [`0030eb6`](https://github.com/luxass/lesetid/commit/0030eb642e75da90a6c04943ee5ed2394141e7bf) Thanks [@luxass](https://github.com/luxass)! - fix(remark-lesetid): extend options with lesetid options

## 1.3.0

### Minor Changes

- [`aa05abd`](https://github.com/luxass/lesetid/commit/aa05abd0f6784222e81f97e3855b1b81ceb8403b) Thanks [@luxass](https://github.com/luxass)! - updated dependencies

### Patch Changes

- Updated dependencies [[`aa05abd`](https://github.com/luxass/lesetid/commit/aa05abd0f6784222e81f97e3855b1b81ceb8403b)]:
  - lesetid@1.2.0

## 1.2.0

### Minor Changes

- [`3c603b6`](https://github.com/luxass/lesetid/commit/3c603b68c6593801f160bcb25a12cd077132c173) Thanks [@luxass](https://github.com/luxass)! - chore: update dependencies

### Patch Changes

- [`d3e5b76`](https://github.com/luxass/lesetid/commit/d3e5b762e1059ae1b66663467722d0285c2eb10e) Thanks [@luxass](https://github.com/luxass)! - cleanup dependencies

- Updated dependencies [[`d3e5b76`](https://github.com/luxass/lesetid/commit/d3e5b762e1059ae1b66663467722d0285c2eb10e), [`3c603b6`](https://github.com/luxass/lesetid/commit/3c603b68c6593801f160bcb25a12cd077132c173)]:
  - lesetid@1.1.0

## 1.1.0

### Minor Changes

- [`0e8d46e`](https://github.com/luxass/lesetid/commit/0e8d46e481e183218d26fb7f31412dd22cfaa70c) Thanks [@luxass](https://github.com/luxass)! - add better typescript support

### Patch Changes

- [`b8e009e`](https://github.com/luxass/lesetid/commit/b8e009eb632e8ed3db133f7fd1c0753322d2907f) Thanks [@luxass](https://github.com/luxass)! - only estimate text one time

## 1.0.1

### Patch Changes

- [`17efc15`](https://github.com/luxass/lesetid/commit/17efc15b29efe10805802e05005bc33bf2e38947) Thanks [@luxass](https://github.com/luxass)! - Publish packages with [npm provenance](https://docs.npmjs.com/generating-provenance-statements) enabled

- Updated dependencies [[`17efc15`](https://github.com/luxass/lesetid/commit/17efc15b29efe10805802e05005bc33bf2e38947)]:
  - lesetid@1.0.1
