// Converts a tools-list final.md (house layout, see articles/ai-tools-like-chatgpt/final.md) into page-content.mjs
// for build-tools-page.mjs. Text is copied word for word. Sentences that carry a [LINK PENDING ...] marker are
// left out (their target page isn't live) and listed on stderr so they can go in build-notes.md.
// Usage: node final-to-content.mjs <final.md> <out page-content.mjs> [datePublished YYYY-MM-DD] [base page-content.mjs]
// base: an earlier audited page-content.mjs for the same page. It supplies score breakdowns and the SSO flag when
// final.md has no SCORE BREAKDOWN lines or no SSO column (the older /ai-tools/ layout).
import fs from 'fs';
import { pathToFileURL } from 'url';
const [, , inPath, outPath, datePublished = new Date().toISOString().slice(0, 10), basePath] = process.argv;
const base = basePath ? (await import(pathToFileURL(basePath).href)).default : null;
const baseTool = name => (base && base.tools.find(t => t.name === name)) || null; // matched by tool name
const src = fs.readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const dropped = [];
const fail = m => { throw new Error(m); };

// ---- frontmatter
const fmEnd = src.indexOf('\n---', 4);
const fm = src.slice(4, fmEnd); const body = src.slice(fmEnd + 4);
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''; };

// ---- helpers
const lines = body.split('\n').filter(l => !(/^<!--.*-->$/.test(l.trim()) && !/^<!-- (\/?SHOW MORE|END OF CARD) -->$/.test(l.trim())) && !/^\[NEEDS HUMAN INPUT:/.test(l.trim()) && !/^<a id=/.test(l.trim()));
const text = lines.join('\n');
const PEND = /\[LINK PENDING:[^\]]*\]/;
// Drop sentences that carry a pending-link marker; keep the rest of the paragraph word for word.
function clean(p, where) {
  if (!PEND.test(p)) return p.trim();
  const parts = p.match(/[^.!?]+(?:[.!?]+(?:["”’)\]]*)?|$)\s*/g) || [p];
  const keep = parts.filter(s => { if (PEND.test(s)) { dropped.push(`${where}: "${s.replace(PEND, '').replace(/\s+([.,])/g, '$1').trim()}" -> ${(s.match(PEND) || [''])[0]}`); return false; } return true; });
  return keep.join('').trim();
}
// Section between an eyebrow like `// HOW WE EVALUATED` and the next eyebrow.
const EYE = /^`\/\/ [A-Z ,'-]+`/m;
function section(name) {
  const i = text.indexOf('`// ' + name + '`'); if (i < 0) fail('missing section ' + name);
  const rest = text.slice(i + name.length + 5); const j = rest.search(EYE);
  return (j < 0 ? rest : rest.slice(0, j)).trim();
}
const paras = s => s.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
const h2Of = s => { const m = s.match(/^## (.+)$/m); return m ? m[1].trim() : fail('no H2'); };
const splitMuted = h => { const i = h.lastIndexOf(', '); return i < 0 ? [h, ''] : [h.slice(0, i + 1), h.slice(i + 2)]; };
const slugify = n => n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const priceNum = p => { const m = String(p).match(/[$€£]\s?(\d+(?:\.\d+)?)/); return m ? +m[1] : (/^free/i.test(p) ? 0 : 999); };

// ---- header
const head = text.slice(0, text.indexOf('`// THE SHORT ANSWER`'));
const updated = (head.match(/`(UPDATED [^`]+)`/) || fail('no UPDATED'))[1];
const h1Full = (head.match(/^# (.+)$/m) || fail('no H1'))[1].trim();
const h1m = h1Full.match(/^(.*?)\s+(for 20\d\d)$/); const [h1, h1Muted] = h1m ? [h1m[1], h1m[2]] : [h1Full, ''];
const hp = paras(head.replace(/^`\/\/.*$/m, '').replace(/^# .*$/m, ''));
const bylineIdx = hp.findIndex(p => /min read ·/.test(p));
const dek = hp.slice(0, bylineIdx).join(' ');
const byline = hp[bylineIdx]; const trust = hp[bylineIdx + 1];
const meta = byline.slice(byline.search(/\d+ min read/));

// ---- short answer + quick picks
const sa = section('THE SHORT ANSWER');
const saParas = paras(sa);
const shortAnswer = clean(saParas.filter(p => !p.startsWith('- ')).join(' '), 'short answer');
const qpLines = sa.split('\n').filter(l => l.startsWith('- **'));

// ---- method
// Sections the page no longer renders (2026-11-15) are optional.
const opt = n => text.includes('`// ' + n + '`') ? section(n) : '';
const h2Opt = s => ((s.match(/^## (.+)$/m) || [, ''])[1]).trim();
const ev = opt('HOW WE EVALUATED');
const evH2 = h2Opt(ev); const [mh2, mh2m] = splitMuted(evH2);
const evBody = ev.slice(ev.indexOf(evH2) + evH2.length);
const tStart = evBody.indexOf('\n|'); const tEnd = evBody.indexOf('\n\n', tStart + 1);
const beforeT = paras(evBody.slice(0, tStart)).map(p => clean(p, 'how we evaluated'));
const rubric = evBody.slice(tStart, tEnd).trim().split('\n').slice(2).map(r => { const c = r.split('|').slice(1, -1).map(x => x.trim()); return { k: c[0], w: c[1], d: c[2] }; });
const afterT = paras(evBody.slice(tEnd)).map(p => clean(p, 'how we evaluated'));

// ---- comparison table
const ct = section('COMPARISON TABLE');
const tableH2 = h2Of(ct);
const filtLine = (ct.match(/^Filters: (.+?)\. Sort:/m) || fail('no filters line'))[1];
const FILTER_MAP = { 'Free tier': { key: 'free', label: 'Free tier', field: 'freeTier' }, 'Self-hosted option': { key: 'self', label: 'Self-hosted option', field: 'deployment', match: 'both|self' }, 'Business plan with SSO': { key: 'sso', label: 'Business plan with SSO', field: 'sso' } };
const filters = /^none\b/i.test(filtLine.trim()) ? [] : filtLine.split(' · ').map(f => FILTER_MAP[f.trim()] || fail('unknown filter ' + f));
const tl = ct.split('\n').filter(l => l.startsWith('|'));
const hdr = tl[0].split('|').slice(1, -1).map(x => x.trim().toUpperCase());
const col = name => { const i = hdr.findIndex(h => h.startsWith(name)); return i >= 0 ? i : hdr.findIndex(h => h.includes(name)); }; // e.g. 'FREE PLAN / PRICING (...)'
const rows = tl.slice(2).map(r => r.split('|').slice(1, -1).map(x => x.trim()));
// Every paragraph under the table is the price note (blank line between paragraphs, so the build shows each one).
const tableNote = paras(ct.slice(ct.lastIndexOf(tl[tl.length - 1]) + tl[tl.length - 1].length)).filter(p => !p.startsWith('<!--')).map(p => clean(p, 'table note')).filter(Boolean).join('\n\n');

// ---- reviews
const rv = section('THE REVIEWS');
const reviewsH2 = h2Of(rv);
const blocks = rv.split(/^`#\d+`.*$/m).slice(1);
const tools = blocks.map((b, i) => {
  const name = (b.match(/^#{2,3} (.+)$/m) || fail('no tool name'))[1].trim();
  const id = baseTool(name) ? baseTool(name).id : slugify(name); // keep the live page's anchor ids
  const lead = b.match(/^\*\*(.+?)\*\* · \*\*(\d+(?:\.\d+)?) \/10\*\*.*?\[Visit[^\]]*\]\(([^)]+)\)/m) || fail('no lead line for ' + name);
  const row = rows[i] || fail('no table row for ' + name);
  if (!row[0].includes(name)) fail(`table row ${i + 1} is ${row[0]}, review is ${name}`);
  const initial = (row[0].match(/`([^`]+)`/) || [, name.slice(0, 2)])[1];
  const get = c => (col(c) >= 0 ? row[col(c)] : '');
  const afterLead = b.slice(b.indexOf(lead[0]) + lead[0].length);
  const bullet = (lab, optional) => { const m = b.match(new RegExp('^- \\*\\*' + lab + ':\\*\\* (.+)$', 'm')); return m ? clean(m[1], name + ' ' + lab) : optional ? '' : fail(name + ' missing ' + lab); };
  // All labelled fields in written order, except the score line. "- **LABEL:** text" is a text field;
  // "- **LABEL:**" followed by indented "  - item" lines is a bullet field (STANDOUT FEATURES, PROS, CONS).
  const fields = []; const bl = b.split('\n');
  for (let k = 0; k < bl.length; k++) {
    const m = bl[k].match(/^- \*\*([A-Z][A-Z' ]+):\*\*\s*(.*)$/); if (!m || m[1] === 'SCORE BREAKDOWN') continue;
    if (m[2].trim()) { fields.push([m[1], clean(m[2], name + ' ' + m[1])]); continue; }
    const items = [];
    while (k + 1 < bl.length && (/^\s+[-*] /.test(bl[k + 1]) || (!bl[k + 1].trim() && /^\s+[-*] /.test(bl[k + 2] || '')))) { k++; if (bl[k].trim()) items.push(clean(bl[k].replace(/^\s+[-*] /, ''), name + ' ' + m[1])); }
    if (!items.filter(Boolean).length) fail(`${name}: field ${m[1]} has no text and no bullets`);
    fields.push([m[1], items.filter(Boolean)]);
  }
  const has = lab => fields.some(f => f[0] === lab);
  if (has('PROS') !== has('CONS')) fail(`${name}: PROS and CONS go together`);
  const sbLine = bullet('SCORE BREAKDOWN', true);
  const sb = sbLine ? sbLine.split(' · ').map(x => { const m = x.trim().match(/^(.*?)\s+(\d+(?:\.\d+)?)$/); return [m[1], +m[2]]; })
    : (baseTool(name) || fail(name + ': no SCORE BREAKDOWN line and no base content')).scores;
  let summary, summaryRest = null, more;
  const isPara = p => !/^\s*[-*] /.test(p) && !p.startsWith('<!--');
  if (afterLead.includes('<!-- END OF CARD -->')) {
    // New layout: card lead before the marker; below it, summary continuation, labelled fields, then extra paragraphs.
    const [cardPart, below] = afterLead.split('<!-- END OF CARD -->');
    summary = paras(cardPart).filter(isPara).map(p => clean(p, name + ' lead')).join(' ');
    const bp = paras(below); const firstField = bp.findIndex(p => p.startsWith('- **'));
    summaryRest = bp.slice(0, firstField < 0 ? bp.length : firstField).filter(isPara).map(p => clean(p, name + ' summary')).filter(Boolean);
    more = (firstField < 0 ? [] : bp.slice(firstField)).filter(isPara).map(p => clean(p, name + ' more')).filter(Boolean);
  } else {
    summary = clean(paras(afterLead)[0], name + ' summary');
    const sm = b.match(/<!-- SHOW MORE -->([\s\S]*?)<!-- \/SHOW MORE -->/);
    more = sm ? paras(sm[1]).map(p => clean(p, name + ' show more')).filter(Boolean) : [];
  }
  const sso = get('BUSINESS PLAN WITH SSO');
  const score = +lead[2];
  if (Math.abs(score - +get('SCORE')) > 1e-9) fail(`${name}: review score ${score} vs table ${get('SCORE')}`);
  return {
    id, name, initial, bestFor: lead[1], bestForShort: get('BEST FOR'), score,
    price: get('PRICING'), priceSort: priceNum(get('PRICING')), freeTier: /^yes/i.test(get('FREE TIER')), ...(/^yes$/i.test(get('FREE TIER')) ? {} : { freeLabel: get('FREE TIER') }), // only a "Yes..." free tier counts for the filter (Copilot Chat via paid M365 does not)
    deployment: get('DEPLOYMENT'), sso: sso ? /^(yes|enterprise)/i.test(sso) : (baseTool(name) ? !!baseTool(name).sso : fail(name + ': no SSO column and no base content')), ...(sso ? { ssoLabel: sso } : {}),
    site: lead[3], scores: sb, summary, ...(summaryRest ? { summaryRest } : {}),
    // The older 4-field layout needs all four; the CTO Club-style layout (page-structures 1.6) carries them in `fields`.
    ...(has('WHY WE PICKED IT') ? { whoFor: bullet("WHO IT'S FOR", true), pricingDetail: bullet('PRICING', true) }
      : { whoFor: bullet("WHO IT'S FOR"), standout: bullet('STANDOUT FEATURE'), pricingDetail: bullet('PRICING'), limits: bullet('LIMITATIONS') }),
    fields, more
  };
});
for (const t of tools) for (const k of ['bestForShort', 'price', 'deployment']) if (!t[k]) fail(`${t.name}: empty table field ${k} (check the table header names)`);
if (tools.length !== rows.length) fail(`${tools.length} reviews vs ${rows.length} table rows`);
if (tools.length > (+process.env.TDE_MAX_TOOLS || 7)) fail(`${tools.length} tools: the user's rule is at most 7`);

// quick picks (need tool ids)
const quickPicks = qpLines.map(l => { const m = l.match(/^- \*\*(.+?)\*\* · `[^`]+` \*\*(.+?)\*\* · (.+?) · \[Visit/) || fail('bad quick pick ' + l); const t = tools.find(x => x.name === m[2]) || fail('quick pick not ranked: ' + m[2]); return { id: t.id, label: m[1], line: m[3] }; });

// ---- also considered
const ac = opt('ALSO CONSIDERED');
const alsoH2 = h2Opt(ac);
const also = ac.split('\n').filter(l => l.startsWith('- ')).map(l => { const m = l.match(/^- `([^`]+)` \*\*(.+?)\*\*: (.+)$/) || fail('bad also line ' + l); return { name: m[2], initial: m[1], why: clean(m[3], 'also ' + m[2]) }; });

// ---- how to choose
const hc = opt('HOW TO CHOOSE');
const [ch2, ch2m] = splitMuted(h2Opt(hc));
const steps = hc.split('\n').filter(l => /^\d+\. \*\*/.test(l)).map(l => { const m = l.match(/^\d+\. \*\*(.+?)\*\* (.+)$/); return { title: m[1], body: clean(m[2], 'how to choose: ' + m[1]) }; });

// ---- FAQ, author, CTA
const fq = section('FAQ');
const faqs = []; const fqre = /^\*\*(.+\?)\*\*\n([\s\S]+?)(?=\n\s*\n|$)/gm; let fm2;
const fqBody = fq.slice(0, fq.indexOf('**About the author**') > 0 ? fq.indexOf('**About the author**') : undefined);
while ((fm2 = fqre.exec(fqBody))) faqs.push({ q: fm2[1].trim(), a: clean(fm2[2].trim(), 'FAQ: ' + fm2[1]) });
const authorP = (fq.match(/\*\*About the author\*\*\s*\n\s*\n(.+)/) || fail('no author'))[1];
const am = authorP.match(/^(.+?), (.+?)\. (.+)$/);
const ctaM = fq.match(/^\*\*(.+?\?) (.+?)\*\* (.+?)(?: Get your tool listed.*)?$/m) || fail('no CTA');

const out = {
  cat: fmv('category') || 'ai',
  crumb: (fmv('seo_title') || h1Full).split(' | ')[0],
  updated, h1, h1Muted, dek, meta,
  seo: { title: fmv('seo_title'), description: fmv('meta_description'), canonical: fmv('canonical') || (fmv('url') ? 'https://thedevedit.com' + fmv('url') : ''), datePublished, dateModified: fmv('last_updated') || datePublished },
  author: { name: am[1], role: am[2], bio: am[3] },
  trust, shortAnswer,
  toc: [
    { href: '#summary', label: 'The short answer' }, { href: '#how-we-evaluated', label: 'How we evaluated' }, { href: '#compare', label: 'Comparison table' },
    { href: '#reviews', label: reviewsH2 }, { href: '#choose', label: 'How to choose' }, { href: '#faq', label: 'FAQ' }
  ],
  quickPicks,
  method: { h2: mh2, h2Muted: mh2m, body: beforeT, rubric, after: afterT },
  table: { h2: tableH2, note: tableNote },
  filters, reviewsH2, tools,
  also: { h2: alsoH2, items: also },
  choose: { h2: ch2, h2Muted: ch2m, steps },
  faqs,
  cta: { title: ctaM[1], body: (ctaM[2] + ' ' + ctaM[3]).trim(), label: 'Get your tool listed', href: '/submit-a-tool/' }
};
for (const [k, v] of Object.entries({ seo_title: out.seo.title, meta_description: out.seo.description, canonical: out.seo.canonical })) if (!v) fail('frontmatter missing ' + k);
fs.writeFileSync(outPath, `// Generated from ${inPath.split(/[\\/]/).slice(-2).join('/')} by final-to-content.mjs. Edit final.md, not this file.\nexport default ${JSON.stringify(out, null, 1)};\n`);
console.log(`wrote ${outPath}: ${tools.length} tools, ${faqs.length} FAQs, ${also.length} also-considered`);
if (dropped.length) { console.error('Left out (pending links):'); dropped.forEach(x => console.error(' - ' + x)); }
