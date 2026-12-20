"use client";
import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/lib/site";

type Item = { slug: string; headline: string; deck: string; topic: string; published: string; issue: number; paper: string; authors: string };

export function ArchiveList({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const topics = [...new Set(items.map((i) => i.topic))].sort();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter((i) => {
    const text = `${i.headline} ${i.deck} ${i.topic} ${i.paper} ${i.authors}`.toLowerCase();
    return (!topic || i.topic === topic) && words.every((w) => text.includes(w));
  });

  return (
    <>
      <div className="filters">
        <label>Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Headline, paper or author" /></label>
        <label>Topic{" "}
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">All topics</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <p className="count" role="status">{shown.length === 1 ? "1 story" : `${shown.length} stories`}</p>
      {shown.length === 0 && <p>No story matches. Try fewer words or choose all topics.</p>}
      <ul className="archive">
        {shown.map((i) => (
          <li key={i.slug}>
            <p className="topic">{i.topic}</p>
            <h2><Link href={`/articles/${i.slug}`}>{i.headline}</Link></h2>
            <p>{i.deck}</p>
            <p className="source-note">No. {i.issue}, <time dateTime={i.published}>{formatDate(i.published)}</time>. From “{i.paper}”.</p>
          </li>
        ))}
      </ul>
    </>
  );
}
