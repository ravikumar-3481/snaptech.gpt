import { describe, expect, it } from "vitest";

import { getSocialLinks } from "@/config/site";
import {
  DEFAULT_MESSAGE,
  buildResources,
  csvToRows,
  searchResources,
  slugify,
  toCsvUrl,
} from "@/lib/resources";

describe("sheet rows become resources", () => {
  it("sorts newest first and keeps undated rows in sheet order after dated ones", () => {
    const result = buildResources([
      { title: "Old", date: "2026-01-05" },
      { title: "No date A" },
      { title: "Newest", date: "2026-12-01" },
      { title: "No date B" },
      { title: "Middle", date: "15/06/2026" },
    ]);
    expect(result.map((r) => r.title)).toEqual(["Newest", "Middle", "Old", "No date A", "No date B"]);
  });

  it("generates a slug from the title when the slug is missing", () => {
    const [resource] = buildResources([{ title: "AI Tools — Reel #1!" }]);
    expect(resource?.slug).toBe("ai-tools-reel-1");
  });

  it("makes slugs URL-safe and unique", () => {
    const result = buildResources([
      { title: "One", slug: "My Slug/?" },
      { title: "Two", slug: "my-slug" },
      { title: "Two" },
      { title: "Two" },
    ]);
    expect(result.map((r) => r.slug)).toEqual(["my-slug", "my-slug-2", "two", "two-2"]);
  });

  it("falls back to the friendly default message", () => {
    const [resource] = buildResources([{ title: "Hi", message: "" }]);
    expect(resource?.message).toBe(DEFAULT_MESSAGE);
    expect(DEFAULT_MESSAGE).toBe("Thanks for stopping by! Hope this helps. 💛");
  });

  it("drops links that are not web links", () => {
    const [resource] = buildResources([
      { title: "Hi", resource_link: "javascript:alert(1)", cover_image: "example.com/a.jpg" },
    ]);
    expect(resource?.resourceLink).toBe("");
    expect(resource?.coverImage).toBe("https://example.com/a.jpg");
  });
});

describe("reading the sheet", () => {
  it("parses quoted cells with commas and line breaks, and loose header names", () => {
    const rows = csvToRows('Title,Cover Image,message\r\n"Hello, world",https://x.co/a.png,"line 1\nline ""2"""\r\n');
    expect(rows).toEqual([
      { title: "Hello, world", cover_image: "https://x.co/a.png", message: 'line 1\nline "2"' },
    ]);
  });

  it("turns a normal share link into a CSV link and leaves empty config empty", () => {
    expect(toCsvUrl("")).toBe("");
    expect(toCsvUrl("https://docs.google.com/spreadsheets/d/abc123/edit#gid=42")).toBe(
      "https://docs.google.com/spreadsheets/d/abc123/export?format=csv&gid=42",
    );
    const published = "https://docs.google.com/spreadsheets/d/e/2PACX-xyz/pub?output=csv";
    expect(toCsvUrl(published)).toBe(published);
  });

  it("slugify strips accents and symbols", () => {
    expect(slugify("  Café & Crème 101 ")).toBe("cafe-creme-101");
  });
});

describe("search", () => {
  const all = buildResources([
    { title: "7 AI tools that save me time", date: "2026-12-15" },
    { title: "Free Python roadmap", date: "2026-11-06" },
    { title: "Notion template", date: "" },
  ]);
  const titles = (q: string) => searchResources(all, q).map((r) => r.title);

  it("matches title keywords in any order, ignoring case", () => {
    expect(titles("TOOLS ai")).toEqual(["7 AI tools that save me time"]);
    expect(titles("  ")).toHaveLength(3);
    expect(titles("ai python")).toEqual([]);
  });

  it("matches dates in several written forms", () => {
    expect(titles("dec 2026")).toEqual(["7 AI tools that save me time"]);
    expect(titles("November")).toEqual(["Free Python roadmap"]);
    expect(titles("2026-11-06")).toEqual(["Free Python roadmap"]);
    expect(titles("15/12/2026")).toEqual(["7 AI tools that save me time"]);
    expect(titles("2026")).toHaveLength(2);
  });

  it("combines a keyword with a date", () => {
    expect(titles("python nov")).toEqual(["Free Python roadmap"]);
    expect(titles("python dec")).toEqual([]);
  });
});

describe("social links", () => {
  it("only returns profiles that have a link", () => {
    const links = getSocialLinks();
    expect(links.every((link) => link.url.startsWith("https://"))).toBe(true);
    expect(links.map((l) => l.key)).toContain("instagram");
  });
});
