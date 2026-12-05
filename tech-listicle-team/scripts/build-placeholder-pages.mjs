// Builds "coming soon" placeholder pages:
//  - comparisons in the "Duel" layout of /cursor-vs-github-copilot/
//  - alternatives in the "Switch" layout of /pinecone-alternatives/ (7 slots, the site maximum)
//  - reviews in the "Split" layout of /ollama-review/, one per review card in content.js that has no page yet
//  - tools lists in the "Cards" layout of /ai-tools/, one per tools-list card in content.js that has no page yet
// Every section is kept; no facts, prices or scores. Pages ship noindex.
// Skips any slug whose index.html already exists, so written pages are never overwritten.
// Usage: node tech-listicle-team/scripts/build-placeholder-pages.mjs [repo-root]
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
const { LOGOS: LOGO_OF } = await import(new URL('../../content.js', import.meta.url).href);
// LOGOS in content.js wins; the logo/initials in PAGES are only a fallback.
const lg = t => LOGO_OF[t.name] ? `<span class="lg"><img src="${LOGO_OF[t.name]}" alt="" width="60" height="60"></span>`
  : t.logo ? `<span class="lg"><img src="/logos/${t.logo}.svg" alt="" width="60" height="60"></span>` : `<span class="lg"><span class="lg-ini">${t.ini}</span></span>`;
const row = (k, a, b, A, B) => `<div class="ct-r" role="row"><span class="ct-k" role="rowheader">${k}</span><span class="rt" role="cell" data-l="${A.name}">${a}</span><span class="rt" role="cell" data-l="${B.name}">${b}</span></div>`;
const table = (cls, rows, A, B) => `<div class="ct ${cls}" role="table"><div class="ct-r ct-h" role="row"><span role="columnheader"></span><span role="columnheader">${A.name}</span><span role="columnheader">${B.name}</span></div>${rows.map(r => row(r, DASH, DASH, A, B)).join('')}</div>`;
const side = t => `<div class="ds">${lg(t)}<span class="ds-n">${t.name}</span>${t.review ? `<a class="rl" href="${t.review}">Read review →</a>` : ''}</div>`;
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
    <header class="dh"><span class="kick blue">Comparison · ${CATS[cat]}</span><h1>${A.name} <span class="dim">vs</span> ${B.name} 2026</h1><p class="dek rt">${title} compared from official docs and pricing pages, so you can pick the right tool for your team. The full comparison is coming soon.</p><div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span><b><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">Updated DEC 05, 2026 · comparison in progress</span></span></div>
    </header>
    <div class="duel">${side(A)}<div class="vs"><span>vs</span></div>${side(B)}<div class="duel-f"><div class="tally"><span class="kick">Feature wins</span><div class="tl-b" aria-hidden="true"><i class="tt" style="flex:1"></i></div><div class="tl-l"><span><b>${DASH}</b> ${A.name}</span><span><b>${DASH}</b> tied</span><span><b>${DASH}</b> ${B.name}</span></div></div></div></div>
    <section id="verdict" class="short"><span class="kick">Verdict</span><p class="rt">${SOON}</p></section>
    <div class="sheet">
    <section id="glance" class="panel p-glance"><h2>At a glance</h2>${table('', ['Pricing from', 'Free tier', 'Team plan', 'Enterprise plan', 'Deployment', 'SSO'], A, B)}</section>
    <section id="overview" class="panel p-overview"><h2>Overview</h2><div class="two">${[A, B].map(t => `<div class="ov"><div class="ov-h">${lg(t)}<h3>${t.name}</h3></div><p class="rt">${SOON}</p></div>`).join('')}</div></section>
    <section id="features" class="panel p-features"><h2>Feature by feature</h2><div class="feats">
    ${['Core features', 'Admin and SSO', 'Security and compliance'].map(feat).join('\n    ')}</div></section>
    <section id="pricing" class="panel p-pricing"><h2>Pricing</h2><p class="note rt">Prices coming soon.</p>${table('ct-p', ['Free', 'Entry', 'Mid', 'Team', 'Enterprise'], A, B)}</section>
    <section id="strengths" class="panel p-strengths"><h2>Strengths and weaknesses</h2><div class="pc">${[A, B].map(t => `<div class="pc-col pc-pros"><h3>${t.name} pros</h3><ul class="rt"><li>${SOON}</li></ul></div>`).join('')}</div><div class="pc">${[A, B].map(t => `<div class="pc-col pc-cons"><h3>${t.name} cons</h3><ul class="rt"><li>${SOON}</li></ul></div>`).join('')}</div></section>
    <section id="choose" class="panel p-choose"><h2>Who should choose which</h2><div class="two">${[A, B].map(t => `<div class="ch"><div class="ov-h">${lg(t)}<h3>Choose ${t.name} if</h3></div><div class="rt ch-b"><p>${SOON}</p></div></div>`).join('')}</div></section>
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

