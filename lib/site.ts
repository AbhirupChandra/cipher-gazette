export const SITE = {
  name: "The Cipher Gazette",
  tagline: "Research papers, reported in plain words",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  repo: "https://github.com/AbhirupChandra/cipher-gazette",
};

export const SUGGEST_URL =
  `${SITE.repo}/issues/new?` +
  new URLSearchParams({
    title: "Paper suggestion: ",
    body: "Link to the paper:\n\nWhy it would make a good story:\n",
  }).toString();

export function formatDate(iso: string, style: "long" | "full" = "long"): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(style === "full" && { weekday: "long" }),
    timeZone: "UTC",
  }).format(new Date(iso));
}
