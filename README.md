# The Cipher Gazette

Research papers on AI security, cybersecurity and other technical ideas, retold as newspaper stories with animated diagrams and a printable PDF.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run check-paper -- <link or PDF>` | Says whether a paper is already published |
| `npm run illustrate -- <slug> "<scene>"` | Makes the lead illustration (needs Antigravity's `agy`, signed in) |
| `npm run pdf -- <slug>` | Prints the A4 edition (needs Google Chrome) |
| `npm run build` | Checks every article, then builds the site |
| `npm test` | Tests the duplicate check |

Articles live in `content/articles/`. A build stops if a paper appears twice, or if a PDF is missing, too long or older than its article.

The research belongs to its authors. Each story links to the original paper.
