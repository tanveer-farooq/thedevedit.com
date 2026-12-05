# Article queue

Run one article at a time, in this order. Each one goes through the full pipeline: brief → draft → audits (max 2 revisions) → format → page built and linked on localhost. Nothing goes live until the user says so.

Every brief's `## Human input` carries the standing rules:
1. **Excluded vendors:** follow `excluded-vendors.md`. GitHub Copilot, Cursor and LangChain are allowed; Microsoft, Google, AWS, Atlassian and Datadog products are allowed unless the company itself is listed.
2. **Docs-based evaluation:** no hands-on test claims, editorial rubric, no /how-we-test/ link. **Scores show only on review pages (user, 2026-12-05):** tools lists, alternatives and comparisons rank with an internal rubric kept in research.md and show no score anywhere on the page (see page-structures.md section 0, Score).
3. **Byline (user, 2026-12-01: "the only authors are Zaid and Sameer"):** security and IT pages are by Zaid Bin Ashraf (`/authors/zaid-bin-ashraf/`); AI, developer tools and every other category by Sameer Misger (`/authors/sameer-misger/`). Never credit TheDevEdit Editorial Team or any other name. The author box uses the author's `card` text from `AUTHORS` in `content.js`.
4. **Screenshots:** marked for the user. They don't block the audit.

**URLs below were approved by the user on 2026-11-14. Don't change a slug without asking.**

**At most 7 tools per article (user, 2026-11-14).** Tools lists and alternatives rank 7 at most; extra candidates go in "Also considered".

**Publishing (user, 2026-11-14):** "create url and start go live". Each article is published to thedevedit.com once it passes its audit. Every page is **its own self-contained file**, `<slug>/index.html`, with the article text written into the HTML. No shared template that fills pages from data files ("i dont want to do programmatic anything"). Build (local scripts): `node scripts/final-to-content.mjs articles/<slug>/final.md articles/<slug>/page-content.mjs <publish date>` (word-for-word copy; drops sentences with pending links and lists them for build-notes.md), then `node scripts/build-tools-page.mjs articles/<slug>/page-content.mjs - <slug>/index.html` (head, JSON-LD and noindex are generated from the content). The build helper `scripts/build-tools-page.mjs` (local only) writes that one file from `articles/<slug>/page-content.mjs` (+ `page-head.html` for older pages without a `seo` block), and `scripts/test-tools-page.mjs` checks the filters, sort and compare in headless Chrome. Then add the URL to `LIVE` in content.js (and to `RAW` if the site has no card for it yet), commit only the page folder + content.js as bhavya12hada, and push. The homepage category card shows the newest live article in its category as a "NEW" row automatically (LIVE order = publish order).

**Speed rules (user, 2026-11-14: "optimize your speed and token spend without compromising on quality"):**
1. **Two articles in flight:** start the next article's research when the current one goes to audit.
2. **Fresh sources, no reused facts (user, 2026-11-15; replaces the old 7-day reuse rule):** every fact is checked against a page fetched the same day. Other articles' research rows and `facts/` only show where to look. `source-check.mjs` refetches pages older than 12 hours.
3. **Gemini layer off** until billing is enabled (quota 0, HTTP 429): auditors note "skipped: quota 0" and don't call it.
4. **Draft in final format:** the writer drafts in the published layout of `articles/ai-tools-like-chatgpt/final.md` (frontmatter with seo_title + meta_description, section markers, SHOW MORE markers). After `VERDICT: PASS` the lead applies small audit "for the formatter" items and builds the page. A separate formatter stage runs only if the audit asks for one; the regression audit runs only if the lead's edits change a claim.
6. **Review layout (user, 2026-11-14):** each tool's review is a compact card (rank, name, tag, 1 to 2 sentence lead of about 25 to 40 words, Visit; no score since 2026-12-05) followed by the full review as continuous scroll below it (no collapse, no box). Write the summary so its first sentence works alone as the card lead, and keep every paragraph to at most 2 sentences. See page-structures.md 1.6.
7. **Review fields and content limits (user, 2026-11-14 evening, modelled on CTO Club tool entries):** below the card, every review uses: Why we picked it, Who it's for, Standout features (bullets), Integrations (one line, allowed vendors only), Pricing (one line), Pros and Cons (3 bullets each). The Score breakdown stays internal (no longer on the page since 2026-12-05). No free-form extra paragraphs; every paragraph is at most 2 sentences and 45 words. Caps per field are in page-structures.md section 0 and 1.6. The converter and builder render this shape (bullet fields, pros and cons side by side).
8. **Scripted gate (user, 2026-11-14 evening: "fix your speed and token but quality should be top notch"):** after every writer return the lead runs `scripts/lint-draft.mjs` (structure, caps, rubric math, ranking, excluded vendors, banned words, live-page pending links, converter dry run) and `scripts/source-check.mjs` (links, redirects, quote matching against a shared page cache in `cache/`). FAIL lines go back to the same writer before the audit. Auditors trust the scripts for what they cover, read the cache instead of refetching, run delta audits from cycle 2 on (`diff-<n>.txt`; unchanged VERIFIED claims keep their status), and write lean reports. Writers research only what the page says (about 3,000 to 3,400 words) and keep research.md as a claim table with verbatim quotes in straight double quotes.
9. **Parallel groups (user, 2026-11-15: "do it ensure quality not to compromise"):** lock the structure before writing. Split each page's reviews across 2 or 3 writers and 2 or 3 auditors by tool group, all running at once, and merge with `scripts/merge-reviews.mjs`. Writers run lint and source-check themselves before returning. Writers and auditors keep the same model throughout. A page passes only when every group audit says PASS.
5. **Self-check before audit:** the writer checks rubric math, verbatim quotes, final URLs after redirects, excluded vendors, and makes no claims about pages that didn't load. This cuts revision cycles.

