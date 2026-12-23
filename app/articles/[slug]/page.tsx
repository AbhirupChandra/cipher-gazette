import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Masthead } from "@/components/Masthead";
import { artFile, getArticle, getArticles } from "@/lib/articles";
import { formatDate, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const image = { url: `/art/${artFile(a)}`, width: a.art.width, height: a.art.height, alt: a.art.alt };
  return {
    title: a.headline,
    description: a.deck,
    alternates: { canonical: `/articles/${slug}` },
    openGraph: { type: "article", siteName: SITE.name, title: a.headline, description: a.deck, publishedTime: a.published, images: [image] },
    twitter: { card: "summary_large_image", title: a.headline, description: a.deck, images: [image] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const { default: Story } = await import(`@/content/articles/${slug}/article`);
  const { paper } = a;

  return (
    <>
      <Masthead date={a.published} issue={a.issue} />
      <main id="main" className="article">
        <header className="article-head">
          <p className="topic">{a.topic}</p>
          <h1>{a.headline}</h1>
          <p className="deck">{a.deck}</p>
          <p className="actions">
            <a className="button" href={`/pdf/${slug}.pdf`} download={`cipher-gazette-${slug}.pdf`}>Download as PDF</a>
            <a href={paper.url}>Read the original paper</a>
          </p>
        </header>

        <figure className="hero">
          <Image src={`/art/${artFile(a)}`} alt={a.art.alt} width={a.art.width} height={a.art.height} sizes="(max-width: 1100px) 100vw, 1060px" preload />
          <figcaption>{a.art.caption}</figcaption>
        </figure>

        <div className="columns">
          <div className="story">
            <section className="plain-words" aria-labelledby="plain">
              <h2 id="plain">In plain words</h2>
              {a.plainWords.map((p) => <p key={p}>{p}</p>)}
            </section>
            <Story />
          </div>

          <aside className="rail">
            <section aria-labelledby="facts">
              <h2 id="facts">The paper</h2>
              <p className="paper-title"><a href={paper.url}>{paper.title}</a></p>
              <p className="paper-link print-only">{paper.url.replace("https://", "")}</p>
              <dl>
                <dt>Authors</dt><dd>{paper.authors.join(", ")}</dd>
                <dt>From</dt><dd>{paper.institutions.join(", ")}</dd>
                <dt>Published</dt><dd>{paper.venue}, {formatDate(paper.date)}</dd>
                {paper.version && <><dt>Read for this story</dt><dd>{paper.version}, {paper.pages} pages</dd></>}
              </dl>
            </section>
          </aside>

          <section className="word-help" aria-labelledby="words">
            <h2 id="words">Word help</h2>
            <dl>
              {Object.entries(a.glossary).map(([key, g]) => (
                <div key={key}><dt>{g.term}</dt><dd>{g.meaning}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </main>
    </>
  );
}
