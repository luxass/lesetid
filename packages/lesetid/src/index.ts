import { estimateImageReadingSeconds } from "./image-reading-time";
import { formatLocalizedReadingTime } from "./reading-time-locales";
import type {
  CountResult,
  Estimation,
  EstimationWithBreakdown,
  Options,
  ReadingTimeBreakdown,
  WordFN,
} from "./types";
import { CJK_CODE_RANGES, isAnsi, isCJK, isPunctuation, PUNCTATION_CODE_RANGES } from "./utils";

export { CJK_CODE_RANGES, isAnsi, isCJK, isPunctuation, PUNCTATION_CODE_RANGES };

export type {
  CountResult,
  Estimation,
  EstimationWithBreakdown,
  Options,
  ReadingTimeBreakdown,
  WordFN,
};

export const DEFAULT_OPTIONS = {
  wordsPerMinute: 200,
  charsPerMinute: 500,
  isWord: isAnsi,
} satisfies Options;

/**
 * Counts the number of words and characters in the given text.
 *
 * @param {string?} text - the text to count words and characters in.
 * @param {Options} [options] - the options to use.
 * @returns {CountResult} the result of words and characters.
 */
export function count(text?: string, options: Options = DEFAULT_OPTIONS): CountResult {
  if (!text) {
    return { words: 0, chars: 0 };
  }

  let words = 0;
  let chars = 0;
  let start = 0;
  let end = text.length - 1;

  while (!isPunctuationOrWord(text[start], options.isWord || isAnsi)) {
    start++;
  }

  while (!isPunctuationOrWord(text[end], options.isWord || isAnsi)) {
    end--;
  }

  const normalizedText = `${text}\n`;

  for (let i = start; i <= end; i++) {
    const char = normalizedText[i];
    let nextChar = normalizedText[i + 1];

    if (isCJK(char)) {
      chars++;

      while (i <= end && !isPunctuationOrWord(nextChar, options.isWord || isAnsi)) {
        i++;
        nextChar = normalizedText[i + 1];
      }
    } else if (
      isPunctuationOrWord(char, options.isWord || isAnsi) &&
      (!isPunctuationOrWord(nextChar, options.isWord || isAnsi) || isCJK(nextChar))
    ) {
      words++;
    }
  }

  return { words, chars };
}

function isPunctuationOrWord(char: string = "", isWordFn: WordFN): boolean {
  return !char || !(isPunctuation(char) || isWordFn(char));
}

/**
 * Estimate reading time for text and an optional number of images.
 *
 * @param {string} text - the text to estimate.
 * @param {Options} [options] - the options to use.
 * @returns {Estimation} the estimation result.
 */
export function estimate(
  text: string | undefined,
  options: Options & { includeBreakdown: true },
): EstimationWithBreakdown;
export function estimate(text?: string, options?: Options): Estimation;
export function estimate(text?: string, options: Options = DEFAULT_OPTIONS): Estimation {
  const { words, chars } = count(text, options);
  const {
    wordsPerMinute = 200,
    charsPerMinute = 500,
    formatReadingTime,
    locale,
    imageCount = 0,
    includeBreakdown = false,
  } = options;
  const textMinutes =
    (text?.length ?? 0) === 0 ? 0 : chars / charsPerMinute + words / wordsPerMinute;
  const imageSeconds = estimateImageReadingSeconds(imageCount);
  const textTime = Math.round(textMinutes * 60 * 1000);
  const imageTime = imageSeconds * 1000;
  const time = textTime + imageTime;
  const totalMinutes = textMinutes + imageSeconds / 60;
  const minutes = Math.ceil(Number(totalMinutes.toFixed(2)));
  const estimation: Omit<Estimation, "text"> = { minutes, time, words, chars };
  if (includeBreakdown) {
    estimation.breakdown = { textTime, imageTime, imageCount };
  }

  return {
    ...estimation,
    text: formatReadingTime?.(estimation) ?? formatLocalizedReadingTime(minutes, locale),
  };
}
