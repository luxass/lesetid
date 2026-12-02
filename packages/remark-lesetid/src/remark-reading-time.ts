import type { Estimation, Options as LesetidOptions } from "lesetid";
import { estimate } from "lesetid";
import type { Root } from "mdast";
import { visit } from "unist-util-visit";

/** Reading time settings for Markdown parsed by Remark. */
export interface RemarkReadingTimeOptions extends Omit<LesetidOptions, "imageCount"> {
  /**
   * Adds viewing time for Markdown images, including image references.
   * @default false
   */
  includeImages?: boolean;
}

/** Estimates reading time without changing how the adapter extracts the text. */
export function estimateRemarkReadingTime(
  tree: Root,
  text: string,
  { includeImages = false, ...estimateOptions }: RemarkReadingTimeOptions = {},
): Estimation {
  let imageCount = 0;
  if (includeImages) {
    visit(tree, ["image", "imageReference"], () => {
      imageCount++;
    });
  }
  return estimate(text, { ...estimateOptions, imageCount });
}
