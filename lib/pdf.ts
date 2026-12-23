import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { artFile, getArticle } from "./articles";

export const pdfPath = (slug: string) => join("public/pdf", `${slug}.pdf`);
export const stampPath = (slug: string) => join("content/articles", slug, "pdf.stamp");

/** Changes whenever the article's words, diagrams or picture change, so an old PDF can be spotted. */
export function contentStamp(slug: string): string {
  const dir = join("content/articles", slug);
  const article = getArticle(slug);
  const art = article ? artFile(article) : `${slug}.jpg`;
  const hash = createHash("sha256");
  for (const file of [join(dir, "meta.json"), join(dir, "article.tsx"), join(dir, "figures.tsx"), join("public/art", art)]) {
    if (existsSync(file)) hash.update(readFileSync(file));
  }
  return hash.digest("hex").slice(0, 16);
}

/** Counts pages in a PDF written by Chrome, which leaves page objects uncompressed. */
export function countPages(pdf: Buffer): number {
  return pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
}
