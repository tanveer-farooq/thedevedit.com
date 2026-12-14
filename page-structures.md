# TheDevEdit page structures

The standard layout for the four post types on TheDevEdit. Every new post of a type follows its structure here, section by section, in the same order.

| Type | Reference page | Layout | Built as |
|---|---|---|---|
| Tools (best-of list) | `/ai-tools/` | "Cards" | static page in its folder |
| Review | `/ollama-review/` | "Split" | static page in its folder |
| Comparison | `/cursor-vs-github-copilot/` | "Duel" | static page in its folder |
| Alternatives | `/pinecone-alternatives/` | "Switch" | static page in its folder |

These four pages, as Tanveer pushed them (2026-11-18 to 2026-12-01), are the final structures. The old samples `/automation-testing-tools/` and `/playwright-review/` still run on the `.dc.html` templates; don't copy them.

Writing rules (voice, banned words, sourcing, SEO/AEO/GEO) live in `tech-listicle-team/content.md`. This file only covers what goes on the page and in what order.

Keywords live in [`tech-listicle-team/keywords.md`](tech-listicle-team/keywords.md), the keyword memory. It has every live page with its URL, primary and secondary keywords, fan-out queries and latest `/devedit-article-score` result. Add a page there when it goes live (`node tech-listicle-team/scripts/build-keywords.mjs`).

---

## 0. Rules for every post type

### URL and slug

- Lowercase, hyphenated, ends in a slash. Posts sit at the root, never inside a category folder.
- Tools: `/<topic>-tools/`. No "best", no year, no count in the URL (`/automation-testing-tools/`, not `/best-10-automation-testing-tools-2026/`).
- Review: `/<tool>-review/`.
- Comparison: `/<tool-a>-vs-<tool-b>/`, tools in **alphabetical order** (`/cypress-vs-playwright/`, never `/playwright-vs-cypress/`).
- Alternatives: `/<tool>-alternatives/`.
- A tool keeps the same slug everywhere: `playwright-review`, `playwright-alternatives`, `cypress-vs-playwright`.

### Links and sources (user, 2026-12-11; replaces the 2026-11-18 citation rule)

Applies to every page type. `scripts/fix-links.mjs` enforces it, and every build script runs it before writing a page.

- **No inline links to vendor or docs pages** in the content. State the fact in plain text.
- **No citation numbers** (`[1]`) and no numbered source list.
- **Sources (`#sources`)**: H2 `Sources` under the FAQ with one sentence naming the kinds of official pages used, without links in the sentence (reviews add a link list under it, see below). Review: "We built this review from <Tool>'s official pricing pages, documentation and changelogs, checked on the date in the byline." Other pages: "We built this page from each vendor's official …".
- **Review pages (user, 2026-12-14):** under that Sources sentence, add `<ul class="src-list">` with one `<li>` per official page used (pricing, docs, trust or security, changelog), each `<a href="…" rel="nofollow noopener">` with a short label. Name the check date (YYYY-MM-DD) in the sentence. Still no inline vendor links and no citation numbers in the content. `fix-links.mjs` keeps this list.
- **Disclosure (reviews, user 2026-12-14):** one line under the byline: "No sponsored placements or affiliate links on this page." Never add ranking, commission or hands-on wording.
- **Don't link a tool just because it is mentioned.** Internal links go only where the reader would click next: Alternatives cards, one FAQ link to a related comparison or review, the "compare more" box, and card buttons. Each URL once per page, anchor text 3 words at most.
- **Outside links that stay** (Visit buttons) carry `rel="nofollow noopener"`.
- **No "hands-on" wording**, not even negated ("not hands-on tests", "No hands-on testing"). Say what the page is built from instead. `lint-draft.mjs` fails it.

### Registration in `content.js`

Each post is one entry with:
- `cat`: one main category (`testing`, `ai`, `dev-tools`, `devops`, `data`, `security`, `it-management`, `productivity`)
- `type`: `tools`, `reviews`, `compare` or `alternatives`
- `also`: at most one extra category hub to appear on
- `title`, `summary` (one line for cards), `date`, and for reviews `tool` and `rating`

### Page wrapper

Each clean URL is a folder with one self-contained `index.html`: its own `<head>` (title, meta description, canonical, robots, JSON-LD), styles and content. It imports only the shared `Site Header`, `Breadcrumb` and `Site Footer` with `<dc-import>`. To add a post, copy the reference page of its type and change its `<head>`, content and data.

### Shared building blocks

These appear on several post types. Use the same wording and format each time.

