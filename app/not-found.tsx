import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { getArticles } from "@/lib/articles";

export default function NotFound() {
  const [latest] = getArticles();
  return (
    <>
      <Masthead date={latest.published} issue={latest.issue} />
      <main id="main" className="plain-page">
        <h1>This page was never printed</h1>
        <p>The address may be mistyped, or the story may have moved. Try the <Link href="/archive">archive</Link>.</p>
      </main>
    </>
  );
}
