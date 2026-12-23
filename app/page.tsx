import Image from "next/image";
import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { artFile, getArticles } from "@/lib/articles";
import { formatDate, SUGGEST_URL } from "@/lib/site";

export default function FrontPage() {
  const [lead, ...rest] = getArticles();
  const more = rest.slice(0, 6);
  const href = `/articles/${lead.slug}`;

  return (
    <>
      <Masthead date={lead.published} issue={lead.issue} front />
      <main id="main" className="front">
        <article className="lead">
          <div className="lead-head">
            <p className="topic">{lead.topic}</p>
            <h2><Link href={href}>{lead.headline}</Link></h2>
            <p className="deck">{lead.deck}</p>
          </div>
          <figure className="lead-art">
            <Link href={href} tabIndex={-1} aria-hidden="true">
              <Image src={`/art/${artFile(lead)}`} alt="" width={lead.art.width} height={lead.art.height} sizes="(max-width: 900px) 100vw, 760px" preload />
            </Link>
            <figcaption>{lead.art.caption}</figcaption>
          </figure>
          <div className="lead-text">
            <h3>In plain words</h3>
            {lead.plainWords.map((p) => <p key={p}>{p}</p>)}
            <p><Link className="more" href={href}>Read the full story</Link></p>
            <p className="source-note">From “{lead.paper.title}” by {lead.paper.authors[0]} and colleagues, {lead.paper.venue}.</p>
          </div>
        </article>

        {more.length > 0 && (
          <section className="more-stories" aria-labelledby="more">
            <h2 id="more" className="rule-heading">More stories</h2>
            <div className="story-grid">
              {more.map((a) => (
                <article key={a.slug}>
                  <p className="topic">{a.topic}</p>
                  <h3><Link href={`/articles/${a.slug}`}>{a.headline}</Link></h3>
                  <p>{a.deck}</p>
                  <p className="source-note"><time dateTime={a.published}>{formatDate(a.published)}</time></p>
                </article>
              ))}
            </div>
          </section>
        )}

        <aside className="notice">
          <p>Read a paper that deserves a story? <a href={SUGGEST_URL}>Suggest it on GitHub</a>.</p>
        </aside>
      </main>
    </>
  );
}
