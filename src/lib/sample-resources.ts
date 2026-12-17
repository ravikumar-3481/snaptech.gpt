import aiTools from "@/assets/covers/cover-ai-tools.jpg.asset.json";
import resume from "@/assets/covers/cover-resume.jpg.asset.json";
import python from "@/assets/covers/cover-python.jpg.asset.json";
import notion from "@/assets/covers/cover-notion.jpg.asset.json";
import chrome from "@/assets/covers/cover-chrome.jpg.asset.json";
import noCode from "@/assets/covers/cover-nocode.jpg.asset.json";

import type { RawRow } from "./resources";

/**
 * Sample rows shown until GOOGLE_SHEET_ID is filled in (src/config/site.ts).
 * They use the same column names as the Google Sheet.
 */
export const SAMPLE_ROWS: RawRow[] = [
  {
    title: "7 AI tools that save me 10 hours a week",
    slug: "ai-tools-reel-1",
    cover_image: aiTools.url,
    resource_link: "https://example.com/ai-tools",
    message: "Thanks for coming over from the reel! Here's the full list with links to every tool. 💛",
    date: "2026-12-15",
    reel_url: "",
  },
  {
    title: "ChatGPT prompts for a standout resume",
    slug: "chatgpt-resume-prompts",
    cover_image: resume.url,
    resource_link: "https://example.com/resume-prompts",
    message: "Copy, paste, tweak. These are the exact prompts I used in the reel.",
    date: "2026-12-11",
    reel_url: "",
  },
  {
    title: "Free Python roadmap for beginners",
    slug: "python-roadmap",
    cover_image: python.url,
    resource_link: "https://example.com/python-roadmap",
    message: "",
    date: "2026-12-06",
    reel_url: "",
  },
  {
    title: "My Notion template for content planning",
    slug: "notion-content-planner",
    cover_image: notion.url,
    resource_link: "https://example.com/notion-template",
    message: "Duplicate it into your workspace and make it yours. Tag me if you use it!",
    date: "2026-11-29",
    reel_url: "",
  },
  {
    title: "5 Chrome extensions every student needs",
    slug: "",
    cover_image: chrome.url,
    resource_link: "https://example.com/chrome-extensions",
    message: "",
    date: "2026-11-21",
    reel_url: "",
  },
  {
    title: "Build your first website without code",
    slug: "no-code-website",
    cover_image: noCode.url,
    resource_link: "https://example.com/no-code-website",
    message: "Glad you made it here! The step-by-step guide is one tap away.",
    date: "2026-11-14",
    reel_url: "",
  },
];
