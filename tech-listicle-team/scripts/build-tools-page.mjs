// Builds one self-contained static page file from an approved article's content module.
// Usage: node build-tools-page.mjs <page-content.mjs> <page-head.html | -> <out index.html>
// If the content has a `seo` block ({ title, description, canonical, datePublished, dateModified?, robots? }),
// the head (meta + JSON-LD Article, ItemList, FAQPage) is generated from the content and the head file is ignored.
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { fixLinks } from './fix-links.mjs';
const [, , srcPath, headPath, outPath] = process.argv;
const contentPath = srcPath;
const d = (await import(pathToFileURL(srcPath).href)).default;
// Only Zaid Bin Ashraf and Sameer Misger write for the site (user, 2026-12-01); data in AUTHORS in /content.js.
const { AUTHORS, LOGOS } = await import(new URL('../../content.js', import.meta.url).href);
const AU = AUTHORS.find(a => a.name === (d.author || {}).name);
if (!AU) throw new Error(`author.name must be one of ${AUTHORS.map(a => a.name).join(', ')} (got "${(d.author || {}).name}")`);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = s => String(s ?? '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/`([^`]+)`/g, '$1');
function genHead() {
  const s = d.seo, url = s.canonical, headline = `${d.h1} ${d.h1Muted || ''}`.trim();
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url + '#article', headline, description: s.description, datePublished: s.datePublished, dateModified: s.dateModified || s.datePublished,
      author: { '@type': 'Person', name: AU.name, url: `https://thedevedit.com/authors/${AU.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: url },
    { '@type': 'ItemList', '@id': url + '#tools', name: headline, itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: d.tools.length,
      itemListElement: d.tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name })) },
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: d.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) }
  ] };
  return `<meta charset="utf-8">\n<meta name="robots" content="${esc(s.robots || 'noindex')}">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${esc(s.title)}</title>\n<meta name="description" content="${esc(s.description)}">\n<link rel="canonical" href="${esc(url)}">\n<script type="application/ld+json">\n${JSON.stringify(ld, null, 1).replace(/</g, '\\u003c')}\n</script>`;
}
const headExtra = d.seo ? genHead() : fs.readFileSync(headPath, 'utf8');
// --cite (user, 2026-11-18): no sentence-long anchors and far fewer inline links. A link stays inline only when its
// anchor is 3 words or fewer, is not a quotation, is that URL's first inline use, and at least CITE_GAP words of text
// have passed since the last inline link. Every other source link becomes a numbered citation [n] that points to the
// Sources list under the FAQ. Words on the page never change.
const CITE = process.argv.includes('--cite'), CITE_GAP = 120;
const cites = new Map(), inlined = new Set(); let sinceLink = 1e9;
const wc = t => String(t).split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
const VERB_END = /\b(lists|says|notes|states|includes|offers|shows|adds|explains|confirms|describes|warns)$/i;
function link(anchor, href, dark, seen) {
  const ext = /^https?:/.test(href), own = !ext || /thedevedit\.com/.test(href);
  const a = () => `<a href="${esc(href)}"${ext && !own ? ' target="_blank" rel="noopener"' : ''} style="color:${dark ? '#fff' : '#121212'};text-underline-offset:3px">${esc(anchor)}</a>`;
  if (!CITE) return a();
  const short = wc(anchor) <= 3 && !/^["“‘']/.test(anchor.trim()) && !VERB_END.test(anchor.trim());
  if (short && !inlined.has(href) && sinceLink >= CITE_GAP) { inlined.add(href); sinceLink = 0; return a(); }
  if (own) return esc(anchor);
  if (!cites.has(href)) cites.set(href, cites.size + 1);
  const n = cites.get(href);
  if (seen.has(n)) return esc(anchor); seen.add(n);
  return `${esc(anchor)}<sup style="font-size:.68em;line-height:0;margin-left:1px"><a href="#src-${n}" aria-label="Source ${n}" style="color:${dark ? '#bdbdb5' : '#7f806f'};text-decoration:none">[${n}]</a></sup>`;
}
const srcLabel = u => { try { const x = new URL(u); const p = (x.hostname.replace(/^www\./, '') + decodeURIComponent(x.pathname)).replace(/\/$/, ''); return p.length > 72 ? p.slice(0, 69) + '…' : p; } catch { return u; } };
function md(src, dark) {
  const s = String(src ?? ''); const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g;
  let out = '', last = 0, m; const seen = new Set();
  while ((m = re.exec(s))) {
    const pre = s.slice(last, m.index); out += esc(pre); sinceLink += wc(pre);
    if (m[1] != null) { out += `<strong style="font-weight:600">${esc(m[1])}</strong>`; sinceLink += wc(m[1]); }
    else if (m[4] != null) out += `<code style="font-family:'JetBrains Mono',monospace;font-size:.9em;background:${dark ? '#2a2927' : '#F5F4F0'};padding:1px 4px">${esc(m[4])}</code>`;
    else { out += link(m[2], m[3], dark, seen); sinceLink += wc(m[2]); }
    last = re.lastIndex;
  }
  sinceLink += wc(s.slice(last));
  return out + esc(s.slice(last));
}
const sourcesHtml = () => !cites.size ? '' : `\n      <section id="sources" style="display:flex;flex-direction:column;gap:12px">
        <h2 style="margin:0;font-size:24px;line-height:1.2;font-weight:500;letter-spacing:-.02em">Sources</h2>
        <span style="font-size:13px;line-height:20px;color:#666">Official vendor pages we checked for this list. Numbers in the text point here.</span>
        <ol style="margin:0;padding-left:28px;display:flex;flex-direction:column;gap:4px;font-size:13px;line-height:20px;color:#4D4D4D">
${[...cites].map(([u, n]) => `          <li id="src-${n}" style="scroll-margin-top:24px"><a href="${esc(u)}" target="_blank" rel="noopener" style="color:#4D4D4D;text-underline-offset:3px;word-break:break-word">${esc(srcLabel(u))}</a></li>`).join('\n')}
        </ol>
      </section>`;
// Short paragraphs (user: no chunky paragraphs): split text at sentence ends, never inside a markdown link,
// bold run or parentheses, and group at most 2 sentences per paragraph. Words are never changed.
function sentences(src) {
  const s = String(src ?? '').trim(); const out = []; let depth = 0, bold = false, start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '*' && s[i + 1] === '*') { bold = !bold; i++; continue; }
    if (c === '[' || c === '(') { depth++; continue; }
    if ((c === ']' || c === ')') && depth > 0) { depth--; continue; }
    if ((c === '.' || c === '!' || c === '?') && depth === 0 && !bold) {
      let j = i + 1; while (j < s.length && /["”’]/.test(s[j])) j++;
      if (s[j] === ' ' && /[A-Z0-9"“\[(`*]/.test(s[j + 1] || '') && !/(?:\be\.g\.|\bi\.e\.|\bvs\.|\b[A-Z]\.[A-Z]\.|\bInc\.|\bNo\.)$/.test(s.slice(Math.max(0, i - 4), i + 1))) {
        out.push(s.slice(start, j).trim()); start = j + 1; i = j;
      }
    }
  }
  const last = s.slice(start).trim(); if (last) out.push(last);
  return out;
}
const words = s => String(s).replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter(Boolean).length;
const chunks = (src, n = 2) => { const ss = sentences(src); const out = []; for (let i = 0; i < ss.length; i += n) out.push(ss.slice(i, i + n).join(' ')); return out; };
// Card lead: the first sentence, plus the second when the first is short (about 25 to 40 words in the card).
function splitLead(src) {
  const ss = sentences(src); if (ss.length <= 1) return [ss.join(' '), ''];
  const take = words(ss[0]) < 22 && words(ss[0] + ' ' + ss[1]) <= 45 ? 2 : 1;
  return [ss.slice(0, take).join(' '), ss.slice(take).join(' ')];
}
const PBODY = 'margin:0;font-size:16px;line-height:26px;color:#3a3a3a;text-wrap:pretty';
const initialsOf = n =>n.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
// Inline SVG icons. The design-system Icon component rendered as an empty box on the live site (user screenshot, 2026-11-15).
const ICONS = { ArrowUpRight: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>', ArrowRightLine: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', Check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', ShieldCheck: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>', SortDescending: '<path d="M4 6h10"/><path d="M4 12h7"/><path d="M4 18h4"/><path d="M18 6v12"/><path d="M15 15l3 3 3-3"/>' };
const icon = (name, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:block">${ICONS[name] || ''}</svg>`;
const up = icon('ArrowUpRight', 14);
const MONO = "font-family:'Space Mono',monospace";
const JB = "font-family:'JetBrains Mono',monospace";
const PIX = "font-family:'Pixelify Sans',monospace";
// Eyebrow labels never show "//" (user, 2026-11-15).
const eyebrow = t => `<span style="${MONO};font-size:12px;letter-spacing:.08em;color:#7f806f">${String(t).replace(/^\/\/\s*/, '')}</span>`;

const tools = d.tools.map((t, i) => ({ ...t, k: 't' + (i + 1), rank: i + 1, rankLabel: String(i + 1).padStart(2, '0'), scoreLabel: Number(t.score).toFixed(1), initial: t.initial || initialsOf(t.name), freeLabel: t.freeLabel || (t.freeTier ? 'Yes' : 'No') }));
const byId = id => tools.find(t => t.id === id);
const author = d.author || {};
const authorInitials = initialsOf(author.name || 'TDE');
// Optional "Business plan with SSO" column: shown only when the article's table has it (tools carry ssoLabel).
const hasSso = tools.some(t => t.ssoLabel);
const GRID = `display:grid;grid-template-columns:36px minmax(170px,1.6fr) minmax(140px,1.3fr) minmax(150px,1.3fr) 90px minmax(110px,1fr)${hasSso ? ' minmax(130px,1fr)' : ''} 64px 64px`;
const MINW = hasSso ? 960 : 820;
const TH = `padding:12px 14px;${MONO};font-size:11px;letter-spacing:.06em;color:#666`;
const filterDefs = [{ key: 'all', label: 'All' }].concat(d.filters || []);

// Layout of 2026-11-15 (page-structures.md section 1): keyword-led H2s, no methodology / also-considered /
// how-to-choose sections, a "How we score" note under the table, images under each card, H4 field headings.
const topic = String(d.crumb || '').replace(/^Best\s+/i, '') || 'tools';
const tableH2 = `Best ${topic} compared`;
const reviewsH2 = `The ${tools.length} best ${topic}, reviewed`;
const faqH2 = `FAQs about ${topic}`;
const toc = [{ href: '#summary', label: 'The short answer' }, { href: '#compare', label: tableH2 }, { href: '#reviews', label: 'The reviews' }, { href: '#faq', label: 'FAQ' }];
const crit = k => /^[A-Z][a-z]/.test(k) ? k[0].toLowerCase() + k.slice(1) : k; // "Agent jobs" -> "agent jobs", "AI steps" stays
const rubric = (d.method && d.method.rubric) || [];
const howScore = rubric.length ? `**How we score:** ${rubric.map(r => `${crit(r.k)} ${r.w}`).join(' · ')}. Editorial scores from official docs and pricing. "We found no" means we did not find it in the vendor's docs.` : '';
// Images under each card: <article folder>/images.json maps tool id -> { type: "screenshot" | "logo", src, alt, caption }.
const imgPath = path.join(path.dirname(path.resolve(contentPath)), 'images.json');
const IMAGES = fs.existsSync(imgPath) ? JSON.parse(fs.readFileSync(imgPath, 'utf8')) : {};
const sentenceCase = l => l[0] + l.slice(1).toLowerCase();
const nameSize = n => n.length <= 12 ? 22 : n.length <= 16 ? 19 : n.length <= 21 ? 17 : 15;
// Logo from images.json, else from LOGOS in content.js, else initials.
const logoSrc = t => IMAGES[t.id] && IMAGES[t.id].type === 'logo' ? IMAGES[t.id].src : LOGOS[t.name];
const markOf = t => logoSrc(t)
  ? `<img src="${esc(logoSrc(t))}" alt="" width="32" height="32" style="width:32px;height:32px;object-fit:contain;display:block">`
  : esc(t.initial);
const TCOLS = `24px minmax(170px,2fr) minmax(150px,1.6fr) minmax(90px,1fr)${hasSso ? " minmax(80px,.9fr)" : ""} 64px 74px`;
const TSTACK = 640;
// Read time from the text the page shows (dek, short answer, quick picks, reviews, FAQ), at 225 words a minute.
const vWords = s => plain(Array.isArray(s) ? s.join(' ') : s).split(/\s+/).filter(w => /[A-Za-z0-9$€]/.test(w)).length;
const visible = vWords(d.dek) + vWords(d.shortAnswer) + (d.quickPicks || []).reduce((a, q) => a + vWords(q.line), 0)
  + tools.reduce((a, t) => a + vWords(t.summary) + vWords(t.summaryRest || []) + vWords(t.more || []) + (t.fields || []).reduce((b, [l, v]) => b + vWords(l) + vWords(v), 0), 0)
  + (d.faqs || []).reduce((a, f) => a + vWords(f.q) + vWords(f.a), 0);
const readMin = Math.max(1, Math.round(visible / 225));
const metaLine = String(d.meta || '').replace(/\d+ min read/, `${readMin} min read`);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
${headExtra.trim()}
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<helmet>
  <link rel="stylesheet" href="/_ds/testmu-ai-design-system-679a628a-8f1a-42ee-8eb3-e1c33e97138c/styles.css">
  <script src="/_ds/testmu-ai-design-system-679a628a-8f1a-42ee-8eb3-e1c33e97138c/_ds_bundle.js"></script>
  <script src="/image-slot.js"></script>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;500&family=Pixelify+Sans:wght@400;500;600&display=swap">
  <style>@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-Regular.woff2) format('woff2');font-weight:400;font-display:swap}@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-Medium.woff2) format('woff2');font-weight:500;font-display:swap}@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-DemiBold.woff2) format('woff2');font-weight:600;font-display:swap}
    html,body{margin:0;background:#F5F4F0;color:#121212;font-family:'BDO Grotesk','Manrope',sans-serif;-webkit-font-smoothing:antialiased}
    *{box-sizing:border-box}
    a{color:#121212}
    a:hover{color:#121212;text-decoration-color:#121212}
    html{scroll-padding-top:120px}
    summary{list-style:none}summary::-webkit-details-marker{display:none}
    .tl-faq>summary .tl-sign::before{content:'+'}.tl-faq[open]>summary .tl-sign::before{content:'\\2013'}
    .tdt-wrap{container-type:inline-size;container-name:tdt}
    .tdt{display:flex;flex-direction:column;background:#fff;border:1px solid #e2e1dc;border-radius:12px;overflow:hidden;box-shadow:0 1px 2px rgba(18,18,18,.04)}
    .tdt-row{display:grid;grid-template-columns:${TCOLS};column-gap:10px;align-items:center;padding:0 16px;border-top:1px solid #efeee9;transition:background .15s}
    .tdt-row>*{padding:16px 0;min-width:0}
    .tdt-row:not(.tdt-head):hover{background:#fafaf7}
    .tdt-head{border-top:0;background:#f7f6f2;font-size:12.5px;font-weight:600;color:#55554f}
    .tdt-head>*{padding:12px 0}
    .tdt-visit{text-align:right}
    @container tdt (max-width:${TSTACK}px){
      .tdt-head{display:none}
      .tdt-row{position:relative;grid-template-columns:1fr 1fr;row-gap:6px;padding:14px 16px}
      .tdt-row>*{padding:3px 0}
      .tdt-chk{position:absolute;top:22px;right:16px;padding:0}
      .tdt-tool{grid-column:1/-1;padding-right:28px}
      .tdt-cell::before{content:attr(data-l);display:block;font-size:11px;font-weight:500;letter-spacing:.04em;text-transform:uppercase;color:#8a8a84;margin-bottom:2px}
      .tdt-visit{grid-column:1/-1;text-align:left;padding-top:8px}
    }
    ${tools.map(t => `[data-ord="${t.rank}"]{order:${t.rank}}`).join('')}
  </style>
</helmet>
<div style="min-height:100vh;background:#F5F4F0">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>

  <div style="max-width:1440px;margin:0 auto;padding:40px 32px 96px;display:flex;flex-wrap:wrap;gap:56px;align-items:flex-start;justify-content:center">

    <aside style="position:sticky;top:24px;flex:0 0 220px;display:flex;flex-direction:column;gap:28px;padding-top:8px">
      <nav aria-label="On this page" style="display:flex;flex-direction:column;gap:2px">
        <span style="${MONO};font-size:11px;letter-spacing:.08em;color:#666;margin-bottom:10px">ON THIS PAGE</span>
${toc.map(tc => `        <a href="${esc(tc.href)}" style="font-size:14px;line-height:20px;padding:6px 0 6px 12px;border-left:2px solid #D3D2CD;color:#4D4D4D;text-decoration:none" style-hover="color:#121212;border-color:#121212">${esc(tc.label)}</a>`).join('\n')}
      </nav>
      <nav aria-label="Jump to tool" style="display:flex;flex-direction:column;gap:2px">
        <span style="${MONO};font-size:11px;letter-spacing:.08em;color:#666;margin-bottom:10px">JUMP TO TOOL</span>
${tools.map(t => `        <a href="#tool-${t.id}" style="display:flex;align-items:center;gap:10px;font-size:14px;line-height:20px;padding:5px 0;color:#4D4D4D;text-decoration:none" style-hover="color:#121212"><span style="${PIX};font-size:13px;color:#7f806f;width:20px">${t.rankLabel}</span>${esc(t.name)}</a>`).join('\n')}
      </nav>
    </aside>

    <main style="min-width:0;flex:1 1 560px;max-width:800px;display:flex;flex-direction:column;gap:64px">

      <section style="display:flex;flex-direction:column;gap:22px">
        <dc-import name="Breadcrumb" category="${esc(d.cat)}" title="${esc(d.crumb)}" hint-size="100%,18px"></dc-import>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          ${eyebrow('// BEST-OF LIST')}
          <span style="display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 8px;background:#fff;border:1px solid #D3D2CD;${MONO};font-size:11px;letter-spacing:.04em;white-space:nowrap"><span style="width:6px;height:6px;border-radius:50%;background:#3a9460"></span>${esc(d.updated)}</span>
        </div>
        <h1 style="margin:0;font-size:clamp(38px,5.2vw,64px);line-height:1.04;font-weight:500;letter-spacing:-.04em;text-wrap:balance">${esc(d.h1)} <span style="color:#7f806f">${esc(d.h1Muted || '')}</span></h1>
        <p style="margin:0;font-size:19px;line-height:30px;color:#4D4D4D;max-width:680px;text-wrap:pretty">${md(d.dek)}</p>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:6px">
          <span style="width:40px;height:40px;border-radius:50%;background:#121212;color:#FFCD00;display:grid;place-items:center;${JB};font-size:13px;font-weight:500;flex-shrink:0">${authorInitials}</span>
          <div style="display:flex;flex-direction:column;gap:2px;font-size:14px;line-height:20px">
            <span><span style="font-weight:600;color:#121212">${esc(author.name)}</span><span style="color:#666">${author.role ? ', ' + esc(author.role) : ''}</span></span>
            <span style="${JB};font-size:12px;color:#666">${esc(metaLine)}</span>
          </div>
        </div>
      </section>

      <section id="summary" style="display:flex;flex-direction:column;gap:20px">
        <div style="background:#121212;color:#fff;padding:28px 28px 26px;display:flex;flex-direction:column;gap:12px">
          <span style="${MONO};font-size:12px;letter-spacing:.08em;color:#b5b89a">THE SHORT ANSWER</span>
          <p style="margin:0;font-size:20px;line-height:31px;font-weight:400;letter-spacing:-.01em;text-wrap:pretty">${md(d.shortAnswer, true)}</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));grid-auto-rows:1fr;gap:16px;align-items:stretch">
${(d.quickPicks || []).map(q => { const t = byId(q.id); return `          <div style="background:#fff;border:1px solid #D3D2CD;padding:20px;display:flex;flex-direction:column;gap:12px;min-width:0;transition:border-color .2s" style-hover="border-color:#121212">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:34px">
              <span style="${MONO};font-size:11px;letter-spacing:.08em;color:#7f806f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(q.label)}</span>
              <span style="width:34px;height:34px;flex-shrink:0;border:1px solid #D3D2CD;display:grid;place-items:center;${JB};font-weight:500;font-size:14px">${markOf(t)}</span>
            </div>
            <span style="font-size:${nameSize(t.name)}px;line-height:28px;height:28px;font-weight:500;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.name)}</span>
            <span style="font-size:14px;line-height:21px;min-height:42px;color:#4D4D4D">${md(q.line)}</span>
            <div style="display:flex;gap:14px;align-items:center;margin-top:auto">
              <a href="${esc(t.site)}" target="_blank" rel="nofollow noopener" style="height:34px;padding:0 12px;display:inline-flex;align-items:center;gap:6px;background:#121212;color:#fff;font-size:13px;font-weight:500;text-decoration:none;white-space:nowrap" style-hover="background:#3C3C3C;color:#fff">Visit site ${up}</a>
              <a href="#tool-${t.id}" style="font-size:13px;font-weight:500;color:#121212;white-space:nowrap;text-underline-offset:3px">Read review</a>
            </div>
          </div>`; }).join('\n')}
        </div>
      </section>

      <section id="compare" style="display:flex;flex-direction:column;gap:18px">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap">
          <div style="display:flex;flex-direction:column;gap:10px">
            ${eyebrow('COMPARISON TABLE')}
            <h2 style="margin:0;font-size:36px;line-height:1.1;font-weight:500;letter-spacing:-.03em">${esc(tableH2)}</h2>
          </div>
          <span style="font-size:13px;color:#666">Tick up to 3 tools to compare side by side</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
${filterDefs.map(f => `            <sc-if value="{{ fOn.${f.key} }}" hint-placeholder-val="{{ ${f.key === 'all'} }}"><button type="button" onClick="{{ fSet.${f.key} }}" style="height:32px;padding:0 14px;border:1px solid #121212;border-radius:999px;background:#121212;color:#fff;font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap">${esc(f.label)}</button></sc-if>
            <sc-if value="{{ fOff.${f.key} }}" hint-placeholder-val="{{ ${f.key !== 'all'} }}"><button type="button" onClick="{{ fSet.${f.key} }}" style="height:32px;padding:0 14px;border:1px solid #D3D2CD;border-radius:999px;background:#fff;color:#121212;font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap" style-hover="border-color:#121212">${esc(f.label)}</button></sc-if>`).join('\n')}
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#666">
            ${icon('SortDescending', 16)}
            Sort
            <select value="{{ sort }}" onChange="{{ onSort }}" style="height:32px;padding:0 8px;border:1px solid #D3D2CD;border-radius:8px;background:#fff;font:inherit;font-size:13px;color:#121212">
              <option value="rank">Our ranking</option>
              <option value="rating">Score</option>
              <option value="price">Price, low to high</option>
            </select>
          </label>
        </div>
        <div class="tdt-wrap">
          <div class="tdt">
            <div class="tdt-row tdt-head" style="order:0">
              <span></span><span>Tool</span><span>Pricing</span><span>Deployment</span>${hasSso ? "<span>SSO</span>" : ""}<span>Score</span><span></span>
            </div>
${tools.map(t => `            <sc-if value="{{ show.${t.k} }}" hint-placeholder-val="{{ true }}">
              <div class="tdt-row" data-ord="{{ ord.${t.k} }}">
                <span class="tdt-chk"><input type="checkbox" checked="{{ sel.${t.k} }}" onChange="{{ tog.${t.k} }}" aria-label="Compare ${esc(t.name)}" style="width:16px;height:16px;accent-color:#121212;cursor:pointer;margin:0"></span>
                <a class="tdt-tool" href="#tool-${t.id}" style="display:flex;align-items:center;gap:12px;color:#121212;text-decoration:none;min-width:0">
                  <span style="${PIX};font-size:14px;color:#7f806f;width:20px;flex-shrink:0">${t.rankLabel}</span>
                  <span style="width:38px;height:38px;flex-shrink:0;border:1px solid #e2e1dc;border-radius:8px;background:#fff;display:grid;place-items:center;${JB};font-size:13px;font-weight:500">${markOf(t)}</span>
                  <span style="display:flex;flex-direction:column;gap:2px;min-width:0"><span style="font-size:15px;line-height:20px;font-weight:600">${esc(t.name)}</span><span style="font-size:12.5px;line-height:17px;color:#6b6b66">${esc(t.bestForShort)}</span></span>
                </a>
                <span class="tdt-cell" data-l="Pricing" style="display:flex;flex-direction:column;align-items:flex-start;gap:6px"><span style="font-weight:600;font-size:14px;line-height:20px">${esc(t.price)}</span>${t.freeTier ? `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;background:#e8f4eb;color:#176f2c;font-size:12px;line-height:18px;font-weight:600">${icon('Check', 12)}Free tier${/^yes$/i.test(t.freeLabel) ? '' : (r => r.startsWith('(') ? ' ' + r : ': ' + r)(esc(t.freeLabel.replace(/^yes[\s,:]*/i, '')))}</span>` : `<span style="display:inline-flex;padding:2px 9px;border-radius:12px;background:#f1f0ec;color:#55554f;font-size:12px;line-height:18px;font-weight:500">${/^no$/i.test(t.freeLabel) ? 'No free tier' : esc(t.freeLabel)}</span>`}</span>
                <span class="tdt-cell" data-l="Deployment" style="color:#4D4D4D;font-size:14px;line-height:20px">${esc(t.deployment)}</span>${hasSso ? `
                <span class="tdt-cell" data-l="SSO" style="color:#4D4D4D;font-size:14px;line-height:20px">${esc(t.ssoLabel || '')}</span>` : ''}
                <span class="tdt-cell" data-l="Score"><span style="display:inline-flex;align-items:baseline;gap:1px;padding:4px 10px;border-radius:999px;background:#121212;color:#fff;${JB};font-size:13px;font-weight:500">${t.scoreLabel}<span style="font-size:10.5px;color:#b5b3ad">/10</span></span></span>
                <span class="tdt-visit"><a href="${esc(t.site)}" target="_blank" rel="nofollow noopener" style="display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 12px;border-radius:8px;background:#121212;color:#fff;font-size:13px;font-weight:500;text-decoration:none;white-space:nowrap" style-hover="background:#3C3C3C;color:#fff">Visit ${up}</a></span>
              </div>
            </sc-if>`).join('\n')}
          </div>
          <sc-if value="{{ noRows }}" hint-placeholder-val="{{ false }}">
            <div style="padding:28px;text-align:center;color:#666;font-size:14px;background:#fff;border:1px solid #e2e1dc;border-top:0;border-radius:0 0 12px 12px">No tools match this filter.</div>
          </sc-if>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
${String(d.table.note).split('\n\n').concat(howScore ? [howScore] : []).map(p => `          <span style="font-size:12.5px;line-height:19px;color:#666">${md(p)}</span>`).join('\n')}
        </div>
      </section>

      <section id="reviews" style="display:flex;flex-direction:column;gap:48px">
        <div style="display:flex;flex-direction:column;gap:10px">
          ${eyebrow('THE REVIEWS')}
          <h2 style="margin:0;font-size:36px;line-height:1.1;font-weight:500;letter-spacing:-.03em">${esc(reviewsH2)}</h2>
        </div>
${tools.map((t, i) => { const [lead, rest] = t.summaryRest ? [t.summary, t.summaryRest.join(' ')] : splitLead(t.summary);
  const fieldList = (t.fields && t.fields.length ? t.fields : [["WHO IT'S FOR", t.whoFor], ['STANDOUT FEATURE', t.standout], ['PRICING', t.pricingDetail], ['LIMITATIONS', t.limits]]).map(([l, v]) => [l, v, l === 'LIMITATIONS' || l === 'CONS' ? '#c0584f' : l === 'PROS' ? '#4c8a5c' : '#7f806f']);
  // A field is text (short paragraphs) or a bullet list. PROS and CONS sit side by side and stack on narrow screens.
  // Field labels are H4 headings in sentence case (user, 2026-11-15); pros and cons get a green / red marker.
  const dot = col => col === '#7f806f' ? '' : `<span aria-hidden="true" style="width:9px;height:9px;border-radius:50%;background:${col};flex-shrink:0"></span>`;
  const fieldHtml = ([lab, val, col], ind) => `${ind}<div style="display:flex;flex-direction:column;gap:8px">
${ind}  <h4 style="margin:0;font-size:18px;line-height:26px;font-weight:600;letter-spacing:-.01em;color:#121212;display:flex;align-items:center;gap:8px">${dot(col)}${esc(sentenceCase(lab))}</h4>
${Array.isArray(val) ? `${ind}  <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">
${val.map(x => `${ind}    <li style="${PBODY}">${md(x)}</li>`).join('\n')}
${ind}  </ul>` : chunks(val).map(p => `${ind}  <p style="${PBODY}">${md(p)}</p>`).join('\n')}
${ind}</div>`;
  const fieldBlocks = []; for (let k = 0; k < fieldList.length; k++) {
    if (fieldList[k][0] === 'PROS' && fieldList[k + 1] && fieldList[k + 1][0] === 'CONS') {
      fieldBlocks.push(`            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px 32px">
${fieldHtml(fieldList[k], '              ')}
${fieldHtml(fieldList[k + 1], '              ')}
            </div>`); k++;
    } else fieldBlocks.push(fieldHtml(fieldList[k], '            '));
  }
  return `        <article id="tool-${t.id}" style="display:flex;flex-direction:column;gap:20px">
          <div style="background:#fff;border:1px solid #D3D2CD;padding:24px;display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap">
            <span style="${PIX};font-size:44px;line-height:44px;color:#121212;min-width:56px">${t.rankLabel}</span>
            <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <span style="width:32px;height:32px;border:1px solid #D3D2CD;display:grid;place-items:center;${JB};font-size:14px;font-weight:500">${markOf(t)}</span>
                <h3 style="margin:0;font-size:26px;line-height:32px;font-weight:500;letter-spacing:-.02em">${esc(t.name)}</h3>
                <span style="height:22px;padding:0 8px;display:inline-flex;align-items:center;background:#F5F4F0;border:1px solid #D3D2CD;${MONO};font-size:10.5px;letter-spacing:.04em;text-transform:uppercase">${esc(t.bestFor)}</span>
              </div>
              <p style="margin:0;font-size:16px;line-height:25px;color:#4D4D4D;text-wrap:pretty">${md(lead)}</p>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px">
              <span style="${JB};font-size:20px;font-weight:500">${t.scoreLabel}<span style="font-size:12px;color:#999">/10</span></span>
              <a href="${esc(t.site)}" target="_blank" rel="nofollow noopener" style="height:36px;padding:0 14px;display:inline-flex;align-items:center;gap:6px;background:#121212;color:#fff;font-size:14px;font-weight:500;text-decoration:none;white-space:nowrap" style-hover="background:#3C3C3C;color:#fff">Visit ${esc(t.name)} ${up}</a>
            </div>
          </div>
${(() => { const im = IMAGES[t.id]; if (!im) return '';
  if (im.type === 'logo') return `          <div style="background:#fff;border:1px solid #e2e1dc;display:grid;place-items:center;padding:28px"><img src="${esc(im.src)}" alt="${esc(im.alt || t.name + ' logo')}" loading="lazy" decoding="async" style="height:72px;width:auto;max-width:60%;display:block"></div>`;
  return `          <figure style="margin:0;display:flex;flex-direction:column;gap:8px">
            <img src="${esc(im.src)}" alt="${esc(im.alt || t.name + ' homepage')}" width="${im.w || 1280}" height="${im.h || 800}" loading="lazy" decoding="async" style="width:100%;height:auto;display:block;border:1px solid #D3D2CD;background:#fff">
            <figcaption style="font-size:12.5px;line-height:18px;color:#666">${esc(im.caption || '')}</figcaption>
          </figure>`; })()}
          <div style="display:flex;flex-direction:column;gap:24px;padding:0 4px">
${chunks(rest).map(p => `            <p style="${PBODY}">${md(p)}</p>`).join('\n')}
${fieldBlocks.join('\n')}
${(t.more || []).flatMap(p => chunks(p)).map(p => `            <p style="${PBODY}">${md(p)}</p>`).join('\n')}
${t.scores && t.scores.length ? `            <div style="background:#141312;border-radius:8px;padding:12px 16px;display:flex;gap:18px;flex-wrap:wrap;${JB};font-size:12.5px;line-height:20px">
              <span style="color:#807d78">score breakdown</span>
${t.scores.map(([k, v]) => `              <span style="color:#edebe6">${esc(k)} <span style="color:#68d08b">${esc(v)}</span></span>`).join('\n')}
            </div>` : ''}
          </div>
        </article>`; }).join('\n')}
      </section>

      <section id="faq" style="display:flex;flex-direction:column;gap:18px">
        <div style="display:flex;flex-direction:column;gap:10px">
          ${eyebrow('FAQ')}
          <h2 style="margin:0;font-size:36px;line-height:1.1;font-weight:500;letter-spacing:-.03em">${esc(faqH2)}</h2>
        </div>
        <div style="border-top:1px solid #D3D2CD">
${d.faqs.map((x, i) => `          <details class="tl-faq" style="border-bottom:1px solid #D3D2CD"${i === 0 ? ' open="{{ yes }}"' : ''}>
            <summary style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;cursor:pointer;color:#121212">
              <h3 style="margin:0;font-size:18px;line-height:26px;font-weight:500">${esc(x.q)}</h3>
              <span class="tl-sign" aria-hidden="true" style="${JB};font-size:18px;color:#666;flex-shrink:0"></span>
            </summary>
            <p style="margin:0;padding:0 0 22px;font-size:16px;line-height:26px;color:#4D4D4D;max-width:680px">${md(x.a)}</p>
          </details>`).join('\n')}
        </div>
      </section>${sourcesHtml()}

      <section style="background:#fff;border:1px solid #D3D2CD;padding:24px;display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap">
        <span style="width:72px;height:72px;border-radius:50%;background:#121212;color:#FFCD00;display:grid;place-items:center;${JB};font-size:20px;font-weight:500;flex-shrink:0">${authorInitials}</span>
        <div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:8px">
          <span style="${MONO};font-size:11px;letter-spacing:.08em;color:#7f806f">ABOUT THE AUTHOR</span>
          <span style="font-size:20px;font-weight:500">${esc(author.name)}</span>
          <span style="font-size:15px;line-height:24px;color:#4D4D4D">${md(author.bio)}</span>
        </div>
      </section>

      <section style="background:#FFCD00;padding:28px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap">
        <div style="display:flex;flex-direction:column;gap:6px;max-width:480px">
          <span style="font-size:24px;line-height:30px;font-weight:500;letter-spacing:-.02em">${esc(d.cta.title)}</span>
          <span style="font-size:15px;line-height:23px">${md(d.cta.body)}</span>
        </div>
        <a href="${esc(d.cta.href)}" style="height:44px;padding:0 18px;display:inline-flex;align-items:center;gap:8px;background:#121212;color:#fff;font-size:14px;font-weight:500;text-decoration:none" style-hover="background:#3C3C3C;color:#fff">${esc(d.cta.label)} ${icon('ArrowRightLine', 14)}</a>
      </section>
    </main>

    <aside style="position:sticky;top:24px;flex:0 1 280px;display:flex;flex-direction:column;gap:20px;padding-top:8px">
      <div style="background:#fff;border:1px dashed #b9b8b2;padding:18px;display:flex;flex-direction:column;gap:10px">
        <span style="${MONO};font-size:10px;letter-spacing:.08em;color:#7f806f">SPONSORED SLOT</span>
        <span style="font-size:18px;line-height:24px;font-weight:500;letter-spacing:-.01em">Reach the teams reading this list</span>
        <span style="font-size:13px;line-height:19px;color:#4D4D4D">This space is open to sponsors. Sponsorship never changes a rank, a score or a review.</span>
      </div>
      <div style="background:#fff;border:1px solid #D3D2CD;padding:18px;display:flex;flex-direction:column;gap:12px">
        <span style="font-size:16px;font-weight:600">The Tuesday Table</span>
        <span style="font-size:13px;line-height:20px;color:#4D4D4D">One comparison table a week for engineering leads.</span>
        <input placeholder="you@company.com" aria-label="Email address" style="height:36px;padding:0 10px;border:1px solid #D3D2CD;font:inherit;font-size:13px;outline:0">
        <button type="button" style="height:36px;border:0;background:#121212;color:#fff;font:inherit;font-size:13px;font-weight:500;cursor:pointer">Subscribe</button>
      </div>
    </aside>
  </div>

  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>

  <sc-if value="{{ hasSelection }}" hint-placeholder-val="{{ false }}">
    <div style="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:40;background:#121212;color:#fff;padding:10px 10px 10px 18px;display:flex;align-items:center;gap:16px;box-shadow:0 12px 32px rgba(18,20,19,.25);max-width:calc(100% - 32px);flex-wrap:wrap">
      <span style="${JB};font-size:12px;color:#807d78">{{ selCount }}/3</span>
      <span style="font-size:14px;font-weight:500">{{ selNames }}</span>
      <button type="button" onClick="{{ clearSel }}" style="height:34px;padding:0 12px;border:1px solid #3a3936;background:transparent;color:#d6d5d0;font:inherit;font-size:13px;cursor:pointer">Clear</button>
      <button type="button" onClick="{{ openCompare }}" disabled="{{ cantCompare }}" style="height:34px;padding:0 14px;border:0;background:#fff;color:#121212;font:inherit;font-size:13px;font-weight:500;cursor:pointer">{{ compareLabel }}</button>
    </div>
  </sc-if>

  <sc-if value="{{ compareOpen }}" hint-placeholder-val="{{ false }}">
    <div onClick="{{ closeCompare }}" style="position:fixed;inset:0;z-index:50;background:rgba(18,18,18,.6);display:flex;align-items:center;justify-content:center;padding:24px">
      <div onClick="{{ stop }}" style="background:#F5F4F0;width:100%;max-width:1040px;max-height:calc(100vh - 48px);overflow:auto;display:flex;flex-direction:column">
        <div style="display:flex;justify-content:space-between;align-items:center;padding:18px 22px;border-bottom:1px solid #D3D2CD;background:#fff;position:sticky;top:0">
          <div style="display:flex;flex-direction:column;gap:2px">
            <span style="${MONO};font-size:11px;letter-spacing:.08em;color:#7f806f">SIDE BY SIDE</span>
            <span style="font-size:20px;font-weight:500;letter-spacing:-.02em">{{ selNames }}</span>
          </div>
          <button type="button" onClick="{{ closeCompare }}" aria-label="Close" style="width:36px;height:36px;border:1px solid #D3D2CD;background:#fff;cursor:pointer;display:grid;place-items:center">${icon('X', 16)}</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1px;background:#D3D2CD;border-bottom:1px solid #D3D2CD">
          <sc-for list="{{ selectedTools }}" as="c" hint-placeholder-count="2">
            <div style="background:#fff;display:flex;flex-direction:column">
              <div style="padding:20px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #ebeae5">
                <span style="${PIX};font-size:28px;color:#7f806f">{{ c.rankLabel }}</span>
                <span style="font-size:22px;font-weight:500;letter-spacing:-.02em">{{ c.name }}</span>
              </div>
              <div style="padding:14px 20px;border-bottom:1px solid #ebeae5;display:flex;flex-direction:column;gap:4px"><span style="${MONO};font-size:10.5px;letter-spacing:.06em;color:#7f806f">BEST FOR</span><span style="font-size:14px;line-height:21px">{{ c.bestFor }}</span></div>
              <div style="padding:14px 20px;border-bottom:1px solid #ebeae5;display:flex;flex-direction:column;gap:4px"><span style="${MONO};font-size:10.5px;letter-spacing:.06em;color:#7f806f">PRICING</span><span style="font-size:14px;line-height:21px">{{ c.price }}</span></div>
              <div style="padding:14px 20px;border-bottom:1px solid #ebeae5;display:flex;flex-direction:column;gap:4px"><span style="${MONO};font-size:10.5px;letter-spacing:.06em;color:#7f806f">FREE TIER</span><span style="font-size:14px;line-height:21px">{{ c.freeLabel }}</span></div>
              <div style="padding:14px 20px;border-bottom:1px solid #ebeae5;display:flex;flex-direction:column;gap:4px"><span style="${MONO};font-size:10.5px;letter-spacing:.06em;color:#7f806f">DEPLOYMENT</span><span style="font-size:14px;line-height:21px">{{ c.deployment }}</span></div>${hasSso ? `
              <div style="padding:14px 20px;border-bottom:1px solid #ebeae5;display:flex;flex-direction:column;gap:4px"><span style="${MONO};font-size:10.5px;letter-spacing:.06em;color:#7f806f">BUSINESS PLAN WITH SSO</span><span style="font-size:14px;line-height:21px">{{ c.ssoLabel }}</span></div>` : ''}
              <div style="padding:16px 20px;display:flex;justify-content:space-between;align-items:center;margin-top:auto">
                <span style="${JB};font-size:20px;font-weight:500">{{ c.scoreLabel }}<span style="font-size:12px;color:#999">/10</span></span>
                <a href="{{ c.site }}" target="_blank" rel="nofollow noopener" style="height:34px;padding:0 12px;display:inline-flex;align-items:center;gap:6px;background:#121212;color:#fff;font-size:13px;font-weight:500;text-decoration:none">Visit site</a>
              </div>
            </div>
          </sc-for>
        </div>
      </div>
    </div>
  </sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script>
// Only the comparison table is interactive: filter, sort and pick up to 3 tools to compare.
const TOOLS = ${JSON.stringify(tools.map(t => ({ k: t.k, rank: t.rank, rankLabel: t.rankLabel, name: t.name, bestFor: t.bestForShort, price: t.price, freeTier: !!t.freeTier, freeLabel: t.freeLabel, deployment: t.deployment, sso: !!t.sso, ...(hasSso ? { ssoLabel: t.ssoLabel || '' } : {}), score: t.score, scoreLabel: t.scoreLabel, priceSort: t.priceSort, site: t.site })), null, 0).replace(/},{/g, '},\n  {')};
const FILTERS = { all: () => true${(d.filters || []).map(f => `, ${f.key}: t => ${f.match ? `/${f.match}/i.test(t.${f.field})` : `!!t.${f.field}`}`).join('')} };
class Component extends DCLogic {
  state = { filter: 'all', sort: 'rank', selected: [], compareOpen: false };
  toggleSel(k) {
    this.setState(s => {
      if (s.selected.includes(k)) { const sel = s.selected.filter(x => x !== k); return { selected: sel, compareOpen: sel.length >= 2 && s.compareOpen }; }
      if (s.selected.length >= 3) return null;
      return { selected: [...s.selected, k] };
    });
  }
  renderVals() {
    const { filter, sort, selected } = this.state;
    const test = FILTERS[filter] || FILTERS.all;
    let order = TOOLS.slice();
    if (sort === 'rating') order.sort((a, b) => b.score - a.score || a.rank - b.rank);
    if (sort === 'price') order.sort((a, b) => a.priceSort - b.priceSort || a.rank - b.rank);
    const show = {}, ord = {}, sel = {}, tog = {};
    order.forEach((t, i) => { show[t.k] = test(t); ord[t.k] = i + 1; sel[t.k] = selected.includes(t.k); tog[t.k] = () => this.toggleSel(t.k); });
    const fOn = {}, fOff = {}, fSet = {};
    Object.keys(FILTERS).forEach(key => { fOn[key] = key === filter; fOff[key] = key !== filter; fSet[key] = () => this.setState({ filter: key }); });
    const selTools = selected.map(k => TOOLS.find(t => t.k === k)).filter(Boolean);
    return {
      yes: true, show, ord, sel, tog, fOn, fOff, fSet,
      noRows: !TOOLS.some(test),
      sort, onSort: e => this.setState({ sort: e.target.value }),
      hasSelection: selected.length > 0, selCount: selected.length, selNames: selTools.map(t => t.name).join(' vs '),
      cantCompare: selected.length < 2, compareLabel: selected.length < 2 ? 'Pick one more' : 'Compare side by side',
      clearSel: () => this.setState({ selected: [], compareOpen: false }),
      openCompare: () => { if (selected.length >= 2) this.setState({ compareOpen: true }); },
      closeCompare: () => this.setState({ compareOpen: false }),
      stop: e => e.stopPropagation(),
      compareOpen: this.state.compareOpen,
      selectedTools: selTools
    };
  }
}
</script>
</body>
</html>
`;
// Cards render their fields before their lead, so renumber citations in reading order and sort the Sources list.
let outHtml = html;
if (cites.size) {
  const order = new Map();
  for (const m of html.split('id="sources"')[0].matchAll(/href="#src-(\d+)"/g)) if (!order.has(m[1])) order.set(m[1], order.size + 1);
  outHtml = html.replace(/href="#src-(\d+)" aria-label="Source \d+"([^>]*)>\[\d+\]/g, (_, n, rest) => `href="#src-${order.get(n)}" aria-label="Source ${order.get(n)}"${rest}>[${order.get(n)}]`);
  outHtml = outHtml.replace(/(<ol[^>]*>\n)((?:\s*<li id="src-\d+"[\s\S]*?<\/li>\n)+)/, (_, open, items) => open + items.split('\n').filter(Boolean)
    .map(l => [order.get(l.match(/id="src-(\d+)"/)[1]), l]).sort((a, b) => a[0] - b[0]).map(([n, l]) => l.replace(/id="src-\d+"/, `id="src-${n}"`)).join('\n') + '\n');
}
fs.writeFileSync(outPath, fixLinks(outHtml).page); // links rule: page-structures.md section 0
console.log('wrote', outPath, outHtml.length, 'bytes', CITE ? `(${inlined.size} inline links, ${cites.size} cited sources)` : '');
