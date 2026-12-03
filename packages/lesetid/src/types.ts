export interface Options {
  /**
   * The average number of words per minute.
   * @default 200
   */
  wordsPerMinute?: number;

  /**
   * The average number of characters per minute.
   * @default 500
   */
  charsPerMinute?: number;

  /**
   * The number of images to include in `estimate()`. Must be a non-negative safe integer.
   * @default 0
   */
  imageCount?: number;

  /**
   * A function that determines if a character is a word.
   */
  isWord?: WordFN;

  /**
   * Formats the reading time label from the numeric estimate, even for empty text.
   * Takes precedence over `locale`.
   */
  formatReadingTime?: (estimation: Readonly<Omit<Estimation, "text">>) => string;

  /**
   * Language tag for the built-in reading time label, such as "da-DK".
   * Missing, unsupported, or invalid tags keep the default English label.
   */
  locale?: string;
}

export interface CountResult {
  words: number;
  chars: number;
}

export interface Estimation {
  /**
   * The displayed reading time in whole minutes, including any image time.
   */
  minutes: number;

  /**
   * The estimated reading time in milliseconds, including any image time.
   */
  time: number;

  /**
   * The amount of words in the text.
   */
  words: number;

  /**
   * The amount of characters in the text.
   */
  chars: number;

  /**
   * The formatted estimated time to read the text.
   * @example "1 min read"
   */
  text: string;
}

export type WordFN = (char?: string) => boolean;
