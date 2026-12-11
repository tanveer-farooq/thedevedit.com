// Fills a review page in the "Split" layout (reference /ollama-review/, page-structures.md section 2) from a draft or
// final.md written in the shape of tech-listicle-team/review-shape.md. The page's own index.html (Tanveer's placeholder)
// is the template: head styles, logo, author box and CTA stay; content blocks, score card and head meta are replaced.
// Usage: node build-review-page.mjs <final.md> <page index.html> [out.html]   (out defaults to the page file)
import fs from 'fs';
import { fixLinks } from './fix-links.mjs';

const [, , mdPath, pagePath, outArg] = process.argv;
if (!mdPath || !pagePath) { console.error('Usage: node build-review-page.mjs <final.md> <page index.html> [out.html]'); process.exit(2); }
const outPath = outArg || pagePath;
const src = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
let page = fs.readFileSync(pagePath, 'utf8').replace(/\r\n/g, '\n');
const die = m => { console.error('Error: ' + m); process.exit(1); };

if (!src.startsWith('---\n')) die('no frontmatter');
const fmEnd = src.indexOf('\n---', 4); const fm = src.slice(4, fmEnd); const body = src.slice(fmEnd + 4).replace(/<!--[\s\S]*?-->/g, '');
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/\s+#.*$/, '').replace(/^"(.*)"$/, '$1') : ''; };
const TOOL = fmv('tool'); if (!TOOL) die('frontmatter needs tool');
const parts = body.split(/^`\/\/ ([A-Z ,'&-]+)`\s*$/m);
const head = parts[0]; const S = {}; for (let i = 1; i < parts.length; i += 2) S[parts[i].trim()] = parts[i + 1].trim();
for (const k of ['AT A GLANCE', 'VERDICT', 'THE REVIEW', 'PRICING', 'PROS AND CONS', 'SCORE BREAKDOWN', 'ALTERNATIVES', 'FAQ'])
  if (!S[k]) die(`section \`// ${k}\` missing`);
