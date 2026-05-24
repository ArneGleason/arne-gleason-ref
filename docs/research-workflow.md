# Research Workflow

External research is optional and must be treated as private review work, not public content generation.

## Rules

- Do not perform public web research unless explicitly instructed.
- Do not update public site content during a research sweep.
- Do not add findings directly to approved claims.
- Do not quote, rebut, summarize, or link to unauthenticated hostile, scraped, speculative, stale, or impersonating material in public pages.
- Write research only outside the public repository, preferably in `../canonical-public-record-research-private/`.
- If a private folder must exist inside this repo, use `research-private/`, which is ignored by Git.

## Promotion Path

1. Gather candidate items into a private review packet.
2. Mark each item with a human decision.
3. Promote only `APPROVE_FOR_PUBLIC` items.
4. Add exact public wording to `site/data/approved-claims.yml` or the relevant Markdown page.
5. Run `npm run check`.
6. Review rendered pages before publication.

