// Builds one ALTERNATIVES page (page-structures.md section 4, the "Switch" layout of /pinecone-alternatives/) from its
// audited final.md, as one self-contained static file. The head (fonts, styles, helmet) and the closing markup are
// copied from /pinecone-alternatives/index.html, so every alternatives page keeps the reference markup and only the
// content changes. Text is copied word for word; [NEEDS HUMAN INPUT ...] lines and sentences that carry a
// [LINK PENDING ...] marker are left off the page, and a [NEEDS SOURCE] marker stops the build.
// The draft shape it reads is the one lint-draft.mjs enforces for alternatives (2-paragraph opening summary above
// <!-- END OF CARD -->, SWITCH IF / STAY WITH <TOOL> IF, a "(reference)" first table row, "What we check" column).
// Usage: node build-alternatives-page.mjs <final.md> <out index.html>
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { fixLinks } from './fix-links.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('Usage: node build-alternatives-page.mjs <final.md> <out index.html>'); process.exit(2); }
const die = m => { console.error('Error: ' + m); process.exit(1); };
const C = await import(pathToFileURL(path.join(ROOT, 'content.js')).href);

const md = fs.readFileSync(src, 'utf8').replace(/\r\n/g, '\n');
if (/\[NEEDS SOURCE/.test(md)) die('final.md still has a [NEEDS SOURCE] marker');

// ---- frontmatter and page identity
const fmm = md.match(/^---\n([\s\S]*?)\n---\n/) || die('no frontmatter');
const fm = fmm[1];
const body = md.slice(fmm[0].length);
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''; };
const url = fmv('url') || `/${fmv('slug')}/`;
const canonical = fmv('canonical') || `https://thedevedit.com${url}`;
const item = C.ITEMS.find(i => i.type === 'alternatives' && i.url === url) || die(`${url} is not an alternatives post in content.js`);
const TOOL = item.tool;
const cat = C.catBySlug(item.cat);
const author = C.AUTHORS.find(a => a.name === fmv('author')) || die(`unknown author "${fmv('author')}" (AUTHORS in content.js)`);
const seoTitle = fmv('seo_title') || die('frontmatter has no seo_title');
const meta = fmv('meta_description') || die('frontmatter has no meta_description');

