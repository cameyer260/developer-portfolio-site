# Architecture

How the site is built and why. For behavior, see [PRD.md](./PRD.md).

## Static delivery

`site/` is published as-is by Cloudflare Pages: no build command, output directory
`site`. The Pages project `developer-portfolio-site` is connected to this GitHub
repository, so a push to `main` is a production deploy and a push to any other
branch builds a preview.

Pages serves `blog/index.html` at `/blog/` and redirects `/blog` to it. Because
`404.html` exists, unknown paths return it with HTTP 404 instead of falling back
to the home page.

## Pages and repeated markup

Every page is a complete HTML file. The `<head>` theme script, the header, the
footer and the icon sprite are copied by hand into each page; there are no
includes or generator. A change to any of them goes in every page: `index.html`,
`blog/index.html`, each `blog/<slug>/index.html` and `404.html`.

The home page uses relative asset paths. Blog pages and the 404 use root-absolute
paths so they work at any depth.

## Styles

One file, `styles.css`, organized by commented sections (header, hero, sections,
projects, experience, contact, blog, long-form reading, figures, form, footer).
Colors are custom properties on `:root`, overridden under
`html[data-theme="dark"]`.

The header links sit inline from 760px; below that they move into the menu
panel.

Blog layout: pages run the full site width. Post text keeps a readable measure
(`--measure`), figures may be wider than the text (`--fig-w` times `--fig-scale`),
and from 1200px a sticky table of contents sits in a second column.

Fonts are IBM Plex Sans and IBM Plex Mono, loaded from Google Fonts.

## Script

One file, `main.js`, a single plain function shared by every page. It handles:

- the theme switch (the choice is stored in `localStorage`);
- the header menu below 760px (open, and close on a link, an outside tap or
  Escape);
- the typed header prompt and the header eyes;
- the hero dot-matrix eyes and the halftone band, both drawn on canvas;
- scroll reveal;
- the contact form.

The inline `<head>` script sets the theme before first paint, adds a `js` class
to `<html>`, and records which pages this tab has already seen in
`sessionStorage`. `styles.css` reads the `js` class to show the menu button, the
theme switch and the typed prompt only when `main.js` will run them; without it
the header links wrap onto a second row and the full name shows. It adds `site-seen` and
`page-seen` classes that `styles.css` and `main.js` read to skip entrance
animations on later loads. Looping animations keep their timing across page loads
the same way.

## Blog figures

Figures are inline SVG in the post's HTML, styled by the `.fig` classes so they
follow the theme. Each figure sets `--fig-w` to its drawing width. A figure never
renders narrower than 90% of that width, so its lettering stays legible; on
phones it scrolls sideways in a strip that runs to the screen edges.

## Link-preview cards

The cards in `site/images/og/` are screenshots of `tools/og-card.html`, a
standalone page that draws the header prompt with the pixel eyes, the hero
photo and a frozen halftone band, in the site's dark-theme colors and fonts.
Query parameters choose the home card or a page card (path, title, optional
lede). Cards carry no date, so updating a post does not need a new card. The
template sits outside `site/` so it is never served, and making a card is a
manual Chromium screenshot (see the README), not a build step. PNG keeps the
lettering sharp; each card stays at about 250 KB or less, because some
messengers skip larger preview images.

## Contact form

The form posts to Web3Forms (`https://api.web3forms.com/submit`). `main.js`
validates, sends it with `fetch` and shows the result in `#form-status`. Without
JavaScript the form posts natively and Web3Forms shows its own confirmation page;
`main.js` sets `noValidate`, so the browser's validation only applies without it.

The hidden `access_key` is Web3Forms' public key, safe to ship in HTML. The hidden
`botcheck` checkbox is Web3Forms' honeypot.

## SEO, caching and security

