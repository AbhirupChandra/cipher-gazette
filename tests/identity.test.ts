import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findMatches, normalizeArxivId, normalizeDoi, normalizeTitle, type PaperIdentity } from "../lib/identity";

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
  for (const [input, expected] of [
    ["https://arxiv.org/abs/2302.12173", "2302.12173"],
    ["https://arxiv.org/pdf/2302.12173v2.pdf", "2302.12173"],
    ["arXiv:2302.12173v11 [cs.CR]", "2302.12173"],
    ["https://arxiv.org/abs/cs/0112017v1", "cs/0112017"],
    ["https://www.usenix.org/conference/usenixsecurity24", null],
    [null, null],
  ]) it(`arXiv id from ${input}`, () => assert.equal(normalizeArxivId(input), expected));

  it("reads DOIs from links, ignoring case and trailing punctuation", () => {
    assert.equal(normalizeDoi("https://doi.org/10.1145/3605764.3623985."), "10.1145/3605764.3623985");
    assert.equal(normalizeDoi("10.48550/arXiv.2302.12173"), "10.48550/arxiv.2302.12173");
  });

  it("ignores capitals, punctuation and accents in titles", () => {
    assert.equal(normalizeTitle("You’ve: GOT—Mail, Señor"), normalizeTitle("you've got mail senor"));
  });
});

describe("findMatches", () => {
  const other = { title: "Something else entirely" };
  for (const [what, paper] of [
    ["another arXiv version", { ...other, arxivId: "https://arxiv.org/abs/2302.12173v1" }],
    ["the DOI", { ...other, dois: ["https://doi.org/10.1145/3605764.3623985"] }],
    ["the same file", { ...other, pdfSha256: ["abc"] }],
    ["the title", { title: "not what you've signed up for - compromising real world llm integrated applications" }],
  ] as [string, PaperIdentity][]) it(`rejects a paper matching on ${what}`, () => {
    assert.equal(findMatches(paper, published).same.length, 1);
  });

  it("warns about a retitled paper by the same first author", () => {
    const r = findMatches(
      { title: "Compromising Real-World LLM-Integrated Applications with Injection", firstAuthor: "Greshake, Kai" },
      published,
    );
    assert.equal(r.same.length, 0);
    assert.equal(r.similar.length, 1);
  });

  it("lets a different paper through", () => {
    const r = findMatches({ title: "Attention Is All You Need", firstAuthor: "Ashish Vaswani", arxivId: "1706.03762" }, published);
    assert.deepEqual(r, { same: [], similar: [] });
  });

  it("does not match papers just because both lack an arXiv id, DOI or author", () => {
    const bare = [{ slug: "b", paper: { title: "First paper", arxivId: null, dois: [] } }];
    assert.deepEqual(findMatches({ title: "Unrelated study", arxivId: null, dois: [] }, bare), { same: [], similar: [] });
  });
});