| Block | What it holds |
|---|---|
| **Eyebrow label** | Small mono label, only where the type's section names one (for example `VERDICT`, `THE SHORT ANSWER`, `REVIEW · AI & LLMS`), written `SECTION NAME` with **no `//`** (user, 2026-11-15), for example `THE SHORT ANSWER`. In final.md the `// NAME` lines are only section markers for the converter. |
| **Byline row** | Tools pages use the facts box instead (1.1). Other types: avatar, author name (see `tech-listicle-team/queue.md` rule 3), `Updated <MON DD, YYYY>`, read time and "reviewed from official docs and pricing" (alternatives also give the tool count and the date prices were checked). |
| **Trust line** | Not used on any post type. The method and the disclosure sit in the "How we rank" notes (1.3, 4.2), the review's "How we score" note (2.7) and the byline, which says "reviewed from official docs and pricing". |
| **Updated date** | `UPDATED <MON DD, YYYY>` at the top of the page (in the facts box on tools pages). |
| **Score** | **Only on review pages** (user, 2026-12-05), one decimal out of 10 (`9.4 /10`). A tool has one score, set by its review; `content.js` carries the same number. Tools, comparison and alternatives pages show **no tool scores in any form**: no rings, score columns, breakdowns, "full marks", "scores 9 on…", "(8.6/10)" in text, meta or JSON-LD. They rank tools with the internal rubric in research.md and explain the order in words. Link to the tool's review where one is live. |
| **Price note** | Every price table ends with what was priced and when ("Prices checked by hand on Sep 26, 2026. Annual billing, entry paid plan."). |
| **Terminal block** | Not on any current layout. Use one only for a real test run we did, never for sample results. |
| **FAQ** | Keyword-led heading `FAQs about <topic>` (user, 2026-11-15, replaces "Questions people actually ask"), 4 to 5 questions as an accordion. Each answer opens with a one-sentence direct answer and runs 2 to 3 sentences, 60 words at most. |
| **Sponsored box** | Clearly labelled `SPONSORED` / `AD`, with "Sponsorship never affects our rankings." Never inside a ranking or verdict. |
| **Tool initials** | The tool's logo from `/logos/` whenever it has an entry in `LOGOS` in `content.js`; a two-letter mark (`Pw`, `Tm`, `Cy`) only when it has none. Run `tech-listicle-team/scripts/apply-logos.mjs <slug>` after building or copying a page. |

### Writing style and content limits (user, 2026-11-14)

Every post type follows these. The model is the rhythm of CTO Club's best-of pages (for example thectoclub.com/tools/best-asset-management-software/): short blocks, labelled fields, bullets and white space, so a long page never feels content heavy. Take the rhythm only, never their wording, examples or claims.

- **No chunky paragraphs.** A paragraph is at most **2 sentences and 45 words**, anywhere on the page. Split longer text at a sentence end. The build also splits any longer paragraph, but write it short in the first place.
- **Short sentences.** About 12 to 18 words on average, none over 30. No stacked fragments or slogans for rhythm.
- **Break the content.** Any run of 3 or more features, steps, pros, cons or criteria is a bullet list, not a sentence. One idea per bullet.
- **Labelled fields over prose.** Reviews use the fixed field labels in 1.4 (and 4.4), each with its own length cap, instead of free-form paragraphs.
- **Say it once.** A fact stated in one field is not repeated in another. The card lead, Why we picked it and the FAQ each say something new.
- **Lengths per block** are set in each section below. When a cap and the content disagree, cut words, never documented facts.

---

## 1. Tools page (best-of list)

Reference: **`/ai-tools/`** (live page, "Cards" layout, soft version). Every published Tools page uses it. The `/automation-testing-tools/` sample is the old layout; don't copy it.

**Purpose**: rank N tools for one job by the same rubric. Default N is 7, and never more than 7 (user rule, 2026-11-14).

**Build warning:** `build-tools-page.mjs` still outputs the previous look. Update it to match the markup of `/ai-tools/` before building or rebuilding a Tools page, or that page will revert. Until then, add a page by copying an existing Tools folder and changing its `<head>`, content and `TOOLS` data. The other design options are at `/tools-preview/`.

**Not on the page:** `//` in labels, a trust line, "How we evaluated", "Also considered", "How to choose", a Show more toggle.

### Page title and meta

- `<title>`: `Best <topic> | TheDevEdit`
- Meta description: what is ranked, the count, how it was scored, when prices were checked (no scores)
- `robots`: `noindex` until the user says otherwise; `canonical` is the page URL
- JSON-LD: `Article`, `ItemList` (one entry per tool, in rank order) and `FAQPage` (same text as the visible FAQ)
- H1: `The <N> best <topic> for <year>` (the number must equal the number of tools reviewed)

### Section order

1. Header: breadcrumb, H1, dek, facts box (1.1)
2. The short answer + 3 quick picks (1.2)
3. Comparison table + notes (1.3)
4. The reviews, one card per tool (1.4)
5. FAQ, then Sources (1.5)
6. About the author + listing CTA (1.6)

Beside the main column: left and right sidebars (1.7). Layout, type and colour are in 1.8.

#### 1.1 Header

White full-width band: text on the left, facts box on the right.

- **Breadcrumb**: `Home › <Category> › Best <topic>`
- **Eyebrow** (blue): `BEST-OF LIST · <CATEGORY>`, for example `BEST-OF LIST · AI & LLMS`. The updated date is in the facts box.
- **H1**: serif, with `for <year>` in grey: "The 7 best AI tools for 2026"
- **Dek**: 3 lines ideal, 4 at most on desktop.
  - About 30 to 40 words, never over 48 words or 290 characters.
  - Says what the list covers (and leaves out) and how it was ranked ("ranked from vendor docs", never "scored").
- **Facts box**:

  | Row | Example |
  |---|---|
  | Avatar, author and `UPDATED <MON DD, YYYY>` | Zaid Bin Ashraf, UPDATED NOV 14, 2026 |
  | Tools ranked | 7 |
  | Read time | 10 min |
  | Prices checked | Nov 14, 2026 |