// ---------- Alternatives: "Switch" layout of /pinecone-alternatives/ ----------
const aref = fs.readFileSync(path.join(root, 'pinecone-alternatives/index.html'), 'utf8');
const ahelmet = aref.slice(aref.indexOf('<helmet>'), aref.indexOf('</helmet>') + '</helmet>'.length);
const N = 7; // every alternatives page lists 7 tools, the site maximum
// [slug, category, tool, "Built a <noun>?" for the CTA card]
const ALTS = [
  ['docker', 'dev-tools', T('Docker', 'docker'), 'container tool'],
  ['vs-code', 'dev-tools', T('VS Code', 'vscode'), 'code editor'],
  ['bluestacks', 'dev-tools', T('BlueStacks', null, 'Bl'), 'Android emulator'],
  ['cypress', 'testing', T('Cypress', 'cypress'), 'testing tool'],
  ['selenium', 'testing', T('Selenium', null, 'Se'), 'testing tool'],
  ['postman', 'testing', T('Postman', null, 'Po'), 'API testing tool'],
  ['datadog', 'devops', T('Datadog', 'datadog'), 'monitoring tool'],
  ['pagerduty', 'devops', T('PagerDuty', null, 'Pa'), 'incident management tool'],
  ['jenkins', 'devops', T('Jenkins', null, 'Je'), 'CI/CD tool'],
  ['fivetran', 'data', T('Fivetran', null, 'Fi'), 'data integration tool'],
  ['tableau', 'data', T('Tableau', null, 'Ta'), 'data visualization tool'],
  ['snowflake', 'data', T('Snowflake', null, 'Sn'), 'data warehouse'],
  ['teamviewer', 'it-management', T('TeamViewer', null, 'Te'), 'remote desktop tool'],
  ['jamf', 'it-management', T('Jamf', null, 'Ja'), 'device management tool'],
  ['servicenow', 'it-management', T('ServiceNow', null, 'Se'), 'help desk tool'],
  ['notion', 'productivity', T('Notion', null, 'No'), 'workspace tool'],
  ['jira', 'productivity', T('Jira', null, 'Ji'), 'project management tool'],
  ['confluence', 'productivity', T('Confluence', null, 'Co'), 'wiki tool'],
];
// Live lists to link from the footer box, besides the category hub.
const ALT_MORE = { testing: [['/automation-testing-tools/', 'automation testing tools']] };

const nn = i => String(i + 1).padStart(2, '0');
const blank = `<span class="lg"><span class="lg-ini">${DASH}</span></span>`;
const fs1 = (h, body) => `<div class="fs"><h4>${h}</h4><div class="fs-b rt">${body}</div></div>`;
const fsList = (h, cls) => `<div class="fs"><h4>${h}</h4><div class="fs-b rt fs-pc ${cls}"><ul><li>${SOON}</li></ul></div></div>`;

