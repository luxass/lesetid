# satteri-lesetid

## 0.2.0

### Minor Changes

- [#369](https://github.com/luxass/lesetid/pull/369) [`cc1ba63`](https://github.com/luxass/lesetid/commit/cc1ba63c631c7f7d6cbd5e27b180eb08471e7114) Thanks [@luxass-devbox](https://github.com/apps/luxass-devbox)! - Add opt-in image viewing time to the core estimate and automatic Markdown image counting to the Remark and Sätteri plugins.

### Patch Changes

- Updated dependencies [[`5da49b0`](https://github.com/luxass/lesetid/commit/5da49b06bc46e6abd131f5d39a0a42c4cf5d4026), [`c27f51e`](https://github.com/luxass/lesetid/commit/c27f51ea0a24eeb29a1b2bef0c95829b6ae32c3e), [`c27f51e`](https://github.com/luxass/lesetid/commit/c27f51ea0a24eeb29a1b2bef0c95829b6ae32c3e), [`cc1ba63`](https://github.com/luxass/lesetid/commit/cc1ba63c631c7f7d6cbd5e27b180eb08471e7114), [`6cb21b2`](https://github.com/luxass/lesetid/commit/6cb21b27a3404130296492678c6999973fc674fc)]:
  - lesetid@3.1.0

## 0.1.1

### Patch Changes

- [#354](https://github.com/luxass/lesetid/pull/354) [`3e32ee0`](https://github.com/luxass/lesetid/commit/3e32ee0b47d04628ec848241c644240beb8b3b86) Thanks [@luxass](https://github.com/luxass)! - Include the built files. The 0.1.0 tarball has no `dist` folder, so the package cannot be imported.

- Updated dependencies [[`5f8cf1f`](https://github.com/luxass/lesetid/commit/5f8cf1fc93a1b1ad57b39ffae25a497c4da78ebc)]:
  - lesetid@3.0.0

## 0.1.0

### Minor Changes

- Add a Sätteri plugin that estimates the reading time of each Markdown file. When Astro renders the file, the estimation goes into the page frontmatter. Otherwise it goes into the `data` of the compile result.
