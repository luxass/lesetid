const englishReadingTimeLabel = (minutes: string) => `${minutes} min read`;
const norwegianReadingTimeLabel = (minutes: string) => `${minutes} min lesetid`;

const readingTimeLabels = new Map<string, (minutes: string) => string>([
  ["da", (minutes) => `${minutes} min. læsetid`],
  ["de", (minutes) => `${minutes} Min. Lesezeit`],
  ["en", englishReadingTimeLabel],
  ["es", (minutes) => `${minutes} min de lectura`],
  ["fi", (minutes) => `Lukuaika: ${minutes} min`],
  ["fr", (minutes) => `${minutes} min de lecture`],
  ["nb", norwegianReadingTimeLabel],
  ["nn", norwegianReadingTimeLabel],
  ["no", norwegianReadingTimeLabel],
  ["sv", (minutes) => `${minutes} min lästid`],
]);

function parseReadingTimeLocale(locale?: string): Intl.Locale | undefined {
  if (locale === undefined) {
    return undefined;
  }

  try {
    return new Intl.Locale(locale);
  } catch (error) {
    if (error instanceof RangeError) {
      return undefined;
    }
    throw error;
  }
}

/** Formats the reading time label, with an English fallback for unsupported locales. */
export function formatLocalizedReadingTime(minutes: number, locale?: string): string {
  const readingTimeLocale = parseReadingTimeLocale(locale);
  const language = readingTimeLocale?.language;
  const formatLabel = language === undefined ? undefined : readingTimeLabels.get(language);

  if (readingTimeLocale === undefined || formatLabel === undefined) {
    return englishReadingTimeLabel(String(minutes));
  }

  return formatLabel(new Intl.NumberFormat(readingTimeLocale).format(minutes));
}