const h1 = (head.match(/^# (.+)$/m) || [])[1]; if (!h1) die('no H1');
const blocksOf = s => s.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
const dek = blocksOf(head.replace(/^# .+$/m, ''))[0]; if (!dek) die('no dek under the H1');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PEND = /\[LINK PENDING:[^\]]*\]/;
const dropPending = t => PEND.test(t) ? (t.match(/[^.!?]+(?:[.!?]+["”’)\]]*|$)\s*/g) || [t]).filter(s => !PEND.test(s)).join('').trim() : t;
function md(t0) {
  const t = dropPending(String(t0 ?? '').trim()); const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g; let out = '', last = 0, m;
  while ((m = re.exec(t))) {
    out += esc(t.slice(last, m.index));
    if (m[1] != null) out += `<strong>${esc(m[1])}</strong>`;
    else if (m[4] != null) out += `<code>${esc(m[4])}</code>`;
    else { const href = m[3], own = /^\//.test(href) || /^https?:\/\/(www\.)?thedevedit\.com\//.test(href);
      out += own ? `<a href="${esc(href.replace(/^https?:\/\/(www\.)?thedevedit\.com/, ''))}">${esc(m[2])}</a>` : `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(m[2])}</a>`; }
    last = re.lastIndex;
  }
  return out + esc(t.slice(last));
}
const plain = t => dropPending(String(t ?? '')).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\s+/g, ' ').trim();
const table = s => s.split('\n').filter(l => /^\|/.test(l.trim()) && !/^\|\s*:?-/.test(l.trim())).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
const paras = s => blocksOf(s).filter(b => !/^\|/.test(b) && !/^#/.test(b) && !/^\s*[-*] /.test(b));
const bullets = s => s.split('\n').filter(l => /^\s*[-*] /.test(l)).map(l => l.replace(/^\s*[-*] /, ''));
const sec = id => { const m = page.match(new RegExp(`<section id="${id}"[^>]*>[\\s\\S]*?</section>`)); if (!m) die(`template has no section #${id}`); return m[0]; };
const replaceSec = (id, html) => { page = page.replace(sec(id), () => html); };
if (!new RegExp(`<span class="sb-n"><span class="kick">Our score</span><b>${TOOL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</b>`).test(page)) die(`score card does not name "${TOOL}"`);

// ---- score table (needed for the ring and glance)
const st = table(S['SCORE BREAKDOWN']); const [, ...strows] = st;
const crit = strows.filter(r => !/^total$/i.test(r[0])), totRow = strows.find(r => /^total$/i.test(r[0]));
if (crit.length < 4) die('score table needs 4 or more criteria');
if (!totRow) die('score table needs a Total row');
const ws = crit.map(r => parseFloat(r[1]) / 100), sc = crit.map(r => parseFloat(r[2]));
if (sc.some(isNaN) || ws.some(isNaN)) die('score table has a non-number weight or score');
if (Math.abs(ws.reduce((a, b) => a + b, 0) - 1) > 1e-6) die('weights do not add up to 100%');
const total = Math.round(sc.reduce((a, s, k) => a + s * ws[k], 0) * 10 + 1e-9) / 10;
if (Math.abs(total - parseFloat(totRow[2])) > 1e-9) die(`Total row says ${totRow[2]}, weighted total is ${total.toFixed(1)}`);
const T = total.toFixed(1), pct = Math.round(total * 10);
const rules = bullets(S['SCORE BREAKDOWN']).filter(b => /^Rule:/.test(b)).map(b => b.replace(/^Rule:\s*/, ''));
if (rules.length < crit.length) die(`${crit.length} criteria but ${rules.length} "Rule:" lines`);

// ---- score card (sidebar): ring, glance rows, Visit button
page = page.replace(/<span role="img" aria-label="[^"]*" class="ring "[^>]*><span class="ring-in"><b>[^<]*<\/b>(?:<small>[^<]*<\/small>)?<\/span><\/span>/,
  () => `<span role="img" aria-label="Score ${T} out of 10" class="ring " style="background:conic-gradient(var(--ringc) ${pct}%,var(--ringt) 0)"><span class="ring-in"><b>${T}</b><small>/10</small></span></span>`);
const glance = table(S['AT A GLANCE']).slice(1).filter(r => r[0] && !/^score$/i.test(r[0]));
if (glance.length < 4) die('at a glance needs 4 or more rows');
page = page.replace(/<dl>[\s\S]*?<\/dl>/, () => `<dl>${glance.map(r => `<div><dt>${esc(r[0])}</dt><dd class="rt">${md(r[1])}</dd></div>`).join('')}<div><dt>Score</dt><dd class="rt">${T} /10</dd></div></dl>`);
const vu = fmv('visit_url'), vl = fmv('visit_label'); if (!vu || !vl) die('frontmatter needs visit_url and visit_label');
page = page.replace(/(<div class="glance" id="glance">[\s\S]*?<\/dl><\/div>)(?:<a class="btn"[^>]*>[\s\S]*?<\/a>)?(<\/div>)/, (_, a, b) => `${a}<a class="btn" href="${esc(vu)}" target="_blank" rel="noopener">Visit ${esc(vl)} </a>${b}`);

// ---- header
page = page.replace(/<p class="dek rt">[\s\S]*?<\/p>/, () => `<p class="dek rt">${md(dek)}</p>`);
const words = plain(body.replace(/^\|.*$/gm, l => l.replace(/\|/g, ' '))).split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
const upd = fmv('last_updated') || new Date().toISOString().slice(0, 10);
const d = new Date(upd + 'T12:00:00Z'); const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const updLabel = `${MON[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2, '0')}, ${d.getUTCFullYear()}`;
page = page.replace(/(<div class="by">[\s\S]*?<span class="kick">)[^<]*(<\/span>)/, (_, a, b) => `${a}Updated ${updLabel} · ${Math.max(1, Math.round(words / 225))} min read · reviewed from official docs and pricing${b}`);

// ---- verdict
replaceSec('verdict', `<section id="verdict" class="short"><span class="kick">Verdict</span><p class="rt">${md(paras(S.VERDICT).join(' '))}</p></section>`);

// ---- the review: ### rows
const rv = [...S['THE REVIEW'].matchAll(/^### (.+)\n+([\s\S]*?)(?=^### |(?![\s\S]))/gm)].map(m => ({ h: m[1].trim(), t: m[2].trim() }));
if (rv.length < 4) die('the review needs 4 rows');
const specBody = t => { const b = bullets(t), p = paras(t); return [...p.map(x => `<p>${md(x)}</p>`), ...(b.length ? [`<ul>${b.map(x => `<li>${md(x)}</li>`).join('')}</ul>`] : [])].join(''); };
replaceSec('the-review', `<section id="the-review" class="panel"><h2>The review</h2>${rv.map(r => `<div class="spec"><h3>${esc(r.h)}</h3><div class="spec-b rt">${specBody(r.t)}</div></div>`).join('')}</section>`);

// ---- pricing
{
  const bl = blocksOf(S.PRICING); const ti = bl.findIndex(b => /^\|/.test(b)); if (ti < 0) die('pricing has no table');
  const rows = table(bl[ti]).slice(1); if (rows.length < 2) die('pricing needs 2 or more plans');
  const note = bl.filter((b, i) => i !== ti && !/^\|/.test(b)).join(' ');
  replaceSec('pricing', `<section id="pricing" class="panel"><h2>Pricing</h2><div class="pt">${rows.map(r => `<div class="pt-row"><b>${md(r[0])}</b><span class="pt-p">${md(r[1])}</span><span class="rt">${md(r[2] || '')}</span></div>`).join('')}</div>${note ? `<p class="note rt">${md(note)}</p>` : ''}</section>`);
}

// ---- pros and cons
{
  const get = lab => { const m = S['PROS AND CONS'].match(new RegExp(`^\\*\\*${lab}\\*\\*:?\\s*\\n((?:\\s*[-*] .+\\n?)+)`, 'm')); if (!m) die(`no "**${lab}**" list`); return bullets(m[1]); };
  replaceSec('pros-and-cons', `<section id="pros-and-cons" class="panel"><h2>Pros and cons</h2><div class="pc rt"><div class="pc-col pc-pros"><h3>Pros</h3><ul>${get('Pros').map(x => `<li>${md(x)}</li>`).join('')}</ul></div><div class="pc-col pc-cons"><h3>Cons</h3><ul>${get('Cons').map(x => `<li>${md(x)}</li>`).join('')}</ul></div></div></section>`);
}

// ---- score breakdown: rows, total, the rule behind each criterion
replaceSec('score-breakdown', `<section id="score-breakdown" class="panel"><h2>Score breakdown</h2><div class="bd">${crit.map((r, k) => `<div class="bd-row"><span>${esc(r[0])}</span><span class="w">${esc(r[1])}</span><span class="bar"><i style="width:${Math.round(sc[k] * 10)}%"></i></span><b>${sc[k].toFixed(1)}</b></div>`).join('')}<div class="bd-total"><span>Total</span><span class="w">100%</span><b>${T}<small>/10</small></b></div></div><div class="score-why">${rules.map(r => { const m = r.match(/^([^:]+):\s*([\s\S]+)$/); return `<div class="spec"><h3>${esc(m ? m[1].trim() : 'Rule')}</h3><div class="spec-b rt"><p>${md(m ? m[2] : r)}</p></div></div>`; }).join('')}</div><p class="total-l rt">How we score: each criterion is rated 1 to 10 from vendor docs and pricing pages, then weighted.</p></section>`);

// ---- alternatives: "- **Name**: line"
{
  const alts = bullets(S.ALTERNATIVES).map(b => b.match(/^\*\*(.+?)\*\*:?\s*(.*)$/)).filter(Boolean);
  if (alts.length < 2) die('alternatives needs 2 to 3 "- **Name**: line" bullets');
  const ini = n => { const w = plain(n).split(/\s+/); return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).replace(/^./, c => c.toUpperCase()); };
  replaceSec('alternatives', `<section id="alternatives" class="panel"><h2>Alternatives</h2><div class="alts">${alts.map(([, n, t]) => `<div class="alt"><span class="lg"><span class="lg-ini">${esc(ini(n))}</span></span><div class="alt-t"><b>${md(n)}</b><span class="rt">${md(t)}</span></div></div>`).join('')}</div></section>`);
}

// ---- FAQ
const faqText = S.FAQ.split(/^\*\*About the author\*\*/m)[0];
const faqs = [...faqText.matchAll(/^\*\*(.+\?)\*\*\s*\n([\s\S]*?)(?=\n\*\*.+\?\*\*|(?![\s\S]))/gm)].map(m => ({ q: m[1].trim(), a: blocksOf(m[2]).join(' ') })).filter(f => plain(f.a));
if (faqs.length < 4 || faqs.length > 5) die(`${faqs.length} FAQs (want 4 to 5)`);
{
  const h2 = (sec('faq').match(/<h2>[\s\S]*?<\/h2>/) || [`<h2>FAQs about ${esc(TOOL)}</h2>`])[0];
  replaceSec('faq', `<section id="faq" class="panel">${h2}<div class="faq">${faqs.map((f, i) => `<details class="tl-faq"${i === 0 ? ' open="{{ yes }}"' : ''}><summary><h3>${esc(f.q)}</h3><span class="tl-sign" aria-hidden="true"></span></summary><p class="rt">${md(f.a)}</p></details>`).join('')}</div></section>`);
}

// ---- head
const seoTitle = fmv('seo_title') || `${h1} | TheDevEdit`, desc = fmv('meta_description'), canon = fmv('canonical') || `https://thedevedit.com${fmv('url')}`;
if (!desc) die('meta_description is empty');
page = page.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(seoTitle)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${esc(desc)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, () => `<link rel="canonical" href="${esc(canon)}">`);
if (!/<meta name="robots" content="noindex">/.test(page)) die('template is not noindex');
{
  const m = page.match(/<script type="application\/ld\+json">\n([\s\S]*?)\n<\/script>/); if (!m) die('template has no JSON-LD');
  const ld = JSON.parse(m[1]); const art = ld['@graph'].find(g => g['@type'] === 'Article');
  Object.assign(art, { headline: h1, description: desc, dateModified: upd, mainEntityOfPage: canon });
  ld['@graph'] = [art, { '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) }];
  page = page.replace(m[0], () => `<script type="application/ld+json">\n${JSON.stringify(ld, null, 1).replace(/</g, '\\u003c')}\n</script>`);
}

// ---- checks
const mainHtml = page.slice(page.indexOf('<aside'), page.indexOf('</main>'));
const left = mainHtml.match(/Coming soon|coming soon|review in progress|Answer coming soon|Criteria coming soon/g);
if (left) die(`placeholder text left: ${[...new Set(left)].join(', ')}`);
if (/>—</.test(mainHtml)) die('an empty "—" cell is left');
fs.writeFileSync(outPath, fixLinks(page).page); // links rule: page-structures.md section 0
console.log(`wrote ${outPath}: score ${T}/10, ${crit.length} criteria, ${faqs.length} FAQs, about ${words} words`);
