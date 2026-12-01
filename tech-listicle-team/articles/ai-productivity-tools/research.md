# Research: ai-productivity-tools (scout, Stage 1, 2026-11-15)

## Inputs
- brief.md (Human input 1-12), page-structures.md section 1 (layout of 2026-11-15), excluded-vendors.md, researcher-writer "Speed mode".
- Intent check: "ai productivity tools" is commercial investigation. Readers are knowledge workers and team leads choosing AI inside notes, docs, meetings, calendar and task apps. Chat assistants (/ai-tools-like-chatgpt/) and agents (/ai-agents/) are out of scope.
- Proposed secondary keywords: best ai productivity tools, ai meeting assistant, ai calendar app, ai task manager, ai note taking app.
- Proposed audience: knowledge workers, managers and ops leads at small and mid-size teams.
- All sources fetched 2026-11-15 (WebFetch). Docs-based scoring, no hands-on tests.

## Candidates and exclusion check
| Candidate | Excluded-vendor check | Result |
|---|---|---|
| Otter.ai | not listed | Ranked |
| Notion | not listed | Ranked |
| Fathom | not listed | Ranked |
| Reclaim.ai | not listed | Ranked |
| ClickUp | not listed | Ranked |
| Todoist (Doist) | not listed | Ranked |
| Motion | not listed | Ranked |
| Microsoft 365 Copilot | Microsoft allowed | Missed: three microsoft.com Copilot pricing URLs timed out today; no claims possible |
| Gemini in Google Workspace | Google allowed | Missed: pricing page served INR only, no USD prices today |
| Fireflies.ai | not listed | Missed: pricing page showed no prices today |
| Granola | EXCLUDED | Never include |
| monday.com | EXCLUDED | Never include |
| Zoho (Zoho Workplace) | EXCLUDED (Zoho Corp) | Never include |
| Wispr Flow | EXCLUDED | Never include |

Named integrations check (all allowed, none on the list): Slack, Google Drive, Microsoft Teams, Jira, Box, OneDrive, Asana, Salesforce, HubSpot, Zapier, Make, ChatGPT, Claude, Gmail, Google Tasks, Zoom, Google Meet, Todoist, ClickUp, Linear, Raycast, Notion. **GitHub is EXCLUDED**: Notion's connector list names it; never name it.

## Rubric (elements count only when the fetched page documents them)
| Criterion | Weight | How it is scored |
|---|---|---|
| AI features | 30% | Meeting capture or notes, AI chat or search over your content, task or schedule automation, writing or email drafting, API or MCP access. 10 = all five, minus 1 each missing (floor 5). |
| Integrations | 15% | Allowed apps named on the vendor's page: 10 = six or more, 8 = three to five, 6 = two or fewer. |
| Free and entry access | 15% | 10 = free plan with AI features plus a paid plan of $12/user/mo or less. 8 = one holds; 6 = neither. |
| Pricing clarity | 15% | From 10, minus 1 each: sales-only top tier, AI credits or add-ons on top, unclear or conflicting prices on the page, seat minimums on a listed plan or feature. |
| Admin and data controls | 25% | From 10, minus 1 each missing: SSO, SCIM, audit or activity logs, no-training statement, compliance certification (SOC 2, ISO 27001 or HIPAA), retention or residency controls (floor 4). |