for (const [tslug, cat, X, noun] of ALTS) {
  const slug = `${tslug}-alternatives`;
  const au = AUTHORS[cat === 'it-management' ? 'zaid' : 'sameer'];
  const url = `https://thedevedit.com/${slug}/`;
  const desc = `The ${N} best ${X.name} alternatives, ranked from official docs and pricing pages. The full list is coming soon.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: `The ${N} best ${X.name} alternatives for 2026`, description: desc, datePublished: '2026-12-05', author: { '@type': 'Person', name: au.name, url: `https://thedevedit.com/authors/${au.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url }] };
  const more = [...(ALT_MORE[cat] || []), [`/${cat}/`, CATS[cat]]].map(([h, t]) => `<a href="https://thedevedit.com${h}" target="_blank" rel="noopener">${t}</a>`).join(' · ');
  const rows = Array.from({ length: N }, (_, i) => `<tr><td class="n">${nn(i)}</td><th scope="row" class="t"><a href="#alt-${nn(i)}">${blank}<span class="nm"><b>Coming soon</b><small>Best for ${DASH}</small></span></a></th><td data-l="Pricing & free access">${DASH}</td></tr>`).join('');
  const picks = ['BEST OVERALL', 'RUNNER-UP', 'BEST VALUE'].map((tag, i) => `<div class="pick"><span class="tag">${tag}</span><div class="pk-t">${blank}<b>Coming soon</b></div><p class="rt">Pick coming soon.</p><div class="pk-a"><a class="rl" href="#alt-${nn(i)}">Review →</a></div></div>`).join('');
  const listings = Array.from({ length: N }, (_, i) => `    <article id="alt-${nn(i)}" class="ix-i"><span class="ix-n" aria-hidden="true">${nn(i)}</span><div class="ix-b"><div class="ix-k">${blank}<span class="kick">Best for ${DASH}</span></div><div class="ix-h"><h3>Coming soon</h3></div><div class="ix-sum"><p class="rt">Review coming soon.</p></div><div class="ix-sw rt"><div><h4>Switch if</h4><p>${SOON}</p></div><div><h4>Stay with ${X.name} if</h4><p>${SOON}</p></div></div><div class="full"><div class="ix-x a4">${fs1('Why we picked it', `<p>${SOON}</p>`)}${fs1("Who it's for", `<p>${SOON}</p>`)}${fs1('Standout features', `<p>${SOON}</p>`)}${fs1('Integrations', `<p>${SOON}</p>`)}${fs1('Pricing', `<p>${SOON}</p>`)}${fsList('Pros', 'fs-p')}${fsList('Cons', 'fs-c')}</div></div></div></article>`).join('\n');
  const why = Array.from({ length: 4 }, (_, i) => `<div><span class="why-n">${nn(i)}</span><b>Coming soon</b><p class="rt">reason coming soon.</p></div>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Best ${X.name} alternatives | TheDevEdit</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<!-- Alternatives, "Switch" layout copied from /pinecone-alternatives/. Placeholder: content coming soon. -->
${ahelmet}
<div style="min-height:100vh;background:#F5F4F0">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>
    <main class="one"><dc-import name="Breadcrumb" category="${cat}" title="${X.name} alternatives" hint-size="100%,18px"></dc-import>
    <header class="dh"><span class="kick blue">Alternatives · ${CATS[cat]}</span><h1>The ${N} best ${X.name} alternatives <span class="dim">for 2026</span></h1><p class="dek rt">${N} ${X.name} alternatives, ranked from official docs and pricing pages on one set of criteria. The full list is coming soon.</p><div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span><b><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">Updated DEC 05, 2026 · list in progress</span></span></div>
    </header>
    <section id="compare" class="from" aria-label="${X.name} alternatives compared"><div class="fr-a"><span class="kick">Switching from</span>${lg(X)}<b class="n">${X.name}</b><dl class="fr-f"><div><dt>Best for</dt><dd>${DASH}</dd></div><div><dt>Pricing &amp; free access</dt><dd>${DASH}</dd></div></dl></div><div class="fr-m"><span aria-hidden="true">→</span></div><div class="fr-b"><table class="ft"><caption><h2>${X.name} alternatives compared</h2></caption><thead><tr><th scope="col" class="n" style="width:30px"><span class="sr-only">Rank</span></th><th scope="col" style="width:42%">Tool</th><th scope="col" style="width:48.0%">Pricing &amp; free access</th></tr></thead><tbody>${rows}</tbody></table></div><div class="fr-z"><p>Prices coming soon.</p><p>How we rank: coming soon.</p><p>Vendors can't pay for a ranking. Some links earn us a commission.</p></div></section>
    <section id="answer" class="short"><span class="kick">The short answer</span><p class="rt">${SOON}</p></section><div class="picks">${picks}</div>
    <section id="reviews" class="revs"><h2>The ${N} best ${X.name} alternatives, reviewed</h2><div class="ix">
${listings}</div></section>
    <section id="why" class="panel"><h2>Why teams look for a ${X.name} alternative</h2><div class="why">${why}</div></section>
    <section id="method" class="panel"><h2>Seven ${X.name} alternatives, one set of criteria.</h2><p class="lead rt">Rubric coming soon.</p><div class="evs"><div class="ev"><b>Criteria</b><span class="rt">${SOON}</span></div></div></section>
    <section id="faq" class="panel"><h2>FAQs about ${X.name} alternatives</h2><div class="faq">${faq(`What is the best alternative to ${X.name}?`, true)}${faq(`Is there a free ${X.name} alternative?`)}${faq(`Do ${X.name} alternatives cost money?`)}</div></section>
    <section class="abox panel"><img class="avatar avatar-lg" src="/authors/photos/${au.slug}.jpg" alt="${au.name}" width="64" height="64" style="object-fit:cover"><div><span class="kick">About the author</span><b class="abox-n"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><p class="rt">${au.bio} <a href="/authors/${au.slug}/" style="color:inherit;text-underline-offset:3px">More from ${au.first}</a></p></div></section>
    <section class="cta"><b>Built a ${noun}? Send it in.</b></section>
    <section class="nextb"><p class="rt">More from TheDevEdit: ${more}</p></section>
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

// ---------- Reviews: "Split" layout of /ollama-review/ ----------
// One page per review card in content.js whose /<tool>-review/ page doesn't exist yet. Tool name and logo only:
// no facts, prices or score (scores show only once the real review is written).
const rref = fs.readFileSync(path.join(root, 'ollama-review/index.html'), 'utf8');
const rhelmet = rref.slice(rref.indexOf('<helmet>'), rref.indexOf('</helmet>') + '</helmet>'.length);
const { ITEMS, LOGOS } = await import(new URL('file:///' + path.join(root, 'content.js').replace(/\\/g, '/')).href);
const NOUN = { ai: 'an AI tool', 'dev-tools': 'a developer tool', testing: 'a testing tool', devops: 'a DevOps tool', data: 'a data tool', security: 'a security tool', 'it-management': 'an IT tool', productivity: 'a productivity tool' };
const CATS_ALL = { ai: 'AI &amp; LLMs', security: 'Security', ...CATS };
const rlg = r => LOGOS[r.tool] ? `<span class="lg"><img src="${LOGOS[r.tool]}" alt="" width="60" height="60"></span>` : `<span class="lg"><span class="lg-ini">${r.logo}</span></span>`;
const spec = (h, body) => `<div class="spec"><h3>${h}</h3><div class="spec-b rt">${body}</div></div>`;
const ul = `<ul><li>${SOON}</li></ul>`;

for (const r of ITEMS.filter(i => i.type === 'reviews')) {
  const slug = r.url.replace(/^\/|\/$/g, '');
  const dir = path.join(root, slug);
  if (fs.existsSync(path.join(dir, 'index.html'))) { console.log('SKIP (exists)', slug); continue; }
  const cat = r.cat, X = r.tool;
  const au = AUTHORS[cat === 'it-management' || cat === 'security' ? 'zaid' : 'sameer'];
  const url = `https://thedevedit.com/${slug}/`;
  const desc = `${X} review from official docs and pricing pages. The full review is coming soon.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: `${X} review 2026`, description: desc, datePublished: '2026-12-05', author: { '@type': 'Person', name: au.name, url: `https://thedevedit.com/authors/${au.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url }] };
  const glance = ['Best for', 'Pricing from', 'Free tier', 'Deployment', 'SSO', 'Score'].map(k => `<div><dt>${k}</dt><dd class="rt">${DASH}</dd></div>`).join('');
  const tiers = ['Free', 'Entry', 'Team', 'Enterprise'].map(k => `<div class="pt-row"><b>${k}</b><span class="pt-p">${DASH}</span><span class="rt">${SOON}</span></div>`).join('');
  const alts = Array.from({ length: 3 }, () => `<div class="alt">${blank}<div class="alt-t"><b>Coming soon</b><span class="rt">alternative coming soon.</span></div></div>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${X} review 2026 | TheDevEdit</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<!-- Review, "Split" layout copied from /ollama-review/. Placeholder: content coming soon. -->
${rhelmet}
<div style="min-height:100vh;background:#F5F4F0">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>
  <div class="w lay">
    <aside class="sb" aria-label="At a glance"><div class="sb-c"><div class="sb-t">${rlg(r)}<span class="sb-n"><span class="kick">Our score</span><b>${X}</b></span><span role="img" aria-label="${X} score coming soon" class="ring " style="background:conic-gradient(var(--ringc) 0%,var(--ringt) 0)"><span class="ring-in"><b>${DASH}</b></span></span></div><div class="glance" id="glance"><span class="kick">At a glance</span><dl>${glance}</dl></div></div><div></div>
    </aside>
    <main class="rd">
    <header class="rd-h"><dc-import name="Breadcrumb" category="${cat}" title="${X} review 2026" hint-size="100%,18px"></dc-import><span class="kick blue">Review · ${CATS_ALL[cat]}</span><h1>${X} <span class="dim">review 2026</span></h1><p class="dek rt">${X} reviewed from official docs and pricing pages: who it suits, what it costs and where it falls short. The full review is coming soon.</p>
        <div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span><b><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">Updated DEC 05, 2026 · review in progress</span></span></div>
    </header>
    <section id="verdict" class="short"><span class="kick">Verdict</span><p class="rt">${SOON}</p></section><div class="sheet">
    <section id="the-review" class="panel"><h2>The review</h2>${spec('Why it scores well', `<p>${SOON}</p>`)}${spec("Who it's for", `<p>${SOON}</p>`)}${spec('Standout features', ul)}${spec('Integrations', `<p>${SOON}</p>`)}</section>
    <section id="pricing" class="panel"><h2>Pricing</h2><div class="pt">${tiers}</div></section>
    <section id="pros-and-cons" class="panel"><h2>Pros and cons</h2><div class="pc rt"><div class="pc-col pc-pros"><h3>Pros</h3>${ul}</div><div class="pc-col pc-cons"><h3>Cons</h3>${ul}</div></div></section>
    <section id="score-breakdown" class="panel"><h2>Score breakdown</h2><div class="bd"><div class="bd-row"><span>Criteria coming soon</span><span class="w">${DASH}</span><span class="bar"><i style="width:0%"></i></span><b>${DASH}</b></div></div><p class="total-l rt">How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted. No hands-on testing. Scores coming soon.</p></section>
    <section id="alternatives" class="panel"><h2>Alternatives</h2><div class="alts">${alts}</div></section>
    <section id="faq" class="panel"><h2>FAQs about ${X}</h2><div class="faq">${faq(`Is ${X} free?`, true)}${faq(`How much does ${X} cost?`)}${faq(`Who is ${X} for?`)}</div></section></div>
    <section class="abox panel"><img class="avatar avatar-lg" src="/authors/photos/${au.slug}.jpg" alt="${au.name}" width="64" height="64" style="object-fit:cover"><div><span class="kick">About the author</span><b class="abox-n"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><p class="rt">${au.bio} <a href="/authors/${au.slug}/" style="color:inherit;text-underline-offset:3px">More from ${au.first}</a></p></div></section>
    <section class="cta"><b>Built ${NOUN[cat]}? Send it in.</b><p class="rt">We review every submission against the same rubric. Listing is free.</p></section>
    </main></div>
  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic { renderVals() { return { yes: true }; } }
</script>
</body>
</html>
`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote', slug, '·', au.name);
}

// ---------- Tools lists: "Cards" layout of /ai-tools/ ----------
// One page per tools-list card in content.js whose page doesn't exist yet. Topic only: no tools, facts, prices
// or scores. 7 blank slots (the site maximum); the table is static, so the page needs no interactive script.
const lref = fs.readFileSync(path.join(root, 'ai-tools/index.html'), 'utf8');
const lhelmet = lref.slice(lref.indexOf('<helmet>'), lref.indexOf('</helmet>') + '</helmet>'.length);
const rail = lref.slice(lref.indexOf('<aside class="rail">'), lref.indexOf('</aside>', lref.indexOf('<aside class="rail">')) + '</aside>'.length);
const KEEP = /^(AI|API|APM|CI\/CD|ETL|MDM|RMM|IT|Android|Git)\b/; // keep proper nouns and acronyms capitalised mid-sentence
const low = s => KEEP.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const SLOTS = 7;
const lfaq = (q, open) => `<details class="tl-faq"${open ? ' open="{{ yes }}"' : ''}>
            <summary><h3>${q}</h3><span class="tl-sign" aria-hidden="true"></span></summary>
            <p class="rt">Answer coming soon.</p>
          </details>`;

for (const it of ITEMS.filter(i => i.type === 'tools')) {
  const slug = it.url.replace(/^\/|\/$/g, '');
  const dir = path.join(root, slug);
  if (fs.existsSync(path.join(dir, 'index.html'))) { console.log('SKIP (exists)', slug); continue; }
  const cat = it.cat, topic = it.topic, t = low(topic);
  const au = AUTHORS[cat === 'it-management' || cat === 'security' ? 'zaid' : 'sameer'];
  const url = `https://thedevedit.com/${slug}/`;
  const desc = `The best ${t} for 2026, ranked from official docs and pricing pages. The full list is coming soon.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: `The best ${t} for 2026`, description: desc, datePublished: '2026-12-05', author: { '@type': 'Person', name: au.name, url: `https://thedevedit.com/authors/${au.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url }] };
  const picks = Array.from({ length: 3 }, () => `
          <div class="pick"><span class="tab">COMING SOON</span><div class="pick-b">
            <div class="pick-top">${blank}<span class="pick-n">Coming soon</span></div><span class="pick-l">Pick coming soon.</span>
          </div></div>`).join('');
  const rows = Array.from({ length: SLOTS }, (_, i) => `
            <div class="tdt-row">
              <span class="tdt-chk"></span>
              <span class="tdt-tool"><span class="n">${nn(i)}</span>${blank}<span class="tdt-name"><b>Coming soon</b><small>${DASH}</small></span></span>
              <span class="tdt-cell tdt-price" data-l="Pricing"><b>${DASH}</b></span><span class="tdt-cell tdt-dep" data-l="Deployment">${DASH}</span>
              <span class="tdt-visit"></span>
            </div>`).join('');
  const lspec = h => `<div class="spec"><h4>${h}</h4><div class="spec-body rt"><p>${SOON}</p></div></div>`;
  const reviews = Array.from({ length: SLOTS }, (_, i) => `
        <article class="rv">
          <div class="rv-head">${blank}
            <span class="rv-name"><span class="rv-meta"><span class="mono">No. ${nn(i)}</span><span class="tab">Coming soon</span></span><h3>Coming soon</h3></span>
          </div>
          <div class="rv-sum"><p class="rt">${SOON}</p></div>
          <div class="specs">${['Why we picked it', "Who it's for", 'Standout features', 'Integrations', 'Pricing'].map(lspec).join('')}</div>
          <div class="pc rt"><div class="pc-col pc-pros"><h4>Pros</h4><ul><li>${SOON}</li></ul></div><div class="pc-col pc-cons"><h4>Cons</h4><ul><li>${SOON}</li></ul></div></div>
        </article>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Best ${t} | TheDevEdit</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<!-- Tools post, "Cards" layout copied from /ai-tools/. Placeholder: content coming soon. -->
${lhelmet}
<div style="min-height:100vh;background:var(--page)">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>

  <header class="hero"><div class="hero-in">
    <div class="hero-l">
      <dc-import name="Breadcrumb" category="${cat}" title="Best ${t}" hint-size="100%,18px"></dc-import>
      <span class="kick blue">BEST-OF LIST · ${CATS_ALL[cat].toUpperCase()}</span>
      <h1>The best ${t} <span style="color:#7f806f">for 2026</span></h1>
      <p>We rank ${t} against one set of editorial criteria from vendor docs and pricing, not hands-on tests. The full list is coming soon.</p>
    </div>
    <div class="facts">
      <div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span style="display:flex;flex-direction:column"><b style="font-weight:600"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">UPDATED DEC 05, 2026</span></span></div>
      <dl><dt>Tools ranked</dt><dd>${DASH}</dd><dt>Read time</dt><dd>${DASH}</dd><dt>Prices checked</dt><dd>${DASH}</dd></dl>
    </div>
  </div></header>
  <div class="w grid lay">
    <div class="toc"><nav aria-label="On this page"><span class="kick">ON THIS PAGE</span><a class="toc-a" href="#summary">The short answer</a><a class="toc-a" href="#compare">Best ${t} compared</a><a class="toc-a" href="#reviews">The reviews</a><a class="toc-a" href="#faq">FAQ</a><a class="toc-a" href="#sources">Sources</a></nav></div>
    <main style="min-width:0">
      <section id="summary" class="sec">
        <div class="short"><span class="kick">THE SHORT ANSWER</span><p class="rt">${SOON}</p></div>
        <div class="picks">${picks}</div>
      </section>
      <section id="compare" class="sec">
        <h2 class="h2">Best ${t} compared</h2>
        <div class="tdt-wrap">
          <div class="tdt">
            <div class="tdt-row tdt-head"><span></span><span>Tool</span><span>Pricing</span><span>Deployment</span><span></span></div>${rows}
          </div>
        </div><div class="notes"><span>Prices will be checked by hand from each vendor's pricing page, in USD.</span><span><strong style="font-weight:600">How we rank:</strong> we compare tools from official docs and pricing, not hands-on tests. Vendors can't pay for a ranking. Some links earn us a commission.</span></div>
      </section>
      <section id="reviews" class="sec"><h2 class="h2">The best ${t}, reviewed</h2><div>${reviews}
      </div></section>
      <section id="faq" class="sec"><h2 class="h2">FAQs about ${t}</h2><div class="faq">
          ${lfaq(`What are the best ${t}?`, true)}
          ${lfaq(`Are there free ${t}?`)}
          ${lfaq(`How do we rank ${t}?`)}</div></section>
      <section id="sources" class="sec"><h2 class="h2">Sources</h2><div class="srcs"><p>Sources coming soon.</p></div></section>
      <section class="abox">
        <img class="avatar avatar-lg" src="/authors/photos/${au.slug}.jpg" alt="${au.name}" width="64" height="64" style="object-fit:cover">
        <div class="abox-t"><span class="kick">ABOUT THE AUTHOR</span><span class="abox-n"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></span><span class="abox-b">${au.bio} <a href="/authors/${au.slug}/" style="color:inherit;text-underline-offset:3px">More from ${au.first}</a></span></div>
      </section>
      <section class="cta">
        <div class="cta-t"><span class="cta-h">Built ${NOUN[cat]}?</span><span>Send it in. We review every submission against the same rubric. Listing is free.</span></div>
        <a class="btn cta-b" href="/submit-a-tool/">Get your tool listed <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></a>
      </section>
    </main>
    ${rail}
  </div>
  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic { renderVals() { return { yes: true }; } }
</script>
</body>
</html>
`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('wrote', slug, '·', au.name, '·', t);
}
