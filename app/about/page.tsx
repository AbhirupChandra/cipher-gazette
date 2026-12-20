import type { Metadata } from "next";
import { Masthead } from "@/components/Masthead";
import { getArticles } from "@/lib/articles";
import { SUGGEST_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "How The Cipher Gazette chooses, writes and checks its stories.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [latest] = getArticles();
  return (
    <>
      <Masthead date={latest.published} issue={latest.issue} />
      <main id="main" className="plain-page">
        <h1>About this paper</h1>
        <p>The Cipher Gazette takes one research paper at a time, mostly on AI security and cybersecurity, and retells it as a newspaper story. Each one is written for a curious beginner, and keeps the technical detail an engineer would look for.</p>
        <h2>How a story is made</h2>
        <p>Stories are written with Claude, an AI model, from a full reading of the paper. Every figure and claim is then compared with the paper again, and an editor approves the story before it is published. Mistakes are still possible, so treat the original paper as the authority.</p>
        <p>The diagrams are drawn for each story. The engraved illustrations are made with Google’s Nano Banana image model and are decoration, not evidence.</p>
        <h2>What we leave out</h2>
        <p>Stories explain how attacks work so that people can defend against them. They do not reprint working attack code or prompts.</p>
        <h2>Suggest a paper</h2>
        <p>Know a paper that deserves a story? <a href={SUGGEST_URL}>Open a suggestion on GitHub</a>. You will need a free GitHub account.</p>
      </main>
    </>
  );
}
