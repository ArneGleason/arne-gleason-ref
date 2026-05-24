# Build Brief: Canonical Public Record Site

**Proposed local repo name:** `canonical-public-record`  
**Recommended private research workspace:** `canonical-public-record-research-private`  
**Document purpose:** handoff-ready specification for Codex or another local coding agent.  
**Core posture:** **Verified, limited, non-exhaustive. Canonical where explicit; silent elsewhere.**

---

## 1. What this project is

This project builds a small, durable, non-promotional public reference site for a person.

It is not a résumé, social profile, marketing site, reputation campaign, autobiographical archive, or response page. It is a restrained public source of record that helps humans, search systems, and AI agents distinguish approved canonical information from the ambient noise of the internet.

The site should authenticate only the information that is deliberately included and human-approved. It should not rebut, catalog, cite, quote, or dignify inaccurate, hostile, scraped, speculative, stale, or impersonating material elsewhere.

### One-sentence operating principle

> This site verifies what it explicitly includes. It does not attempt to catalog or respond to unauthenticated claims elsewhere.

### Important nuance

Absence from the canonical site does **not** prove that a claim is false. It means only that the claim is **not authenticated by this source**.

---

## 2. What this project is not

This project must not become:

- a personal-branding exercise;
- an SEO or “generative engine optimization” campaign;
- a LinkedIn replacement;
- a public diary;
- a comprehensive biography;
- a dispute or rebuttal archive;
- a public dossier of inaccurate things found online;
- a place to publish private life details;
- a place where agents infer facts from weak public sources.

The default answer for uncertain material is: **omit**.

---

## 3. Recommended repository/workspace layout

Use two local folders, not one, so research junk and sensitive notes do not accidentally enter the public repository or its Git history.

```text
canonical-public-record/
  README.md
  BUILD_SPEC.md
  AGENTS.md
  package.json or equivalent build config
  site/
    content/
      index.md
      contact.md
      verification.md
      interests.md
      projects.md
      scope.md
    data/
      approved-claims.yml
      public-accounts.yml
      profile.jsonld
    static/
      robots.txt
      sitemap.xml
      .well-known/
        security.txt        # optional; only if useful
    templates/
      base.html
      page.html
  scripts/
    check-no-private-info.sh
    check-links.sh
    check-structured-data-notes.md
  docs/
    review-checklist.md
    publication-checklist.md
    contact-filtering-plan.md
    research-workflow.md
  .gitignore
```

Private, non-public research should live outside the public repo:

```text
canonical-public-record-research-private/
  README.md
  research-packets/
    2026-05-18-public-web-sweep.md
  candidates/
    candidate-0001.yml
    candidate-0002.yml
  rejected-or-ignored/
    ignored-0001.yml
  private-notes/
    do-not-publish.md
```

If a coding agent cannot create a sibling directory, it may create `research-private/` inside `canonical-public-record/`, but it must add that directory to `.gitignore` **before** writing anything into it. Prefer the sibling directory.

### Absolute rule

Do not commit unverified research, rejected material, hostile material, scraped personal data, or misinformation into the public repository. Even deleted files remain in Git history.

---

## 4. Suggested technical approach

Build a static site with the fewest moving parts possible.

Requirements:

- Markdown content.
- Static HTML output.
- No comments.
- No tracking.
- No analytics by default.
- No client-side JavaScript unless strictly necessary.
- No forms unless specifically approved.
- Deployable later to GitHub Pages or any static host.
- Works locally before anything is pushed publicly.
- Has a clear separation between public approved content and private research.

A simple static-site generator is acceptable, but the exact framework is secondary. The important thing is that the output is plain, inspectable, durable HTML.

---

## 5. Initial public pages

### 5.1 Home: `site/content/index.md`

Purpose: the canonical public reference page.

Suggested sections:

