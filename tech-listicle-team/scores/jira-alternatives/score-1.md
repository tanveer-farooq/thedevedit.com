# Article score: The 7 best Jira alternatives for 2026

Source: jira-alternatives/index.html · Type: alternatives · Primary query: jira alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 59/100 (Needs work)
Capped from 81 by V2: two plan-entitlement claims (Plane SSO, ClickUp SCIM and audit logs) are contradicted by the vendors' own pricing pages. Without the cap the page scores 81 (Good).
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page, so no search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): local HTML, canonical https://thedevedit.com/jira-alternatives/, robots.txt in the repo allows Googlebot, Bingbot and every AI crawler checked, 3,243 main words in the raw HTML. HTTP status and X-Robots-Tag were not checked (local file).

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 5.8 | 10.5 | G, H | Normal | Two wrong plan-entitlement claims (Plane SSO, ClickUp SCIM); no linked sources for 42 number-bearing blocks |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | Logos only, no evidence of use (expected under the docs-based method) |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None; "for 2026" in the H1 goes stale in 15 days |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | No dated "what changed" fact for any of the 7 tools |
| 5 | Coverage of the question | 10 | 10.0 | 10.0 | S, G | Normal | Admin and compliance answers are spread across 7 entries |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S | Normal | None (citation links counted under T2) |
| 7 | Expertise and authorship | 8 | 10.0 | 8.0 | G | Normal (A4 Unknown) | Author certifications not confirmable from outside sources |
| 8 | Writing quality and house style | 6 | 7.5 | 4.5 | H, G, O | Normal | 4 paragraphs over the cap; same limits repeated in Stay with and Cons |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No link to the live /linear-review/ or /jira-review/ |
| | **Total** | **100** | | **81.1 → 81, capped to 59** | | | |

## Vetoes
- **V2 Wrong buyer fact (plan entitlement), Plane.** Plane entry, opening summary: "SAML and OIDC single sign-on start on the Business plan, at $13 per seat per month, billed annually." Plane's pricing page, self-hosted tab, marks SAML and OIDC "available" on Pro. The Wayback capture of plane.so/pricing from 2026-12-05 14:32 UTC shows the same, so this is Wrong, not Outdated. True for Plane Cloud only.
- **V2 Wrong buyer fact (plan entitlement), ClickUp.** ClickUp entry, Cons: "SCIM and audit logs need Enterprise." ClickUp's pricing page shows the self-serve Max plan ($100/user/mo, billed yearly, "Get Started") includes "Audit Logs & Session Management" and "Advanced SSO, SCIM, SAML". The page itself names the "$100 Max tier", so Max existed when it was written.
- V1, V3, V4, V5, V6: none found. No testing claims (signals; the dek says "no tool was installed, run or benchmarked"). No sponsored or affiliate links (rel=sponsored 0, affiliate URLs none). H1 count 7 matches 7 entries. No excluded vendor (signals, and a manual check of every named integration). The author page exists with a LinkedIn `sameAs`.

## 3 fastest wins
Both V2 triggers must be fixed before the cap lifts (59 → 81). Each one carries half the cap lift (+11) plus half of T1's 3.0 points.

1. Scope Plane's SSO sentence to Cloud: +1.5 pts plus +11 cap-lift share (1 of 2 fixes needed for V2 and T1) · S · Plane entry, opening summary, paragraph 2, sentence 2
   Paste-ready (replaces "SAML and OIDC single sign-on start on the Business plan, at $13 per seat per month, billed annually."): "On Plane Cloud, SAML and OIDC start on Business at $13 per seat per month, billed annually; self-hosted Pro includes both."
   Source: https://plane.so/pricing (verified 2026-12-16; SAML and OIDC rows, self-hosted tab: Pro "available"). Paragraph stays at 2 sentences, 43 words.
2. Add Max to ClickUp's SCIM con: +1.5 pts plus +11 cap-lift share (1 of 2 fixes needed for V2 and T1) · S · ClickUp entry, Cons bullet 1
   Paste-ready (replaces "SCIM and audit logs need Enterprise."): "SCIM and audit logs need Enterprise or the $100 Max plan."
   Source: https://clickup.com/pricing (verified 2026-12-16; Max: "Everything in Enterprise: … Audit Logs & Session Management … Advanced SSO, SCIM, SAML"; feature table marks SCIM Provisioning and Audit Trails "Included" for Enterprise and Max).