## Score sheet (total = 0.30 AI + 0.15 Int + 0.15 Free + 0.15 Price + 0.25 Admin)
| Rank | Tool | AI features | Integrations | Free and entry | Pricing clarity | Admin and data | Total |
|---|---|---|---|---|---|---|---|
| 1 | Otter.ai | 8 (meeting, chat, API/MCP; no task or writing found) | 10 (Salesforce, HubSpot, Zapier, Gmail, Google Drive, Notion, Jira) | 10 (Basic free with AI Chat; Pro $8.33 annual) | 7 (Enterprise custom; several promo prices; SSO 100-user minimum) | 8 (SSO, SCIM, activity logs, HIPAA add-on; no training or retention statement found) | 8.45 → 8.5 |
| 2 | Notion | 8 (meeting notes, Enterprise Search, Notion Agent; no writing or API quote on page) | 10 (Slack, Google Drive, Microsoft Teams, Jira, Box, OneDrive, Asana) | 6 (Free and Plus get only "Trial of Notion AI"; AI from Business $20) | 9 (Enterprise custom) | 9 (SSO, SCIM, audit log, no-training, zero data retention; no certification on page) | 8.40 → 8.4 |
| 3 | Fathom | 9 (summaries, Ask Fathom, follow-up emails, API and MCP; action items not counted as task automation) | 10 (Asana, ChatGPT, Claude, HubSpot, Salesforce, Zapier, Make, Slack) | 8 (free forever with AI summaries; cheapest paid $15 annual) | 8 (Enterprise $35 vs $34 unclear; 2-user minimum) | 7 (SSO, SCIM, HIPAA; no audit, no-training or retention on page) | 8.35 → 8.4 |
| 4 | Reclaim.ai | 7 (scheduling, Habits, Focus Time; MCP; no meeting capture, chat or writing) | 10 (Google Tasks, Slack, Zoom, Google Meet, Todoist, Asana, ClickUp, Jira, Linear) | 10 (Lite free with Smart Meetings; Starter $10 annual) | 10 | 6 (SSO, SCIM only in the part read; page truncated) | 8.10 → 8.1 |
| 5 | ClickUp | 7 (AI Notetaker, Brain² assistant; task, writing and API not quoted on pricing page) | 6 (none named on page) | 10 (Free Forever with 500 AI credits; Core $9 annual) | 8 (Enterprise custom; AI credit add-on $10 per 10K) | 9 (SSO, SCIM, audit logs, SOC 2 and ISO 27001, residency; no no-training statement) | 7.95 → 8.0 |
| 6 | Todoist | 8 (Task Assist, Email Assist, Filter Assist, Developer API; no meeting capture) | 6 (only "90+ integrations", none named) | 10 (Beginner free with Filter Assist; Pro $60/yr) | 10 | 4 (none of the six found; floor) | 7.30 → 7.3 |
| 7 | Motion | 8 (notetaker, AI calendar and tasks, docs assistant; no chat or API on page) | 6 (none named) | 6 (trial only; Pro AI $19) | 9 ("This plan is not available" shown on both plans) | 5 (SOC 2 Type II only) | 6.80 → 6.8 |

Tie check: Notion 8.40 sits above Fathom 8.35 by weighted total.

## Dossiers
- Otter: meeting transcription with AI Chat on the free plan; MCP server on every tier. Enterprise-only SSO with a 100-user minimum.
- Notion: AI meeting notes, Notion Agent and Enterprise Search from Business $20; free tiers get only a trial.
- Fathom: free forever AI call summaries; Ask Fathom; HIPAA BAA on Team and Business.
- Reclaim: AI calendar (Smart Meetings, Habits, Focus Time) free on Lite; Enterprise $22 with SSO and SCIM.
- ClickUp: Brain² credits on every plan including Free; notetaker; enterprise controls on Enterprise and Max.
- Todoist: Todoist Assist and Ramble; cheapest paid plan; thin admin.
- Motion: AI calendar, tasks, notetaker, docs; trial only; SOC 2 Type II.