- `_headers` sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options:
  DENY` and a `Permissions-Policy`. Nothing is content-hashed, so nothing gets a
  long cache lifetime; Pages' default revalidation applies
  (`max-age=0, must-revalidate` with an ETag). Browsers keep every file but ask
  on each visit whether it changed, and an unchanged file costs an empty 304.
- That revalidation holds on `christophermeyer.dev` only because the Cloudflare
  zone's **Browser Cache TTL** is set to **Respect Existing Headers** (since
  2026-12-06). Any other value overrides Pages for CSS, JS, images, the PDF and
  `robots.txt` (not HTML): at the previous 4 hours, returning visitors got new
  HTML with old CSS and JS for up to 4 hours after a deploy. `pages.dev`
  addresses are not affected by the zone setting.
- `_redirects` keeps the previous site's addresses working.
- `robots.txt` allows everything and points to `sitemap.xml`, which lists the home
  page and each blog page on `https://www.christophermeyer.dev`. Its
  `Content-Signal: search=yes, ai-input=yes, ai-train=yes` line
  ([contentsignals.org](https://contentsignals.org/)) allows search indexing, use
  as input to AI answers, and AI training.
- Each shareable page (home, blog index, each post) has a canonical link to its
  `www` address and Open Graph and X card tags. Each points at a 1200×630 PNG in
  `images/og/`. The 404 has none. There is no Content-Security-Policy yet.

## Agent-readable content and structured data

- `llms.txt` follows the [llms.txt format](https://llmstxt.org/): a title, a
  quoted summary, the key facts, then lists of links. `llms-full.txt` holds the
  portfolio text, the full recommendation and the Procks write-up, with each
  figure replaced by its caption and `aria-label`. Both are static files copied
  from the HTML by hand, so they can drift: update them with the pages.
- The home page, blog index and each post link to `llms.txt` with
  `<link rel="alternate" type="text/markdown">`. The 404 does not.
- JSON-LD in `<head>`: the home page has a `Person` and a `WebSite`; the Procks
  post is a `TechArticle` and Hello world a `BlogPosting`. Each post's author
  uses the same `@id` as the home page's `Person`
  (`https://www.christophermeyer.dev/#person`). The blog index has none.

## Verification status

Checked on the local Wrangler server (2026-12-06):

- Routes, the two redirects, the deep-path 404 and the response headers.
- The contact form with the network call mocked: empty and invalid input, the
  sending state, success, an API failure and a network failure.
- Phone layouts (320, 360, 390px) and tablet (768px) in both themes; the header
  menu opening, closing on a link, an outside tap and Escape, the theme switch
  inside it, and the no-JavaScript header. Checked in headless Chromium with a
  touch viewport, not on a physical phone.

Not verified:

- **Real email delivery.** No real message has been sent through the form. After
  a deploy, the owner sends one message and confirms it arrives.
- Production routing and headers, which need a check after each deploy that
  touches `_headers` or `_redirects`.

## Decisions and why

- **Hand-kept `llms.txt` files:** generating them would need a build step. The
  cost is remembering to update them when copy changes.
- **Search, AI input and AI training all allowed in `robots.txt`:** the owner's
  choice.
- **No build step or framework:** the site is a few pages; hand-written files are
  easy to read, change and host, and there is nothing to break at deploy time.
- **One stylesheet and one script:** every page shares the same look and
  behavior, and one cached file each keeps page loads cheap.
- **Repeated header and footer instead of includes:** includes would need a build
  step. The cost is remembering to edit every page.
- **A menu panel below 760px:** the name, eyes, four links and theme switch don't
  fit on one row on a phone, and the links have to stay reachable there.
- **One preview card per page, not one for the whole site:** a shared post
  should show its own title.
- **Dark cards with the photo on every card:** the owner's choice. A face and the
  coral offset read at feed size; the large dot-matrix eyes were dropped from the
  cards because a second pair crowded the photo, and the small header eyes stay.
- **Web3Forms:** a contact form with no server to run. The key is public, so no
  secret has to be managed.
- **Old URLs redirect instead of 404:** the resume address and `/freelance` were
  shared publicly before this version of the site.
- **`/freelance` redirects with 302, not 301:** a freelance page may come back.
- **Revalidate instead of content hashing:** hashed file names would need a
  build step to rename files and rewrite every page. For one small stylesheet and
  one small script, a 304 per file on repeat visits costs little, and every
  deploy shows at once.
- **Deploy by push:** Pages builds from GitHub, so the repository is the record of
  what is live.
