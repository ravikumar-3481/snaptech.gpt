import { Link } from "@tanstack/react-router";

import { SITE_NAME, getSocialLink } from "@/config/site";
import { SocialIcon } from "./social-icon";

export function BrandName() {
  const dot = SITE_NAME.lastIndexOf(".");
  const head = dot > 0 ? SITE_NAME.slice(0, dot) : SITE_NAME;
  const tail = dot > 0 ? SITE_NAME.slice(dot) : "";
  return (
    <span className="font-display text-2xl italic leading-none tracking-tight">
      {head}
      {tail && <span className="marker px-0.5">{tail}</span>}
    </span>
  );
}

export function SiteHeader() {
  const instagram = getSocialLink("instagram");
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="min-w-0 truncate rounded-md py-1 text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          aria-label={`${SITE_NAME} home`}
        >
          <BrandName />
        </Link>
        {instagram && (
          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold btn-green hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <SocialIcon name="instagram" className="size-4" />
            Follow
          </a>
        )}
      </div>
    </header>
  );
}
