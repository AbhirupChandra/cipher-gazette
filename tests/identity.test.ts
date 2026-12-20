import { describe, expect, it } from "vitest";
import { findMatches, normalizeArxivId, normalizeDoi, normalizeTitle } from "../lib/identity";

const published = [{
  slug: "a",
  paper: {
    title: "Not What You’ve Signed Up For: Compromising Real-World LLM-Integrated Applications",
    firstAuthor: "Kai Greshake",
    arxivId: "2302.12173",
    dois: ["10.1145/3605764.3623985"],
    pdfSha256: ["abc"],
  },
}];

describe("normalizers", () => {
  it.each([
    ["https://arxiv.org/abs/2302.12173", "2302.12173"],
    ["https://arxiv.org/pdf/2302.12173v2.pdf", "2302.12173"],
    ["arXiv:2302.12173v11 [cs.CR]", "2302.12173"],
    ["https://arxiv.org/abs/cs/0112017v1", "cs/0112017"],
    ["https://www.usenix.org/conference/usenixsecurity24", null],
    [null, null],
  ])("arXiv id from %s", (input, expected) => expect(normalizeArxivId(input)).toBe(expected));

  it("reads DOIs from links, ignoring case and trailing punctuation", () => {
    expect(normalizeDoi("https://doi.org/10.1145/3605764.3623985.")).toBe("10.1145/3605764.3623985");
    expect(normalizeDoi("10.48550/arXiv.2302.12173")).toBe("10.48550/arxiv.2302.12173");
  });

  it("ignores capitals, punctuation and accents in titles", () => {
    expect(normalizeTitle("You’ve: GOT—Mail, Señor")).toBe(normalizeTitle("you've got mail senor"));
  });
});

describe("findMatches", () => {
  const other = { title: "Something else entirely" };
  it.each([
    ["another arXiv version", { ...other, arxivId: "https://arxiv.org/abs/2302.12173v1" }],
    ["the DOI", { ...other, dois: ["https://doi.org/10.1145/3605764.3623985"] }],
    ["the same file", { ...other, pdfSha256: ["abc"] }],
    ["the title", { title: "not what you've signed up for - compromising real world llm integrated applications" }],
  ])("rejects a paper matching on %s", (_, paper) => {
    expect(findMatches(paper, published).same).toHaveLength(1);
  });

  it("warns about a retitled paper by the same first author", () => {
    const r = findMatches(
      { title: "Compromising Real-World LLM-Integrated Applications with Injection", firstAuthor: "Greshake, Kai" },
      published,
    );
    expect(r.same).toHaveLength(0);
    expect(r.similar).toHaveLength(1);
  });

  it("lets a different paper through", () => {
    expect(findMatches({ title: "Attention Is All You Need", firstAuthor: "Ashish Vaswani", arxivId: "1706.03762" }, published))
      .toEqual({ same: [], similar: [] });
  });

  it("does not match papers just because both lack an arXiv id, DOI or author", () => {
    const bare = [{ slug: "b", paper: { title: "First paper", arxivId: null, dois: [] } }];
    expect(findMatches({ title: "Unrelated study", arxivId: null, dois: [] }, bare)).toEqual({ same: [], similar: [] });
  });
});