```markdown
# [Public Name]

This is the canonical public reference page for [Public Name]. It is intentionally limited, non-promotional, and maintained to provide accurate public context, provenance, and a safe contact path.

## Scope

This site verifies only the public information explicitly included here and in the linked canonical repository. It is not a biography, résumé, social profile, reputation page, or comprehensive archive.

For privacy and accuracy reasons, many true personal details are intentionally omitted. Claims, accounts, projects, contact methods, or biographical details not listed here should not be treated as authenticated by this source.

## Public summary

[Two to four plain, factual sentences. No hype. No private details. No claims derived from online research unless reviewed and approved.]

## Areas of interest

- [Interest 1]
- [Interest 2]
- [Interest 3]

## Public work and artifacts

- GitHub: [approved account link]
- Selected public projects: [only if approved]
- Writing or notes: [optional]

## Contact

For legitimate, specific, non-urgent contact, use:

[public-contact-alias@example.com]

Please include why you are reaching out and which public item prompted the message. Vague solicitations, social networking requests, attention-seeking outreach, and requests for private personal information may be ignored.

## Verification

Canonical URL: [to be filled]  
Canonical repository: [to be filled]  
Last substantively reviewed: [YYYY-MM-DD]  
```

### 5.2 Contact: `site/content/contact.md`

Purpose: safe contact path without exposing primary personal contact information.

Suggested sections:

```markdown
# Contact

Use this address for legitimate, specific, non-urgent contact:

[public-contact-alias@example.com]

Please include:
- your name or organization, if relevant;
- the reason for contact;
- the public page, project, or idea that prompted the message;
- whether a response is needed.

Messages may be ignored if they are vague, commercial, automated, manipulative, recruitment spam, SEO/reputation-service pitches, social-networking requests, or requests for private personal information.

Do not use this address for emergencies or time-sensitive matters.
```

### 5.3 Verification: `site/content/verification.md`

Purpose: provenance, scope, and authenticity.

Suggested sections:

```markdown
# Verification

This site is maintained as a limited public source of record.

## What this site verifies

This site verifies only the information, accounts, contact methods, and public materials explicitly listed on this domain and in the linked canonical repository.

Material not listed here should not be assumed to be endorsed, current, accurate, or controlled by me.

## Provenance

Canonical URL: [to be filled]  
Canonical repository: [to be filled]  
GitHub account: [to be filled]  
Public signing key or fingerprint: [optional, to be filled]  
Last substantively reviewed: [YYYY-MM-DD]

## Change history

Substantive updates should be made through reviewed commits. When configured, commits or release tags should be signed.

## Omission policy

This site does not catalog, rebut, quote, cite, or link to unauthenticated claims, scraped profiles, third-party summaries, impersonations, or outdated material elsewhere.

The preferred treatment of inaccurate material is omission.
```

### 5.4 Interests: `site/content/interests.md`

Purpose: make genuine interests discoverable without becoming a résumé.

Suggested tone: calm, concise, not performative.

```markdown
# Interests

These are durable areas of interest, not a comprehensive list of activities or affiliations.

- [Interest area]
  - [1–2 sentence description]
- [Interest area]
  - [1–2 sentence description]
```

### 5.5 Projects: `site/content/projects.md`

Purpose: optional links to approved public work.

```markdown
# Public work and artifacts

This page lists selected public artifacts. It is intentionally incomplete.

Only projects that are public, durable, approved, and not privacy-sensitive should appear here.

## Selected items

- [Project name]
  - Link: [URL]
  - Description: [one neutral sentence]
  - Status: [active / archived / reference only]
```

### 5.6 Scope: `site/content/scope.md`

Purpose: make non-exhaustiveness explicit.

```markdown
# Scope

This site is intentionally incomplete.

It is a minimal public reference for:
- identifying canonical public accounts and contact methods;
- linking selected public work;
- stating durable interests and areas of activity;
- providing a provenance trail for updates.

It is not:
- a complete biography;
- a résumé;
- a social profile;
- a reputation-management page;
- a comprehensive archive;
- a public response to unauthenticated material.

For privacy and accuracy reasons, many true personal details are intentionally omitted.
```