Status: `todo` · `running` · `passed` (built locally) · `live` (published) · `stopped` (needs the user)

**Current scope (user, 2026-11-14): "for now only finish ai tools category".** Run only the AI tools lists: #3 to #9 and #27 (/ai-coding-assistants/, now a tools list). Reviews, comparisons, alternatives and Phase 2 (Cybersecurity) wait until the user says to start them.

**Plan (user, 2026-11-14, at the 5-hour usage limit):** "after limit finish WIP article and do not start working on next one (1st will recorrect the rest of all)".
1. After the limit resets (5:50pm IST), resume the saved agents and finish only the work in progress: #4 /ai-agents/ (audit cycle 2), #5 /ai-automation-tools/ (audit cycle 1), #6 /agentic-ai-platforms/ (research).
2. Do not start #7 or any new article.
3. Then restyle every article (live #1 to #3 and #4 to #6) to the CTO Club-like scannable writing style the user asked for (https://thectoclub.com/tools/best-asset-management-software/, which blocks automated fetches): keep our structure, but break content up so it doesn't feel heavy. Per tool: short "Why we picked it" (2 to 3 sentences), "Standout features" bullets, "Integrations" line where relevant, "Pros" and "Cons" bullets (about 3 each), a one-line "Pricing". Short paragraphs, more bullets, more white space. Update page-structures.md 1.6 and the build to match, and confirm the style with the user (ask for a screenshot of one CTO Club tool entry) before restyling all pages.

## Phase 1: AI (30 articles)

### Tools
| # | Article | Slug | Status | Notes |
|---|---|---|---|---|
| 1 | Top AI tools (7) | `/ai-tools/` | live | published 2026-11-14 (c74819e); cut to 7 tools 2026-11-14 (0567cc8, audit-7 PASS after R1-R4) |
| 2 | AI tools like ChatGPT | `/ai-tools-like-chatgpt/` | live | published 2026-11-14 (449ae9c); cut to 7 tools 2026-11-14 (ed433de, audit-7 R1 applied). Separate page (user said no merge). Broad list of assistants that do what ChatGPT does; keep the angle distinct from #28 (switching away from ChatGPT) and from #1 |
| 3 | Free AI tools | `/free-ai-tools/` | live | published 2026-11-14 (7feef07; audit-3 PASS). GitHub Copilot Free allowed |
| 4 | Best AI agents | `/ai-agents/` | running | drop Devin (Cognition), Relevance AI |
| 5 | AI automation tools | `/ai-automation-tools/` | running | |
| 6 | Agentic AI platforms | `/agentic-ai-platforms/` | todo | |
| 7 | AI governance tools | `/ai-governance-tools/` | todo | drop IBM watsonx.governance, Collibra |
| 8 | AI BI tools | `/ai-bi-tools/` | todo | drop Qlik Answers |
| 9 | AI security platforms | `/ai-security-platforms/` | todo | drop Wiz AI-SPM |

### Reviews
| # | Article | Slug | Status |
|---|---|---|---|
| 10 | ChatGPT review | `/chatgpt-review/` | todo |
| 11 | Claude review | `/claude-review/` | todo |
| 12 | Gemini review | `/gemini-review/` | todo |
| 13 | Cursor review | `/cursor-review/` | todo |
| 14 | GitHub Copilot review | `/github-copilot-review/` | todo |
| 15 | Perplexity review | `/perplexity-review/` | todo |
| 16 | Microsoft Copilot review | `/microsoft-copilot-review/` | todo |
| 17 | n8n review | `/n8n-review/` | todo |

### Comparisons (slugs in alphabetical order)
| # | Article | Slug | Status |
|---|---|---|---|
| 18 | ChatGPT vs Claude | `/chatgpt-vs-claude/` | todo |
| 19 | ChatGPT vs Gemini | `/chatgpt-vs-gemini/` | todo |
| 20 | Claude vs Gemini | `/claude-vs-gemini/` | todo |
| 21 | Cursor vs GitHub Copilot | `/cursor-vs-github-copilot/` | todo |
| 22 | Claude Code vs Cursor | `/claude-code-vs-cursor/` | todo |
| 23 | ChatGPT vs Perplexity | `/chatgpt-vs-perplexity/` | todo |
| 24 | ChatGPT vs DeepSeek | `/chatgpt-vs-deepseek/` | todo |
| 25 | n8n vs Zapier | `/n8n-vs-zapier/` | todo |
| 26 | ChatGPT vs Microsoft Copilot | `/chatgpt-vs-microsoft-copilot/` | todo |
| 27 | Best AI coding assistants (now a **tools list**, structure section 1, user 2026-11-14) | `/ai-coding-assistants/` | todo |

### Alternatives
| # | Article | Slug | Status |
|---|---|---|---|
| 28 | ChatGPT alternatives | `/chatgpt-alternatives/` | todo |
| 29 | Perplexity alternatives | `/perplexity-alternatives/` | todo |
| 30 | Zapier alternatives | `/zapier-alternatives/` | todo |

Dropped: Devin review (Cognition is excluded).

## Phase 2: Cybersecurity (25 articles), starts after Phase 1

### Tools
| # | Article | Slug | Status | Remove (excluded) |
|---|---|---|---|---|
| 31 | SIEM tools | `/siem-tools/` | todo | Elastic Security, Exabeam, LogRhythm, IBM QRadar, Sumo Logic (find replacements) |
| 32 | Computer security software | `/computer-security-software/` | todo | |
| 33 | Mobile security software | `/mobile-security-software/` | todo | |
| 34 | Cyber security tools | `/cyber-security-tools/` | todo | |
| 35 | Endpoint security software | `/endpoint-security-software/` | todo | |
| 36 | Application security tools | `/application-security-tools/` | todo | Snyk, Semgrep, SonarQube (Sonar), GitHub Advanced Security |
| 37 | Cloud security tools | `/cloud-security-tools/` | todo | Wiz, Aqua Security |
| 38 | Network security tools | `/network-security-tools/` | todo | Cloudflare One |
| 39 | DevOps security tools | `/devops-security-tools/` | todo | Snyk, SonarQube, Aqua Trivy |
| 40 | CSPM tools | `/cspm-tools/` | todo | Wiz |
| 41 | Penetration testing tools | `/penetration-testing-tools/` | todo | |
| 42 | DAST tools | `/dast-tools/` | todo | Invicti, Acunetix (Invicti) |

### Reviews
| # | Article | Slug | Status |
|---|---|---|---|
| 43 | CrowdStrike Falcon review | `/crowdstrike-falcon-review/` | todo |
| 44 | SentinelOne review | `/sentinelone-review/` | todo |
| 45 | Bitwarden review | `/bitwarden-review/` | todo |
| 46 | Nessus review | `/nessus-review/` | todo |
| 47 | Microsoft Sentinel review | `/microsoft-sentinel-review/` | todo |

### Comparisons
| # | Article | Slug | Status |
|---|---|---|---|
| 48 | CrowdStrike vs SentinelOne | `/crowdstrike-vs-sentinelone/` | todo | (content.js RAW card says crowdstrike-falcon-vs-sentinelone: change it to this URL when publishing) |
| 49 | Microsoft Sentinel vs Splunk | `/microsoft-sentinel-vs-splunk/` | todo |
| 50 | Microsoft Entra ID vs Okta | `/microsoft-entra-id-vs-okta/` | todo |
| 51 | Burp Suite vs OWASP ZAP | `/burp-suite-vs-owasp-zap/` | todo |

### Alternatives
| # | Article | Slug | Status | Remove (excluded) |
|---|---|---|---|---|
| 52 | CrowdStrike alternatives | `/crowdstrike-alternatives/` | todo | |
| 53 | Splunk alternatives | `/splunk-alternatives/` | todo | Elastic Security, IBM QRadar, Sumo Logic |
| 54 | LastPass alternatives | `/lastpass-alternatives/` | todo | 1Password, NordPass, Proton Pass |
| 55 | Okta alternatives | `/okta-alternatives/` | todo | JumpCloud |

Dropped (excluded vendor is the subject or most of the page): Wiz review, Snyk review, 1Password review, Wiz vs Prisma Cloud, 1Password vs Bitwarden, Snyk vs SonarQube, SIEM comparison, Snyk alternatives, Wiz alternatives.

**Scope update (user, 2026-11-15): "finish all 12 after this and then after that finish these 5".** That means finishing the 12 AI hub lists: the 6 live ones, then /ai-coding-assistants/, /ai-governance-tools/, /vector-databases/, /open-source-llms/, /ai-productivity-tools/ and /ai-agent-builders/ (the hub's own slugs). After those come /langchain-alternatives/, /github-copilot-alternatives/, /pinecone-alternatives/, /cursor-vs-github-copilot/ and /chroma-vs-pinecone/.
- /ai-agent-builders/ overlaps /agentic-ai-platforms/. It runs last, and the user has been asked whether to write it or point it at /agentic-ai-platforms/.

**Process for a new list (speed rules v3):**
1. Scout: one researcher chooses 7 tools, writes the rubric, scores them from sources fetched today, and writes research.md and plan.md. The scores set the ranking only; they never appear on the page.
2. Group writers: 3 run in parallel, writing reviews-a/b/c.md.
3. Page writer: writes the dek, short answer, quick picks, table and FAQ after the merge.
4. Checks: lint and source-check.
5. Group audits: these run in parallel.
6. Publish once every group audit passes, with images captured by the lead.

## Placeholder tools lists, batch 1 (user, 2026-12-05: "Add content on rest of 15 pages in tools category")

The user picked 14 of the 38 placeholder lists: all of Developer Tools, the 6 unwritten Testing lists, /ai-agent-builders/ and /password-managers/. Rubrics: 11 new ones approved by the user 2026-12-05 (rubrics.md). One writer drafts each whole page, then group audits. **Six articles in flight (user, 2026-12-05)**; optional log files skipped.

| # | Article | Slug | Rubric | Status |
|---|---|---|---|---|
| 56 | Code editors | `/code-editors/` | vs-code-review | running |
| 57 | Regression testing tools | `/regression-testing-tools/` | cypress-vs-playwright | running |
| 58 | AI agent builders | `/ai-agent-builders/` | agentic-ai-platforms | running |
| 59 | Password managers | `/password-managers/` | password-managers | running |
| 60 | Android emulators | `/android-emulators/` | android-emulators | running |
| 61 | Terminal emulators | `/terminal-emulators/` | terminal-emulators | running |
| 62 | App development software | `/app-development-software/` | app-development-software | todo |
| 63 | No-code app builders | `/no-code-app-builders/` | no-code-app-builders | todo |
| 64 | Git clients | `/git-clients/` | git-clients | todo |
| 65 | API testing tools | `/api-testing-tools/` | api-testing-tools | todo |
| 66 | Performance testing tools | `/performance-testing-tools/` | load-testing-tools | todo |
| 67 | Visual testing tools | `/visual-testing-tools/` | visual-testing-tools | todo |
| 68 | Mobile testing tools | `/mobile-testing-tools/` | mobile-testing-tools | todo |
| 69 | Testing tools for Python | `/testing-tools-for-python/` | testing-tools-for-python | todo |
