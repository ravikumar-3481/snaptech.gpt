import { createServerFn } from "@tanstack/react-start";

import { GOOGLE_SHEET_URL } from "@/config/site";
import { buildResources, csvToRows, toCsvUrl, type Resource } from "./resources";
import { SAMPLE_ROWS } from "./sample-resources";

export type ResourcesResult = {
  resources: Resource[];
  /** "sample" until a Google Sheet link is set in src/config/site.ts. */
  source: "sample" | "sheet";
  /** True when the sheet could not be read. */
  failed: boolean;
};

export const getResources = createServerFn({ method: "GET" }).handler(
  async (): Promise<ResourcesResult> => {
    const csvUrl = toCsvUrl(GOOGLE_SHEET_URL);
    if (!csvUrl) {
      return { resources: buildResources(SAMPLE_ROWS), source: "sample", failed: false };
    }

    try {
      const response = await fetch(csvUrl, { headers: { accept: "text/csv" } });
      if (!response.ok) {
        throw new Error(`Google Sheet request failed [${response.status}]`);
      }
      const text = await response.text();
      if (/^\s*<(!doctype|html)/i.test(text)) {
        throw new Error("Google Sheet returned a web page, not CSV: the sheet is not public");
      }
      return { resources: buildResources(csvToRows(text)), source: "sheet", failed: false };
    } catch (error) {
      console.error("Could not load the Google Sheet:", error);
      return { resources: [], source: "sheet", failed: true };
    }
  },
);
