# Christopher Meyer — Developer Portfolio

Personal portfolio and blog at [christophermeyer.dev](https://www.christophermeyer.dev):
who I am, projects, experience, a contact form, and write-ups under `/blog/`.

Hand-written HTML with one stylesheet and one script. There is no framework,
package manifest or build step; `site/` is served as-is by Cloudflare Pages.

## Run locally

```bash
npx wrangler pages dev site --port 8788 --ip 127.0.0.1 --compatibility-date=2026-06-01
```

Open [http://127.0.0.1:8788/](http://127.0.0.1:8788/). This runs locally and does
not deploy. Wrangler emulates what Pages does in production: directory URLs, the
custom 404, `_headers` and `_redirects`. A generic static server (for example
`python3 -m http.server` from `site/`) is enough for layout work but not for
checking routes, redirects or headers.

No environment variables are needed. The contact form's Web3Forms access key is a
public key and sits in a hidden input in `site/index.html`.

## Files

```text
site/                          # served as-is; nothing outside it is served
  index.html                   # /  (hero, projects, experience, toolbox, contact)
  blog/index.html              # /blog/  (post list, newest first)
  blog/<slug>/index.html       # /blog/<slug>/  (one folder per post)
  404.html                     # unmatched paths, HTTP 404
  styles.css                   # the only stylesheet
  main.js                      # the only script, shared by every page
  images/, favicon.svg
  images/og/                   # 1200×630 link-preview cards, one per page
  Christopher_Meyer_resume.pdf
  _headers, _redirects         # Pages security headers and old-URL redirects
  robots.txt, sitemap.xml
  llms.txt, llms-full.txt      # Markdown summary and full text for AI agents
tools/og-card.html             # template the preview cards are made from (not served)
```

Copy lives directly in the HTML. To add a blog post: copy an existing folder
under `site/blog/`, add a row at the top of `site/blog/index.html`, add the URL
to `site/sitemap.xml`, give the post its own link-preview card (below), and
update the machine-readable copies (below).

### Machine-readable copies

`site/llms.txt` (summary) and `site/llms-full.txt` (full portfolio, the Kerry
Ritter recommendation and the Procks write-up) are Markdown files kept up to date
by hand; nothing generates them. When the copy they repeat changes, change them
too. They follow the same [content rules](./AGENTS.md#content-rules) as the
pages. List a new post under `## Pages` in `llms.txt`.

The home page and each post also carry a JSON-LD block in `<head>`. In a copied
post, change its type, headline, description, URL, image and dates, and keep the
`llms.txt` alternate link. When you change a post's "Last updated" date, change
`dateModified` as well.

### Link-preview cards

Each shareable page has a canonical link and Open Graph and X card tags in its
`<head>`, pointing at its card in `site/images/og/`. In a copied post, change the
URL, title, description, dates and image in those tags. Make the card with any
Chrome or Chromium, from the repository root:

```bash
chromium --headless --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=10000 \
  --screenshot=site/images/og/<slug>.png \
  "file://$PWD/tools/og-card.html?path=~/blog/<slug>&title=<Post title>"
```

Write `&` or `#` in a title as `%26` or `%23`. `?kind=home` makes the home card.
Cards carry no date, so only a new title needs a new card.

When you change a post enough to matter, set its "Last updated" date: the
`<time>` under the title, `article:modified_time`, and the date in its
`site/blog/index.html` row.
After a deploy, LinkedIn keeps an old preview for about a week; paste the URL into
LinkedIn's Post Inspector to refresh it.

## Verify changes

There is no test suite. Against the local Wrangler server:

- Look at screenshots at phone, tablet and desktop widths (360, 390, 768, 1280px
  and one wide screen) in both themes. Entrance animations never finish in
  headless Chromium; pass `--force-prefers-reduced-motion` to screenshot settled
  pages.
- At phone width, open the header menu, follow a link from it, and check that the
  links still show with JavaScript turned off.
- Check routes, redirects and headers:

  ```bash
  curl -I http://127.0.0.1:8788/
  curl -I http://127.0.0.1:8788/blog/procks/
  curl -I http://127.0.0.1:8788/freelance                      # 302 to /
  curl -I http://127.0.0.1:8788/christopher-meyer-resume.pdf   # 301 to the current PDF
  curl -I http://127.0.0.1:8788/a/b/c/missing                  # 404
  curl -I http://127.0.0.1:8788/llms.txt
  curl -I http://127.0.0.1:8788/llms-full.txt
  git diff --check
  ```

- After editing JSON-LD, check that every block parses:

  ```bash
  python3 - <<'PY'
  import glob, json, re
  for f in glob.glob("site/**/*.html", recursive=True):
      for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', open(f).read(), re.S):
          json.loads(block)
          print("ok", f)
  PY
  ```

- Test the contact form with the network call mocked. **Do not send real test
  emails without the owner's approval.**

## Hosting and deployment

Cloudflare Pages project `developer-portfolio-site`, connected to this GitHub
repository: no build command, output directory `site`. **Every push to `main`
goes live** on `christophermeyer.dev` and `www.christophermeyer.dev`. A push to
any other branch builds a preview at its own `pages.dev` address.

## Documentation

- [AGENTS.md](./AGENTS.md): rules and gotchas; read before editing.
- [Product](./docs/PRD.md): audiences, pages and behavior.
- [Architecture](./docs/ARCHITECTURE.md): structure, decisions and what is still unverified.
