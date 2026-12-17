import { queryOptions } from "@tanstack/react-query";

import { getRequestOrigin } from "./origin.functions";
import { getResources } from "./resources.functions";

/** Sheet edits show up on the site within about a minute. */
export const resourcesQueryOptions = queryOptions({
  queryKey: ["resources"],
  queryFn: () => getResources(),
  staleTime: 60_000,
});

/** The site's address, used for absolute share-preview URLs. Never changes while the page is open. */
export const originQueryOptions = queryOptions({
  queryKey: ["origin"],
  queryFn: () => getRequestOrigin(),
  staleTime: Infinity,
});
