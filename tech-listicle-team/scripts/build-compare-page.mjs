// Fills a comparison page in the "Duel" layout (reference /cursor-vs-github-copilot/, page-structures.md section 3)
// from a draft or final.md written in the shape of tech-listicle-team/compare-shape.md.
// The page's own index.html is the template: its head, styles, logos, Read review links, author box and
// "compare more" box stay as they are (Tanveer's placeholder markup); only the content blocks are replaced.
// Usage: node build-compare-page.mjs <final.md> <page index.html> [out.html]   (out defaults to the page file)
import fs from 'fs';
import { fixLinks } from './fix-links.mjs';
const { LOGOS } = await import(new URL('../../content.js', import.meta.url).href);

const [, , mdPath, pagePath, outArg] = process.argv;
if (!mdPath || !pagePath) { console.error('Usage: node build-compare-page.mjs <final.md> <page index.html> [out.html]'); process.exit(2); }
const outPath = outArg || pagePath;
const src = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
let page = fs.readFileSync(pagePath, 'utf8').replace(/\r\n/g, '\n');
const die = m => { console.error('Error: ' + m); process.exit(1); };

// ---- frontmatter and sections
if (!src.startsWith('---\n')) die('no frontmatter');
const fmEnd = src.indexOf('\n---', 4); const fm = src.slice(4, fmEnd); const body = src.slice(fmEnd + 4).replace(/<!--[\s\S]*?-->/g, '');
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/\s+#.*$/, '').replace(/^"(.*)"$/, '$1') : ''; };
const A = fmv('tool_a'), B = fmv('tool_b');
if (!A || !B) die('frontmatter needs tool_a and tool_b');
const parts = body.split(/^`\/\/ ([A-Z ,'&-]+)`\s*$/m);
const head = parts[0]; const S = {}; for (let i = 1; i < parts.length; i += 2) S[parts[i].trim()] = parts[i + 1].trim();
for (const k of ['VERDICT', 'AT A GLANCE', 'OVERVIEW', 'FEATURE BY FEATURE', 'PRICING', 'STRENGTHS AND WEAKNESSES', 'WHO SHOULD CHOOSE WHICH', 'FAQ'])
  if (!S[k]) die(`section \`// ${k}\` missing`);
