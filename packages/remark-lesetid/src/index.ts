import type { Estimation } from "lesetid";
import type { Root } from "mdast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

import type { RemarkReadingTimeOptions } from "./remark-reading-time";
import { estimateRemarkReadingTime } from "./remark-reading-time";

export type { Estimation };

export interface Options extends RemarkReadingTimeOptions {
  dataKey?: string;
}

const remarkLesetid: Plugin<Options[], Root> = (options) => {
  const { dataKey = "estimation", ...estimateOptions } = options ?? {};
  if (dataKey === "") {
    throw new Error("Missing dataKey");
  }

  return (tree, file) => {
    let textOnPage = "";
    visit(tree, "text", (node) => {
      textOnPage += node.value;
    });

    const estimation = estimateRemarkReadingTime(tree, textOnPage, estimateOptions);
    // if matter is defined in data, the frontmatter
    // parser is vfile-matter.
    if ("matter" in file.data && file.data.matter) {
      file.data.matter[dataKey] ||= estimation;
      return;
    }

    file.data[dataKey] ||= estimation;
  };
};

export default remarkLesetid;

declare module "vfile" {
  interface DataMap {
    matter?: {
      [key: string]: unknown;
      estimation?: Estimation;
    };

    estimation?: Estimation;
  }
}
