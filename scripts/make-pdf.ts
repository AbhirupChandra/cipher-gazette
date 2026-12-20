/**
 * Prints articles to A4 PDFs with Chrome.
 *   npm run pdf              every article
 *   npm run pdf -- <slug>    one article
 */
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { getArticles, pageLimit } from "../lib/articles";
import { contentStamp, countPages, pdfPath, stampPath } from "../lib/pdf";

const PORT = 3217;
const base = `http://localhost:${PORT}`;
const up = () => fetch(base).then((r) => r.ok, () => false);

const only = process.argv[2];
const articles = getArticles().filter((a) => !only || a.slug === only);
if (!articles.length) throw new Error(`No article called "${only}"`);

// Use the preview server if it is running, otherwise start one for the job.
const server = (await up()) ? null : spawn("npx", ["next", "dev", "--port", String(PORT)], { detached: true, stdio: "ignore" });
let failed = false;
try {
  for (let i = 0; server && !(await up()); i++) {
    if (i > 60) throw new Error("The preview server did not start");
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch({ channel: "chrome" });
  for (const a of articles) {
    const page = await browser.newPage();
    await page.goto(`${base}/articles/${a.slug}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    await page.close();
    const pages = countPages(pdf);
    const limit = pageLimit(a);
    writeFileSync(pdfPath(a.slug), pdf);
    if (pages > limit) {
      failed = true;
      console.error(`✗ ${a.slug}: ${pages} pages, but the limit is ${limit}. Shorten the article.`);
    } else {
      writeFileSync(stampPath(a.slug), contentStamp(a.slug) + "\n");
      console.log(`✓ ${a.slug}: ${pages} of ${limit} pages, ${Math.round(pdf.length / 1024)} KB`);
    }
  }
  await browser.close();
} finally {
  if (server?.pid) process.kill(-server.pid);
}
process.exit(failed ? 1 : 0);