// ---- text helpers
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => String(s).replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\s+/g, ' ').trim();
const idOf = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>';
const dropPending = s => !/\[LINK PENDING/.test(s) ? s
  : s.split(/(?<=[.!?]["”)]?)\s+(?=[A-Z"“(\[*`])/).filter(x => !/\[LINK PENDING/.test(x)).join(' ');
const link = (text, href) => {
  const ext = /^https?:/.test(href);
  return `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
};
// Inline markdown: links, bold, code. Everything else is escaped text.
const inline = s => {
  s = dropPending(String(s)).trim();
  let o = '', last = 0;
  for (const m of s.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g)) {
    o += esc(s.slice(last, m.index));
    if (m[1] !== undefined) o += link(inline(m[1]), m[2]);
    else if (m[3] !== undefined) o += `<strong>${inline(m[3])}</strong>`;
    else o += esc(m[4]);
    last = m.index + m[0].length;
  }
  return o + esc(s.slice(last));
};
const blocks = s => s.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
const isSkip = b => /^(<!--|\[NEEDS HUMAN INPUT|<a id=)/.test(b);
const EYE = /^`\/\/ [^`]+`/m;
const section = name => {
  const i = body.indexOf('`// ' + name + '`'); if (i < 0) return null;
  const rest = body.slice(i).replace(/^[^\n]*\n/, ''); const j = rest.search(EYE);
  return (j < 0 ? rest : rest.slice(0, j)).trim();
};
const need = (name) => section(name) ?? die(`section \`// ${name}\` missing`);
const h2Of = (s, what) => (s.match(/^## (.+)$/m) || die(`no H2 in ${what}`))[1].trim();
const tableRows = s => s.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*:?-/.test(l)).map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));

// ---- header
const h1 = (body.match(/^# (.+)$/m) || die('no H1'))[1].trim();
const afterH1 = blocks(body.slice(body.indexOf('# ' + h1) + h1.length + 2));
const dek = afterH1[0] || die('no dek after the H1');
const byline = afterH1.find(b => /min read/.test(b)) || '';
const readTime = (byline.match(/(\d+) min read/) || [, fmv('read_time').replace(/\D+/g, '') || die('no read time')])[1];
const priceDate = (byline.match(/prices checked ([A-Z][a-z]{2,8} \d{1,2}, \d{4})/) || die('byline has no "prices checked <Mon D, YYYY>"'))[1];
const upd = (body.match(/`UPDATED ([A-Z]{3} \d{1,2}, \d{4})`/) || [])[1]
  || (() => { const d = new Date((fmv('last_updated') || die('no UPDATED marker or last_updated')) + 'T00:00:00Z'); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).toUpperCase(); })();
const h1m = h1.match(/^(.*) (for \d{4})$/);

// ---- reviews (parsed first: the table and quick picks link to their anchors)
const rv = need('THE REVIEWS');
const rvH2 = h2Of(rv, 'THE REVIEWS');
const parts = rv.split(/^`#(\d+)`\s*`([^`]+)`.*$/m);
const tools = [];
for (let k = 1; k < parts.length; k += 3) {
  const rank = +parts[k], ini = parts[k + 1], b = parts[k + 2];
  const name = (b.match(/^###? (.+)$/m) || die(`review #${rank} has no H3`))[1].trim();
  const lead = b.match(/^\*\*(Best [^*]+)\*\*.*?\[(Visit [^\]]+?)\s*↗?\]\(([^)\s]+)\)/m) || die(`${name}: no lead line "**Best for …** · … · [Visit … ↗](url)"`);
  const after = b.slice(b.indexOf(lead[0]) + lead[0].length);
  if (!after.includes('<!-- END OF CARD -->')) die(`${name}: no <!-- END OF CARD --> marker`);
  const [cardPart, below] = after.split('<!-- END OF CARD -->');
  const summary = blocks(cardPart.replace(/^[^\n]*\n/, '')).filter(x => !isSkip(x));
  if (summary.length !== 2) die(`${name}: opening summary has ${summary.length} paragraphs (4.4 needs 2)`);
  const fields = {}; let cur = null;
  for (const l of below.split('\n')) {
    const m = l.match(/^- \*\*([A-Z][A-Z0-9'’ .&+-]+):\*\*\s*(.*)$/);
    if (m) { cur = { lab: m[1], text: m[2].trim(), items: [] }; fields[m[1]] = cur; continue; }
    if (!cur || !l.trim() || isSkip(l.trim())) continue;
    if (/^\s+[-*] /.test(l)) cur.items.push(l.replace(/^\s+[-*] /, '').trim());
    else if (!cur.items.length) cur.text += ' ' + l.trim();
  }
  const stayKey = Object.keys(fields).find(x => /^STAY WITH .+ IF$/.test(x));
  for (const f of ['WHY WE PICKED IT', "WHO IT'S FOR", 'STANDOUT FEATURES', 'PRICING', 'PROS', 'CONS', 'SWITCH IF']) if (!fields[f]) die(`${name}: field ${f} missing`);
  if (!stayKey) die(`${name}: field STAY WITH ${TOOL.toUpperCase()} IF missing`);
  tools.push({ rank, ini, name, id: 'alt-' + idOf(name), best: lead[1].trim(), visitLabel: lead[2].trim(), visit: lead[3], summary, fields, stay: fields[stayKey] });
}
if (!tools.length) die('no reviews found');
tools.forEach((t, i) => { if (t.rank !== i + 1) die(`review ranks out of order at ${t.name}`); });
const byName = n => tools.find(t => t.name === n) || tools.find(t => plain(n).startsWith(t.name)) || die(`"${n}" matches no reviewed tool`);

// ---- comparison table (right side of the Switching from card) and its notes
const ct = need('COMPARISON TABLE');
const ctH2 = h2Of(ct, 'COMPARISON TABLE');
const trows = tableRows(ct);
const hdr = trows[0].map(c => c.toUpperCase());
const col = re => { const i = hdr.findIndex(h => re.test(h)); if (i < 0) die(`table has no ${re} column`); return i; };
const cTool = col(/^TOOL/), cBest = col(/^BEST FOR/), cPrice = col(/^PRICING/), cFree = col(/^FREE TIER/);
const asOf = (trows[0][cPrice].match(/as of ([A-Z][a-z]{2,8} \d{4})/i) || die('PRICING column header needs "(as of Mon YYYY)"'))[1];
const rowsData = trows.slice(1).map(c => {
  const m = c[cTool].match(/^(?:#(\d+)\s+)?`([^`]+)`\s+(.+?)(\s*\(reference\))?$/) || die(`table row not understood: "${c[cTool]}"`);
  return { rank: m[1] ? +m[1] : null, ini: m[2], name: m[3].trim(), ref: !!m[4], best: c[cBest], price: c[cPrice], free: c[cFree] };
});
const ref = rowsData[0];
if (!ref || !ref.ref) die('first table row must be the tool being replaced, marked "(reference)"');
const listed = rowsData.slice(1);
if (listed.length !== tools.length) die(`table lists ${listed.length} tools, reviews ${tools.length}`);
const freeTxt = s => { const t = plain(s); return /^yes\b/i.test(t) ? t.replace(/^yes\b/i, 'Free tier') : /^no\b/i.test(t) ? t.replace(/^no\b/i, 'No free tier') : t; };
const notes = ct.split('\n').map(l => l.trim()).filter(l => l && !/^\|/.test(l) && !/^#/.test(l) && !isSkip(l));
// Logo from content.js LOGOS when the tool has one (as on /pinecone-alternatives/ since 746dbd3), else initials.
const lg = (ini, name) => C.LOGOS && C.LOGOS[name] ? `<span class="lg"><img src="${C.LOGOS[name]}" alt="" width="60" height="60"></span>` : `<span class="lg"><span class="lg-ini">${esc(ini)}</span></span>`;
const tbody = listed.map((r, i) => {
  const t = tools[i];
  if (plain(r.name) !== t.name) die(`table row ${i + 1} is "${plain(r.name)}", review #${i + 1} is "${t.name}"`);
  return `<tr><td class="n">${String(i + 1).padStart(2, '0')}</td><th scope="row" class="t"><a href="#${t.id}">${lg(r.ini, t.name)}<span class="nm"><b>${esc(t.name)}</b><small>${esc(t.best)}</small></span></a></th><td data-l="Pricing & free access as of ${asOf}">${inline(r.price)}<small class="fr-sub">${esc(freeTxt(r.free))}</small></td></tr>`;
}).join('');
const compare = `<section id="compare" class="from" aria-label="${esc(TOOL)} alternatives compared"><div class="fr-a"><span class="kick">Switching from</span>${lg(ref.ini, ref.name)}<b class="n">${esc(plain(ref.name))}</b><dl class="fr-f"><div><dt>Best for</dt><dd>${inline(ref.best)}</dd></div><div><dt>Pricing &amp; free access</dt><dd>${inline(ref.price)}<small class="fr-sub">${esc(freeTxt(ref.free))}</small></dd></div></dl></div><div class="fr-m"><span aria-hidden="true">→</span></div><div class="fr-b"><table class="ft"><caption><h2>${esc(ctH2)}</h2></caption><thead><tr><th scope="col" class="n" style="width:30px"><span class="sr-only">Rank</span></th><th scope="col" style="width:42%">Tool</th><th scope="col" style="width:48.0%">Pricing &amp; free access <small>as of ${esc(asOf)}</small></th></tr></thead><tbody>${tbody}</tbody></table></div><div class="fr-z">${notes.map(n => `<p>${inline(n)}</p>`).join('')}</div></section>`;

// ---- short answer and quick picks
const sa = need('THE SHORT ANSWER');
const saBlocks = blocks(sa).filter(b => !isSkip(b));
const saParas = saBlocks.filter(b => !/^[-*] /.test(b));
const picks = saBlocks.filter(b => /^[-*] /.test(b)).flatMap(b => b.split('\n').filter(l => /^[-*] /.test(l)).map(l => l.replace(/^[-*] /, '')));
if (picks.length !== 3) die(`${picks.length} quick picks (4.3 has 3)`);
const pickHtml = picks.map(p => {
  const seg = p.split(' · ');
  const label = plain(seg[0]); const nm = (seg[1].match(/\*\*([^*]+)\*\*/) || die(`quick pick without a bold name: "${p}"`))[1];
  const pini = (seg[1].match(/`([^`]+)`/) || [, byName(nm).ini])[1];
  const v = (seg[3] || '').match(/\]\(([^)\s]+)\)/) || die(`quick pick without a Visit link: "${p}"`);
  const t = byName(nm);
  return `<div class="pick"><span class="tag">${esc(label)}</span><div class="pk-t">${lg(pini, nm)}<b>${esc(nm)}</b></div><p class="rt">${inline(seg[2] || '')}</p><div class="pk-a"><a class="btn" href="${esc(v[1])}" target="_blank" rel="noopener">Visit site ${ARROW}</a><a class="rl" href="#${t.id}">Review →</a></div></div>`;
}).join('');
const answer = `<section id="answer" class="short"><span class="kick">The short answer</span>${saParas.map(p => `<p class="rt">${inline(p)}</p>`).join('')}</section><div class="picks">${pickHtml}</div>`;

// ---- listings
const fs1 = (h, f, cls = '') => {
  const inner = f.items.length ? `<ul>${f.items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>` : `<p>${inline(f.text)}</p>`;
  return `<div class="fs"><h4>${h}</h4><div class="fs-b rt${cls}">${inner}</div></div>`;
};
const listing = t => {
  const F = t.fields;
  const sheet = [fs1('Why we picked it', F['WHY WE PICKED IT']), fs1('Who it\'s for', F["WHO IT'S FOR"]), fs1('Standout features', F['STANDOUT FEATURES']),
    F.INTEGRATIONS ? fs1('Integrations', F.INTEGRATIONS) : '', fs1('Pricing', F.PRICING), fs1('Pros', F.PROS, ' fs-pc fs-p'), fs1('Cons', F.CONS, ' fs-pc fs-c')].join('');
  return `<article id="${t.id}" class="ix-i"><span class="ix-n" aria-hidden="true">${String(t.rank).padStart(2, '0')}</span><div class="ix-b"><div class="ix-k">${lg(t.ini, t.name)}<span class="kick">${esc(t.best)}</span></div><div class="ix-h"><h3>${esc(t.name)}</h3></div><div class="ix-sum">${t.summary.map(p => `<p class="rt">${inline(p)}</p>`).join('')}</div><div class="ix-sw rt"><div><h4>Switch if</h4><p>${inline(F['SWITCH IF'].text)}</p></div><div><h4>Stay with ${esc(TOOL)} if</h4><p>${inline(t.stay.text)}</p></div></div><div class="rv-a"><a class="btn" href="${esc(t.visit)}" target="_blank" rel="noopener">${esc(t.visitLabel)} ${ARROW}</a></div><div class="full"><div class="ix-x a4">${sheet}</div></div></div></article>`;
};
const reviews = `<section id="reviews" class="revs"><h2>${esc(rvH2)}</h2><div class="ix">\n${tools.map(t => '    ' + listing(t)).join('\n')}</div></section>`;

// ---- why teams switch
const why = need('WHY TEAMS SWITCH');
const whyItems = blocks(why).filter(b => /^[-*] /.test(b)).flatMap(b => b.split('\n').filter(l => /^[-*] /.test(l))).map(l => l.replace(/^[-*] /, ''));
if (whyItems.length !== 4) die(`${whyItems.length} reasons in WHY TEAMS SWITCH (4.5 has 4)`);
const whyHtml = whyItems.map((it, i) => {
  const m = it.match(/^\*\*([^*]+?):?\*\*:?\s*(.+)$/) || die(`reason without a bold title: "${it}"`);
  return `<div><span class="why-n">${String(i + 1).padStart(2, '0')}</span><b>${esc(m[1].trim())}</b><p class="rt">${inline(m[2])}</p></div>`;
}).join('');
const whySec = `<section id="why" class="panel"><h2>${esc(h2Of(why, 'WHY TEAMS SWITCH'))}</h2><div class="why">${whyHtml}</div></section>`;

// ---- how we evaluated: criterion name and "What we check" only (weights stay internal)
const hwe = need('HOW WE EVALUATED');
const hrows = tableRows(hwe);
const hh = hrows[0].map(c => c.toLowerCase());
const qi = hh.findIndex(h => h.startsWith('what we check'));
if (qi < 0) die('HOW WE EVALUATED table has no "What we check" column');
const hweLead = blocks(hwe).find(b => !/^(#|\||<|`)/.test(b) && !isSkip(b)) || die('HOW WE EVALUATED has no lead paragraph');
const method = `<section id="method" class="panel"><h2>${esc(h2Of(hwe, 'HOW WE EVALUATED'))}</h2><p class="lead rt">${inline(hweLead)}</p><div class="evs">${hrows.slice(1).map(r => `<div class="ev"><b>${esc(plain(r[0]))}</b><span class="rt">${inline(r[qi])}</span></div>`).join('')}</div></section>`;

// ---- FAQ, author box, CTA, more links
const faqSec = need('FAQ');
const faqH2 = h2Of(faqSec, 'FAQ');
const faqBody = faqSec.split(/^\*\*About the author\*\*/m)[0];
const qa = [];
for (const b of blocks(faqBody)) {
  const m = b.match(/^\*\*([^*]+\?)\*\*\s*\n?([\s\S]*)$/); if (!m) continue;
  qa.push({ q: m[1].trim(), a: m[2].replace(/\s*\n\s*/g, ' ').trim() });
}
if (qa.length < 4 || qa.length > 5) die(`${qa.length} FAQs (4.7: 4 to 5)`);
const faq = `<section id="faq" class="panel"><h2>${esc(faqH2)}</h2><div class="faq">${qa.map((x, i) => `<details class="tl-faq"${i === 0 ? ' open="{{ yes }}"' : ''}><summary><h3>${esc(x.q)}</h3><span class="tl-sign" aria-hidden="true"></span></summary><p class="rt">${inline(x.a)}</p></details>`).join('')}</div></section>`;
const first = author.name.split(' ')[0];
const abox = `<section class="abox panel"><img class="avatar avatar-lg" src="${author.photo}" alt="${esc(author.name)}" width="64" height="64" style="object-fit:cover"><div><span class="kick">About the author</span><b class="abox-n"><a href="/authors/${author.slug}/" style="color:inherit;text-decoration:none">${esc(author.name)}</a></b><p class="rt">${esc(author.card)} <a href="/authors/${author.slug}/" style="color:inherit;text-underline-offset:3px">More from ${esc(first)}</a></p></div></section>`;
const ctaText = (body.match(/^\*\*(Built an? [^*]+?\? Send it in\.)\*\*/m) || die('no "**Built a …? Send it in.**" CTA line'))[1];
const cta = `<section class="cta"><b>${esc(ctaText)}</b></section>`;
const moreLine = (body.match(/^More from TheDevEdit:.*$/m) || die('no "More from TheDevEdit:" line'))[0];
const more = `<section class="nextb"><p class="rt">${inline(moreLine.split(' · ').filter(x => !/\[LINK PENDING/.test(x)).join(' · '))}</p></section>`;

// ---- head and JSON-LD
const isoOf = u => { const d = new Date(u + ' UTC'); return isNaN(d) ? '' : d.toISOString().slice(0, 10); };
const datePublished = fmv('date_published') || fmv('last_updated') || isoOf(upd) || die('no publish date (last_updated or the UPDATED marker)');
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Article', headline: h1, description: meta, datePublished,
    author: { '@type': 'Person', name: author.name, url: `https://thedevedit.com/authors/${author.slug}/` },
    publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: canonical },
  { '@type': 'FAQPage', mainEntity: qa.map(x => ({ '@type': 'Question', name: plain(x.q), acceptedAnswer: { '@type': 'Answer', text: plain(dropPending(x.a)) } })) },
] };
const refHtml = fs.readFileSync(path.join(ROOT, 'pinecone-alternatives/index.html'), 'utf8').replace(/\r\n/g, '\n');
const a = refHtml.indexOf('<script src="/support.js"></script>'), b = refHtml.indexOf('<main class="one">'), z = refHtml.indexOf('    </main>');
if (a < 0 || b < 0 || z < 0) die('reference markup markers not found in /pinecone-alternatives/index.html');
const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(seoTitle)}</title>
<meta name="description" content="${esc(meta)}">
<link rel="canonical" href="${esc(canonical)}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1).replace(/</g, '\\u003c')}
</script>
`;
const header = `<header class="dh"><span class="kick blue">Alternatives · ${esc(cat.name)}</span><h1>${h1m ? `${esc(h1m[1])} <span class="dim">${esc(h1m[2])}</span>` : esc(h1)}</h1><p class="dek rt">${inline(dek)}</p><div class="by"><img class="avatar" src="${author.photo}" alt="" width="36" height="36" style="object-fit:cover"><span><b><a href="/authors/${author.slug}/" style="color:inherit;text-decoration:none">${esc(author.name)}</a></b><span class="kick">Updated ${esc(upd)} · ${readTime} min read · ${tools.length} alternatives reviewed · prices checked ${esc(priceDate)} · reviewed from official docs and pricing</span></span></div>
    </header>`;
const main = `<main class="one"><dc-import name="Breadcrumb" category="${cat.slug}" title="${esc(TOOL)} alternatives" hint-size="100%,18px"></dc-import>
    ${header}
    ${compare}
    ${answer}
    ${reviews}
    ${whySec}
    ${method}
    ${faq}
    ${abox}
    ${cta}
    ${more}
`;
const html = head + refHtml.slice(a, b) + main + refHtml.slice(z);
if (/\[(LINK PENDING|NEEDS)/.test(html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ''))) die('a marker survived into the page');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, fixLinks(html).page); // links rule: page-structures.md section 0
console.log(`built ${out}: ${tools.length} alternatives to ${TOOL}, ${qa.length} FAQs, ${Math.round(html.length / 1024)} KB`);