3. Add `dateModified` to the Article JSON-LD: +0.8 pts · S · `<head>`, Article block, after `"datePublished": "2026-12-05",`
   Paste-ready: `"dateModified": "2026-12-05",`
   If fixes 1 and 2 are applied, set both this value and the visible "Updated" date to the day of that edit.

After all three: about 85 (Strong), with no veto (Trust 7.5, Freshness 10.0).

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | V2, T1 | Scope Plane's SSO sentence to Cloud (text in win 1) | Plane, opening summary P2 | 1.5 (+11 of 22, 1 of 2 needed) | S |
| 2 | V2, T1 | Add Max to ClickUp's SCIM and audit con (text in win 2) | ClickUp, Cons 1 | 1.5 (+11 of 22, 1 of 2 needed) | S |
| 3 | F2 | Add `"dateModified"` to JSON-LD (text in win 3) | `<head>` JSON-LD | 0.8 | S |
| 4 | R5 | Add one dated "what changed" fact per tool as a Standout features bullet. Template: "New in <Mon YYYY>: <change>, per its changelog." [NEEDS SOURCE: a dated changelog or release-notes entry for each of the 7 tools] | Standout features, all 7 entries | 1.5 | M |
| 5 | E6, E4 | Add original compiled data as a 5th FAQ (4.7 allows 4 to 5), and copy it into the FAQPage JSON-LD. This raises E6 and E4 (originality and effort), not E1. Paste-ready: "### Do Jira alternatives cost less than Jira?" / P1: "For 25 users on each entry paid plan, Azure Boards costs $120 a month, Plane $150, OpenProject $181.25, Shortcut $212.50 and ClickUp $225. Linear costs $250 and GitLab $725, against $212 for Jira Standard at its monthly rate." / P2: "Plane, ClickUp, Linear, Shortcut, GitLab and OpenProject figures use yearly billing; Azure Boards and Jira bill monthly. We checked every price on the vendors' pricing pages on Dec 16, 2026." Sources: the 8 pricing pages in claims 1 to 10 (Azure: 20 paid users × $6; OpenProject USD $7.25 from its pricing script; Jira $8.48 from atlassian.com/software/jira/pricing). | FAQ, new last question | 1.17 | M |
| 6 | E2 | State how many tools were considered. Paste-ready (method lead, replaces sentence 1): "On December 5, 2026 we read the official docs, pricing and security pages of [NEEDS HUMAN INPUT: number] candidate tools." Keep sentence 2. research.md was deleted after publish, so only the author can supply the count. | 7 Jira alternatives, one set of criteria, lead | 1.17 | M |
| 7 | W1 | Split 3 of the 4 over-cap paragraphs (one may stay). ClickUp Why we picked it, P1: "ClickUp documents all seven work-tracking elements, including Sprint Burndown cards on dashboards. Every plan, up to the $100 Max tier, has a published price except Enterprise." P2: keep the Enterprise sentence as is. FAQ free answer, P1: "Azure Boards is free for the first 5 users, Plane's Free plan covers 12 users and Shortcut's covers 10." P2: the OpenProject and ClickUp sentences. FAQ import answer: see fix 9. Keep the FAQPage JSON-LD text identical. | ClickUp Why; FAQ 1 and 4 | 0.5 | S |
| 8 | W3 | Fix two sloppy spots. Plane Standout features bullet 2, paste-ready: "Layouts: projects switch between "Board, Spreadsheet, List, Gantt" views, per the Plane homepage." (drops the stray period inside the quote). Linear opening P1, paste-ready: "Linear is an issue tracker built around cycles, projects and initiatives, and a Jira alternative for product engineering teams that plan work in cycles. It ranks #5 of 7 Jira alternatives on our rubric." (drops the repeated "cycles, projects and initiatives"). | Plane features; Linear opening | 0.5 | S |
| 9 | S7, W1 | Add the one FAQ link to a review and split the import answer. P1: "Yes, for several picks. Plane imports "work items, users, and associated data from one Jira project at a time," per its pricing page." P2: "Linear's Jira importer brings Jira projects in as Linear teams, though "custom fields will not import to Linear." Our [Linear review](/linear-review/) has its plan limits." JSON-LD gets the same text without the link. | FAQ "Can I import my Jira projects?" | 0.29 | S |
| 10 | W4 | Say each limit once (page-structures 0, "Say it once"). Repeats: Plane audit logs on Enterprise Grid (Stay with Jira and Cons 2); OpenProject button-only automations (Stay with Jira and Cons 3); GitLab iterations on Premium (Stay with Jira and Cons 1); Plane Free 12 users (Pricing, Cons 3, FAQ); ClickUp 60MB (Cons 2 and FAQ). Replace the repeated Cons bullets with new documented limits. [NEEDS SOURCE: one new limit per replaced bullet from the vendor's docs or pricing page] | Plane, GitLab, OpenProject, ClickUp Cons | 0.5 | M |
| 11 | (accuracy tidy, 0 pts) | GitLab Pricing: the quote "Contact us for custom pricing." is no longer on the page (it now reads "Get custom pricing"). Paste-ready: "As of December 2026, Free is $0, Premium is "$29 per user/month, billed annually," and Ultimate has custom pricing." OpenProject: "25-user minimum" matches the page's default (on-premises) view, but its pricing script sets Cloud Basic at 5 users minimum. [NEEDS SOURCE: confirm the Cloud view of openproject.org/pricing before rewording to "25-user minimum on-premises, 5 on Cloud"] | GitLab Pricing; OpenProject table row and opening P2 | 0 | S |

Points overlap where one fix serves two items; they are not meant to be added up.

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to the primary source (vendor docs, pricing, trust pages). Today 42 number-bearing blocks have 0 links; only the 7 Visit buttons reach pricing pages, and the Sources section has no URLs. | page-structures.md 0 "Links and sources": no inline vendor links; the `<ul class="src-list">` source list is allowed on review pages only (2026-12-14). Smallest change: extend the src-list to alternatives pages. | 3.0 |
| T4 | A visible statement of commercial relationships near the top or the Visit buttons. The page has no commercial links, but says nothing either way. Candidate text (the approved review wording): "No sponsored placements or affiliate links on this page." | page-structures.md 0 (disclosure line is for reviews only) and section 4 "Not on the page: … a trust line". | 1.5 |
| E1 | The publisher's own captures of each product in use (signed-in UI, settings, output). [NEEDS HUMAN INPUT: only if the author actually does this] | page-structures.md 4 "Not on the page: … screenshots"; docs-based method. | 2.33 |
| E3 | Each best-for label backed by first-hand evidence, not only a cited doc fact. | Same as E1; can't reach Pass honestly without real use. | 1.17 |
| R3 | A comparison with numbers across the decision factors (deployment, SSO plan and price, audit logs), not price only. | page-structures.md 4.2: table columns are Rank, Tool, Pricing & free access; "No other columns". | 0.75 |
| R8 | Why #1 is #1 in scores or explicit weights. The page names 5 criteria but no weights or per-tool results. | page-structures.md 4.6: "No weights or scoring arithmetic; those stay in research.md." | 0.75 |

## Section by section (LLM-judged)
Score is the mean of four 0 to 10 ratings: Direct · Stands alone · Sourced · No filler.

| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card, short answer | 9 | 8 | 5 | 9 | 7.8 | Prices named "on each vendor's pricing page" with no source links beyond Visit buttons |
| 01 Plane | 8 | 9 | 6 | 8 | 7.8 | SSO sentence wrong for self-hosted Pro; audit logs said twice |
| 02 Azure Boards | 9 | 9 | 7 | 9 | 8.5 | "per the audit docs", "per the rules docs" named, not linked |
| 03 ClickUp | 8 | 9 | 6 | 8 | 7.8 | SCIM con ignores the $100 Max plan; Why we picked it is 3 sentences, 48 words |
| 04 GitLab | 9 | 9 | 7 | 8 | 8.3 | Ultimate quote no longer on GitLab's page; iterations-on-Premium said twice |
| 05 Linear | 8 | 8 | 7 | 8 | 7.8 | Lead repeats "cycles, projects and initiatives" in one sentence |
| 06 OpenProject | 9 | 9 | 7 | 8 | 8.3 | Button-only automations said twice; 25-user minimum not scoped to on-premises |
| 07 Shortcut | 9 | 9 | 7 | 9 | 8.5 | HIPAA BAA plan differs between Shortcut's security page and its pricing table |
| Why teams look for Jira alternatives | 9 | 9 | 8 | 9 | 8.8 | Atlassian quotes are verbatim but unlinked |
| 7 Jira alternatives, one set of criteria | 7 | 9 | 5 | 8 | 7.3 | No candidate count; criteria have no published results per tool |
| FAQs about Jira alternatives | 9 | 8 | 6 | 8 | 7.8 | Two answers over the paragraph cap; no cost question |
| Sources | 4 | 6 | 2 | 7 | 4.8 | One generic sentence, no URLs |

## Claims spot-checked
| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Plane: "Pro $6/seat/mo, billed annually Free tier (up to 12 users)" (table, #1 pick) | Pro "$6/user/mo (annually)"; Free "12 users" | https://plane.so/pricing | Correct |
| 2 | Plane: "SAML and OIDC single sign-on start on the Business plan, at $13 per seat per month" (opening P2) | SAML and OIDC rows, self-hosted tab: `"Pro":"available"`; Cloud tab: Business. Same on the 2026-12-05 Wayback capture. | https://plane.so/pricing ; https://web.archive.org/web/20261205143207/https://plane.so/pricing | Wrong (V2) |
| 3 | Azure Boards: "First 5 users free, then $6 per user per month," Basic + Test Plans $52; "Auditing is currently in public preview" | "First 5 users free, then $6 per user per month"; "$52 per user per month"; audit doc note: "Auditing is currently in public preview." | https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/ ; https://learn.microsoft.com/en-us/azure/devops/organizations/audit/azure-devops-auditing | Correct |
| 4 | ClickUp: Core $9 yearly or $12 monthly, Business $17, Max $100; Free Forever 60MB; Core "1K automations a month" | Core "$9 … Regular price $12"; Business "$17"; Max "$100"; "60 MB Storage"; "1K Automations / mo" | https://clickup.com/pricing | Correct |
| 5 | ClickUp Cons: "SCIM and audit logs need Enterprise." | Max ($100, "Get Started"): "Everything in Enterprise: … Audit Logs & Session Management … Advanced SSO, SCIM, SAML" | https://clickup.com/pricing | Wrong (V2) |
| 6 | GitLab: Premium "$29 per user/month, billed annually"; Free "5 users per top-level group and 400 compute minutes" | "$29 per user/month, billed annually"; "5 users per top-level group"; "400 compute minutes per top-level group per month". Ultimate now reads "Get custom pricing", not the quoted "Contact us for custom pricing." | https://about.gitlab.com/pricing/ | Correct (buyer facts); Ultimate quote wording no longer on the page |
| 7 | Linear: Basic "$10 per user/month" yearly; Free 250 issues, 2 teams, Basic 5; SAML, SCIM, audit log on Enterprise; security docs list "GDPR, SOC 2 Type II, ISO 27001, FedRAMP, and HIPAA" | Pricing page matches all limits and plan placements; docs: "Linear is compliant with GDPR, SOC 2 Type II, ISO 27001, FedRAMP, and HIPAA." | https://linear.app/pricing ; https://linear.app/docs/security | Correct |
| 8 | OpenProject: Basic $7.25 (25-user minimum), Professional $13.50, Premium $19.50 (100-user minimum); monthly billing only on Cloud Basic at $1.25 more; SSO starts on Professional | Pricing script: `basic … usd:7.25`, `professional … usd:13.5`, `premium … minUsers:100 … usd:19.5`, `basicMonthlyPrice:{… usd:1.25}`; page: "25 minimum users" (default view); SSO first on Professional | https://www.openproject.org/pricing/ | Correct (script sets Cloud Basic `minUsers:5`; see fix 11) |
| 9 | Shortcut: Team $8.50, Business $12; Free up to 10 users; SSO and SCIM on Business only as an add-on with no listed rate; HIPAA BAA on Business and Enterprise | "$ 8.50", "$ 12" per user/month; Free users 10; SSO "Add-on" on Business, "Contact our Support Team for details"; security page: BAA "to customers on our Business and Enterprise Plans" | https://www.shortcut.com/pricing ; https://www.shortcut.com/security | Correct (pricing table lists HIPAA "Available by request" under Enterprise only) |
| 10 | Jira: Standard $8.48 and Premium $15.56 monthly; "Free forever for 10 users"; Standard "400 automation steps per user per month"; Guard Standard "$4.35 per user / month" with "Enforced single sign-on (SSO)" | JSON-LD offers: 8.48 and 15.56 USD, P1M; "Free forever for 10 users"; "400 automation steps per user per month"; Guard: "$4.35 per user / month … Enforced single sign-on (SSO)" | https://www.atlassian.com/software/jira/pricing ; https://www.atlassian.com/software/guard/pricing | Correct |

Totals: 10 checked · Correct 8 · Wrong 2 · Outdated 0 · Unsupported 0 · Unknown 0.

## Area details

### 1. Trust and accuracy: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checked claims are correct | Fail | Claims 2 and 5 are Wrong plan entitlements (buyer facts, V2) | G |
| T2 Claims are sourced | Fail | Signals: "Blocks with numbers: 42, with a citation or link in the same block: 0"; external links are the 7 Visit buttons plus 3 quick-pick buttons; Sources section: "We built this page from each vendor's official pricing pages…" with no URLs. Named attribution ("per the audit docs") is present but not checkable. House-rule decision. | G |
| T3 Cons are honest | Pass | Real limits for every tool, e.g. Shortcut: "We don't offer an on-premises/self-hosted version yet"; GitLab: "Premium is billed annually." | G |
| T4 Commercial relationships disclosed | Partial | No sponsored or affiliate links (signals: rel=sponsored 0, affiliate URLs none), but "Disclosure text: none found". House-rule decision. | G, H |
| T5 No overclaims | Pass | "only" claims hold within the list: Azure "the only pick here with no sales-only tier" (every other pick has a quote tier, claims 1 to 9) | G |
| T6 Dates are honest | Pass | Visible "Updated DEC 5, 2026"; later commits (Dec 7 USD, Dec 11 links, Dec 14 share tags) did not bump the date. Missing `dateModified` counted under F2. | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | Images are 19 logos with empty alt and one author photo; no product captures. Blocked by page-structures 4 ("screenshots" not on the page). | G |
| E2 Method is stated | Partial | Dek: "no tool was installed, run or benchmarked"; method: "On December 5, 2026 we read each tool's official docs, pricing and security pages." Five criteria named. Missing: how many tools were considered. | G |
| E3 Best-for picks backed | Partial | Specific doc facts, e.g. Azure Boards: "free for the first 5 users"; no first-hand evidence (see E1). | G |
| E4 Beyond vendor claims | Pass | "Stay with Jira if" for every tool, e.g. Linear: "Linear's issue properties are a fixed set plus labels." | G |
| E5 Paraphrase test | Pass | No match for "Plane and GitLab are the only picks here that document every work-tracking element" or "OpenProject's automations only run from a button" | G |
| E6 Original data or visuals | Partial | Comparison table normalises entry-plan price per user per month in USD, but copies each vendor's stated price; no cross-tool totals or counts on the page. | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Jira alternatives for 2026"; 7 entries. The year goes stale on Jan 1, 2027. | G |
| H2 Answer near the top | Pass | Ranked table with best-for lines at 3.1%; "Plane is the best Jira alternative for most software teams" before the first H2 (11.8%) | S |
| H3 No filler before the answer | Pass | Dek opens with two buyer facts: "Jira Data Center goes read-only in 2029…" | G, O |
| H4 Decide without searching again | Pass | Price, "Switch if" and "Stay with Jira if" per tool, limits in Cons, comparison table | G |
| H5 Format matches intent | Pass | Ranked list, comparison, switch/stay guidance for "jira alternatives" | G |
| H6 No ads interrupting | Pass | No sponsor slot in the HTML | G |

### 4. Fit with Google's reviews guidance (alternatives): 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| R1 Decision factors, every tool rated | Pass | Five criteria (work tracking, deployment, free and entry access, pricing clarity, admin and compliance), each covered in every entry | G |
| R2 What sets each apart | Pass | Why we picked it, e.g. Shortcut "ships an MCP server" | G |
| R3 Comparison with numbers across factors | Partial | Table compares price and free tier only. House-rule decision (4.2). | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons in all 7 entries | G |
| R5 Recent changes | Fail | No dated version, changelog or plan change for any of the 7 tools; the dated changes are Jira's (Data Center end of life) | G |
| R6 Links to resources | Pass | Visit button to each tool's pricing page (signals: 7 vendor domains) | G |
| R7 Entries stand alone | Pass | Each entry opens "X is a … and a Jira alternative for …" with price and limit | G |
| R8 Ranking explained | Partial | "It ranks #1 of 7 Jira alternatives on our rubric"; criteria named, no weights or results. House-rule decision (4.6). | G |

### 5. Coverage of the question: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Signals: title yes, H1 yes, 4 H2s with all words | S |
| Q2 Sub-questions answered | Pass | 10.5 of 12 (88%), see Sub-questions | S |
| Q3 Answers easy to find | Pass | Free, open-source, self-host and import answers each have an FAQ H3 | S |
| Q4 Focused | Pass | Every section serves someone leaving Jira | G |
| Q5 Slug describes the page | Pass | /jira-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | 3,243 main words in raw HTML; 1 script tag | S |
| X2 Real `<table>` with header | Pass | `<table class="ft">` with `<thead>` and `<th scope="col">` | S |
| X3 Sections stand alone | Pass | Headings name tools; signals: no section opens with a pronoun | S |
| X4 Quotable statements | Pass | "Azure Boards is the work-tracking service inside Microsoft's Azure DevOps and a Jira alternative for teams…" | S |
| X5 Specific, sourced facts per tool | Pass | Prices, limits and plan names in every entry with a named source; missing links counted under T2 (see T2) | S? |
| X6 Neutral wording | Pass | Signals flag "ultimate" x2; both are GitLab's plan name | S |

### 7. Expertise and authorship: 10.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 5, 2026" | G |
| A2 Author page with background | Pass | /authors/sameer-misger/ exists: "Java developer since 2012", software architecture | G |
| A4 Credentials real | Unknown | Author page lists named certifications (Oracle Core Java, Java EE, Genesys) and a LinkedIn profile; no outside source found to confirm or contradict | G |
| A3 Technical depth | Pass | SCIM, SAML, OIDC, AGPL-3.0 vs GPLv3, air-gapped installs, Server CALs | G |
| A5 Topic fits the site | Pass | Developer and IT tooling site | G |

### 8. Writing quality and house style: 7.5/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| W1 Paragraph caps | Partial | Signals: 4 of 78 over cap (ClickUp Why 3 sentences/48 words; two FAQ answers; author bio) | H |
| W2 Clean wording | Pass | Em dashes 0; "ultimate" is a plan name | H |
| W3 No errors, not sloppy | Partial | "Board, Spreadsheet, List, Gantt." views (stray period); Linear lead says "cycles, projects and initiatives" twice in one sentence | G |
| W4 No repetition | Partial | Plane audit logs, OpenProject button automations, GitLab iterations on Premium each stated in both Stay with Jira and Cons | H |
| W5 House structure | Pass | Section order of page-structures 4; 7 tools; labelled fields; Switch if / Stay with on every entry | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 5, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | JSON-LD has `datePublished` only (signals: dateModified n/a) | G |
| F3 Within 90 days | Pass | 11 days | S |
| F4 Prices-checked date | Pass | "prices checked Dec 5, 2026"; OpenProject USD "read Dec 7, 2026" | H |
| F5 No stale year | Pass | 2026 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Jira alternatives | TheDevEdit" (35 chars) | G |
| S2 Meta description | Pass | Count, criteria and check date (158 chars) | G |
| S3 Headings | Pass | One H1, no skips | G |
| S4 Canonical | Pass | https://thedevedit.com/jira-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline, author and FAQ text match the page (missing dateModified counted under F2) | G |
| S6 Images | Pass | Logos are decorative with empty alt; author photo alt "Sameer Misger" | G |
| S7 Internal links | Partial | 4 internal links (author x3, /jira-vs-linear/); no link to the live /linear-review/ or /jira-review/ | G |

## Sub-questions
Fan-out in keywords.md was empty, so this list was built from one WebSearch for "jira alternatives" and the H2/H3 headings of monday.com/blog/rnd/jira-alternatives/ and zapier.com/blog/jira-alternatives (marked "search"), plus the memory's Secondary keywords and buyer needs (marked "inferred").

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Jira alternative? | search | Yes (1) | The short answer |
| What is the best free Jira alternative? | search | Yes (1) | FAQ 1 |
| Is there an open-source Jira alternative? | search | Yes (1) | FAQ 2 |
| Which Jira alternative can I self-host? | inferred | Yes (1) | FAQ 3 |
| Why do teams leave Jira? | search | Yes (1) | Why teams look for Jira alternatives |
| What should I look for in a Jira alternative? | search | Partly (0.5) | Criteria section lists what was checked, with no guidance on weighing it |
| How do alternative prices compare with Jira's? | inferred | Yes (1) | Switching from card and table |
| Which Jira alternative suits a small team? | search | Yes (1) | Shortcut entry |
| Which Jira alternative plans work next to code and CI/CD? | search | Yes (1) | GitLab and Azure Boards entries |
| Which alternatives have SSO, SCIM, audit logs and certifications? | inferred | Partly (0.5) | Spread across 7 entries' Pros and Cons |
| Can I import my Jira projects? | inferred | Yes (1) | FAQ 4 |
| Jira or Linear? | inferred | Partly (0.5) | Only the "More from TheDevEdit: Jira vs Linear" link |

10.5 of 12 = 88%.

## Off-page (not scored)
- Reputation: no results for "thedevedit" outside its own domain, and none for "Sameer Misger" with the site name. Google's rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called (workspace at its unit cap).

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
