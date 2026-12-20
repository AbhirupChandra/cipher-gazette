import Link from "next/link";
import { volume } from "@/lib/articles";
import { formatDate, SITE } from "@/lib/site";

export function Masthead({ date, issue, front = false }: { date: string; issue: number; front?: boolean }) {
  const name = <Link href="/">{SITE.name}</Link>;
  return (
    <header className={front ? "masthead masthead-front" : "masthead"}>
      {front ? <h1 className="nameplate">{name}</h1> : <p className="nameplate">{name}</p>}
      <div className="dateline">
        <span>Vol. {volume(date)}, No. {issue}</span>
        <time dateTime={date}>{formatDate(date, "full")}</time>
        <nav aria-label="Main">
          <Link href="/archive">Archive</Link>
          <Link href="/about">About</Link>
        </nav>
        <span className="print-only">{SITE.tagline}</span>
      </div>
    </header>
  );
}
