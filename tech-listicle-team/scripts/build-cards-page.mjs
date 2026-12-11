// Builds a Tools page in the "Cards" layout of /ai-tools/ from a tools-list final.md (house format, see
// articles/automation-testing-tools/final.md). Styles, rail, compare tray and table script come from /ai-tools/.
// Scores never reach the page (user, 2026-12-05: scores show only on review pages): the SCORE column, lead-line
// scores, SCORE BREAKDOWN lines and the HOW WE EVALUATED rubric block are internal and skipped.
// [NEEDS HUMAN INPUT ...] lines and sentences with [LINK PENDING ...] are left off the page.
// Run cite-cards-page.mjs on the output afterwards to turn source links into numbered citations.
// Usage: node build-cards-page.mjs <final.md> <out index.html>
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { fixLinks } from './fix-links.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { AUTHORS, LOGOS, CATEGORIES } = await import(new URL('file:///' + path.join(root, 'content.js').replace(/\\/g, '/')).href);
const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) { console.error('usage: node build-cards-page.mjs <final.md> <out index.html>'); process.exit(1); }

const src = fs.readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const fmEnd = src.indexOf('\n---', 4);
const fm = src.slice(4, fmEnd), body = src.slice(fmEnd + 4).replace(/<!--[\s\S]*?-->/g, '').replace(/^<a id="[^"]*"><\/a>\s*$/gm, '');
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''; };

