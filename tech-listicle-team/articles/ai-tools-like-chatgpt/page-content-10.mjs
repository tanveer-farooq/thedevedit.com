// Content for /ai-tools-like-chatgpt/. Built into one self-contained page by scripts/build-tools-page.mjs.
// Source: final.md (audit-2 PASS). Text is word for word; sentences that only point to unbuilt pages are left out (see build-notes.md).
export default {
  cat: 'ai',
  crumb: 'Best AI tools like ChatGPT',
  updated: 'UPDATED NOV 14, 2026',
  h1: 'The 10 best AI tools like ChatGPT',
  h1Muted: 'for 2026',
  dek: `These are the 10 best AI tools like ChatGPT in 2026 for people and teams picking an everyday assistant, ranked by an editorial score from a documentation review, not hands-on tests. Each one covers at least four of the six jobs people use ChatGPT for: chat and writing, web research, file analysis, data analysis, image input and voice. ChatGPT is the reference point, not a list item.`,
  meta: '22 min read · 10 tools reviewed · prices checked Nov 14, 2026',
  author: {
    name: 'TheDevEdit Editorial Team',
    role: 'Editorial team',
    bio: `TheDevEdit's editorial team researches developer and AI tools from vendor documentation, pricing pages and changelogs, and updates each page when prices or plans change.`
  },
  trust: `We scored every tool with the same published rubric from documentation, and vendors cannot pay for a ranking. Some links earn us a commission. [How we evaluated](#how-we-evaluated)`,
  shortAnswer: `Microsoft Copilot is our top AI tool like ChatGPT, with the highest editorial score here (9.5/10, level with Claude but ahead before rounding). It has a free app, a [$9.99 Microsoft 365 Personal plan (as of November 2026)](https://www.microsoft.com/en-us/copilot/pricing/individuals) and Copilot Chat included with eligible Microsoft 365 business plans. Pick Claude for a standalone assistant whose free plan lists voice mode, web search and code execution, or Perplexity when every answer needs a citation you can check.`,
  toc: [
    { href: '#summary', label: 'The short answer' },
    { href: '#how-we-evaluated', label: 'How we evaluated' },
    { href: '#compare', label: 'Comparison table' },
    { href: '#reviews', label: 'The 10 tools, reviewed' },
    { href: '#choose', label: 'How to choose' },
    { href: '#faq', label: 'FAQ' }
  ],
  quickPicks: [
    { id: 'microsoft-copilot', label: 'BEST OVERALL', line: 'Free app, $9.99 entry, all six ChatGPT jobs documented.' },
    { id: 'claude', label: 'BEST STANDALONE ASSISTANT', line: 'Free plan lists voice, web search and code execution.' },
    { id: 'perplexity', label: 'BEST FOR CITED RESEARCH', line: 'Citations in every answer, free plan included.' }
  ],
  method: {
    h2: 'Ten assistants, six ChatGPT jobs,',
    h2Muted: 'one rubric.',
    body: [
      `On November 14, 2026 we reviewed each tool's official documentation, pricing page, help-center articles, and trust, security or privacy pages. Where parts of a vendor's site didn't load for us (Grok, Meta AI and DeepSeek), we used the vendor's own App Store listing for features. We did not install, run or benchmark any tool, and no vendor saw this article before publication.`,
      `**How tools were chosen.** We started from the assistants that recur in current list posts for "AI chatbots like ChatGPT" and "apps like ChatGPT", then added two privacy-focused options. Each of the 10 passed the same checks: a general-purpose chat assistant you can use without setup, at least four of the six jobs below documented by the vendor, a public price or free plan, updates in 2026, and availability in the US. Coding and automation tools are out of scope; they are ranked on our [top 10 AI tools list](https://thedevedit.com/ai-tools/).`,
      `**How they are ordered.** By editorial score, highest first. Ties at one decimal are broken by the unrounded total, then by the admin-and-data score. Each score is the weighted sum of five criteria, each scored from documented facts:`
    ],
    rubric: [
      { k: 'ChatGPT jobs', w: '30%', d: `Jobs the vendor documents on any plan, out of six: chat and writing; web research (live web answers or a deep-research report); file analysis; data analysis (spreadsheet or CSV files); image input (photo, screenshot or camera); voice conversation with spoken replies (dictation alone doesn't count). 10 = six, 9 = five, 8 = four, 7 = three, 6 = two or fewer.` },
      { k: 'Free and entry access', w: '20%', d: `10 = free plan, and paid entry at or under $10/mo or no paid plan at all. 8 = free plan, and paid entry above $10 and up to $25/mo. 6 = free access only as a trial or through another paid subscription. 4 = no free option.` },
      { k: 'Pricing clarity', w: '15%', d: `Starts at 10. Minus 1 each for: a sales-only top tier; usage credits or metered charges on top of a plan price; promotional, time-limited or region-varying prices; a plan whose billing basis is not stated.` },
      { k: 'Integrations', w: '15%', d: `6, plus 1 each for: named connectors to third-party business apps; Model Context Protocol (MCP) support in the assistant itself; a developer extension point (plugins, custom skills, SDK or API); a catalogue the vendor says holds 100+ connectors.` },
      { k: 'Admin and data controls', w: '20%', d: `Starts at 10. Minus 1 for each element we did not find on any plan a business can buy: SSO, SCIM, audit logs, no training on customer data by default, retention controls, a compliance certification on a vendor trust, security or help page. For a tool with no business plan, we check the plans it does sell.` }
    ],
    after: [
      `These are editorial scores from documentation review, not test results, and they are specific to this list. A missing element means we did not find it in the vendor's pages, not that the product lacks it.`,
      `Four criteria follow the same rules as our [top 10 AI tools list](https://thedevedit.com/ai-tools/) (this page also spells out the $10 to $25 band and how tools without a business plan are checked). As a result, Claude, Gemini and Perplexity score the same on both pages (9.5, 9.4 and 9.2). Microsoft Copilot scores 9.5 here and 8.7 there because the scope differs: this page includes the free Copilot app and Microsoft 365 Personal, while that list scores only the Microsoft 365 Copilot work add-on, which has no free plan of its own.`,
      `The admin criterion pulls down the four tools with no business plan for the assistant: Duck.ai, Meta AI, DeepSeek and Brave Leo take places 7 to 10. Someone choosing for personal use may weigh that differently, so read the "who it's for" line, not only the number.`
    ]
  },
  table: {
    h2: 'All 10 at a glance',
    note: `Prices checked by hand on Nov 14, 2026 from each vendor's pricing page, help center or App Store listing, in USD. Entry paid plan shown; annual billing where the vendor shows it (Google does not state Gemini Enterprise's billing basis). Duck.ai's price comes from DuckDuckGo's March 2026 announcement because its help pages list none. Scores are editorial scores from documentation review (rubric above).`
  },
  filters: [
    { key: 'free', label: 'Free tier', field: 'freeTier' },
    { key: 'self', label: 'Self-hosted option', field: 'deployment', match: 'both|self' },
    { key: 'sso', label: 'Business plan with SSO', field: 'sso' }
  ],
  reviewsH2: 'The 10 tools, reviewed',
  tools: [
    {
      id: 'microsoft-copilot', name: 'Microsoft Copilot', initial: 'MC', bestFor: 'Best overall', bestForShort: 'Microsoft 365 users', score: 9.5,
      price: 'Microsoft 365 Personal $9.99/mo; Copilot Business add-on $21/user/mo (annual)', priceSort: 9.99, freeTier: true, deployment: 'Cloud', sso: true, ssoLabel: 'Yes (Entra ID sign-in)', site: 'https://copilot.com/',
      scores: [['ChatGPT jobs', 10], ['Free/entry', 10], ['Pricing clarity', 8], ['Integrations', 10], ['Admin/data', 9]],
      summary: `Microsoft Copilot's paid tiers are Microsoft 365 subscriptions rather than a standalone plan like [ChatGPT Plus](https://learn.chatgpt.com/docs/pricing), and at work Copilot Chat comes with eligible Microsoft 365 business plans. The app itself is free: [Microsoft says](https://copilot.com/) it "is free with a signed-in Microsoft account," and [signing in adds voice interactions](https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365).`,
      whoFor: `Companies on Microsoft 365, and people who already pay for Microsoft 365 Personal, Family or Premium.`,
      standout: `Copilot Chat at no extra cost for work. [Microsoft Learn](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) says Copilot Chat is "included with eligible Microsoft 365 licenses," and users can upload a file with a prompt. With an Entra ID sign-in, [enterprise data protection](https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection) applies, and prompts and responses "aren't used to train foundation models."`,
      pricingDetail: `As of November 2026, [Microsoft lists](https://www.microsoft.com/en-us/copilot/pricing/individuals) a limited free version of Copilot, then Microsoft 365 Personal at $9.99/mo or $99.99/yr and Family at $12.99/mo or $129.99/yr. Premium is $19.99/mo or $199.99/yr, and Pro is $99.99/mo (monthly only). First-period offers apply: Personal is $6.99 for the first month and Premium $13.99. On Family, Copilot in Word, Excel, PowerPoint and Outlook is for the subscription owner only. For work, the [Microsoft 365 Copilot Business add-on](https://www.microsoft.com/en-us/copilot/pricing/business) is $21 per user per month billed yearly.`,
      limits: `Researcher and Analyst, Copilot's research and data agents, are ["Not available" on Personal and Family](https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions); you need Premium or Pro. [Copilot Vision](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-vision-microsoft-365-copilot) "is only available during a voice conversation" and needs a paid Microsoft 365 plan or a work Copilot license.`,
      more: [
        `Without the Microsoft 365 Copilot add-on, Copilot Chat answers from the web and from files you upload. The add-on grounds answers in your emails, files, meetings and calendars through Microsoft Graph, and a model selector offers Auto, Quick response and Think deeper ([Microsoft Learn](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)).`,
        `Microsoft has also renamed the apps: "The Microsoft 365 Copilot Chat app is now called Microsoft Copilot Chat," and copilot.microsoft.com now redirects to copilot.com.`
      ]
    },
    {
      id: 'claude', name: 'Claude', initial: 'Cl', bestFor: 'Best standalone assistant', bestForShort: 'Standalone team assistant', score: 9.5,
      price: 'Pro $17/mo (annual); Team $20/seat/mo (annual)', priceSort: 17, freeTier: true, deployment: 'Cloud', sso: true, ssoLabel: 'Yes (Team)', site: 'https://claude.com/pricing',
      scores: [['ChatGPT jobs', 10], ['Free/entry', 8], ['Pricing clarity', 9], ['Integrations', 10], ['Admin/data', 10]],
      summary: `Anthropic publishes a price for every Claude plan, Enterprise included, while OpenAI's [pricing page](https://learn.chatgpt.com/docs/pricing) shows only "Contact sales" for ChatGPT Enterprise. Claude's free plan lets you ["Search the web, create files, and run code"](https://claude.com/pricing), and [voice mode is on every plan](https://support.claude.com/en/articles/11101966-use-voice-mode), though Anthropic still labels it "a beta feature."`,
      whoFor: `Teams of 2 to 150 people that want SSO and no model training by default without buying into Microsoft or Google; [Claude Team](https://claude.com/pricing) includes both from $20 per seat per month.`,
      standout: `Code execution on every plan. The [pricing page](https://claude.com/pricing) lists "Create and edit files with code execution" from Free up, and once it is on, you can [upload XLSX spreadsheets](https://support.claude.com/en/articles/8241126-upload-files-to-claude) alongside PDF, DOCX, CSV and JPEG, PNG, GIF or WebP images.`,
      pricingDetail: `As of November 2026: Free ($0), Pro ($17/mo billed annually or $20 monthly), Max ($100/mo), Ultra ($200/mo), Team Standard ($20/seat/mo annual or $25 monthly), Team Premium ($100/seat/mo annual or $125 monthly) and Enterprise ($20/seat/mo annual, 20-seat minimum, plus usage at API rates).`,
      limits: `[SCIM, audit logs and custom data retention are Enterprise-only](https://claude.com/pricing). On Free, Pro, Max and Ultra, model training is listed as "Opt-out", so individuals have to turn it off.`,
      more: [
        `The [Free plan](https://claude.com/pricing) allows up to 5 projects, and Claude's Research feature starts on Pro. Uploads go up to 500 MB per file and 20 files per chat ([Claude Help Center](https://support.claude.com/en/articles/8241126-upload-files-to-claude)), and voice conversations count toward your plan's usual usage limits.`,
        `Anthropic's [Privacy Center lists](https://privacy.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained) ISO 27001:2022, ISO/IEC 42001:2023 and SOC 2 Type I and Type II, and [Anthropic says](https://claude.com/resources/articles/bringing-mcp-2026-07-28-to-claude) its connectors directory lists over 950 MCP servers.`
      ]
    },
    {
      id: 'gemini', name: 'Gemini', initial: 'Ge', bestFor: 'Best low-cost upgrade', bestForShort: 'Lowest paid entry', score: 9.4,
      price: 'AI Plus $4.99/mo; Gemini Enterprise from $21/seat/mo', priceSort: 4.99, freeTier: true, deployment: 'Cloud', sso: true, ssoLabel: 'Yes (Gemini Enterprise)', site: 'https://gemini.google/us/subscriptions/?hl=en',
      scores: [['ChatGPT jobs', 10], ['Free/entry', 10], ['Pricing clarity', 7], ['Integrations', 9], ['Admin/data', 10]],
      summary: `Gemini's free plan already includes Deep Research, Canvas, image generation and Gemini Live voice chat ([Gemini plans](https://gemini.google/us/subscriptions/?hl=en)). Its cheapest paid tier, Google AI Plus, costs $4.99 a month as of November 2026, the lowest paid entry on this list and below [ChatGPT Go's $8](https://learn.chatgpt.com/docs/pricing).`,
      whoFor: `Companies on Google Workspace, and individuals who want a paid tier for under $5 a month.`,
      standout: `Gemini Live with your camera. Google describes Live as "a natural, free-flowing conversation with Gemini," and on Android you can turn on your camera or share your screen so Gemini sees what you see ([Gemini Help](https://support.google.com/gemini/answer/15274899?hl=en)).`,
      pricingDetail: `As of November 2026, [Google lists](https://gemini.google/us/subscriptions/?hl=en) Free ($0), Google AI Plus ($4.99/mo), Google AI Pro ($19.99/mo) and Google AI Ultra (from $99.99/mo), and says you can extend usage limits by purchasing AI credits. Gemini Enterprise starts at $21 per seat per month (Business edition) or $30 (Standard and Plus), with no billing term stated.`,
      limits: `Gemini Live ["isn't available in the Gemini web app"](https://support.google.com/gemini/answer/15274899?hl=en). Uploads cap total video at 5 minutes and audio at 10 minutes unless you move to Google AI Pro or Ultra, which extend them to 1 hour and 3 hours ([Gemini Help](https://support.google.com/gemini/answer/14903178?hl=en)).`,
      more: [
        `You can upload up to 10 files in one prompt, at up to 100 MB each (2 GB for video), and ask the Gemini web app to "create a chart based on your uploaded spreadsheet(s)" ([Gemini Help](https://support.google.com/gemini/answer/14903178?hl=en)).`,
        `For teams, Google sells Gemini through three offers (Google AI plans, Google Workspace and Gemini Enterprise) and states that Gemini Enterprise data "isn't used to train Google models." Workspace admins can [set Gemini chats to auto-delete](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-gemini-in-workspace-conversation-history-settings) after 90 days, about 18 months or about 3 years.`
      ]
    },
    {
      id: 'perplexity', name: 'Perplexity', initial: 'Px', bestFor: 'Best for cited research', bestForShort: 'Cited research', score: 9.2,
      price: 'Pro $20/mo or $200/yr', priceSort: 20, freeTier: true, deployment: 'Cloud', sso: true, ssoLabel: 'Yes (Enterprise Pro)', site: 'https://www.perplexity.ai/hub/pricing',
      scores: [['ChatGPT jobs', 9], ['Free/entry', 8], ['Pricing clarity', 9], ['Integrations', 10], ['Admin/data', 10]],
      summary: `Perplexity answers from the live web, as ChatGPT does with web search, and puts ["Citations in every answer"](https://www.perplexity.ai/hub/pricing), free plan included. On Pro you can "Select between AI models" for each query, and voice mode on the web and Mac is for paying subscribers.`,
      whoFor: `Analysts, product managers and sales teams who need answers they can check against the original sources.`,
      standout: `Voice mode, which [Perplexity's help center](https://www.perplexity.ai/help-center/en/articles/2026110501-how-to-use-voice-mode-on-the-web-and-mac-app) describes as "a natural, back-and-forth conversation with Perplexity while it works for you." In the Mac app, voice mode "can also start work on your own computer." It is available to Pro and Max subscribers.`,
      pricingDetail: `As of November 2026, per [Perplexity's help center](https://www.perplexity.ai/help-center/en/articles/12167980-using-the-connector-for-slack): Pro $20/mo or $200/yr, Max $200/mo or $2,000/yr, Enterprise Pro $40 per seat per month ($400/yr) and Enterprise Max $325 per seat per month ($3,250/yr). The free plan is $0.`,
      limits: `We found no current Perplexity page on spreadsheet or data analysis, the one ChatGPT job we couldn't credit. [Uploads](https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads) are capped at 40 MB per file, with a weekly allowance on Free, Pro and Max, and voice mode is "not available in mobile browsers."`,
      more: [
        `Uploads accept "plain text, code, or PDFs, as well as images, audio, and video files." Plans mix subscriptions with credits, so heavy use is harder to forecast.`,
        `For teams, [Perplexity Enterprise](https://www.perplexity.ai/enterprise) lists SSO and SCIM, audit logs and automatic file deletion, and states: "We never train our LLMs on enterprise customer's data."`
      ]
    },
    {
      id: 'grok', name: 'Grok', initial: 'Gk', bestFor: 'Best for X and web search', bestForShort: 'X and web search', score: 9.1,
      price: 'Plus $8/mo; team seats from $30/seat', priceSort: 8, freeTier: true, deployment: 'Cloud', sso: true, ssoLabel: 'Enterprise only', site: 'https://grok.com/',
      scores: [['ChatGPT jobs', 9], ['Free/entry', 10], ['Pricing clarity', 8], ['Integrations', 9], ['Admin/data', 9]],
      summary: `[Grok's App Store listing](https://apps.apple.com/us/app/grok/id6670324846) describes "direct access to X and the web," alongside ChatGPT-style "natural voice conversations," deep research and the ability to "analyze documents, photos, and links." Its newest paid lineup, The X Subscription, shares one usage pool between Grok and Cursor ([xAI docs](https://docs.x.ai/x-subscription/pricing)).`,
      whoFor: `People who follow news and markets on X, and teams that want Grok to search their Google Drive.`,
      standout: `Connectors. [xAI's docs](https://docs.x.ai/grok/connectors) say "Connectors are available to all Grok users," with built-in connectors for Gmail, Google Drive, OneDrive, Outlook, Microsoft Teams, SharePoint and Salesforce, and you can add your own MCP server as a custom connector if it is reachable over the public internet. On Grok Business and Enterprise an admin provisions connectors first, and xAI's [December 2025 Grok Business announcement](https://x.ai/news/grok-business) says "Grok respects your existing Google Drive permissions" and "Your data stays yours: no training on it, ever."`,
      pricingDetail: `As of November 2026, [The X Subscription](https://docs.x.ai/x-subscription/pricing) is Free ($0), Plus ($8/mo or $80/yr), Premium ($30/mo or $300/yr), Super ($100/mo or $1,000/yr) and Ultra ($200/mo or $2,000/yr). Team seats cost $30, $100 or $200 per seat on Premium, Super or Ultra; Plus is not available for teams. Existing SuperGrok and X Premium plans continue unless you switch.`,
      limits: `Two plan lineups are on sale at once: the [iOS app](https://apps.apple.com/us/app/grok/id6670324846) still lists SuperGrok tiers from $10 to $300 and Extra Usage Credits from $5 to $100. SSO and SCIM are Enterprise features, and ["Organizations are exclusive to the Enterprise tier"](https://docs.x.ai/grok/organization).`,
      more: [
        `xAI's [security FAQ](https://docs.x.ai/developers/faq/security) states: "We are SOC 2 Type 2 compliant." Grok Enterprise adds "Directory Sync (SCIM)," "Advanced audit and security controls" and a Vault add-on with customer-managed encryption keys ([xAI](https://x.ai/news/grok-business)).`,
        `xAI's consumer FAQ and privacy policy didn't load for our review, so we couldn't confirm a chat retention setting, and we found no documented data-analysis feature, the one ChatGPT job Grok misses on our count. Grok's App Store listing and docs now name its developer as SpaceXSI.`
      ]
    },
    {
      id: 'mistral-vibe', name: 'Mistral Vibe', initial: 'MV', bestFor: 'Best for self-hosted deployment', bestForShort: 'Self-hosted deployment', score: 8.5,
      price: 'Pro $14.99/mo; Team $24.99/user/mo', priceSort: 14.99, freeTier: true, deployment: 'Both', sso: true, ssoLabel: 'Enterprise only', site: 'https://mistral.ai/pricing/',
      scores: [['ChatGPT jobs', 9], ['Free/entry', 8], ['Pricing clarity', 7], ['Integrations', 10], ['Admin/data', 8]],
      summary: `Mistral Vibe, [formerly Le Chat](https://mistral.ai/news/vibe-agent/), can run inside your own environment: [Mistral's pricing page](https://mistral.ai/pricing/) offers Enterprise deployment "self-hosted, in your private cloud, or on-premises." It covers five of ChatGPT's six jobs on our count, and its web answers come with sources: ["Every web-sourced response comes with its references"](https://docs.mistral.ai/vibe/work/web-search-open-url).`,
      whoFor: `Companies that need an assistant inside their own environment, and teams that want to share reusable instructions across a workspace.`,
      standout: `Skills. A Skill is a set of "reusable instructions and resources" stored as a \`SKILL.md\` file. You can build one in the editor or have Work draft it from a chat, keep it private or share it with the workspace, and admins can force-enable it for everyone ([Mistral docs](https://docs.mistral.ai/vibe/work/skills)). Deep research ships as a built-in Skill.`,
      pricingDetail: `As of November 2026: Free ($0), Pro ($14.99/mo), Team ($24.99 per user per month, from 2 users) and Enterprise (contact sales) ([Mistral](https://mistral.ai/news/vibe-agent/)). Pro, Team and Enterprise can extend usage past the plan limit with pay-as-you-go credits billed at API rates ([Mistral pricing](https://mistral.ai/pricing/)). Verified students pay $5.99/mo for up to 12 months.`,
      limits: `[Voice mode](https://docs.mistral.ai/vibe/work/voice-mode) transcribes your speech "into text that you can review, edit, and send as a prompt," and the docs don't describe spoken replies, so we didn't credit voice. Mistral's help center says Vibe input and output ["are used by default to train"](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models) its models unless you opt out, and that "Enterprise customers are opted out of training by default." Its [voice-mode docs](https://docs.mistral.ai/vibe/work/voice-mode) add that on Team and Enterprise, voice messages "aren't used for model training by default."`,
      more: [
        `Vibe can ["interpret photos, diagrams, screenshots, and scanned pages"](https://docs.mistral.ai/vibe/work/files-and-canvas) on every plan, and its [code interpreter](https://docs.mistral.ai/vibe/work/code-interpreter) works through CSV, XLSX and JSON files and draws charts, on paid plans only.`,
        `The free plan lists "100+ connectors," and Vibe can "Connect to any remote MCP server of choice" ([pricing](https://mistral.ai/pricing/)). Named connectors include Gmail, Slack, Notion, Outlook, SharePoint and Linear, and admins can disable any of them for the whole organization ([Mistral docs](https://docs.mistral.ai/vibe/work/connectors)).`,
        `Enterprise adds SAML SSO and detailed usage logs, and Mistral's help center says it complies with ["SOC 2 Type II and ISO 27001/27701 frameworks"](https://help.mistral.ai/en/articles/347638-do-you-have-soc-2-or-iso-27001-certification). Mistral's [admin docs](https://docs.mistral.ai/admin/overview) list SCIM provisioning as "available in private preview," so we didn't credit it, and we found no chat retention control.`
      ]
    },
    {
      id: 'duck-ai', name: 'Duck.ai', initial: 'DA', bestFor: 'Best for private chat', bestForShort: 'Private chat', score: 8.3,
      price: 'DuckDuckGo Plus $9.99/mo', priceSort: 9.99, freeTier: true, deployment: 'Cloud', sso: false, ssoLabel: 'No', site: 'https://duck.ai/',
      scores: [['ChatGPT jobs', 9], ['Free/entry', 10], ['Pricing clarity', 10], ['Integrations', 6], ['Admin/data', 6]],
      summary: `Duck.ai is DuckDuckGo's feature for ["private conversations with 3rd-party AI chat models, anonymized by us"](https://duckduckgo.com/duckduckgo-help-pages/duckai), with free models from OpenAI (ChatGPT's maker), Anthropic and Mistral AI. It offers voice chat with spoken replies, image and PDF uploads, and a [web search tool](https://duckduckgo.com/updates), and conversations are ["not used to train chat models"](https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy) by DuckDuckGo or the model providers.`,
      whoFor: `Individuals who want ChatGPT-style chat with models from several labs, with chats saved on their own device by default and no model training on them.`,
      standout: `Anonymization. DuckDuckGo removes "Metadata that contains personal information (for example, your IP address)," and model providers agree to "Delete your prompts and responses immediately after generating a reply" ([Duck.ai privacy](https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy)). DuckDuckGo allows "limited, clearly defined exceptions," for example where required by law or to combat malicious use, and holding chats in short-term memory for up to 1 hour.`,
      pricingDetail: `Duck.ai is [free with a daily limit](https://duckduckgo.com/duckduckgo-help-pages/duckai/usage-limits). A DuckDuckGo subscription raises it: Plus is $9.99/mo or $99.99/yr and Pro $19.99/mo or $199.99/yr, per [DuckDuckGo's March 2026 announcement](https://spreadprivacy.com/pro-subscription/); the help pages we read on Nov 14, 2026 list no prices. Pro adds models such as Claude Opus 5.5 and GPT-5.6 Sol ([Duck.ai models](https://duckduckgo.com/duckduckgo-help-pages/duckai/chat-models)).`,
      limits: `["Duck.ai does not support spreadsheets"](https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/duck-ai/does-duckai-support-file-uploads), image and PDF uploads work only with some models, and PDFs are capped at 15 pages on the free plan. There is no business plan.`,
      more: [
        `Voice chat uses OpenAI as the model provider, and "Audio is not stored by DuckDuckGo or by OpenAI" ([DuckDuckGo help](https://duckduckgo.com/duckduckgo-help-pages/duckai/is-duckai-voice-chat-private)). Chats are saved locally on your device by default, and ["You can disable chat history at any time in Duck.ai settings"](https://duckduckgo.com/duckduckgo-help-pages/duckai/recent-chats). An optional Sync & Backup feature stores chats on DuckDuckGo's servers with end-to-end encryption, and DuckDuckGo says it "cannot read your chats."`,
        `The subscription is offered in the US, Canada, the EU and the UK.`
      ]
    },
    {
      id: 'meta-ai', name: 'Meta AI', initial: 'MA', bestFor: 'Best for free voice and photo help', bestForShort: 'Free voice help', score: 8.1,
      price: 'Meta One Core $7.99/mo', priceSort: 7.99, freeTier: true, deployment: 'Cloud', sso: false, ssoLabel: 'No', site: 'https://www.meta.ai/',
      scores: [['ChatGPT jobs', 10], ['Free/entry', 10], ['Pricing clarity', 9], ['Integrations', 6], ['Admin/data', 4]],
      summary: `Meta says "Meta AI will still be free for everyday use," and its paid Meta One plans add more image and video generation ([Meta](https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/)). [Its App Store listing](https://apps.apple.com/us/app/meta-ai/id1558240027) describes all six ChatGPT jobs, including voice conversations, questions about photos, uploaded "docs, PDFs, or spreadsheets," and research reports.`,
      whoFor: `Individuals using it for personal tasks, especially on a phone or with AI glasses. We found no business plan or admin controls for it.`,
      standout: `Voice conversations "with support for 13 languages," plus "real-time answers on anything you see with live AI" ([App Store listing](https://apps.apple.com/us/app/meta-ai/id1558240027)).`,
      pricingDetail: `As of November 2026, Meta AI is free. [Meta One](https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/) plans add more Meta AI image and video generation: Core is $7.99/mo and Premium $19.99/mo, and Meta says plans, pricing and availability "may vary by region, by app, and by account."`,
      limits: `Since December 16, 2025, Meta uses ["your interactions with AI at Meta to personalize the content and ads you see"](https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/). We found no SSO, admin console or no-training statement for Meta AI.`,
      more: [
        `Meta says it does not use conversations about sensitive subjects such as religion, sexual orientation, politics or health to show ads, and you can adjust ads through Ads Preferences ([Meta](https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/)). The meta.ai site and Meta's help center did not load for our review, so the features above come from the App Store listing Meta publishes.`
      ]
    },
    {
      id: 'deepseek', name: 'DeepSeek', initial: 'DS', bestFor: 'Best for free, no-subscription chat', bestForShort: 'Free, no subscription', score: 7.8,
      price: 'Free; no paid chat plan', priceSort: 0, freeTier: true, deployment: 'Cloud', sso: false, ssoLabel: 'No', site: 'https://www.deepseek.com/en/',
      scores: [['ChatGPT jobs', 8], ['Free/entry', 10], ['Pricing clarity', 10], ['Integrations', 7], ['Admin/data', 4]],
      summary: `Unlike ChatGPT, DeepSeek has no paid chat plan that we could find: the app is free, and API use is billed separately. It offers Search and DeepThink modes ([DeepSeek](https://www.deepseek.com/en/)) and photo and file uploads with "vision mode" ([App Store listing](https://apps.apple.com/us/app/deepseek-ai-assistant/id6737597349)).`,
      whoFor: `Individuals and developers who want to try DeepSeek's models at no cost, on work that involves no confidential data.`,
      standout: `Chat and API from one vendor. [DeepSeek's homepage](https://www.deepseek.com/en/) links the free chat app, an API platform and a public [API price list](https://api-docs.deepseek.com/quick_start/pricing/), and says the API "now supports web search and fetch."`,
      pricingDetail: `As of November 2026, the DeepSeek app is listed as Free in Apple's App Store, and we found no paid chat plan. API use is billed separately.`,
      limits: `DeepSeek's [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html) says "we directly collect, process and store your Personal Data in People's Republic of China," lists model training among its purposes, and keeps inputs "for as long as you have an account." It gives a right to opt out of training but describes no in-app setting for it.`,
      more: [
        `We found no voice conversation (the privacy policy lists voice input only) and no data-analysis feature, the two ChatGPT jobs we couldn't credit. There is no business plan, SSO or admin console.`,
        `DeepSeek's homepage says its V4.1 Flash model "has been updated to version V4.1-Flash-1017."`
      ]
    },
    {
      id: 'brave-leo', name: 'Brave Leo', initial: 'BL', bestFor: 'Best for in-browser help with your own model', bestForShort: 'In-browser assistant', score: 7.6,
      price: 'Leo Premium $14.99/mo or $149.99/yr', priceSort: 14.99, freeTier: true, deployment: 'Cloud (local model option)', sso: false, ssoLabel: 'No', site: 'https://brave.com/leo/',
      scores: [['ChatGPT jobs', 8], ['Free/entry', 8], ['Pricing clarity', 10], ['Integrations', 6], ['Admin/data', 6]],
      summary: `Brave Leo is the assistant built into the Brave browser, so it works on the page you're reading. It covers the chat and writing people use ChatGPT for, with current information from Brave Search, and Brave says Leo "can analyze PDFs, Google Docs & Google Sheets, and more" ([Brave](https://brave.com/leo/)).`,
      whoFor: `Brave users who want an assistant next to the page they're reading, and developers who want to point it at their own model.`,
      standout: `Bring your own model. Free and Premium users get models from Mixtral, Anthropic's Claude and Meta's Llama, and you can also connect your own local or remote model ([Brave](https://brave.com/leo/)).`,
      pricingDetail: `The free version needs no account. [Leo Premium](https://brave.com/premium/) is $14.99/mo or $149.99/yr with a 7-day free trial (as of November 2026), and adds more models and higher rate limits.`,
      limits: `Leo needs the Brave browser. Voice is voice-to-text input on iOS, and Brave's page doesn't mention image input, so we credited neither job. There is no business plan.`,
      more: [
        `Brave says Leo doesn't keep or share chats or use them for model training, stores chat history on your device, and offers temporary chats ([Brave](https://brave.com/leo/)). Premium needs an account for verification only, which Brave says is unlinkable to your Leo usage.`
      ]
    }
  ],
  also: {
    h2: 'Reviewed, but not in the top 10',
    items: [
      { name: 'HuggingChat', initial: 'HC', why: `Hugging Face's ["chat app powered by open source AI models"](https://huggingface.co/chat/), with more than 120 open models and a router that picks one per request; its page lists no features or prices, so it couldn't be scored.` },
      { name: 'Notion AI', initial: 'NA', why: `An assistant inside the Notion workspace rather than a standalone chat app; full AI starts on the [$20 per member Business plan](https://www.notion.com/pricing).` },
      { name: 'Qwen Chat', initial: 'QC', why: `[chat.qwen.ai](https://chat.qwen.ai/) showed only an app download page when we checked, with no feature list or prices.` },
      { name: 'Kimi', initial: 'Ki', why: `[kimi.com](https://www.kimi.com/) showed a Chinese-language interface (deep research, slides, scheduled tasks) and no prices, so it couldn't be scored.` },
      { name: 'Gemini Notebook', initial: 'GN', why: `Google's "Research and writing assistant", included in [Gemini's free plan](https://gemini.google/us/subscriptions/?hl=en) and covered under Gemini.` },
      { name: 'Claude Code', initial: 'CC', why: `Anthropic's coding agent, [included from Claude Pro](https://claude.com/pricing); coding tools are ranked on our [top 10 AI tools list](https://thedevedit.com/ai-tools/).` }
    ]
  },
  choose: {
    h2: 'Four questions,',
    h2Muted: 'in this order.',
    steps: [
      { title: 'Which account do you already use all day?', body: `On Microsoft 365, start with Copilot: the free app, the $9.99 Personal plan, or Copilot Chat at work. On Google, try Gemini's free plan or the $4.99 Google AI Plus tier.` },
      { title: 'Which ChatGPT job comes first?', body: `For cited research pick Perplexity, and for spreadsheets Claude (code execution on every plan) or Gemini (charts from uploads). For news on X pick Grok, and to run the assistant in your own environment, Mistral Vibe Enterprise.` },
      { title: 'Will company data go in?', body: `Pick a plan with SSO and a no-training default: Claude Team, Copilot Chat with an Entra ID sign-in, Gemini Enterprise, Perplexity Enterprise, Grok Enterprise or Mistral Vibe Enterprise.` },
      { title: 'What will 10 seats cost per month?', body: `At list prices as of November 2026: ChatGPT Business $200 (the reference), Claude Team Standard $200, Gemini Enterprise Business $210 (billing basis not stated), Microsoft 365 Copilot Business $210 on top of the Microsoft 365 plan, Mistral Vibe Team $249.90, Grok Premium team seats $300 and Perplexity Enterprise Pro $400. The ChatGPT, Claude and Microsoft figures assume annual billing.` }
    ]
  },
  faqs: [
    { q: 'What is the best free AI tool like ChatGPT?', a: `Claude and Gemini both document all six ChatGPT jobs on their free plans, within usage limits: Claude's free plan includes web search, code execution and voice mode, and Gemini's includes Deep Research, file uploads with spreadsheet charts and Gemini Live. Meta AI's App Store listing also describes all six in a free app, but we found no business controls for it.` },
    { q: 'What happened to Mistral Le Chat?', a: `Le Chat is now Mistral Vibe. [Mistral renamed it on May 28, 2026](https://mistral.ai/news/vibe-agent/) and says your plan, history and settings carry over at the same address, chat.mistral.ai. Mistral says "We will soon sunset Chat mode" and that Le Chat history stays in Work Mode, so build new workflows there.` },
    { q: 'Which AI tool like ChatGPT is best for beginners?', a: `Start with the assistant tied to an account you already have: Microsoft Copilot with a Microsoft account, or Gemini with a Google account. Both have free tiers, so you can learn the basics before paying. At work, ask IT first, because Copilot Chat may already be included in your Microsoft 365 plan.` },
    { q: 'Can AI chatbots like ChatGPT replace a search engine?', a: `For many questions they answer from the live web, but you still need to check sources. Microsoft Copilot can [retrieve information from the Bing search service](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements), and Perplexity and Mistral Vibe attach sources to web answers. Brave's own Leo page advises checking answers before relying on them, and an answer with no link should be treated as unverified.` },
    { q: 'ChatGPT or Claude?', a: `Both document all six ChatGPT jobs, and both sell business plans at $20 per seat per month billed annually. [ChatGPT's Go plan](https://learn.chatgpt.com/docs/pricing) is cheaper at $8 a month, though OpenAI says it ["may include ads"](https://chatgpt.com/pricing/). Claude's cheapest paid plan is Pro at $17 a month billed annually, and its voice mode is still in beta.` }
  ],
  cta: {
    title: 'Built an AI tool like ChatGPT?',
    body: 'Send it in. We review every submission against the same rubric. Listing is free.',
    label: 'Get your tool listed',
    href: "/submit-a-tool/"
  }
};
