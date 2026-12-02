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

Both options also apply to empty input. The Remark and Sätteri plugins accept both options. If you configure the main `remark-lesetid` entry point, also pass `dataKey: "estimation"`. The stream returns only counts, so it does not format a label.

## 🙌 Acknowledgements

I would like to thank [ngryman](https://github.com/ngryman) for his work on [reading-time](https://github.com/ngryman/reading-time) which inspired me to create this package.

## 📄 License

Published under [MIT License](./LICENSE).
