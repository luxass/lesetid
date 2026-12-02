/** Estimates viewing time in seconds for a non-negative, whole image count. */
export function estimateImageReadingSeconds(imageCount: number): number {
  if (!Number.isSafeInteger(imageCount) || imageCount < 0) {
    throw new RangeError("imageCount must be a non-negative safe integer");
  }

  const firstTenImages = Math.min(imageCount, 10);
  let seconds = (imageCount - firstTenImages) * 3;
  for (let index = 0; index < firstTenImages; index++) {
    seconds += 12 - index;
  }
  return seconds;
}
