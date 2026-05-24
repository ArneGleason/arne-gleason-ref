# Arne Gleason Canonical Public Reference

This repository contains the source for a quiet canonical public reference site for Arne Gleason.

Canonical public page:
[https://arnegleason.github.io/arne-gleason-ref/](https://arnegleason.github.io/arne-gleason-ref/)

The site is a limited reference for public contact, public accounts, selected projects, and durable areas of interest. It is not a resume, social profile, marketing page, reputation campaign, dispute archive, or biography.

## Creation Note

This site and repository were created through a human-directed, AI-assisted workflow. Arne Gleason coordinated the activity, set the purpose and constraints, and approved the public content and decision points.

ChatGPT helped assemble the approved content seed. Codex created and iterated the repository scaffold, static-site build system, page structure, checks, and visual presentation from the approved material.

## Public Reference Files

- [Approved claims](site/data/approved-claims.yml)
- [Public accounts](site/data/public-accounts.yml)
- [Structured data](site/data/profile.jsonld)
- [Agent-readable summary](site/static/llms.txt)
- [Reuse and attribution notice](NOTICE.md)
- [Privacy note](PRIVACY.md)

When published, the generated files are also available from the site root:

- `https://arnegleason.github.io/arne-gleason-ref/approved-claims.yml`
- `https://arnegleason.github.io/arne-gleason-ref/public-accounts.yml`
- `https://arnegleason.github.io/arne-gleason-ref/profile.jsonld`
- `https://arnegleason.github.io/arne-gleason-ref/llms.txt`

## Local Commands

```sh
npm run build
npm run check
npm run serve
```

`npm run build` renders static HTML into `dist/`.

`npm run check` rebuilds the site and runs privacy, private-file, link, and structured-data checks.

`npm run serve` serves the built site locally for review.

The default public URL is `https://arnegleason.github.io/arne-gleason-ref/`. To build for a different host, run:

```sh
SITE_URL="https://example.com/" npm run build
```

## GitHub Pages

The repository deploys through GitHub Actions. On pushes to `main`, the workflow builds the static site into `dist/`, uploads that directory as a Pages artifact, and deploys it to GitHub Pages.

## Content Rules

Real public claims should be added only after explicit human approval. Keep public content narrow, factual, and useful for verification.

Do not add private personal information. Do not quote, rebut, summarize, or link to unauthenticated hostile, scraped, speculative, stale, or impersonating material.

## Before Publication

- Review every rendered page.
- Confirm every public claim is approved.
- Confirm the contact alias is dedicated to public contact.
- Confirm structured data matches visible page content.
- Confirm no private research folder or private notes are tracked by Git.
- Confirm the site still reads as a quiet reference surface, not promotion.
