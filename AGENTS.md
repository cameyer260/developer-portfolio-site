# AGENTS.md

Guidance for agents and contributors. Read this before changing the repository.
For setup, see [README.md](./README.md).

## What this is

Christopher Meyer's personal developer portfolio and blog. The home page targets
recruiters for a software engineering internship and people looking for freelance
software work. `/blog/` holds write-ups of things he has built.

The site is hand-written static HTML with one stylesheet (`site/styles.css`) and
one script (`site/main.js`), served as-is from `site/`. There is no framework,
package manifest, compilation or build step. Do not add one.

## Docs map

| Doc | What it covers |
| --- | --- |
| [README.md](./README.md) | Local setup, files, verification, hosting |
| [docs/PRD.md](./docs/PRD.md) | Audiences, pages, behavior and content rules |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Structure, decisions and their reasons, verification status |

## Local commands

```bash
npx wrangler pages dev site --port 8788 --ip 127.0.0.1 --compatibility-date=2026-06-01
git diff --check
```

Check for an existing local server before starting another. Use HTTP, not
`file://`; blog pages and the 404 use root-absolute paths.

## Editing conventions

- Copy lives directly in the HTML pages. Preserve the owner's wording unless the
  requested change alters it.
- The `<head>` theme script, header, footer and icon sprite are repeated by hand in
  every page (`index.html`, `blog/index.html`, each post, `404.html`). A change to
  one of them goes in every page.
- Blog pages and `404.html` use root-absolute paths (`/styles.css`, `/main.js`) so
  they work at any depth. Keep the 404 that way.
- `main.js` is one plain script shared by every page, with no modules. It must keep
  working on pages that lack the hero, the contact form or the halftone band:
  check that an element exists before using it.
- Visual identity: warm paper, black ink, one coral accent, square corners, flat
  fills, dotted rules; IBM Plex Sans and IBM Plex Mono. Light and dark themes both
  ship; check both.
- Every animation must respect `prefers-reduced-motion`, and content must stay
  visible without JavaScript.
- Blog figures are inline SVG styled by the `.fig` classes in `styles.css`. They
  take their colors from the theme; do not hard-code colors in a figure.
- Existing public URLs stay working. When a page or file moves, add a line to
  `site/_redirects`.
- Add new pages to `site/sitemap.xml`. Canonical host: `https://www.christophermeyer.dev`.
- Each shareable page carries a canonical link, Open Graph and X card tags, and its
  own card in `site/images/og/`. A new post needs all three; see the README for
  making the card.

## Content rules

- The Procks post and project card say "my client"; never name the client. No
  dollar figures, cost numbers or user counts, and no Firebase project IDs.
- The resume PDF is built elsewhere. Replace the file; do not edit it here.
- The Web3Forms access key in the contact form is public by design. Never put
  private credentials anywhere under `site/`.

## Verification expectations

Before finishing, run the checks in [README.md](./README.md#verify-changes).
**Actively look at screenshots** at phone and desktop widths in both themes, not
only at console errors. Mock the contact request; say plainly when a result was
mocked. Real email delivery has not been confirmed: see the
[verification status](./docs/ARCHITECTURE.md#verification-status).

## Workflow and safety

- Inspect `git status` before editing and preserve existing work. Never reset or
  clean it away.
- Do not commit or push unless asked. If asked while on `main`, branch first.
- **A push to `main` deploys to production.** Push or merge to `main` only when the
  owner asks for that in the current conversation. No `wrangler pages deploy`,
  Cloudflare project configuration or DNS changes.
- Keep scratch scripts and screenshots out of `site/`; everything in it is public.

## Documentation rules

A task is done when the code works, verification passes (or blockers are handed
back plainly), and these docs describe the built result. `PRD.md` describes
behavior; `ARCHITECTURE.md` describes structure and records decisions with their
reasons. Fix stale docs when you find them.