const h1 = (head.match(/^# (.+)$/m) || [])[1]; if (!h1) die('no H1');
const blocksOf = s => s.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
const dek = blocksOf(head.replace(/^# .+$/m, ''))[0]; if (!dek) die('no dek under the H1');

// ---- inline markdown
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PEND = /\[LINK PENDING:[^\]]*\]/;
const dropPending = t => PEND.test(t) ? (t.match(/[^.!?]+(?:[.!?]+["”’)\]]*|$)\s*/g) || [t]).filter(s => !PEND.test(s)).join('').trim() : t;
function md(t0) {
  const t = dropPending(String(t0 ?? '').trim()); const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g; let out = '', last = 0, m;
  while ((m = re.exec(t))) {
    out += esc(t.slice(last, m.index));
    if (m[1] != null) out += `<strong>${esc(m[1])}</strong>`;
    else if (m[4] != null) out += `<code>${esc(m[4])}</code>`;
    else {
      const href = m[3], own = /^\//.test(href) || /^https?:\/\/(www\.)?thedevedit\.com\//.test(href);
      out += own ? `<a href="${esc(href.replace(/^https?:\/\/(www\.)?thedevedit\.com/, ''))}">${esc(m[2])}</a>` : `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(m[2])}</a>`;
    }
    last = re.lastIndex;
  }
  return out + esc(t.slice(last));
}
const plain = t => dropPending(String(t ?? '')).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\s+/g, ' ').trim();
const table = s => s.split('\n').filter(l => /^\|/.test(l.trim()) && !/^\|\s*:?-/.test(l.trim())).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
const paras = s => blocksOf(s).filter(b => !/^\|/.test(b) && !/^#/.test(b));

// ---- template pieces
const sec = id => { const m = page.match(new RegExp(`<section id="${id}"[^>]*>[\\s\\S]*?</section>`)); if (!m) die(`template has no section #${id}`); return m[0]; };
const logos = [...page.match(/<div class="duel">[\s\S]*?<div class="duel-f">/)[0].matchAll(/<div class="ds">(<span class="lg">(?:<img[^>]*>|<span class="lg-ini">[^<]*<\/span>)<\/span>)<span class="ds-n">([^<]+)<\/span>/g)].map(m => ({ lg: m[1], name: m[2] }));
if (logos.length !== 2 || logos[0].name !== A || logos[1].name !== B) die(`duel card shows ${logos.map(l => l.name).join(' vs ')}, frontmatter says ${A} vs ${B}`);
// A tool with an entry in LOGOS (content.js) always shows that logo, even if the template still has its initials.
for (const l of logos) if (LOGOS[l.name]) {
  const img = `<span class="lg"><img src="${LOGOS[l.name]}" alt="" width="60" height="60"></span>`;
  page = page.replace(`<div class="ds">${l.lg}<span class="ds-n">${l.name}</span>`, () => `<div class="ds">${img}<span class="ds-n">${l.name}</span>`);
  l.lg = img;
}
const lgOf = n => logos.find(l => l.name === n).lg;
const replaceSec = (id, html) => { page = page.replace(sec(id), () => html); };
const rows = (cls, t) => {
  const [hdr, ...r] = t; if (!hdr || hdr.length < 3) die('table needs a label column plus one column per tool');
  if (hdr[1] !== A || hdr[2] !== B) die(`table columns are "${hdr[1]}" and "${hdr[2]}", expected "${A}" and "${B}"`);
  return `<div class="${cls}" role="table"><div class="ct-r ct-h" role="row"><span role="columnheader"></span><span role="columnheader">${esc(A)}</span><span role="columnheader">${esc(B)}</span></div>`
    + r.map(c => `<div class="ct-r" role="row"><span class="ct-k" role="rowheader">${md(c[0])}</span><span class="rt" role="cell" data-l="${esc(A)}">${md(c[1])}</span><span class="rt" role="cell" data-l="${esc(B)}">${md(c[2])}</span></div>`).join('') + '</div>';
};

// ---- verdict
replaceSec('verdict', `<section id="verdict" class="short"><span class="kick">Verdict</span><p class="rt">${md(paras(S.VERDICT).join(' '))}</p></section>`);

// ---- at a glance
replaceSec('glance', `<section id="glance" class="panel p-glance"><h2>At a glance</h2>${rows('ct ', table(S['AT A GLANCE']))}</section>`);

// ---- overview: "### Tool" then a paragraph
const ovs = [...S.OVERVIEW.matchAll(/^### (.+)\n+([\s\S]*?)(?=^### |\s*$(?![\s\S]))/gm)].map(m => ({ n: m[1].trim(), p: paras(m[2]).join(' ') }));
const ov = n => { const o = ovs.find(x => x.n === n); if (!o) die(`overview has no ### ${n}`); return `<div class="ov"><div class="ov-h">${lgOf(n)}<h3>${esc(n)}</h3></div><p class="rt">${md(o.p)}</p></div>`; };
replaceSec('overview', `<section id="overview" class="panel p-overview"><h2>Overview</h2><div class="two">${ov(A)}${ov(B)}</div></section>`);

// ---- feature by feature: "### Feature", paragraph(s), "**Winner:** Tool, reason." or "**Winner:** Tie."
const feats = [...S['FEATURE BY FEATURE'].matchAll(/^### (.+)\n+([\s\S]*?)(?=^### |(?![\s\S]))/gm)].map(m => {
  const bl = blocksOf(m[2]); const wi = bl.findIndex(b => /^\*\*Winner:?\*\*:?/.test(b)); if (wi < 0) die(`feature "${m[1]}" has no **Winner:** line`);
  const w = bl[wi].replace(/^\*\*Winner:?\*\*:?\s*/, '').trim();
  const who = /^Tie\b/i.test(w) ? 't' : w.startsWith(A) ? 'a' : w.startsWith(B) ? 'b' : die(`feature "${m[1]}": winner "${w}" is not ${A}, ${B} or Tie`);
  const name = who === 't' ? 'Tie' : who === 'a' ? A : B, rest = w.slice(name.length).replace(/^[,.]?\s*/, '').replace(/\.$/, '');
  return { h: m[1].trim(), body: bl.filter((_, i) => i !== wi), who, name, rest };
});
if (feats.length < 4) die(`only ${feats.length} features (want 5 to 6)`);
const featHtml = feats.map(f => `<div class="feat"><h3>${esc(f.h)}</h3><div class="feat-b">${f.body.map(p => `<p class="rt">${md(p)}</p>`).join('')}<p class="win w${f.who} rt"><span class="win-l">Winner</span> <span><b>${esc(f.name)}</b>${f.rest ? ', ' + md(f.rest) : ''}.</span></p></div></div>`).join('\n    ');
replaceSec('features', `<section id="features" class="panel p-features"><h2>Feature by feature</h2><div class="feats">\n    ${featHtml}</div></section>`);
const n = { a: feats.filter(f => f.who === 'a').length, t: feats.filter(f => f.who === 't').length, b: feats.filter(f => f.who === 'b').length };
page = page.replace(/<div class="tally">[\s\S]*?<\/div><\/div><\/div><\/div>/, () => `<div class="tally"><span class="kick">Feature wins</span><div class="tl-b" aria-hidden="true">${[['a', 'ta'], ['t', 'tt'], ['b', 'tb']].filter(([k]) => n[k]).map(([k, c]) => `<i class="${c}" style="flex:${n[k]}"></i>`).join('')}</div><div class="tl-l"><span><b>${n.a}</b> ${esc(A)}</span><span><b>${n.t}</b> tied</span><span><b>${n.b}</b> ${esc(B)}</span></div></div></div></div>`);

// ---- pricing: note, table, note
{
  const bl = blocksOf(S.PRICING); const ti = bl.findIndex(b => /^\|/.test(b)); if (ti < 0) die('pricing has no table');
  const before = bl.slice(0, ti).join(' '), after = bl.slice(ti + 1).join(' ');
  replaceSec('pricing', `<section id="pricing" class="panel p-pricing"><h2>Pricing</h2>${before ? `<p class="note rt">${md(before)}</p>` : ''}${rows('ct ct-p', table(bl[ti]))}${after ? `<p class="note rt">${md(after)}</p>` : ''}</section>`);
}

// ---- strengths and weaknesses: four "**<Tool> pros|cons**" lists
{
  const get = lab => { const m = S['STRENGTHS AND WEAKNESSES'].match(new RegExp(`^\\*\\*${lab.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\*\\*:?\\s*\\n((?:\\s*[-*] .+\\n?)+)`, 'm')); if (!m) die(`strengths: no "**${lab}**" list`); return m[1].split('\n').filter(l => /^\s*[-*] /.test(l)).map(l => l.replace(/^\s*[-*] /, '')); };
  const box = (cls, lab) => `<div class="pc-col ${cls}"><h3>${esc(lab)}</h3><ul class="rt">${get(lab).map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`;
  replaceSec('strengths', `<section id="strengths" class="panel p-strengths"><h2>Strengths and weaknesses</h2><div class="pc">${box('pc-pros', `${A} pros`)}${box('pc-pros', `${B} pros`)}</div><div class="pc">${box('pc-cons', `${A} cons`)}${box('pc-cons', `${B} cons`)}</div></section>`);
}

// ---- who should choose which: "**Choose <Tool> if** sentence."
{
  const ch = t => { const m = S['WHO SHOULD CHOOSE WHICH'].match(new RegExp(`\\*\\*Choose ${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} if:?\\*\\*:?\\s*([\\s\\S]*?)(?=\\n\\s*\\n|\\*\\*Choose |$)`)); if (!m) die(`no "**Choose ${t} if**" line`); return `<div class="ch"><div class="ov-h">${lgOf(t)}<h3>Choose ${esc(t)} if</h3></div><div class="rt ch-b"><p>${md(m[1].trim())}</p></div></div>`; };
  replaceSec('choose', `<section id="choose" class="panel p-choose"><h2>Who should choose which</h2><div class="two">${ch(A)}${ch(B)}</div></section>`);
}

// ---- FAQ: "**Question?**" then the answer, up to "**About the author**"
const faqText = S.FAQ.split(/^\*\*About the author\*\*/m)[0];
const faqs = [...faqText.matchAll(/^\*\*(.+\?)\*\*\s*\n([\s\S]*?)(?=\n\*\*.+\?\*\*|(?![\s\S]))/gm)].map(m => ({ q: m[1].trim(), a: blocksOf(m[2]).join(' ') })).filter(f => plain(f.a));
if (faqs.length < 4 || faqs.length > 5) die(`${faqs.length} FAQs (want 4 to 5)`);
{
  const h2 = (sec('faq').match(/<h2>[\s\S]*?<\/h2>/) || [`<h2>FAQs about ${esc(A)} vs ${esc(B)}</h2>`])[0];
  replaceSec('faq', `<section id="faq" class="panel">${h2}<div class="faq">${faqs.map((f, i) => `<details class="tl-faq"${i === 0 ? ' open="{{ yes }}"' : ''}><summary><h3>${esc(f.q)}</h3><span class="tl-sign" aria-hidden="true"></span></summary><p class="rt">${md(f.a)}</p></details>`).join('')}</div></section>`);
}

// ---- header: dek and byline line
page = page.replace(/<p class="dek rt">[\s\S]*?<\/p>/, () => `<p class="dek rt">${md(dek)}</p>`);
const words = plain(body.replace(/^\|.*$/gm, l => l.replace(/\|/g, ' '))).split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
const upd = fmv('last_updated') || new Date().toISOString().slice(0, 10);
const d = new Date(upd + 'T12:00:00Z'); const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const updLabel = `${MON[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2, '0')}, ${d.getUTCFullYear()}`;
page = page.replace(/(<div class="by">[\s\S]*?<span class="kick">)[^<]*(<\/span>)/, (_, a, b) => `${a}Updated ${updLabel} · ${Math.max(1, Math.round(words / 225))} min read · reviewed from official docs and pricing${b}`);

// ---- head: title, description, JSON-LD (Article keeps the template's author and datePublished; FAQPage added)
const seoTitle = fmv('seo_title') || `${h1} | TheDevEdit`, desc = fmv('meta_description'), canon = fmv('canonical') || `https://thedevedit.com${fmv('url')}`;
if (!desc) die('meta_description is empty');
page = page.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(seoTitle)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(desc)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, () => `<link rel="canonical" href="${esc(canon)}">`);
{
  const m = page.match(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/); if (!m) die('template has no JSON-LD');
  const ld = JSON.parse(m[1]); const art = ld['@graph'].find(g => g['@type'] === 'Article');
  Object.assign(art, { headline: h1, description: desc, dateModified: upd, mainEntityOfPage: canon });
  ld['@graph'] = [art, { '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) }];
  page = page.replace(m[0], () => `<script type="application/ld+json">\n${JSON.stringify(ld, null, 1).replace(/</g, '\\u003c')}\n</script>`);
}
page = page.replace(/<!-- Comparison, "Duel" layout:([^>]*?) Placeholder: content coming soon\. -->/, '<!-- Comparison, "Duel" layout:$1 -->');

// ---- checks
const mainHtml = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
const left = (mainHtml.match(/Coming soon|coming soon|To be decided|comparison in progress|Prices coming soon|Answer coming soon/g) || []);
if (left.length) die(`placeholder text left: ${[...new Set(left)].join(', ')}`);
if (/>—</.test(mainHtml)) die('an empty "—" cell is left');
if (/\b\d{1,2}(?:\.\d)?\s*\/\s*10\b/.test(plain(mainHtml.replace(/<[^>]+>/g, ' ')))) die('a score ("x/10") appears on the page');
fs.writeFileSync(outPath, fixLinks(page).page); // links rule: page-structures.md section 0
console.log(`wrote ${outPath}: ${feats.length} features (${n.a} ${A}, ${n.t} tied, ${n.b} ${B}), ${faqs.length} FAQs, about ${words} words`);
