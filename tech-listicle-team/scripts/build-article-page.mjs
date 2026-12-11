// Builds one self-contained static page for a REVIEW or COMPARISON article from its final.md, in the same visual
// language as build-tools-page.mjs (no "//" eyebrows, H4 sentence-case field headings, styled tables, FAQ accordion,
// noindex by default). Sentences carrying [LINK PENDING ...] and [NEEDS HUMAN INPUT ...] lines are left off the page.
// Usage: node build-article-page.mjs <final.md> <out index.html>
import fs from 'fs';
import path from 'path';
import { fixLinks } from './fix-links.mjs';
// Only Zaid Bin Ashraf and Sameer Misger write for the site (user, 2026-12-01); data in AUTHORS in /content.js.
const { AUTHORS } = await import(new URL('../../content.js', import.meta.url).href);
const [, , inPath, outPath] = process.argv;
const src = fs.readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const fmEnd = src.indexOf('\n---', 4); const fm = src.slice(4, fmEnd); let body = src.slice(fmEnd + 4);
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PEND = /\[LINK PENDING:[^\]]*\]/;
const dropPending = p0 => { const p = String(p0 ?? '').replace(/\s*\[LINK PENDING\]/g, ''); return dropPend2(p); };
const dropPend2 = p => PEND.test(p) ? (p.match(/[^.!?]+(?:[.!?]+["”’)\]]*|$)\s*/g) || [p]).filter(s => !PEND.test(s)).join('').trim() : p;
function md(s0) {
  const s = dropPending(String(s0 ?? '')); const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g; let out = '', last = 0, m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(last, m.index));
    if (m[1] != null) out += `<strong style="font-weight:600">${esc(m[1])}</strong>`;
    else if (m[4] != null) out += `<code style="font-family:'JetBrains Mono',monospace;font-size:.9em;background:#F5F4F0;padding:1px 4px">${esc(m[4])}</code>`;
    else { const ext = /^https?:/.test(m[3]); out += `<a href="${esc(m[3])}"${ext ? ' target="_blank" rel="noopener"' : ''} style="color:#121212;text-underline-offset:3px">${esc(m[2])}</a>`; }
    last = re.lastIndex;
  }
  return out + esc(s.slice(last));
}
const plain = s => String(s ?? '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/`([^`]+)`/g, '$1');
body = body.replace(/<!--[\s\S]*?-->/g, '').split('\n').filter(l => !/^\s*\[NEEDS HUMAN INPUT/.test(l) && !/^<a id=/.test(l.trim())).join('\n');
const MONO = "font-family:'Space Mono',monospace", JB = "font-family:'JetBrains Mono',monospace";
const P = 'margin:0;font-size:16px;line-height:26px;color:#3a3a3a;text-wrap:pretty';
const sentenceCase = l => l[0] + l.slice(1).toLowerCase();
// ---- block renderer
function blocks(text) {
  const lines = text.split('\n'); const out = []; let i = 0;
  const isTable = l => /^\|/.test(l.trim());
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (/^`[^`]+`(\s*·\s*`[^`]+`)*\s*$/.test(l.trim())) { i++; continue; } // eyebrow-like code lines
    let m;
    if ((m = l.match(/^(#{2,4}) (.+)$/))) { const n = m[1].length; out.push(`<h${n} style="margin:0;font-size:${n === 2 ? 32 : n === 3 ? 22 : 18}px;line-height:1.2;font-weight:${n === 4 ? 600 : 500};letter-spacing:-.02em">${md(m[2])}</h${n}>`); i++; continue; }
    if (isTable(l)) {
      const rows = []; while (i < lines.length && isTable(lines[i])) { if (!/^\|\s*:?-/.test(lines[i].trim())) rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())); i++; }
      const [h, ...r] = rows; const cols = h.length;
      out.push(`<div style="overflow-x:auto;border:1px solid #e2e1dc;border-radius:12px;background:#fff"><table style="width:100%;border-collapse:collapse;font-size:14px;line-height:20px;min-width:${Math.min(cols * 150, 720)}px"><thead><tr>${h.map(c => `<th style="text-align:left;padding:12px 14px;background:#f7f6f2;font-weight:600;color:#55554f;font-size:12.5px">${md(c)}</th>`).join('')}</tr></thead><tbody>${r.map(row => `<tr>${row.map((c, k) => `<td style="padding:13px 14px;border-top:1px solid #efeee9;vertical-align:top;${k === 0 ? 'font-weight:600' : 'color:#3a3a3a'}">${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if ((m = l.match(/^(?:- )?\*\*([A-Z][A-Z0-9 '/<>&-]+):\*\*\s*(.*)$/))) { // labelled field
      const lab = m[1]; let txt = m[2]; const items = []; i++;
      while (i < lines.length && (/^\s+[-*] /.test(lines[i]) || (!lines[i].trim() && /^\s+[-*] /.test(lines[i + 1] || '')))) { if (lines[i].trim()) items.push(lines[i].replace(/^\s+[-*] /, '')); i++; }
      const col = /CONS/.test(lab) ? '#c0584f' : /PROS/.test(lab) ? '#3a9460' : '';
      const dot = col ? `<span aria-hidden="true" style="width:9px;height:9px;border-radius:50%;background:${col}"></span>` : '';
      const cont = items.length ? `<ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">${items.map(x => `<li style="${P}">${md(x)}</li>`).join('')}</ul>` : (dropPending(txt) ? `<p style="${P}">${md(txt)}</p>` : '');
      if (!cont && !dropPending(txt) && !items.length) { out.push(`<h4 style="margin:8px 0 0;font-size:18px;line-height:26px;font-weight:600;display:flex;align-items:center;gap:8px">${dot}${esc(sentenceCase(lab.replace(/<|>/g, '')))}</h4>`); continue; }
      if (cont) out.push(`<div style="display:flex;flex-direction:column;gap:8px"><h4 style="margin:0;font-size:18px;line-height:26px;font-weight:600;display:flex;align-items:center;gap:8px">${dot}${esc(sentenceCase(lab.replace(/<|>/g, '')))}</h4>${cont}</div>`);
      continue;
    }
    if (/^\s*([-*]|\d+\.) /.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.) /.test(lines[i])) { items.push(lines[i].replace(/^\s*([-*]|\d+\.) /, '')); i++; }
      const kept = items.map(dropPending).filter(Boolean);
      if (kept.length) out.push(`<${ordered ? 'ol' : 'ul'} style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px">${kept.map(x => `<li style="${P}">${md(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !/^(#{2,4} |\||(- )?\*\*[A-Z][A-Z0-9 '/<>&-]+:\*\*|\s*([-*]|\d+\.) )/.test(lines[i])) { para.push(lines[i].trim()); i++; }
    const t = dropPending(para.join(' ')); if (t) out.push(`<p style="${P}">${md(t)}</p>`);
  }
  return out.join('\n');
}
// ---- sections
const parts = body.split(/^`?\/\/ ([A-Z0-9 ,'&?<>.-]+?)`?(?:\s*·.*)?$/m);
const head = parts[0]; const secs = []; for (let k = 1; k < parts.length; k += 2) secs.push([parts[k].trim(), parts[k + 1] || '']);
const h1 = ((body.match(/^# (.+)$/m) || [, fmv('title')])[1]).trim();
const pre = secs.length && secs[0][0] === 'HEADER' ? secs.shift()[1] : head;
const preNoH1 = pre.replace(/^# .+$/m, '');
// FAQ section: "**Question?**" then answer lines
const faqSec = secs.find(s => s[0] === 'FAQ'); const faqs = [];
if (faqSec) { const t = faqSec[1].split(/^\*\*About the author\*\*/m)[0]; for (const m of t.matchAll(/^(?:\*\*|#{3} )(.+\?)(?:\*\*)?\s*\n([\s\S]*?)(?=\n\*\*.+\?\*\*|\n#{2,3} |$)/gm)) faqs.push({ q: m[1].trim(), a: m[2].trim().replace(/\s*\n\s*/g, ' ') }); }
const tail = (faqSec ? faqSec[1] : (secs.at(-1) || [, ''])[1]).split(/^\*\*About the author\*\*/m)[1] || '';
const words = plain(body).split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
const byName = fmv('author') || fmv('byline'), AU = AUTHORS.find(a => a.name === byName);
if (!AU) throw new Error(`front matter author/byline: must be one of ${AUTHORS.map(a => a.name).join(', ')} (got "${byName}")`);
const canonical = fmv('canonical') || 'https://thedevedit.com' + fmv('url');
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Article', headline: h1, description: fmv('meta_description'), datePublished: new Date().toISOString().slice(0, 10), author: { '@type': 'Person', name: AU.name, url: `https://thedevedit.com/authors/${AU.slug}/` }, publisher: { '@type': 'Organization', name: 'TheDevEdit', url: 'https://thedevedit.com/' }, mainEntityOfPage: canonical },
  ...(faqs.length ? [{ '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(dropPending(f.a)) } })) }] : [])] };
const imgPath = path.join(path.dirname(path.resolve(inPath)), 'images.json');
const IM = fs.existsSync(imgPath) ? JSON.parse(fs.readFileSync(imgPath, 'utf8')) : {};
const hero = IM.hero;
const secHtml = secs.filter(s => s[0] !== 'FAQ').map(([name, t]) => `      <section style="display:flex;flex-direction:column;gap:18px">
        <span style="${MONO};font-size:12px;letter-spacing:.08em;color:#7f806f">${esc(name)}</span>
${blocks(t)}
      </section>`).join('\n');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fmv('seo_title') || h1 + ' | TheDevEdit')}</title>
<meta name="description" content="${esc(fmv('meta_description'))}">
<link rel="canonical" href="${esc(canonical)}">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1).replace(/</g, '\\u003c')}
</script>
<script src="/support.js"></script>
</head>
<body>
<x-dc>
<helmet>
  <link rel="stylesheet" href="/_ds/testmu-ai-design-system-679a628a-8f1a-42ee-8eb3-e1c33e97138c/styles.css">
  <style>@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-Regular.woff2) format('woff2');font-weight:400;font-display:swap}@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-Medium.woff2) format('woff2');font-weight:500;font-display:swap}@font-face{font-family:'BDO Grotesk';src:url(/fonts/BDOGrotesk-DemiBold.woff2) format('woff2');font-weight:600;font-display:swap}
    html,body{margin:0;background:#F5F4F0;color:#121212;font-family:'BDO Grotesk','Manrope',sans-serif;-webkit-font-smoothing:antialiased}*{box-sizing:border-box}
    summary{list-style:none}summary::-webkit-details-marker{display:none}.tl-faq>summary .tl-sign::before{content:'+'}.tl-faq[open]>summary .tl-sign::before{content:'\\2013'}
  </style>
</helmet>
<div style="min-height:100vh;background:#F5F4F0">
  <dc-import name="Site Header" hint-size="100%,102px"></dc-import>
  <main style="max-width:800px;margin:0 auto;padding:40px 20px 96px;display:flex;flex-direction:column;gap:56px">
    <section style="display:flex;flex-direction:column;gap:20px">
      <span style="${MONO};font-size:12px;letter-spacing:.08em;color:#7f806f">${esc(fmv('content_type') === 'compare' || /\bvs\b/i.test(h1) ? 'COMPARISON' : 'REVIEW')} · UPDATED ${esc(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase())}</span>
      <h1 style="margin:0;font-size:clamp(36px,5vw,56px);line-height:1.05;font-weight:500;letter-spacing:-.04em;text-wrap:balance">${esc(h1)}</h1>
${blocks(preNoH1)}
      <span style="${JB};font-size:12px;color:#666"><a href="/authors/${AU.slug}/" style="color:inherit">${esc(AU.name)}</a> · ${Math.max(1, Math.round(words / 225))} min read · reviewed from official docs and pricing</span>
${hero ? `      <figure style="margin:0;display:flex;flex-direction:column;gap:8px"><img src="${esc(hero.src)}" alt="${esc(hero.alt || '')}" width="1280" height="${hero.h || 800}" loading="lazy" style="width:100%;height:auto;border:1px solid #D3D2CD"><figcaption style="font-size:12.5px;color:#666">${esc(hero.caption || '')}</figcaption></figure>` : ''}
    </section>
${secHtml}
${faqs.length ? `    <section id="faq" style="display:flex;flex-direction:column;gap:14px">
      <span style="${MONO};font-size:12px;letter-spacing:.08em;color:#7f806f">FAQ</span>
      <h2 style="margin:0;font-size:32px;line-height:1.15;font-weight:500;letter-spacing:-.02em">FAQs about ${esc(h1.replace(/\s*(review)?\s*(20\d\d)?$/i, '').replace(/^The \d+ best /i, ''))}</h2>
      <div style="border-top:1px solid #D3D2CD">
${faqs.filter(f => dropPending(f.a)).map((f, i) => `        <details class="tl-faq" style="border-bottom:1px solid #D3D2CD"${i === 0 ? ' open="{{ yes }}"' : ''}><summary style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;cursor:pointer"><h3 style="margin:0;font-size:18px;line-height:26px;font-weight:500">${esc(f.q)}</h3><span class="tl-sign" aria-hidden="true" style="${JB};color:#666"></span></summary><p style="${P};padding:0 0 20px">${md(f.a)}</p></details>`).join('\n')}
      </div>
    </section>` : ''}
${tail.trim() ? `    <section style="background:#fff;border:1px solid #D3D2CD;padding:24px;display:flex;flex-direction:column;gap:10px">
${blocks(tail)}
    </section>` : ''}
  </main>
  <dc-import name="Site Footer" hint-size="100%,640px"></dc-import>
</div>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic { renderVals() { return { yes: true }; } }
</script>
</x-dc>
</body>
</html>
`;
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, fixLinks(html).page); // links rule: page-structures.md section 0
console.log(`wrote ${outPath} ${html.length} bytes, ${faqs.length} FAQs, ~${words} words`);
