/** Runs before every build, on Vercel too. Any problem stops the build. */
import { existsSync, readFileSync } from "node:fs";
import { artFile, getArticles, pageLimit } from "../lib/articles";
import { findMatches } from "../lib/identity";
import { contentStamp, countPages, pdfPath, stampPath } from "../lib/pdf";

const articles = getArticles();
const problems: string[] = [];

articles.forEach((a, i) => {
  const { same, similar } = findMatches(a.paper, articles.slice(i + 1));
  for (const m of same) problems.push(`${a.slug}: duplicate of ${m.slug} (${m.reason})`);
  for (const m of similar) console.warn(`! ${a.slug}: looks close to ${m.slug} (${m.reason})`);

  if (articles.some((b, j) => j > i && b.issue === a.issue)) problems.push(`${a.slug}: issue number ${a.issue} is used twice`);
  if (!existsSync(`public/art/${artFile(a)}`)) problems.push(`${a.slug}: no illustration in public/art`);
  if (!existsSync(`content/articles/${a.slug}/claims.md`)) problems.push(`${a.slug}: no fact-check file (claims.md)`);

  if (!existsSync(pdfPath(a.slug))) {
    problems.push(`${a.slug}: no PDF. Run: npm run pdf -- ${a.slug}`);
  } else {
    const pages = countPages(readFileSync(pdfPath(a.slug)));
    if (pages > pageLimit(a)) problems.push(`${a.slug}: PDF has ${pages} pages, limit is ${pageLimit(a)}`);
    const stamp = existsSync(stampPath(a.slug)) ? readFileSync(stampPath(a.slug), "utf8").trim() : "";
    if (stamp !== contentStamp(a.slug)) problems.push(`${a.slug}: PDF is older than the article. Run: npm run pdf -- ${a.slug}`);
  }
});

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${articles.length} ${articles.length === 1 ? "article" : "articles"} checked, no duplicates`);