## Claim table
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| O1 | Otter Basic is free | https://otter.ai/pricing | 1 | 2026-11-15 | "Free", "forever" |
| O2 | Basic gets 300 minutes a month | https://otter.ai/pricing | 1 | 2026-11-15 | "300 monthly transcription minutes" |
| O3 | AI Chat on Basic | https://otter.ai/pricing | 1 | 2026-11-15 | "AI Chat within and across meetings" |
| O4 | Pro price | https://otter.ai/pricing | 1 | 2026-11-15 | "$8.33" billed annually; "$16.99" monthly |
| O5 | Business price | https://otter.ai/pricing | 1 | 2026-11-15 | "$30" monthly, "$19.99" annually |
| O6 | MCP server on every tier | https://otter.ai/pricing | 1 | 2026-11-15 | "Otter MCP server" |
| O7 | Integrations on Pro | https://otter.ai/pricing | 1 | 2026-11-15 | "Salesforce*, HubSpot*, Zapier integrations" |
| O8 | Enterprise AI Chat apps | https://otter.ai/pricing | 1 | 2026-11-15 | "AI Chat with Gmail, Google Drive, Notion, Jira" |
| O9 | SSO on Enterprise, 100-user minimum | https://otter.ai/pricing | 1 | 2026-11-15 | "Single Sign-On (SSO)"; "minimum 100-user license required" |
| O10 | SCIM | https://otter.ai/pricing | 1 | 2026-11-15 | "SCIM user provisioning" |
| O11 | Activity logs on Business | https://otter.ai/pricing | 1 | 2026-11-15 | "Enhanced admin features: activity logs, usage analytics, and more" |
| O12 | HIPAA add-on | https://otter.ai/pricing | 1 | 2026-11-15 | "HIPAA compliance (add-on)" |
| O13 | API and webhooks on Enterprise | https://otter.ai/pricing | 1 | 2026-11-15 | "Otter API & Webhooks" |
| N1 | Notion prices | https://www.notion.com/pricing | 1 | 2026-11-15 | Plus "$10", Business "$20" per member/month; Enterprise "Custom pricing" |
| N2 | Free and Plus get an AI trial only | https://www.notion.com/pricing | 1 | 2026-11-15 | "Trial of Notion AI." |
| N3 | AI meeting notes on Business | https://www.notion.com/pricing | 1 | 2026-11-15 | "Automate your meeting notes and follow-ups, no bot needed." |
| N4 | SSO on Business | https://www.notion.com/pricing | 1 | 2026-11-15 | "Manage employee access at scale with secure single sign-on." |
| N5 | SCIM on Enterprise | https://www.notion.com/pricing | 1 | 2026-11-15 | "Access the Notion SCIM API to provision and manage users and groups." |
| N6 | Audit log on Enterprise | https://www.notion.com/pricing | 1 | 2026-11-15 | "Access a detailed log of security and safety-related activity for your workspace account." |
| N7 | Zero data retention on Enterprise | https://www.notion.com/pricing | 1 | 2026-11-15 | "When using Notion AI, our LLM providers utilize zero data retention for Enterprise plan workspaces." |
| N8 | No training without opt-in | https://www.notion.com/pricing | 1 | 2026-11-15 | "Notion AI will not use your data to train our models unless you opt in to a request to share your data." |
| N9 | Enterprise Search connectors (name only Slack, Microsoft Teams, Jira, Box, OneDrive, Asana; never GitHub) | https://www.notion.com/pricing | 1 | 2026-11-15 | "Jira, Box, OneDrive, Salesforce, and Asana are currently in Beta." |
| F1 | Fathom free forever | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Free forever." |
| F2 | AI summaries on Free | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Instant AI call summaries" |
| F3 | Action items on Team and above | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "AI generated action items post-call" |
| F4 | Prices | https://www.fathom.ai/pricing | 1 | 2026-11-15 | Premium $20 monthly or $16 annual; Team $19 or $15 (2-user minimum); Business $34 or $25 |
| F5 | SSO on Enterprise | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Single sign-on integration" |
| F6 | SCIM on Enterprise | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Okta SCIM provisioning" |
| F7 | HIPAA | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "HIPAA compliance"; "Standard BAA" on Team and Business |
| F8 | API and MCP; integrations Asana, ChatGPT, Claude, HubSpot, Salesforce, Zapier, Make, Slack | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Public API & MCP" |
| R1 | Lite is free | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Free forever"; "For calendar basics." |
| R2 | Prices (yearly) | https://reclaim.ai/pricing | 1 | 2026-11-15 | Starter "$10", Business "$15", Enterprise "$22" "per seat/month" |
| R3 | Smart Meetings on all plans | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Convert your recurring meetings to Smart Meetings in one click" |
| R4 | Habits | https://reclaim.ai/pricing | 1 | 2026-11-15 | "AI-powered recurring events that automatically find the best time within your smart schedule windows." |
| R5 | Focus Time | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Set a weekly Focus Time goal, and automatically defend time to get stuff done around your existing calendar events." |
| R6 | SSO and SCIM on Enterprise | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Automatically provision & deprovision Reclaim users via SCIM as well as dedicated SSO support." |
| R7 | Enterprise annual only | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Unavailable on monthly plans." |
| C1 | Free Forever plan | https://clickup.com/pricing | 1 | 2026-11-15 | "No credit card required" |
| C2 | Prices (yearly) | https://clickup.com/pricing | 1 | 2026-11-15 | Core $9, Business $17, Max $100 per user/month; Enterprise custom |
| C3 | Brain² credits per plan; add-on $10 per 10K | https://clickup.com/pricing | 1 | 2026-11-15 | Free 500, Core 1K, Business 1.5K, Enterprise 3K, Max 10K credits |
| C4 | SSO tiers | https://clickup.com/pricing | 1 | 2026-11-15 | Google SSO from Business; Microsoft, Okta and SAML SSO on Enterprise and Max |
| C5 | Audit logs | https://clickup.com/pricing | 1 | 2026-11-15 | "Audit Logs & Session Management." |
| C6 | HIPAA with BAA | https://clickup.com/pricing | 1 | 2026-11-15 | "HIPAA support" "With BAA" |
| T1 | Todoist prices | https://www.todoist.com/pricing | 1 | 2026-11-15 | "US $0"; Pro "$60 billed yearly"; Business "$96 billed yearly" |
| T2 | Todoist Assist | https://www.todoist.com/pricing | 1 | 2026-11-15 | Filter Assist, Task Assist, Email Assist |
| T3 | Ramble | https://www.todoist.com/pricing | 1 | 2026-11-15 | "Limited sessions"; "Unlimited sessions" |
| T4 | Integrations and API | https://www.todoist.com/pricing | 1 | 2026-11-15 | "90+ integrations"; "Developer API" |
| T5 | Business admin | https://www.todoist.com/pricing | 1 | 2026-11-15 | "Team roles & permissions" |
| M1 | Motion prices | https://www.usemotion.com/pricing | 1 | 2026-11-15 | Pro AI $19 /seat /mo; Business AI $29 /seat /mo |
| M2 | AI calendar | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "Auto-plan your day with smart scheduling" |
| M3 | Notetaker | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "Auto-capture meeting notes and summaries" |
| M4 | Docs assistant | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "Help writing and organizing docs faster" |
| M5 | Free trial | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "Start your free trial. Risk free. Cancel anytime." |
| M6 | SOC 2 Type II | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "AICPA Service Organization Control (SOC) 2 Type II badge" |

