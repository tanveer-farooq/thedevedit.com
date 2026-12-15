# TheDevEdit — static design prototype

Upload the contents of this folder to the root of a GitHub Pages repo, served at the domain root (thedevedit.com). Pages use root-absolute paths (`/support.js`, `/content.js`), so a project subpath like `user.github.io/repo/` won't work, and neither will a `/docs` folder.

- `index.html` is the homepage (formerly `Home 3.dc.html`, which now redirects to `/`).
- `.nojekyll` stays at the root so GitHub Pages serves every folder as is.
- Pages must be served over http(s); opening files directly from disk won't load shared header/footer.
- Concept homepages: `Home.dc.html`, `Home 2.dc.html`, `Home 4.dc.html`.

## URLs

Every URL is lowercase, hyphenated and ends in a slash. Posts sit at the root, never inside a category or type folder.

| Page | URL | Template |
|---|---|---|
| Category hub | `/testing/` | `Category Hub.dc.html` |
| Post type page | `/tools/`, `/reviews/`, `/alternatives/`, `/compare/` (filter: `?category=testing`) | `Index.dc.html` |
| Tools post | `/ai-tools/` (no "best", year or count) | none: static page in its folder, "Cards" layout (see below). The `/automation-testing-tools/` sample still uses `Listicle.dc.html` |
| Review | `/playwright-review/` | `Review.dc.html` |
| Alternatives | `/browserstack-alternatives/` | none: static page in its folder, "Switch" layout copied from `/pinecone-alternatives/` (see `page-structures.md` section 4) |
| Comparison | `/cypress-vs-playwright/` (tools in alphabetical order) | none yet |
| How we test | `/how-we-test/` | `How We Rank.dc.html` |
| Info pages | `/about/`, `/contact/`, `/advertise/`, `/editorial-policy/`, `/privacy-policy/`, `/cookie-policy/`, `/terms-and-conditions/`, `/accessibility/`, plus `404.html` | none: static page in its folder, styled by `info.css`. Names, emails and legal facts come from `SITE` in `content.js` |
| Authors | `/authors/` and `/authors/zaid-bin-ashraf/` (`author="<slug>"` on the import; data in `AUTHORS` in `content.js`) | `Author.dc.html` |

Each clean URL is a folder holding a small `index.html` that imports its template with `<dc-import>` and sets the page `<title>`. To add a page, copy one of those folders and change the title and import. The old `.dc.html` addresses redirect to their clean URLs.

## Cookies and llms.txt

- `consent.js` (loaded by `Site Footer.dc.html`) shows the cookie banner. The site has no optional services yet. Load any analytics, ad or embed script only through `window.tdeConsent.onAccept(...)`, raise `VERSION` in that file, and update `/cookie-policy/` and `/privacy-policy/`.
- `llms.txt` lists every published page except samples and previews. After publishing, run `python build-llms.py`: it adds new articles from their title and meta description and keeps existing lines as written.
- `sitemap.xml` is generated: run `python build-sitemap.py` from the repo root after publishing or updating pages, and commit the result. Preview and sample folders are skipped (`EXCLUDE` in the script). `robots.txt` points to it.

## Prerendered homepage

`index.html` is built by `prerender.mjs`, so its content is in the HTML before any JavaScript runs. Needs Node 22+ and Chrome.

- Run `node prerender.mjs index.html` after changing `content.js`, `Site Header.dc.html` or `Site Footer.dc.html`, and commit the result. Otherwise crawlers see the old content.
- To edit the homepage, change the template inside `<script id="dc-source">` (or the script below it), then run the same command. Don't edit `#dc-prerender`: it is overwritten.
- `node prerender.mjs --restore index.html` puts the plain template page back.

## Category hubs

Each hub (`/testing/`, `/ai/` …) uses `Category Hub.dc.html`, laid out as a buyer's guide to the whole category. Top to bottom: headline, a **search box** (matches the category's tools, rankings, reviews, comparisons and alternatives as you type; Enter opens the top match, Esc clears), the byline, **Our picks** (reviewed tools by score, with a "best for" label), **Compare at a glance**, **Which type of tool do you need?** (each ranking with a one-line summary, plus its top three once that list is published), **How we score**, comparisons and alternatives, FAQs and **Recently updated**.

- Copy for each category lives in `HUBS` in `content.js`: `types` (one line and top three per ranking), `bestFor` (label per reviewed tool) and `faqs`. The page's data comes from `hubModel()` in the same file.
- When you publish a new Tools list or review in a category, add its entry to `types` or `bestFor`, or the hub shows it without a summary or label.
- The byline lists the authors in `AUTHORS` whose `beats` include the category, otherwise both authors.
- Copy on hubs must match how the published pages say they were scored (official docs and pricing), so don't claim hands-on tests there.

Design options that weren't chosen stay up for reference at `/hub-preview/` (Editorial, Finder, Scoreboard; `?category=` switches category). `/hub-preview/guide/` shows the live template.

## Tools posts

All 23 published Tools posts (`/ai-tools/`, `/siem-tools/` …) use the "Cards" layout in its soft version, taking the hubs' look: stone page, white rounded cards, serif headings, yellow "best for" tags, a facts box in the header. Top to bottom: intro, short answer and three picks, the comparison table (filters, sort, tick up to 3 to compare side by side), the reviews (summary, screenshot, labelled sections, pros and cons, score breakdown), FAQs, author box and the listing CTA.

- Each post is a static page in its own folder. To add one, copy an existing post's folder and change its `<head>`, content and the `TOOLS` data in its script.
- The table's columns come from the page: most posts have Pricing, Deployment, SSO and Score; `/ai-tools/` has no SSO column.
- Logos come from `LOGOS` in `content.js`; tools without one show their initials. After building or copying any page, run `node tech-listicle-team/scripts/apply-logos.mjs <slug>` so every tool in `LOGOS` shows its logo (`--check` lists what it would change). `missing-logos.md` lists the tools that still need one.

The other design options stay up for reference at `/tools-preview/` (Guide, Editorial, Cards, Bold, and the Cards variations Soft, Compact, Scorecard and Blue), all built from the original `/ai-tools/` content.

To keep hubs from competing with their own pages:
- A hub owns its whole category. No Tools post may cover a whole category: "Cyber security tools" and "Computer security software" overlap with `/security/` and should be folded in or narrowed.
- A hub only summarises. The field guide gives a type 1–2 lines and three names, then links out. The full ranking of a type lives only on its Tools post.
- A post sits on at most two hubs (`cat` plus one `also`), so hubs don't fill up with the same pages.

Posts live in `content.js`, each tagged with one main category (`cat`), one type (`type`) and, at most, one extra category hub to appear on (`also`). A tool keeps the same slug in its review, alternatives and comparison URLs.
