// Lints a tools-list draft.md / final.md against page-structures.md (section 0 "Writing style and content limits",
// 1.1 to 1.9) and the house rules, before the draft goes to audit. Deterministic checks only, so the auditor spends
// its time on facts and judgment instead of counting words.
// FAIL = fix before audit. WARN = check by eye. Writes <draft folder>/lint.md and exits 1 when anything FAILs.
// Usage: node lint-draft.mjs <draft.md>
import fs from 'fs';
import path from 'path';
import os from 'os';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TEAM = path.dirname(HERE), ROOT = path.dirname(TEAM);
const file = process.argv[2];
if (!file) { console.error('usage: node lint-draft.mjs <draft.md>'); process.exit(2); }
const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const R = { FAIL: [], WARN: [], INFO: [] };
const fail = (w, m) => R.FAIL.push(`${w}: ${m}`), warn = (w, m) => R.WARN.push(`${w}: ${m}`), info = (w, m) => R.INFO.push(`${w}: ${m}`);

// ---- text helpers (sentence rules match build-tools-page.mjs)
const plain = s => String(s ?? '').replace(/<!--[\s\S]*?-->/g, ' ').replace(/\[LINK PENDING:[^\]]*\]/g, ' ').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
  .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\s+/g, ' ').trim();
const words = s => plain(s).split(' ').filter(w => /[A-Za-z0-9$€£%]/.test(w)).length;
function sentences(src0) {
  const s = String(src0 ?? '').trim(); const out = []; let depth = 0, bold = false, start = 0;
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
// A quote that ends a sentence inside its link (["… forms."](url) Next) still ends the sentence: move the stop
// outside the link before counting. Counting only; the page text is never changed.
const _sent = sentences;
sentences = s => _sent(String(s ?? '').replace(/([.!?]["”’]?)\]\(([^)\s]+)\)/g, ']($2)$1'));
const nS = s => sentences(s).length;
const chars = x => plain(x).length;
const short = s => plain(s).slice(0, 70) + (plain(s).length > 70 ? '…' : '');

// ---- frontmatter and body
if (!src.startsWith('---\n')) fail('frontmatter', 'missing');
const fmEnd = src.indexOf('\n---', 4);
const fm = src.slice(4, fmEnd), body = src.slice(fmEnd + 4);
const fmv = k => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : ''; };
for (const k of ['title', 'seo_title', 'meta_description', 'slug', 'url', 'word_count']) if (!fmv(k)) fail('frontmatter', `missing ${k}`);
if (!fmv('canonical')) warn('frontmatter', 'no canonical (converter falls back to https://thedevedit.com + url)');
const md = fmv('meta_description'); if (md && (md.length < 120 || md.length > 160)) warn('frontmatter', `meta_description is ${md.length} chars (aim 120 to 160)`);
// Scores show only on review pages (user, 2026-12-05): "8.8/10", "8.8 /10" or "Pinecone 8.8" in the title or meta fails elsewhere.
const SCORE = /\b\d{1,2}(?:\.\d)?\s*\/\s*10\b|\b[A-Z][\w+-]*\s(?:10|[1-9])\.\d(?![\d.%])/;
if (!/^reviews?$/.test(fmv('content_type'))) for (const k of ['title', 'seo_title', 'meta_description']) {
  const m = fmv(k).match(SCORE); if (m) fail('frontmatter', `${k} shows a score ("${m[0]}"); scores appear only on review pages`);
}

const text = body.replace(/<!--(?! END OF CARD)[\s\S]*?-->/g, '');
const EYE = /^`\/\/ ([A-Z ,'-]+)`/m;
function section(name) {
  const i = text.indexOf('`// ' + name + '`'); if (i < 0) return null;
  const rest = text.slice(i + name.length + 5); const j = rest.search(EYE);
  return (j < 0 ? rest : rest.slice(0, j)).trim();
}
const blocks = s => s.split(/\n\s*\n/).map(x => x.replace(/\s+$/, '')).filter(x => x.trim());
const isSkip = b => /^\s*(\||#|`\/\/|`#\d|<!--|<a id=|\[NEEDS HUMAN INPUT|```)/.test(b) || /^\*\*[^*]+\*\* · \*\*\d/.test(b);
const isList = b => /^\s*([-*]|\d+\.) /.test(b);
const listItems = b => b.split('\n').reduce((a, l) => { if (/^\s*([-*]|\d+\.) /.test(l)) a.push(l); else if (a.length) a[a.length - 1] += ' ' + l.trim(); return a; }, []);
const para = (where, b, maxS = 2, maxW = 45) => {
  const n = nS(b), w = words(b);
  if (n > maxS || w > maxW) fail(where, `paragraph has ${n} sentences / ${w} words (max ${maxS} / ${maxW}): "${short(b)}"`);
  for (const s of sentences(b)) if (words(s) > 30) warn(where, `sentence of ${words(s)} words (max about 30): "${short(s)}"`);
};

// ---- whole page: dashes, banned words, excluded vendors, pending links
const prose = plain(text);
if (/—/.test(text)) fail('page', `${(text.match(/—/g) || []).length} em dash(es): rewrite the sentence`);
{
  const rows = fs.readFileSync(path.join(TEAM, 'content.md'), 'utf8').split('## 5.')[1]?.split('\n## ')[0].split('\n').filter(l => /^\| [a-z]/i.test(l) && !/^\| Avoid/.test(l)) || [];
  const terms = rows.flatMap(l => l.split('|')[1].replace(/\([^)]*\)/g, '').split(',')).map(t => t.trim()).filter(t => t.length > 3 && !/\bX\b/.test(t) && !/^(in today's|whether you're|space)$/i.test(t));
  const noQuotes = prose.replace(/"[^"]*"|“[^”]*”/g, ' ');
  for (const t of new Set(terms)) { const m = noQuotes.match(new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi')); if (m) warn('banned words', `"${t}" x${m.length} (content.md section 5; fine only in its literal sense)`); }
  for (const p of ["in today's", "whether you're", 'look no further', 'it is worth noting', "it's worth noting"]) if (noQuotes.toLowerCase().includes(p)) warn('banned words', `"${p}"`);
}
{
  const ex = fs.readFileSync(path.join(TEAM, 'excluded-vendors.md'), 'utf8').split('\n').filter(l => /^\| [^-|]/.test(l) && !/^\| Vendor/.test(l))
    .map(l => l.split('|').map(c => c.trim())).map(c => ({ name: c[1].replace(/\s*\(.*\)$/, ''), domain: c[2] }));
  const ALLOW = [/GitHub Copilot/g, /Copilot/g, /\bCursor\b/g, /\bLangChain\b/g];
  let scan = body; for (const a of ALLOW.slice(0, 1)) scan = scan.replace(a, ' ');
  const urls = [...body.matchAll(/https?:\/\/[^\s)\]>"'`|]+/g)].map(m => m[0].replace(/[.,;:]+$/, ''));
  const scanText = plain(scan.replace(/https?:\/\/[^\s)\]>"'`|]+/g, ' '));
  for (const v of ex) {
    if (/^(Cursor|LangChain)$/i.test(v.name)) continue;
    const vre = new RegExp('(^|[^A-Za-z0-9])' + v.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])');
    if (v.name.length > 2) for (const p of scanText.split(/(?<=[.!?])\s+/)) if (vre.test(p)) {
      if (v.name === 'GitHub' && /Copilot/.test(p)) warn('excluded vendor', `"GitHub" next to Copilot (allowed only as GitHub Copilot): "${short(p)}"`);
      else if (v.name === 'Lambda' && /AWS Lambda|Lambda function/.test(p)) continue; // AWS Lambda is an AWS product (allowed), not Lambda the GPU cloud
      else fail('excluded vendor', `"${v.name}" appears: "${short(p)}"`);
    }
    if (v.domain) for (const u of urls) {
      let h; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch { continue; }
      if (h === v.domain || h.endsWith('.' + v.domain)) {
        if (/github\.com$/.test(v.domain) && /copilot/i.test(u)) continue; // GitHub Copilot pages are allowed
        if (/^(cursor\.com|langchain\.com)$/.test(v.domain)) continue;
        fail('excluded vendor', `link to ${v.domain}: ${u}`);
      }
    }
  }
}
{
  const live = [...fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8').matchAll(/'(\/[a-z0-9-]+\/)':\s*\{\s*summary/g)].map(m => m[1]);
  for (const m of body.matchAll(/\[LINK PENDING:\s*([^\]]*)\]/g)) {
    const slug = (m[1].match(/\/[a-z0-9-]+\//) || [])[0];
    if (slug && live.includes(slug)) fail('links', `${slug} is live now: replace [LINK PENDING: ${m[1]}] with a real link`);
  }
  const pend = (body.match(/\[LINK PENDING:/g) || []).length, hum = (body.match(/\[NEEDS HUMAN INPUT/g) || []).length;
  info('markers', `${pend} LINK PENDING (sentences with one are left off the page), ${hum} NEEDS HUMAN INPUT`);
}

// ---- 1.1 header: H1 count, dek
const h1 = (text.match(/^# (.+)$/m) || [])[1] || ''; if (!h1) fail('header', 'no H1');
const afterH1 = text.slice(text.indexOf('# ' + h1) + h1.length + 2);
const dek = blocks(afterH1)[0] || '';
if (words(dek) > 48 || chars(dek) > 290) fail('dek', `${words(dek)} words / ${chars(dek)} characters (3 lines ideal, 4 at most: 48 words / 290 characters)`); else if (words(dek) < 28 || words(dek) > 40) warn('dek', `${words(dek)} words (3 lines is about 30 to 40)`);

// ---- 1.2 short answer
const sa = section('THE SHORT ANSWER');
if (!sa) fail('short answer', 'section missing'); else {
  const ps = blocks(sa).filter(b => !isSkip(b) && !isList(b));
  const tw = ps.reduce((a, b) => a + words(b), 0);
  const tc = ps.reduce((a, b) => a + chars(b), 0); if (ps.length > 2 || tw < 35 || tw > 58 || tc > 370) fail('short answer', `${ps.length} paragraphs / ${tw} words / ${tc} characters (3 to 5 lines: 35 to 58 words, 370 characters, 1 or 2 paragraphs)`);
  ps.forEach(b => para('short answer', b));
  const picks = blocks(sa).filter(isList).flatMap(listItems);
  if (picks.length !== 3) warn('short answer', `${picks.length} quick picks (page-structures 1.2 has 3)`);
  for (const p of picks) { const parts = p.split(' · '); const why = parts[2] || ''; const label = plain(parts[0]).replace(/^-\s*/, ''); if (chars(why) < 45 || chars(why) > 60) fail('quick pick', `why line is ${chars(why)} characters (45 to 60, two lines in every box): "${plain(why)}"`); if (label.length > 20) fail('quick pick', `label "${label}" is ${label.length} characters (20 at most)`); }
}

// ---- 1.3 how we evaluated: short paragraphs; table cells are exempt from paragraph caps but stay lean
const hwe = section('HOW WE EVALUATED') ?? section('HOW WE TESTED');
let weights = [];
if (!hwe) fail('how we evaluated', 'section missing'); else {
  const ps = blocks(hwe).filter(b => !isSkip(b));
  // How we evaluated no longer renders (user, 2026-11-15); only its rubric table feeds the "How we score" line.
  if (ps.filter(b => !isList(b)).length > 5) warn('how we evaluated', `${ps.filter(b => !isList(b)).length} paragraphs (keep it short: what was reviewed, how tools were chosen and ordered, the caveat)`);
  const rows = hwe.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l));
  if (rows.length > 1) {
    const hdr = rows[0].split('|').map(c => c.trim().toLowerCase()); const wi = hdr.findIndex(h => h.startsWith('weight'));
    for (const r of rows.slice(1)) {
      const c = r.split('|').map(x => x.trim());
      if (wi > 0) { const w = parseFloat(c[wi]); if (!isNaN(w)) weights.push([c[1].toLowerCase(), w / 100]); }
      for (const cell of c) if (words(cell) > 60) warn('rubric table', `cell of ${words(cell)} words (aim 60 or fewer; keep every scoring rule): "${short(cell)}"`);
    }
    const sum = weights.reduce((a, [, w]) => a + w, 0); if (weights.length && Math.abs(sum - 1) > 1e-6) fail('rubric', `weights add up to ${Math.round(sum * 100)}%`);
  }
}

// ---- 1.4 table rows, 1.6 reviews
const ct = section('COMPARISON TABLE') || '';
const tableRows = ct.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).slice(1);
const rv = section('THE REVIEWS');
const tools = [];
if (!rv) fail('reviews', 'section missing'); else {
  const parts = rv.split(/^`#\d+`.*$/m).slice(1);
  const ORDER_REQ = ['WHY WE PICKED IT', "WHO IT'S FOR", 'STANDOUT FEATURES', 'PRICING', 'PROS', 'CONS'];
  for (const b of parts) {
    const name = (b.match(/^#{2,3} (.+)$/m) || [, '?'])[1].trim(); const W = `review ${name}`;
    const lead = b.match(/^\*\*(.+?)\*\* · \*\*(\d+(?:\.\d+)?) \/10\*\*/m); if (!lead) { fail(W, 'no lead line "**Best for…** · **9.5 /10** · [Visit…]"'); continue; }
    const after = b.slice(b.indexOf(lead[0]) + lead[0].length).replace(/^[^\n]*\n/, '');
    if (!after.includes('<!-- END OF CARD -->')) { fail(W, 'no <!-- END OF CARD --> marker'); continue; }
    const [cardPart, below] = after.split('<!-- END OF CARD -->');
    const cl = blocks(cardPart).filter(x => !isSkip(x)).join(' ');
    if (nS(cl) !== 1 || words(cl) < 15 || words(cl) > 24 || chars(cl) < 95 || chars(cl) > 145) fail(W, `card lead is ${nS(cl)} sentence(s) / ${words(cl)} words / ${chars(cl)} characters (2 to 3 lines: one sentence, 15 to 24 words, 95 to 145 characters)`);
    if (!/^\S.* (is|are) /.test(plain(cl).slice(0, 80))) warn(W, 'card lead should open as a definition ("<Tool> is …") for AEO');
    // fields
    const lines = below.split('\n'); const fields = []; const free = [];
    for (let k = 0; k < lines.length; k++) {
      const l = lines[k]; if (!l.trim() || isSkip(l)) continue;
      const m = l.match(/^- \*\*([A-Z][A-Z' ]+):\*\*\s*(.*)$/);
      if (m) {
        const f = { lab: m[1], text: m[2].trim(), items: [] };
        while (k + 1 < lines.length && (/^\s+[-*] /.test(lines[k + 1]) || (!lines[k + 1].trim() && /^\s+[-*] /.test(lines[k + 2] || '')))) { k++; if (lines[k].trim()) f.items.push(lines[k].replace(/^\s+[-*] /, '')); }
        while (!f.items.length && k + 1 < lines.length && lines[k + 1].trim() && !/^\s*[-*] |^\s*</.test(lines[k + 1])) f.text += ' ' + lines[++k].trim();
        fields.push(f);
      } else if (!fields.length) { /* overview, checked below */ } else free.push(l);
    }
    const ov = blocks(below.split(/^- \*\*/m)[0]).filter(x => !isSkip(x) && !isList(x));
    if (ov.length > 1) warn(W, `${ov.length} overview paragraphs before the fields (1.6 allows 1)`);
    ov.forEach(x => para(W + ' overview', x));
    if (free.length) fail(W, `free-form text after the fields (1.6: no extra paragraphs): "${short(free[0])}"`);
    const labs = fields.map(f => f.lab);
    for (const old of ['LIMITATIONS', 'STANDOUT FEATURE']) if (labs.includes(old)) fail(W, `old field ${old} (use the 1.6 fields)`);
    for (const r of ORDER_REQ) if (!labs.includes(r)) fail(W, `missing field ${r}`);
    if (!labs.includes('SCORE BREAKDOWN')) fail(W, 'missing SCORE BREAKDOWN');
    const seq = labs.filter(l => ORDER_REQ.includes(l) || l === 'INTEGRATIONS' || l === 'SCORE BREAKDOWN');
    const want = ['WHY WE PICKED IT', "WHO IT'S FOR", 'STANDOUT FEATURES', 'INTEGRATIONS', 'PRICING', 'PROS', 'CONS', 'SCORE BREAKDOWN'].filter(l => seq.includes(l));
    if (seq.join('|') !== want.join('|')) fail(W, `field order is ${seq.join(' > ')} (1.6 order: ${want.join(' > ')})`);
    const extra = labs.filter(l => !want.includes(l) && !['LIMITATIONS', 'STANDOUT FEATURE'].includes(l));
    if (extra.length > 1) warn(W, `${extra.length} topic fields (${extra.join(', ')}); 1.6 allows one`);
    const F = l => fields.find(f => f.lab === l);
    const cap = (l, maxS, maxW, minS = 1) => { const f = F(l); if (!f) return; if (f.items.length) return fail(W, `${l} should be text, not bullets`); const n = nS(f.text), w = words(f.text); if (n > maxS || n < minS || w > maxW) fail(W, `${l} is ${n} sentences / ${w} words (allowed ${minS} to ${maxS} / ${maxW})`); };
    const list = (l, min, max, maxW) => { const f = F(l); if (!f) return; if (!f.items.length) return fail(W, `${l} needs indented bullets`); if (f.items.length < min || f.items.length > max) fail(W, `${l} has ${f.items.length} bullets (${min === max ? min : min + ' to ' + max})`); for (const it of f.items) if (words(it) > maxW) fail(W, `${l} bullet of ${words(it)} words (max ${maxW}): "${short(it)}"`); };
    cap('WHY WE PICKED IT', 3, 70, 2); cap("WHO IT'S FOR", 1, 25); cap('PRICING', 2, 30);
    list('STANDOUT FEATURES', 3, 5, 20); list('PROS', 3, 3, 12); list('CONS', 3, 3, 12);
    for (const it of F('STANDOUT FEATURES')?.items || []) if (!/^\*\*[^*]+\*\*/.test(it)) warn(W, `standout bullet without a bold feature name: "${short(it)}"`);
    const ig = F('INTEGRATIONS'); if (ig) { if (ig.items.length) fail(W, 'INTEGRATIONS should be one line');
      // Count names only: the source credit ("per …", "through …"), notes in brackets and caveats after ";" are not items.
      const n = plain(ig.text).replace(/^.*?\binclude\s+/i, '').replace(/;.*$/, '').replace(/\s*\([^)]*\)/g, '').replace(/,\s*(?:shown|listed|documented) (?:in|on) [^,]*(?=,)/gi, '').replace(/,?\s+(?:per|through|via|according to)\s.*$|,\s+from\s.*$/i, '').split(/,\s*|\s+and\s+/).filter(x => x.trim()).length;
      if (n < 4 || n > 8) warn(W, `INTEGRATIONS names ${n} items (aim 4 to 8)`); if (words(ig.text) > 40) fail(W, `INTEGRATIONS is ${words(ig.text)} words (one line)`); }
    for (const l of extra) { const f = F(l); if (f.items.length) list(l, 2, 4, 20); else cap(l, 2, 45); }
    const bw = ov.reduce((a, x) => a + words(x), 0) + fields.filter(f => f.lab !== 'SCORE BREAKDOWN').reduce((a, f) => a + words(f.lab) + words(f.text) + f.items.reduce((s, i) => s + words(i), 0), 0);
    if (bw > 300) fail(W, `${bw} words below the card (aim 180 to 260)`); else if (bw < 180 || bw > 260) warn(W, `${bw} words below the card (aim 180 to 260)`);
    // rubric math
    const sb = F('SCORE BREAKDOWN'); let total = null;
    if (sb && weights.length) {
      const pairs = plain(sb.text).split(' · ').map(x => { const m = x.trim().match(/^(.*?)\s+(\d+(?:\.\d+)?)$/); return m ? [m[1].toLowerCase(), +m[2]] : null; });
      if (pairs.some(p => !p)) fail(W, 'SCORE BREAKDOWN should read "Criterion 9.5 · Criterion 8 · …"');
      else if (pairs.length !== weights.length) fail(W, `SCORE BREAKDOWN has ${pairs.length} criteria, rubric has ${weights.length}`);
      else {
        total = pairs.reduce((a, [n, s], i) => { const wm = weights.find(([wn]) => wn.split(/\s+/)[0] === n.split(/\s+/)[0]) || weights[i]; return a + wm[1] * s; }, 0);
        const r1 = Math.round(total * 10 + 1e-9) / 10; if (Math.abs(r1 - +lead[2]) > 1e-9) fail(W, `weighted total ${total.toFixed(3)} rounds to ${r1.toFixed(1)}, card says ${lead[2]}`);
      }
    }
    tools.push({ name, score: +lead[2], total });
  }
  const n = tools.length; const hn = +(h1.match(/\b(\d+)\b/) || [])[1];
  if (n > 7) fail('reviews', `${n} tools (user rule: at most 7)`);
  if (hn && hn !== n) fail('header', `H1 says ${hn}, page reviews ${n}`);
  if (tableRows.length && tableRows.length !== n) fail('table', `${tableRows.length} table rows vs ${n} reviews`);
  for (let i = 1; i < tools.length; i++) { const a = tools[i - 1], b = tools[i]; const x = a.total ?? a.score, y = b.total ?? b.score; if (y > x + 1e-9) fail('ranking', `${b.name} (${y.toFixed(3)}) outscores ${a.name} (${x.toFixed(3)}) above it`); }
}

// ---- scores stay off the page (user, 2026-12-05): only review pages show a tool's score. On a tools list the
// lead-line score, SCORE BREAKDOWN and the HOW WE EVALUATED rubric are internal data for the ranking check above;
// no reader-facing text (frontmatter, dek, short answer, table, cards, FAQ) may carry a score or rubric points.
{
  const SCORE_TALK = /\b\d+(?:\.\d+)?\s*\/\s*10\b|\(\d+\.\d\)|full marks|\b(?:scores?|scored|scoring)\s+(?:\d|full|high|low|well|best|highest|lowest)|\btop scorer\b|highest[- ]scoring|\b(?:editorial|our|its|the top)\s+scores?\b|\bloses? (?:a |one |\d+ )?points?\b/i;
  const visible = (fm + '\n' + text.replace(hwe || '\u0000', ''))
    .replace(/\*\*\d+(?:\.\d+)? \/10\*\*(?: \(editorial score\))?/g, '') // lead-line score (internal)
    .replace(/^\s*- \*\*SCORE BREAKDOWN:\*\*.*$/gm, ''); // per-criterion scores (internal)
  for (const line of visible.split('\n')) for (const s of sentences(line)) {
    if (SCORE_TALK.test(plain(s)) && !/sponsorship never changes|same rubric|risk scor|re-scor|CVSS|EPSS|security score|secure score/i.test(s)) fail('score on page', `scores show only on review pages; rank in words instead: "${short(s)}"`);
  }
}

// ---- 1.7 also considered, 1.8 how to choose, 1.9 FAQ
const ac = null; // Also considered no longer renders (user, 2026-11-15)
// 1.7: the why-it-missed line is 20 words at most; one short cross-link sentence to the page that covers it is extra.
if (ac) for (const li of blocks(ac).filter(isList).flatMap(listItems)) {
  const t = li.replace(/^\s*- `[^`]*` \*\*[^*]+\*\*:?\s*/, '');
  const ss = sentences(t); const xl = ss.filter(s => /thedevedit\.com|\]\(\/[a-z0-9-]+\/\)|\[LINK PENDING:/.test(s) && words(s) <= 14);
  const w = ss.filter(s => !xl.includes(s)).reduce((a, s) => a + words(s), 0);
  if (w > 20) fail('also considered', `${w} words before the cross-link (max 20): "${short(li)}"`);
}
const hc = null; // How to choose no longer renders (user, 2026-11-15)
if (hc) for (const li of blocks(hc).filter(isList).flatMap(listItems)) { const t = li.replace(/^\s*\d+\.\s*\*\*[^*]+\*\*\s*/, ''); if (words(t) > 40 || nS(t) > 2) fail('how to choose', `answer is ${nS(t)} sentences / ${words(t)} words (max 2 / 40): "${short(li)}"`); }
const fq = section('FAQ');
if (fq) {
  const qs = [...fq.matchAll(/^\*\*(.+\?)\*\*\n([\s\S]*?)(?=\n\*\*.+\?\*\*\n|$)/gm)];
  if (qs.length < 4 || qs.length > 5) warn('faq', `${qs.length} questions (4 to 5)`);
  for (const q of qs) { const a = q[2].trim(); if (words(a) > 60 || nS(a) > 3) fail('faq', `"${q[1]}" answer is ${nS(a)} sentences / ${words(a)} words (max 3 / 60)`); }
}

// ---- generic paragraph rule for anything not covered above
for (const [name, s] of [['about / cta', (text.split('`// FAQ`')[1] || '').split(/^\*\*About the author\*\*/m)[1] || '']]) blocks(s).filter(b => !isSkip(b) && !isList(b)).forEach(b => para(name, b, 3, 60));

// ---- length, read time
const bodyWords = words(text.replace(/^\|.*$/gm, m => m));
const wc = +fmv('word_count'); if (wc && Math.abs(wc - bodyWords) / bodyWords > 0.05) warn('word count', `frontmatter word_count ${wc}, lint counts about ${bodyWords} (recount)`);
const rt = +((text.match(/(\d+) min read/) || [])[1]); const want = Math.round((wc || bodyWords) / 225);
if (rt && Math.abs(rt - want) > 1) warn('read time', `${rt} min read, words ÷ 225 gives ${want}`);
if (bodyWords > 3600) warn('length', `about ${bodyWords} words (target 3,000 to 3,400 under the 1.6 caps)`);

// ---- the converter must accept it
try {
  const tmp = path.join(os.tmpdir(), 'lint-' + process.pid + '.mjs');
  // Older pages take SSO / score breakdowns from their published page-content.mjs (the converter's base argument).
  const basePc = path.join(path.dirname(file), 'page-content.mjs');
  const err = execFileSync(process.execPath, [path.join(HERE, 'final-to-content.mjs'), file, tmp, new Date().toISOString().slice(0, 10), ...(fs.existsSync(basePc) ? [basePc] : [])], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  fs.rmSync(tmp, { force: true });
} catch (e) { fail('converter', String(e.stderr || e.message).split('\n').find(l => /Error/.test(l)) || 'final-to-content.mjs failed'); }

// ---- report
const out = [`# Lint: ${path.basename(file)} (${new Date().toLocaleString('sv-SE').slice(0, 16)})`, '',
  `**${R.FAIL.length} FAIL · ${R.WARN.length} WARN** · ${tools.length} tools · about ${bodyWords} words`, '',
  ...(R.FAIL.length ? ['## FAIL (fix before audit)', ...R.FAIL.map(x => '- ' + x), ''] : []),
  ...(R.WARN.length ? ['## WARN (check by eye)', ...R.WARN.map(x => '- ' + x), ''] : []),
  ...(R.INFO.length ? ['## Info', ...R.INFO.map(x => '- ' + x), ''] : [])].join('\n');
fs.writeFileSync(path.join(path.dirname(file), 'lint.md'), out);
console.log(out);
process.exit(R.FAIL.length ? 1 : 0);