#### 1.2 The short answer (`#summary`)

- **Answer card**: white with a yellow left edge. Eyebrow `THE SHORT ANSWER`, then serif text with no H2.
  - 3 to 5 lines: 35 to 58 words, 370 characters at most.
  - Names the #1 pick and why (no score), then "Pick X if…" for one or two other needs.
- **3 quick-pick cards**, same height and same content length:

  | Part | Limit |
  |---|---|
  | Yellow corner tab (`BEST OVERALL`, `BEST FOR CODING`) | 20 characters at most, one line |
  | Logo or initials + tool name | 1 to 2 lines |
  | Why line | 45 to 60 characters |
  | Buttons | `Visit site ↗` (black pill) and `Review →` (blue link to the tool's card), at the bottom of the card |

#### 1.3 Comparison table (`#compare`)

- **H2: keyword-led**, `Best <topic> compared`, no eyebrow. Never `All 7 at a glance`. Beside it: "Tick up to 3 tools to compare side by side".
- **Filter pills**: `All`, plus only the ones that split the tools (`Free tier`, `Self-hosted option`, `Business plan with SSO`).
- **Sort**: `Our ranking`, `Price, low to high`.
- **Columns**, in this order:

  | Column | What it shows |
  |---|---|
  | (checkbox) | Adds the tool to the compare tray |
  | Tool | Rank (`01`), logo or initials, name in bold, a grey 2 to 4 word best-for line without "Best for" |
  | Pricing | Entry paid plan in bold with its billing basis; a green `✓ Free tier` line, or a short grey note when free use has a condition |
  | Deployment | `Cloud`, `Self-hosted`, `Cloud (desktop app)` |
  | SSO | Most pages have it; `/ai-tools/` does not |
  | (button) | `Visit ↗` |

- The whole tool cell links to that tool's review card.
- On narrow columns and phones each row stacks into a card, with no horizontal scroll.
- Empty state: "No tools match this filter."
- **Notes under the table, 2 short blocks:**
  1. Price note: checked when, where, currency, billing basis and any exception.
  2. **How we rank:** "we compare <criteria, no weights> from official docs and pricing." · what "We found no" means · ""

#### 1.4 The reviews (`#reviews`)

**H2: keyword-led**, `The <N> best <topic>, reviewed`, no eyebrow. One white card per tool (`#tool-<id>`), in rank order. Everything about the tool sits inside its card:

1. **Head**: logo or initials, `No. 01` with a yellow best-for tag, **H3 tool name** (serif). No score ring.
2. **Summary strip** (tinted): the lead on the left, `Visit <Tool> ↗` on the right
3. **Screenshot** with caption
4. **Overview** (optional), 1 short paragraph
5. **Labelled rows**: H4 label on the left, content on the right
6. **Pros and Cons**: two boxes side by side, green and red tint

**The lead** is one sentence of 15 to 24 words, 95 to 145 characters (2 to 3 lines). It opens with "<Tool> is" and gives a direct definition plus the main finding.

**Image**, set by `images: screenshot` or `images: logo` in the brief:
- **screenshot**: the tool's public product page or homepage, captured by us at 1280×800, WebP, 150 KB at most, at `/images/<slug>/<tool-id>.webp`.
  - Alt: `<Tool> product page` or `<Tool> homepage`.
  - Caption: `<Tool> page on <domain>, captured <date>` or `<Tool> homepage on <domain>, captured <date>`.
- **logo**: for SDKs, frameworks and APIs, or when the page shows nothing useful. Use the vendor's official logo, saved to `/logos/`.
- Leave the image out when a site blocks capture and no logo suits (ChatGPT and Claude on `/ai-tools/`).
- Never use an image that names or shows an excluded vendor.

**H4 labels** are written in sentence case in the HTML (`Why we picked it`, `Who it's for`); the stylesheet shows them as small mono caps.

| Field (H4) | What to write | Limit |
|---|---|---|
| Overview (optional, no heading) | What the lead didn't say, such as a rename | 1 paragraph, 2 sentences, 45 words at most |
| Why we picked it | The documented reasons it ranks here, tied to the criteria where it is strongest, in words ("strongest on entry access", never "full marks" or "scores 9") | 2 to 3 sentences in 1 to 2 short paragraphs, 70 words at most |
| Who it's for | The team or user type it suits | 1 sentence, 25 words at most |
| Standout features | Bullets: feature name in bold, then what it does, from the vendor's docs | 3 to 5 bullets, 20 words at most each |
| Integrations | "Integrations include A, B, C…" from the vendor's docs; allowed vendors only | 1 line, 4 to 8 names |
| Pricing | "As of <Mon YYYY>, …": free tier or not, entry paid price, billing basis | 1 line, 30 words at most |
| Topic field (optional) | One extra field when the topic needs it, such as `Free plan` on a free-tools list | 1 line, or 2 to 4 bullets |
| Pros | Documented strengths | 3 bullets, 12 words at most each |
| Cons | Documented limits | 3 bullets, 12 words at most each |

- **Length per tool:** about 180 to 260 words below the lead, with no free-form extra paragraphs.
- **Say it once.** The lead, Why we picked it, Pros, Cons and the FAQ each add something new.
- **Markdown shape in final.md.** The converter reads exactly this shape. Labels stay in caps here, and `// NAME` lines are section markers the page never shows.

  ```markdown
  <card lead: one sentence, 15 to 24 words>
  <!-- END OF CARD -->
  <optional overview, 1 short paragraph>

  - **WHY WE PICKED IT:** …
  - **WHO IT'S FOR:** …
  - **STANDOUT FEATURES:**
    - **Feature name:** what it does.
  - **INTEGRATIONS:** Integrations include …
  - **PRICING:** …
  - **PROS:**
    - …
  - **CONS:**
    - …
  - **SCORE BREAKDOWN:** Criterion 9.5 · Criterion 9.0 · …
  ```

  The lead-line score (`**9.5 /10**`) and the `SCORE BREAKDOWN` line are **internal**: `lint-draft.mjs` checks the rubric math and the ranking order from them, and the page never shows them (user, 2026-12-05). The lint fails any other text that carries a score.

- The full rubric (weights, scoring rules and every tool's scores) and the tools that missed the list stay in research.md. Nothing from it is published except the criteria names in "How we rank".
- `TOOLS` data per tool (table and compare): `k, rank, rankLabel, name, bestFor, price, freeTier, freeLabel, deployment, sso, priceSort, site` (no `score` or `scoreLabel`)

#### 1.5 FAQ (`#faq`)

- **H2**: `FAQs about <topic>`, no eyebrow
- 4 to 5 questions people search for, as an accordion (H3 questions, first one open).
- Each answer opens with a one-sentence direct answer, then 1 to 2 more sentences, 60 words at most in total.
- Question pattern:
  - What is the best <topic> for <common need>?
  - Is there a free <topic>?
  - How do <topic> differ from <neighbouring category>?
  - <Tool A> or <Tool B>? (link to the comparison page when it is live)

**Links and sources:** see section 0, "Links and sources".

#### 1.6 Footer blocks

- **About the author**: avatar, `ABOUT THE AUTHOR`, name, 1 to 2 sentences
- **Listing CTA** (yellow card): "Built a <topic> tool? Send it in." / "We review every submission against the same rubric. Listing is free." → `Get your tool listed`

#### 1.7 Sidebars and interactive parts

- **Left (sticky)**: `ON THIS PAGE` (The short answer · the table H2 · The reviews · FAQ · Sources) and `JUMP TO TOOL` (ranked list)
- **Right (sticky)**: the labelled sponsored slot ("Sponsorship never changes a rank, a score or a review.") and the newsletter box ("The Tuesday Table"). No sponsor box sits between the table and the reviews.
- **Compare tray**: with 1 to 3 tools ticked, a bar shows `n/3`, the names, `Clear` and `Compare`. The side-by-side view shows best for, pricing, free tier, deployment and Visit site.
- **Links**: Visit buttons use `rel="nofollow noopener"`; source links use `rel="noopener"`. Both open in a new tab.

#### 1.8 Layout and look

| Part | Rule |
|---|---|
| Width | 1320px, 3 columns: 180px · main · 260px, 48px gap |
| Colours | Stone page `#F5F4F0`, white cards, black `#121212`, yellow `#FFCD00` for tags, picks and CTA, blue `#336EF6` for the eyebrow and `Review →` |
| Cards | 16px corners, thin `#ECEAE4` border, soft shadow; pill buttons and filters |
| Headings | Newsreader serif: H1 40 to 64px, H2 34px (28px on phones), H3 32px (26px on phones) |
| Serif text | The short answer (21px) and review leads (18px) |
| Body and labels | BDO Grotesk for body (about 15 to 16px), Space Mono for labels and tags, JetBrains Mono for numbers |
| Up to 1100px | Left sidebar hidden; facts box moves under the dek |
| Up to 860px | One column; right sidebar moves below the content |
| Up to 620px | 16px side padding; row labels stack above their content; Pros and Cons stack |

---

## 2. Review page

Reference: **`/ollama-review/`** (live page, "Split" layout, user 2026-11-23). The 13 docs-based reviews use it as static pages. `/playwright-review/` is the old hands-on sample: it shows the Split look through `Review.dc.html`, but its tabs and test results are sample content, so don't copy it.

**Purpose**: one tool, scored from its official docs and pricing pages, with a verdict you can act on.

**Build warning:** `build-article-page.mjs` still outputs the previous look. Update it to match the markup of `/ollama-review/` before building or rebuilding a review, or that page will revert.

**Not on the page:** `//` in labels, tabs, a trust line, test results we did not run, screenshots.

### Page title and meta

- `<title>`: `<Tool> review <year>`, optionally followed by a colon and 2 to 4 topics: "Ollama Review 2026: Local LLMs, Pricing and Verdict", or `<Tool> review <year> | TheDevEdit`
- Meta description: what the review covers and that the score is docs-based
- `robots`: `noindex` until the user says otherwise; `canonical` is the page URL
- JSON-LD: `Article` and `FAQPage` (same text as the visible FAQ)
- H1: `<Tool> review <year>`, with `review <year>` in grey

### Section order

Left: the sticky score card (2.1). Right, top to bottom:

1. Header: breadcrumb, label, H1, dek, byline (2.2)
2. Verdict card (2.3)
3. One white sheet holding, in order: The review (2.4) · Pricing (2.5) · Pros and cons (2.6) · Score breakdown (2.7) · Alternatives (2.8) · FAQ (2.9)
4. About the author + listing CTA (2.10)

Layout, type and colour are in 2.11.

#### 2.1 Score card (left, sticky)

- Logo or initials, `OUR SCORE`, tool name (serif) and the score in a ring (`8.4`)
- **At a glance**: 6 rows, in this order:

  | Row | Example |
  |---|---|
  | Best for | Developers running open models locally |
  | Pricing from | $0 (local); Pro $20/mo |
  | Free tier | Yes, unlimited local use |
  | Deployment | macOS, Linux, Windows; optional cloud |
  | SSO | Not listed on pricing page |
  | Score | 8.4 /10 |

  Each value is 1 line, about 2 to 6 words. When SSO doesn't split tools in the category, swap that row for the one that does (for example `Access control` on `/microsoft-sentinel-review/`).
- **Button**: `Visit <domain> ↗`, linking to the vendor's pricing or product page

#### 2.2 Header

- **Breadcrumb**: `Home › <Category> › <Tool> review <year>`
- **Label** (blue): `REVIEW · <CATEGORY>`, for example `REVIEW · AI & LLMS`
- **H1**: `Ollama review 2026`
- **Dek**: serif, 27 to 36 words, 2 sentences. What the tool is and does, then "We read its docs and pricing pages to judge…"
- **Byline**: avatar, author name (see `tech-listicle-team/queue.md` rule 3), `Updated <MON DD, YYYY> · <n> min read · reviewed from official docs and pricing`

#### 2.3 Verdict (`#verdict`)

White card with a yellow left edge. Label `VERDICT`, then one serif sentence of 15 to 25 words: what the tool is good at and for whom.

#### 2.4 The review (`#the-review`)

- **H2**: `The review`
- 4 labelled rows (H3 label above the text):

  | Row (H3) | What to write | Limit |
  |---|---|---|
  | Why it scores well | The documented reasons behind the score, with a quote from the vendor | 1 to 2 sentences, 45 words at most |
  | Who it's for | The team or user type it suits | 1 sentence, 25 words at most |
  | Standout features | One documented feature per bullet, no link | 4 to 5 bullets, 15 words at most each |
  | Integrations | Names from the vendor's integration docs; allowed vendors only | 1 line, 4 to 8 names |

- Add a topic row only when the category needs it (`Price transparency` on `/microsoft-sentinel-review/`), never more than 2.

#### 2.5 Pricing (`#pricing`)

- **H2**: `Pricing`
- One row per plan, 3 to 7 rows: **plan name** · **price** (`$20/mo`, `Custom`, `See pricing page`) · what you get, quoted from the pricing page where possible
- Prices are as of the date in the byline. Write "Not on fetched pages" rather than guess.

#### 2.6 Pros and cons (`#pros-and-cons`)

- **H2**: `Pros and cons`
- Two boxes side by side, green and red tint, H3 `Pros` and `Cons`
- 3 to 4 bullets each, 10 words at most, documented facts only

#### 2.7 Score breakdown (`#score-breakdown`)

- **H2**: `Score breakdown`
- 5 to 6 criteria, one row each: name · weight (`25%`) · bar · score (`9.0`). Weights add up to 100%.
- Use the same criteria and weights for every review in the category, so scores compare.
- Under it: "How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted."

#### 2.8 Alternatives (`#alternatives`)

- **H2**: `Alternatives`
- 3 cards in a row: logo or initials, name, and one line (8 to 15 words) on what it is and who it suits
- The last card may be `More options →` with a link to the category's tools list.

#### 2.9 FAQ (`#faq`)

- **H2**: `FAQs about <Tool>`
- 4 to 5 questions, same answer rules as section 0. Pattern: Is <Tool> free? · Does it need an account? · Does it train on my data? · Does it work with <common stack>? · Which platforms does it support?

#### 2.10 Footer blocks

- **About the author**: avatar, `ABOUT THE AUTHOR`, name, 1 to 2 sentences
- **Listing CTA** (yellow card): "Built a <category> tool? Send it in." / "We review every submission against the same rubric. Listing is free."

#### 2.11 Layout and look

| Part | Rule |
|---|---|
| Width | 1440px, 2 columns: 340px score card · review, 40px gap |
| Score card | White, 20px corners, sticky 24px from the top |
| Sheet | One white card (20px corners); each section is separated by a thin black rule; H2 34px serif |
| Row labels | Space Mono caps, small and grey; text 16px |
| Up to 980px | One column; the score card sits above the review |
| Up to 700px | 16px side padding; pricing rows and score rows stack |

---

## 3. Comparison page (X vs Y)

Reference: **`/cursor-vs-github-copilot/`** (live page, "Duel" layout, user 2026-11-23). All published comparisons use it.

**Purpose**: two tools, the same criteria, a clear pick for each kind of team.

**Build warning:** `build-article-page.mjs` still outputs the previous look. Update it to match the markup of `/cursor-vs-github-copilot/` before building or rebuilding a comparison. Feature wins in the duel card are counted from the page's own `Winner` lines.

**Not on the page:** `//` in labels, a trust line, test results we did not run, an alternatives section.

### Page title and meta

- `<title>`: `<Tool A> vs <Tool B> <year> | TheDevEdit`
- Meta description: what was compared and how (never empty, no scores)
- `robots`: `noindex` until the user says otherwise; `canonical` is the page URL (never the homepage)
- JSON-LD: `Article` and `FAQPage` (same text as the visible FAQ)
- H1: `<Tool A> vs <Tool B> <year>`. The URL is alphabetical (section 0); the H1 may lead with the better-known tool.

### Section order

1. Header: breadcrumb, label, H1, dek, byline (3.1)
2. Duel card (3.2)
3. Verdict card (3.3)
4. One white sheet holding, in order: At a glance (3.4) · Overview (3.5) · Feature by feature (3.6) · Pricing (3.7) · Strengths and weaknesses (3.8) · Who should choose which (3.9) · FAQ (3.11). No Scores section (removed 2026-12-05).
5. About the author + "compare more" link box (3.12)

Layout, type and colour are in 3.13.

#### 3.1 Header (centred)

- **Breadcrumb**: `Home › <Category> › <Tool A> vs <Tool B>`
- **Label** (blue): `COMPARISON · <CATEGORY>`
- **H1**: `Cursor vs GitHub Copilot 2026`
- **Dek**: 28 to 36 words: "<A> vs <B> compared from official docs and pricing pages: <4 to 5 topics>, so you can pick the right tool for your team."
- **Byline**: avatar, author name (see `tech-listicle-team/queue.md` rule 3), `Updated <MON DD, YYYY> · <n> min read · reviewed from official docs and pricing`

#### 3.2 Duel card (`.duel`)

- Two halves with a `vs` badge between them. Each half: logo or initials, tool name (serif), `Read review →` (when the review is live). No score ring: the score lives on the review.
- **Feature wins** strip along the bottom: a bar split three ways and `<n> <A> · <n> tied · <n> <B>`, counted from the Winner lines in 3.6

#### 3.3 Verdict (`#verdict`)

White card with a yellow left edge. Label `VERDICT`, then one serif paragraph of 28 to 36 words: "Pick <A> if… Pick <B> if…"

#### 3.4 At a glance (`#glance`)

- **H2**: `At a glance`
- A table with the two tools as columns, 8 to 10 rows. Fixed rows: `Pricing from` · `Free tier` · `Team plan` · `Enterprise plan` · `Deployment` · `SSO`. Then 2 to 3 topic rows (`Cloud agent`, `Code review`). No `Score` row.
- Cells are short: about 2 to 6 words.

#### 3.5 Overview (`#overview`)

- **H2**: `Overview`
- Two cards side by side: logo, H3 tool name, one paragraph of 25 to 35 words that defines the tool, with a quote from its docs

#### 3.6 Feature by feature (`#features`)

- **H2**: `Feature by feature`
- 5 to 6 features, each an H3 (`Autocomplete`, `Cloud agents`, `Code review`, `Admin and SSO`, `Privacy and security`)
- Under each: one paragraph of about 25 to 35 words with a quoted fact per tool, then a Winner line: `Winner <Tool>, <reason in 3 to 8 words>.` or `Winner Tie.`

#### 3.7 Pricing (`#pricing`)

- **H2**: `Pricing`
- A note above the table: "Prices as of <Month YYYY>", plus the main billing exception
- A table with the two tools as columns and 5 to 6 tiers as rows: `Free` · `Entry` · `Mid` · `High use` · `Team` · `Enterprise`. Each cell gives the plan name and price.
- A note under the table quoting one key price or plan limit

#### 3.8 Strengths and weaknesses (`#strengths`)

- **H2**: `Strengths and weaknesses`
- Two rows of boxes: `<A> pros` and `<B> pros` (green), then `<A> cons` and `<B> cons` (red)
- 3 bullets per box, 8 words at most

#### 3.9 Who should choose which (`#choose`)

- **H2**: `Who should choose which`
- Two cards side by side: logo and H3 `Choose <Tool> if`, then one sentence of 10 to 20 words

#### 3.10 Scores (removed)

- Removed on 2026-12-05 (user): comparisons show no scores. The criteria and weights stay in research.md; the Feature by feature Winner lines and Who should choose which carry the verdict.

#### 3.11 FAQ (`#faq`)

- **H2**: `FAQs about <Tool A> vs <Tool B>`
- 4 to 5 questions, same answer rules as section 0. Pattern: Is <A> better than <B>? · Is there a free plan for each? · Which is cheaper for teams? · Do both support <key feature>?

#### 3.12 Footer blocks

- **About the author**: avatar, `ABOUT THE AUTHOR`, name, 1 sentence with the date prices were checked
- **Compare more** (light yellow box): one line linking to the category's tools list, for example "Compare more options in our list of AI coding assistants."

#### 3.13 Layout and look

| Part | Rule |
|---|---|
| Width | One centred column, 1120px |
| Duel card | White, 24px corners, soft shadow; 72px logos |
| Sheet | One white card; each section is separated by a thin black rule; H2 34px serif |
| Tables | Label column on the left, one column per tool; thin dividers, black rule under the header |
| Winner line | A small yellow `WINNER` pill, then the winner |
| Up to 700px | 16px side padding; two-column cards stack; the duel card shrinks to 52px logos |

---

## 4. Alternatives page

Reference: **`/pinecone-alternatives/`** (live page, "Switch" layout, user 2026-11-30 and 2026-12-01; named the reference for every alternatives page by the user on 2026-12-05). Every alternatives page, including `/browserstack-alternatives/` (moved off `Alternatives.dc.html` on 2026-12-05) and every new one, copies its folder, sections, markup and styles exactly; only the content and brand names change. The other Switch pages (`/langchain-alternatives/` and the rest) share the same markup and styles.

**Purpose**: help someone leaving one tool pick the right replacement, and tell them honestly when to stay.

**Build warning:** these are static pages. Anything that builds them must output the markup of `/pinecone-alternatives/`, or a rebuilt page reverts.

**Not on the page:** `//` in labels, a trust line, collapsed or "show more" listings, a separate comparison-table section, screenshots, migration steps we did not run.

### Page title and meta

- `<title>`: `Best <Tool> alternatives | TheDevEdit`
- Meta description: the count, what they were ranked on and when (no scores)
- `robots`: `noindex` until the user says otherwise; `canonical` is the page URL
- JSON-LD: `Article` and `FAQPage` (same text as the visible FAQ)
- H1: `The <N> best <Tool> alternatives for <year>` (N equals the number of tools reviewed, at most 7)

### Section order

1. Header: breadcrumb, label, H1, dek, byline (4.1)
2. Switching from card, which is also the comparison table (4.2)
3. The short answer + 3 quick picks (4.3)
4. The reviewed alternatives (4.4)
5. Why teams look for alternatives (4.5)
6. How we evaluated (4.6)
7. FAQ (4.7)
8. About the author + listing CTA (4.8)

Layout, type and colour are in 4.9.

#### 4.1 Header (centred)

- **Breadcrumb**: `Home › <Category> › <Tool> alternatives`
- **Label** (blue): `ALTERNATIVES · <CATEGORY>`
- **H1**: `The 7 best LangChain alternatives for 2026`
- **Dek**: 30 to 42 words. Why people look beyond the tool, then how the list was ranked.
- **Byline**: avatar, author name (see `tech-listicle-team/queue.md` rule 3), `Updated <MON DD, YYYY> · <n> min read · <N> tools reviewed · prices checked <date> · reviewed from official docs and pricing`

#### 4.2 Switching from card (`#compare`)

One white card, 3 parts:
- **Left, the tool you are leaving**: `SWITCHING FROM`, logo, name (no score ring), then 2 rows: `Best for` and `Pricing & free access` (price on top, free tier or trial underneath)
- **Middle**: an arrow
- **Right, the comparison table**: a real `<table>` whose caption is the H2 `<Tool> alternatives compared`. Columns: `Rank` · `Tool` (logo, name, "Best for …" underneath, links to its listing) · `Pricing & free access as of <Mon YYYY>` (price on top, free tier or trial as a grey line under it). No other columns, and no `Score` column.
- **Bottom strip, 3 short notes**: the price check (when, where, currency, what was priced) · "How we rank: we compare <criteria, no weights> from official docs and pricing." · ""

#### 4.3 The short answer (`#answer`) and quick picks

- White card with a yellow left edge. Label `THE SHORT ANSWER`, then 2 short serif paragraphs, 40 to 50 words in all: the best alternative and why (no score), then "Pick X for… or Y for…"
- **3 quick-pick cards**, same height: label (`BEST OVERALL`, `BEST FOR .NET TEAMS`, 20 characters at most), logo + name, a why line of 45 to 60 characters, `Visit site ↗` and `Review →`

#### 4.4 The reviewed alternatives (`#reviews`)

- **H2** (centred): `The <N> best <Tool> alternatives, reviewed`
- **One open listing per tool** (`#alt-<id>`), in rank order, separated by thin black rules. Nothing is collapsed (user, 2026-11-30):
  1. Big rank number (`01`), logo, blue best-for label
  2. **H3 tool name** (serif). No score.
  3. **Opening summary**: 70 to 90 words in 2 serif paragraphs of up to 45 words each, written to be quoted on its own. Paragraph 1: what the tool is, that it is an alternative to <Tool>, who it suits, and its rank ("ranking #2 of 7 <Tool> alternatives on our rubric", no score). Paragraph 2: "As of <Mon YYYY>", one price or capability fact, one limitation. All facts come from the tool's own fields below.
  4. **Switch if** / **Stay with <Tool> if**: one sentence each, 25 words at most. The "stay with" line is required for every tool.
  5. `Visit <Tool> ↗`
  6. **Fact sheet**, labels left and text right, using the fields and limits in 1.4: Why we picked it · Who it's for · Standout features · Integrations · Pricing · Pros · Cons. No score breakdown.

#### 4.5 Why teams look for alternatives (`#why`)

- **H2**: `Why teams look for <Tool> alternatives`
- 4 numbered reasons (`01` to `04`) in a 2 × 2 grid. Each has a short bold title (2 to 4 words) and one sentence of up to 25 words, usually with a quoted, linked fact about the original tool.

#### 4.6 How we evaluated (`#method`)

- **H2**: `<N> <Tool> alternatives, one set of criteria`
- A lead paragraph of up to 35 words: when the docs and pricing pages were read, and that no tool was installed, run or benchmarked
- One row per criterion (5 rows): name · what we check ("Checks for SSO, RBAC, audit logs…"). No weights or scoring arithmetic; those stay in research.md.

#### 4.7 FAQ (`#faq`)

- **H2**: `FAQs about <Tool> alternatives`
- 4 to 5 questions, same answer rules as section 0. Pattern: What is the best alternative to <Tool>? · Is there a <Tool> alternative for <language or platform>? · Which alternative works with <stack>? · Do <Tool> alternatives cost money?

#### 4.8 Footer blocks

- **About the author**: avatar, `ABOUT THE AUTHOR`, name, 1 to 2 sentences
- **Listing CTA** (yellow card): "Built a <category>? Send it in." / "We review every submission against the same rubric. Listing is free."

#### 4.9 Layout and look

| Part | Rule |
|---|---|
| Width | One centred column, 1120px |
| Switching from card | White, 24px corners, soft shadow; columns about 1 : 2 (left : table) |
| Listings | 110px rank column (72px serif number) · content; H3 38px serif; summary 20px serif |
| Switch if / Stay with | Two columns; yellow left rule on Switch if, grey on Stay with |
| Fact sheet | Two columns of labelled fields |
| Up to 820px | Quick picks stack |
| Up to 700px | 16px side padding; the Switching from card stacks (arrow turns down); the H2 aligns left; reasons and Switch if / Stay with stack |

#### 4.10 Draft markdown shape (added 2026-12-05)

`draft.md` / `final.md` map 1:1 onto the page. `tech-listicle-team/scripts/build-alternatives-page.mjs <final.md> <slug>/index.html` builds the page from it, and `lint-draft.mjs` checks every rule below. `tech-listicle-team/articles/pinecone-alternatives/final.md` shows the section markers and fields, but predates the no-score rule; where it differs, this list and lint win.

1. **Each review**: between the lead line and `<!-- END OF CARD -->`, the 4.4 opening summary: 2 paragraphs, each at most 2 sentences and 45 words, 70 to 90 words in all. Paragraph 1 ends "It ranks #N of 7 <Tool> alternatives on our rubric." Paragraph 2 starts "As of <Mon YYYY>,". No overview paragraph after `END OF CARD`.
2. **Every review** has `- **SWITCH IF:**` and `- **STAY WITH <TOOL> IF:**` after CONS and before SCORE BREAKDOWN, one sentence each, at most 25 words.
3. **COMPARISON TABLE** columns exactly `| TOOL | BEST FOR | PRICING (as of <Mon YYYY>) | FREE TIER | |` (the last column holds the Visit link). No SCORE or DEPLOYMENT column. The first row is the tool being left, marked `(reference)`; then the alternatives in rank order. Below the table, three lines: the price check; "How we rank: we compare <the 5 criteria, lower case, no weights> from official docs and pricing."; ""
4. **HOW WE EVALUATED**: a lead paragraph of at most 35 words (when the docs and pricing pages were read; no tool installed, run or benchmarked), then the rubric table with a 4th column `What we check`: one reader-facing line per criterion, with no numbers or scoring arithmetic. The weight and scoring columns stay internal; the builder shows only the criterion and what we check.
5. **WHY TEAMS SWITCH**: exactly 4 bullets, `- **<2 to 4 word title>:** <one sentence, at most 25 words>`, usually a quoted, linked fact about the tool being left.

---

## 5. Before publishing (all types)

- [ ] URL follows section 0, and the post is registered in `content.js`
- [ ] The number in the H1 matches the number of items
- [ ] Every price has a "checked <date>" or "as of <month year>" note
- [ ] The meta description is filled in and the canonical is the page's own URL
- [ ] Social tags are in place: run `node tech-listicle-team/scripts/add-social-meta.mjs <slug>/index.html` after every build (Open Graph + Twitter, from the title, meta description, canonical and first /images/ picture)
- [ ] Every test claim (steps, timings, flaky counts) comes from a real run. Never invent test results.
- [ ] Scores appear only on review pages, and match the tool's rating in `content.js`. Tools, comparison and alternatives pages carry no score in body, meta or JSON-LD.
- [ ] Review scores use the category's standard criteria and weights
- [ ] The page follows its reference page (section 1, 2, 3 or 4), including the layout markup, and has no trust line
- [ ] Sponsored blocks are labelled and sit outside rankings and verdicts
- [ ] Cross-links: list ↔ review ↔ comparison ↔ alternatives for every tool that has those pages, placed only where section 0 "Links and sources" allows
- [ ] No inline vendor links, no citation numbers, one Sources sentence, outside links nofollow, no "hands-on" wording (section 0)
- [ ] FAQ questions are not already answered in the body
- [ ] No chunky paragraphs: every paragraph is at most 2 sentences and 45 words (section 0)
- [ ] Every review uses the 1.4 fields in order and stays within each field's limit (bullets for features, pros and cons)
- [ ] Every name in an `INTEGRATIONS` line comes from the vendor's docs and passes the excluded-vendors check
