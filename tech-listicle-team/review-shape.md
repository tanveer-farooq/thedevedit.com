# Review draft shape (Split layout)

Draft reviews in exactly this markdown shape. `scripts/build-review-page.mjs` turns it into the live "Split" page
(reference /ollama-review/, page-structures.md section 2), filling the placeholder in `<slug>/index.html`.
Section markers are the backticked `// NAME` lines. Keep the order. Reviews are the one page type that shows a score
(user, 2026-12-05): one total out of 10 from the category rubric in rubrics.md, used word for word.

```markdown
---
title: "<Tool> review 2026"
seo_title: "<Tool> review 2026 | TheDevEdit"          # or "<Tool> Review 2026: <2 to 4 topics>"
meta_description: "<120 to 160 chars: what the review covers, docs-based; may say 'scored X/10' only if X is the total>"
slug: <tool>-review
url: /<tool>-review/
canonical: https://thedevedit.com/<tool>-review/
category: <hub slug>
content_type: review
structure: page-structures.md section 2
rubric: <id from rubrics.md>
author: <Zaid Bin Ashraf | Sameer Misger>
tool: <Tool>                  # must match the name in the placeholder's score card
visit_url: <vendor pricing or product page>
visit_label: <domain shown on the button, e.g. ollama.com>
primary_keyword: <...>
secondary_keywords: <comma list>
search_intent: <...>
target_audience: <...>
last_updated: <YYYY-MM-DD>
prices_checked: <Mon DD, YYYY>
word_count: <n>
---

# <Tool> review 2026

<Dek: 2 sentences, 27 to 36 words. What the tool is and does, then "We read its docs and pricing pages to judge who it suits and where it falls short.">

`// AT A GLANCE`

| Row | Value |
|---|---|
| Best for | <2 to 6 words> |
| Pricing from | <e.g. $0 (local); Pro $20/mo> |
| Free tier | <...> |
| Deployment | <...> |
| SSO | <... or swap the label for the row that splits tools in the category> |

(The builder adds the Score row from the score table's Total. Do not add it here.)

`// VERDICT`

<One sentence, 15 to 25 words: what the tool is good at and for whom.>

`// THE REVIEW`

### Why it scores well

<1 to 2 sentences, 45 words at most, with a linked quote from the vendor.>

### Who it's for

<1 sentence, 25 words at most.>

### Standout features

- <one documented feature per bullet, 15 words at most, with a source link>
- … (4 to 5 bullets)

### Integrations

<1 line, 4 to 8 names from the vendor's integration docs; allowed vendors only.>

(Up to 2 extra `###` rows only when the category needs them.)

`// PRICING`

| Plan | Price | What you get |
|---|---|---|
| <Free> | <$0> | <quoted from the pricing page where possible> |
| … (3 to 7 plans) | | |

<Optional note, 1 sentence: "Prices as of <Month YYYY>, billed <yearly/monthly>" or the main exception.>

`// PROS AND CONS`

**Pros**
- <10 words at most> (3 to 4 bullets)

**Cons**
- <10 words at most> (3 to 4 bullets)

`// SCORE BREAKDOWN`

| Criterion | Weight | Score |
|---|---|---|
| <criterion 1, as in rubrics.md> | 30% | 9.0 |
| … | | |
| Total | 100% | <weighted total, rounded half up to one decimal> |

- Rule: <criterion 1>: <the rubric's literal rule, and what earned or lost points, with a link>
- Rule: … (one line per criterion)

`// ALTERNATIVES`

- **<Alternative 1>**: <8 to 15 words on what it is and who it suits.>
- **<Alternative 2>**: …
- **<Alternative 3>**: … (link the name to its live review if one exists; never an excluded vendor)

`// FAQ`

**<Question 1>?**
<One direct sentence first, 2 to 3 sentences, 60 words at most.>

(4 to 5 questions. Pattern: Is <Tool> free? · How much does <Tool> cost? · Who is <Tool> for? · Does it support <key need>? · Is <Tool> worth it for <team>?)
```

Rules: page-structures.md sections 0, 2 and 5; content.md; excluded-vendors.md (no excluded vendor anywhere, including
integrations and alternatives). Docs-based only: never "tested". Every quote sits in the same sentence as its link, in
straight double quotes. Link anchors are 3 words or fewer. No em dashes. Paragraphs are at most 2 sentences and 45 words.
Each absence claim ("we found no X") needs a row in research.md under "## Absence checks". The score shown anywhere
(meta, glance, ring) must equal the score table's Total.
