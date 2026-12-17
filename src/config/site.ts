/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the only file you need to edit to set the site up.
 * ─────────────────────────────────────────────────────────────
 */

/** Brand name shown in the header, footer and browser tab. */
export const SITE_NAME = "snaptech.gpt";

/** One-line description used for search engines and link previews. */
export const SITE_DESCRIPTION =
  "Saw one of my reels? Grab the exact links and resources I talked about, all in one place.";

/**
 * Your Google Sheet ID — the long code between "/d/" and "/edit" in the sheet's link.
 * The sheet must be shared as "Anyone with the link can view".
 * Leave it empty ("") to show the built-in sample cards.
 */
export const GOOGLE_SHEET_ID = "19406D7elrOXGvgrLOWdhw6QjXNBiaxXs6Dn8NVYwY0c";

/** Sheet link built from the ID above (you can also paste a "Publish to web → CSV" link here instead). */
export const GOOGLE_SHEET_URL: string = GOOGLE_SHEET_ID
  ? `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/edit`
  : "";

/** Picture shown when a link to the site is shared (WhatsApp, Instagram DMs, X…). 1200×630, in /public. */
export const SHARE_IMAGE_PATH = "/og-image.jpg";

/**
 * All social profiles live in this one dictionary.
 * Leave a url empty ("") to hide that profile everywhere on the site.
 */
const SOCIAL_PROFILES = {
  instagram: {
    label: "Instagram",
    handle: "@snaptech.gpt",
    url: "https://www.instagram.com/snaptech.gpt",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "",
    url: "",
  },
  portfolio: {
    label: "Portfolio",
    handle: "profileravi.vercel.app",
    url: "https://profileravi.vercel.app/",
  },
} as const;

export type SocialKey = keyof typeof SOCIAL_PROFILES;

export type SocialLink = {
  key: SocialKey;
  label: string;
  handle: string;
  url: string;
};

/** Every social profile that has a link filled in, in display order. */
export function getSocialLinks(): SocialLink[] {
  return (Object.keys(SOCIAL_PROFILES) as SocialKey[])
    .map((key) => ({ key, ...SOCIAL_PROFILES[key] }))
    .filter((link) => link.url.trim() !== "");
}

/** One social profile by name, or null when its link is not filled in. */
export function getSocialLink(key: SocialKey): SocialLink | null {
  return getSocialLinks().find((link) => link.key === key) ?? null;
}

/** INSTAGRAM_PROFILE_URL — read from the dictionary above. */
export const INSTAGRAM_PROFILE_URL: string = SOCIAL_PROFILES.instagram.url;
