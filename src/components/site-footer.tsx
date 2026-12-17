import { SITE_NAME, getSocialLinks } from "@/config/site";
import { SocialIcon } from "./social-icon";

export function SiteFooter() {
  const links = getSocialLinks();
  return (
    <footer className="mt-16 border-t border-border/70">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 py-10 text-center sm:px-6">
        <p className="font-display text-2xl italic text-foreground">
          Made with care for the <span className="marker px-1">reel fam</span>
        </p>
        {links.length > 0 && (
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold btn-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <SocialIcon name={link.key} className="size-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="text-sm text-muted-foreground">© {SITE_NAME}</p>
      </div>
    </footer>
  );
}