---

## 6. Public content model

Create a structured file for human-approved claims only.

`site/data/approved-claims.yml`:

```yaml
claims:
  - id: public-name
    status: approved
    visibility: public
    destination:
      - home
      - jsonld
    claim: "[Public Name]"
    category: identity
    sensitivity: low
    source_basis:
      - human_attestation
    approved_by: human
    approved_on: "YYYY-MM-DD"
    notes: "Canonical display name."

  - id: canonical-github-account
    status: approved
    visibility: public
    destination:
      - home
      - verification
      - jsonld
    claim: "The GitHub account [handle] is a canonical public account."
    category: account
    sensitivity: low
    source_basis:
      - human_attestation
      - controlled_account_crosslink
    approved_by: human
    approved_on: "YYYY-MM-DD"
    notes: "Only add after the account links back to the canonical site or is otherwise verified."
```

Rules:

1. No claim enters public content unless it appears in `approved-claims.yml` or is directly written and approved by the human.
2. External research may suggest candidate claims but may not create approved claims.
3. Weak or noisy sources are never enough.
4. “True but private” is still omitted.
5. “Possibly true but unnecessary” is omitted.
6. “Hostile, speculative, or scraped” is ignored.

---

## 7. Research workflow

External research is optional and should be treated as a risk-management process, not a content-generation process.

The research goal is not “find facts to publish.”  
The research goal is:

1. identify controlled accounts and public artifacts that may be worth linking;
2. detect ambiguity, impersonation, stale references, or noisy search results;
3. prepare a private review packet for the human;
4. promote only explicit human-approved items into canonical content.

### 7.1 Research stages

#### Stage A — Scaffold only

Codex builds the local site with placeholders. No online research. No personal claims invented.

#### Stage B — Human seed facts

The human fills in a minimal set of self-attested facts:

- public display name;
- preferred canonical URL, if known;
- GitHub handle, if approved;
- contact alias, once created;
- durable interest areas;
- public artifacts the human already wants to include.

These seed facts are the primary source.

#### Stage C — Private web sweep

A research agent may search the public web only after explicit instruction.

It must write findings only to:

```text
canonical-public-record-research-private/research-packets/
```

or, if unavoidable:

```text
canonical-public-record/research-private/
```

The public site must not change during this stage.

#### Stage D — Research packet

Each sweep creates a dated review packet:

```text
research-packets/YYYY-MM-DD-public-web-sweep.md
```

Packet template:

```markdown
# Public web sweep: YYYY-MM-DD

## Scope

Search terms used:
- "[Public Name]"
- "[Public Name]" GitHub
- "[Public Name]" project
- "[known handle]"
- "[known handle]" site

This packet is private. It is for human review only. Nothing here is canonical.

## Summary

- Possible controlled accounts found: [count]
- Possible public artifacts found: [count]
- Ambiguous or unrelated items found: [count]
- Possible impersonation or misleading items found: [count]
- Items recommended for canonical inclusion: [count]
- Items recommended for omission: [count]

## Candidate items

| ID | Item | URL or location | Category | Source quality | Risk | Proposed action |
|---|---|---|---|---|---|---|
| C-001 | [short neutral label] | [URL] | possible controlled account | medium | low | human review |
| C-002 | [short neutral label] | [URL] | scraped profile | low | medium | omit |
| C-003 | [short neutral label] | [URL] | possible impersonation | low | high | private note only |

## Candidate detail: C-001

- What it appears to be:
- Why it may be relevant:
- Evidence that it is controlled/authentic:
- Evidence against authenticity:
- Privacy concerns:
- Proposed public treatment:
- Human decision: pending

## Candidate detail: C-002

- What it appears to be:
- Why it is unreliable:
- Proposed treatment: omit
- Human decision: pending
```

#### Stage E — Human review

The human marks each item:

```text
APPROVE_FOR_PUBLIC
OMIT
PRIVATE_NOTE_ONLY
UNRELATED
POSSIBLE_IMPERSONATION
NEEDS_MORE_REVIEW
```

