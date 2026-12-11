// Single source of truth: 8 categories + every page, each tagged with exactly one category.
export const CATEGORIES = [
  { slug: 'ai', name: 'AI & LLMs', icon: 'AiAgent', desc: 'Coding assistants, agent frameworks, vector databases and the models behind them. Researched from official docs, model cards and pricing.' },
  { slug: 'dev-tools', name: 'Developer Tools', icon: 'CodeXml', desc: 'Editors, emulators, terminals and app builders. Researched from official docs, release notes and pricing.' },
  { slug: 'testing', name: 'Testing & QA', icon: 'TestFlask', desc: 'Automation, API, performance and visual testing. Researched from official docs, pricing and trust pages.' },
  { slug: 'devops', name: 'DevOps & Observability', icon: 'Gauge', desc: 'CI/CD, monitoring, APM and incident response. Researched from official docs and pricing.' },
  { slug: 'data', name: 'Data & Databases', icon: 'StackDatabase', desc: 'ETL, integration, visualization and the databases underneath. Researched from official docs, connector lists and pricing.' },
  { slug: 'security', name: 'Security', icon: 'ShieldCheck', desc: 'SIEM, endpoint, application and identity security. Researched from official docs, pricing and compliance reports.' },
  { slug: 'it-management', name: 'IT Management', icon: 'DesktopSettings', desc: 'Remote desktop, MDM, RMM and asset management for IT teams of 5 to 500.' },
  { slug: 'productivity', name: 'Productivity & Collaboration', icon: 'Notes', desc: 'Docs, wikis, project tracking and team chat. Researched from official docs, admin guides and pricing.' },
];

export const TYPES = {
  tools: { label: 'Tools', eyebrow: 'TOOLS', h1: 'All tool lists', desc: 'Every ranked list we publish, researched from official docs and pricing.' },
  reviews: { label: 'Reviews', eyebrow: 'REVIEW', h1: 'All reviews', desc: 'One page per tool: our score, pricing, what the docs show and who it suits.' },
  compare: { label: 'Compare', eyebrow: 'COMPARISON', h1: 'All comparisons', desc: 'Two tools, the same criteria, one verdict.' },
  alternatives: { label: 'Alternatives', eyebrow: 'ALTERNATIVES', h1: 'All alternatives', desc: 'Switching away from a tool? Ranked replacements, with migration notes.' },
};

const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ini = n => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map(w => w[0]).join('').slice(0, 2).replace(/^(.)$/, (m) => n.slice(0, 2));

// [category, tool list topics[], reviews [name, one-liner, rating][], alternatives [tool][], comparisons [a,b][]]
const RAW = {
  ai: [
    ['AI tools', 'AI tools like ChatGPT', 'Free AI tools', 'AI agents', 'AI automation tools', 'Agentic AI platforms', 'AI coding assistants', 'Vector databases', 'AI agent builders', 'Open source LLMs', 'AI productivity tools', 'AI governance tools'],
    [['Claude Code', 'Terminal coding agent with strong multi-file edits', 8.8], ['GitHub Copilot', 'In-editor completions and chat, widest IDE support', 8.5], ['Cursor', 'AI-first code editor built on VS Code', 8.4], ['Pinecone', 'Managed vector database for production search', 8.5], ['LangChain', 'Framework for chaining LLM calls and tools', 8.6], ['Ollama', 'Run open models locally with one command', 8.4]],
    ['LangChain', 'GitHub Copilot', 'Pinecone'],
    [['cursor', 'github-copilot'], ['chroma', 'pinecone']],
  ],
  'dev-tools': [
    ['Code editors', 'Android emulators', 'Terminal emulators', 'App development software', 'No-code app builders', 'Git clients'],
    [['VS Code', 'Free, extensible editor most teams default to', 9.1], ['Android Studio', 'Official IDE with the fastest emulator', 9.2], ['Warp', 'Modern terminal with blocks and AI commands', 9.2], ['Docker', 'Container builds and local dev environments', 9.6], ['Podman', 'Daemonless, rootless Docker-compatible containers', 9.5], ['GitHub', 'Code hosting, reviews and Actions in one place', 10.0]],
    ['Docker', 'VS Code', 'BlueStacks'],
    [['docker', 'podman'], ['jetbrains', 'vs-code']],
  ],
  testing: [
    ['Automation testing tools', 'API testing tools', 'Performance testing tools', 'Visual testing tools', 'Mobile testing tools', 'Regression testing tools', 'Testing tools for Python'],
    [['Playwright', 'Open-source browser automation from Microsoft', 9.7], ['Cypress', 'Developer-friendly front-end testing', 7.6], ['Selenium', 'The original WebDriver standard', 9.0], ['Postman', 'API design, testing and mocking', 9.6], ['Grafana k6', 'Scriptable load testing in JavaScript', 9.9], ['Katalon', 'Low-code test automation suite', 9.3]],
    ['BrowserStack', 'Cypress', 'Selenium', 'Postman'],
    [['cypress', 'playwright'], ['playwright', 'selenium'], ['jmeter', 'grafana-k6']],
  ],
  devops: [
    ['APM tools', 'Network monitoring tools', 'Incident management software', 'CI/CD tools', 'Log management tools', 'Alert management software'],
    [['Datadog', 'Full-stack observability, priced per host', 9.7], ['Grafana', 'Open dashboards over any data source', 9.9], ['PagerDuty', 'On-call scheduling and incident response', 9.4], ['New Relic', 'APM with a generous free tier', 9.1], ['GitHub Actions', 'CI/CD built into your repo', 10.0], ['Sentry', 'Error tracking with performance traces', 9.0]],
    ['Datadog', 'PagerDuty', 'Jenkins'],
    [['datadog', 'new-relic'], ['github-actions', 'gitlab-ci']],
  ],
  data: [
    ['ETL tools', 'Data integration tools', 'Data visualization tools', 'Data governance tools', 'Database software', 'Data replication software'],
    [['Fivetran', 'Managed connectors for 500+ sources', 9.4], ['dbt', 'SQL transformations with tests and docs', 9.7], ['Airbyte', 'Open-source ELT with a large connector catalog', 9.9], ['Snowflake', 'Cloud data warehouse that scales storage and compute apart', 9.6], ['PostgreSQL', 'The default open-source relational database', 9.7], ['Tableau', 'Drag-and-drop dashboards for analysts', 9.9]],
    ['Fivetran', 'Tableau', 'Snowflake'],
    [['airbyte', 'fivetran'], ['bigquery', 'snowflake']],
  ],
  security: [
    ['SIEM tools', 'Endpoint security software', 'Application security tools', 'Cloud security tools', 'Network security tools', 'DevOps security tools', 'CSPM tools', 'Penetration testing tools', 'DAST tools', 'Cyber security tools', 'Mobile security software', 'Computer security software', 'Password managers'],
    [['CrowdStrike Falcon', 'Endpoint protection with EDR and cloud console', 8.9], ['Bitwarden', 'Open source password manager for teams', 9.0], ['Nessus', 'Vulnerability scanner for networks and hosts', 8.2], ['Microsoft Sentinel', 'Cloud-native SIEM on Azure', 8.5]],
    ['CrowdStrike', 'Splunk', 'LastPass', 'Okta'],
    [['crowdstrike', 'sentinelone'], ['microsoft-sentinel', 'splunk'], ['microsoft-entra-id', 'okta'], ['burp-suite', 'owasp-zap']],
  ],
  'it-management': [
    ['Remote desktop software', 'MDM software', 'RMM software', 'Virtualization software', 'IT asset management software', 'Help desk software'],
    [['TeamViewer', 'Cross-platform remote access and support', 9.0], ['AnyDesk', 'Fast, lightweight remote desktop', 9.4], ['Jamf', 'Apple device management for business', 8.4], ['NinjaOne', 'RMM and patching for MSPs and IT teams', 9.4], ['VMware Workstation', 'Desktop virtualization for Windows and Linux', 9.5], ['Freshservice', 'ITSM help desk with asset tracking', 8.5]],
    ['TeamViewer', 'Jamf', 'ServiceNow'],
    [['anydesk', 'teamviewer'], ['jamf', 'kandji']],
  ],
  productivity: [
    ['Project management software', 'Wiki software', 'Note-taking apps', 'Team chat apps', 'Whiteboard tools', 'Documentation tools'],
    [['Notion', 'Docs, wikis and databases in one workspace', 9.6], ['Linear', 'Fast issue tracking built for software teams', 8.8], ['Jira', 'Configurable tracking for large orgs', 9.3], ['Slack', 'Team chat with the deepest integrations', 9.4], ['Confluence', 'Wiki that lives next to Jira', 9.6], ['Miro', 'Infinite whiteboard for workshops', 9.1]],
    ['Notion', 'Jira', 'Confluence'],
    [['linear', 'jira'], ['notion', 'obsidian'], ['miro', 'mural']],
  ],
};

const DATES = ['Sep 28', 'Sep 26', 'Sep 22', 'Sep 18', 'Sep 14', 'Sep 10', 'Sep 04', 'Aug 30'];
const pretty = s => s.split('-').map(w => w === 'ci' ? 'CI' : w === 'vs' ? 'VS' : w[0].toUpperCase() + w.slice(1)).join(' ').replace('Github', 'GitHub').replace('Bigquery', 'BigQuery').replace('Sentinelone', 'SentinelOne').replace('Crowdstrike', 'CrowdStrike').replace('Jetbrains', 'JetBrains').replace('Gitlab', 'GitLab').replace('New Relic', 'New Relic').replace('K6', 'k6').replace('Jmeter', 'JMeter').replace('Anydesk', 'AnyDesk').replace('Teamviewer', 'TeamViewer').replace('1password', '1Password');

// Only one post of each type has a page so far; every other post links to it.
const SAMPLE = { tools: '/automation-testing-tools/', reviews: '/playwright-review/', alternatives: '/browserstack-alternatives/' };
// Extra category hub a post also appears on (at most one), keyed by its URL. Its main category stays `cat`.
const ALSO = { '/docker-review/': ['devops'], '/docker-alternatives/': ['devops'], '/grafana-k6-review/': ['devops'], '/snyk-review/': ['dev-tools'], '/snyk-alternatives/': ['dev-tools'], '/vector-databases/': ['data'], '/pinecone-review/': ['data'] };

