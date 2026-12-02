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
   * Adds text time, image time, and the number of images to the estimate.
   * @default false
   */
  includeBreakdown?: boolean;

  /**
   * Returns true for characters that separate words. Defaults to spaces, tabs, LF, and CR.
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

  /** Available when `includeBreakdown` is true. */
  breakdown?: ReadingTimeBreakdown;
}

/** Separates reading time for text from viewing time for images. */
export interface ReadingTimeBreakdown {
  /** The time spent reading the text, in milliseconds. */
  readonly textTime: number;
  /** The time spent looking at images, in milliseconds. */
  readonly imageTime: number;
  /** The number of images included in the estimate. */
  readonly imageCount: number;
}

/** An estimate that includes the text and image time breakdown. */
export interface EstimationWithBreakdown extends Estimation {
  breakdown: ReadingTimeBreakdown;
}

export type WordFN = (char?: string) => boolean;
