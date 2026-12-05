// Builds placeholder comparison pages in the "Duel" layout of /cursor-vs-github-copilot/.
// Every section is kept and marked "Coming soon"; no facts, prices or scores. Pages ship noindex.
// Skips any slug whose index.html already exists, so written comparisons are never overwritten.
// Usage: node tech-listicle-team/scripts/build-compare-placeholders.mjs [repo-root]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ref = fs.readFileSync(path.join(root, 'cursor-vs-github-copilot/index.html'), 'utf8');
const helmet = ref.slice(ref.indexOf('<helmet>'), ref.indexOf('</helmet>') + '</helmet>'.length);

const CATS = { 'dev-tools': 'Developer Tools', testing: 'Testing &amp; QA', devops: 'DevOps &amp; Observability', data: 'Data &amp; Databases', 'it-management': 'IT Management', productivity: 'Productivity &amp; Collaboration' };
const AUTHORS = {
  sameer: { name: 'Sameer Misger', slug: 'sameer-misger', first: 'Sameer', bio: 'Leads application development for omnichannel customer experience systems in Saudi Arabia. Java developer since 2012, now building AI-first.' },
  zaid: { name: 'Zaid Bin Ashraf', slug: 'zaid-bin-ashraf', first: 'Zaid', bio: 'Application security leader and offensive security researcher. 11 years and 100+ penetration tests, now focused on AI and agentic security.' },
};
// [slug, category, A, B, logoA|initials, logoB|initials, reviewA, reviewB, author, compare-more {href, text, kind}]
const T = (name, logo, ini, review) => ({ name, logo, ini, review });
const PAGES = [
  ['docker-vs-podman', 'dev-tools', T('Docker', 'docker'), T('Podman', 'podman')],
  ['jetbrains-vs-vs-code', 'dev-tools', T('JetBrains', null, 'Je'), T('VS Code', 'vscode', null, '/vs-code-review/')],
  ['playwright-vs-selenium', 'testing', T('Playwright', 'playwright', null, '/playwright-review/'), T('Selenium', null, 'Se')],
  ['grafana-k6-vs-jmeter', 'testing', T('Grafana k6', null, 'Gk'), T('JMeter', null, 'JM')],
  ['datadog-vs-new-relic', 'devops', T('Datadog', 'datadog'), T('New Relic', 'new-relic')],
  ['github-actions-vs-gitlab-ci', 'devops', T('GitHub Actions', null, 'GA'), T('GitLab CI', null, 'GC')],
  ['airbyte-vs-fivetran', 'data', T('Airbyte', 'airbyte'), T('Fivetran', null, 'Fi')],
  ['bigquery-vs-snowflake', 'data', T('BigQuery', null, 'Bi'), T('Snowflake', null, 'Sn')],
  ['anydesk-vs-teamviewer', 'it-management', T('AnyDesk', null, 'An'), T('TeamViewer', null, 'Te')],
  ['jamf-vs-kandji', 'it-management', T('Jamf', null, 'Ja', '/jamf-review/'), T('Kandji', null, 'Ka')],
  ['jira-vs-linear', 'productivity', T('Jira', null, 'Ji'), T('Linear', null, 'Li')],
  ['notion-vs-obsidian', 'productivity', T('Notion', null, 'No'), T('Obsidian', null, 'Ob')],
  ['miro-vs-mural', 'productivity', T('Miro', null, 'Mi'), T('Mural', null, 'Mu')],
];
const MORE = { 'playwright-vs-selenium': ['/automation-testing-tools/', 'list of', 'automation testing tools'] };

const SOON = 'Coming soon.';
const DASH = '—';
const lg = t => t.logo ? `<span class="lg"><img src="/logos/${t.logo}.svg" alt="" width="60" height="60"></span>` : `<span class="lg"><span class="lg-ini">${t.ini}</span></span>`;
const row = (k, a, b, A, B) => `<div class="ct-r" role="row"><span class="ct-k" role="rowheader">${k}</span><span class="rt" role="cell" data-l="${A.name}">${a}</span><span class="rt" role="cell" data-l="${B.name}">${b}</span></div>`;
const table = (cls, rows, A, B) => `<div class="ct ${cls}" role="table"><div class="ct-r ct-h" role="row"><span role="columnheader"></span><span role="columnheader">${A.name}</span><span role="columnheader">${B.name}</span></div>${rows.map(r => row(r, DASH, DASH, A, B)).join('')}</div>`;
const side = t => `<div class="ds">${lg(t)}<span class="ds-n">${t.name}</span><span role="img" aria-label="${t.name} score coming soon" class="ring big" style="background:conic-gradient(var(--ringc) 0%,var(--ringt) 0)"><span class="ring-in"><b>${DASH}</b></span></span>${t.review ? `<a class="rl" href="${t.review}">Read review →</a>` : ''}</div>`;
const feat = h => `<div class="feat"><h3>${h}</h3><div class="feat-b"><p class="rt">${SOON}</p><p class="win wt rt"><span class="win-l">Winner</span> <span><b>To be decided</b>.</span></p></div></div>`;
const faq = (q, open) => `<details class="tl-faq"${open ? ' open="{{ yes }}"' : ''}><summary><h3>${q}</h3><span class="tl-sign" aria-hidden="true"></span></summary><p class="rt">Answer coming soon.</p></details>`;