// URLs: every post sits at the root. Tools /{topic}/, reviews /{tool}-review/, alternatives /{tool}-alternatives/, comparisons /{a}-vs-{b}/ (alphabetical).
export const ITEMS = [];
for (const [cat, [lists, reviews, alts, comps]] of Object.entries(RAW)) {
  lists.forEach((t, i) => ITEMS.push({ type: 'tools', cat, topic: t, title:`Best ${t.replace(/^([A-Z])(?=[a-z])/, c => c.toLowerCase())}`, summary: `${7 + (i % 4)} tools ranked from official docs and pricing.`, url: `/${slug(t)}/`, date: DATES[i % 8] }));
  reviews.forEach(([n, d, r], i) => ITEMS.push({ type: 'reviews', cat, title: n, tool: n, logo: ini(n), summary: d, rating: r == null ? '' : r.toFixed(1), url: `/${slug(n)}-review/`, date: DATES[(i + 2) % 8] }));
  alts.forEach((n, i) => ITEMS.push({ type: 'alternatives', cat, title: `${n} alternatives`, tool: n, logo: ini(n), summary: '7 replacements, with migration notes.', url: `/${slug(n)}-alternatives/`, date: DATES[(i + 1) % 8] }));
  comps.forEach(([a, b], i) => { const [x, y] = [a, b].sort(); ITEMS.push({ type: 'compare', cat, title: `${pretty(x)} vs ${pretty(y)}`, summary: 'Side by side from official docs and pricing.', url: `/${x}-vs-${y}/`, date: DATES[(i + 3) % 8], la: ini(pretty(x)), lb: ini(pretty(y)) }); });
}
// Real, published articles: they link to their own page and override the placeholder summary and date.
const LIVE = {
  '/ai-tools/': { summary: '7 tools scored from official docs and pricing.', date: 'Nov 14' },
  '/ai-tools-like-chatgpt/': { summary: '7 assistants scored from official docs and pricing.', date: 'Nov 14' },
  '/free-ai-tools/': { summary: '7 free plans scored on what you get without paying.', date: 'Nov 14' },
  '/ai-agents/': { summary: '7 work agents scored from official docs and pricing.', date: 'Nov 15' },
  '/ai-automation-tools/': { summary: '7 workflow platforms scored on AI steps, run controls and pricing.', date: 'Nov 15' },
  '/agentic-ai-platforms/': { summary: '7 platforms for building agents, scored from official docs.', date: 'Nov 15' },
  '/ai-governance-tools/': { summary: '7 governance platforms scored from official docs.', date: 'Nov 15' },
  '/vector-databases/': { summary: '7 vector databases scored from official docs and pricing.', date: 'Nov 15' },
  '/ai-coding-assistants/': { summary: '7 coding assistants scored from official docs and pricing.', date: 'Nov 15' },
  '/open-source-llms/': { summary: '7 open-weight model families scored from model cards.', date: 'Nov 15' },
  '/ai-productivity-tools/': { summary: '7 AI productivity tools scored from official docs and pricing.', date: 'Nov 15' },
  '/claude-code-review/': { summary: 'Claude Code reviewed from official docs and pricing.', date: 'Nov 15' },
  '/github-copilot-review/': { summary: 'GitHub Copilot reviewed from official docs and pricing.', date: 'Nov 15' },
  '/cursor-review/': { summary: 'Cursor reviewed from official docs and pricing.', date: 'Nov 15' },
  '/pinecone-review/': { summary: 'Pinecone reviewed from official docs and pricing.', date: 'Nov 15' },
  '/langchain-review/': { summary: 'LangChain reviewed from official docs and pricing.', date: 'Nov 15' },
  '/ollama-review/': { summary: 'Ollama reviewed from official docs and pricing.', date: 'Nov 15' },
  '/langchain-alternatives/': { summary: '7 LangChain alternatives scored from official docs.', date: 'Nov 15' },
  '/github-copilot-alternatives/': { summary: '7 GitHub Copilot alternatives scored from official docs.', date: 'Nov 15' },
  '/pinecone-alternatives/': { summary: '7 Pinecone alternatives scored from official docs.', date: 'Nov 15' },
  '/cursor-vs-github-copilot/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/chroma-vs-pinecone/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/cypress-vs-playwright/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  // Placeholder comparisons: live pages in the Duel layout, content coming soon.
  '/docker-vs-podman/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/jetbrains-vs-vs-code/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/playwright-vs-selenium/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/grafana-k6-vs-jmeter/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/datadog-vs-new-relic/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/github-actions-vs-gitlab-ci/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/airbyte-vs-fivetran/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/bigquery-vs-snowflake/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/anydesk-vs-teamviewer/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/jamf-vs-kandji/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/jira-vs-linear/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/notion-vs-obsidian/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/miro-vs-mural/': { summary: 'Side by side from official docs and pricing.', date: 'Dec 05' },
  '/siem-tools/': { summary: '7 SIEM tools scored from official docs and pricing.', date: 'Nov 15' },
  '/endpoint-security-software/': { summary: '7 endpoint security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/application-security-tools/': { summary: '7 application security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/cloud-security-tools/': { summary: '7 cloud security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/network-security-tools/': { summary: '7 network security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/devops-security-tools/': { summary: '7 DevOps security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/cspm-tools/': { summary: '7 CSPM tools scored from official docs and pricing.', date: 'Nov 15' },
  '/penetration-testing-tools/': { summary: '7 penetration testing tools scored from official docs and pricing.', date: 'Nov 15' },
  '/dast-tools/': { summary: '7 DAST tools scored from official docs and pricing.', date: 'Nov 15' },
  '/mobile-security-software/': { summary: '7 mobile security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/computer-security-software/': { summary: '7 computer security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/cyber-security-tools/': { summary: '7 cyber security tools scored from official docs and pricing.', date: 'Nov 15' },
  '/crowdstrike-falcon-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/bitwarden-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/nessus-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/microsoft-sentinel-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/vs-code-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/postgresql-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/jamf-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Nov 15' },
  '/playwright-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 05' },
  '/automation-testing-tools/': { summary: '7 tools ranked from official docs and pricing.', date: 'Dec 05' },
  // Placeholder reviews: live pages in the Split layout, content coming soon. No score until the review is written.
  '/android-studio-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/warp-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/docker-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/podman-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/github-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/cypress-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/selenium-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/postman-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/grafana-k6-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/katalon-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/datadog-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/grafana-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/pagerduty-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/new-relic-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/github-actions-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/sentry-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/fivetran-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/dbt-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/airbyte-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/snowflake-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/tableau-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/teamviewer-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/anydesk-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/ninjaone-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/vmware-workstation-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/freshservice-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/notion-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/linear-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/jira-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/slack-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/confluence-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/miro-review/': { summary: 'Reviewed from official docs and pricing.', date: 'Dec 07' },
  '/crowdstrike-vs-sentinelone/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/microsoft-sentinel-vs-splunk/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/microsoft-entra-id-vs-okta/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/burp-suite-vs-owasp-zap/': { summary: 'Side by side from official docs and pricing.', date: 'Nov 15' },
  '/crowdstrike-alternatives/': { summary: 'Alternatives scored from official docs and pricing.', date: 'Nov 15' },
  '/splunk-alternatives/': { summary: 'Alternatives scored from official docs and pricing.', date: 'Nov 15' },
  '/lastpass-alternatives/': { summary: 'Alternatives scored from official docs and pricing.', date: 'Nov 15' },
  '/okta-alternatives/': { summary: 'Alternatives scored from official docs and pricing.', date: 'Nov 15' },
  '/browserstack-alternatives/': { summary: '7 BrowserStack alternatives scored from official docs.', date: 'Dec 5' },
  // Placeholder tools lists: live pages in the Cards layout, content coming soon. No picks until the list is written.
  '/ai-agent-builders/': { summary: '7 AI agent builders ranked from official docs and pricing.', date: 'Dec 05' },
  '/code-editors/': { summary: '7 code editors ranked from official docs and pricing.', date: 'Dec 05' },
  '/android-emulators/': { summary: '7 Android emulators ranked from official docs and pricing.', date: 'Dec 05' },
  '/terminal-emulators/': { summary: '7 terminal emulators ranked from official docs and pricing.', date: 'Dec 05' },
  '/app-development-software/': { summary: '7 app development tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/no-code-app-builders/': { summary: '7 no-code app builders ranked from official docs and pricing.', date: 'Dec 05' },
  '/git-clients/': { summary: '7 Git clients ranked from official docs and pricing.', date: 'Dec 05' },
  '/api-testing-tools/': { summary: '7 API testing tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/performance-testing-tools/': { summary: '7 performance testing tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/visual-testing-tools/': { summary: '7 visual testing tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/mobile-testing-tools/': { summary: '7 mobile testing tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/regression-testing-tools/': { summary: '7 regression testing tools ranked from official docs and pricing.', date: 'Dec 05' },
  '/testing-tools-for-python/': { summary: '7 Python testing tools ranked from official docs.', date: 'Dec 05' },
  '/apm-tools/': { summary: '7 APM tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/network-monitoring-tools/': { summary: '7 network monitoring tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/incident-management-software/': { summary: '7 incident management tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/ci-cd-tools/': { summary: '7 CI/CD tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/log-management-tools/': { summary: '7 log management tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/alert-management-software/': { summary: '7 alert management tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/etl-tools/': { summary: '7 ETL tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/data-integration-tools/': { summary: '7 data integration tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/data-visualization-tools/': { summary: '7 data visualization tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/data-governance-tools/': { summary: '7 data governance tools ranked from official docs and pricing.', date: 'Dec 07' },
  '/database-software/': { summary: '7 database engines ranked from official docs and pricing.', date: 'Dec 08' },
  '/data-replication-software/': { summary: '7 data replication tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/password-managers/': { summary: '7 password managers ranked from official docs and pricing.', date: 'Dec 05' },
  '/remote-desktop-software/': { summary: '7 remote desktop tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/mdm-software/': { summary: '7 MDM tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/rmm-software/': { summary: '7 RMM tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/virtualization-software/': { summary: '7 virtualization tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/it-asset-management-software/': { summary: '7 IT asset management tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/help-desk-software/': { summary: '7 help desk tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/project-management-software/': { summary: '7 project management tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/wiki-software/': { summary: '7 wiki tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/note-taking-apps/': { summary: '7 note-taking apps ranked from official docs and pricing.', date: 'Dec 08' },
  '/team-chat-apps/': { summary: '7 team chat apps ranked from official docs and pricing.', date: 'Dec 08' },
  '/whiteboard-tools/': { summary: '7 online whiteboard tools ranked from official docs and pricing.', date: 'Dec 08' },
  '/documentation-tools/': { summary: '7 documentation tools ranked from official docs and pricing.', date: 'Dec 08' },
  // Placeholder alternatives: live pages in the Switch layout, content coming soon.
  '/docker-alternatives/': { summary: '4 Docker alternatives ranked from official docs.', date: 'Dec 06' },
  '/vs-code-alternatives/': { summary: '7 VS Code alternatives ranked from official docs.', date: 'Dec 05' },
  '/bluestacks-alternatives/': { summary: '6 BlueStacks alternatives ranked from official docs.', date: 'Dec 06' },
  '/cypress-alternatives/': { summary: '7 Cypress alternatives ranked from official docs.', date: 'Dec 05' },
  '/selenium-alternatives/': { summary: '7 Selenium alternatives ranked from official docs.', date: 'Dec 05' },
  '/postman-alternatives/': { summary: '7 Postman alternatives ranked from official docs.', date: 'Dec 06' },
  '/datadog-alternatives/': { summary: '7 Datadog alternatives ranked from official docs.', date: 'Dec 06' },
  '/pagerduty-alternatives/': { summary: '7 PagerDuty alternatives ranked from official docs.', date: 'Dec 07' },
  '/jenkins-alternatives/': { summary: '7 Jenkins alternatives ranked from official docs.', date: 'Dec 07' },
  '/fivetran-alternatives/': { summary: '7 Fivetran alternatives ranked from official docs.', date: 'Dec 06' },
  '/tableau-alternatives/': { summary: '7 Tableau alternatives ranked from official docs.', date: 'Dec 06' },
  '/snowflake-alternatives/': { summary: '7 Snowflake alternatives ranked from official docs.', date: 'Dec 07' },
  '/teamviewer-alternatives/': { summary: '6 TeamViewer alternatives ranked from official docs.', date: 'Dec 07' },
  '/jamf-alternatives/': { summary: '7 Jamf alternatives ranked from official docs.', date: 'Dec 06' },
  '/servicenow-alternatives/': { summary: '7 ServiceNow alternatives ranked from official docs.', date: 'Dec 06' },
  '/notion-alternatives/': { summary: '7 Notion alternatives ranked from official docs.', date: 'Dec 06' },
  '/jira-alternatives/': { summary: '7 Jira alternatives ranked from official docs.', date: 'Dec 06' },
  '/confluence-alternatives/': { summary: '7 Confluence alternatives ranked from official docs.', date: 'Dec 06' },
};
ITEMS.forEach(i => { i.href = LIVE[i.url] ? i.url : (SAMPLE[i.type] || '#'); if (LIVE[i.url]) Object.assign(i, LIVE[i.url], { live: true, pub: Object.keys(LIVE).indexOf(i.url) }); if (ALSO[i.url]) i.also = ALSO[i.url]; });

// Tool logos in /logos/. Tools without one fall back to initials.
export const LOGOS = {
  'Apple Notes': '/logos/apple.svg', 'Applitools': '/logos/applitools-eyes.png', 'Arthur': '/logos/arthur.png', 'Asana': '/logos/asana.svg', 'CircleCI': '/logos/circleci.svg', 'Collibra': '/logos/collibra.png', 'Docusaurus': '/logos/docusaurus.svg', 'Dynatrace': '/logos/dynatrace.svg', 'Elastic': '/logos/elastic.svg', 'Elastic Security': '/logos/elastic.svg', 'Espresso': '/logos/android.svg', 'Fork': '/logos/fork.png', 'GitHub Desktop': '/logos/github.svg', 'GitKraken': '/logos/gitkraken.svg', 'Glide': '/logos/glide.svg', 'Grafana Loki': '/logos/grafana.svg', 'IntelliJ IDEA': '/logos/intellijidea.svg', 'Invicti': '/logos/invicti.png', 'Llama': '/logos/meta.svg', 'Lookout': '/logos/lookout.png', 'Microsoft Entra Id': '/logos/microsoft.png', 'Mistral': '/logos/mistral-ai.svg', 'MongoDB': '/logos/mongodb.svg', 'MySQL': '/logos/mysql.svg', 'N-able': '/logos/n-able-n-sight.png', 'Notion AI': '/logos/notion.svg', 'Opsgenie': '/logos/opsgenie.svg', 'PRTG': '/logos/paessler-prtg.png', 'Power BI': '/logos/microsoft.png', 'Proxmox': '/logos/proxmox.svg', 'Qlik Replicate': '/logos/qlik.svg', 'Qwen': '/logos/qwen.svg', 'React Native': '/logos/react.svg', 'Retool': '/logos/retool.svg', 'Snyk': '/logos/snyk.svg', 'Trivy': '/logos/trivy.svg', 'VirtualBox': '/logos/virtualbox.svg', 'WezTerm': '/logos/wezterm.svg', 'XCUITest': '/logos/xcode.svg', 'incident.io': '/logos/incident-io.png', SmartGit: '/logos/smartgit.png', Whimsical: '/logos/whimsical.png', 'Omnissa Workspace ONE UEM': '/logos/omnissa.png', // added 2026-12-11
  Playwright: '/logos/playwright.svg', 'Claude Code': '/logos/claude.svg', Claude: '/logos/claude.svg', PostgreSQL: '/logos/postgresql.svg', 'VS Code': '/logos/vscode.svg',
  Cursor: '/logos/cursor.svg', 'GitHub Copilot': '/logos/github-copilot.svg', Docker: '/logos/docker.svg', Podman: '/logos/podman.svg', Cypress: '/logos/cypress.svg',
  Datadog: '/logos/datadog.svg', 'New Relic': '/logos/new-relic.svg', Airbyte: '/logos/airbyte.svg', '1Password': '/logos/1password.svg', Bitwarden: '/logos/bitwarden.svg',
  CrowdStrike: '/logos/crowdstrike-icon.svg', 'CrowdStrike Falcon': '/logos/crowdstrike-icon.svg', 'CrowdStrike Falcon Next-Gen SIEM': '/logos/crowdstrike-icon.svg','Microsoft Defender': '/logos/microsoft-defender.svg',
  'Microsoft Defender for Business': '/logos/microsoft-defender.svg', SentinelOne: '/logos/sentinelone-icon.svg', 'SentinelOne Singularity': '/logos/sentinelone-icon.svg',
  'Sophos Endpoint': '/logos/sophos.svg', 'ESET PROTECT': '/logos/eset.svg', Wazuh: '/logos/wazuh.svg', 'Bitdefender GravityZone': '/logos/bitdefender.svg',
  Alacritty: '/logos/alacritty.svg', 'Amazon Bedrock AgentCore': '/logos/amazonwebservices.svg', 'Amazon Inspector': '/logos/amazonwebservices.svg',
  'Android Studio': '/logos/android-studio.svg', AnyDesk: '/logos/anydesk.svg', 'Apache JMeter': '/logos/apache-jmeter.svg', authentik: '/logos/authentik.svg',
  'AWS Device Farm': '/logos/amazonwebservices.svg', 'AWS Security Hub': '/logos/amazonwebservices.svg', 'Azure App Testing (Playwright Workspaces)': '/logos/azure.svg',
  BigQuery: '/logos/google-bigquery.svg', BrowserStack: '/logos/browserstack.svg', 'Burp Suite': '/logos/burp-suite.svg', 'Checkmarx One': '/logos/checkmarx.svg',
  'Claude Cowork': '/logos/claude.svg', ClickUp: '/logos/clickup.svg', Cline: '/logos/cline.svg', CockroachDB: '/logos/cockroach-labs.svg',
  Confluence: '/logos/confluence.svg', CrewAI: '/logos/crewai.svg', 'CrowdStrike Falcon Cloud Security': '/logos/crowdstrike-icon.svg',
  'CrowdStrike Falcon for Mobile': '/logos/crowdstrike-icon.svg', Dashlane: '/logos/dashlane.svg', 'Datadog Cloud Security': '/logos/datadog.svg',
  'Datadog Cloud SIEM': '/logos/datadog.svg', 'DeepSeek-V3.1': '/logos/deepseek.svg', 'Docker Scout': '/logos/docker.svg', 'Duck.ai': '/logos/duckduckgo.svg',
  Enpass: '/logos/enpass.svg', FortiSIEM: '/logos/fortinet.svg', FusionAuth: '/logos/fusionauth.svg', Gemini: '/logos/google-gemini.svg',
  'Gemini Enterprise Agent Platform': '/logos/google-gemini.svg', 'Gemma 3': '/logos/google.svg', Ghostty: '/logos/ghostty.svg', GitHub: '/logos/github.svg',
  'GitHub Actions': '/logos/github-actions.svg', GitLab: '/logos/gitlab.svg', 'GitLab CI': '/logos/gitlab.svg', 'GitLab CI/CD': '/logos/gitlab.svg',
  'GNU Emacs': '/logos/gnu-emacs.svg', 'Google ADK': '/logos/google.svg', 'Google Antigravity': '/logos/antigravity.svg',
  'Google Cloud Identity': '/logos/google-cloud.svg', 'Google Security Command Center': '/logos/google-cloud.svg', 'Google Security Operations': '/logos/google-cloud.svg',
  Grafana: '/logos/grafana.svg', 'Grafana k6': '/logos/k6.svg', Graylog: '/logos/graylog.svg', Haystack: '/logos/haystack.svg', 'Hugging Face': '/logos/hugging-face.svg',
  iTerm2: '/logos/iterm2.svg', Jenkins: '/logos/jenkins.svg', JetBrains: '/logos/jetbrains.svg', JFrog: '/logos/jfrog.svg', Jira: '/logos/jira.svg',
  JMeter: '/logos/apache-jmeter.svg', KeePassXC: '/logos/keepassxc.svg', Keeper: '/logos/keeper.svg', kitty: '/logos/kitty.svg', LangChain: '/logos/langchain.svg',
  LastPass: '/logos/lastpass.svg', Linear: '/logos/linear.svg', 'Llama 4': '/logos/meta.svg', 'LM Studio': '/logos/lm-studio.svg', Make: '/logos/make.svg',
  Metasploit: '/logos/metasploit.svg', 'Microsoft Defender for Cloud': '/logos/microsoft-defender.svg', 'Microsoft Defender for Endpoint': '/logos/microsoft-defender.svg',
  'Microsoft SQL Server': '/logos/microsoft-sql-server.svg', Miro: '/logos/miro.svg', 'Mistral Small 3.2': '/logos/mistral-ai.svg',
  'Mistral Vibe': '/logos/mistral-ai.svg', Mural: '/logos/mural.svg', n8n: '/logos/n8n.svg', Neovim: '/logos/neovim.svg', Notion: '/logos/notion.svg',
  'Notion Custom Agents': '/logos/notion.svg', Obsidian: '/logos/obsidian.svg', Okta: '/logos/okta.svg', Ollama: '/logos/ollama.svg', 'OpenAI Codex': '/logos/codex.svg',
  OPNsense: '/logos/opnsense.svg', 'OWASP ZAP': '/logos/zap.svg', PagerDuty: '/logos/pagerduty.svg', Passbolt: '/logos/passbolt.svg', Perplexity: '/logos/perplexity.svg',
  'Perplexity Computer': '/logos/perplexity.svg', pfSense: '/logos/pfsense.svg', Postman: '/logos/postman.svg', Puppeteer: '/logos/puppeteer.svg',
  'Pydantic AI': '/logos/pydantic.svg', Qdrant: '/logos/qdrant.svg', 'Qualys VMDR': '/logos/qualys.svg', Qwen3: '/logos/qwen.svg', 'Sauce Labs': '/logos/sauce-labs.svg',
  Selenium: '/logos/selenium.svg', Sentry: '/logos/sentry.svg', Slack: '/logos/slack.svg', Snowflake: '/logos/snowflake.svg', Sophos: '/logos/sophos.svg',
  'Sophos Mobile': '/logos/sophos.svg', Splunk: '/logos/splunk.svg', 'Splunk Enterprise Security': '/logos/splunk.svg', SQLite: '/logos/sqlite.svg',
  StackHawk: '/logos/stackhawk.svg', 'Sublime Text': '/logos/sublime-text.svg', Supabase: '/logos/supabase.svg', Tailscale: '/logos/tailscale.svg',
  TeamViewer: '/logos/teamviewer.svg', TestCafe: '/logos/testcafe.svg', ThreatDown: '/logos/malwarebytes.svg', Todoist: '/logos/todoist.svg', UiPath: '/logos/uipath.svg',
  'Upstash Vector': '/logos/upstash.svg', Vim: '/logos/vim.svg', vLLM: '/logos/vllm.svg', 'VMware Workstation': '/logos/vmware.svg', Warp: '/logos/warp.svg',
  ZAP: '/logos/zap.svg', Zapier: '/logos/zapier.svg', 'Zapier Agents': '/logos/zapier.svg', Zed: '/logos/zed.svg', 'Zilliz Cloud (Milvus)': '/logos/milvus.svg',
  Activepieces: '/logos/activepieces.svg', Addigy: '/logos/addigy.png', 'Android Emulator': '/logos/android-emulator.svg', Appetize: '/logos/appetize.svg',
  'Automation Anywhere': '/logos/automation-anywhere.png', 'Beagle Security': '/logos/beagle-security.png', BlueStacks: '/logos/bluestacks.png',
  Blumira: '/logos/blumira.svg', Caido: '/logos/caido.png', ChatGPT: '/logos/chatgpt.svg', 'ChatGPT Work': '/logos/chatgpt.svg',
  'Check Point Harmony Mobile': '/logos/check-point.png', Chroma: '/logos/chroma.png', 'Credo AI': '/logos/credo-ai.png', dbt: '/logos/dbt.png',
  DeepSource: '/logos/deepsource.svg', Detectify: '/logos/detectify.png', Doppler: '/logos/doppler.svg', Fathom: '/logos/fathom.png', Fivetran: '/logos/fivetran.png',
  Freshservice: '/logos/freshservice.png', Genymotion: '/logos/genymotion.png', 'Ghost Inspector': '/logos/ghost-inspector.png', GitGuardian: '/logos/gitguardian.png',
  'gpt-oss': '/logos/openai.svg', 'Greenbone OpenVAS': '/logos/greenbone.png', Grok: '/logos/grok.png', 'Grok Build': '/logos/grok.png', 'Grok Build (formerly Cursor)': '/logos/grok.png', HeadSpin: '/logos/headspin.png',
  'Holistic AI': '/logos/holistic-ai.png', Huntress: '/logos/huntress.png', Infisical: '/logos/infisical.png', 'Ivanti Mobile Threat Defense': '/logos/ivanti.png',
  Jamf: '/logos/jamf.png', 'Jamf for Mobile': '/logos/jamf.png', Kandji: '/logos/kandji.svg', Katalon: '/logos/katalon.svg', 'Katalon Studio': '/logos/katalon.svg',
  'Katalon TestCloud': '/logos/katalon.svg', Kiro: '/logos/kiro.svg', Kobiton: '/logos/kobiton.png', 'llama.cpp': '/logos/llama-cpp.jpg',
  LlamaIndex: '/logos/llamaindex.svg', Manus: '/logos/manus.svg', Mastra: '/logos/mastra.png', MEmu: '/logos/memu.png', 'Mend.io': '/logos/mend-io.png',
  'Microsoft 365 Copilot': '/logos/microsoft-copilot.png', 'Microsoft Agent Framework': '/logos/microsoft.png', 'Microsoft Copilot': '/logos/microsoft-copilot.png',
  'Microsoft Copilot Cowork': '/logos/microsoft-copilot.png', 'Microsoft Copilot Studio': '/logos/microsoft-copilot.png', 'Microsoft Entra ID': '/logos/microsoft.png',
  'Microsoft Foundry': '/logos/microsoft.png', 'Microsoft Intune': '/logos/microsoft.png', 'Microsoft Power Automate': '/logos/microsoft.png',
  'Microsoft Purview': '/logos/microsoft.png', 'Microsoft Sentinel': '/logos/microsoft.png', Mosyle: '/logos/mosyle.png', Motion: '/logos/motion.svg',
  'MuMu Player': '/logos/mumu-player.png', Nessus: '/logos/tenable.svg', NetBird: '/logos/netbird.png', Nightwatch: '/logos/nightwatch.png',
  NinjaOne: '/logos/ninjaone.png', Nmap: '/logos/nmap.png', Nova: '/logos/nova.png', OneLogin: '/logos/onelogin.png', 'OneTrust AI Governance': '/logos/onetrust.png',
  'OpenAI Agents SDK': '/logos/openai.svg', 'Optro AI Governance': '/logos/optro.png', 'Otter.ai': '/logos/otter-ai.png',
  'Pentest-Tools.com': '/logos/pentest-tools-com.svg', 'Phi-4': '/logos/microsoft.png', Pinecone: '/logos/pinecone.png', 'Ping Identity': '/logos/ping-identity.png',
  Powerpipe: '/logos/powerpipe.png', ProjectDiscovery: '/logos/projectdiscovery.svg', Prowler: '/logos/prowler.jpg', 'Rapid7 InsightAppSec': '/logos/rapid7.png',
  'Rapid7 InsightIDR': '/logos/rapid7.png', 'Rapid7 InsightVM': '/logos/rapid7.png', 'Reclaim.ai': '/logos/reclaim-ai.png', Rio: '/logos/rio.png',
  RoboForm: '/logos/roboform.svg', Saidot: '/logos/saidot.png', SeleniumBase: '/logos/seleniumbase.png', ServiceNow: '/logos/servicenow.png',
  'Sysdig Secure': '/logos/sysdig-secure.png', Tableau: '/logos/tableau.png', 'Tenable Nessus': '/logos/tenable.svg', 'Tenable Web App Scanning': '/logos/tenable.svg',
  TestingBot: '/logos/testingbot.png', Trustible: '/logos/trustible.svg', turbopuffer: '/logos/turbopuffer.png', Twingate: '/logos/twingate.png',
  Upwind: '/logos/upwind.png', Weaviate: '/logos/weaviate.png', 'Windows Terminal': '/logos/microsoft.png', Zimperium: '/logos/zimperium.svg',
  Zitadel: '/logos/zitadel.svg', Zscaler: '/logos/zscaler.png',
  Botpress: '/logos/botpress.png', Dify: '/logos/dify.svg', Gumloop: '/logos/gumloop.jpg', StackAI: '/logos/stackai.svg', Voiceflow: '/logos/voiceflow.png',
  'Apache NetBeans': '/logos/apachenetbeanside.svg', 'Robot Framework Browser': '/logos/robotframework.svg',
  LDPlayer: '/logos/ldplayer.png', 'Theia IDE': '/logos/theia-ide.svg', 'Visual Studio': '/logos/microsoft.png',
  '.NET MAUI': '/logos/net.svg', Action1: '/logos/action1.png', Adalo: '/logos/adalo.png', AFFiNE: '/logos/affine.svg', Alation: '/logos/alation.svg',
  AlertOps: '/logos/alertops.png', 'All Quiet': '/logos/all-quiet.svg', 'Amazon CloudWatch': '/logos/amazonwebservices.svg',
  'Amazon DataZone': '/logos/amazonwebservices.svg', 'Amazon Redshift': '/logos/amazonwebservices.svg', 'Apache CouchDB': '/logos/apache-couchdb.svg',
  Apidog: '/logos/apidog.png', AppFlowy: '/logos/appflowy.png', Appium: '/logos/appium.svg', 'Applitools Eyes': '/logos/applitools-eyes.png',
  Archbee: '/logos/archbee.png', Argos: '/logos/argos.png', Artie: '/logos/artie.svg', Artillery: '/logos/artillery.png', Atlan: '/logos/atlan.svg',
  Auvik: '/logos/auvik.png', 'Avalonia UI': '/logos/avaloniaui.svg', 'AWS CodePipeline': '/logos/amazonwebservices.svg',
  'AWS Database Migration Service': '/logos/amazonwebservices.svg', 'AWS Glue': '/logos/amazonwebservices.svg', 'AWS Quick Sight': '/logos/amazonwebservices.svg',
  Axiom: '/logos/axiom.png', 'Azure Boards': '/logos/azure.svg', 'Azure Data Factory': '/logos/azuredatafactory.svg', 'Azure Load Testing': '/logos/azure.svg',
  'Azure Monitor': '/logos/azure.svg', 'Azure Pipelines': '/logos/azuredevops.svg', 'Azure Repos': '/logos/azuredevops.svg', 'Better Stack': '/logos/better-stack.svg',
  Bitbucket: '/logos/bitbucket.svg', 'Bitbucket Pipelines': '/logos/bitbucket.svg', 'BMC Helix ITSM': '/logos/bmc-helix-itsm.png', BookStack: '/logos/bookstack.svg',
  Boomi: '/logos/boomi.png', Bruno: '/logos/bruno.svg', Bubble: '/logos/bubble.png', Budibase: '/logos/budibase.svg', Capacities: '/logos/capacities.png',
  Checkmk: '/logos/checkmk.svg', Chromatic: '/logos/chromatic.svg', 'Chrome Remote Desktop': '/logos/chrome-remote-desktop.png',
  'Cloud Data Fusion': '/logos/google-cloud.svg', Coalesce: '/logos/coalesce.png', Coralogix: '/logos/coralogix.svg', Craft: '/logos/craft.png',
  'Data Studio': '/logos/looker.svg', 'Datadog Incident Response': '/logos/datadog.svg', 'Datadog Network Device Monitoring': '/logos/datadog.svg',
  'Datadog On-Call': '/logos/datadog.svg', Dataform: '/logos/google-cloud.svg', DataHub: '/logos/datahub.svg', Datastream: '/logos/google-cloud.svg',
  'Datto RMM': '/logos/datto-rmm.svg', Discord: '/logos/discord.svg', dltHub: '/logos/dlthub.svg', Docmost: '/logos/docmost.png', Docsie: '/logos/docsie.png',
  Domotz: '/logos/domotz.png', 'Dremio Cloud': '/logos/dremio-cloud.png', Estuary: '/logos/estuary.png', Excalidraw: '/logos/excalidraw.svg',
  'Fabric Data Warehouse': '/logos/microsoft.png', FigJam: '/logos/figjam.svg', Finch: '/logos/finch.png', Fleet: '/logos/fleet.png', Flutter: '/logos/flutter.svg',
  'FlutterFlow Studio': '/logos/flutterflow-studio.png', Gatling: '/logos/gatling.svg', 'Genymotion Desktop': '/logos/genymotion.png', GitBook: '/logos/gitbook.svg',
  GitButler: '/logos/gitbutler.svg', 'GitKraken Desktop': '/logos/gitkraken.svg', GLPI: '/logos/glpi.png', 'Google Chat': '/logos/google-chat.svg',
  'Google Cloud Build': '/logos/google-cloud.svg', 'Google Keep': '/logos/google-keep.svg', 'Google Play Games on PC': '/logos/google-play.svg',
  'Grafana Cloud': '/logos/grafana.svg', 'Grafana Cloud IRM': '/logos/grafana.svg', groundcover: '/logos/groundcover.svg', HaloITSM: '/logos/haloitsm.png',
  Happo: '/logos/happo.svg', 'HappyFox Service Desk': '/logos/happyfox-service-desk.png', 'Harness CI': '/logos/harness-ci.png', HelpDocs: '/logos/helpdocs.svg',
  HelpWire: '/logos/helpwire.png', 'Hexnode UEM': '/logos/hexnode-uem.png', Hightouch: '/logos/hightouch.png', Holistics: '/logos/holistics.png',
  Honeycomb: '/logos/honeycomb.png', Hoppscotch: '/logos/hoppscotch.svg', Hypothesis: '/logos/hypothesis.svg', ilert: '/logos/ilert.png', Incus: '/logos/incus.png',
  Informatica: '/logos/informatica.png', 'Informatica Cloud Data Integration': '/logos/informatica-cloud-data-integration.png', Insomnia: '/logos/insomnia.svg',
  Ionic: '/logos/ionic.svg', 'Iru (formerly Kandji)': '/logos/kandji.svg', 'ISL Online': '/logos/isl-online.png', 'Ivanti ITSM': '/logos/ivanti-itsm.png',
  'Jira Service Management': '/logos/jira.svg', 'Jotform Apps': '/logos/jotform-apps.png', 'Jump Desktop': '/logos/jump-desktop.png', Keboola: '/logos/keboola.svg',
  'Knowledge Catalog': '/logos/google-cloud.svg', Level: '/logos/level.svg', Locust: '/logos/locust.svg', LogicMonitor: '/logos/logicmonitor.png',
  'LogMeIn Resolve': '/logos/logmein-resolve.png', Looker: '/logos/looker.svg', LXC: '/logos/lxc.png', Maestro: '/logos/maestro.svg',
  'MariaDB Server': '/logos/mariadb.svg', Matillion: '/logos/matillion.svg', Mattermost: '/logos/mattermost.svg', 'MEmu Play': '/logos/memu.png',
  Metabase: '/logos/metabase.svg', 'Microsoft Fabric': '/logos/microsoft.png', 'Microsoft Hyper-V': '/logos/microsoft.png', 'Microsoft OneNote': '/logos/microsoft.png',
  'Microsoft Power Apps': '/logos/microsoft.png', 'Microsoft Power BI': '/logos/microsoft.png', 'Microsoft Teams': '/logos/microsoft.png',
  Middleware: '/logos/middleware.png', Mintlify: '/logos/mintlify.svg', MotherDuck: '/logos/motherduck.png', Multipass: '/logos/multipass.png',
  'N-able N-sight': '/logos/n-able-n-sight.png', NBomber: '/logos/nbomber.png', Nuclino: '/logos/nuclino.svg', OctoPerf: '/logos/octoperf.png',
  OneUptime: '/logos/oneuptime.svg', OpenMetadata: '/logos/openmetadata.png', OpenProject: '/logos/openproject.svg', OrbStack: '/logos/orbstack.png',
  Outline: '/logos/outline.svg', 'Paessler PRTG': '/logos/paessler-prtg.png', Parsec: '/logos/parsec.png', Percy: '/logos/percy.svg', Plane: '/logos/plane.svg',
  'Playwright for Python': '/logos/playwright.svg', 'Preset (Apache Superset)': '/logos/apache-superset.svg', Pumble: '/logos/pumble.png', pytest: '/logos/pytest.svg',
  'pytest-bdd': '/logos/pytest.svg', QEMU: '/logos/qemu.svg', ReadMe: '/logos/readme.svg', Redocly: '/logos/redocly.png', Requestly: '/logos/requestly.svg',
  'Robot Framework': '/logos/robot-framework.svg', 'Rocket.Chat': '/logos/rocket-chat.svg', Rollbar: '/logos/rollbar.svg', RustDesk: '/logos/rustdesk.svg',
  'Sauce Visual': '/logos/sauce-labs.svg', Scalefusion: '/logos/scalefusion.png', Secoda: '/logos/secoda.png', Shortcut: '/logos/shortcut.svg', Sigma: '/logos/sigma.png',
  SIGNL4: '/logos/signl4.png', SigNoz: '/logos/signoz.svg', 'SingleStore Helios': '/logos/singlestore-helios.png', Skyvia: '/logos/skyvia.png', Slab: '/logos/slab.svg',
  Slite: '/logos/slite.png', Sourcetree: '/logos/sourcetree.svg', Spike: '/logos/spike.svg', 'Spike.sh': '/logos/spike-sh.svg', Splashtop: '/logos/splashtop.png',
  'Splashtop AEM': '/logos/splashtop-aem.png', 'Splunk Observability Cloud': '/logos/splunk.svg', 'Splunk On-Call': '/logos/splunk.svg',
  'Starburst Galaxy': '/logos/starburst-galaxy.png', Streamkap: '/logos/streamkap.png', Striim: '/logos/striim.png', 'Sublime Merge': '/logos/sublime-merge.png',
  Supremo: '/logos/supremo.png', SysAid: '/logos/sysaid.png', 'Tactical RMM': '/logos/tactical-rmm.svg', Tauri: '/logos/tauri.svg', ThoughtSpot: '/logos/thoughtspot.svg',
  'Thunder Client': '/logos/thunder-client.png', Thunkable: '/logos/thunkable.png', TOPdesk: '/logos/topdesk.svg', Tower: '/logos/tower.svg',
  'Travis CI': '/logos/travis-ci.svg', unittest: '/logos/python.svg', UTM: '/logos/utm.png', 'Visual Studio Code': '/logos/vscode.svg', Vizzly: '/logos/vizzly.svg',
  'Windows Sandbox': '/logos/microsoft.png', 'Woodpecker CI': '/logos/woodpecker-ci.png', Xcode: '/logos/xcode.svg', xMatters: '/logos/xmatters.png',
  XWiki: '/logos/xwiki.png', Yaak: '/logos/yaak.svg', YugabyteDB: '/logos/yugabytedb.svg', Zabbix: '/logos/zabbix.png', Zendesk: '/logos/zendesk.svg',
  Zulip: '/logos/zulip.svg',
  Conceptboard: '/logos/conceptboard.svg', 'GNOME Boxes': '/logos/gnome-boxes.svg', 'i-doit': '/logos/i-doit.png', iTop: '/logos/itop.png', Lansweeper: '/logos/lansweeper.png',
  Reftab: '/logos/reftab.png', Rivery: '/logos/rivery.png', 'Snipe-IT': '/logos/snipe-it.png', 'Zoom Whiteboard': '/logos/zoom.png', 'Google endpoint management': '/logos/google.svg',
};

// Category hub copy. The hub owns the broad category; it never publishes a full ranking of its own.
// Each type gets a short "what it's for" line and three names, then links to the ranking that owns that type.
// Rule: no Tools post may target a whole category (e.g. "cyber security tools"). That job belongs to the hub.
// editor: the category's author (security and IT: Zaid Bin Ashraf; everything else: Sameer Misger). bestFor: keyed by reviewed tool.
export const HUBS = {
  ai: {
    editor: 'Sameer Misger',
    note: 'AI tools change faster than their marketing. We go to each vendor’s own docs, model cards and pricing pages, and rank every tool on the same published criteria.',
    tagline: 'Same criteria. Every model.',
    bench: ['Official docs, model cards and pricing pages, read by hand', 'Every tool ranked on the same published criteria', 'Seat and token prices checked on the date shown'],
    types: {
      'AI tools': ['General-purpose assistants for writing, research, analysis and everyday work.', ['ChatGPT', 'Claude', 'Gemini']],
      'AI tools like ChatGPT': ['Chat assistants that do what ChatGPT does, each with a different strength.', ['Microsoft Copilot', 'Claude', 'Gemini']],
      'Free AI tools': ['What you actually get on free plans, with no trial clock running.', ['ChatGPT', 'n8n', 'Ollama']],
      'AI agents': ['Assistants that take a goal and carry out the steps themselves: browsing, files and apps.', ['ChatGPT Work', 'Claude Cowork', 'Perplexity Computer']],
      'Agentic AI platforms': ['Enterprise platforms for building, deploying and governing your own agents.', ['Microsoft Foundry', 'Amazon Bedrock AgentCore', 'Gemini Enterprise Agent Platform']],
      'AI coding assistants': ['Autocomplete, chat and agents that write and edit code in your editor or terminal.', ['Claude Code', 'Cursor', 'GitHub Copilot']],
      'Vector databases': ['Store embeddings and run similarity search for RAG and semantic search.', ['Pinecone', 'Weaviate', 'Qdrant']],
      'AI agent builders': ['Frameworks for wiring models to tools, memory and multi-step plans.', ['LangChain', 'LlamaIndex', 'CrewAI']],
      'Open source LLMs': ['Models you can download, fine-tune and run on your own hardware.', ['Llama', 'Mistral', 'Qwen']],
      'AI automation tools': ['Connect models to your apps and run workflows without writing glue code.', ['Zapier', 'UiPath', 'n8n']],
      'AI productivity tools': ['Assistants for writing, meetings and search across your work apps.', ['Claude', 'ChatGPT', 'Notion AI']],
      'AI governance tools': ['Track model use, evaluate outputs and enforce policy before AI reaches production.', ['Credo AI', 'Arthur', 'Holistic AI']],
    },
    bestFor: { 'Claude Code': 'Best for multi-file changes', Cursor: 'Best AI-first editor', 'GitHub Copilot': 'Best IDE coverage', Ollama: 'Best for local models', Pinecone: 'Best managed vector DB', LangChain: 'Best agent framework' },
    faqs: [
      ['Which AI coding assistant is best for a large codebase?', 'For changes that span many files, look for an agent that can read and edit across the whole repo. Inline completion is still the faster fit for small, single-file edits.'],
      ['Do I need a vector database for RAG?', 'Not always. For a few hundred thousand chunks, Postgres with pgvector is usually enough. A dedicated vector database pays off at larger scale or with heavy filtering.'],
      ['Are open-source LLMs good enough for production?', 'For classification, extraction and summaries, often yes, and they are cheaper at volume. For complex reasoning and coding, hosted frontier models are still ahead.'],
    ],
    related: ['dev-tools', 'data'],
  },
  'dev-tools': {
    editor: 'Sameer Misger',
    note: 'The best developer tool is the one you stop noticing. We read each tool’s docs, release notes and pricing, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every tool.',
    bench: ['Official docs, release notes and pricing pages, read by hand', 'Platform, extension and licence support checked for each tool', 'Every tool ranked on the same published criteria'],
    types: {
      'Code editors': ['Where you write code, from lightweight editors to full IDEs with debuggers and refactoring.', ['VS Code', 'IntelliJ IDEA', 'Zed']],
      'Android emulators': ['Run Android apps on a desktop for development, testing or gaming.', ['Android Studio', 'Genymotion', 'BlueStacks']],
      'Terminal emulators': ['The window your shell runs in, with tabs, splits, search and themes.', ['Warp', 'iTerm2', 'WezTerm']],
      'App development software': ['Frameworks and platforms for building and shipping mobile and desktop apps.', ['Flutter', 'React Native', 'Xcode']],
      'No-code app builders': ['Build internal tools and simple apps by dragging components, not writing code.', ['Retool', 'Bubble', 'Glide']],
      'Git clients': ['A visual layer over Git for staging, history, branches and conflicts.', ['GitHub Desktop', 'GitKraken', 'Fork']],
    },
    bestFor: { 'VS Code': 'Best overall editor', GitHub: 'Best for code hosting', Docker: 'Best for containers', 'Android Studio': 'Best for Android', Warp: 'Best modern terminal', Podman: 'Best rootless containers' },
    faqs: [
      ['Is VS Code still the best code editor?', 'For most teams, yes. It is free, fast enough and has the largest extension ecosystem. JetBrains IDEs win on deep refactoring for Java and Kotlin.'],
      ['Docker or Podman?', 'Docker has the smoother desktop app and more docs. Podman runs without a daemon or root, which suits locked-down Linux servers.'],
      ['Do developer tools need to be paid?', 'Rarely to start. Most tools here have strong free tiers. Paid plans add team features, SSO and support.'],
    ],
    related: ['ai', 'devops'],
  },
  testing: {
    editor: 'Sameer Misger',
    note: 'Every testing tool claims to end flaky tests. We check each one against its own docs, pricing and trust pages, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every tool.',
    bench: ['Official docs, pricing and trust pages, read by hand', 'Browser, device and framework support checked for each tool', 'Every tool ranked on the same published criteria'],
    types: {
      'Automation testing tools': ['Browser and end-to-end tests that click through your app the way a user would.', ['Playwright', 'Nightwatch', 'Katalon Studio']],
      'API testing tools': ['Send requests, assert on responses and catch contract breaks before the UI does.', ['Postman', 'Bruno', 'REST Assured']],
      'Performance testing tools': ['Simulate thousands of users to find where response times fall apart.', ['Grafana k6', 'JMeter', 'Gatling']],
      'Visual testing tools': ['Screenshot every page and flag the pixel changes functional tests miss.', ['Percy', 'Applitools', 'Chromatic']],
      'Mobile testing tools': ['Automate iOS and Android apps on emulators and real devices.', ['Appium', 'Espresso', 'XCUITest']],
      'Regression testing tools': ['Re-run your suite on every change so old bugs stay fixed.', ['Playwright', 'Katalon', 'Selenium']],
      'Testing tools for Python': ['Test runners and libraries for Python codebases, from unit tests to the browser.', ['pytest', 'Playwright', 'Robot Framework']],
    },
    bestFor: { Playwright: 'Best overall', Cypress: 'Best for front-end devs', Postman: 'Best for API testing', 'Grafana k6': 'Best for load testing', Selenium: 'Best for language choice', Katalon: 'Best low-code' },
    faqs: [
      ['What is the difference between automation and regression testing tools?', 'Automation tools are how you write and run tests. Regression testing is when you run them: on every change, to check nothing that worked has broken. Most automation tools double as regression tools.'],
      ['Is Selenium still worth learning?', 'Yes if your team writes Java or C#, or already runs a Selenium grid. For a new JavaScript or Python project, Playwright’s auto-waiting and built-in tooling make it the easier start.'],
      ['Do I need a cloud testing grid?', 'Only when you need browsers, operating systems or real devices your CI cannot run, or more parallel runs than it allows.'],
    ],
    related: ['devops', 'dev-tools'],
  },
  devops: {
    editor: 'Sameer Misger',
    note: 'Observability bills grow faster than the systems they watch. We read each tool’s docs and pricing pages, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every tool.',
    bench: ['Official docs and pricing pages, read by hand', 'Integrations, alerting and data retention checked for each tool', 'Every tool ranked on the same published criteria'],
    types: {
      'APM tools': ['Trace requests through your services to find the slow call or failing dependency.', ['Datadog', 'New Relic', 'Dynatrace']],
      'Network monitoring tools': ['Watch devices, bandwidth and uptime across your network and cloud.', ['PRTG', 'Zabbix', 'Auvik']],
      'Incident management software': ['On-call schedules, escalations and the war room when something breaks.', ['PagerDuty', 'incident.io', 'Opsgenie']],
      'CI/CD tools': ['Build, test and deploy every commit automatically.', ['GitHub Actions', 'GitLab CI', 'CircleCI']],
      'Log management tools': ['Collect, search and alert on logs from every service in one place.', ['Grafana Loki', 'Datadog', 'Elastic']],
      'Alert management software': ['Route, group and de-duplicate alerts so the right person sees the right one.', ['PagerDuty', 'Opsgenie', 'Squadcast']],
    },
    bestFor: { Datadog: 'Best all-in-one', Grafana: 'Best open dashboards', PagerDuty: 'Best for on-call', 'New Relic': 'Best free tier', 'GitHub Actions': 'Best CI/CD', Sentry: 'Best error tracking' },
    faqs: [
      ['What is the difference between monitoring and observability?', 'Monitoring tells you when a known metric crosses a line. Observability lets you ask new questions of logs, metrics and traces to find out why. Most tools here now do both.'],
      ['Why do observability costs grow so fast?', 'Most tools charge per host, per GB ingested or per user, and all three grow with your system. Price a tool at your size today and at five times that before you commit.'],
      ['Do we need a separate incident management tool?', 'Once more than one team is on call, usually yes. Alerts in chat work for one team. Schedules, escalations and post-mortems need a dedicated tool.'],
    ],
    related: ['testing', 'security'],
  },
  data: {
    editor: 'Sameer Misger',
    note: 'Data tools look identical on a slide. We read each one’s docs, connector lists and pricing pages, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every tool.',
    bench: ['Official docs, connector lists and pricing pages, read by hand', 'Sources, destinations and sync options checked for each tool', 'Every tool ranked on the same published criteria'],
    types: {
      'ETL tools': ['Extract data from your sources, transform it and load it into a warehouse.', ['Fivetran', 'Airbyte', 'dbt']],
      'Data integration tools': ['Keep data in sync between apps, databases and your warehouse.', ['Fivetran', 'Airbyte', 'Informatica']],
      'Data visualization tools': ['Turn warehouse tables into dashboards the business can read.', ['Tableau', 'Power BI', 'Looker']],
      'Data governance tools': ['Catalog, lineage and access rules, so people find and trust the right data.', ['Atlan', 'Collibra', 'Alation']],
      'Database software': ['Relational, document and analytical databases to store and query your data.', ['PostgreSQL', 'MySQL', 'MongoDB']],
      'Data replication software': ['Copy changes from one database to another in near real time.', ['Fivetran', 'Debezium', 'Qlik Replicate']],
    },
    bestFor: { PostgreSQL: 'Best open-source database', dbt: 'Best for transformations', Snowflake: 'Best cloud warehouse', Fivetran: 'Best managed connectors', Airbyte: 'Best open-source ELT', Tableau: 'Best for analysts' },
    faqs: [
      ['ETL or ELT?', 'ELT loads raw data first and transforms it inside the warehouse, which is the default with modern warehouses. ETL still makes sense when data must be cleaned or masked before it lands.'],
      ['Do we need a data warehouse yet?', 'If your analytics queries fit on a Postgres replica, not yet. A warehouse pays off when many sources and heavy queries start slowing production.'],
      ['Open-source or managed connectors?', 'Managed connectors cost more but break less and need no upkeep. Open-source connectors are cheaper at volume if someone owns them.'],
    ],
    related: ['ai', 'devops'],
  },
  security: {
    editor: 'Zaid Bin Ashraf',
    note: 'Security tools are judged by the alerts you end up ignoring. We read each vendor’s docs, pricing and compliance reports, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every tool.',
    bench: ['Official docs, pricing and trust pages, read by hand', 'Detection coverage, deployment and compliance checked for each tool', 'Every tool ranked on the same published criteria'],
    types: {
      'SIEM tools': ['Collect security events from everywhere and correlate them into alerts.', ['Splunk', 'Microsoft Sentinel', 'Elastic Security']],
      'Application security tools': ['Find flaws in your own code and dependencies before they ship.', ['GitLab', 'DeepSource', 'Checkmarx One']],
      'Cloud security tools': ['Watch cloud accounts for misconfigurations, threats and risky access.', ['Google Security Command Center', 'Microsoft Defender for Cloud', 'Prowler']],
      'Network security tools': ['Control who and what can reach your network, from firewalls to zero-trust VPNs.', ['NetBird', 'Tailscale', 'pfSense']],
      'DevOps security tools': ['Secure the pipeline itself: secrets, artifacts and the CI that builds them.', ['GitLab', 'JFrog', 'Doppler']],
      'CSPM tools': ['Check cloud setups against security benchmarks and flag drift continuously.', ['Prowler', 'Microsoft Defender for Cloud', 'Powerpipe']],
      'Penetration testing tools': ['Attack your own systems the way an intruder would, to find what is exploitable.', ['Burp Suite', 'ProjectDiscovery', 'ZAP']],
      'Computer security software': ['Antivirus and endpoint protection for the computers your team uses every day.', ['ESET PROTECT', 'Wazuh', 'Bitdefender GravityZone']],
      'Endpoint security software': ['Detect and stop threats on laptops and servers before they spread.', ['CrowdStrike Falcon', 'SentinelOne', 'Microsoft Defender']],
      'DAST tools': ['Attack your running web app from the outside to find exploitable flaws.', ['Burp Suite', 'OWASP ZAP', 'Invicti']],
      'Cyber security tools': ['The core tools a security team runs, across endpoint, cloud and application security.', ['CrowdStrike Falcon', 'Wiz', 'Snyk']],
      'Vulnerability scanners': ['Scan code, dependencies, containers and hosts for known vulnerabilities.', ['Snyk', 'Tenable Nessus', 'Trivy']],
      'Mobile security software': ['Protect company data on phones and test mobile apps for weaknesses.', ['Lookout', 'Zimperium', 'MobSF']],
      'Password managers': ['Store and share credentials across a team, with SSO and access logs.', ['1Password', 'Bitwarden', 'Dashlane']],
    },
    bestFor: { Bitwarden: 'Best open-source password manager', 'Microsoft Sentinel': 'Best cloud-native SIEM', Nessus: 'Best vulnerability scanner', 'CrowdStrike Falcon': 'Best endpoint protection', Splunk: 'Best enterprise SIEM', 'Burp Suite': 'Best for web app testing', '1Password': 'Best team password manager', Snyk: 'Best for developer security', Wiz: 'Best cloud security' },
    faqs: [
      ['What security tools does a small team need first?', 'A password manager, endpoint protection on every laptop and dependency scanning in CI cover the most common ways small teams get breached. A SIEM can wait.'],
      ['Why does the false-positive rate matter so much?', 'Every false alarm costs analyst time, and teams that drown in alerts start ignoring them. A tool that catches slightly less but stays quiet is often the safer choice.'],
      ['Is a free password manager safe for business?', 'Bitwarden’s open-source core is well audited. Business plans add what teams need: SSO, admin controls and access logs.'],
    ],
    related: ['devops', 'it-management'],
  },
  'it-management': {
    editor: 'Zaid Bin Ashraf',
    note: 'IT tools are bought by one person and lived with by everyone. We read each tool’s docs, admin guides and pricing, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every console.',
    bench: ['Official docs, admin guides and pricing pages, read by hand', 'Platform support and admin controls checked for each tool', 'Priced from public pages for teams of 5, 50 and 500 devices'],
    types: {
      'Remote desktop software': ['Control another computer over the internet for support or remote work.', ['AnyDesk', 'TeamViewer', 'Splashtop']],
      'MDM software': ['Enroll, configure and lock down company phones, tablets and laptops.', ['Jamf', 'Kandji', 'Microsoft Intune']],
      'RMM software': ['Monitor, patch and script every endpoint from one console.', ['NinjaOne', 'Datto RMM', 'N-able']],
      'Virtualization software': ['Run several operating systems on one machine or server.', ['VMware Workstation', 'VirtualBox', 'Proxmox']],
      'IT asset management software': ['Track every device and licence you own, who has it and when it expires.', ['Lansweeper', 'Snipe-IT', 'Freshservice']],
      'Help desk software': ['Take in IT requests, route tickets and track them to resolution.', ['Freshservice', 'Jira Service Management', 'Zendesk']],
    },
    bestFor: { Jamf: 'Best for Apple fleets', NinjaOne: 'Best RMM', AnyDesk: 'Best lightweight remote access', Freshservice: 'Best help desk', TeamViewer: 'Best cross-platform support', 'VMware Workstation': 'Best desktop virtualization' },
    faqs: [
      ['RMM or MDM: which do we need?', 'MDM enrolls and configures devices, especially phones and Macs. RMM monitors and patches them, especially Windows. Many teams need both, and some tools now cover both.'],
      ['Is TeamViewer free for business use?', 'No. The free version is for personal use only, and commercial use triggers a licence prompt. Most remote desktop tools have the same rule.'],
      ['When does a small IT team need a help desk tool?', 'Once requests arrive in more than one place, or nobody can say what is still open. Most help desks have free tiers for small teams.'],
    ],
    related: ['security', 'productivity'],
  },
  productivity: {
    editor: 'Sameer Misger',
    note: 'A collaboration tool only works if the whole team keeps using it. We read each app’s docs, admin guides and pricing, and rank them on the same published criteria.',
    tagline: 'Same criteria. Every app.',
    bench: ['Official docs, admin guides and pricing pages, read by hand', 'Permissions, integrations and import options checked for each app', 'Every tool ranked on the same published criteria'],
    types: {
      'Project management software': ['Plan work, assign it and see what is late, from simple boards to full roadmaps.', ['Linear', 'Asana', 'Jira']],
      'Wiki software': ['One place for the team’s processes, decisions and how-tos.', ['Notion', 'Confluence', 'Slite']],
      'Note-taking apps': ['Capture ideas, meeting notes and research, then find them again.', ['Obsidian', 'Notion', 'Apple Notes']],
      'Team chat apps': ['Real-time messaging in channels, threads and huddles.', ['Slack', 'Microsoft Teams', 'Discord']],
      'Whiteboard tools': ['An infinite canvas for workshops, diagrams and brainstorming.', ['Miro', 'FigJam', 'Excalidraw']],
      'Documentation tools': ['Write and publish product and API docs that stay in sync with your code.', ['GitBook', 'Mintlify', 'Docusaurus']],
    },
    bestFor: { Linear: 'Best for software teams', Notion: 'Best all-in-one workspace', Slack: 'Best team chat', Miro: 'Best whiteboard', Jira: 'Best for large orgs', Confluence: 'Best alongside Jira' },
    faqs: [
      ['Notion or Confluence for a team wiki?', 'Notion is faster to set up and nicer to write in. Confluence wins if you already live in Jira and need strict page permissions.'],
      ['Linear or Jira?', 'Linear is faster and more opinionated, built for software teams. Jira bends to any process, which large organisations need and small teams rarely do.'],
      ['How do I get a team to actually adopt a new tool?', 'Pick one owner, move one real project in first, and set a date to retire the old tool. Most rollouts stall when the old and new tools run side by side with no end date.'],
    ],
    related: ['dev-tools', 'it-management'],
  },
};

// Writers and reviewers. Each has a profile at /authors/<slug>/ (template: Author.dc.html).
// Facts come from each person's own profile; keep personal emails and phone numbers off the site.
// photo: 400x400 headshot at /authors/photos/<slug>.jpg; empty shows initials instead.
// Business facts used by the info pages (/about/, /contact/, /advertise/, /privacy-policy/, /terms-and-conditions/ and others).
// An empty value shows as a [bracketed] placeholder and puts a draft notice on the page. Fill all of them before pushing.
export const SITE = {
  legalName: 'TheDevEdit', // company or person that publishes the site
  address: 'Delhi, India', // location; a full postal address is needed before the newsletter starts
  email: 'marketing@thedevedit.com', // general, corrections and privacy requests
  adsEmail: 'marketing@thedevedit.com', // advertising and sponsorship
  law: 'the laws of India, and the courts of Delhi, India have jurisdiction over disputes about them', // reads after "These terms are governed by"
};
const SITE_LABELS = { legalName: 'legal name', address: 'location', email: 'contact email', adsEmail: 'advertising email', law: 'governing law and courts' };
export const siteFacts = (...need) => {
  const out = { missing: need.filter(k => !SITE[k]).map(k => SITE_LABELS[k]).join(', ') };
  Object.keys(SITE).forEach(k => { out[k] = SITE[k] || `[${SITE_LABELS[k]}]`; });
  out.mail = SITE.email ? `mailto:${SITE.email}` : '#';
  out.adsMail = SITE.adsEmail ? `mailto:${SITE.adsEmail}` : '#';
  out.isDraft = !!out.missing;
  return out;
};

export const AUTHORS = [
  {
    slug: 'zaid-bin-ashraf',
    name: 'Zaid Bin Ashraf',
    ini: 'ZA',
    photo: '/authors/photos/zaid-bin-ashraf.jpg',
    role: 'Writer and reviewer, security',
    title: 'Application Security Leader · Offensive Security Researcher · AI & Agentic Security',
    location: 'Srinagar, India',
    since: 2015,
    years: '11 years in security',
    beats: ['security', 'ai', 'dev-tools'],
    card: 'Application security leader and offensive security researcher. 11 years and 100+ penetration tests, now focused on AI and agentic security.',
    bio: [
      'Zaid Bin Ashraf is an application security leader, offensive security researcher, and OSCP/OSCP+ certified professional with over 11 years of experience securing enterprise applications, identifying critical vulnerabilities, and building security programs at scale.',
      'Throughout his career at R1 RCM, Accenture, and BQE Software, Zaid has worked at the intersection of offensive security, secure software engineering, and enterprise security leadership. At R1 RCM, he leads application security initiatives focused on integrating security into the software development lifecycle, strengthening DevSecOps practices, and scaling security through automation.',
      'With over 100 penetration tests conducted, Zaid brings extensive hands-on experience across web applications, APIs, cloud environments, and complex enterprise systems. His expertise includes advanced penetration testing, vulnerability research, secure architecture, threat modeling, source code analysis, and security automation.',
      'Beyond traditional cybersecurity, Zaid actively explores the evolving security landscape of artificial intelligence. His work covers LLM security, prompt injection, AI supply-chain vulnerabilities, agentic AI systems, and the emerging risks associated with autonomous AI workflows.',
      'As an offensive security researcher, Zaid has responsibly disclosed security vulnerabilities affecting major technology platforms, earning recognition from Google, Zapier, and Accenture. His research includes demonstrating complex exploitation chains, such as escalating a stored cross-site scripting vulnerability into a complete organizational takeover.',
      'Combining an attacker’s mindset with an engineering-driven approach, Zaid focuses on making security practical, scalable, and deeply integrated into modern software development.',
    ],
    here: 'At TheDevEdit, Zaid writes and reviews technical content covering application security, penetration testing, AI security, vulnerability research, developer tools, and emerging cybersecurity threats.',
    tools: ['Fortify', 'Veracode', 'Coverity', 'Black Duck', 'SonarQube', 'Burp Suite', 'IriusRisk', 'OWASP ZAP', 'Metasploit', 'Nmap', 'Wireshark'],
    creds: ['OSCP', 'OSCP+', 'CCNP Security', 'CCNA Security', 'MCSA', 'Akamai Web Application & API Protection'],
    honors: ['Hall of Fame, Zapier', 'Hall of Fame, Google API', 'Hall of Fame, Netlify', 'Hall of Fame, Accenture vulnerability disclosure program'],
    career: [
      ['R1 RCM', 'Senior Manager, Application Security', 'Aug 2023 – now'],
      ['Accenture', 'Security Delivery Lead', 'May 2022 – Aug 2023'],
      ['Accenture', 'Senior Security Engineer', 'Jul 2021 – May 2022'],
      ['BQE Software', 'Senior Security Engineer', 'May 2017 – Jul 2021'],
      ['BQE Software', 'Network Security and Server Support Engineer', 'Jul 2015 – May 2017'],
    ],
    education: [],
    links: [['LinkedIn', 'https://www.linkedin.com/in/zaidbhat']],
  },
  {
    slug: 'sameer-misger',
    name: 'Sameer Misger',
    ini: 'SM',
    photo: '/authors/photos/sameer-misger.jpg',
    role: 'Writer and reviewer, AI and developer tools',
    title: 'Application Development Team Lead at IST Networks',
    location: 'Riyadh, Saudi Arabia',
    since: 2012,
    years: '14 years in software',
    beats: ['ai', 'dev-tools'],
    card: 'Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.',
    bio: [
      'Sameer Misger leads application development at IST Networks in Saudi Arabia. Sameer joined in August 2017 as a Senior Consultant and has led the application development team since January 2023, designing omnichannel customer experience (CX) systems, including contact centre routing on Genesys, with AI built in from the start.',
      'On client projects, Sameer is the single point of contact from design to delivery, and judges the work by one measure: whether the client is satisfied with it.',
      'Before IST Networks, Sameer spent five years building Java applications in India: as a Senior Software Developer at NovelVox, as a consultant and developer at Prospecta Software, and as a trainee software engineer at Super Computers Kokernag. That work covered application design, build and unit test plans, setting up development and test environments, and tuning applications in production.',
    ],
    here: 'At TheDevEdit, Sameer writes and reviews our AI and developer tools coverage, with a focus on AI agents, integration and automation platforms, and the software that runs customer service and contact centres.',
    tools: ['Java', 'Java EE', 'Genesys Composer', 'UnifyApps'],
    creds: ['Genesys Composer 9 Routing Applications for Multimedia', 'Oracle certification in Core Java', 'Java EE certification', 'UnifyApps Partner Enablement: Technical Enablement (Explorer)', 'UnifyApps Partner Enablement: Technical Enablement (Intermediate)'],
    honors: [],
    career: [
      ['IST Networks', 'Application Development Team Lead', 'Jan 2023 – now'],
      ['IST Networks', 'Senior Consultant', 'Aug 2017 – now'],
      ['NovelVox', 'Senior Software Developer', 'Mar 2016 – Jul 2017'],
      ['Prospecta Software', 'Consultant and Developer', 'Jan 2013 – Feb 2016'],
      ['Super Computers Kokernag', 'Software Engineer Trainee', 'Jan 2012 – Jan 2013'],
    ],
    education: [
      ['University of Kashmir', 'Master of Computer Applications (MCA)', '2009 – 2011'],
      ['Govt Boys Degree College Anantnag', 'Bachelor of Computer Applications (BCA)', '2006 – 2009'],
    ],
    links: [['LinkedIn', 'https://www.linkedin.com/in/misgersameer']],
  },
];
export const authorBySlug = s => AUTHORS.find(a => a.slug === s);
export const authorUrl = a => `/authors/${a.slug}/`;

export const catBySlug = s => CATEGORIES.find(c => c.slug === s) || CATEGORIES[2];
export const inCat = (i, c) => i.cat === c || (i.also || []).includes(c);
export const reviewHref = name => (ITEMS.find(i => i.type === 'reviews' && i.tool === name) || {}).href || '#';
export const reviewUrl = name => `/${slug(name)}-review/`;
export const qs = k => { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } };
export const load = () => Promise.resolve({ CATEGORIES, TYPES, ITEMS, catBySlug, qs, reviewUrl });

// Shared view model for the hub design previews at /hub-preview/ (Guide, Finder, Scoreboard).
const initials = n => { const w = n.split(/\s+/); return w.length > 1 ? (w[0][0] + w[1][0]).toUpperCase() : n.slice(0, 2); };
const pad = n => String(n).padStart(2, '0');
const when = s => Date.parse(s + ' 2026') || 0;
export const logo = n => ({ name: n, src: LOGOS[n] || '', has: !!LOGOS[n], no: !LOGOS[n], ini: initials(n) });
export const hubModel = want => {
  const cat = catBySlug(want), slug = cat.slug, hub = HUBS[slug];
  const home = i => HUBS[i.cat] || hub; // an `also` post keeps its home category's copy
  const tagged = ITEMS.filter(i => inCat(i, slug)), of = t => tagged.filter(i => i.type === t);
  const types = of('tools').map((t, n) => {
    const [blurb, picks] = hub.types[t.topic] || home(t).types[t.topic] || ['', []];
    // Picks only show for published lists; unpublished ones still point at the sample page.
    return { n: pad(n + 1), name: t.topic, blurb, href: t.href, date: t.date, count: parseInt(t.summary, 10) || 0, picks: picks.map(logo), live: !!t.live && !t.soon, showPicks: !!t.live && !t.soon && picks.length > 0 };
  });
  const ranked = of('reviews').filter(r => r.rating).sort((a, b) => b.rating - a.rating).map((r, n) => ({
    ...r, rank: pad(n + 1), best: hub.bestFor[r.tool] || home(r).bestFor[r.tool] || '', lg: logo(r.tool),
    kinds: types.filter(t => t.picks.some(p => p.name === r.tool)).map(t => t.name),
  }));
  const byTool = Object.fromEntries(ranked.map(r => [r.tool, r]));
  // Review cards whose review isn't written yet: searchable, never ranked or scored.
  const upcoming = of('reviews').filter(r => !r.rating).map(r => ({ ...r, lg: logo(r.tool) }));
  const side = n => ({ ...logo(n), rating: byTool[n] ? byTool[n].rating : '' });
  const vs = of('compare').map(i => { const [a, b] = i.title.split(' vs '); return { ...i, a: side(a), b: side(b) }; });
  const alts = of('alternatives').map(i => ({ ...i, lg: logo(i.tool) }));
  const latest = tagged.slice().sort((a, b) => when(b.date) - when(a.date));
  const writers = AUTHORS.filter(a => a.beats.includes(slug));
  // Authors who cover this category; otherwise both authors.
  const byline = (writers.length ? writers : AUTHORS)
    .map(a => ({ name: a.name, ini: a.ini, photo: a.photo, hasPhoto: !!a.photo, noPhoto: !a.photo, href: authorUrl(a) }));
  return {
    cat, slug, num: pad(CATEGORIES.indexOf(cat) + 1), hub, types, ranked, upcoming, byTool, vs, alts, latest, byline,
    updated: latest.length ? latest[0].date : '',
    faqs: [...hub.faqs, ['Can vendors pay for a ranking?', 'No. However, sponsored spots are available, and they are always marked with a Sponsored tag.']],
    related: hub.related.map(s => ({ ...catBySlug(s), href: `/${s}/`, total: ITEMS.filter(i => i.cat === s).length })),
    all: t => `/${t}/?category=${slug}`,
  };
};
// /hub-preview/ pages take ?category= so reviewers can switch hubs. Real hub URLs ignore it.
export const previewSlug = fallback => (location.pathname.startsWith('/hub-preview/') && qs('category')) || fallback || 'testing';
