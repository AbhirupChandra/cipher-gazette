import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { PaperIdentity } from "./identity";

export type ArticleMeta = {
  slug: string;
  /** Issue number, counting up from 1. */
  issue: number;
  published: string;
  topic: string;
  headline: string;
  deck: string;
  /** "In plain words": short paragraphs for someone new to the subject. */
  plainWords: string[];
  /** `file` is only needed for a replacement picture; see artFile. */
  art: { file?: string; alt: string; caption: string; width: number; height: number };
  paper: PaperIdentity & {
    authors: string[];
    institutions: string[];
    venue: string;
    date: string;
    pages: number;
    url: string;
    version?: string;
  };
  glossary: Record<string, { term: string; meaning: string }>;
};

const ROOT = join(process.cwd(), "content/articles");

/** Every article, newest first. */
export function getArticles(): ArticleMeta[] {
  return readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ ...JSON.parse(readFileSync(join(ROOT, d.name, "meta.json"), "utf8")), slug: d.name }) as ArticleMeta)
    .sort((a, b) => b.issue - a.issue);
}

export function getArticle(slug: string): ArticleMeta | undefined {
  return getArticles().find((a) => a.slug === slug);
}

/**
 * The lead picture's file name in public/art. A replacement needs a new name:
 * resized copies are cached by address, so readers could keep getting the old one.
 */
export function artFile(article: ArticleMeta): string {
  return article.art.file ?? `${article.slug}.jpg`;
}

/** Two pages for most papers, four for really long ones. */
export function pageLimit(article: ArticleMeta): number {
  return article.paper.pages > 40 ? 4 : 2;
}

const ROMAN: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];

/** A new volume starts each calendar year; 2026 is Vol. I. */
export function volume(iso: string): string {
  let n = new Date(iso).getUTCFullYear() - 2025;
  let out = "";
  for (const [value, symbol] of ROMAN) while (n >= value) { out += symbol; n -= value; }
  return out;
}