for (const [slug, cat, A, B] of PAGES) {
  const au = AUTHORS[cat === 'it-management' ? 'zaid' : 'sameer'];
  const title = `${A.name} vs ${B.name}`;
  const desc = `${title}: a side-by-side comparison from official docs and pricing pages. The full comparison is coming soon.`;
  const url = `https://thedevedit.com/${slug}/`;
  const [mHref, mPre, mText] = MORE[slug] || [`/${cat}/`, 'our', `${CATS[cat]} hub`];
  const moreLine = MORE[slug] ? `Compare more options in our list of <a href="https://thedevedit.com${mHref}" target="_blank" rel="noopener">${mText}</a>.` : `Compare more options in our <a href="https://thedevedit.com${mHref}" target="_blank" rel="noopener">${CATS[cat]}</a> hub.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: `${title} 2026`, description: desc, datePublished: '2026-12-05', author: { '@type': 'Person', name: au.name, url: `https://thedevedit.com/authors/${au.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url }] };
  const both = t => `<div class="${t}">`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} 2026 | TheDevEdit</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<!-- Comparison, "Duel" layout: the two tools face each other in a header card, then the comparison as one centred white sheet. Placeholder: content coming soon. -->
${helmet}
<div style="min-height:100vh;background:#F5F4F0">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>
    <main class="one"><dc-import name="Breadcrumb" category="${cat}" title="${title}" hint-size="100%,18px"></dc-import>
    <header class="dh"><span class="kick blue">Comparison · ${CATS[cat]}</span><h1>${A.name} <span class="dim">vs</span> ${B.name} 2026</h1><p class="dek rt">${title} compared from official docs and pricing pages, with weighted scores so you can pick the right tool for your team. The full comparison is coming soon.</p><div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span><b><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">Updated DEC 05, 2026 · comparison in progress</span></span></div>
    </header>
    <div class="duel">${side(A)}<div class="vs"><span>vs</span></div>${side(B)}<div class="duel-f"><div class="tally"><span class="kick">Feature wins</span><div class="tl-b" aria-hidden="true"><i class="tt" style="flex:1"></i></div><div class="tl-l"><span><b>${DASH}</b> ${A.name}</span><span><b>${DASH}</b> tied</span><span><b>${DASH}</b> ${B.name}</span></div></div></div></div>
    <section id="verdict" class="short"><span class="kick">Verdict</span><p class="rt">${SOON}</p></section>
    <div class="sheet">
    <section id="glance" class="panel p-glance"><h2>At a glance</h2>${table('', ['Pricing from', 'Free tier', 'Team plan', 'Enterprise plan', 'Deployment', 'SSO', 'Score'], A, B)}</section>
    <section id="overview" class="panel p-overview"><h2>Overview</h2><div class="two">${[A, B].map(t => `<div class="ov"><div class="ov-h">${lg(t)}<h3>${t.name}</h3></div><p class="rt">${SOON}</p></div>`).join('')}</div></section>
    <section id="features" class="panel p-features"><h2>Feature by feature</h2><div class="feats">
    ${['Core features', 'Admin and SSO', 'Security and compliance'].map(feat).join('\n    ')}</div></section>
    <section id="pricing" class="panel p-pricing"><h2>Pricing</h2><p class="note rt">Prices coming soon.</p>${table('ct-p', ['Free', 'Entry', 'Mid', 'Team', 'Enterprise'], A, B)}</section>
    <section id="strengths" class="panel p-strengths"><h2>Strengths and weaknesses</h2><div class="pc">${[A, B].map(t => `<div class="pc-col pc-pros"><h3>${t.name} pros</h3><ul class="rt"><li>${SOON}</li></ul></div>`).join('')}</div><div class="pc">${[A, B].map(t => `<div class="pc-col pc-cons"><h3>${t.name} cons</h3><ul class="rt"><li>${SOON}</li></ul></div>`).join('')}</div></section>
    <section id="choose" class="panel p-choose"><h2>Who should choose which</h2><div class="two">${[A, B].map(t => `<div class="ch"><div class="ov-h">${lg(t)}<h3>Choose ${t.name} if</h3></div><div class="rt ch-b"><p>${SOON}</p></div></div>`).join('')}</div></section>
    <section id="scores" class="panel p-scores"><h2>Scores</h2><div class="srs"><div class="sr sr-h"><span></span><span>${A.name}</span><span>${B.name}</span></div><div class="sr"><span class="sr-k">Criteria coming soon</span><span class="sb-v " data-l="${A.name}"><span class="bar"><i style="width:0%"></i></span><b>${DASH}</b></span><span class="sb-v " data-l="${B.name}"><span class="bar"><i style="width:0%"></i></span><b>${DASH}</b></span></div><div class="sr sr-t"><span class="sr-k">Total <small>100%</small></span><span class="sb-v" data-l="${A.name}"><b>${DASH}<small>/10</small></b></span><span class="sb-v" data-l="${B.name}"><b>${DASH}<small>/10</small></b></span></div></div><p class="note rt">How we score: we rate each tool 1 to 10 per criterion from official docs and pricing pages, then apply the weights. Scores coming soon.</p></section>
    <section id="faq" class="panel"><h2>FAQs about ${title}</h2><div class="faq">${faq(`Is ${A.name} better than ${B.name}?`, true)}${faq('Is there a free plan for each?')}${faq('Which is cheaper for teams?')}</div></section></div>
    <section class="abox panel"><img class="avatar avatar-lg" src="/authors/photos/${au.slug}.jpg" alt="${au.name}" width="64" height="64" style="object-fit:cover"><div><span class="kick">About the author</span><b class="abox-n"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><p class="rt">${au.bio} <a href="/authors/${au.slug}/" style="color:inherit;text-underline-offset:3px">More from ${au.first}</a></p></div></section>
    <section class="nextb"><p class="rt">${moreLine}</p></section>
    </main>
  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic { renderVals() { return { yes: true }; } }
</script>
</body>
</html>
`;
  const dir = path.join(root, slug);
  if (fs.existsSync(path.join(dir, 'index.html'))) { console.log('SKIP (exists)', slug); continue; }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote', slug, '·', au.name);
}
