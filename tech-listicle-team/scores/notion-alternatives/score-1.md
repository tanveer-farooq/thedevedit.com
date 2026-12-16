# Article score: The 7 best Notion alternatives for 2026

Source: notion-alternatives/index.html (live at https://thedevedit.com/notion-alternatives/) · Type: alternatives · Primary query: notion alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 83/100 (Good)
No veto applies, so the score is not capped.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at the page itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 2,967 main words are in the raw HTML. HTTP status and X-Robots-Tag were not checked because the source was the local file.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 7.5 | 13.5 | G, H | Normal | No claim links to its source: 0 of 46 blocks with numbers carry a link, and Sources is one sentence with no links (house rule) |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | No first-hand evidence of use. Expected under the docs-based method; alternatives pages ban screenshots |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | Dated changes for only 2 of 7 tools; SSO status missing for AFFiNE and Obsidian |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Open-source, AI and database sub-questions are answered only in passing |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None. Missing citations count under T2 |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author's background is Java and contact-centre software, not docs or wiki tools |
| 8 | Writing quality and house style | 6 | 7.5 | 4.5 | H, G, O | Normal | One grammar slip in "Why teams look", Cons that repeat the summary, and 4 tools without an Integrations field |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | The JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No links to the live /notion-review/, /confluence-review/ or /notion-vs-obsidian/ |
| | **Total** | **100** | | **83.1, rounds to 83** | | | |

## Vetoes
None.
- V1: no testing claims. The dek says "no tool was installed, run or benchmarked", and the method says "We did not install, run or benchmark any tool".
- V2: all 10 spot-checked claim groups are Correct, including every price, plan, limit and certification checked.
- V3: no sponsored or affiliate links. Signals: no affiliate-looking URLs, no `rel=sponsored`. Every Visit button links to a pricing page with `rel="nofollow noopener"`.
- V4: the H1 count (7) matches the 7 listings, and "2026" is the current year.
- V5: Notion is not on `excluded-vendors.md`, and Atlassian products are allowed ("Not excluded … Microsoft, Google, AWS and Atlassian products"). No other listed vendor appears.
- V6: the author page exists at /authors/sameer-misger/. A4 is Unknown, not Fail.

## 3 fastest wins
1. Add `dateModified` to the Article JSON-LD: +0.8 pts (F2) · S · `<head>`, Article block, the line after `"datePublished": "2026-12-05",`
   Paste-ready: `"dateModified": "2026-12-05",`
   This matches the visible "Updated DEC 5, 2026". Later commits (logos Dec 8, link and disclaimer removal Dec 11, social tags Dec 14) did not change the article's facts, so Dec 5 stays. If fixes 2 and 3 ship, set both the visible date and `dateModified` to the day you ship them.
2. Fix the sentence that starts in lower case: +0.5 pts (W3) · S · "Why teams look for Notion alternatives", reason 03 "Region choice", replaces `only on Enterprise you "can request to move existing workspace data to your selected data region".`
   Paste-ready: "Only Enterprise workspaces "can request to move existing workspace data to your selected data region"."
   (The quote is already on the page; 14 words.)
3. Replace two Cons that repeat the summary with new, verified limits: +0.5 pts (W4) · S · Cons, ClickUp bullet 2 and Outline bullet 1
   - ClickUp, replaces "SCIM provisioning and audit trails need Enterprise." (the summary already says "SAML, SCIM and audit logs sit on Enterprise"). Paste-ready: "Free, Core and Business each allow only one Doc wiki." Source: https://clickup.com/pricing, feature table row "Doc Wikis 1 max 1 max 1 max Included Included" (Free, Core, Business, Enterprise, Max), checked 2026-12-16.
   - Outline, replaces "Cloud starts as a 30-day trial, not a free plan." (the summary already says "after a 30-day trial, with no free hosted plan"). Paste-ready: "Self-hosted Enterprise has a 100-user minimum." Source: https://www.getoutline.com/pricing, Enterprise "$5/user/mo billed annually, 100 user min", checked 2026-12-16.
   Both bullets stay under 12 words (page-structures 1.4).

After all three: about 85 (Strong). Writing rises to 9.2 and Freshness to 10.0.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | F2 | Add `dateModified` (win 1) | Article JSON-LD | 0.8 | S |
| 2 | W3 | Capitalise and rephrase reason 03 (win 2) | Why teams look, 03 Region choice | 0.5 | S |
| 3 | W4 | Swap 2 repeated Cons for verified new limits (win 3) | Cons: ClickUp, Outline | 0.5 | S |
| 4 | R5 | Add one dated "what changed" fact each for ClickUp, AppFlowy, Slite, AFFiNE and Obsidian, in summary paragraph 2 or a Standout features bullet. Obsidian's Bases core plugin is already named; add the release it shipped in. [NEEDS SOURCE: each vendor's changelog or release notes, with a date]. Confluence (Data Center sales end March 30, 2026; Rovo usage billing from Dec 3, 2026) and Outline (Nov 14, 2026 search filters) already do this | Listings 01, 04, 05, 06, 07 | 0.75 | M |
| 5 | R1 | Rate every tool on the admin factor and say where it runs. AFFiNE and Obsidian have no SSO statement, and ClickUp and Slite never say they are cloud-only. Add one sentence each, for example in Why we picked it. [NEEDS SOURCE: AFFiNE SSO by plan; Obsidian SSO or account controls; ClickUp and Slite hosting options] | Listings 01, 05, 06, 07 | 0.75 | M |
| 6 | S7 | Point the Confluence quick-pick "Review →" at /confluence-review/ instead of #alt-confluence (page-structures: "Link to the tool's review where one is live"). Add the one allowed FAQ link at the end of "Can I move my Notion workspace to another tool?": "Our Notion vs Obsidian page compares the two." with the anchor "Notion vs Obsidian" to /notion-vs-obsidian/ | Quick picks; FAQ 2 | 0.29 | S |
| 7 | E3 | Back each "best for" label with first-hand evidence, only where the author really used the product (free tiers exist for ClickUp, Confluence, AppFlowy, AFFiNE and Obsidian). [NEEDS HUMAN INPUT: real use and what was seen] | Why we picked it, each listing | 1.17 | L |
| 8 | W5 | Add the missing Integrations field for AppFlowy, Slite, AFFiNE and Obsidian ("Integrations include A, B, C…", 4 to 8 allowed vendors, from vendor docs). [NEEDS SOURCE: each vendor's integrations page] | Fact sheets 04 to 07, between Standout features and Pricing | 0.5 | M |
| 9 | A2 | Add a reviewer or author whose real background includes running team wikis or docs tools, where that is true. [NEEDS HUMAN INPUT: who, and their real experience] | Byline; About the author | 1.0 | L |
| 10 | F5, H1 (time-sensitive) | "for 2026" in the H1 and JSON-LD headline goes stale on Jan 1, 2027. Re-check prices and change it to 2027 at the next refresh. The slug does not change | H1, JSON-LD | 0 now. F5 and H1 fail in 16 days | S |

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 (and the citation half of X5) | Each factual tool claim links to its primary source. Today 0 of 46 blocks with numbers carry a link. Only the 10 pricing Visit buttons link out; quoted docs ("Its security page states SOC 2 Type II", "per the Confluence features page") have no URL | page-structures.md 0, Links and sources (user 2026-12-11): no inline vendor links, and Sources is one sentence with no links. Only review pages get the `src-list` (user 2026-12-14). Possible fix: extend the `src-list` (one `<li>` per official page used, `rel="nofollow noopener"`) to alternatives pages | 3.0 |
| T4 | A visible statement of commercial relationships near the top | The line "No sponsored placements or affiliate links on this page." is review-only (page-structures.md 0, user 2026-12-14), and alternatives pages list "a trust line" under "Not on the page" (4) | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4: "Not on the page: … screenshots". The author must also really use each product [NEEDS HUMAN INPUT] | 2.33 |
| E2, R8 | Say how many tools were considered, and why #1 beat #2. Today "Confluence matches ClickUp on docs features and admin controls" leaves the tie-break unstated | page-structures.md 4.6: "No weights or scoring arithmetic; those stay in research.md". No research.md survives for this slug, so the candidate count needs the author [NEEDS HUMAN INPUT] | 1.92 (E2 1.17, R8 0.75) |
| R3, E6 | A numeric comparison across the decision factors (deployment, SSO type, SCIM plan, version history days), which would also be original compiled data | page-structures.md 4.2: the table has Rank, Tool and Pricing columns, "No other columns" | 1.92 (R3 0.75, E6 1.17) |

## Section by section (LLM-judged)
The four ratings are 0 to 10, in this order: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro: dek, Switching from card, short answer, quick picks | 9 | 8 | 6 | 9 | 8.0 | The Confluence "Review →" goes to an on-page anchor while /confluence-review/ is live |
| 01 ClickUp | 9 | 9 | 5 | 8 | 7.8 | Enterprise SCIM is said in the summary, Why and Cons; the one-wiki limit below Enterprise is missing |
| 02 Confluence | 9 | 9 | 6 | 8 | 8.0 | Strong dated changes (Data Center, Rovo billing), but no source links |
| 03 Outline | 9 | 9 | 5 | 8 | 7.8 | The 30-day trial repeats in Cons |
| 04 AppFlowy | 9 | 9 | 5 | 8 | 7.8 | No Integrations field and no dated change |
| 05 Slite | 9 | 9 | 5 | 8 | 7.8 | "covers every docs feature we check" never shows real-time co-editing; no Integrations field |
| 06 AFFiNE | 8 | 8 | 5 | 7 | 7.0 | No SSO statement; "as shown with "Billed Annually Saving 15%" selected" is clumsy |
| 07 Obsidian | 9 | 9 | 5 | 8 | 7.8 | No SSO or admin statement; no Integrations field |
| Why teams look for Notion alternatives | 9 | 8 | 5 | 9 | 7.8 | Reason 03 starts in lower case; the Notion quotes lost their links on Dec 11 |
| 7 Notion alternatives, one set of criteria | 8 | 8 | 6 | 9 | 7.8 | No count of tools considered and no tie-break (house rule) |
| FAQs about Notion alternatives | 9 | 9 | 5 | 9 | 8.0 | No link to /notion-vs-obsidian/ |
| Sources | 5 | 7 | 3 | 7 | 5.5 | One sentence, no links (house rule for non-review pages) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | ClickUp (#1): Core $9, Business $17, Max $100 per user per month billed yearly; Free Forever $0 | "Core $ 9 … user / mo · billed yearly"; "Business … $ 17 … billed yearly"; Max "$ 100"; "Free Forever $ 0" | https://clickup.com/pricing | Correct |
| 2 | ClickUp: Free storage "capped at 60 MB"; "HIPAA support With BAA" on Enterprise | "60 MB Storage"; Enterprise: "Advanced SSO, SCIM, SAML HIPAA support With BAA" | https://clickup.com/pricing | Correct |
| 3 | Confluence: "Free forever for 10 users"; Standard $5.78, Premium $11.16 per user per month billed monthly; guests free up to 5 per paid user | "Free forever for 10 users"; offer schema "price":"5.78" and "11.16", "billingDuration":"P1M"; "Guests are free of charge, up to 5 guests per paid user." | https://www.atlassian.com/software/confluence/pricing | Correct |
| 4 | Confluence: new customers can't buy Data Center since March 30, 2026; Rovo "USD 0.01 per credit", overage billed since Dec 3, 2026 | "On March 30, 2026 at 23:59 PST, new customers will no longer be able to purchase new Data Center subscriptions"; "Usage-based billing started December 3, 2026."; "list price of $0.01 per credit over your allowance" | https://www.atlassian.com/licensing/data-center-end-of-life · https://www.atlassian.com/software/rovo/pricing | Correct. Note: $0.01 is the pay-as-you-go overage price; prepaid packs get volume discounts, so "Rovo packs" is loose wording |
| 5 | Outline: cloud Standard $3, Business $4 per user per month billed monthly; 30-day trial, no free hosted plan; self-hosted Business $4, 10-user minimum; SAML on self-hosted Business and Enterprise | "$3/user/mo billed monthly"; "$4/user/mo billed monthly"; "your first 30 days are free"; "$4/user/mo billed annually, 10 user min"; SAML 2.0 on self-hosted Business and Enterprise | https://www.getoutline.com/pricing | Correct |
| 6 | AppFlowy: Pro $12 annual or $16 monthly per member; Personal 1 workspace owner and 100 MB; Pro 90 days of version history; guest editors free | "Pro costs $16 per member per month when billed monthly, or $12 … annually"; "1 workspace owner"; "Up to 100 MB"; "Version history 7 days 90 days"; "Guest editors available in Pro are free of charge." | https://appflowy.com/pricing | Correct |
| 7 | Slite: Basic $10, Pro $20 billed yearly; 14-day trial with 500 shared credits; "OpenID SSO" on Pro, not SAML; Ask 30 questions per seat; HIPAA with BAA on Enterprise; SOC 2 Type II | "$20 per user/month Billed yearly"; "the 14-day free trial includes 500 shared credits"; Pro: "OpenID SSO"; "30 monthly questions per seat"; "HIPAA … for Enterprise customers who have entered into a Business Associate Agreement"; "annual SOC 2 Type II audits" | https://slite.com/pricing · https://slite.com/security | Correct |
| 8 | AFFiNE: Team "$10 per seat/month", Pro $6.75 annual; Free up to 3 members, 10 GB, 7 days history; AI "$8.9 / month billed annually"; Free 10 MB uploads, 3 login devices | "Team … $10 per seat/month"; "Pro … $6.75 per month"; "10 GB of Cloud Storage, 10 MB maximum file size, up to 3 members per Workspace, 7 day[s]"; "AFFiNE AI … $8.9 / month billed annually"; "Up to 3 login devices" | https://affine.pro/pricing | Correct |
| 9 | Obsidian: Sync $4 annual or $5 monthly; Publish $8 or $10 per site; commercial license $50 per user per year; at most 20 collaborators; Sync Standard 5 MB attachments; "Fine-grained permissions are not supported yet." | "Sync $4 USD Per user, per month, billed annually $5 USD … monthly"; "Publish $8 … $10"; "Commercial $50 USD Per user, per year"; "The maximum number of collaborators on a shared vault is 20 users."; "Maximum file size 5 MB"; "Fine-grained permissions are not supported yet." | https://obsidian.md/pricing · https://obsidian.md/help/sync/plans · https://obsidian.md/help/sync/collaborate | Correct |
| 10 | Notion (the tool being left): Plus $10, Business $20 per seat; Free and Plus "Trial of Notion AI"; page history 7, 30 and 90 days; "SAML SSO" on Business; SCIM and audit log on Enterprise, "Custom pricing" | Plan cards: Plus "$10", Business "$20"; "Trial of Notion AI" on Free and Plus; Business card lists "SAML SSO"; Enterprise card lists "User provisioning (SCIM)" and "Audit log"; page history "7 days", "30 days", "90 days" | https://www.notion.com/pricing | Correct. A WebFetch summary put SAML on Enterprise; the raw HTML shows it on the Business card, so the article is right |

Totals: 10 Correct, 0 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. The #1 pick and all 6 other alternatives were checked, plus the Notion reference card. Fetched copies are in the signals folder (`vendor/`).

## Area details

### 1. Trust and accuracy: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Pass | 10 of 10 Correct, including every buyer fact checked | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 46, with a citation or link in the same block: 0". Sources: "We built this page from each vendor's official pricing pages, documentation…" with no links. A house rule blocks the fix | G |
| T3 Cons honest | Pass | Real limits for every tool: "Search indexes "the first 70,000 bytes of text in a doc"." (Slite); "Fine-grained permissions are not supported yet." (Obsidian); "Pro costs more per member than ClickUp Core or Confluence Standard." (AppFlowy) | G |
| T4 Commercial relationships disclosed | Partial | Nothing is hidden: no affiliate URLs, no sponsor slots, Visit links are nofollow. But the page has no disclosure statement (signals: "Disclosure text: none found"; the old line was removed on Dec 11 by commit d113e97) | G, H |
| T5 No overclaims | Pass | "ClickUp is the best Notion alternative on our rubric". "Every" claims are scoped: "AppFlowy covers every deployment option we check" | G |
| T6 Dates honest | Pass | Visible "Updated DEC 5, 2026" equals `datePublished` 2026-12-05. Commits after (Dec 6 publish, Dec 8 logos, Dec 11 links, Dec 14 social tags) did not bump the date. The missing `dateModified` counts once, under F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | Images are 19 vendor logos and the author photo. "no tool was installed, run or benchmarked" (dek). Honest, but no evidence of use | G |
| E2 Method stated | Partial | "On December 5, 2026 we read each tool's official docs, pricing, security and help pages. We did not install, run or benchmark any tool" plus 5 named criteria. Missing: how many tools were considered | G |
| E3 "Best for" picks backed | Partial | Specific reason plus doc fact, for example AppFlowy "Best for air-gapped workspaces" backed by servers "On-prem, cloud, air-gapped". No first-hand evidence | G |
| E4 Analysis beyond vendor claims | Pass | A quoted "Stay with Notion if" line for every tool; "Its single sign-on is "OpenID SSO" on Pro, not SAML." (Slite); "Each Pro workspace is billed separately, per member, even when one person owns several." (AppFlowy) | G |
| E5 Paraphrase test | Pass | No match for "Teams leave Notion over AI tied to the Business plan" or "Your wiki goes stale and you want doc owners, verification and AI answers" | G |
| E6 Original data or visuals | Partial | The table copies each vendor's price and free access. "Why teams look" compiles Notion's own plan limits; no cross-tool data | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Notion alternatives for 2026" with 7 listings. Goes stale Jan 1 (fix 10) | G |
| H2 Answer near top | Pass | Comparison table at 3.4%, short answer before the first H2 at 12.5% | S |
| H3 No filler before answer | Pass | A 41-word dek, then the Switching from table | G, O |
| H4 Decide without searching again | Pass | Price, "Who it's for", "Stay with Notion if", Cons and the comparison table for every tool | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table for "notion alternatives" | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | 5 criteria named. SSO is rated for 5 tools, but AFFiNE and Obsidian get no SSO statement, and ClickUp and Slite never say they are cloud-only. Missing Integrations fields: see W5 | G |
| R2 What sets each apart | Pass | Best-for label plus "Switch if" for each, for example Obsidian: "You write alone or in a small group and want local markdown files that outlive any vendor." | G |
| R3 Numeric comparison across factors | Partial | The table compares price and free access only. A house rule fixes the columns | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons in all 7 listings | G |
| R5 Recent changes | Partial | Present: Confluence "Since March 30, 2026, new customers have not been able to buy Data Center"; Rovo "overage billed since Dec 3, 2026"; Outline "a November 14, 2026 update added … filter chips". Missing for the other 5 tools | G |
| R6 Links to useful resources | Pass | A pricing-page Visit button for every tool. Docs links are missing: see T2 | G |
| R7 Each entry stands alone | Pass | Each listing has what it is, a price, who it suits and limits | G |
| R8 Ranking explained | Partial | "ClickUp is strongest on docs features and admin controls", but "Confluence matches ClickUp on docs features and admin controls" leaves why #1 beats #2 unstated (house rule) | G |

### 5. Coverage of the question: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Keyword in the title, H1, meta, first 100 words and 4 H2s (signals) | S |
| Q2 Sub-questions answered | Pass | 9 of 12, or 75% (table below) | S |
| Q3 Answers easy to find | Pass | Under labelled fields, the table and 4 FAQ headings | S |
| Q4 Focused | Pass | No off-intent sections | G |
| Q5 Slug describes page | Pass | /notion-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | 2,967 main words in the raw HTML; picks, table and prices are static | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<thead>` and `<th scope="col">` | S |
| X3 Sections stand alone | Pass | Signals: no section opens with a pronoun; H3s name the tool | S |
| X4 Quotable statements | Pass | "Outline is an open-source team knowledge base with realtime editing, offered as a hosted cloud or on your own servers." | S |
| X5 Specific facts per tool section | Pass | Prices, limits and certifications in every listing. Missing links count under T2 | S? |
| X6 Neutral wording | Pass | Signals: no hype or AI-tell words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 5, 2026" linked to /authors/sameer-misger/ | G |
| A2 Author page with relevant background | Partial | The page exists. Its bio is "Application Development Team Lead" with Genesys, Java and contact-centre routing, not docs or wiki tools | G |
| A3 Technical depth | Pass | Correct use of SAML vs OpenID SSO, SCIM, Entra ID group sync, air-gapped deployment, local-first sync, MCP, BAA | G |
| A4 Credentials real | Unknown | The author JSON-LD lists Genesys and Oracle certifications and a LinkedIn profile; they could not be checked and no outside source was found | G |
| A5 Topic fits the site | Pass | A productivity tool page in the Productivity & Collaboration hub of a general tech site | G |

### 8. Writing quality and house style: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | Signals flag 3 of 74. Two are FAQ answers of 3 sentences, which the FAQ rule allows ("runs 2 to 3 sentences, 60 words at most"). The third is the author bio, where the "More from Sameer" link is counted as a sentence | H |
| W2 Clean wording | Pass | 0 em dashes, no banned words (signals) | H |
| W3 No errors | Partial | "only on Enterprise you "can request to move existing workspace data…"" (Why, 03) starts in lower case and reads ungrammatically | G |
| W4 No repetition | Partial | ClickUp's Enterprise SCIM sits in the summary, Why and Cons; Outline's 30-day trial in the summary and Cons. page-structures 1.4: "Say it once." | H |
| W5 House structure | Partial | Switch layout and 7 tools are right, but AppFlowy, Slite, AFFiNE and Obsidian have no Integrations field, which 1.4 lists as a required field | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 5, 2026" | G |
| F2 Matches JSON-LD `dateModified` | Fail | The JSON-LD has `datePublished` only; signals: "JSON-LD dateModified n/a" | G |
| F3 Updated in last 90 days | Pass | 11 days ago | S |
| F4 "Prices checked" date | Pass | "Prices checked by hand on Dec 5, 2026 from vendor pricing pages, in USD" | H |
| F5 No stale year | Pass | "for 2026" is current until Dec 31 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Notion alternatives \| TheDevEdit" (37 chars) | G, O |
| S2 Meta description | Pass | "The 7 best Notion alternatives for team docs and wikis, ranked from official docs and pricing on features, deployment, price and admin. Prices checked Dec 2026." | G |
| S3 Headings | Pass | One H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/notion-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline matches the H1, author matches the byline, FAQPage matches the 4 visible FAQs. Missing `dateModified` counts under F2 | G |
| S6 Images | Pass | 19 decorative logos and the byline avatar have empty alt; the author box photo has alt "Sameer Misger" | G |
| S7 Internal links | Partial | Links only to /productivity/, /alternatives/ and the author page. Not linked: the live /notion-review/, /confluence-review/, /notion-vs-obsidian/ and /confluence-alternatives/ | G |

## Sub-questions
The Fan-out field in the keyword memory was empty, so this list was built from one search ("best notion alternatives") and the H2/H3 headings of zapier.com/blog/best-notion-alternatives and clickup.com/blog/notion-alternatives. thedigitalprojectmanager.com and cloudwards.net blocked the fetch. Proposed Fan-out (not written to `keywords.md`, see the return note): what is the best notion alternative ; free notion alternative ; open source notion alternative ; can i self-host a notion alternative ; notion alternative for teams with sso ; why do teams leave notion ; offline local-first notion alternative ; how to move from notion to another tool ; notion alternative for microsoft 365 users ; notion alternative with databases ; notion alternative with ai ; notion vs obsidian

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Notion alternative? | search | Yes (1) | The short answer |
| Is there a free Notion alternative? | inferred (secondary keyword) | Yes (1) | Table "Pricing & free access": free tiers for 6 of 7 |
| What is the best open-source Notion alternative? | search (secondary keyword) | Partly (0.5) | Outline, AppFlowy and AFFiNE are called open source in their summaries; no direct answer |
| Can I self-host a Notion alternative? | inferred (secondary keyword) | Yes (1) | FAQ "Can I self-host a Notion alternative?" |
| Which alternative suits teams that need SSO and admin controls? | inferred (secondary keyword) | Partly (0.5) | Spread across listings; no cross-tool answer |
| Why do teams leave Notion? | search | Yes (1) | "Why teams look for Notion alternatives" |
| Which alternative works offline or local-first? | search | Yes (1) | AFFiNE and Obsidian best-for labels and summaries |
| Can I move my Notion workspace to another tool? | inferred | Yes (1) | FAQ "Can I move my Notion workspace to another tool?" |
| What about Microsoft 365 users (Loop)? | search | Partly (0.5) | FAQ on Entra ID says Loop was not ranked |
| Which alternative has the best databases? | search | Partly (0.5) | Confluence databases, Slite Collections, Obsidian Bases; no direct answer |
| Which alternative has the best AI? | search | Partly (0.5) | ClickUp Brain, Rovo, AppFlowy local AI, Slite Ask; no direct answer |
| Notion vs Obsidian (or Confluence)? | inferred | Partly (0.5) | Stay with Notion lines; no link to /notion-vs-obsidian/ |

Score: 9 of 12 (75%), Pass.

## Off-page (not scored)
- Reputation: "thedevedit" -site:thedevedit.com returned only lookalike domains, and "Sameer Misger" thedevedit returned other people named Sameer. Rater guidelines 3.3.5 treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.
- Competitor context: the top results are mostly vendor-written or affiliate roundups (Zapier, ClickUp, Capterra), several with "tested" claims. Zapier's list names Microsoft Loop, Tana and Superhuman Docs; this page addresses Loop in the FAQ.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
