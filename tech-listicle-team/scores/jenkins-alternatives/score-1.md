# Article score: The 7 best Jenkins alternatives for 2026

Source: jenkins-alternatives/index.html (https://thedevedit.com/jenkins-alternatives/) · Type: alternatives · Primary query: jenkins alternatives (given) · Scored: 2026-12-16 · Rubric v1 · Cycle 1

## Overall: 81/100 (Good)
No veto applies, so there is no cap. If every ranked fix below is done, the page reaches about 90. The house-rule decisions hold another 10.1 points.
Eligibility: BLOCKED BY CHOICE. Only the house `noindex` blocks the page. No search engine or AI answer engine can show or cite it until `noindex` is removed.

Gate details (signals): canonical points at itself, robots.txt allows Googlebot, Bingbot and every AI crawler checked, and 3,162 main words are in the raw HTML. This was a local file, so the HTTP status and X-Robots-Tag were not checked.

## Scorecard
| # | Area | Weight | Score /10 | Points | Evidence levels | Confidence | Biggest gap |
|---|---|---|---|---|---|---|---|
| 1 | Trust and accuracy | 18 | 6.7 | 12.0 | G, H | Normal | No claim links to its source (house rule since 2026-12-11), and the Bitbucket "approval gates" absence claim is wrong |
| 2 | Experience and originality | 14 | 5.8 | 8.2 | G | Normal | Only logos and no evidence of use, which is expected under the docs-based method |
| 3 | Helpfulness and intent | 14 | 10.0 | 14.0 | G, S, O | Normal | None |
| 4 | Fit with Google's reviews guidance | 12 | 7.5 | 9.0 | G | Normal | The comparison shows only price; the page doesn't say why Harness (all criteria met) ranks below AWS |
| 5 | Coverage of the question | 10 | 9.0 | 9.0 | S, G | Normal | No answer on migrating off Jenkins or on open-source options |
| 6 | Easy for AI answer engines to extract | 10 | 10.0 | 10.0 | S, S? | Normal | None (missing citations are counted under T2) |
| 7 | Expertise and authorship | 8 | 8.8 | 7.0 | G | Normal (A4 Unknown) | The author bio shows no stated CI/CD or DevOps work |
| 8 | Writing quality and house style | 6 | 8.3 | 5.0 | H, G, O | Normal | 3 paragraphs over the cap; two "why" reasons start in lowercase |
| 9 | Freshness and dates | 4 | 8.0 | 3.2 | G, S, H | Normal | JSON-LD has no `dateModified` |
| 10 | On-page SEO and schema | 4 | 9.3 | 3.7 | G | Normal | No link to the live /ci-cd-tools/ hub |
| | **Total** | **100** | | **81.1 → 81** | | | |

## Vetoes
None.
- V1: signals found no testing claims. The page says "We did not install, run or benchmark any tool".
- V2: none of the 10 spot-checks found a wrong buyer fact. The one Wrong claim (Bitbucket approval gates) is about a feature, not a price, plan, limit or certification.
- V3: there are no sponsored or affiliate links. The 8 Visit buttons are `rel="nofollow noopener"` links to vendor pricing pages.
- V4: the H1 says 7 and the page reviews 7 tools. "2026" is the current year.
- V5: none of the listed alternatives is an excluded vendor. Jenkins (Linux Foundation) is the page subject by the user's 2026-12-06 decision ("compelte it all these now then"); it is not a list item.
- V6: no evidence of an invented author. A4 is Unknown (see area 7).

## 3 fastest wins
1. Correct the Bitbucket "approval gates" absence claim: +1.5 pts (T1 Partial to Pass) · S · Bitbucket Pipelines card, "Stay with Jenkins if"
   Replaces "You need matrix builds or approval gates; Bitbucket's docs describe parallel steps and deployment permissions instead."
   Paste-ready: "You need matrix builds; Bitbucket's docs describe parallel steps instead, and required deployment checks are Premium only."
   Sources (checked 2026-12-16): https://support.atlassian.com/bitbucket-cloud/docs/step-options/ ("trigger – to set the step to manual, requiring manual before the pipeline can continue"; the page has no "matrix" option) and https://support.atlassian.com/bitbucket-cloud/docs/enable-and-add-deployment-checks/ ("Require deployment checks (Premium plan customers only)").
2. Add a fifth FAQ on Jenkins migration guides: +1.0 pts (Q2 Partial to Pass) · S · FAQs about Jenkins alternatives, after "Which alternative is closest to Jenkins pipelines as code?". Add the same text to the FAQPage JSON-LD.
   Paste-ready question: "Do Jenkins alternatives publish migration guides?"
   Paste-ready answer: "Yes, several vendors publish official Jenkins migration guides. GitLab, Azure Pipelines and Bitbucket Pipelines each have one, and Azure's explains how to translate a Jenkins pipeline configuration."
   Sources (checked 2026-12-16, plain text only under the links rule): https://docs.gitlab.com/ci/migration/jenkins/ ("Migrate from Jenkins"), https://learn.microsoft.com/en-us/azure/devops/pipelines/migrate/from-jenkins ("a guide to translate a Jenkins pipeline configuration to Azure Pipelines") and https://support.atlassian.com/bitbucket-cloud/docs/how-to-migrate-from-jenkins-to-bitbucket-pipelines/.
3. Add `dateModified` to the JSON-LD: +0.8 pts (F2 Fail to Pass) · S · `<script type="application/ld+json">`, Article node, after `"datePublished": "2026-12-06",`
   Paste-ready: `"dateModified": "2026-12-06",`
   If wins 1 and 2 ship, they are a real content change. Use the edit date here instead and set the visible "Updated" date to the same day.

## All fixes, ranked
| # | Item | Fix | Where | Points (+ cap lift) | Effort |
|---|---|---|---|---|---|
| 1 | T1 | Correct the Bitbucket approval-gates absence claim (win 1) | Bitbucket card, Stay with Jenkins if | +1.50 | S |
| 2 | Q2 | Add a FAQ on vendor Jenkins migration guides (win 2) | FAQ, new question 5, plus JSON-LD | +1.00 | S |
| 3 | F2 | Add `dateModified` matching the visible date (win 3) | JSON-LD Article | +0.80 | S |
| 4 | W1 | Split Azure "Why we picked it" (3 sentences) into two paragraphs. Paste-ready P1: "Azure Pipelines documents all seven pipeline features we check, from matrix jobs to environment approvals. Templates "let you define reusable content, logic, and parameters in YAML pipelines."" P2: "Azure DevOps lists "SOC 2 Type 2" and ISO 27001:2022 among its certifications." This leaves 2 over the cap (FAQ 3 at 47 words and the 3-sentence author bio), which is a Pass | Azure Pipelines card, Why we picked it | +0.50 | S |
| 5 | W3 | Capitalize two sentence starts. Paste-ready: "The scaling guide says…" and "The upgrade guide asks…" | Why teams look for Jenkins alternatives, reasons 03 and 04 | +0.50 | S |
| 6 | E6 | Put the per-user plans on the same seat count. Paste-ready replacement for the FAQ 3 answer (43 words): "Jenkins itself costs nothing to license, so any paid plan adds a bill. For 10 users, entry list prices come to $30 a month on Azure DevOps Basic (first 5 free), $36.50 on Bitbucket Standard, and $290 on GitLab Premium with annual billing." Figures come from the prices on the page, which I re-checked on 2026-12-16. Update the JSON-LD answer too | FAQ, "Do Jenkins alternatives cost more than Jenkins?" | +1.17 | M |
| 7 | R8 | Say in words why #4 sits below #3. Paste-ready replacement for Harness "Why we picked it" sentence 2: "It ranks below AWS CodePipeline on pricing clarity, since its only paid plan is priced through sales. [NEEDS HUMAN INPUT: confirm from the internal rubric that pricing clarity decides this order; research.md was deleted after publish]" | Harness CI card, Why we picked it | +0.75 | M |
| 8 | R1 | Give every card an SSO/admin line. Azure: "[NEEDS SOURCE: Azure DevOps doc on connecting an organization to Microsoft Entra ID for sign-in]". Travis CI: "[NEEDS SOURCE: Travis CI SSO, SAML or RBAC support]". Travis could also name the Server plan's published "$34 per month" next to the "bought through sales" con (pricing page, checked 2026-12-16) | Azure and Travis CI cards, Pros or Cons | +0.75 | M |
| 9 | R5 | Add one dated change per tool where a vendor changelog shows it, for example "[NEEDS SOURCE: GitLab, Harness and Bitbucket plan or feature changes in 2026, with dates]". The page already has Azure auditing (public preview), CodePipeline V2 pipelines, Google's "promotional free tier" and Travis's retired free trial | Each card, Cons or opening summary | +0.75 | M |
| 10 | S7 | Link the live CI/CD hub. Paste-ready: "More from TheDevEdit: CI/CD tools · Docker alternatives · DevOps security tools · DevOps · Alternatives" (anchor "CI/CD tools" to /ci-cd-tools/) | Footer "More from TheDevEdit" box | +0.29 | S |
| 11 | A2 | State real CI/CD or build-pipeline work in the author bio, only if true: "[NEEDS HUMAN INPUT: the author's actual CI/CD, Jenkins or DevOps experience]". The author page's bio also renders through `dc-import`, so only its JSON-LD is in the raw HTML | About the author, and /authors/sameer-misger/ | +1.00 | L |

Doing all 11 adds about 9.0 points (81 to about 90).

## Needs a house-rule decision
| Item | What Google or the evidence wants | House rule it conflicts with | Points at stake |
|---|---|---|---|
| T2 | Factual tool claims link to their primary sources. Today 0 of 31 number blocks link to one. The 11 December commit 1a0a5ec removed about 60 doc links from this page | page-structures.md 0, "Links and sources" (2026-12-11): no inline vendor links; non-review pages get a Sources sentence without a link list. One option is to extend the reviews' `src-list` (2026-12-14) to alternatives pages | 3.00 |
| E1 + E3 | Captures of each product in use, and first-hand backing for each "best for" pick | page-structures.md 4, "Not on the page: … screenshots". Under the docs-based method, only the author can supply real captures [NEEDS HUMAN INPUT] | 2.33 + 1.17 |
| T4 | A visible line saying the page has no sponsored placements or affiliate links. The page has none, but it doesn't say so: the 11 December commit d113e97 removed the old disclosure line and left an empty `<p></p>` in the compare strip | page-structures.md 0: "Trust line: Not used on any post type". The approved line "No sponsored placements or affiliate links on this page." is specified for reviews only (2026-12-14) | 1.50 |
| E2 | Number of tools considered, plus how the criteria are weighed | page-structures.md 4.6: the method lead is 35 words at most, and there are "no weights or scoring arithmetic" | 1.17 |
| R3 | A comparison with numbers across the decision factors (deployment, SSO, free tier, price) | page-structures.md 4.2: the table has Rank, Tool and Pricing columns, with "No other columns" | 0.75 |

## Section by section (LLM-judged)
| Section | Direct | Stands alone | Sourced | No filler | Mean | Biggest issue |
|---|---|---|---|---|---|---|
| Intro, Switching from card, short answer | 9 | 8 | 5 | 9 | 7.75 | Prices carry a check date and a pricing-page Visit link, but no other source |
| Azure Pipelines | 9 | 9 | 5 | 8 | 7.75 | Why we picked it has 3 sentences; no SSO line |
| GitLab CI/CD | 9 | 9 | 5 | 9 | 8.00 | No dated change for the product |
| AWS CodePipeline | 8 | 9 | 5 | 9 | 7.75 | Total cost needs CodeBuild added; no worked figure |
| Harness CI | 8 | 9 | 5 | 8 | 7.50 | Doesn't say why it ranks below AWS while meeting every criterion |
| Bitbucket Pipelines | 8 | 9 | 5 | 8 | 7.50 | "Approval gates" absence claim is wrong (manual steps, deployment checks) |
| Google Cloud Build | 8 | 9 | 5 | 7 | 7.25 | Con "Workers run on Google-managed default or private pools" describes the product, not a drawback |
| Travis CI | 8 | 9 | 5 | 8 | 7.50 | No SSO or admin facts; Server's published $34/month is not mentioned |
| Why teams look for Jenkins alternatives | 8 | 8 | 6 | 9 | 7.75 | Two reasons start in lowercase; quotes are unlinked |
| 7 Jenkins alternatives, one set of criteria | 8 | 8 | 4 | 9 | 7.25 | No count of candidates considered; order not explained |
| FAQs about Jenkins alternatives | 9 | 9 | 5 | 9 | 8.00 | No migration question; FAQ 3 is 47 words |
| Sources | 5 | 7 | 2 | 8 | 5.50 | One sentence with no list of the pages used |

## Claims spot-checked
Each vendor page was fetched live on 2026-12-16. The cached copies are in tech-listicle-team/cache/scores/jenkins-alternatives/v-*.txt.

| # | Claim (article) | Source says | Source | Status |
|---|---|---|---|---|
| 1 | Azure (#1): Basic "First 5 users free, then $6 per user per month"; $40 per extra hosted job; free tier of 1 hosted job, 1,800 min, plus 1 self-hosted job | "1 Microsoft-hosted job with 1,800 minutes per month … and 1 self-hosted job with unlimited minutes"; "$40 per extra Microsoft-hosted CI/CD parallel job" | https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/ | Correct |
| 2 | Azure cons: auditing in public preview, not available on-premises, kept 90 days, Entra-only | "Auditing isn't available for on-premises deployments of Azure DevOps Server"; "Audit events are stored for 90 days" | https://learn.microsoft.com/en-us/azure/devops/organizations/audit/azure-devops-auditing | Correct |
| 3 | GitLab: Premium $29 per user/month billed annually; Free covers 5 users and 400 compute min; extra minutes $10 per 1,000 | "$ 29 per user/month, billed annually"; "5 users per top-level group 400 compute minutes"; "$ 10 per 1,000 minutes" | https://about.gitlab.com/pricing/ | Correct |
| 4 | GitLab: deployment approvals need Premium or Ultimate | "Deployment approvals Tier: Premium" (Premium, Ultimate) | https://docs.gitlab.com/ci/environments/deployment_approvals/ | Correct |
| 5 | AWS: V2 "$0.002 per action execution minute"; 100 free action min; CodeBuild free 100 build min | "For V2-type pipelines : 100 free action execution minutes"; "The CodeBuild AWS Free Tier includes 100 total" build minutes | https://aws.amazon.com/codepipeline/pricing/ · https://aws.amazon.com/codebuild/pricing/ | Correct |
| 6 | Harness: Free up to 25 users and 1,000 units/mo; Enterprise custom with self-managed; prepaid units expire | "Up to 25 users Includes 1,000 units / month"; "Self-managed instance available"; "unused units expire at term end" | https://www.harness.io/pricing | Correct |
| 7 | Bitbucket: Standard $3.65, Premium $8, Free 5 users and 50 build min; 1,000 extra min for $10 | "$3.65 per user / month"; "$8 per user / month"; "50 build minutes"; "Get 1,000 more minutes … for $10 a month" | https://www.atlassian.com/software/bitbucket/pricing | Correct |
| 8 | Bitbucket, Stay with Jenkins if: "You need matrix builds or approval gates; Bitbucket's docs describe parallel steps and deployment permissions instead." | "trigger – to set the step to manual, requiring manual before the pipeline can continue"; "Require deployment checks (Premium plan customers only)" | https://support.atlassian.com/bitbucket-cloud/docs/step-options/ · https://support.atlassian.com/bitbucket-cloud/docs/enable-and-add-deployment-checks/ | Wrong (approval-gate half; feature claim, not a buyer fact. The matrix half is correct) |
| 9 | Google Cloud Build: $0.006/min on e2-standard-2; 2,500 free build-minutes; "promotional free tier" | "2,500 free build-minutes per month"; "e2-standard-2 2 8 Yes $0.006"; "This promotional free tier is for e2-standard-2" | https://cloud.google.com/build/pricing | Correct |
| 10 | Travis CI: Usage based $15 for 35,000 credits and 80 jobs ($13.75 yearly); Unlimited from $78; "Free Trial Plans are currently unavailable"; 25,000 credits per user | "USAGE BASED $ 15 PER MONTH 35,000 Linux build credits"; "UNLIMITED PLAN $ 78+"; "Free Trial Plans are currently unavailable"; "25 000 credits per user" | https://www.travis-ci.com/pricing/ · https://docs.travis-ci.com/user/billing-overview/ | Correct |

Totals: 9 Correct, 1 Wrong, 0 Outdated, 0 Unsupported, 0 Unknown.

## Area details

### 1. Trust and accuracy: 6.7/10
| Item | Rating | Evidence (quote or signal) | Level |
|---|---|---|---|
| T1 Spot-checks correct | Partial | 9 of 10 Correct. Claim 8 is Wrong on a feature (not a price, plan, limit or certification): "You need matrix builds or approval gates" | G |
| T2 Claims sourced | Fail | Signals: "Blocks with numbers: 31, with a citation or link in the same block: 0"; footnotes 0. Only the 7 pricing pages are linked (Visit buttons). Sources section: "We built this page from each vendor's official pricing pages…" with no list. House rule conflict, see decisions | G |
| T3 Cons honest | Pass | Real drawbacks, e.g. "Approvals lapse after seven days without a response.", "Prepaid units expire at the end of the annual term.", "Premium is listed only with annual billing." One weak bullet: Cloud Build "Workers run on Google-managed default or private pools." | G |
| T4 Commercial relationships disclosed | Partial | No sponsored or affiliate links (signals: rel=sponsored 0, affiliate-looking URLs none), but no visible statement saying so; disclosure text: none found. Method says "no vendor saw this article before publication." | G, H |
| T5 No overclaims | Pass | Superlatives are scoped: "the best Jenkins alternative on our rubric"; "Lowest published per-user price on this list" is true ($3.65 against $6 and $29) | G |
| T6 Dates honest | Pass | Visible "Updated DEC 6, 2026". Later commits (Dec 7 to 14) changed links, logos and meta, and the date was not bumped. The missing JSON-LD date is counted under F2 | G |

### 2. Experience and originality: 5.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| E1 First-hand evidence of use | Fail | 20 images: 18 vendor logos and 2 author photos, with no product captures. The method says "We did not install, run or benchmark any tool" | G |
| E2 Method stated | Partial | Criteria, sources, date and the docs-based statement are present ("On December 6, 2026 we read each tool's official docs…"). Missing: how many tools were considered | G |
| E3 Best-for picks backed | Partial | Each label has a specific reason plus a doc fact (e.g. Travis "Its Server plan runs "On-Premise or Private Cloud" and adds "Perforce and Subversion CI/CD""). No first-hand evidence | G |
| E4 Beyond vendor claims | Pass | "Stay with Jenkins if" for every tool; limits found in the docs (e.g. "Auditing isn't available for on-premises deployments"); FAQ sorts the tools by deployment and pricing model | G |
| E5 Paraphrase test | Pass | Two of the article's own sentences ("CodePipeline runs work on your own machines only through a custom action…", "Travis CI keeps the build matrix, dependency caching and shared config imports…") had no match on another site | G |
| E6 Original data or visuals | Partial | The table copies each vendor's own price unit into one grid. Small cross-tool compilations exist (FAQ: "Four can [run fully on-premises]"), but no same-seat-count prices | G |

### 3. Helpfulness and intent: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| H1 Title and H1 honest | Pass | "The 7 best Jenkins alternatives for 2026"; 7 tools reviewed; current year | G |
| H2 Answer near the top | Pass | Signals: first table at 2.8%; the short answer and picks come before the first H2 at 12.4% | S |
| H3 No filler before the answer | Pass | A 37-word dek, then the byline and the comparison table | G, O |
| H4 Decide without searching | Pass | Price and free tier per tool, "Who it's for", "Stay with Jenkins if", cons, comparison table | G |
| H5 Format matches intent | Pass | Ranked list with a comparison table and a switch/stay verdict per tool | G |
| H6 No ads pushing content down | Pass | No ad or sponsor slots | G |

### 4. Fit with Google's reviews guidance: 7.5/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| R1 Decision factors, every tool covered | Partial | Pricing, deployment (FAQ 1), integrations on every card. SSO/admin is missing for Travis CI and only implied for Azure (Entra ID) | G |
| R2 What sets each apart | Pass | Distinct "Switch if" lines and best-for labels per tool | G |
| R3 Comparison with numbers | Partial | The table shows only "Pricing & free access"; no deployment or admin columns | G |
| R4 Pros and cons for every tool | Pass | 3 pros and 3 cons per card, drawn from docs | G |
| R5 Recent changes | Partial | Some: "Auditing is currently in public preview", V2 pipeline pricing, "promotional free tier", "Free Trial Plans are currently unavailable". No dated changes for GitLab, Harness or Bitbucket | G |
| R6 Links to resources | Pass | Every card has a Visit button to the vendor's pricing page (signals: 7 external domains) | G |
| R7 Entries stand alone | Pass | Each card opens with a definition, its rank, a price fact and a limitation | G |
| R8 Ranking explained | Partial | #1 is explained ("It covers every pipeline feature we check, runs as a cloud service or on Azure DevOps Server…"). Harness "covers every pipeline feature and admin control we check" yet ranks #4 below AWS ("six of the seven"), with no reason given | G |

### 5. Coverage of the question and sub-questions: 9.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| Q1 Query wording in title, H1, H2s | Pass | Signals: keyword in title, H1, meta, first 100 words; 4 H2s contain it | S |
| Q2 Sub-questions answered | Partial | 8 of 11 = 73% (see Sub-questions) | S |
| Q3 Answers easy to find | Pass | Table, labelled fields and 4 question-style FAQ headings | S |
| Q4 Focused | Pass | Every section is about leaving Jenkins | G |
| Q5 Slug describes page | Pass | /jenkins-alternatives/ | S |

### 6. Easy for AI answer engines to extract: 10.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| X1 Key content in raw HTML | Pass | Signals: 3,162 main words in raw HTML; table at 2.8% | S |
| X2 Real `<table>` with header row | Pass | `<table class="ft">` with `<caption><h2>` and `<thead>` (Rank, Tool, Pricing) | S |
| X3 Sections stand alone | Pass | Headings name the tool; signals: no section opens with a pronoun | S |
| X4 Quotable statements | Pass | "Azure Pipelines is the CI/CD service in Microsoft's Azure DevOps, for teams that want…"; "Best for …" labels | S |
| X5 Specific facts per tool | Pass | Prices, limits and versions in every card (e.g. "$0.002 per action execution minute"). Missing citations: see T2 | S? |
| X6 Neutral wording | Pass | Signals' "harness x16" and "ultimate x4" are the product name Harness and GitLab's Ultimate tier, not hype | S |

### 7. Expertise and authorship: 8.8/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| A1 Visible byline | Pass | "Sameer Misger Updated DEC 6, 2026", linked to /authors/sameer-misger/ | G |
| A2 Author page with relevant background | Partial | The page exists. Its background is "Leads application development for omnichannel customer experience systems… Java developer since 2012", with no stated CI/CD or build work. The bio renders through `dc-import`; only the JSON-LD is in the raw HTML | G |
| A3 Technical depth | Pass | Correct terms: "workload identity federation", "SLSA Provenance", parallel:matrix, OIDC ID tokens, private pools | G |
| A4 Credentials real | Unknown | JSON-LD claims "IST Networks" and Oracle and Genesys certifications. LinkedIn wasn't fetched (profile sites usually block fetches), and no outside source confirms or contradicts them | G |
| A5 Topic fits site | Pass | Developer-tools site; DevOps hub | G |

### 8. Writing quality and house style: 8.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| W1 Paragraph caps | Partial | Signals: 3 of 78 over the cap (Azure "Why we picked it" 3 sentences; FAQ 3 at 47 words; author bio 3 sentences) | H |
| W2 Clean wording | Pass | 0 em dashes; banned-word hits are product and tier names only | H |
| W3 No errors or sloppiness | Partial | "the scaling guide says…" and "the upgrade guide asks…" start lowercase; empty `<p></p>` in the compare strip (the reference page has it too) | G |
| W4 No repetition | Pass | Signals: no repeated sentences. Lead-to-field repeats are required by page-structures.md 4.4 ("All facts come from the tool's own fields below") | H |
| W5 House structure | Pass | Section order 4.1 to 4.8; 7 tools; labelled fields; dek, short answer and method lead within their word limits | H |
| W6 No invisible Unicode | Pass | Signals: 0 | O |

### 9. Freshness and dates: 8.0/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| F1 Visible updated date | Pass | "Updated DEC 6, 2026" | G |
| F2 Matches JSON-LD dateModified | Fail | Signals: "JSON-LD dateModified n/a"; the Article node has only `datePublished` | G |
| F3 Updated within 90 days | Pass | 10 days | S |
| F4 Prices-checked date | Pass | "Prices checked by hand on Dec 6, 2026" | H |
| F5 No stale year | Pass | "2026" is current. Heads-up: it goes stale on 2027-01-01 | G |

### 10. On-page SEO and schema: 9.3/10
| Item | Rating | Evidence | Level |
|---|---|---|---|
| S1 Title | Pass | "Best Jenkins alternatives \| TheDevEdit" (38 chars) | G, O |
| S2 Meta description | Pass | 157 chars, with the count, the criteria and the check date | G |
| S3 Headings | Pass | 1 H1, no skipped levels | G |
| S4 Canonical | Pass | https://thedevedit.com/jenkins-alternatives/ | G |
| S5 JSON-LD | Pass | Parses; headline equals the H1; author matches; FAQPage matches the visible FAQ. Missing dateModified: see F2 | G |
| S6 Images | Pass | 18 decorative logos next to tool names have empty alt; the author photo in the footer has alt text | G |
| S7 Internal links | Partial | Links to /docker-alternatives/, /devops-security-tools/ and the hubs, but not the live /ci-cd-tools/ page | G |

## Sub-questions
Fan-out in keywords.md was empty. This list comes from one WebSearch for "jenkins alternatives" and the H2/H3 headings of octopus.com/devops/jenkins/jenkins-alternatives/ and spacelift.io/blog/jenkins-alternatives.

| Sub-question | Source | Answered? | Where |
|---|---|---|---|
| What is the best Jenkins alternative? | search | Yes (1) | The short answer |
| Why do teams move off Jenkins? | search | Yes (1) | Why teams look for Jenkins alternatives |
| Which Jenkins alternatives are open source or free? | search (secondary keyword) | Partly (0.5) | Free tiers in the table; open source not addressed |
| Which alternatives run fully on-premises? | inferred | Yes (1) | FAQ 1 |
| Do alternatives cost more than Jenkins? | inferred | Yes (1) | FAQ 3, table |
| Can I keep my Jenkins build machines as agents? | inferred | Yes (1) | FAQ 2 |
| Which is closest to Jenkinsfile and shared libraries? | inferred | Yes (1) | FAQ 4 |
| How do I choose a Jenkins alternative? | search (Octopus "Factors to consider") | Partly (0.5) | Criteria section describes the method, not buyer guidance |
| Should I stay with Jenkins? / Is Jenkins still relevant? | search (Spacelift FAQ) | Partly (0.5) | "Stay with Jenkins if" per tool; no overall answer |
| How do I migrate from Jenkins? | inferred | No (0) | Not covered (fix 2) |
| Which alternatives offer SSO, audit logs and SOC 2? | inferred | Partly (0.5) | Spread across cards; no cross-tool view; missing for Travis |

Score: 8 of 11 = 73% (Partial). Competitors also list GitHub Actions, CircleCI, TeamCity, Octopus and Semaphore. All of them are on excluded-vendors.md, so their absence is not a gap.

## Off-page (not scored)
- Reputation: `"thedevedit" -site:thedevedit.com` and `"Sameer Misger" thedevedit` returned nothing about the site or the author. The rater guidelines (3.3.5) treat no reputation information for a small site as neutral.
- Rankings and AI citations can't be measured while the page is `noindex`. Ahrefs was not called.

## What this score is not
Not a Google ranking signal. Google says E-E-A-T "isn't a specific ranking factor" and rater data isn't used directly in ranking. AI readiness is not the same as being cited. The score shows how well the page meets published criteria and the best available evidence.
