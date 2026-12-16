# Article score: The 4 best Docker alternatives for 2026

Source: docker-alternatives/index.html (live: https://thedevedit.com/docker-alternatives/; scored from the local file with uncommitted edits) · Type: alternatives · Primary query: docker alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 2

## Overall: 59/100 (Needs work)
Capped from 87 by V5. One phrase added in this round, "per Finch's GitHub releases", names an excluded vendor. Without it the page would score 87 (Strong).
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): local file, canonical https://thedevedit.com/docker-alternatives/. robots.txt in the repo allows Googlebot, Bingbot and every AI crawler checked. 2,236 main words sit in the raw HTML. HTTP status and X-Robots-Tag were not checked because the source is local.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 8.3 | 15.0 | G, H | Normal | No claim links to its source (house rule) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use (expected under the docs-based method; the layout bars screenshots) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 8.8 | 10.5 | G | Normal | The admin and compliance criterion (SOC 2, ISO 27001) isn't applied to any tool; the table compares price only |
| 5 | Coverage of the question | 10 | 9.0 | 9.0 | S, G | Normal | Rootless, Kubernetes, production runtimes and CI builds aren't answered, mostly because those tools are excluded |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S | Normal | None |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author's background is contact-centre and Java work, not containers |
| 8 | Writing quality and house style | 6 | 9.2 | 5.5 | H, G, O | Normal | Incus GPG signing is stated twice; LXC "own lxc tools" is stated twice |
| 9 | Freshness and dates | 4 | 10.0 | 4.0 | G, S, H | Normal | None (the year "2026" goes stale on Jan 1, 2027) |
| 10 | On-page SEO and schema | 4 | 10.0 | 4.0 | G | Normal | None |
| | **Total** | **100** | | **87.2 → 87, capped to 59** | | | |

## Vetoes
- **V5 Excluded vendor (applies).** Finch, Standout features, bullet 5: "Recent release: v1.19.0 shipped on Sep 16, 2026, per Finch's GitHub releases." `excluded-vendors.md` excludes GitHub except GitHub Copilot, and its rule says no listed company may appear "in any form". The signals flag the same line. This phrase is new in this round: it came from the R5 fix in score-1. It is a weak trigger, since GitHub is only named as where the release notes are hosted. But the rule has no exception for that, and okta-alternatives score-1 applied V5 to a similar "GitHub repositories" mention. Note that cursor-review did not apply V5 to "GitHub PRs". See Needs a house-rule decision.
- V1: none. The signals found no testing claims, and the page says "no tool was installed, run or benchmarked."
- V2: none. All 10 spot-checks are Correct.
- V3: none. The page has 0 `rel="sponsored"` links and no affiliate URLs, and it now says "No sponsored placements or affiliate links on this page."
- V4: none. The H1 says 4 and the page reviews 4 tools. 2026 is the current year.
- V6: none. The author page exists at /authors/sameer-misger/, and A4 is Unknown.

## 3 fastest wins
1. Remove the word "GitHub" (clears V5): 0 item pts **+28 cap lift** (59 → 87) · S · Finch, Standout features, bullet 5. Replace the whole bullet text.
   Paste-ready: "Recent release: v1.19.0 shipped on Sep 16, 2026, per the Finch project's release notes."
   Verified this run at https://github.com/runfinch/finch/releases: "v1.19.0 Latest", released 2026-09-16 (this is the URL behind the claim, not something to link on the page). Search the whole file for "GitHub" afterwards. Today it appears once, and not in the JSON-LD.
2. Remove the repeated GPG point for Incus (W4, 1 of 2 fixes needed for W4): +0.25 pts · S · Incus, Pros, bullet 3. This bullet repeats Standout features "Signed tarballs".
   Paste-ready (replaces "GPG-signed tarballs and an audit trail of lifecycle events."): "Logging, operation and lifecycle events from the same API used for local and remote access."
   Source: https://linuxcontainers.org/incus/introduction/ ("Event based (providing logging, operation, and lifecycle events)"; "Remote usage (same API used for local and network access)").
3. Remove the repeated LXC tools point (W4, 2 of 2 fixes needed for W4): +0.25 pts · S · LXC, Cons, bullet 3. This bullet repeats the lead's "through its own lxc tools, not docker commands".
   Paste-ready (replaces "Its own lxc tools, not docker commands."): "Non-LTS releases get best-effort fixes, typically only until the next stable release."
   Source: https://linuxcontainers.org/lxc/introduction/ ("Other releases will typically be maintained on a best effort basis which typically means until the next stable release is out").

