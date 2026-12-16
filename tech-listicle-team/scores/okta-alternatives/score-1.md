# Article score: The 7 best Okta alternatives for 2026

Source: okta-alternatives/index.html (local copy of https://thedevedit.com/okta-alternatives/) · Type: alternatives · Primary query: okta alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 80 by V2 (three wrong buyer facts: Google Cloud Identity Premium price called unpublished, FusionAuth SCIM placed on "premium" plans, Ping implied to have no free trial) and V5 (excluded vendor JumpCloud named in the method section; "GitHub" named in Sources). All five triggers are short text edits. With them done, the page scores about 83 (Good).
Eligibility: BLOCKED BY CHOICE. The house `noindex` is the only blocker (robots.txt allows every search and AI crawler, canonical is self, 2,747 words in raw HTML). No search engine or AI answer engine can show or cite this page until `noindex` is removed.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.0 | 9.0 | G,G,G,G/H,G,G | normal | 3 wrong buyer facts (Google, FusionAuth, Ping); no source links (house rule) |
| 2 | Experience and originality | 14 | 6.7 | 9.3 | G x6 | normal | No first-hand captures (house bans screenshots on alternatives pages) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G,S,G/O,G,G,G | normal | None |
| 4 | Reviews guidance (alternatives) | 12 | 6.9 | 8.3 | G x8 | normal | No "what changed" facts for any tool; price-only comparison |
| 5 | Question coverage | 10 | 10.0 | 10.0 | S,S,S,G,S | normal | Migration and compliance (SOC 2, ISO 27001) not answered |
| 6 | AI extractability | 10 | 10.0 | 10.0 | S,S,S,S,S?,S | normal | None (links counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G x4 (A4 Unknown) | normal | Author background is appsec, not identity and access management |
| 8 | Writing and house style | 6 | 9.2 | 5.5 | H,H,G,H,H,O | normal | Lowercase fragment in reason 02; method H2 ends in a period |
| 9 | Freshness | 4 | 8.0 | 3.2 | G,G,S,H,G | normal | JSON-LD has no dateModified |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G x7 | normal | No link to the site's own Microsoft Entra ID vs Okta page |
| | **Total** | 100 | | **80.0 → capped at 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (price).** Google Cloud Identity, table row 06: "Premium price not published on editions page"; Pricing: "The editions page we checked does not show the Premium per-user price"; Cons: "No published Premium price on the editions page." Google's billing-plans page lists "$7.20 USD per user" (Flexible Plan) and "$6 USD per license" (Annual/Fixed-Term Plan). The "on the editions page" hedge does not save the absence claim: a buyer reads "Google hides the price". This also feeds the "Pricing clarity" criterion, so it may have cost Google rank.
- **V2 Wrong buyer fact (plan entitlement).** FusionAuth, Standout features: "SCIM and WebAuthn: both appear in the plan comparison as premium features." FusionAuth's comparison puts "SCIM Server" under "Enterprise Systems", ticked for Enterprise only. Passkeys/WebAuthn are on Community with "Free License Required".
- **V2 Wrong buyer fact (plan existence).** Ping Identity, Stay with Okta if: "You want published per-user prices and a free trial." That implies Ping has no trial. Ping's FAQ: "While there isn't a free version of our products, you can try Ping for 30 days." The cons line "No free tier on the pricing page" is correct.
- **V5 Excluded vendor.** Method section: "JumpCloud and Auth0 are not listed: Auth0 is an Okta product." JumpCloud is on `excluded-vendors.md`, which bans any mention "in any form", including also-considered lines.
- **V5 Excluded vendor.** Sources: "…documentation, help centers, GitHub repositories and product pages…" GitHub is excluded except for GitHub Copilot. This is a weak trigger (a generic noun), but the rule has no exception for it. It is the only page on the site with this wording.

No other veto applies. There are no testing claims (V1). The method says "We did not install or run any of them". There are no commercial links: rel=sponsored 0 and no affiliate URLs (V3). The title count of 7 matches the 7 listings (V4). The author has a real page on the site (V6 not triggered).

## 3 fastest wins
All five cap triggers are S fixes. The cap lifts only when all five ship (+21, or +4.2 each). Wins 1 to 3 below also recover T1. Fixes 4 and 5 in the ranked table are one-line deletions.

1. Give Google Cloud Identity's real Premium price: +1.0 pts, plus 4.2 of the cap lift · S · Google Cloud Identity. Change four places, then re-run the rubric's "Pricing clarity" criterion for Google [NEEDS HUMAN INPUT: does Google's rank change?].
   - Table row 06, price line. Replace "Premium price not published on editions page" with: "Premium $6 per user/mo on an annual plan, $7.20 flexible"
   - Opening summary, paragraph 2. Replace the whole paragraph with: "As of Dec 2026, Cloud Identity Free includes SSO and 2-Step Verification, and Premium is $6 per user a month on an annual plan. Automated provisioning needs Premium, and Okta fits lifecycle workflows across many non-Google apps better."
   - Pricing field. Replace it with: "As of Dec 2026, Cloud Identity Free costs nothing. Premium is $6 per user a month on the Annual/Fixed-Term Plan, or $7.20 on the Flexible Plan."
   - Cons, second bullet. Replace it with: "The $6 Premium price needs a one-year commitment."
   - Source: docs.cloud.google.com/identity/docs/how-to/compare-cloud-identity-billing-plans, checked 2026-12-16: "$7.20 USD per user", "$6 USD per license"; annual plan: "you commit to paying for one year of service".
   - If the rest of the page keeps "Nov 2026", add "Google row checked Dec 16, 2026" to the price-check note.
2. Correct the FusionAuth SCIM line: +1.0 pts, plus 4.2 of the cap lift · S · FusionAuth, Standout features, third bullet.
   - Paste-ready: "Passkeys and SCIM: Community gets passkeys (WebAuthn) with a free license, and the SCIM server is Enterprise only."
   - Source: fusionauth.io/pricing, checked 2026-12-16: "Passkeys/WebAuthn Free License Required"; "Enterprise Systems … SCIM Server", Enterprise column only.
3. Drop the implied "no trial" from Ping's stay line: +1.0 pts, plus 4.2 of the cap lift · S · Ping Identity, Stay with Okta if.
   - Paste-ready: "You want published per-user prices; Ping quotes every plan through sales." (12 words)
   - Optional, Pros, replacing the third bullet: "A 30-day PingOne trial is available." Source: pingidentity.com/en/support/faq.html, checked 2026-12-16: "you can try Ping for 30 days."

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 / V2 | Google Premium price (win 1). 1 of 3 fixes needed for T1 | Google Cloud Identity: table row, summary, Pricing, Cons | 1.0 (+4.2) | S |
| 2 | T1 / V2 | FusionAuth SCIM line (win 2). 1 of 3 fixes needed for T1 | FusionAuth, Standout features | 1.0 (+4.2) | S |
| 3 | T1 / V2 | Ping trial implication (win 3). 1 of 3 fixes needed for T1 | Ping Identity, Stay with Okta if | 1.0 (+4.2) | S |
| 4 | V5 | Remove JumpCloud. Replace "JumpCloud and Auth0 are not listed: Auth0 is an Okta product." with: "Auth0 is not listed because it is an Okta product." | Seven Okta alternatives, one set of criteria; second paragraph, first sentence | 0 (+4.2) | S |
| 5 | V5 | Remove "GitHub". Paste-ready: "We built this page from each vendor's official pricing pages, documentation, help centers, code repositories and product pages, checked on the date in the byline." | Sources sentence | 0 (+4.2) | S |
| 6 | T5 | Drop the unsupported "cheapest": Zitadel Pro ($100/mo) and authentik customer accounts ($0.02 each) undercut FusionAuth Starter ($162/mo). Paste-ready: "FusionAuth gives a free, self-hosted route off Okta Customer Identity. "FusionAuth Community is free and unlimited", and hosted plans start well below Okta's $3,000 monthly base fee." | FusionAuth, Why we picked it (both sentences) | 1.5 | S |
| 7 | F2 | Add `"dateModified": "<date fixes 1 to 5 ship>",` after `"datePublished": "2026-11-15",` and set the visible "Updated" date to the same day | JSON-LD Article; byline | 0.8 | S |
| 8 | W3 | Reason 02 starts with a lowercase fragment. Paste-ready: "Okta lists no price for Professional or Enterprise and says "we recommend contacting our sales team for a custom quote"." (okta.com/pricing, checked 2026-12-16). Also drop the trailing period from the H2 "Seven Okta alternatives, one set of criteria." and use the house form "7 Okta alternatives, one set of criteria" | Why teams look for an Okta alternative, 02; method H2 | 0.5 | S |
| 9 | S7 | Add the one FAQ link the house allows to the site's own comparison. In the Microsoft 365 FAQ, replace sentence 2 with: "Teams on those plans may already own the licenses; see <a href="/microsoft-entra-id-vs-okta/">Entra vs Okta</a>." Keep the JSON-LD answer text identical, without the tag | FAQ "Which Okta alternative works best with Microsoft 365?" | 0.29 | S |
| 10 | R5 | Add one dated "what changed" fact per tool to opening summary paragraph 2 or Standout features. Examples: Entra ID's rename from Azure AD, Zitadel's move to AGPL-3.0. [NEEDS SOURCE: Microsoft Learn rename notice with date; Zitadel license-change announcement with date; each other vendor's changelog or release notes] | Each tool | 1.5 | M |
| 11 | E6 | Add one compiled-cost FAQ answer (draft below). This raises E6 (originality and effort), not E1 | New FAQ "What does an Okta alternative cost for 50 staff?" or the cheapest-alternative FAQ | 1.17 | M |
| 12 | R1 | Rate every tool on every criterion. Missing today: deployment model for OneLogin; conditional or adaptive access for authentik, Zitadel and Ping. No tool has compliance (SOC 2, ISO 27001), which identity buyers screen on. [NEEDS SOURCE: each vendor's trust or compliance page; authentik, Zitadel and Ping policy docs] | Each tool's Standout features or Cons | 0.75 | M |
| 13 | R8 | Explain the order past #1 in words (allowed by house rule 4.6). Today OneLogin "matches Entra on features and integrations at lower prices" but sits below it with no reason given. Add one clause per rank on why it sits above the next. [NEEDS SOURCE: the rubric totals; research.md was deleted after publish] | Each Why we picked it, or after the criteria rows | 0.75 | M |
| 14 | E3 | Back each "best for" label with first-hand evidence. [NEEDS HUMAN INPUT: only if the author really uses a free tier or trial; never write "we tested"] | Each Why we picked it | 1.17 | L |
| 15 | A2 | Name a writer or reviewer whose real background includes identity, SSO or IAM work. [NEEDS HUMAN INPUT: only if true] | Byline and About the author | 1.0 | L |

Draft for fix 11: two paragraphs, 49 words in all. List prices were checked 2026-12-16 on each vendor's pricing page, for 50 workforce users over 12 months on the entry paid plan.
- Paragraph 1: "For 50 staff over 12 months at list price, OneLogin Basic costs $1,800, authentik Enterprise $3,000, Okta Starter $3,600, Google Cloud Identity Premium $3,600 on the annual plan and Entra ID P1 $4,200."
- Paragraph 2: "Okta Essentials costs $10,200 for the same 50 users. Features differ by plan, so check each Pricing field."
- Arithmetic: $3, $5, $6, $6, $7 and $17 × 50 × 12. FusionAuth and Zitadel are left out because they price per month or per daily active user, not per seat. OneLogin Basic limits security policies to 5. authentik is self-hosted, so add your own hosting cost.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to the primary source. Today 0 of 44 number blocks has a link; quotes say "per Microsoft Learn's SaaS app guides" with no link | page-structures.md 0 "Links and sources" (2026-12-11): no inline vendor links; the linked `src-list` under Sources is allowed on review pages only | 3.0 |
| T4 | A visible disclosure of commercial relationships, even when there are none | The disclosure line "No sponsored placements or affiliate links on this page." is specified for reviews only (2026-12-14); commit d113e97 (2026-12-11) dropped disclaimer lines | 1.5 |
| E1 | The publisher's own captures of each product in use | page-structures.md 4: "Not on the page: … screenshots"; docs-based method | 2.33 |
| R3 | A comparison with numbers across decision factors (deployment, conditional access, provisioning, compliance), not price alone. The 2026-11-15 version had Deployment and Free tier columns | page-structures.md 4.2: Rank, Tool, Pricing only, "No other columns"; "Not on the page: … a separate comparison-table section" | 0.75 |
| E2 / R8 | A count of tools considered and the rubric weights behind the ranking | page-structures.md 4.6: "No weights or scoring arithmetic". E2 is scored Pass on names (7 picks plus 4 named cuts) and R8 Partial; the house-compliant part of R8 is fix 13 | see fix 13 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, switching card, short answer | 9 | 8 | 6 | 9 | 8.0 | Google row says the Premium price is not published (Wrong) |
| Microsoft Entra ID | 9 | 9 | 6 | 9 | 8.3 | No dated change; free-tier MFA and SSO fact repeated in 4 places |
| OneLogin | 9 | 9 | 6 | 9 | 8.3 | Deployment model and compliance not stated |
| authentik | 9 | 9 | 7 | 9 | 8.5 | No conditional or adaptive access fact |
| FusionAuth | 8 | 9 | 5 | 8 | 7.5 | Wrong SCIM entitlement; "cheapest route here" overclaim |
| Zitadel | 9 | 9 | 6 | 9 | 8.3 | AGPL-3.0 move not dated; no conditional access fact |
| Google Cloud Identity | 7 | 9 | 4 | 8 | 7.0 | Wrong "no published Premium price", said 4 times |
| Ping Identity | 8 | 9 | 6 | 9 | 8.0 | Stay line implies no trial; a 30-day trial exists |
| Why teams look for an Okta alternative | 9 | 8 | 6 | 8 | 7.8 | Reason 02 starts with a lowercase fragment |
| Seven Okta alternatives, one set of criteria | 8 | 8 | 6 | 8 | 7.5 | Names excluded JumpCloud; order past #1 not explained |
| FAQs about Okta alternatives | 9 | 9 | 6 | 9 | 8.3 | No migration or compliance question |
| Sources | 5 | 7 | 3 | 8 | 5.8 | Names GitHub; kinds of pages only, no list (house rule) |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Okta Starter $6, Essentials $17 per user/mo; $1,500 annual minimum; suites bill annually; Customer Identity base $3,000/mo | "$1,500 annual contract minimum required for Okta Workforce Identity"; "All suites are billed annually"; "required Enterprise base product at $3,000 per month, billed annually" | okta.com/pricing/ | Correct |
| 2 | Entra P1 $7, P2 $10, Suite $12 per user/mo, paid yearly; Free covers "MFA, unlimited SSO, and password self-service" | "$7.00 user/month, paid yearly"; P2 "$10.00"; Suite "$12.00"; "MFA, unlimited SSO, and password self-service" | microsoft.com/en-us/security/microsoft-entra-pricing | Correct |
| 3 | P1 comes with Microsoft 365 E3, P2 with E5 | "Microsoft 365 E3 includes Microsoft Entra ID P1"; "Microsoft 365 E5 includes Microsoft Entra ID P2" | same page, FAQ | Correct |
| 4 | OneLogin Basic $3, Essentials $6, Business $10, Enterprise "Call for Pricing"; Basic limits security policies to 5; free trial, no free plan | "Basic … $3 /user/month"; "$6"; "$10"; "Call for Pricing"; Security Policies "Limit to 5"; "Free trial" | onelogin.com/product/pricing/ | Correct |
| 5 | authentik Enterprise $5 per workforce user/mo, billed annually; Enterprise Plus from $20k a year; no hosted version | "$5/user/month … Billed annually"; "Starting at $20k annually"; "We do not currently provide a hosted version of authentik." | goauthentik.io/pricing/ | Correct |
| 6 | FusionAuth Community free and unlimited; Starter from $162/mo; Essentials from $2,970/mo | "FusionAuth Community is free and unlimited"; Starter from $162/mo; Essentials from $2,970/mo, billed annually | fusionauth.io/pricing | Correct |
| 7 | "SCIM and WebAuthn: both appear in the plan comparison as premium features" | "Enterprise Systems … SCIM Server", ticked for Enterprise only; "Passkeys/WebAuthn Free License Required" on Community | fusionauth.io/pricing | **Wrong** |
| 8 | Zitadel Free 100 DAU, unlimited orgs; Pro $100/mo with 25,000 DAU; 4 residency regions; AGPL-3.0 | "100 Daily Active Users"; "US$100/Month"; "25'000 Daily Active Users per month included"; "EU, US, Switzerland, Australia"; repo license AGPL-3.0 | zitadel.com/pricing; github.com/zitadel/zitadel LICENSE | Correct |
| 9 | Google Cloud Identity: "Premium price not published on editions page"; "No published Premium price" | "$7.20 USD per user" (Flexible); "$6 USD per license" (Annual/Fixed-Term). The Free/Premium feature split (SSO, 2SV, provisioning on Premium, 99.9% SLA) is correct per the editions page | docs.cloud.google.com/identity/docs/how-to/compare-cloud-identity-billing-plans (updated 2026-12-10); docs.cloud.google.com/identity/docs/editions | **Wrong** (no evidence the price is new; this has long been Google's list price) |
| 10 | Ping: no published prices, no free tier; Stay with Okta "if you want published per-user prices and a free trial" | "Contact our sales team for a quote tailored to your requirements."; FAQ: "there isn't a free version … you can try Ping for 30 days" | pingidentity.com/en/platform/pricing.html; pingidentity.com/en/support/faq.html; docs.pingidentity.com (30-day PingOne trial) | **Wrong** (trial implication; the prices and free-tier parts are Correct) |

Totals: 7 Correct, 3 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown. The checks cover the #1 pick, all six others and the Okta baseline.

## Area details
### 1. Trust and accuracy: 5.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims correct | Fail | Claims 7, 9 and 10 are Wrong buyer facts (plan entitlement, price, plan existence); also V2 | G |
| T2 Claims sourced | Fail | signals: 44 blocks with numbers, 0 with a link. The external links are 7 Visit buttons only. House rule blocks the fix (see the house-rule table) | G |
| T3 Cons honest | Pass | "Risk-based access needs P2." "Basic limits security policies to 5." "AGPL terms may need legal review." "Add-on pricing makes costs hard to compare." | G |
| T4 Commercial relationships disclosed | Partial | No commercial links (rel=sponsored 0, no affiliate URLs), but signals: "Disclosure text: none found" | G, H |
| T5 No overclaims | Partial | FusionAuth: "FusionAuth is the cheapest route here off Okta Customer Identity." Zitadel Pro is $100/mo against FusionAuth Starter at $162/mo. Other "only" and "widest" claims hold among the 7 picks | G |
| T6 Dates honest | Pass | Visible "Updated NOV 15, 2026". Later commits (Nov 30 summary rewrite, Dec 5 to 14 logos and meta) did not bump the date, so there is no false freshness. The missing dateModified is counted under F2 | G |

### 2. Experience and originality: 6.7/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images, all logos or the author photo. Screenshots are excluded by the alternatives template (see the house-rule table) | G |
| E2 Method stated | Pass | "On November 15, 2026 we reviewed each vendor's official docs and pricing pages. We did not install or run any of them…" There are 5 named criteria, and the cuts are named (CyberArk, AWS IAM Identity Center). No total count is given | G |
| E3 Best-for picks backed | Partial | Specific doc-based reasons, e.g. Ping "Buyers "Choose from fully-managed cloud, self-managed on-prem, hybrid, and FedRAMP-authorized environments"". No first-hand evidence | G |
| E4 Beyond vendor claims | Pass | A "Stay with Okta if" line for every tool, e.g. "You rely on Okta Workflows automation for onboarding."; FusionAuth "Built for customer login more than staff SSO." | G |
| E5 Paraphrase test | Pass | Exact-phrase searches for "FusionAuth is the cheapest route here off Okta Customer Identity" and "It is the only option here bundling device management with SSO in a free tier" found no copies | G |
| E6 Original data or visuals | Partial | The table puts each entry price side by side, but in mixed units (per user, flat per month, per daily active user). There is no compiled cost or cross-tool count | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Okta alternatives for 2026"; 7 listings; the year is current | G |
| H2 Answer near the top | Pass | signals: first table (7 picks with best-for lines) at 3.1% | S |
| H3 No filler before the answer | Pass | A 33-word dek, then the switching card and table | G, O |
| H4 Decide without searching again | Pass | Price, "Who it's for", Switch if / Stay with Okta if, cons and a price table for every tool | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table for "okta alternatives" | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots; the listing CTA sits at the end | G |

### 4. Reviews guidance (alternatives): 6.9/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Partial | Five criteria are named but not applied evenly. Conditional access is missing for authentik, Zitadel and Ping, and deployment for OneLogin. No compliance factor at all | G |
| R2 What sets each apart | Pass | Switch if lines, e.g. "You need on-prem, hybrid or FedRAMP hosting that Okta's cloud doesn't fit." | G |
| R3 Comparison with numbers | Partial | Table has price and free access only: "P1 $7, P2 $10 per user/mo, paid yearly Free tier (Entra ID Free)". The house template limits the columns | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per tool | G |
| R5 How each product changed | Fail | No version, rename, license change or plan change, dated or undated, for any of the 7 tools | G |
| R6 Links to resources | Pass | A Visit link to each tool's pricing or editions page (7 of 7) | G |
| R7 Entries stand alone | Pass | Each listing has a summary, price, switch and stay lines, fields, pros and cons | G |
| R8 Ranking explained | Partial | #1 is explained: "Entra ID covers everything we check for access features, entry access and integrations." But OneLogin "matches Entra on features and integrations at lower prices" and still ranks #2 with no reason given | G |

### 5. Coverage: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | signals: keyword in title, H1, meta and first 100 words; 4 H2s contain it | S |
| Q2 Sub-questions answered | Pass | 9.5 of 12 = 79% (table below) | S |
| Q3 Answers easy to find | Pass | Under headings, labelled fields, the table or the FAQ | S |
| Q4 Focused | Pass | No off-intent sections | G |
| Q5 Slug describes page | Pass | /okta-alternatives/ | S |

### 6. AI extractability: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | signals: 2,747 main words in raw HTML, 1 script tag | S |
| X2 Real table with header row | Pass | `<table class="ft">` with `<caption><h2>Okta alternatives compared</h2></caption>` and `<thead>` | S |
| X3 Sections stand alone | Pass | Headings name the tools; signals: no section opens with a pronoun | S |
| X4 Quotable statements | Pass | "authentik is an open-source identity provider you run on your own servers." "Microsoft Entra ID is the best Okta alternative for most teams on our rubric." | S |
| X5 Specific facts per tool | Pass | Prices, limits and plan names per tool ("Pro is US$ 100 /Month with 25,000 daily active users included"). Missing links are counted under T2 | S? |
| X6 Neutral wording | Pass | signals: no hype, AI-tell or banned words | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Zaid Bin Ashraf Updated NOV 15, 2026" | G |
| A2 Author page with relevant background | Partial | /authors/zaid-bin-ashraf/ exists. Bio: "Application security leader and offensive security researcher." Security-adjacent, but no identity or IAM work is named | G |
| A3 Technical depth | Pass | OIDC, SAML, LDAP, SCIM, RADIUS, Kerberos, conditional access, DAU pricing, AGPL-3.0, FedRAMP, single-tenant cloud | G |
| A4 Credentials real | Unknown | Bio claims "11 years and 100+ penetration tests". No outside source found to confirm or contradict it | G |
| A5 Topic fits the site | Pass | Generic tech site; breadcrumb category it-management | G |

### 8. Writing and house style: 9.2/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Pass | signals: 1 of 79 over the cap (the author bio, 3 sentences) | H |
| W2 Clean wording | Pass | 0 em dashes; no section 5 words | H |
| W3 No errors, not sloppy | Partial | Reason 02: "for Professional and Enterprise, Okta says…" (lowercase start). Method H2: "Seven Okta alternatives, one set of criteria." (trailing period). The JumpCloud sentence gives a reason only for Auth0 (see V5) | G |
| W4 No repetition | Pass | signals: no repeated sentences. Summary facts reuse field facts as the template asks | H |
| W5 House structure | Pass | Section 4 order, 7 tools, labelled fields, caption H2, quick picks, 5 criteria rows, 4 FAQs, Sources, CTA | H |
| W6 No invisible Unicode | Pass | signals: 0 | O |

### 9. Freshness: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated NOV 15, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | JSON-LD has only "datePublished": "2026-11-15"; signals: dateModified n/a | G |
| F3 Updated within 90 days | Pass | 31 days ago | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Nov 15, 2026 from vendor pricing pages, in USD, for the entry paid plans." | H |
| F5 No stale year | Pass | 2026 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Okta alternatives \| TheDevEdit" (house format) | G |
| S2 Meta description | Pass | "The 7 best Okta alternatives for 2026, ranked from vendor docs on SSO and MFA features… Prices checked Nov 15, 2026." | G |
| S3 Headings | Pass | One H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/okta-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline and author match; the 4 FAQ answers match the visible text. The dateModified gap is counted under F2 | G |
| S6 Images | Pass | Logos have empty alt (decorative, next to tool names); the author photo has alt | G |
| S7 Internal links | Partial | Raw HTML links internally only to the author page; the breadcrumb is a client-side `dc-import`. There is no link to the site's own /microsoft-entra-id-vs-okta/, although the #1 pick is Entra | G |

## Sub-questions
Fan-out was empty in the keyword memory; this list is now stored there. The list comes from one WebSearch for "okta alternatives" and the H2/H3 headings of rippling.com/blog/okta-competitors and lumos.com/topic/top-okta-alternatives-and-competitors. supertokens.com returned no server-side headings.

| Sub-question | From | Answered? | Where |
|---|---|---|---|
| What is the best Okta alternative? | search | Yes (1) | Short answer; table |
| What is the cheapest Okta alternative? | search | Yes (1) | FAQ |
| Is there an open-source or self-hosted Okta alternative? | search | Yes (1) | FAQ; authentik, Zitadel, FusionAuth |
| Why do teams leave Okta? | search | Yes (1) | Why teams look for an Okta alternative |
| Which Okta alternative works best with Microsoft 365? | inferred | Yes (1) | FAQ |
| How much does Okta cost, and is there a minimum contract? | inferred | Yes (1) | FAQ; switching card |
| Which alternatives have a free tier or trial? | inferred | Yes (1) | Table (the Ping trial error is counted under T1) |
| Which alternative suits customer identity (CIAM) rather than workforce SSO? | inferred | Yes (1) | FusionAuth, Zitadel |
| Which alternative suits on-prem, FedRAMP or regulated environments? | search | Yes (1) | Ping Identity |
| How do I migrate from Okta to another identity provider? | inferred | No (0) | Not covered |
| Which alternatives hold SOC 2 or ISO 27001? | inferred | No (0) | Not covered |
| Okta vs Microsoft Entra ID: which is better? | search | Partly (0.5) | Entra switch and stay lines; no link to the site's comparison page |

Score: 9.5 of 12 = 79% (Pass).

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Zaid Bin Ashraf" thedevedit` found no third-party mentions. Under rater guidelines 3.3.5, no reputation information for a small site is neutral.
- Rankings and AI citations cannot be measured while the page is `noindex`. Ahrefs was not called (unit cap).
- Context: most ranking "Okta alternatives" pages are vendor-written (Rippling, Lumos, Scalefusion, SuperTokens) or aggregators (G2, Capterra). A neutral, dated list is a gap this page can fill once it is indexed.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
