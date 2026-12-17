import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

import { FriendlyError, FriendlyNotFound, LoadingResources } from "@/components/page-states";
import { ResourceCard } from "@/components/resource-card";
import { SHARE_IMAGE_PATH, SITE_DESCRIPTION, SITE_NAME } from "@/config/site";
import { searchResources } from "@/lib/resources";
import { originQueryOptions, resourcesQueryOptions } from "@/lib/resources.queries";

const title = `${SITE_NAME} — links & resources from my reels`;

const homeSearchSchema = z.object({ q: z.string().optional().catch(undefined) });

export const Route = createFileRoute("/")({
  validateSearch: homeSearchSchema,
  loader: async ({ context }) => {
    const [, origin] = await Promise.all([
      context.queryClient.ensureQueryData(resourcesQueryOptions),
      context.queryClient.ensureQueryData(originQueryOptions),
    ]);
    return { origin };
  },
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const image = origin ? `${origin}${SHARE_IMAGE_PATH}` : "";
    return {
      meta: [
        { title },
        { name: "description", content: SITE_DESCRIPTION },
        { property: "og:title", content: title },
        { property: "og:description", content: SITE_DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: origin ? `${origin}/` : "/" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: SITE_DESCRIPTION },
        ...(image
          ? [
              { property: "og:image", content: image },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { property: "og:image:alt", content: `${SITE_NAME} — grab the links from my reels` },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: "/" }],
    };
  },
  component: Home,
  pendingComponent: LoadingResources,
  errorComponent: FriendlyError,
  notFoundComponent: FriendlyNotFound,
});

function Home() {
  const { data } = useSuspenseQuery(resourcesQueryOptions);
  const { resources, failed } = data;
  const count = resources.length;

  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q ?? "");
  const results = searchResources(resources, query);

  const updateQuery = (value: string) => {
    setQuery(value);
    const trimmed = value.trim();
    void navigate({
      to: ".",
      search: trimmed ? { q: trimmed } : {},
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="py-12 text-center sm:py-16">
        <h1 className="font-display text-5xl italic leading-[1.05] tracking-tight text-foreground sm:text-7xl">
          Hey! <span className="marker px-2">Glad you're here</span> 👋
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          Saw one of my reels? Grab the exact links and resources below. Just tap the card that
          matches the reel.
        </p>
      </section>

      <section aria-labelledby="resources-heading" className="pb-4">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="resources-heading" className="font-display text-3xl italic text-foreground">
            Get the links
          </h2>
          {count > 0 && (
            <p className="shrink-0 text-sm text-muted-foreground">
              {count} {count === 1 ? "resource" : "resources"} · newest first
            </p>
          )}
        </div>

        {count > 0 && (
          <div className="mb-6">
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                aria-label="Search resources by title or date"
                placeholder="Search by title or date, e.g. python or Dec 2026"
                className="w-full rounded-full border-2 border-border bg-card py-3.5 pl-12 pr-5 text-base text-foreground shadow-soft transition-colors placeholder:text-muted-foreground hover:border-lime focus:border-lime focus-visible:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              />
            </div>
            {query.trim() !== "" && (
              <p role="status" className="mt-2 px-1 text-sm text-muted-foreground">
                {results.length} of {count} {count === 1 ? "resource" : "resources"} match
              </p>
            )}
          </div>
        )}

        {count === 0 ? (
          <div className="rounded-3xl border border-border bg-card px-6 py-16 text-center shadow-soft">
            <p className="font-display text-3xl italic text-foreground">
              {failed ? "The links are taking a nap" : "No links yet"}
            </p>
            <p className="mt-2 text-muted-foreground">
              {failed
                ? "I couldn't load the resources right now. Please try again in a minute!"
                : "Check back soon! New resources land here right after each reel."}
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-soft">
            <p className="font-display text-3xl italic text-foreground">Nothing matches that</p>
            <p className="mt-2 text-muted-foreground">
              Try a different word from the reel title, or a date like "Dec 2026".
            </p>
            <button
              type="button"
              onClick={() => updateQuery("")}
              className="mt-6 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold btn-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Show all links
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((resource, index) => (
              <li key={resource.slug}>
                <ResourceCard resource={resource} priority={index === 0} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
