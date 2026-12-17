import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { Cover } from "@/components/cover";
import { FriendlyError, FriendlyNotFound, LoadingResources } from "@/components/page-states";
import { SocialIcon } from "@/components/social-icon";
import { SHARE_IMAGE_PATH, SITE_NAME, getSocialLink } from "@/config/site";
import { formatDate } from "@/lib/resources";
import { originQueryOptions, resourcesQueryOptions } from "@/lib/resources.queries";

export const Route = createFileRoute("/$slug")({
  loader: async ({ context, params }) => {
    const [{ resources }, origin] = await Promise.all([
      context.queryClient.ensureQueryData(resourcesQueryOptions),
      context.queryClient.ensureQueryData(originQueryOptions),
    ]);
    const resource = resources.find((item) => item.slug === params.slug.toLowerCase());
    if (!resource) throw notFound();
    return {
      slug: resource.slug,
      title: resource.title,
      message: resource.message,
      coverImage: resource.coverImage,
      origin,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Link not found — ${SITE_NAME}` },
          { name: "description", content: "This resource link could not be found." },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { origin, slug, message, coverImage } = loaderData;
    const title = `${loaderData.title} — ${SITE_NAME}`;
    // The card's own cover when it has a full web address, otherwise the site's share picture.
    const ownCover = coverImage.startsWith("https://");
    const image = ownCover ? coverImage : origin ? `${origin}${SHARE_IMAGE_PATH}` : "";
    return {
      meta: [
        { title },
        { name: "description", content: message },
        { property: "og:title", content: title },
        { property: "og:description", content: message },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${origin}/${slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: message },
        ...(image
          ? [
              { property: "og:image", content: image },
              { property: "og:image:alt", content: loaderData.title },
              { name: "twitter:image", content: image },
              ...(ownCover
                ? []
                : [
                    { property: "og:image:width", content: "1200" },
                    { property: "og:image:height", content: "630" },
                  ]),
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `/${slug}` }],
    };
  },
  component: ResourcePage,
  pendingComponent: LoadingResources,
  errorComponent: FriendlyError,
  notFoundComponent: FriendlyNotFound,
});

const buttonBase =
  "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold btn-green hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function ResourcePage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(resourcesQueryOptions);
  const resource = data.resources.find((item) => item.slug === slug.toLowerCase());
  if (!resource) throw notFound();

  const instagram = getSocialLink("instagram");
  const date = formatDate(resource.timestamp);

  return (
    <article className="mx-auto max-w-md px-4 py-8 sm:px-6 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <span aria-hidden="true">←</span> Back to all links
      </Link>

      <Cover
        src={resource.coverImage}
        title={resource.title}
        priority
        sizes="(min-width: 640px) 400px, 100vw"
        className="mt-5 rounded-3xl border border-border shadow-lift"
      />

      <div className="mt-7 text-center">
        {date && <p className="text-sm text-muted-foreground">{date}</p>}
        <h1 className="mt-2 font-display text-4xl italic leading-tight text-foreground sm:text-5xl">
          {resource.title}
        </h1>
        <p className="mt-4 whitespace-pre-line text-lg text-muted-foreground">{resource.message}</p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        {resource.resourceLink ? (
          <a
            href={resource.resourceLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} text-lg`}
          >
            Get the resource <span aria-hidden="true">→</span>
          </a>
        ) : (
          <p className="rounded-full border border-dashed border-border px-6 py-4 text-center text-muted-foreground">
            The link is coming soon. Check back shortly!
          </p>
        )}

        {instagram && (
          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonBase}
          >
            <SocialIcon name="instagram" className="size-5" />
            Follow me on Instagram
          </a>
        )}

        {resource.reelUrl && (
          <a
            href={resource.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 rounded-md text-center text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Watch the reel again
          </a>
        )}
      </div>
    </article>
  );
}
