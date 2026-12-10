# Product

What christophermeyer.dev does and for whom. For implementation, see
[ARCHITECTURE.md](./ARCHITECTURE.md).

## Audiences

- **Recruiters:** software engineering internships. The home page leads with who
  Christopher is, then projects and experience.
- **Freelance clients:** people who need software built. They use the same home
  page and its contact section; there is no separate freelance page or pricing.
- **Readers:** anyone following a link to a blog post.

## Visual identity

Warm paper background, black ink, one coral accent. Square corners, flat fills and
dotted rules, set in IBM Plex Sans with IBM Plex Mono for labels. A light and a
dark theme: the first visit follows the system setting, and the header switch
stores the visitor's choice.

Signature details: the header prompt `~/christopher-meyer` types itself beside a
pair of pixel eyes that look around, the hero shows the same eyes as a dot-matrix
display, and a band of drifting halftone dots divides the page.

## Header

Every page shares one header: the prompt and eyes (a link home), links to
Projects, Experience, Blog and Contact, and the theme switch. From 760px wide the
links sit in the header row. On narrower screens a menu button opens them, with
the theme switch, in a panel under the header; choosing a link, tapping outside
the header or pressing Escape closes it. Without JavaScript the links wrap onto a
second header row and the theme switch, which needs the script, is hidden.

## Pages

### `/` — home

1. **Hero:** intro, availability line, resume link, photo, a short About and
   Education.
2. **Projects** (`#projects`): Procks first, then StafferAI and Site Builder.
3. **Experience** (`#experience`): roles as a dated log, with a recommendation.
4. **Toolbox** (`#toolbox`): languages and technologies.
5. **Contact** (`#contact`): direct channels and a message form.

The project and experience wording matches the current resume.

### `/blog/` and posts

The index lists posts newest first, each with a number, title, optional one-line
description and date. A post page has a title, a "Last updated" date, the text at
a readable measure, and inline figures. On wide screens a table of contents stays
beside the text. On phones a figure keeps its lettering legible and scrolls
sideways instead of shrinking. Every post ends with "Have thoughts? Reach out."
and a Contact button to the home page's contact section, then a link back to all
posts.

### 404

Any unknown address returns a real 404 page with links home and to the blog.

## Link previews

A link to the home page, the blog or a post, shared on LinkedIn, X, Facebook,
Instagram or in a messenger, shows a card in the site's dark theme with the hero
photo: the home card with the name and availability; the blog and each post with
their title.

## For search engines and AI agents

- `/llms.txt` is a short Markdown summary of who Christopher is, with links to
  the main pages and profiles. `/llms-full.txt` is the full text of the
  portfolio, the full recommendation and the Procks write-up. The home page, the
  blog and each post point to the summary from their `<head>`.
- The home page describes the person and the site, and each post describes
  itself, in structured data that search engines can read.
- `robots.txt` states that the content may be used for search, as input to AI
  answers and for AI training.

None of this changes what visitors see.

## Contact form

Name (optional), email and message (both required). Errors show under the field.
While sending, the button is disabled and reads "Sending…". On success the form
clears and confirms the message was sent; on failure it says nothing was sent and
keeps what was typed. Without JavaScript the form still posts, with the browser's
own validation.

## Motion

Entrance animations play on the first load of each page in a browser tab; later
loads in that tab start finished. Sections fade up as they scroll into view.
Reduced-motion visitors get none of it.

## Old addresses

`/freelance` redirects to the home page, and `/christopher-meyer-resume.pdf`
redirects to the current resume file.

## Content rules

See [AGENTS.md](../AGENTS.md#content-rules).

## Out of scope

Analytics snippets in source (Cloudflare Web Analytics is switched on in the
Cloudflare dashboard), a CMS, comments, and pricing.
