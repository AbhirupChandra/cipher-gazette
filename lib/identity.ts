/** Decides whether two papers are the same paper. Used before writing and on every build. */

export type PaperIdentity = {
  title: string;
  firstAuthor?: string;
  arxivId?: string | null;
  dois?: string[];
  pdfSha256?: string[];
};

export type Match = { slug: string; reason: string };

/** "https://arxiv.org/pdf/2401.12345v3.pdf" and "arXiv:2401.12345v1" both give "2401.12345". */
export function normalizeArxivId(input?: string | null): string | null {
  if (!input) return null;
  const modern = input.match(/(?<!\d)(\d{4}\.\d{4,5})(?:v\d+)?(?!\d)/);
  if (modern) return modern[1];
  const legacy = input.match(/\b([a-z-]+(?:\.[A-Za-z]{2})?\/\d{7})(?:v\d+)?(?!\d)/i);
  return legacy ? legacy[1].toLowerCase() : null;
}

export function normalizeDoi(input?: string | null): string | null {
  const m = input?.match(/10\.\d{4,9}\/[^\s"<>?#]+/);
  return m ? decodeURIComponent(m[0]).toLowerCase().replace(/[.,;)]+$/, "") : null;
}

export function normalizeTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['’‘`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function lastName(name?: string): string {
  if (!name) return "";
  const last = name.includes(",") ? name.split(",")[0] : name.trim().split(/\s+/).at(-1)!;
  return normalizeTitle(last);
}

/** Share of words the two titles have in common, from 0 to 1. */
export function titleSimilarity(a: string, b: string): number {
  const x = new Set(normalizeTitle(a).split(" ").filter(Boolean));
  const y = new Set(normalizeTitle(b).split(" ").filter(Boolean));
  if (!x.size || !y.size) return 0;
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared / (x.size + y.size - shared);
}

export function findMatches(
  paper: PaperIdentity,
  published: { slug: string; paper: PaperIdentity }[],
): { same: Match[]; similar: Match[] } {
  const same: Match[] = [];
  const similar: Match[] = [];
  const arxiv = normalizeArxivId(paper.arxivId);
  const dois = new Set((paper.dois ?? []).map(normalizeDoi).filter(Boolean));
  const hashes = new Set(paper.pdfSha256 ?? []);
  const title = normalizeTitle(paper.title);

  for (const { slug, paper: other } of published) {
    if (arxiv && arxiv === normalizeArxivId(other.arxivId)) {
      same.push({ slug, reason: `same arXiv number (${arxiv})` });
    } else if ((other.dois ?? []).some((d) => dois.has(normalizeDoi(d)))) {
      same.push({ slug, reason: "same DOI" });
    } else if ((other.pdfSha256 ?? []).some((h) => hashes.has(h))) {
      same.push({ slug, reason: "identical PDF file" });
    } else if (title && title === normalizeTitle(other.title)) {
      same.push({ slug, reason: "same title" });
    } else {
      const score = titleSimilarity(paper.title, other.title);
      const author = lastName(paper.firstAuthor);
      const sameAuthor = author !== "" && author === lastName(other.firstAuthor);
      if (score >= 0.8 || (sameAuthor && score >= 0.4)) {
        similar.push({
          slug,
          reason: `${Math.round(score * 100)}% similar title${sameAuthor ? ", same first author" : ""}`,
        });
      }
    }
  }
  return { same, similar };
}
