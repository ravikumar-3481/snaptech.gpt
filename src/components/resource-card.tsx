import { Link } from "@tanstack/react-router";

import { formatDate, type Resource } from "@/lib/resources";
import { Cover } from "./cover";

export function ResourceCard({ resource, priority }: { resource: Resource; priority: boolean }) {
  const date = formatDate(resource.timestamp);
  return (
    <Link
      to="/$slug"
      params={{ slug: resource.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <Cover
        src={resource.coverImage}
        title={resource.title}
        priority={priority}
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold leading-snug text-card-foreground">{resource.title}</h3>
        <div className="mt-auto flex items-center justify-between gap-3 text-sm">
          <span className="text-muted-foreground">{date}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold btn-green group-hover:bg-transparent">
            Get the link
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