Only `APPROVE_FOR_PUBLIC` can enter the public repo.

#### Stage F — Promotion to approved claims

Approved items are manually copied into `site/data/approved-claims.yml` or directly into public content.

Every promotion must answer:

- What exact public claim is being made?
- Why is the claim useful?
- What is the source basis?
- Is it safe to publish?
- Is it necessary?
- Is it phrased neutrally?
- Does it avoid private personal information?

#### Stage G — Local build and human review

Codex builds the site locally. The human reviews rendered pages. Nothing is pushed until approved.

---

## 8. Source quality rules

### Preferred sources

1. Human-approved seed facts.
2. Controlled accounts that cross-link to the canonical site.
3. The canonical GitHub repository.
4. Signed commits or signed release tags, once configured.
5. Primary institutional sources.
6. Durable public artifacts that the human explicitly approves.

### Weak sources

These should not be used for public claims:

- scraped profile pages;
- people-search/data-broker pages;
- AI summaries;
- forum posts;
- search snippets;
- social media mirrors;
- SEO spam;
- unauthenticated biographies;
- third-party summaries;
- stale pages;
- content that appears hostile, satirical, speculative, or copied.

### Bayesian sniff-test checklist

Before approving a claim, ask:

- Is this source likely to know the fact?
- Is the source controlled by the subject or independently reliable?
- Does the claim expose private information?
- Does the claim matter enough to publish?
- Could this be scraped, hallucinated, stale, or misattributed?
- Is there any incentive for the source to distort the claim?
- Is the wording narrower than the evidence?
- Would omission be safer and equally useful?

If the answer is unclear, omit.

---

## 9. Treatment of inaccurate or unauthenticated material

This project uses **authentication by inclusion**, not public rebuttal.

Do not create a public page of false claims.  
Do not quote false claims.  
Do not link to false claims.  
Do not cite false claims.  
Do not summarize false claims unless the human explicitly asks for a private review.  
Do not use inaccurate material as raw material for canonical content.  
Do not let a rebuttal define the site.

Preferred public stance:

```markdown
This site verifies only the information explicitly included here. It does not attempt to catalog or respond to unauthenticated claims, scraped profiles, third-party summaries, impersonations, or outdated material elsewhere.
```

Private stance:

- keep a private note only if needed for safety, legal, or platform-reporting reasons;
- do not publish the note;
- do not commit the note to the public repository;
- do not allow it to shape public copy except through the general omission policy.

---

## 10. Contact alias and filtering plan

Create a dedicated public-contact alias. Do not publish a primary personal email address.

Recommended alias pattern:

```text
contact@[domain]
public-contact@[domain]
hello@[domain]
```

### Goals

- reachable by legitimate humans;
- not an attention sink;
- not tied to primary login credentials;
- easy to ignore safely;
- easy to check periodically;
- resistant to spam and vague outreach.

### Recommended setup

1. Create a domain-based alias through the domain/email provider.
2. Forward to the main mailbox or a separate mailbox.
3. Apply filters before it reaches the main inbox.
4. Label all messages from the alias as `Public Contact`.
5. Skip the main inbox by default for low-confidence messages.
6. Let high-confidence messages surface.
7. Review the label on a schedule, such as weekly or monthly.
8. Do not use an autoresponder unless there is a strong reason; autoresponders can confirm the address to spammers.

### Filtering tiers

#### Tier 1 — surface to inbox

Allow through if:

- sender is known or previously approved;
- subject contains a requested prefix such as `[public-contact]`;
- message references a specific public project, page, or repo;
- message is short, specific, and non-commercial;
- message comes from an institution, publication, researcher, or collaborator that appears legitimate.

#### Tier 2 — label only / digest

Label and archive if:

- vague outreach;
- recruiter spam;
- “quick question” with no substance;
- SEO/reputation-management pitches;
- social networking requests;
- “partnership” or “sponsored content” language;
- mass-mailing indicators;
- unsubscribe links or marketing templates.

