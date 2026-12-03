# 📖 remark-lesetid

```sh
npm install remark-lesetid
```

## 📚 Usage

```ts
import remarkLesetid from "remark-lesetid";
```

The plugin accepts the [lesetid options](https://github.com/luxass/lesetid/tree/main/packages/lesetid), such as `wordsPerMinute` and `locale`, and:

| Option          | Default        | Description                                                       |
| --------------- | -------------- | ----------------------------------------------------------------- |
| `dataKey`       | `"estimation"` | The key in `file.data` that receives the estimation.              |
| `includeImages` | `false`        | Add viewing time for Markdown images, including image references. |

### Include image viewing time

Pass `includeImages: true` to add viewing time for Markdown images. The default is off. This works with inline and reference-style images, including repeated uses of the same image. It does not count raw HTML or JSX images.

```ts
import { remark } from "remark";
import remarkLesetid from "remark-lesetid";

const file = await remark().use(remarkLesetid, { includeImages: true }).process("![](/photo.png)");

console.log(file.data.estimation?.time); // 12_000 ms
```

The `remark-lesetid/astro` adapter accepts the same option. Pass `[remarkLesetid, { includeImages: true }]` as a plugin entry in the configuration below.

### Astro

Astro 7 renders Markdown with Sätteri by default. For the default processor, use [`satteri-lesetid`](https://github.com/luxass/lesetid/tree/main/packages/satteri-lesetid).

To keep the remark pipeline, install `@astrojs/markdown-remark` and pass the `astro` export to its `unified()` processor:

```ts
import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import remarkLesetid from "remark-lesetid/astro";

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: unified({
      remarkPlugins: [remarkLesetid],
    }),
  },
});
```

## 📄 License

Published under [MIT License](./LICENSE).
