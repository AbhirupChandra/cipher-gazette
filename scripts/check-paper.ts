/**
 * Asks whether a paper is already published, before any writing starts.
 *   npm run check-paper -- <arXiv/DOI/web link, or path to a PDF>
 * Exit code: 0 new, 1 already published, 2 could not tell.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { getArticles } from "../lib/articles";
import { findMatches, normalizeArxivId, normalizeDoi, type PaperIdentity } from "../lib/identity";

const decode = (s: string) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

async function fromWeb(link: string): Promise<PaperIdentity> {
  const arxivId = /arxiv/i.test(link) || /^\d{4}\.\d{4,5}(v\d+)?$/.test(link) ? normalizeArxivId(link) : null;
  const doi = normalizeDoi(link);
  if (doi && !arxivId) {
    const r = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    const work = r.ok ? (await r.json()).message : null;
    return { title: work?.title?.[0] ?? "", firstAuthor: work?.author?.[0]?.family, dois: [doi] };
  }
  const r = await fetch(arxivId ? `https://arxiv.org/abs/${arxivId}` : link);
  if (!r.ok) throw new Error(`${link} answered ${r.status}`);
  const bytes = Buffer.from(await r.arrayBuffer());
  if (bytes.subarray(0, 5).toString() === "%PDF-") return fromPdf(bytes);
  const html = bytes.toString("utf8");
  const meta = (name: string) => {
    const tag = html.match(new RegExp(`<meta[^>]+name=["']${name}["'][^>]*>`, "i"))?.[0];
    return tag ? decode(tag.match(/content="([^"]*)"|content='([^']*)'/i)?.slice(1).find(Boolean) ?? "") : "";
  };
  const pageDoi = normalizeDoi(meta("citation_doi"));
  return { title: meta("citation_title"), firstAuthor: meta("citation_author"), arxivId, dois: pageDoi ? [pageDoi] : [] };
}

function fromPdf(pdf: Buffer): PaperIdentity {
  const firstPage = execFileSync("pdftotext", ["-l", "1", "-", "-"], { input: pdf, encoding: "utf8" });
  const info = execFileSync("pdfinfo", ["-"], { input: pdf, encoding: "utf8" });
  return {
    title: info.match(/^Title:\s+(.+)$/m)?.[1] ?? "",
    arxivId: normalizeArxivId(firstPage.match(/arXiv:\s*\S+/i)?.[0]),
    dois: [normalizeDoi(firstPage)].filter((d) => d !== null),
    pdfSha256: [createHash("sha256").update(pdf).digest("hex")],
  };
}

const input = process.argv[2];
if (!input) throw new Error("Give a link or a PDF path");
const paper = existsSync(input) ? fromPdf(readFileSync(input)) : await fromWeb(input);
console.log(JSON.stringify(paper, null, 2));

if (!paper.title && !paper.arxivId && !paper.dois?.length) {
  console.log("? Could not identify this paper. Read its title page and compare by hand.");
  process.exit(2);
}
const { same, similar } = findMatches(paper, getArticles());
for (const m of same) console.log(`✗ Already published: /articles/${m.slug} (${m.reason})`);
for (const m of similar) console.log(`! Looks close to /articles/${m.slug} (${m.reason}). Ask before writing.`);
if (!same.length && !similar.length) console.log("✓ New paper");
process.exit(same.length ? 1 : 0);