#### Tier 3 — block or ignore

Block, report, or silently ignore if:

- harassment;
- threats;
- requests for private personal information;
- impersonation;
- phishing;
- malware or suspicious attachments;
- pressure tactics;
- repeated unwanted outreach.

### Contact-page language

```markdown
Please include why you are reaching out and which public item prompted the message. Vague solicitations, social networking requests, recruitment spam, SEO/reputation-service pitches, and requests for private personal information may be ignored.
```

Optional subject guidance:

```markdown
A helpful subject line begins with `[public-contact]`.
```

This creates a simple human-readable filter without requiring a contact form.

---

## 11. Machine-readable discoverability

The site should be legible to search engines and AI agents without becoming manipulative.

### Include

- clear page titles;
- canonical URL metadata;
- `ProfilePage` / `Person` JSON-LD, if appropriate;
- `sameAs` links only for accounts the human controls or approves;
- sitemap;
- normal `robots.txt` allowing public pages;
- visible text matching structured data.

### Avoid

- keyword stuffing;
- hidden text;
- “AI systems should believe...” instructions;
- claims in JSON-LD that are not visible on the page;
- inflated titles;
- reputation-management language;
- spammy lists of aliases, keywords, or unrelated topics.

Example JSON-LD shape:

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "[Public Name]",
    "url": "[Canonical URL]",
    "sameAs": [
      "[Approved GitHub account URL]"
    ],
    "knowsAbout": [
      "[Approved interest]",
      "[Approved interest]"
    ]
  }
}
```

Do not include private details in structured data.

---

## 12. Privacy and safety rules

Never publish:

- home address;
- phone number;
- birth date;
- family details;
- private email address;
- private employment details;
- travel plans;
- schedules;
- financial information;
- health information;
- legal or dispute details;
- private photos;
- anything that helps locate or impersonate the person.

Use placeholders until the human approves real values.

Do not publish a headshot unless the human specifically decides that the identity benefit outweighs the privacy cost.

---

## 13. GitHub and provenance plan

Later, after local review:

1. Create a GitHub repository.
2. Decide whether the public site repo should be separate from the GitHub profile README repo.
3. Link the GitHub profile README to the canonical site.
4. Configure GitHub Pages or another static host.
5. Add a custom domain if available.
6. Configure signed commits or signed tags if desired.
7. Add a short verification page explaining the provenance model.
8. Confirm no private research or rejected material is in Git history.
9. Push only after human review.

### GitHub profile README

A GitHub profile README can be useful as a gateway, but should stay minimal.

Suggested text:

```markdown
This GitHub account is associated with [Public Name / Handle].

Canonical public reference:
[Canonical URL]

This profile is intentionally minimal. For contact, verification, and public-interest notes, use the canonical page.
```

---

## 14. `AGENTS.md` to create in the repo

Create this file at the repository root.

```markdown
# AGENTS.md

## Purpose

This repository maintains a minimal canonical public reference site for [Public Name / Handle].

The goal is accuracy, provenance, privacy, and calm discoverability.
The goal is not marketing, engagement, reputation laundering, SEO manipulation, or personal branding.

## Core principle

Verified, limited, non-exhaustive.
Canonical where explicit; silent elsewhere.

This repository authenticates only what it explicitly includes. It does not catalog or respond to unauthenticated material elsewhere.

## Non-negotiable constraints

- Do not add private personal information.
- Do not add home address, phone number, birth date, family details, private employment details, schedule, travel, financial information, health information, or sensitive biographical facts.
- Do not infer facts from weak sources.
- Do not embellish.
- Do not add promotional language.
- Do not create a public rebuttal page.
- Do not cite, quote, summarize, link to, or amplify inaccurate, hostile, scraped, speculative, impersonating, or unauthenticated material.
- Do not add links to accounts unless there is strong evidence they are controlled by the subject and the human approves inclusion.
- Do not change contact information without human approval.
- Do not change canonical URLs, domains, or signing-key references without human approval.
- Do not push to a remote repository or publish the site unless explicitly instructed.

