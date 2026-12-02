import type { Estimation } from "lesetid";
import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import type { Plugin } from "unified";

import type { RemarkReadingTimeOptions } from "./remark-reading-time";
import { estimateRemarkReadingTime } from "./remark-reading-time";

export type { Estimation, RemarkReadingTimeOptions as Options };

const remarkLesetid: Plugin<RemarkReadingTimeOptions[], Root> = (options) => {
  return (tree, file) => {
    const textOnPage = toString(tree);
    const estimation = estimateRemarkReadingTime(tree, textOnPage, options);
    if (!file.data.astro) throw new Error("Missing astro data");
    file.data.astro.frontmatter ||= {};

    file.data.astro.frontmatter.estimation = estimation;
  };
};

export default remarkLesetid;

declare module "vfile" {
  interface DataMap {
    astro: {
      frontmatter?: {
        estimation?: Estimation;
      };
    };
  }
}