// ---------- inline markdown ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PEND = /\[LINK PENDING[^\]]*\]/;
const dropPending = s => PEND.test(s) ? (s.match(/[^.!?]+(?:[.!?]+["”’)\]]*|$)\s*/g) || [s]).filter(x => !PEND.test(x)).join('').trim() : s;
const md = s0 => {
  const s = dropPending(String(s0 || '')); const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g; let out = '', last = 0, m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(last, m.index));
    if (m[1] !== undefined) out += `<strong>${md(m[1])}</strong>`;
    else if (m[2] !== undefined) out += m[3].startsWith('/') ? `<a href="${esc(m[3])}">${md(m[2])}</a>` : `<a href="${esc(m[3])}" target="_blank" rel="noopener">${md(m[2])}</a>`;
    else out += `<code>${esc(m[4])}</code>`;
    last = re.lastIndex;
  }
  return out + esc(s.slice(last));
};
const plain = s => dropPending(String(s || '')).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').trim();
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---------- sections, split on `// LABEL` eyebrows ----------
const secs = {}; let cur = 'HEAD';
for (const line of body.split('\n')) {
  const m = line.match(/^`\/\/ ([A-Z ,+&-]+)`/);
  if (m) { cur = m[1].trim(); secs[cur] = ''; continue; }
  secs[cur] = (secs[cur] || '') + line + '\n';
}
const paras = t => String(t || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
const need = k => { if (!(k in secs)) throw new Error('final.md has no `// ' + k + '` section'); return secs[k]; };

// Header
const head = need('BEST-OF LIST');
const h1 = (head.match(/^# (.+)$/m) || [])[1];
const hp = paras(head.replace(/^# .+$/m, ''));
const dek = hp[0];
const year = (h1.match(/ (for \d{4})$/) || [])[1];
const h1Main = year ? h1.slice(0, -year.length - 1) : h1;

// Short answer + picks
const sa = paras(need('THE SHORT ANSWER'));
const shortText = sa.filter(p => !p.startsWith('- ')).join(' ');
const picks = sa.filter(p => p.startsWith('- ')).join('\n').split('\n').filter(l => l.startsWith('- ')).map(l => {
  const parts = l.slice(2).split(' · ').map(x => x.trim());
  const label = parts[0].replace(/\*\*/g, '');
  const name = (parts[1].match(/\*\*(.+?)\*\*/) || [])[1];
  const visit = (parts.find(p => /Visit/.test(p)) || '').match(/\((http[^)]+)\)/);
  return { label, name, line: parts[2], site: visit ? visit[1] : '' };
});

// Comparison table
const cmp = need('COMPARISON TABLE');
const H2 = t => (t.match(/^## (.+)$/m) || [])[1];
const tableH2 = H2(cmp);
const trows = cmp.split('\n').filter(l => /^\| #\d/.test(l)).map(l => l.slice(1, -1).split(' | ').map(c => c.trim()));
const hdr = cmp.split('\n').find(l => /^\| TOOL/.test(l)).slice(1, -1).split(' | ').map(c => c.trim().toUpperCase());
const col = name => hdr.findIndex(h => h.startsWith(name));
const notes = paras(cmp.split('\n').filter(l => !l.startsWith('|') && !/^## /.test(l) && !/^Filters:/.test(l)).join('\n'));

// Reviews
const rv = need('THE REVIEWS');
const reviewsH2 = H2(rv);
const blocks = rv.split(/^`#\d+` `[^`]+`\s*$/m).slice(1);
const field = (b, k) => { const m = b.match(new RegExp('^- \\*\\*' + k + ':\\*\\* ?([\\s\\S]*?)(?=\\n- \\*\\*[A-Z][A-Z \' ]+:\\*\\*|(?![\\s\\S]))', 'm')); return m ? m[1].trim() : ''; };
const subItems = t => t.split('\n').map(l => l.trim()).filter(l => l.startsWith('- ')).map(l => l.slice(2));
const tools = blocks.map((b, i) => {
  const name = (b.match(/^### (.+)$/m) || [])[1].trim();
  const card = b.match(/^\*\*(.+?)\*\* · .*?\[Visit [^\]]*\]\((http[^)]+)\)/m);
  const pre = b.split(/^- \*\*WHY WE PICKED IT/m)[0];
  const ps = paras(pre).filter(p => !/^### |^\*\*.+\*\* · |^\[NEEDS HUMAN INPUT/.test(p));
  const row = trows[i] || [];
  if (!row.length || !row[0].includes(name)) throw new Error(`table row ${i + 1} does not match review "${name}"`);
  const cell = k => (col(k) >= 0 ? row[col(k)] : '') || '';
  const ini = (row[0].match(/`([^`]+)`/) || [])[1] || name.slice(0, 2);
  const free = cell('FREE TIER'), sso = cell('BUSINESS PLAN WITH SSO'), price = cell('PRICING');
  const num = price.match(/\$([\d,]+(?:\.\d+)?)/);
  return {
    i, id: slugify(name), name, ini, tab: card ? card[1] : '', site: card ? card[2] : (row[row.length - 1].match(/\((http[^)]+)\)/) || [])[1],
    lead: ps[0] || '', more: ps.slice(1),
    why: field(b, 'WHY WE PICKED IT'), who: field(b, "WHO IT'S FOR"), feats: subItems(field(b, 'STANDOUT FEATURES')),
    integ: field(b, 'INTEGRATIONS'), pricing: field(b, 'PRICING'), pros: subItems(field(b, 'PROS')), cons: subItems(field(b, 'CONS')),
    bestFor: cell('BEST FOR'), price, freeTier: /^yes/i.test(free), freeLabel: free, deployment: cell('DEPLOYMENT'),
    sso: /^(yes|enterprise|business|team)/i.test(sso), ssoLabel: sso, priceSort: /^free/i.test(price) ? 0 : (num ? parseFloat(num[1].replace(/,/g, '')) : 9999),
  };
});
if (tools.length > 7) throw new Error('more than 7 tools (site maximum)');

// FAQ, author, CTA
const fq = need('FAQ');
const faqH2 = H2(fq);
const faqs = [...fq.matchAll(/^\*\*(.+\?)\*\*\n(.+)$/gm)].map(m => ({ q: m[1], a: m[2] }));
const ctaM = fq.match(/^\*\*(Built [^*?]+\?) Send it in\.\*\*/m);
const ctaH = ctaM ? ctaM[1] : 'Built a tool?';

// Guard: no score may reach reader-facing text.
// The word check skips verbatim vendor quotes in straight double quotes ("detects, scores, and alerts on
// flaky tests" is Cypress's wording, not our score); the n/10 check runs on the whole text (lead, 2026-12-05).
const ratingRe = /\b\d{1,2}(?:\.\d)?\s*\/\s*10\b/i, scoreWordRe = /\bscor(?:e|ed|es|ing)\b/i;
const visibleTexts = [dek, shortText, ...picks.map(p => p.line), ...notes, ...tools.flatMap(t => [t.lead, ...t.more, t.why, t.who, ...t.feats, t.integ, t.pricing, ...t.pros, ...t.cons]), ...faqs.flatMap(f => [f.q, f.a])];
const bad = visibleTexts.filter(t => { const p = plain(t); return ratingRe.test(p) || scoreWordRe.test(p.replace(/"[^"]*"|“[^”]*”/g, ' ')); });
if (bad.length) throw new Error('score text in reader-facing copy:\n' + bad.join('\n'));

// ---------- page ----------
const ref = fs.readFileSync(path.join(root, 'ai-tools/index.html'), 'utf8').replace(/\r\n/g, '\n'); // template may be CRLF after a Windows commit (lead, 2026-12-05)
const citeCss = ref.match(/\.cite\{font-size[\s\S]*?\.srcs ol\{columns:1\}\}\n/);
const helmet = ref.slice(ref.indexOf('<helmet>'), ref.indexOf('</helmet>') + 9).replace(citeCss ? citeCss[0] : '\u0000', '');
const rail = ref.slice(ref.indexOf('<aside class="rail">'), ref.indexOf('</aside>', ref.indexOf('<aside class="rail">')) + 8);
const tail = ref.slice(ref.indexOf('  <sc-if value="{{ hasSelection }}"'), ref.indexOf('</script>', ref.indexOf('data-dc-script')) + 9);
const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>';
const check = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const lg = t => LOGOS[t.name] ? `<span class="lg"><img src="${LOGOS[t.name]}" alt="" width="60" height="60"></span>` : `<span class="lg"><span class="lg-ini">${esc(t.ini)}</span></span>`;
const byName = n => tools.find(t => t.name === n) || { name: n, ini: n.slice(0, 2), id: slugify(n) };
const nn = i => String(i + 1).padStart(2, '0');

const authorName = fmv('author');
const au = Object.values(AUTHORS).find(a => a.name === authorName);
if (!au) throw new Error('unknown author ' + authorName);
const catSlug = fmv('category'); const cat = (CATEGORIES || []).find(c => c.slug === catSlug) || { name: catSlug };
const updated = (fmv('last_updated') || '').trim();
const upLabel = new Date(updated + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const readTime = fmv('read_time') || '';
const crumb = 'Best ' + fmv('primary_keyword');

const toc = `<div class="toc"><nav aria-label="On this page"><span class="kick">ON THIS PAGE</span><a class="toc-a" href="#summary">The short answer</a><a class="toc-a" href="#compare">${esc(tableH2)}</a><a class="toc-a" href="#reviews">The reviews</a><a class="toc-a" href="#faq">FAQ</a></nav><nav aria-label="Jump to tool"><span class="kick">JUMP TO TOOL</span>${tools.map(t => `<a class="toc-t" href="#tool-${t.id}"><span class="mono">${nn(t.i)}</span>${esc(t.name)}</a>`).join('')}</nav></div>`;
const pickHtml = picks.map(p => { const t = byName(p.name); return `
          <div class="pick"><span class="tab">${esc(p.label)}</span><div class="pick-b">
            <div class="pick-top">${lg(t)}<span class="pick-n">${esc(t.name)}</span></div><span class="pick-l">${md(p.line)}</span>
            <div class="pick-a"><a class="btn" href="${esc(p.site || t.site)}" target="_blank" rel="nofollow noopener">Visit site ${arrow}</a><a class="more" href="#tool-${t.id}">Review →</a></div>
          </div></div>`; }).join('');
const chip = (k, label, on) => `<sc-if value="{{ fOn.${k} }}" hint-placeholder-val="{{ ${on} }}"><button type="button" class="chip on" onClick="{{ fSet.${k} }}">${label}</button></sc-if><sc-if value="{{ fOff.${k} }}" hint-placeholder-val="{{ ${!on} }}"><button type="button" class="chip" onClick="{{ fSet.${k} }}">${label}</button></sc-if>`;
const rowsHtml = tools.map(t => `
            <sc-if value="{{ show.t${t.i + 1} }}" hint-placeholder-val="{{ true }}">
              <div class="tdt-row" data-ord="{{ ord.t${t.i + 1} }}">
                <span class="tdt-chk"><input type="checkbox" checked="{{ sel.t${t.i + 1} }}" onChange="{{ tog.t${t.i + 1} }}" aria-label="Compare ${esc(t.name)}"></span>
                <a class="tdt-tool" href="#tool-${t.id}"><span class="n">${nn(t.i)}</span>${lg(t)}<span class="tdt-name"><b>${esc(t.name)}</b><small>${esc(t.bestFor)}</small></span></a>
                <span class="tdt-cell tdt-price" data-l="Pricing"><b>${esc(t.price)}</b>${t.freeTier ? `<span class="free">${check}Free tier</span>` : `<span class="nofree">${esc(t.freeLabel)}</span>`}</span><span class="tdt-cell tdt-dep" data-l="Deployment">${esc(t.deployment)}</span>
                <span class="tdt-visit"><a class="btn btn-sm" href="${esc(t.site)}" target="_blank" rel="nofollow noopener">Visit ${arrow}</a></span>
              </div>
            </sc-if>`).join('');
const spec = (h, inner) => `<div class="spec"><h4>${h}</h4><div class="spec-body rt">${inner}</div></div>`;
const ul = items => `<ul>${items.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
const featLi = x => { const m = x.match(/^\*\*([^*]+?):\*\* (.*)$/); return m ? `<strong>${md(m[1])}:</strong> ${md(m[2])}` : md(x); };
const reviews = tools.map(t => `
        <article id="tool-${t.id}" class="rv">
          <div class="rv-head">${lg(t)}
            <span class="rv-name"><span class="rv-meta"><span class="mono">No. ${nn(t.i)}</span><span class="tab">${esc(t.tab)}</span></span><h3>${esc(t.name)}</h3></span>
          </div>
          <div class="rv-sum"><p class="rt">${md(t.lead)}</p><a class="btn" href="${esc(t.site)}" target="_blank" rel="nofollow noopener">Visit ${esc(t.name)} ${arrow}</a></div>
          ${t.more.map(p => `<p class="lead rt">${md(p)}</p>`).join('')}
          <div class="specs">${spec('Why we picked it', `<p>${md(t.why)}</p>`)}${spec("Who it's for", `<p>${md(t.who)}</p>`)}${spec('Standout features', `<ul>${t.feats.map(x => `<li>${featLi(x)}</li>`).join('')}</ul>`)}${spec('Integrations', `<p>${md(t.integ)}</p>`)}${spec('Pricing', `<p>${md(t.pricing)}</p>`)}</div>
          <div class="pc rt"><div class="pc-col pc-pros"><h4>Pros</h4>${ul(t.pros)}</div><div class="pc-col pc-cons"><h4>Cons</h4>${ul(t.cons)}</div></div>
        </article>`).join('');
const faqHtml = faqs.map((f, i) => `
          <details class="tl-faq"${i === 0 ? ' open="{{ yes }}"' : ''}>
            <summary><h3>${md(f.q)}</h3><span class="tl-sign" aria-hidden="true"></span></summary>
            <p class="rt">${md(f.a)}</p>
          </details>`).join('');

const url = fmv('canonical');
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Article', '@id': url + '#article', headline: h1, description: fmv('meta_description'), datePublished: updated, dateModified: updated,
    author: { '@type': 'Person', name: au.name, url: `https://thedevedit.com/authors/${au.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url },
  { '@type': 'ItemList', '@id': url + '#list', name: h1, itemListOrder: 'https://schema.org/ItemListOrderAscending', numberOfItems: tools.length,
    itemListElement: tools.map(t => ({ '@type': 'ListItem', position: t.i + 1, name: t.name, url: `${url}#tool-${t.id}` })) },
  { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faqs.map(f => ({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) },
] };
const TOOLS = tools.map(t => ({ k: 't' + (t.i + 1), rank: t.i + 1, rankLabel: nn(t.i), name: t.name, bestFor: t.bestFor, price: t.price, freeTier: t.freeTier, freeLabel: t.freeTier ? 'Yes' : t.freeLabel, deployment: t.deployment, sso: t.sso, priceSort: t.priceSort, site: t.site }));
const tailOut = tail.replace(/const TOOLS = \[[\s\S]*?\];\n/, `const TOOLS = ${JSON.stringify(TOOLS).replace(/\},\{/g, '},\n  {')};\n`);
if (tailOut === tail) throw new Error('could not replace TOOLS in the /ai-tools/ script');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fmv('seo_title'))}</title>
<meta name="description" content="${esc(fmv('meta_description'))}">
<link rel="canonical" href="${esc(url)}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<!-- Tools post, "Cards" layout of /ai-tools/. Built by build-cards-page.mjs from ${path.basename(path.dirname(inPath))}/final.md. No scores on the page. -->
${helmet}
<div style="min-height:100vh;background:var(--page)">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>

  <header class="hero"><div class="hero-in">
    <div class="hero-l">
      <dc-import name="Breadcrumb" category="${esc(catSlug)}" title="${esc(crumb)}" hint-size="100%,18px"></dc-import>
      <span class="kick blue">BEST-OF LIST · ${esc(cat.name).toUpperCase()}</span>
      <h1>${md(h1Main)}${year ? ` <span style="color:#7f806f">${year}</span>` : ''}</h1>
      <p>${md(dek)}</p>
    </div>
    <div class="facts">
      <div class="by"><img class="avatar" src="/authors/photos/${au.slug}.jpg" alt="" width="36" height="36" style="object-fit:cover"><span style="display:flex;flex-direction:column"><b style="font-weight:600"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></b><span class="kick">UPDATED ${upLabel.toUpperCase()}</span></span></div>
      <dl><dt>Tools ranked</dt><dd>${tools.length}</dd><dt>Read time</dt><dd>${esc(readTime)}</dd><dt>Prices checked</dt><dd>${upLabel}</dd></dl>
    </div>
  </div></header>
  <div class="w grid lay">
    ${toc}
    <main style="min-width:0">
      <section id="summary" class="sec">
        <div class="short"><span class="kick">THE SHORT ANSWER</span><p class="rt">${md(shortText)}</p></div>
        <div class="picks">${pickHtml}</div>
      </section>
      <section id="compare" class="sec">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap"><h2 class="h2">${esc(tableH2)}</h2><span style="font-size:13px;color:#5a5a5a">Tick up to 3 tools to compare side by side</span></div>
        <div class="tbl-tools">
          <div class="chips">${chip('all', 'All', true)}${chip('free', 'Free tier', false)}${chip('sso', 'Business plan with SSO', false)}</div>
          <label class="sortl"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M4 6h10"/><path d="M4 12h7"/><path d="M4 18h4"/><path d="M18 6v12"/><path d="M15 15l3 3 3-3"/></svg> Sort <select value="{{ sort }}" onChange="{{ onSort }}"><option value="rank">Our ranking</option><option value="price">Price, low to high</option></select></label>
        </div>
        <div class="tdt-wrap">
          <div class="tdt">
            <div class="tdt-row tdt-head" style="order:0"><span></span><span>Tool</span><span>Pricing</span><span>Deployment</span><span></span></div>${rowsHtml}
          </div>
          <sc-if value="{{ noRows }}" hint-placeholder-val="{{ false }}"><div class="norows">No tools match this filter.</div></sc-if>
        </div><div class="notes">${notes.map(p => `<span>${md(p)}</span>`).join('')}</div>
      </section>
      <section id="reviews" class="sec"><h2 class="h2">${esc(reviewsH2)}</h2><div>${reviews}
      </div></section>
      <section id="faq" class="sec"><h2 class="h2">${esc(faqH2)}</h2><div class="faq">${faqHtml}</div></section>
      <section class="abox">
        <img class="avatar avatar-lg" src="/authors/photos/${au.slug}.jpg" alt="${au.name}" width="64" height="64" style="object-fit:cover">
        <div class="abox-t"><span class="kick">ABOUT THE AUTHOR</span><span class="abox-n"><a href="/authors/${au.slug}/" style="color:inherit;text-decoration:none">${au.name}</a></span><span class="abox-b">${au.card} <a href="/authors/${au.slug}/" style="color:inherit;text-underline-offset:3px">More from ${au.name.split(" ")[0]}</a></span></div>
      </section>
      <section class="cta">
        <div class="cta-t"><span class="cta-h">${esc(ctaH)}</span><span>Send it in. We review every submission against the same rubric. Listing is free.</span></div>
        <a class="btn cta-b" href="/submit-a-tool/">Get your tool listed <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></a>
      </section>
    </main>
    ${rail}
  </div>
  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>

${tailOut}
</body>
</html>
`;
const outScores = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>|<script type="text\/x-dc"[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
if (/\b\d{1,2}\.\d\s*\/\s*10\b/.test(outScores)) throw new Error('a score reached the page');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, fixLinks(html).page); // links rule: page-structures.md section 0
console.log('wrote', outPath, '·', tools.length, 'tools ·', faqs.length, 'FAQs ·', picks.length, 'picks');