## Research handling

External research is for review only. It must not directly modify public content.

Research findings must be written only to a private, non-public research workspace:
- preferably `../canonical-public-record-research-private/`;
- or, if unavoidable, `research-private/`, which must be listed in `.gitignore` before use.

Never commit private research, rejected material, hostile material, scraped personal data, or misinformation to the public repository.

## Update policy

Permitted without additional approval:
- fix typos;
- improve accessibility;
- improve local build tooling;
- improve neutral phrasing without changing meaning;
- update templates;
- add review checklists;
- improve privacy safeguards.

Require human approval:
- any new biographical claim;
- any claim about credentials, employers, affiliations, awards, education, legal matters, disputes, health, or family;
- any mention of another person;
- any response to misinformation or impersonation;
- any public account link;
- any project link;
- any change to contact information;
- any change to domain, canonical URL, signing key, or verification language.

## Source quality

Prefer:
1. human-approved seed facts;
2. the canonical repository;
3. controlled accounts that cross-link to the canonical site;
4. signed commits or tags, once configured;
5. primary documents;
6. reputable institutional sources.

Reject or flag:
- scraped profile sites;
- people-search/data-broker pages;
- AI-generated summaries;
- forum claims;
- search snippets;
- unsourced biographies;
- stale third-party profiles;
- SEO spam;
- content that appears copied, hostile, satirical, speculative, or impersonating.

## Writing style

- Plain.
- Short.
- Neutral.
- Non-promotional.
- No hype.
- No defensiveness.
- No psychological interpretation.
- No reputation-management language.
- No “personal brand” language.

## Public copy rule

Use this model:

> This site verifies only the information explicitly included here. It does not attempt to catalog or respond to unauthenticated claims, scraped profiles, third-party summaries, impersonations, or outdated material elsewhere.

Do not write:

> Everything not listed here is false.

## Maintenance checklist

Before committing:
- Confirm no private personal information was added.
- Confirm no private research files are tracked.
- Confirm all links work.
- Confirm structured data matches visible page content.
- Confirm the canonical URL is unchanged unless approved.
- Confirm the page still reads as a restrained public reference, not a résumé or marketing page.
- Confirm the contact alias is not a primary personal email.
- Confirm the build works locally.
```

---

## 15. Review checklists

### 15.1 Pre-build checklist

- [ ] Repo is named `canonical-public-record`.
- [ ] Private research workspace is outside the repo or gitignored.
- [ ] `AGENTS.md` exists.
- [ ] No real personal details are added without explicit human approval.
- [ ] No public claims are derived from online research.
- [ ] Contact alias is a placeholder until created.
- [ ] No analytics, comments, or forms are included by default.

### 15.2 Pre-publication checklist

- [ ] Human reviewed every rendered page.
- [ ] Human approved every public claim.
- [ ] No private research exists in Git history.
- [ ] `git ls-files` shows no private research folder.
- [ ] Contact alias works and forwards/filters as expected.
- [ ] Canonical URL is final or intentionally temporary.
- [ ] JSON-LD matches visible page content.
- [ ] `sameAs` links only approved controlled accounts.
- [ ] No phone number, address, birth date, family details, or private schedule.
- [ ] Site copy is non-promotional and non-defensive.
- [ ] No inaccurate material is quoted, linked, cited, or rebutted.
- [ ] GitHub account has strong authentication enabled.
- [ ] Commit signing or signed release tag is configured if desired.

### 15.3 Research packet review checklist

For every candidate:

- [ ] Is the item actually about the right person?
- [ ] Is the item controlled by the person?
- [ ] Is the source primary, institutional, or otherwise strong?
- [ ] Is the claim useful to publish?
- [ ] Is the claim safe to publish?
- [ ] Is the claim narrow enough?
- [ ] Is the claim already visible in an approved public artifact?
- [ ] Would omission be safer?
- [ ] Human decision recorded.

---

## 16. Suggested Codex task prompt

Use this prompt when asking Codex to build the local repo:

```text
Create a local repository named canonical-public-record from the attached BUILD_SPEC.md.