## Gaps
- Quotes came through WebFetch extraction; source-check.mjs must confirm each verbatim.
- Reclaim page truncated after 100K characters; audit logs and SOC 2 unread (scored missing). ClickUp, Todoist and Motion AI details beyond pricing pages not fetched.
- Fathom Enterprise price conflicting ($35 vs $34): do not state it.

## Group c (writer, refetched 2026-11-15)
| ID | Claim | Source | Tier | Date | Snippet |
|---|---|---|---|---|---|
| T6 | Todoist free limits | https://www.todoist.com/pricing | 1 | 2026-11-15 | "5 personal projects"; Filter Assist all plans; Task/Email Assist Pro and Business |
| T7 | Todoist integrations named | https://www.todoist.com/integrations | 1 | 2026-11-15 | Google Calendar, Outlook Calendar, Slack, Microsoft Teams, Fantastical, Zapier, Make, Claude (Zoho entries excluded) |
| T8 | Todoist Business admin | https://www.todoist.com/pricing | 1 | 2026-11-15 | "Team roles & permissions"; "Granular team activity logs"; no SSO/SOC 2 seen |
| M7 | Motion AI features | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "AI Task Planner", "AI Calendar & Meetings", "AI Docs, Wiki, & Notes" |
| M8 | Motion credits | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "7,500 credits" Pro AI; "15,000 credits" Business AI |
| M9 | Motion native integrations | https://www.usemotion.com/integrations | 1 | 2026-11-15 | Google Calendar, Zoom, Zapier, Gmail, Microsoft Teams, Google Meet, Microsoft Outlook 365, iCloud Calendar, Siri |
| M10 | Motion Business admin; trial length | https://www.usemotion.com/pricing | 1 | 2026-11-15 | "Permissions & Access Control", "Central Billing"; trial length not stated |

