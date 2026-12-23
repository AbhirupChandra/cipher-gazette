import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Condensed, Newsreader, UnifrakturCook } from "next/font/google";
import Link from "next/link";
import { SITE, SUGGEST_URL } from "@/lib/site";
import "./globals.css";

const masthead = UnifrakturCook({ weight: "700", subsets: ["latin"], variable: "--font-masthead" });
const headline = Libre_Caslon_Condensed({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-headline", adjustFontFallback: false });
const body = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-body" });

const shareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  alt: "The Cipher Gazette masthead above two engravings: a clockwork butler reading at a desk, and a watchman beside a bell on a hilltop.",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: "One research paper at a time on AI security, cybersecurity and other technical ideas, explained for beginners without losing the detail.",
  openGraph: { siteName: SITE.name, type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = { themeColor: "#f4ebd9", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${masthead.variable} ${headline.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to the story</a>
        {children}
        <footer className="colophon">
          <nav aria-label="Footer">
            <Link href="/">Front page</Link>
            <Link href="/archive">Archive</Link>
            <Link href="/about">About</Link>
            <a href={SUGGEST_URL}>Suggest a paper</a>
          </nav>
          <p>Articles are original summaries. The research belongs to its authors, so please read and cite the original paper.</p>
        </footer>
      </body>
    </html>
  );
}
