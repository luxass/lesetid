# 📖 lesetid

`/leːsətiːd/`, Norwegian: "lesetid"

## ✨ Features

- ESM Support
- Tree Shakeable
- Using `CPM` (Characters Per Minute) to estimate for CJK languages
- Streaming support
- Implements [Medium's reading time algorithm](https://help.medium.com/hc/en-us/articles/214991667-Read-time).

## 📦 Installation

```sh
npm install lesetid
```

## 📚 Usage

```ts
import { estimate } from "lesetid";

const { minutes, rawMinutes, words } = estimate("Hello World!");
```

or you can use the streaming approach

```ts
import { Readable } from "node:stream";

import { createReadingTimeStream } from "lesetid/stream";

const readingTimeStream = await fetch("https://next.luxass.dev/projects/eslint-config/raw")
  .then((res) =>
    Readable.from(res.body, {
      encoding: "utf-8",
    }),
  )
  .then((body) => body.pipe(createReadingTimeStream()));

readingTimeStream.on("data", (data) => {
  console.info(data);
});
```

### Localize the reading time label

Pass `locale` to translate the reading time label in the `text` field. The locale changes the label and its number format, but not the estimate.

```ts
import { estimate } from "lesetid";

estimate("Hej verden!", { locale: "da-DK" }).text; // "1 min. læsetid"
```

The built-in labels are Danish (`da`), English (`en`), Finnish (`fi`), French (`fr`), German (`de`), Norwegian Bokmål (`nb` or `no`), Norwegian Nynorsk (`nn`), Spanish (`es`), and Swedish (`sv`). A regional tag such as `fr-CA` uses the French label with Canadian French number formatting. If you omit the locale or pass one that we do not support, the label keeps the English format, such as `"1 min read"`.

Pass `formatReadingTime` to supply your own label. This function takes precedence over `locale`. It receives `minutes`, `time` in milliseconds, `words`, and `chars`.

```ts
import { estimate } from "lesetid";

const frenchNumber = new Intl.NumberFormat("fr");
const { text } = estimate("Bonjour tout le monde !", {
  formatReadingTime: ({ minutes }) => `${frenchNumber.format(minutes)} min de lecture`,
});
// text: "1 min de lecture"
```

Both options also apply to empty input. The Remark and Sätteri plugins accept both options. The stream returns only counts, so it does not format a label.

### Include image viewing time

Pass `imageCount` if you know how many images the reader will see. The first image adds 12 seconds, the second adds 11, and so on. The tenth image and every image after it add 3 seconds each.

```ts
estimate("Hello world!", { imageCount: 2 }).time; // 23_600 ms
```

The example adds 23 seconds for two images to 600 milliseconds for two words. Images affect the time and its label, but not the word or character count. With no text, the estimate can still include image time. Omit `imageCount` or set it to zero for a text-only estimate. Use a non-negative safe integer for `imageCount`.

The core package does not look for images in the text. If you use the Remark or Sätteri plugin, pass `includeImages: true` to count Markdown images automatically.

## 🙌 Acknowledgements

I would like to thank [ngryman](https://github.com/ngryman) for his work on [reading-time](https://github.com/ngryman/reading-time) which inspired me to create this package.

## 📄 License

Published under [MIT License](./LICENSE).
