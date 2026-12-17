/** Turning Google Sheet rows into the resource cards the site shows. */

export type Resource = {
  title: string;
  slug: string;
  coverImage: string;
  resourceLink: string;
  message: string;
  /** The date as written in the sheet ("" when missing). */
  date: string;
  /** The date as a timestamp, or null when missing or unreadable. */
  timestamp: number | null;
  reelUrl: string;
};

export type RawRow = Record<string, string>;

export const DEFAULT_MESSAGE = "Thanks for stopping by! Hope this helps. 💛";
export const DEFAULT_TITLE = "Untitled resource";

/** Parses CSV text (quoted cells, commas and line breaks inside quotes). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  const input = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (inQuotes) {
      if (char === '"') {
        if (input[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/** First CSV row is the header; column names are matched loosely ("Cover Image" = cover_image). */
export function csvToRows(text: string): RawRow[] {
  const [header, ...body] = parseCsv(text);
  if (!header) return [];
  const keys = header.map((h) =>
    h
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, "_"),
  );
  return body.map((cells) => {
    const record: RawRow = {};
    keys.forEach((key, index) => {
      if (key) record[key] = (cells[index] ?? "").trim();
    });
    return record;
  });
}

/** Makes any text safe to use in a URL: "AI Tools — Reel #1" becomes "ai-tools-reel-1". */
export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

/** Keeps only real web links; anything else becomes "". */
export function safeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  // Images hosted on this site itself.
  if (/^\/[^/\\]/.test(trimmed)) return trimmed;
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    if (!url.hostname.includes(".")) return "";
    return url.toString();
  } catch {
    return "";
  }
}

/** Reads 2026-12-17, 17/12/2026, 17-12-2026 and most written dates. */
export function parseDate(value: string): number | null {
  const text = value.trim();
  if (!text) return null;
  const dayFirst = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(text);
  if (dayFirst) {
    let day = Number(dayFirst[1]);
    let month = Number(dayFirst[2]);
    const year = Number(dayFirst[3]);
    if (month > 12 && day <= 12) [day, month] = [month, day];
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return Date.UTC(year, month - 1, day);
  }
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? null : parsed;
}

/**
 * Sheet rows → resources: fills defaults, makes every slug URL-safe and unique,
 * and sorts newest first (rows without a date keep their sheet order, after dated ones).
 */
export function buildResources(rows: RawRow[]): Resource[] {
  const used = new Set<string>();
  const resources: Resource[] = [];

  for (const row of rows) {
    const rawTitle = row["title"] ?? "";
    const rawSlug = row["slug"] ?? "";
    if (!rawTitle && !rawSlug && !(row["resource_link"] ?? "")) continue;

    const title = rawTitle || DEFAULT_TITLE;
    const base = slugify(rawSlug) || slugify(title) || "resource";
    let slug = base;
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
    used.add(slug);

    const date = row["date"] ?? "";
    resources.push({
      title,
      slug,
      coverImage: safeUrl(row["cover_image"] ?? ""),
      resourceLink: safeUrl(row["resource_link"] ?? ""),
      message: row["message"] || DEFAULT_MESSAGE,
      date,
      timestamp: parseDate(date),
      reelUrl: safeUrl(row["reel_url"] ?? ""),
    });
  }

  return resources
    .map((resource, index) => ({ resource, index }))
    .sort((a, b) => {
      const at = a.resource.timestamp;
      const bt = b.resource.timestamp;
      if (at !== null && bt !== null && at !== bt) return bt - at;
      if (at !== null && bt === null) return -1;
      if (at === null && bt !== null) return 1;
      return a.index - b.index;
    })
    .map(({ resource }) => resource);
}

/** Accepts a published-CSV link or a normal share link and returns the CSV address. */
export function toCsvUrl(sheetUrl: string): string {
  const url = sheetUrl.trim();
  if (!url) return "";
  if (!/^https:\/\//i.test(url)) return "";
  if (/[?&](output|format)=csv/i.test(url)) return url;
  const gid = /[?#&]gid=(\d+)/.exec(url)?.[1];
  const published = /\/spreadsheets\/d\/e\/([^/?#]+)/.exec(url)?.[1];
  if (published) {
    return `https://docs.google.com/spreadsheets/d/e/${published}/pub?output=csv${gid ? `&gid=${gid}` : ""}`;
  }
  const id = /\/spreadsheets\/d\/([^/?#]+)/.exec(url)?.[1];
  if (id) {
    return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv${gid ? `&gid=${gid}` : ""}`;
  }
  return url;
}

/**
 * Search by title keywords and date. Every word typed must appear in the title or the date;
 * dates match as "15 Dec 2026", "December", "2026-12-15" or "15/12/2026".
 */
export function searchResources(resources: Resource[], query: string): Resource[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return resources;
  return resources.filter((resource) => {
    const parts = [resource.title, resource.date];
    if (resource.timestamp !== null) {
      const d = new Date(resource.timestamp);
      const dd = String(d.getUTCDate()).padStart(2, "0");
      const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
      const yyyy = d.getUTCFullYear();
      parts.push(
        formatDate(resource.timestamp),
        new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(d),
        `${yyyy}-${mm}-${dd}`,
        `${dd}/${mm}/${yyyy}`,
        `${dd}-${mm}-${yyyy}`,
      );
    }
    const haystack = parts.join(" ").toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

export function formatDate(timestamp: number | null): string {
  if (timestamp === null) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);
}