## Group b (writer, refetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| Rb1 | Monthly prices Starter $12, Business $18 | https://reclaim.ai/pricing | 1 | 2026-11-15 | Starter "$12", Business "$18" monthly; "Yearly - SAVE 20%" |
| Rb2 | Lite integrations; paid adds more | https://reclaim.ai/pricing | 1 | 2026-11-15 | "unlimited support for these plus Todoist, Asana, ClickUp, Jira, and Linear in all paid plans." |
| Rb3 | Claude connection (page spells "MPC") | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Connect Reclaim to Claude and Claude Code via MPC." |
| Rb4 | Habits, Focus Time, Smart Meetings on all plans incl. Lite | https://reclaim.ai/pricing | 1 | 2026-11-15 | R3-R5 quotes reconfirmed |
| Cb1 | AI Notetaker unlimited on Enterprise and Max | https://clickup.com/pricing | 1 | 2026-11-15 | "Unlimited AI Notetaker" |
| Cb2 | SCIM, audit logs, residency US/EU/APAC on Enterprise and Max | https://clickup.com/pricing | 1 | 2026-11-15 | "Advanced SSO, SCIM, SAML"; data residency "US, EU & APAC" |
| Cb3 | HIPAA | https://clickup.com/pricing | 1 | 2026-11-15 | "HIPAA support available", "With BAA" |
| Cb4 | SOC 2 and ISO 27001 badges | https://clickup.com/pricing | 1 | 2026-11-15 | badges shown on page |
| Cb5 | Free credits; add-on | https://clickup.com/pricing | 1 | 2026-11-15 | 500 credits per workspace; "Add more credits to any plan." $10 per 10K |

## Group a (writer, refetched 2026-11-15 with curl, raw HTML)
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| A1 | Otter Pro and Business annual prices | https://otter.ai/pricing | 1 | 2026-11-15 | "Pro $8.33 user/month Buy now Business $19.99 user/month" (page also shows promo prices; not used) |
| A2 | Otter API on Enterprise | https://otter.ai/pricing | 1 | 2026-11-15 | "Otter API &amp; Webhooks" (HTML entity) |
| A3 | Notion AI trial on Free/Plus | https://www.notion.com/pricing | 1 | 2026-11-15 | "Trial of Notion AI" (no trailing period) |
| A4 | Notion AI Meeting Notes | https://www.notion.com/pricing | 1 | 2026-11-15 | "Automate your meeting notes and follow-ups, no bot needed" (no trailing period) |
| A5 | Notion Agent context | https://www.notion.com/pricing | 1 | 2026-11-15 | "context from Notion, your connected apps, and the web. Notion Agent" |
| A6 | Fathom prices | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Premium $ 20 $ 16"; "Team $ 19 $15 ... (2 user min)"; "Business $34 $25 ... (2 user min)" |
| A7 | Fathom follow-up emails, Ask Fathom | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "AI follow-up emails"; "Ask Fathom: AI within a single call"; "Ask Fathom across team calls" |
| A8 | Fathom integrations nav | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Integrations Asana ChatGPT Claude HubSpot Salesforce Zapier Public API &amp; MCP" |
| A9 | Otter MCP, minutes, AI Chat, SCIM, HIPAA add-on, 100-user min | https://otter.ai/pricing | 1 | 2026-11-15 | O2, O3, O6, O9, O10, O12 quotes confirmed verbatim |

## Revision 1 claims (from audits 1-a/b/c, cache fetched 2026-11-15)
| ID | Claim | Source URL | Tier | Accessed | Evidence |
|---|---|---|---|---|---|
| O14 | Otter Enterprise custom data retention | https://otter.ai/pricing | 1 | 2026-11-15 | "Custom data retention" |
| F9 | Fathom Enterprise retention and BAA | https://www.fathom.ai/pricing | 1 | 2026-11-15 | "Custom data retention & custom BAA eligibility" |
| R8 | Reclaim AI Assistant | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Chat with your AI Assistant to plan, prioritize, and optimize your schedule" |
| R9 | Reclaim AU add-on | https://reclaim.ai/pricing | 1 | 2026-11-15 | "Additional 10 AUs in Enterprise: $18/month" |
| C7 | ClickUp Connected Search apps | https://clickup.com/pricing | 1 | 2026-11-15 | Google Drive, OneDrive, Gmail, Microsoft Teams, Slack "and much more" |
| T9 | Todoist SOC 2 | https://www.todoist.com/pricing | 1 | 2026-11-15 | "Enterprise-grade security with SOC2 Type II certification" |

Rescore: Otter 8.70, Fathom 8.60, Notion 8.40, ClickUp 8.25, Reclaim 8.25 (tie-break: higher admin score, ClickUp 9 > Reclaim 6), Todoist 2.4+0.9+1.5+1.5+1.5 = 7.80 (SOC 2 adds compliance; admin 4 -> 6), Motion 6.8.