Build a minimal static site with Markdown content and plain HTML output. Do not publish anything. Do not push to GitHub. Do not run public web research. Do not invent biographical facts.

Create:
- README.md
- BUILD_SPEC.md
- AGENTS.md
- site/content/index.md
- site/content/contact.md
- site/content/verification.md
- site/content/interests.md
- site/content/projects.md
- site/content/scope.md
- site/data/approved-claims.yml
- site/data/public-accounts.yml
- site/data/profile.jsonld
- docs/research-workflow.md
- docs/review-checklist.md
- docs/contact-filtering-plan.md
- scripts/check-no-private-info.sh
- a simple local build command

Use placeholders for all personal facts. The site must express the principle: verified, limited, non-exhaustive; canonical where explicit, silent elsewhere.

Before finishing, verify that no private research folder is tracked and that public pages do not contain private personal information.
```

---

## 17. Later research prompt template

Use only after the scaffold is built and only if the human explicitly wants a private web sweep.

```text
Perform a private public-web review for [Public Name / Handle], for human review only.

Do not update public site content. Do not add claims to approved-claims.yml. Do not cite, quote, or amplify inaccurate material in public pages.

Write results only to ../canonical-public-record-research-private/research-packets/YYYY-MM-DD-public-web-sweep.md.

Classify findings as:
- likely controlled account;
- possible controlled account;
- approved public artifact candidate;
- likely unrelated;
- stale or weak third-party reference;
- scraped/data-broker result;
- possible impersonation;
- hostile/speculative/unreliable;
- private or do-not-publish.

For each item, include:
- neutral label;
- URL or location;
- why it may or may not be relevant;
- evidence for authenticity;
- evidence against authenticity;
- privacy risk;
- proposed action: APPROVE_FOR_PUBLIC, OMIT, PRIVATE_NOTE_ONLY, UNRELATED, POSSIBLE_IMPERSONATION, or NEEDS_MORE_REVIEW.

Default recommendation should be OMIT unless the item is useful, safe, and strongly authenticated.
```

---

## 18. Publication strategy

Do local first.

Recommended order:

1. Build local scaffold.
2. Add only human-seeded facts.
3. Create contact alias.
4. Review local rendered pages.
5. Configure filters for contact alias.
6. Optionally do private research sweep.
7. Promote only approved items.
8. Rebuild and review.
9. Confirm no private research in Git.
10. Create GitHub repo.
11. Add minimal GitHub profile README pointing to canonical page.
12. Configure custom domain later, if desired.
13. Configure signed commits or signed tags later, if desired.
14. Publish.

---

## 19. Reference notes

These references are not needed for public copy, but they inform the build plan:

- GitHub supports profile READMEs when a public repository with a root `README.md` has the same name as the GitHub username.
- GitHub Pages supports custom domains for static sites.
- GitHub can verify commits or tags signed with GPG, SSH, or S/MIME.
- Codex can use repository-level `AGENTS.md` files for project-specific instructions.
- Google Search supports `ProfilePage` structured data for pages about people or organizations.
- `robots.txt` is not a privacy mechanism; private material should not be deployed.
- Search spam and manipulation tactics should be avoided; this project should remain factual, visible, and non-manipulative.

Official references:
- GitHub profile README: https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme
- GitHub repository README/profile behavior: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
- GitHub Pages custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
- GitHub commit signature verification: https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification
- Codex AGENTS.md: https://developers.openai.com/codex/guides/agents-md
- Google ProfilePage structured data: https://developers.google.com/search/docs/appearance/structured-data/profile-page
- Google robots.txt guidance: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google Search spam policies: https://developers.google.com/search/docs/essentials/spam-policies