After all three, the page scores about 88 (Strong), and Writing goes to 10.0.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | V5 | Change "per Finch's GitHub releases" to "per the Finch project's release notes" (win 1) | Finch, Standout features, bullet 5 | 0 (+28.2) | S |
| 2 | W4 | Replace the duplicate Incus GPG bullet (win 2) | Incus Pros 3 | 0.25 (1 of 2 for W4) | S |
| 3 | W4 | Replace the duplicate LXC tools con (win 3) | LXC Cons 3 | 0.25 (2 of 2 for W4) | S |
| 4 | R1 | Apply the stated "Admin and compliance" criterion (which names SOC 2 or ISO 27001) to every tool. For OrbStack, paste-ready for Standout features: "Enterprise compliance: the plan includes handling of security and compliance questionnaires, per the licensing docs." Source: https://docs.orbstack.dev/licensing ("It includes SAML SSO, handling of security/compliance questionnaires"). For Finch, Incus and LXC: [NEEDS SOURCE: each project's security or trust page, checked for SOC 2, ISO 27001 or an SBOM]. An absence claim ("no SOC 2 report") must be checked on the vendor's own pages first, or it risks V2. | OrbStack Standout features; Finch, Incus and LXC Cons or Standout features | 0.75 | M |
| 5 | A2 | Add a bio line on real container or DevOps work, only if true. [NEEDS HUMAN INPUT: Sameer's actual Docker or container experience] | /authors/sameer-misger/ and About the author | 1.0 | L |
| 6 | Q2 | Consider a fifth listing such as Colima (free, open source, macOS and Linux; the list has room, 4 of 7). [NEEDS HUMAN INPUT: confirm Colima isn't covered by the CNCF exclusion, since it builds on Lima] [NEEDS SOURCE: Colima docs for platforms, license and features] | New listing, plus the table and FAQ | 1.0 (shared with the house-rule row) | L |
| 7 | (no points) | The meta description, og:description and JSON-LD description still end "Dec 5, 2026", while the byline says "Updated DEC 16, 2026". Readers may take it for the update date. Optional: end them with "Prices checked Dec 5, 2026." | `<head>` meta tags and JSON-LD description | 0 | S |
| 8 | (no points, watch) | Docker's pricing page now puts "Large organizations Custom" (with SSO and Registry Access Management) on its headline cards, while its comparison table still lists "Business $24 per user/mo". "Why teams look" 02 is correct today. Re-check it before the next date bump. | Why teams look 02; Switching-from card | 0 | S |
| 9 | (no points, heads-up) | "for 2026" in the H1 and headline becomes a stale year on Jan 1, 2027 (V4 and F5 risk). Re-check and re-date the page then. | H1, JSON-LD headline, meta description | 0 | M |

Points overlap where one fix serves two items, so don't add them up.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. The page names its sources ("per the licensing docs") but links none. The signals show 21 blocks with numbers, and 0 of them have a link. | `page-structures.md` section 0, Links and sources: no inline vendor links, and the `src-list` of source links is for review pages only. Option: extend the review `src-list` to alternatives pages. | 3.0 |
| E1, E3 | The publisher's own captures of each product in use, and first-hand evidence behind each "best for" pick | `page-structures.md` section 4 says "Not on the page: … screenshots", and the method is docs-based | 2.33 + 1.17 |
| E2 | The number of tools considered, plus rubric detail | `page-structures.md` 4.6: no weights or scoring arithmetic. The candidate count isn't published either (known E2/R8 conflict). | 1.17 |
| R3, E6 | A comparison with numbers across the decision factors (platforms, Compose support, SSO), which would also be original compiled data | `page-structures.md` 4.2: the table columns are Rank, Tool and Pricing only | 0.75 + 1.17 |
| Q2 | Answers on rootless or daemonless engines, local Kubernetes, production runtimes and CI image builds | `excluded-vendors.md`: Podman, Rancher Desktop, and the CNCF projects (Kubernetes, containerd, nerdctl, Lima) are excluded | 1.0 (shared with fix 6) |
| V5 (scope) | One consistent rule for naming GitHub as where a project hosts its code or releases. I applied V5 strictly here, as okta-alternatives score-1 did, while cursor-review left "GitHub PRs" unvetoed. | `excluded-vendors.md`: "in any form". There is no carve-out for hosting or source mentions. | 28 (the cap); fix 1 makes it moot for this page |

## Section by section (LLM-judged)
Each mean is the average of four 0 to 10 ratings: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching-from card and short answer | 9 | 8 | 5 | 9 | 7.8 | Prices carry a check date but no source links (house rule); the meta description still says "Dec 5, 2026" |
| 01 Finch | 9 | 9 | 7 | 8 | 8.3 | "GitHub" names an excluded vendor (V5); macOS, Windows and Linux is still stated in the lead, Switch if and Why |
| 02 OrbStack | 9 | 9 | 8 | 9 | 8.8 | Enterprise has no published price; its compliance-questionnaire support isn't mentioned |
| 03 Incus | 9 | 9 | 8 | 8 | 8.5 | GPG-signed tarballs in both Standout features and Pros |
| 04 LXC | 8 | 9 | 8 | 8 | 8.3 | "Its own lxc tools, not docker commands" in the lead and in Cons; no compliance facts |
| Why teams look for Docker alternatives | 9 | 9 | 8 | 9 | 8.8 | Docker's headline pricing cards now say "Large organizations Custom"; the cited table still says $24 |
| 4 Docker alternatives, one set of criteria | 8 | 9 | 6 | 9 | 8.0 | No count of tools considered; SOC 2 and ISO 27001 are listed but not applied |
| FAQs about Docker alternatives | 9 | 9 | 7 | 9 | 8.5 | Sources named, not linked (house rule) |
| Sources | 5 | 6 | 3 | 8 | 5.5 | One generic sentence with no links (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Docker "Pro $9/user/mo, Team $15, Business $24, billed annually"; SSO, settings management and Registry Access Management "come only with Business" (Switching-from card; Why 02) | "Price per user per month (annual plan) – Not included $9 $15 $24"; "Settings management – Not included – Not included – Not included Included" | https://www.docker.com/pricing/ | Correct (watch: the headline cards now show "Large organizations Custom") |
| 2 | Docker Desktop is free for "fewer than 250 employees AND less than $10 million"; Engine terms "aren't changing" (Why 01; FAQ 5) | "Small businesses (fewer than 250 employees AND less than $10 million in annual revenue)"; "such as Docker Engine, aren't changing" | https://docs.docker.com/subscription-billing/desktop-license/ | Correct |
| 3 | Docker Desktop "is supported on the current and two previous major macOS releases" (Why 04) | "Docker Desktop is supported on the current and two previous major macOS releases." | https://docs.docker.com/desktop/setup/install/mac-install/ | Correct |
| 4 | #1 Finch: open source, on macOS, Windows and Linux, first released by AWS in November 2022 (lead, Why, Pricing) | "available for developers on macOS (Intel and Apple Silicon), Windows and Linux"; "originally released by Amazon Web Services in November 2022" | https://runfinch.com/ | Correct |
| 5 | Finch "v1.19.0 shipped on Sep 16, 2026" (Standout features) | "v1.19.0 Latest"; release timestamp 2026-09-16T17:03:57Z | https://github.com/runfinch/finch/releases | Correct (the attribution wording triggers V5) |
| 6 | Finch: Rosetta needs macOS 26 Tahoe on Apple silicon; compatibility mode covers "a limited set of docker commands" (Pros 1; lead; Cons 1) | "Rosetta requires an Apple Silicon machine running macOS 26 Tahoe or later"; "for a limited set of docker commands" | https://runfinch.com/docs/configuration-reference/ | Correct |
| 7 | Finch Linux guides "run Finch commands with sudo"; Ubuntu packages come from "a GPG-keyed APT repository" (Cons 3; Pros 3) | "all of the following Finch guides will use sudo finch"; "curl -fsSL https://artifact.runfinch.com/deb/GPG_KEY.pub \| sudo gpg --dearmor" | https://runfinch.com/docs/managing-finch/linux/installation/ | Correct |
| 8 | OrbStack Pro "$8 per user per month", "$96 billed annually"; Free is personal and non-commercial; SAML SSO needs Enterprise with at least 15 seats; "SAML SSO and managed settings via MDM on Enterprise"; batch of up to 500 licenses (Pricing; Cons; Pros; Standout features) | "Pro Business & commercial use $8 per user per month $96 billed annually"; "Enterprise plan with at least 15 seats"; "managed settings via MDM"; "a batch of up to 500 licenses at once" | https://orbstack.dev/pricing ; https://docs.orbstack.dev/licensing | Correct |
| 9 | "Incus 7.7 shipped on Nov 27, 2026, and the 6.0 LTS branch is now security-only"; Apache 2 license (Pros 2; Pricing) | "Incus 7.7 has been released … Nov 27, 2026"; "the 6.0 branch has moved to security-only maintenance"; "developed under the Apache 2 license" | https://linuxcontainers.org/incus/news/ ; https://linuxcontainers.org/incus/introduction/ | Correct |
| 10 | LXC "Supports SELinux as well as Apparmor profiles"; GNU LGPLv2.1+ (Pros 3; Pricing) | "Apparmor and SELinux profiles"; "most of the code is released under the terms of the GNU LGPLv2.1+ license" | https://linuxcontainers.org/lxc/introduction/ | Correct |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. Spread: Finch, the #1 pick (4 claims), OrbStack (1 row, 5 facts), Incus (1), LXC (1) and Docker itself (3). This run focused on facts added or changed since score-1.

## Area details

### 1. Trust and accuracy: 8.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct (table above). | G |
| T2 Claims sourced | Fail | signals: "Blocks with numbers: 21, with a citation or link in the same block: 0". Sources are named ("per the licensing docs") but none are linked. Blocked by a house rule. | G |
| T3 Cons honest | Pass | Real limits for every tool, e.g. "Linux guides run Finch commands with sudo." and "OIDC users get full access until you add a separate authorization setup." | G |
| T4 Commercial relationships disclosed | Pass | Switching-from card: "No sponsored placements or affiliate links on this page." signals: rel=sponsored 0, no affiliate URLs. | G, H |
| T5 No overclaims | Pass | The Windows FAQ now reads "runs containers on Windows, inside WSL 2". "Strongest admin controls" is gone. "The only pick here that runs containers on macOS, Windows and Linux" is true among the four. | G |
| T6 Dates honest | Pass | "Updated DEC 16, 2026" matches `dateModified` 2026-12-16, and the uncommitted diff makes real content changes (new release facts, a ranking reason, new pros and cons), so the bump isn't false freshness. | G |

### 2. Experience and originality: 5.8/10 (strict)
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | There are no product captures; the 13 empty-alt images are logos. The dek says "no tool was installed, run or benchmarked." The layout bars screenshots. | G |
| E2 Method stated | Partial | "On December 5, 2026 we read each tool's official docs, pricing, license and release pages… all four were scored on the same five criteria." The number of tools considered is missing. | G |
| E3 "Best for" picks backed | Partial | Each pick has a specific reason plus a doc fact, e.g. Finch "ranks above OrbStack on our criteria because companies of any size can use it free on all three systems." None is first-hand. | G |
| E4 Beyond the vendor's claims | Pass | A "Stay with Docker if" line for every tool, limits from the docs, and recent changes (Incus 6.0 moved to security-only). | G |
| E5 Paraphrase test | Pass | Searched in quotes: "Finch ranks above OrbStack on our criteria" and "Linux admins and developers who want lightweight system containers scripted from Python". Neither matched any other site. | G |
| E6 Original data or visuals | Partial | The table copies each vendor's price and free tier into one grid. There is no cross-tool data beyond price. | G |

**Honest ways to raise Experience.** Experience scores low because the method is docs-based. That is the honest result.
- **Real captures.** The author takes dated, captioned screenshots of Finch, OrbStack (Free tier), Incus and LXC in use. [NEEDS HUMAN INPUT: only if the author actually does this, and only if the user lifts the "no screenshots" rule for alternatives pages.] This raises E1 and E3.
- **Real background.** A bio line on hands-on container work, only where true. [NEEDS HUMAN INPUT: Sameer's actual Docker or container use] This raises A2.
- **Original compiled data.** A dated grid of platforms, Dockerfile builds, Compose and SSO for each tool, built from the docs already cited. This raises E4 and E6, not E1, and it needs the 4.2 table rule relaxed.
- **A clear method.** Add the number of candidates considered. [NEEDS HUMAN INPUT: candidate count; research.md was deleted after publish]

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | H1 "The 4 best Docker alternatives for 2026", with 4 listings. | G |
| H2 Answer near the top | Pass | signals: the table is at 4.5% of the text. The short answer, "Finch is the best Docker alternative for most teams leaving Docker Desktop", comes before the first H2 at 15%. | S |
| H3 No filler before the answer | Pass | Only the dek and the byline come before the Switching-from card. | G, O |
| H4 Decide without searching again | Pass | Every tool has a price, "Who it's for", "Stay with Docker if", cons and a table row. | G |
| H5 Format matches intent | Pass | A ranked list of alternatives with Switch if and Stay with lines. | G |
| H6 Ads don't interrupt | Pass | No ad or sponsor slot. | G |

### 4. Fit with Google's reviews guidance (alternatives): 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors rated for every tool | Partial | Every tool now has at least one admin or security fact (Finch: "Ubuntu packages come from a GPG-keyed APT repository"). But the stated criterion names "SOC 2 or ISO 27001", and no tool is rated on it. | G |
| R2 What sets each apart | Pass | Distinct best-for labels and "Switch if" lines. | G |
| R3 Comparison with numbers | Partial | The table has numbers for price only. Blocked by the 4.2 table rule. | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons each, from the docs. | G |
| R5 How each product changed | Pass | Finch "v1.19.0 shipped on Sep 16, 2026"; "Incus 7.7 shipped on Nov 27, 2026"; OrbStack "v2.2.3 added a 'New Builds tab'"; LXC 7.0 LTS supported "until June 2031". | G |
| R6 Links to resources | Pass | A Visit link for every tool. | G |
| R7 Entries stand alone | Pass | Each listing has the full set of labelled fields. | G |
| R8 Ranking explained | Pass | "Finch ranks above OrbStack on our criteria because companies of any size can use it free on all three systems." | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | The title, the H1 and 4 of 5 H2s contain "Docker alternatives". | S |
| Q2 Sub-questions answered | Partial | 8.5 of 12 = 71% (see Sub-questions). | S |
| Q3 Answers easy to find | Pass | Answers sit under FAQ H3s, in the table and in labelled fields. | S |
| Q4 Focused | Pass | No off-intent sections. | G |
| Q5 Slug describes the page | Pass | /docker-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: "main words in raw HTML: 2236". The table and prices are static. | S |
| X2 Real `<table>` with header row | Pass | signals: "tables: 5 rows @4.5%; div/span rows that look like a grid: 0". | S |
| X3 Sections stand alone | Pass | signals: no section opens with a pronoun, and each H3 names its tool. | S |
| X4 Quotable statements | Pass | "Incus is an open-source manager for system containers, application containers and virtual machines…" | S |
| X5 Specific, sourced facts per tool | Pass | Versions, dates, prices and limits in every listing, each attributed by name. The missing links are scored once, under T2. | S? |
| X6 Neutral wording | Pass | signals: "Hype, AI-tell and content.md banned words: none". | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 16, 2026", linked to /authors/sameer-misger/. | G |
| A2 Author page with relevant background | Partial | The page exists. The bio reads "Leads application development for omnichannel customer experience systems… Java developer since 2012", with nothing on containers. | G |
| A3 Technical depth and correct terms | Pass | BuildKit, Rosetta versus QEMU emulation, unprivileged containers, OIDC with a separate authorization setup, security-only LTS maintenance. | G |
| A4 Credentials real | Unknown | The specific employer and certifications can't be checked, and outside search found nothing. Nothing contradicts them. | G |
| A5 Topic fits the site | Pass | A developer-tools alternatives page. | G |

### 8. Writing quality and house style: 9.2/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | signals: 1 of 57 paragraphs over the cap (the 3-sentence author bio). The Finch Why and FAQ 2 overruns are fixed. | H |
| W2 Clean wording | Pass | signals: 0 em dashes, no banned words. | H |
| W3 No errors, not sloppy | Pass | No errors found. | G |
| W4 No repetition | Partial | Better than score-1 (Finch Pros 1, LXC Pros 3 and the LXC Why repeat are gone). What remains: Incus "Signed tarballs" (Standout features) and "GPG-signed tarballs" (Pros 3); LXC "its own lxc tools, not docker commands" (lead) and "Its own lxc tools, not docker commands." (Cons 3). | H |
| W5 House structure | Pass | Follows the section 4 order, with 4 tools (the limit is 7) and labelled fields. | H |
| W6 No invisible Unicode | Pass | signals: 0. | O |

### 9. Freshness and dates: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 16, 2026" | G |
| F2 Matches JSON-LD dateModified | Pass | `"dateModified": "2026-12-16"` (signals: match yes). | G |
| F3 Updated within 90 days | Pass | 0 days ago. | S |
| F4 Prices-checked date | Pass | "Prices checked Dec 5, 2026 on each vendor's pricing, license or download page, in USD." | H |
| F5 No stale year | Pass | "for 2026" is current until Jan 1, 2027. | G |

### 10. On-page SEO and schema: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Docker alternatives \| TheDevEdit" | G |
| S2 Meta description | Pass | Specific, 154 characters. It still ends "Dec 5, 2026" (see fix 7, no points). | G |
| S3 Headings | Pass | One H1, no skipped levels. | G |
| S4 Canonical | Pass | https://thedevedit.com/docker-alternatives/ | G |
| S5 JSON-LD matches page | Pass | The headline equals the H1, and the author and dates match. The 5 FAQPage answers match the visible text, including the new FAQ 2, 3 and 5 wording. | G |
| S6 Images alt text | Pass | 13 decorative logos sit next to visible names and have empty alt text. | G |
| S7 Internal links | Pass | FAQ 5 now links `<a href="/docker-review/">Docker review</a>`. Hubs /dev-tools/, /devops/ and /alternatives/ are also linked. | G |

## Sub-questions
The 12 fan-out queries come from the keyword memory, unchanged so this score compares with score-1. One WebSearch for "docker alternatives" this run showed no clearly missing question. The results again centre on Podman, containerd, runC and Kubernetes, all excluded.

| Sub-question | Answered? | Where | Origin |
|---|---|---|---|
| best docker desktop alternative | Yes (1) | Short answer; FAQ 1 | search |
| free docker alternative for commercial use | Yes (1) | FAQ 2; table | search |
| docker alternative for mac | Yes (1) | Quick pick "BEST FOR MAC"; OrbStack | search |
| docker alternative for windows | Yes (1) | FAQ 3 | search |
| can docker alternatives run dockerfiles and compose files | Yes (1) | FAQ 4; Stay-with lines | search |
| does docker license cover docker engine | Yes (1) | FAQ 5 | inferred |
| docker desktop pricing for companies | Yes (1) | Switching-from card; Why 01 and 02 | inferred |
| rootless daemonless docker alternative | Partly (0.5) | LXC unprivileged containers only | search |
| docker alternative with local kubernetes cluster | Partly (0.5) | OrbStack "built-in single-node cluster" (Kubernetes isn't named) | search |
| container runtime for production servers | No (0) | Not covered (CNCF tools excluded) | search |
| docker alternative with sso and compliance | Partly (0.5) | SSO for OrbStack and Incus; no compliance certifications for any tool | inferred |
| build container images in ci without docker | No (0) | Not covered | search |

Score: 8.5 of 12 = 71% (Partial).

## Off-page (not scored)
- **Reputation:** `"thedevedit" -site:thedevedit.com` returned only lookalike domains (theDev.uk, BuiltWith listings), with nothing about this site. The author search in score-1 also found nothing. For a small site, the rater guidelines (3.3.5) treat no reputation information as neutral, not negative.
- **Rankings and AI citations:** they can't be measured while the page is `noindex`. Ahrefs wasn't called (workspace unit cap).

## Changes since the last score
| Area | Previous | New | Change |
|---|---|---|---|
| Trust and accuracy | 6.7 | 8.3 | +1.7 |
| Experience and originality | 5.8 | 5.8 | 0 |
| Helpfulness and intent | 10.0 | 10.0 | 0 |
| Reviews guidance | 7.5 | 8.8 | +1.3 |
| Coverage | 9.0 | 9.0 | 0 |
| AI extraction | 10.0 | 10.0 | 0 |
| Expertise and authorship | 8.8 | 8.8 | 0 |
| Writing and house style | 8.3 | 9.2 | +0.8 |
| Freshness | 9.0 | 10.0 | +1.0 |
| On-page SEO and schema | 9.3 | 10.0 | +0.7 |
| **Overall** | **81** | **59 (87 uncapped)** | **-22 (+6 uncapped)** |

Earlier fixes:
- 1 T4 disclosure line: **done**.
- 2 T5 "natively" and "strongest": **done** (visible text and JSON-LD).
- 3 R8 ranking reason and W1 split: **done**.
- 4 F2 dateModified: **done** (2026-12-16, with the visible date bumped for a real change).
- 5 R5 recent changes: **done** for Incus and Finch. The Finch attribution "per Finch's GitHub releases" introduced V5.
- 6 R1 admin and compliance for Finch and LXC: **partly done** (Finch GPG-keyed APT; LXC signed tarballs). No tool is rated on SOC 2 or ISO 27001.
- 7 S7 Docker review link: **done**.
- 8 W4 repetition: **partly done** (Finch Pros 1, LXC Pros 3 and the LXC Why repeat were removed). The Incus GPG and LXC tools repeats remain.
- 9 A2 author background: **not done** (needs human input).
- 10 Colima listing: **not done** (needs human input).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
