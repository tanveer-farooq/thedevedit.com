# Comparison draft shape (Duel layout)

Draft comparisons in exactly this markdown shape. `scripts/build-compare-page.mjs` turns it into the live "Duel" page
(reference /cursor-vs-github-copilot/, page-structures.md section 3), filling the placeholder page in `<slug>/index.html`.
Section markers are the backticked `// NAME` lines. Keep the order. No scores anywhere (user, 2026-12-05).

```markdown
---
title: "<Tool A> vs <Tool B> 2026"
seo_title: "<Tool A> vs <Tool B> 2026 | TheDevEdit"
meta_description: "<120 to 160 chars: what was compared and how; no scores>"
slug: <a-vs-b>
url: /<a-vs-b>/
canonical: https://thedevedit.com/<a-vs-b>/
category: <hub slug, e.g. testing>
content_type: compare
structure: page-structures.md section 3
rubric: <id from rubrics.md>
author: <Zaid Bin Ashraf | Sameer Misger>
tool_a: <Tool A>          # left side of the duel; the H1 order
tool_b: <Tool B>
primary_keyword: <...>
secondary_keywords: <comma list>
search_intent: <...>
target_audience: <...>
last_updated: <YYYY-MM-DD>
prices_checked: <Mon DD, YYYY>
word_count: <n>
---

# <Tool A> vs <Tool B> 2026

<Dek: 28 to 36 words. "<A> vs <B> compared from official docs and pricing pages: <4 to 5 topics>, so you can pick the right tool for your team.">

`// VERDICT`

<One paragraph, 28 to 36 words: "Pick <A> if … Pick <B> if …">

`// AT A GLANCE`

| | <Tool A> | <Tool B> |
|---|---|---|
| Pricing from | … | … |
| Free tier | … | … |
| Team plan | … | … |
| Enterprise plan | … | … |
| Deployment | … | … |
| SSO | … | … |
| <topic row 1> | … | … |
| <topic row 2> | … | … |

`// OVERVIEW`

### <Tool A>

<One paragraph, 25 to 35 words: defines the tool, with a linked quote from its docs.>

### <Tool B>

<Same.>

`// FEATURE BY FEATURE`

### <Feature 1>

<One paragraph, about 25 to 35 words, a linked quoted fact for each tool.>

**Winner:** <Tool A>, <reason in 3 to 8 words>.

### <Feature 2>
...
**Winner:** Tie.

(5 to 6 features. Winner lines follow the rubric in research.md and the evidence above them.)

`// PRICING`

<Note above the table: "Prices as of <Month YYYY>." plus the main billing exception. 1 to 2 sentences.>

| | <Tool A> | <Tool B> |
|---|---|---|
| Free | <plan, price> | <plan, price> |
| Entry | … | … |
| Mid | … | … |
| High use | … | … |
| Team | … | … |
| Enterprise | … | … |

<Note under the table: one linked quote of a key price or plan limit. 1 to 2 sentences.>

`// STRENGTHS AND WEAKNESSES`

**<Tool A> pros**
- <8 words at most>
- …
- …

**<Tool B> pros**
- …

**<Tool A> cons**
- …

**<Tool B> cons**
- …

`// WHO SHOULD CHOOSE WHICH`

**Choose <Tool A> if** <one sentence, 10 to 20 words, starting lowercase>.

**Choose <Tool B> if** <same>.

`// FAQ`

**<Question 1>?**
<Answer: one direct sentence first, 2 to 3 sentences, 60 words at most.>

**<Question 2>?**
...

(4 to 5 questions.)

**About the author**
<One sentence on how this comparison was researched, with the date prices were checked.>

`// COMPARE MORE`

<One line linking to the category's live tools list, or to the category hub (/<category>/) when no tools list is live yet.>
```

Rules: page-structures.md sections 0 and 3, content.md, excluded-vendors.md. Docs-based only: never "tested", no test
results. Every quote sits in the same sentence as the link to its source. Link anchors 3 words or fewer. No em dashes.
Unresolvable internal links use `[LINK PENDING: /slug/]`. Absence claims ("we found no X") each need a row in
research.md "## Absence checks".
