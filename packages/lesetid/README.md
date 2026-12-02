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

Pass `formatReadingTime` to set the `text` field of the estimate. The function receives `minutes`, `time` in milliseconds, `words`, and `chars`. Those numbers stay the same.

```ts
import { estimate } from "lesetid";

const frenchNumber = new Intl.NumberFormat("fr");
const { text } = estimate("Bonjour tout le monde !", {
  formatReadingTime: ({ minutes }) => `${frenchNumber.format(minutes)} min de lecture`,
});
// text: "1 min de lecture"
```

The function also runs for empty input. If you omit it, the label keeps the English format, such as `"1 min read"`.

The Remark and Sätteri plugins accept the same option. If you configure the main `remark-lesetid` entry point, also pass `dataKey: "estimation"`. The stream returns only counts, so it does not format a label.

## 🙌 Acknowledgements

I would like to thank [ngryman](https://github.com/ngryman) for his work on [reading-time](https://github.com/ngryman/reading-time) which inspired me to create this package.

## 📄 License

Published under [MIT License](./LICENSE).
