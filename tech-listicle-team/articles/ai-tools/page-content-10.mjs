// Content for /ai-tools/, rendered by "Tools List.dc.html".
export default {
  cat: 'ai',
  crumb: 'Best AI tools',
  updated: 'UPDATED NOV 14, 2026',
  topPost: false,
  h1: 'The 10 best AI tools',
  h1Muted: 'for 2026',
  dek: `These are our top 10 AI tools for work in 2026 (writing, research, coding, automation and model hosting; image, video and voice tools are not covered), ranked by an editorial score from a documentation review, not hands-on tests. Every fact comes from the vendor's own documentation, pricing or trust pages.`,
  meta: '21 min read · 10 tools reviewed · prices checked Nov 14, 2026',
  author: {
    name: 'TheDevEdit Editorial Team',
    role: 'Editorial team',
    bio: `TheDevEdit's editorial team researches developer and AI tools from vendor documentation, pricing pages and changelogs, and updates each page when prices or plans change.`
  },
  trust: `We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission. [How we evaluated](#how-we-evaluated)`,
  shortAnswer: `**ChatGPT** is the top AI tool for most teams: it earned the highest editorial score here (9.6/10), with a free plan, a [$20 per user Business plan (as of November 2026)](https://learn.chatgpt.com/docs/pricing) and every admin and data control our rubric checks across its Business and Enterprise plans. Pick **Microsoft 365 Copilot** if your company already runs on Microsoft 365 and needs Purview labels and retention to cover AI prompts. Pick **Cursor** if your engineers want an agent built into their coding app; it is the highest-scoring coding tool on this list.`,
  toc: [
    { href: '#summary', label: 'The short answer' },
    { href: '#how-we-evaluated', label: 'How we evaluated' },
    { href: '#compare', label: 'Comparison table' },
    { href: '#reviews', label: 'The 10 tools, reviewed' },
    { href: '#choose', label: 'How to choose' },
    { href: '#faq', label: 'FAQ' }
  ],
  quickPicks: [
    { id: 'chatgpt', label: 'BEST OVERALL', line: 'Free plan, $8 entry, and every admin control we check.' },
    { id: 'm365-copilot', label: 'BEST FOR MICROSOFT 365 SHOPS', line: 'Works in Word, Excel, Outlook and Teams under your existing policies.' },
    { id: 'cursor', label: 'BEST FOR CODING', line: 'Agent edits code and runs commands; paid plans start at $8.' }
  ],
  method: {
    h2: 'Ten tools, one rubric,',
    h2Muted: 'every claim sourced.',
    body: [
      `On November 14, 2026 we reviewed each tool's official documentation, pricing page, help-center articles and trust or security page. We did not install, run or benchmark any tool, and no vendor saw this article before publication.`,
      `**How tools were chosen.** The 10 slots follow the tools named in TheDevEdit's AI keyword research for this topic, and each one passed the same checks: generally available, public docs and a published starting price, updated in 2026, and possible to roll out to a team through a business plan or self-hosting. Notion AI scored 7.7 but was not on that list, so it sits under Also considered with the other tools we checked, several of which recur in current "top AI tools" results.`,
      `**How they are ordered.** By editorial score, highest first. Ties at one decimal are broken by the unrounded total, then by the admin-and-data score. Each score is the weighted sum of five criteria, each scored from documented facts:`
    ],
    rubric: [
      { k: 'Capability breadth', w: '30%', d: 'Jobs the vendor documents for the product, out of six: writing and chat, cited research, file and data analysis, coding, agents and automation, model hosting. 10 = five or more, 9 = four, 8 = three, 7 = two, 6 = one.' },
      { k: 'Free and entry access', w: '20%', d: '10 = free plan for the core job and paid entry at or under $10/mo. 8 = free plan and paid entry around $20/mo. 6 = free access only as a trial or through another paid subscription. 4 = no free option.' },
      { k: 'Pricing clarity', w: '15%', d: 'Starts at 10. Minus 1 each for: a sales-only top tier, usage credits or metered charges on top of the plan price, promotional or region-only prices, a plan whose billing basis is not stated.' },
      { k: 'Integrations', w: '15%', d: '6, plus 1 each for: named connectors to third-party business apps, Model Context Protocol (MCP) support, a developer extension point (plugins, SDK, API, custom agents or code steps), a catalogue the vendor says holds 100+ integrations or connectors.' },
      { k: 'Admin and data controls', w: '20%', d: "Starts at 10. Minus 1 for each element we did not find on any business plan: SSO, SCIM (documented for syncing users or groups from an identity provider), audit logs, no training on business data by default (a vendor statement that business data its AI features handle is not used for training), retention controls, a compliance certification on the vendor's trust, security or data-protection page. An element that cannot apply to a product is marked N/A and not deducted; no tool here needed that rule." }
    ],
    after: [
      `These are editorial scores from documentation review, not test results. A missing element means we did not find it in the vendor's pages, not that the product lacks it. Breadth carries the most weight, which pulls single-job tools down: the three coding tools, n8n and Hugging Face each cover one job on our count and take places 6 to 10, and they would rank higher on a coding-only, automation-only or model-hosting list. Read the "who it's for" line, not only the number.`
    ]
  },
  table: {
    h2: 'All 10 at a glance',
    note: "Prices checked by hand on Nov 14, 2026 from each vendor's pricing page, in USD except n8n (EUR). Entry paid plan shown; annual billing where the vendor shows it (Cursor and GitHub Copilot show monthly prices only, and Google does not state Gemini Enterprise's billing basis). Scores are editorial scores from documentation review (rubric above)."
  },
  filters: [
    { key: 'free', label: 'Free tier', field: 'freeTier' },
    { key: 'self', label: 'Self-hosted option', field: 'deployment', match: 'both|self' },
    { key: 'sso', label: 'Business plan with SSO', field: 'sso' }
  ],
  reviewsH2: 'The 10 tools, reviewed',
  tools: [
    {
      id: 'chatgpt', name: 'ChatGPT', initial: 'CG', bestFor: 'Best overall', bestForShort: 'All-round work assistant', score: 9.6,
      price: 'Go $8/mo; Business $20/user/mo (annual)', priceSort: 8, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://chatgpt.com/',
      scores: [['Breadth', 10], ['Free/entry', 10], ['Pricing clarity', 8], ['Integrations', 9], ['Admin/data', 10]],
      summary: `ChatGPT scores highest on our rubric: with Gemini, it is one of two tools here with full marks for breadth, free access and admin controls, and it loses fewer points than Gemini on pricing clarity (8 vs 7). [OpenAI's pricing page](https://chatgpt.com/pricing/) lists chat, deep research, data analysis, scheduled tasks and the Codex coding agent across its plans, and the Free and Go plans let you trial it across a team before you buy Business seats.`,
      whoFor: `Teams that want one assistant for writing, research, data analysis and light coding, on a business plan with SSO.`,
      standout: `Codex is part of the ChatGPT subscription. The Free plan includes limited Codex use, Plus expands it, and [ChatGPT Business includes "ChatGPT and Codex across desktop and mobile apps"](https://learn.chatgpt.com/docs/pricing), so light coding tasks may not need a second tool.`,
      pricingDetail: `As of November 2026, [ChatGPT costs](https://learn.chatgpt.com/docs/pricing) $0 (Free), $8/mo (Go), $20/mo (Plus) and from $100/mo (Pro, with $100, $200 and $500 tiers). ChatGPT Business is $20 per user per month billed annually for 2 or more users, or $25 billed monthly, and Enterprise is contact sales. [Plus has no annual billing](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus).`,
      limits: `[OpenAI's pricing page](https://chatgpt.com/pricing/) says the Go plan "may include ads." Audit logs through the Compliance API and OpenAI's [ISO/IEC 27001 certificate](https://trust.openai.com/) cover Enterprise and Edu, not Business.`,
      more: [
        `Business data controls, as documented: ChatGPT Business includes SAML SSO, MFA and "no training on your business data by default", and Enterprise lists SCIM and "Data retention and data residency controls" ([OpenAI pricing docs](https://learn.chatgpt.com/docs/pricing)).`
      ]
    },
    {
      id: 'claude', name: 'Claude', initial: 'Cl', bestFor: 'Best for transparent team pricing', bestForShort: 'Transparent team pricing', score: 9.5,
      price: 'Pro $17/mo (annual); Team $20/seat/mo (annual)', priceSort: 17, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://claude.com/pricing',
      scores: [['Breadth', 10], ['Free/entry', 8], ['Pricing clarity', 9], ['Integrations', 10], ['Admin/data', 10]],
      summary: `Anthropic publishes a price for every Claude plan, Enterprise included: [$20 per seat per month, billed annually, with a 20-seat minimum and usage billed separately at API rates (as of November 2026)](https://claude.com/pricing). The $17 Pro plan includes Projects, Research, Claude Code and Claude in Chrome.`,
      whoFor: `Teams of 2 to 150 people that want SSO and no model training by default, which [Claude Team](https://claude.com/pricing) includes from $20 per seat per month.`,
      standout: `One subscription covers chat, Artifacts, Projects and Claude Code, and the [Team plan](https://claude.com/pricing) adds admin controls for remote and local connectors, so an admin decides which outside tools Claude can reach.`,
      pricingDetail: `As of November 2026: Free ($0, limited usage), Pro ($17/mo billed annually or $20 monthly), Max ($100/mo), Ultra ($200/mo), Team Standard ($20/seat/mo annual or $25 monthly), Team Premium ($100/seat/mo annual or $125 monthly) and Enterprise ($20/seat/mo annual plus usage).`,
      limits: `[SCIM, audit logs, the Compliance API and custom data retention are Enterprise-only](https://claude.com/pricing); Team doesn't include them. On Free, Pro, Max and Ultra, model training is listed as "Opt-out", so individual users have to turn it off themselves.`,
      more: [
        `[Anthropic says](https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude) Claude "now lists over 950 MCP servers in the connectors directory" (July 28, 2026). Anthropic's [Privacy Center lists](https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained) ISO 27001:2022, ISO/IEC 42001:2023 and SOC 2 Type I and Type II, plus a HIPAA-ready configuration with a business associate agreement (BAA) available.`
      ]
    },
    {
      id: 'gemini', name: 'Gemini', initial: 'Ge', bestFor: 'Best for Google Workspace teams', bestForShort: 'Google Workspace teams', score: 9.4,
      price: 'AI Plus $4.99/mo; Gemini Enterprise from $21/seat/mo', priceSort: 4.99, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://gemini.google/us/subscriptions/?hl=en',
      scores: [['Breadth', 10], ['Free/entry', 10], ['Pricing clarity', 7], ['Integrations', 9], ['Admin/data', 10]],
      summary: `Gemini has the lowest paid entry price on this list: [Google AI Plus costs $4.99 per month (as of November 2026)](https://gemini.google/us/subscriptions/?hl=en). Its free plan already includes Deep Research, Gemini Live, Canvas, and image generation and editing.`,
      whoFor: `Companies on Google Workspace, where the [Workspace pricing page](https://workspace.google.com/pricing) lists the "Gemini AI assistant in Gmail" on Starter and "in Gmail, Docs, Meet, and more" on Standard.`,
      standout: `Gemini Enterprise Business edition, built for teams up to 300 seats with "No IT setup needed", includes a no-code Workflow Builder and connectors to tools such as Microsoft 365, HubSpot and Jira. Google states that "your data... isn't used to train Google models" ([Gemini plans page](https://gemini.google/us/subscriptions/?hl=en)).`,
      pricingDetail: `As of November 2026, [Google lists](https://gemini.google/us/subscriptions/?hl=en) Free ($0), Google AI Plus ($4.99/mo), Google AI Pro ($19.99/mo) and Google AI Ultra (from $99.99/mo), and says you can extend usage limits by purchasing AI credits. Gemini Enterprise starts at $21 per seat per month (Business edition) or $30 (Standard and Plus), with no billing term stated; Workspace plan prices vary by region.`,
      limits: `Google sells Gemini through three separate offers (Google AI plans, Google Workspace and Gemini Enterprise), so check which one your admin can manage before buying. The Business edition stops at 300 seats and lacks VPC Service Controls and customer-managed encryption keys, which are [listed only for Standard and Plus](https://gemini.google/us/subscriptions/?hl=en).`,
      more: [
        `On the admin side, [Gemini Enterprise accepts any identity provider that supports OIDC or SAML 2.0](https://docs.cloud.google.com/gemini/enterprise/docs/configure-identity-provider), and Workspace admins can [search Gemini log events](https://knowledge.workspace.google.com/admin/reports/gemini-for-workspace-log-events) and [set chats to auto-delete](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-gemini-in-workspace-conversation-history-settings) after 90 days, about 18 months or about 3 years. Gemini Enterprise can also reach other data sources through a [custom MCP server](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server). Google's research notebook now sits under the Gemini brand: notebooklm.google redirects to [Gemini Notebook](https://notebook.google/), which the Gemini plans page lists in the free tier.`
      ]
    },
    {
      id: 'perplexity', name: 'Perplexity', initial: 'Px', bestFor: 'Best for cited research', bestForShort: 'Cited research', score: 9.2,
      price: 'Pro $20/mo or $200/yr', priceSort: 20, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://www.perplexity.ai/hub/pricing',
      scores: [['Breadth', 9], ['Free/entry', 8], ['Pricing clarity', 9], ['Integrations', 10], ['Admin/data', 10]],
      summary: `Perplexity is an answer engine that puts "Citations in every answer", including on the free plan ([Perplexity pricing](https://www.perplexity.ai/hub/pricing)). Pro adds Deep Research and lets you pick the model for each query.`,
      whoFor: `Analysts, product managers and sales teams who need answers they can check against the original sources.`,
      standout: `Connectors. [The Connector for Slack](https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack) summarizes Slack messages, combines them with web results and can post findings back to a connected channel. It is available on Pro, Max, Enterprise Pro and Enterprise Max.`,
      pricingDetail: `As of November 2026, per [Perplexity's help center](https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack): Pro $20/mo or $200/yr, Max $200/mo or $2,000/yr, Enterprise Pro $40 per seat per month ($400/yr) and Enterprise Max $325 per seat per month ($3,250/yr). The free plan is $0.`,
      limits: `Plans mix subscriptions with credits ([Max lists "10,000 monthly credits"](https://www.perplexity.ai/hub/pricing)), so heavy use is harder to forecast. Enterprise per-seat prices appear in the help center, not on the main pricing page.`,
      more: [
        `Paid plans also include Computer, which Perplexity describes as ["an independent digital worker that completes tasks and workflows for you"](https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer). Beyond the built-in connectors, you can [add custom remote connectors through MCP](https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors); in an organization, an admin has to allow it first.`,
        `For teams, [Perplexity Enterprise](https://www.perplexity.ai/enterprise) lists SSO and SCIM, audit logs and automatic file deletion, and states: "We never train our LLMs on enterprise customer's data." Perplexity's [security page](https://www.perplexity.ai/hub/security) says it is "SOC 2 Type 2 certified by independent auditors."`
      ]
    },
    {
      id: 'm365-copilot', name: 'Microsoft 365 Copilot', initial: 'MC', bestFor: 'Best for Microsoft 365 shops', bestForShort: 'Microsoft 365 shops', score: 8.7,
      price: 'Copilot Business add-on $21/user/mo (annual)', priceSort: 21, freeTier: true, freeLabel: 'Copilot Chat with eligible Microsoft 365 plans', deployment: 'Cloud', sso: true, site: 'https://www.microsoft.com/en-us/copilot/pricing/business',
      scores: [['Breadth', 10], ['Free/entry', 6], ['Pricing clarity', 8], ['Integrations', 10], ['Admin/data', 9]],
      summary: `Microsoft 365 Copilot works inside Word, Excel, PowerPoint, Outlook, OneNote and Teams. With the Premium (add-on) license, it grounds answers in your emails, files, meetings and calendars through Microsoft Graph, according to [Microsoft's Copilot overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview).`,
      whoFor: `IT teams on Microsoft 365 that need existing sensitivity labels, retention policies and audit to cover AI prompts and responses.`,
      standout: `Enterprise data protection. Under it, [Microsoft states](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection) that prompts, responses and data accessed through Microsoft Graph "aren't used to train foundation models", and that Copilot inherits sensitivity labels, applies retention policies and supports audit.`,
      pricingDetail: `As of November 2026, [Copilot Chat is "included at no additional cost with eligible Microsoft 365 plans"](https://www.microsoft.com/en-us/copilot/pricing/business). The Microsoft 365 Copilot Business add-on lists at $21 per user per month billed yearly ($18 promotional rate for existing Business customers' first year, July 1 to December 31, 2026) or $25.20 billed monthly. Bundles: Business Standard with Copilot at $23.50 and Business Premium with Copilot at $32 per user per month, billed yearly. Copilot Cowork, Copilot Autopilot and Work IQ APIs are billed separately through Copilot Credits.`,
      limits: `Without the add-on, Copilot Chat can't use organizational data through Microsoft Graph; you have to upload files or work from open content in Outlook and Teams. [Copilot Code requires the add-on plus usage-based billing](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) and is in Microsoft's Frontier preview program.`,
      more: [
        `Microsoft has renamed the Microsoft 365 Copilot app to Microsoft Copilot. Beyond Microsoft 365, [Copilot connectors](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview) bring in data from "over 100 prebuilt connectors", including Salesforce, ServiceNow and Jira. The [EU Data Boundary doesn't apply to web search queries](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection), and Microsoft says Claude models from Anthropic are currently excluded from it, so EU-based admins should check both before enabling web grounding or model choice.`
      ]
    },
    {
      id: 'cursor', name: 'Cursor', initial: 'Cu', bestFor: 'Best for agent-first coding', bestForShort: 'Agent-first coding', score: 8.4,
      price: 'Plus $8/mo; Teams from $30/user/mo', priceSort: 8, freeTier: true, deployment: 'Cloud (desktop app)', sso: true, site: 'https://cursor.com/pricing',
      scores: [['Breadth', 6], ['Free/entry', 10], ['Pricing clarity', 8], ['Integrations', 9], ['Admin/data', 10]],
      summary: `Cursor is a desktop app for macOS, Windows and Linux that [describes itself as "a coding agent for building ambitious software"](https://cursor.com/docs). Its Agent ["can complete complex coding tasks independently, run terminal commands, and edit code"](https://cursor.com/docs/agent/overview), and its $8 Plus plan is the cheapest paid plan among the three coding tools here (as of November 2026).`,
      whoFor: `Developers and engineering teams willing to move to a new coding app to get an agent built into it.`,
      standout: `Plan Mode. Per [Cursor's quickstart](https://cursor.com/docs/get-started/quickstart), it researches the codebase, asks clarifying questions, drafts an implementation plan and waits for approval before writing code.`,
      pricingDetail: `As of November 2026, [Cursor's monthly prices](https://cursor.com/pricing) are Free ($0, limited AI usage), Plus ($8), Premium ($30), Super ($100), Ultra ($200), Teams (from $30 per user) and Enterprise (custom). Higher tiers are priced by usage multiples, for example Premium is "4x more usage compared to Plus." When included usage runs out, Cursor offers top-offs, and third-party models are billed separately by usage ([Cursor pricing](https://cursor.com/pricing)). The pricing page shows no annual prices.`,
      limits: `[The $8 Plus plan is limited to Grok models](https://cursor.com/pricing). SCIM seat management and audit logs are Enterprise-only; Teams gets SSO and custom chat data retention.`,
      more: [
        `Cursor's [security page](https://cursor.com/security) lists a SOC 2 Type II attestation, ISO/IEC 27001:2022 and ISO/IEC 42001:2023. With Privacy Mode on, Cursor says ["your code is never used for training"](https://cursor.com/help/security-and-privacy/privacy); its help center says Privacy Mode "is enabled by default for all team members" and is on by default for Enterprise teams, while individual users can turn it on in settings. Its docs list GitLab, Azure DevOps, Bitbucket, Slack and Linear among the tools it works with, and you can add plugins, skills, MCP servers and rules from one place.`
      ]
    },
    {
      id: 'hugging-face', name: 'Hugging Face', initial: 'HF', bestFor: 'Best for open models', bestForShort: 'Open models', score: 8.2,
      price: 'PRO $9/mo; Team $20/user/mo', priceSort: 9, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://huggingface.co/pricing',
      scores: [['Breadth', 6], ['Free/entry', 10], ['Pricing clarity', 9], ['Integrations', 8], ['Admin/data', 9]],
      summary: `The Hugging Face Hub "hosts over 3M models, 1M datasets, and 2M AI apps (Spaces)", according to [its documentation](https://huggingface.co/docs/hub/index). The Hub is not a work assistant: Hugging Face runs a separate chat app, [HuggingChat](https://huggingface.co/chat/), but its paid plans are built around hosting and serving models.`,
      whoFor: `ML and platform engineers who evaluate open models or need to serve one behind an API.`,
      standout: `Inference Endpoints run a model on dedicated hardware billed by the hour. [Hugging Face lists](https://huggingface.co/pricing) a CPU endpoint on AWS at $0.03/hour and an NVIDIA T4 GPU at $0.50/hour (as of November 2026).`,
      pricingDetail: `Free account with free CPU Basic and ZeroGPU Spaces. PRO is $9/mo, Team is $20 per user per month, and Enterprise is $50 per user per month through sales. Storage, Spaces hardware and Inference Endpoints are billed separately.`,
      limits: `Paid hardware adds up if left running: [an NVIDIA T4 small Space is $0.40/hour, listed as $288/month](https://huggingface.co/pricing). Non-developers will get more from a general assistant on this list for everyday writing and research.`,
      more: [
        `You use the Hub to find, compare, host and serve models.`,
        `The company states it is "SOC2 Type 2 certified" and GDPR compliant ([Hugging Face security docs](https://huggingface.co/docs/hub/security)), and [its pricing page](https://huggingface.co/pricing) lists SSO (SAML and OIDC), audit logs and storage regions on Team, with SCIM added on Enterprise. For its Inference Providers API, [Hugging Face states](https://huggingface.co/docs/inference-providers/security) that it "does not store any user data for training purposes." We found no customer retention control in the pages we read, which is why its admin-and-data score is 9.`
      ]
    },
    {
      id: 'github-copilot', name: 'GitHub Copilot', initial: 'GC', bestFor: 'Best for coding in your current editor', bestForShort: 'Coding in existing editors', score: 8.1,
      price: 'Pro $10/mo; Business $19/seat/mo', priceSort: 10, freeTier: true, deployment: 'Cloud', sso: true, site: 'https://github.com/features/copilot/plans',
      scores: [['Breadth', 6], ['Free/entry', 10], ['Pricing clarity', 9], ['Integrations', 9], ['Admin/data', 8]],
      summary: `[GitHub Copilot](https://docs.github.com/en/copilot/get-started/about-github-copilot) is "an AI assistant that helps you write, understand, and ship software," with code completions, answers about your code, a coding agent and code review. It has the lowest published business seat price among the coding tools here: [Copilot Business is $19 per granted seat per month (as of November 2026)](https://docs.github.com/en/copilot/get-started/plans).`,
      whoFor: `Teams that want AI inside the editors they already use, with an admin setting Copilot policies for the whole organization.`,
      standout: `The coding agent. You hand it a multi-step task; it researches the repository, edits files and prepares a pull request for your review. It is [included from the Pro plan](https://github.com/features/copilot/plans).`,
      pricingDetail: `As of November 2026, per user per month: Free (up to 2,000 inline completions a month), Pro ($10), Pro+ ($39), Max ($100), Business ($19 per granted seat) and Enterprise ($39 per granted seat). Each paid plan includes a monthly allowance of AI credits, where ["1 AI credit = $0.01 USD"](https://github.com/features/copilot/plans).`,
      limits: `Copilot Free doesn't include the coding agent or code review. [Starting April 24, 2026](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies), interactions on Free, Pro, Pro+ and Max plans may be used to train AI models unless the user turns the setting off.`,
      more: [
        `For company accounts, the GitHub Copilot docs state: "GitHub does not use Copilot Business or Copilot Enterprise customer data to train AI models." Its agent can be started from [Microsoft Teams, Slack, Linear, Azure Boards and Jira](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations), and you can define [custom agents](https://docs.github.com/en/copilot/concepts/customizations/custom-agents), "specialized versions of the Copilot agent that you tailor to particular tasks and workflows."`,
        `Copilot Business can be managed through an enterprise account: with managed users, you provision accounts from your identity provider through SCIM and people sign in with single sign-on; with personal accounts, SAML single sign-on is optional ([GitHub Copilot docs](https://docs.github.com/en/copilot/concepts/enterprise/about-enterprise-accounts-for-copilot-business)). Admins can review events in the [audit log](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), which keeps the last 180 days. We found no customer retention control in the Copilot pages we read, and the Copilot trust center did not load for review.`
      ]
    },
    {
      id: 'n8n', name: 'n8n', initial: 'n8', bestFor: 'Best for self-hosted AI automation', bestForShort: 'Self-hosted AI automation', score: 7.9,
      price: 'Starter €20/mo (annual)', priceSort: 20, freeTier: true, freeLabel: 'Yes (self-hosted Community edition)', deployment: 'Both', sso: true, site: 'https://n8n.io/pricing/',
      scores: [['Breadth', 6], ['Free/entry', 8], ['Pricing clarity', 8], ['Integrations', 10], ['Admin/data', 9]],
      summary: `n8n is the only tool on this list with a free self-hosted edition: [without a license key, n8n runs as the free Community edition](https://docs.n8n.io/deploy/host-n8n), installed with Docker Compose or a one-line setup script. You build AI agent workflows visually and connect them to [2,000+ integrations](https://n8n.io/integrations/).`,
      whoFor: `Operations and engineering teams that want to put LLM calls inside business workflows and keep the data on their own servers.`,
      standout: `The AI Agent node, with MCP Server Trigger and Client support and human approval for tool calls, so an agent can pause for a person before it acts ([n8n pricing](https://n8n.io/pricing/)).`,
      pricingDetail: `As of November 2026, billed annually in euros: Starter €20/mo (2,500 executions, Cloud), Pro €50/mo (10,000 executions, Cloud) and Business €667/mo (40,000 executions, self-hosted only). Enterprise is contact sales. n8n prices by "monthly workflow executions, regardless of complexity"; overage charges may apply above the execution quota (capped on Starter and Pro), and [the Cloud trial needs no credit card](https://n8n.io/pricing/).`,
      limits: `SSO and LDAP are only on Business and Enterprise. If you self-host, [n8n's security page](https://n8n.io/legal/security/) says you are responsible for encryption in transit and at rest.`,
      more: [
        `[n8n Cloud](https://n8n.io/legal/security/) runs on Microsoft Azure with data "currently hosted in the European Union", and n8n says its security program "aligns" to SOC 2, with a public SOC 3 report. Workflow context that n8n sends to its AI Assistant "is not used to train the AI services' models", according to [n8n's privacy docs](https://docs.n8n.io/privacy-and-security).`,
        `The [Code node](https://docs.n8n.io/build/code-in-n8n/using-the-code-node) lets you "write custom JavaScript or Python and run it as a step in your workflow."`
      ]
    },
    {
      id: 'claude-code', name: 'Claude Code', initial: 'CC', bestFor: 'Best for terminal-first coding agents', bestForShort: 'Terminal coding agent', score: 7.5,
      price: 'Included from Claude Pro, $17/mo (annual)', priceSort: 17, freeTier: false, deployment: 'Cloud (local CLI, desktop, web)', sso: true, site: 'https://claude.com/product/claude-code',
      scores: [['Breadth', 6], ['Free/entry', 4], ['Pricing clarity', 9], ['Integrations', 10], ['Admin/data', 10]],
      summary: `[Anthropic describes Claude Code](https://code.claude.com/docs/en/overview) as "an agentic coding tool that reads your codebase, edits files, runs commands, and integrates with your development tools," available in the terminal, VS Code, a desktop app and the browser. Choose it over Cursor or GitHub Copilot when you want the agent in your terminal, CI pipeline and Slack rather than inside an editor.`,
      whoFor: `Engineering teams that want an agent to work across a whole repository, run in CI and take bug reports from Slack.`,
      standout: `Project rules and hooks. Claude Code reads a \`CLAUDE.md\` file at the start of every session for coding standards, and hooks run shell commands before or after its actions, for example linting before a commit ([Claude Code docs](https://code.claude.com/docs/en/overview)).`,
      pricingDetail: `Included in Claude Pro ($17/mo billed annually, or $20 monthly), Max, Ultra, Team and Enterprise as of November 2026 ([Claude pricing](https://claude.com/pricing)). You can also sign in with an Anthropic Console (API) account instead of a subscription.`,
      limits: `Not on the Claude Free plan, and the desktop app requires a paid subscription. [On native Windows, Anthropic recommends Git for Windows](https://code.claude.com/docs/en/overview); without it, Claude Code uses PowerShell instead of Bash.`,
      more: [
        `It scores lowest here because our rubric weights breadth and free access, and Claude Code covers one job and has no free plan; on admin and data controls it matches Claude.`,
        `[Claude Code works with git directly](https://code.claude.com/docs/en/overview) (staging, commits, branches and pull requests), runs in GitLab CI/CD, and connects to tools such as Google Drive, Jira and Slack through MCP, an open standard for connecting AI tools to outside data. [Its MCP docs](https://code.claude.com/docs/en/mcp) say you can add any remote server listed in the Anthropic Directory with \`claude mcp add\`.`
      ]
    }
  ],
  also: {
    h2: 'Reviewed, but not in the top 10',
    items: [
      { name: 'Notion AI', initial: 'No', why: `Full AI starts on the [$20 per member Business plan](https://www.notion.com/pricing); scored 7.7 but wasn't on our keyword-research shortlist.` },
      { name: 'Replit', initial: 'Re', why: `[Replit Agent](https://docs.replit.com/features/agent/overview) builds and publishes apps from a prompt, with [a free Starter plan](https://docs.replit.com/billing/plans/starter-plan); scored 7.3.` },
      { name: 'Mistral Vibe (formerly Le Chat)', initial: 'MV', why: `Free plan with [100+ connectors and Pro at $14.99/mo](https://mistral.ai/pricing/); overlaps the five general assistants above.` },
      { name: 'Zapier', initial: 'Za', why: `[Every plan includes basic Agents access and Zapier MCP](https://zapier.com/pricing); n8n took the automation slot for its free self-hosted edition.` },
      { name: 'Lovable', initial: 'Lv', why: `AI app builder whose [pricing page](https://lovable.dev/pricing) showed no plan prices when we checked, so it couldn't be scored.` },
      { name: 'Gemini Notebook', initial: 'GN', why: `Google's research notebook ([notebook.google](https://notebook.google/)), included in Gemini plans and covered under Gemini.` },
      { name: 'OpenAI Codex', initial: 'Cx', why: `OpenAI's coding agent, [included in ChatGPT plans from Free](https://chatgpt.com/pricing/) and covered under ChatGPT.` },
      { name: 'Microsoft Copilot Studio', initial: 'CS', why: `[A low-code studio for building agents and workflows](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), for makers rather than everyday users.` }
    ]
  },
  choose: {
    h2: 'Four questions,',
    h2Muted: 'in this order.',
    steps: [
      { title: 'Which suite does your company already pay for?', body: `If you run on Microsoft 365, start with the Copilot Chat you may already have, then price the Copilot add-on. On Google Workspace, Gemini is already in Gmail from the Starter plan.` },
      { title: 'What job comes first?', body: `For writing, analysis and research, compare ChatGPT, Claude and Gemini, or pick Perplexity when every answer needs a citation; use n8n for automation and Hugging Face for hosting models. For software, pick Cursor for an agent-first coding app, GitHub Copilot to stay in your current editor, or Claude Code for the terminal and CI.` },
      { title: 'What does your security team require?', body: `If you need SCIM and audit logs, check the plan, not the product: for example, ChatGPT, Claude, Cursor and [Perplexity](https://www.perplexity.ai/enterprise) list both on their Enterprise tiers, and Hugging Face lists audit logs from Team and SCIM on Enterprise. Microsoft 365 Copilot applies your existing Purview retention policies and supports audit.` },
      { title: 'What will 10 seats cost per month?', body: `At list prices as of November 2026: ChatGPT Business $200, Claude Team Standard $200, GitHub Copilot Business $190, Gemini Enterprise Business $210 (billing basis not stated), Microsoft 365 Copilot Business $210 on top of the Microsoft 365 plan itself ($180 at the promotional rate for existing Business customers, offered July 1 to December 31, 2026), Cursor Teams from $300 and Perplexity Enterprise Pro $400. The ChatGPT, Claude and Microsoft figures assume annual billing.` }
    ]
  },
  faqs: [
    { q: 'What is the best free AI tool?', a: `Among the general assistants, ChatGPT and Gemini are the two that score 10 on our free-and-entry criterion. [ChatGPT Free allows unlimited text chats "subject to abuse guardrails"](https://chatgpt.com/pricing/), and [Gemini's free plan](https://gemini.google/us/subscriptions/?hl=en) includes Deep Research and Canvas. For coding, [GitHub Copilot Free](https://github.com/features/copilot/plans) includes up to 2,000 inline completions a month.` },
    { q: 'Are custom GPTs still worth building in 2026?', a: `OpenAI is moving custom GPTs to plugins. [Its migration guide](https://learn.chatgpt.com/docs/migrate-custom-gpts) says new GPT creation will stop and that at retirement "custom GPTs stop running and leave the GPT directory." It gives no date (as of November 14, 2026), so build new internal assistants as plugins, which OpenAI's docs describe as a way to "extend ChatGPT and Codex."` },
    { q: 'Which AI tool is best for beginners?', a: `Use a general assistant with a free plan first: ChatGPT, Claude or Gemini. If your company already uses Microsoft 365 or Google Workspace, the built-in option (Copilot Chat or Gemini) avoids a new account and keeps your company's data controls in place.` },
    { q: 'Can AI build and ship software without a developer?', a: `The vendors describe agents that handle most of the loop: [Claude Code "plans the approach, writes the code across multiple files, and verifies it works,"](https://code.claude.com/docs/en/overview) and GitHub Copilot's coding agent edits files and prepares a pull request. Each stops for a person at some point: Copilot hands the pull request to you for review, and Cursor's Plan Mode waits for your approval before it writes code. Keep a developer reviewing changes before they reach production.` },
    { q: 'ChatGPT or Claude?', a: `On our rubric they are close (9.6 vs 9.5), and both cover five of our six jobs. ChatGPT has the cheaper $8 Go plan, while Claude publishes its Enterprise price and includes Claude Code from the $17 Pro plan. Business plans are the same price: $20 per seat per month billed annually.` }
  ],
  cta: {
    title: 'Built an AI tool?',
    body: 'Send it in. We review every submission against the same rubric. Listing is free.',
    label: 'Get your tool listed',
    href: "/submit-a-tool/"
  }
};
