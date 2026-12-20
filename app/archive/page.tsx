import type { Metadata } from "next";
import { ArchiveList } from "@/components/ArchiveList";
import { Masthead } from "@/components/Masthead";
import { getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Archive",
  description: "Every story in The Cipher Gazette, searchable by topic, paper or author.",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  const articles = getArticles();
  const items = articles.map((a) => ({
    slug: a.slug, headline: a.headline, deck: a.deck, topic: a.topic, published: a.published, issue: a.issue,
    paper: a.paper.title, authors: a.paper.authors.join(", "),
  }));
  return (
    <>
      <Masthead date={articles[0].published} issue={articles[0].issue} />
      <main id="main" className="plain-page">
        <h1>Archive</h1>
        <ArchiveList items={items} />
      </main>
    </>
  );
}
