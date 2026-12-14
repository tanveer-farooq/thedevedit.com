// Lints any draft.md / final.md (tools, alternatives, review, compare) against page-structures.md (section 0 "Writing
// style and content limits", 1.1 to 1.9 for lists) and the house rules, before the draft goes to audit. Deterministic
// checks only, so the auditor spends its time on facts and judgment instead of counting words. Since 2026-12-05 it
// also catches the recurring audit blockers: template tokens, testing claims, byline, unrecorded absence claims,
// repeated sentences, dead internal links, score-table math and displayed scores on review pages (the only pages that
// show a score since 2026-12-05), and unapproved rubrics (rubrics.md).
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
// Page type decides which sections are required. Before 2026-12-05 review and compare pages got 4 false FAILs here
// and none of the real checks, so the auditor caught caps and math by hand, one revision round at a time.
const ct0 = (fmv('content_type') || '').toLowerCase(), slug0 = fmv('slug') || fmv('url');
const TYPE = /review/.test(ct0) || (!ct0 && /-review\/?$/.test(slug0)) ? 'review'
  : /compar|vs/.test(ct0) || (!ct0 && /-vs-/.test(slug0)) ? 'compare'
  : /alternative/.test(ct0) || (!ct0 && /-alternatives\/?$/.test(slug0)) ? 'alternatives' : 'tools';
const LIST = TYPE === 'tools' || TYPE === 'alternatives';
info('page type', `${TYPE} (from ${ct0 ? 'content_type' : 'slug'})`);
// Scores show only on review pages (user, 2026-12-05): "8.8/10", "8.8 /10" or "Pinecone 8.8" in the title or meta fails elsewhere.
const SCORE = /\b\d{1,2}(?:\.\d)?\s*\/\s*10\b|\b[A-Z][\w+-]*\s(?:10|[1-9])\.\d(?![\d.%])/;
if (!/^reviews?$/.test(fmv('content_type'))) for (const k of ['title', 'seo_title', 'meta_description']) {
  if (TYPE === 'review') break; // review pages with no content_type (found from the slug, e.g. /pinecone-review/) keep their score too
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
  // Projects of excluded hosts (excluded-vendors.md, Appium paragraph): not table rows, so list them here.
  for (const n of ['Jenkins', 'WebdriverIO', 'Jest', 'Mocha', 'Electron', 'Kubernetes', 'OpenTelemetry', 'Prometheus', 'HashiCorp', 'Terraform', 'Red Hat', 'Device42']) ex.push({ name: n, domain: '' });
  const ALLOW = [/GitHub Copilot/g, /Copilot/g, /\bCursor\b/g, /\bLangChain\b/g];
  let scan = body; for (const a of ALLOW.slice(0, 1)) scan = scan.replace(a, ' ');
  const urls = [...body.matchAll(/https?:\/\/[^\s)\]>"'`|]+/g)].map(m => m[0].replace(/[.,;:]+$/, ''));
  const scanText = plain(scan.replace(/https?:\/\/[^\s)\]>"'`|]+/g, ' '));
  // Subject exception (user, 2026-12-06: "compelte it all these now then"): these alternatives pages may name
  // their own excluded subject and link its site; every listed alternative is still checked.
  const SUBJECT_OK = { 'pagerduty-alternatives': 'PagerDuty', 'fivetran-alternatives': 'Fivetran', 'snowflake-alternatives': 'Snowflake', 'teamviewer-alternatives': 'TeamViewer', 'jenkins-alternatives': 'Jenkins',
    // Review-page exceptions (user, 2026-12-06: "Write all 12 reviews"): each only on its own review page.
    'github-review': 'GitHub', 'github-actions-review': ['GitHub Actions', 'GitHub'], 'pagerduty-review': 'PagerDuty', 'new-relic-review': 'New Relic',
    'sentry-review': 'Sentry', 'fivetran-review': 'Fivetran', 'snowflake-review': 'Snowflake', 'teamviewer-review': 'TeamViewer',
    'ninjaone-review': 'NinjaOne', 'vmware-workstation-review': ['VMware', 'Broadcom'], 'freshservice-review': ['Freshservice', 'Freshworks'], 'podman-review': 'Podman' };
  const subj = SUBJECT_OK[fmv('slug')];
  for (const v of ex) {
    if (/^(Cursor|LangChain)$/i.test(v.name)) continue;
    if (subj && [].concat(subj).some(n => v.name.toLowerCase() === n.toLowerCase())) continue;
    const vre = new RegExp('(^|[^A-Za-z0-9])' + v.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])');
    if (v.name.length > 2) for (const p of scanText.split(/(?<=[.!?])\s+/)) if (vre.test(p)) {
      if (v.name === 'GitHub' && /Copilot/.test(p)) warn('excluded vendor', `"GitHub" next to Copilot (allowed only as GitHub Copilot): "${short(p)}"`);
      else if (v.name === 'Lambda' && /AWS Lambda|Lambda function/.test(p)) continue; // AWS Lambda is an AWS product (allowed), not Lambda the GPU cloud
      else if (v.name === 'Ghost' && !/Ghost(?! Inspector)/.test(p)) continue; // Ghost Inspector (SureSwift Capital, ghostinspector.com/about/) is not Ghost (ghost.build), lead 2026-12-05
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
if (!sa) { if (LIST) fail('short answer', 'section missing'); } else {
  const ps = blocks(sa).filter(b => !isSkip(b) && !isList(b));
  const tw = ps.reduce((a, b) => a + words(b), 0);
  const tc = ps.reduce((a, b) => a + chars(b), 0); if (ps.length > 2 || tw < 35 || tw > 58 || tc > 370) fail('short answer', `${ps.length} paragraphs / ${tw} words / ${tc} characters (3 to 5 lines: 35 to 58 words, 370 characters, 1 or 2 paragraphs)`);
  ps.forEach(b => para('short answer', b));
  const picks = LIST ? blocks(sa).filter(isList).flatMap(listItems) : [];
  if (LIST && picks.length !== 3) warn('short answer', `${picks.length} quick picks (page-structures 1.2 has 3)`);
  for (const p of picks) { const parts = p.split(' · '); const why = parts[2] || ''; const label = plain(parts[0]).replace(/^-\s*/, ''); if (chars(why) < 45 || chars(why) > 60) fail('quick pick', `why line is ${chars(why)} characters (45 to 60, two lines in every box): "${plain(why)}"`); if (label.length > 20) fail('quick pick', `label "${label}" is ${label.length} characters (20 at most)`); }
}

// ---- 1.3 how we evaluated: short paragraphs; table cells are exempt from paragraph caps but stay lean
const hwe = section('HOW WE EVALUATED') ?? section('HOW WE TESTED');
let weights = [];
if (!hwe) { if (LIST) fail('how we evaluated', 'section missing'); } else {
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
  if (TYPE === 'alternatives') {
    // 4.6: the page shows one row per criterion, "name · what we check", with no weights or scoring arithmetic.
    const hdr = rows.length ? rows[0].split('|').map(c => c.trim().toLowerCase()) : [];
    const qi = hdr.findIndex(h => h.startsWith('what we check'));
    if (qi < 0) fail('how we evaluated', 'rubric table needs a "What we check" column: the reader-facing method rows (page-structures 4.6)');
    else for (const r of rows.slice(1)) { const c = r.split('|').map(x => x.trim()); if (!c[qi] || /%|\b10 =|\bminus \d|\bfloor\b|\/10|\bpoints?\b|\bscor/i.test(c[qi])) fail('how we evaluated', `"What we check" for ${c[1] || '?'} needs plain words, no weights or scoring: "${short(c[qi] || '')}"`); }
    const lead = ps.find(b => !isList(b) && !/^\s*\|/.test(b)) || '';
    if (!lead) fail('how we evaluated', 'lead paragraph missing (4.6: when the docs and pricing pages were read; no tool installed, run or benchmarked)');
    else if (words(lead) > 35) fail('how we evaluated', `lead paragraph is ${words(lead)} words (4.6: 35 at most)`);
  }
}

// ---- 1.4 table rows, 1.6 reviews
const ct = section('COMPARISON TABLE') || '';
const tableRows = ct.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).slice(1);
if (TYPE === 'alternatives') {
  // 4.2: the table is the right side of the "Switching from" card; its first row fills the left side.
  if (!ct) fail('table', 'section missing (`// COMPARISON TABLE`)');
  else {
    const hdr = (ct.split('\n').find(l => /^\|/.test(l)) || '').toUpperCase();
    if (/SCORE|DEPLOY/.test(hdr)) fail('table', 'no SCORE or DEPLOYMENT column on alternatives pages (4.2: TOOL | BEST FOR | PRICING | FREE TIER | Visit)');
    for (const c of ['BEST FOR', 'PRICING', 'FREE TIER']) if (!hdr.includes(c)) fail('table', `needs a ${c} column (4.2)`);
    if (tableRows.length && !/\(reference\)/i.test(tableRows[0])) fail('table', 'first row must be the tool being replaced, marked "(reference)"; it fills the Switching from card');
    if (!ct.split('\n').some(l => /^How we rank: we compare [^%\d]+ from official docs and pricing\.$/.test(plain(l)))) fail('table', 'missing the line "How we rank: we compare <criteria, no weights> from official docs and pricing."');
  }
  // 4.5: four reasons, each a 2-to-4-word bold title and one sentence of at most 25 words.
  const why = section('WHY TEAMS SWITCH');
  if (!why) fail('why', 'section missing (`// WHY TEAMS SWITCH`, 4 reasons)');
  else {
    const items = blocks(why).filter(isList).flatMap(listItems).map(x => x.replace(/^\s*[-*]\s+/, ''));
    if (items.length !== 4) fail('why', `${items.length} reasons (4.5: exactly 4)`);
    for (const it of items) {
      const m = it.match(/^\*\*([^*]+?):?\*\*:?\s*(.+)$/); if (!m) { fail('why', `reason needs a bold title: "${short(it)}"`); continue; }
      const tw = m[1].trim().split(/\s+/).length; if (tw < 2 || tw > 4) fail('why', `title "${m[1]}" is ${tw} word(s) (2 to 4)`);
      if (nS(m[2]) !== 1 || words(m[2]) > 25) fail('why', `"${m[1]}" is ${nS(m[2])} sentence(s) / ${words(m[2])} words (one sentence, 25 at most)`);
    }
  }
}
const rv = section('THE REVIEWS');
const tools = [];
if (!rv) { if (LIST) fail('reviews', 'section missing'); } else {
  const parts = rv.split(/^`#\d+`.*$/m).slice(1);
  const ORDER_REQ = ['WHY WE PICKED IT', "WHO IT'S FOR", 'STANDOUT FEATURES', 'PRICING', 'PROS', 'CONS'];
  for (const b of parts) {
    const name = (b.match(/^#{2,3} (.+)$/m) || [, '?'])[1].trim(); const W = `review ${name}`;
    const lead = b.match(/^\*\*(.+?)\*\* · \*\*(\d+(?:\.\d+)?) \/10\*\*/m); if (!lead) { fail(W, 'no lead line "**Best for…** · **9.5 /10** · [Visit…]"'); continue; }
    const after = b.slice(b.indexOf(lead[0]) + lead[0].length).replace(/^[^\n]*\n/, '');
    if (!after.includes('<!-- END OF CARD -->')) { fail(W, 'no <!-- END OF CARD --> marker'); continue; }
    const [cardPart, below] = after.split('<!-- END OF CARD -->');
    const cps = blocks(cardPart).filter(x => !isSkip(x)), cl = cps.join(' ');
    if (TYPE === 'alternatives') {
      // Switch layout (page-structures 4.4): the card part is the opening summary the page shows under the H3.
      const sw = cps.reduce((a, x) => a + words(x), 0);
      if (cps.length !== 2 || sw < 70 || sw > 90) fail(W, `opening summary is ${cps.length} paragraph(s) / ${sw} words (4.4: 2 paragraphs, 70 to 90 words, above the END OF CARD marker)`);
      cps.forEach(x => para(W + ' summary', x));
      if (cps[0] && !/\brank(?:s|ing|ed)? #\d+ of \d+\b/i.test(plain(cps[0]))) fail(W, 'summary paragraph 1 needs the rank in words ("It ranks #N of 7 <Tool> alternatives on our rubric.")');
      if (cps[1] && !/^As of [A-Z][a-z]{2,8} \d{4}\b/.test(plain(cps[1]))) fail(W, 'summary paragraph 2 should start "As of <Mon YYYY>,"');
    } else if (nS(cl) !== 1 || words(cl) < 15 || words(cl) > 24 || chars(cl) < 95 || chars(cl) > 145) fail(W, `card lead is ${nS(cl)} sentence(s) / ${words(cl)} words / ${chars(cl)} characters (2 to 3 lines: one sentence, 15 to 24 words, 95 to 145 characters)`);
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
    if (TYPE === 'alternatives' && ov.length) fail(W, `${ov.length} paragraph(s) between END OF CARD and the fields (4.4 has none; the summary goes above the marker)`);
    else if (ov.length > 1) warn(W, `${ov.length} overview paragraphs before the fields (1.6 allows 1)`);
    ov.forEach(x => para(W + ' overview', x));
    if (free.length) fail(W, `free-form text after the fields (1.6: no extra paragraphs): "${short(free[0])}"`);
    const labs = fields.map(f => f.lab);
    for (const old of ['LIMITATIONS', 'STANDOUT FEATURE']) if (labs.includes(old)) fail(W, `old field ${old} (use the 1.6 fields)`);
    for (const r of ORDER_REQ) if (!labs.includes(r)) fail(W, `missing field ${r}`);
    if (!labs.includes('SCORE BREAKDOWN')) fail(W, 'missing SCORE BREAKDOWN');
    const seq = labs.filter(l => ORDER_REQ.includes(l) || l === 'INTEGRATIONS' || l === 'SCORE BREAKDOWN');
    const want = ['WHY WE PICKED IT', "WHO IT'S FOR", 'STANDOUT FEATURES', 'INTEGRATIONS', 'PRICING', 'PROS', 'CONS', 'SCORE BREAKDOWN'].filter(l => seq.includes(l));
    if (seq.join('|') !== want.join('|')) fail(W, `field order is ${seq.join(' > ')} (1.6 order: ${want.join(' > ')})`);
    // Alternatives pages (section 4) carry the SWITCH IF / STAY WITH <TOOL> IF pair on top of the one topic field.
    const pair = l => TYPE === 'alternatives' && /^(SWITCH IF|STAY WITH)/.test(l);
    const extra = labs.filter(l => !want.includes(l) && !['LIMITATIONS', 'STANDOUT FEATURE'].includes(l));
    if (extra.filter(l => !pair(l)).length > 1) warn(W, `${extra.length} topic fields (${extra.join(', ')}); 1.6 allows one`);
    const F = l => fields.find(f => f.lab === l);
    const cap = (l, maxS, maxW, minS = 1) => { const f = F(l); if (!f) return; if (f.items.length) return fail(W, `${l} should be text, not bullets`); const n = nS(f.text), w = words(f.text); if (n > maxS || n < minS || w > maxW) fail(W, `${l} is ${n} sentences / ${w} words (allowed ${minS} to ${maxS} / ${maxW})`); };
    const list = (l, min, max, maxW) => { const f = F(l); if (!f) return; if (!f.items.length) return fail(W, `${l} needs indented bullets`); if (f.items.length < min || f.items.length > max) fail(W, `${l} has ${f.items.length} bullets (${min === max ? min : min + ' to ' + max})`); for (const it of f.items) if (words(it) > maxW) fail(W, `${l} bullet of ${words(it)} words (max ${maxW}): "${short(it)}"`); };
    cap('WHY WE PICKED IT', 3, 70, 2); cap("WHO IT'S FOR", 1, 25); cap('PRICING', 2, 30);
    list('STANDOUT FEATURES', 3, 5, 20); list('PROS', 3, 3, 12); list('CONS', 3, 3, 12);
    for (const it of F('STANDOUT FEATURES')?.items || []) if (!/^\*\*[^*]+\*\*/.test(it)) warn(W, `standout bullet without a bold feature name: "${short(it)}"`);
    const ig = F('INTEGRATIONS'); if (ig) { if (ig.items.length) fail(W, 'INTEGRATIONS should be one line');
      // Count names only: the source credit ("per …", "through …"), notes in brackets and caveats after ";" are not items.
      const n = plain(ig.text).replace(/^.*?\binclude\s+/i, '').replace(/;.*$/, '').replace(/\s*\([^)]*\)/g, '').replace(/,\s*(?:shown|listed|documented) (?:in|on) [^,]*(?=,)/gi, '').replace(/,?\s+(?:per|through|via|according to)\s[^,]*$|,\s+from\s[^,]*$/i, '').split(/,\s*|\s+and\s+/).filter(x => x.trim()).length;
      if (n < 4 || n > 8) warn(W, `INTEGRATIONS names ${n} items (aim 4 to 8)`); if (words(ig.text) > 40) fail(W, `INTEGRATIONS is ${words(ig.text)} words (one line)`); }
    for (const l of extra) { const f = F(l); if (f.items.length) list(l, 2, 4, 20); else cap(l, 2, 45); }
    if (TYPE === 'alternatives') {
      // 4.4: every listing carries both lines, one sentence of at most 25 words each.
      const swi = F('SWITCH IF'), stay = fields.find(f => /^STAY WITH .+ IF$/.test(f.lab));
      if (!swi) fail(W, 'missing SWITCH IF'); if (!stay) fail(W, 'missing STAY WITH <TOOL> IF');
      for (const f of [swi, stay]) if (f && (f.items.length || nS(f.text) !== 1 || words(f.text) > 25)) fail(W, `${f.lab} is ${nS(f.text)} sentence(s) / ${words(f.text)} words (4.4: one sentence, 25 words at most)`);
    }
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
  // An alternatives table may also carry the tool being replaced as its first row.
  if (tableRows.length && tableRows.length !== n && !(TYPE === 'alternatives' && tableRows.length === n + 1)) fail('table', `${tableRows.length} table rows vs ${n} reviews`);
  for (let i = 1; i < tools.length; i++) { const a = tools[i - 1], b = tools[i]; const x = a.total ?? a.score, y = b.total ?? b.score; if (y > x + 1e-9) fail('ranking', `${b.name} (${y.toFixed(3)}) outscores ${a.name} (${x.toFixed(3)}) above it`); }
}

// ---- scores stay off the page (user, 2026-12-05): only review pages show a tool's score. On a tools list the
// lead-line score, SCORE BREAKDOWN and the HOW WE EVALUATED rubric are internal data for the ranking check above;
// no reader-facing text (frontmatter, dek, short answer, table, cards, FAQ) may carry a score or rubric points.
// Review pages are the exception: they must show the score, and section 7 below checks it.
if (TYPE !== 'review')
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

// ---- every page type: the recurring audit blockers (analysis of 118 audits, 2026-12-05)
const allSent = blocks(text).filter(b => !/^\s*(\||`\/\/|<!--|```|<a id=)/.test(b)).flatMap(b => isList(b) ? listItems(b) : [b]).flatMap(b => sentences(b).map(s => s.replace(/^\s*([-*]|\d+\.)\s+/, '')));
const NEG = /\b(no|not|nothing|none|without|never|didn't|did not|isn't|wasn't|rather than)\b/i;
{
  // 1. Leftover template tokens and markers that would be published
  for (const m of new Set(body.match(/\{\{[^}]*\}\}|\bTODO\b|\bTBD\b|lorem ipsum/gi) || [])) fail('placeholder', `"${m}" would be published`);
  const ns = (body.match(/\[NEEDS SOURCE[^\]]*\]/g) || []).length; if (ns) fail('sourcing', `${ns} [NEEDS SOURCE] marker(s): source the fact from a primary page or cut it`);
  // 2. Docs-based rule: no testing claims, no /how-we-test/, no "Our test" sections
  for (const s of allSent) { const p = plain(s); if (/\bour tests?\b|\bwe (tested|ran|benchmarked|measured|installed|tried|used)\b|\bhands-on\b|\bin our (testing|experience|trials?)\b|\bour team found\b/i.test(p) && !NEG.test(p)) fail('docs-based', `testing claim on a docs-based page: "${short(s)}"`); }
  for (const s of allSent) if (/\bhands-on\b|\bhands on\b/i.test(plain(s))) fail('docs-based', `"hands-on" wording is not allowed, even negated (user 2026-12-11): "${short(s)}"`);
  if (/how-we-test/.test(body)) fail('docs-based', 'link to /how-we-test/ implies hands-on testing');
  if (/^#{2,4} .*\bour test/im.test(text)) fail('docs-based', 'an "Our test" heading: drop the section (docs-based rule)');
  // 3. Byline: only Zaid Bin Ashraf (security and IT) or Sameer Misger (everything else)
  const AUTH = ['Zaid Bin Ashraf', 'Sameer Misger'], au = fmv('author');
  if (!au) fail('byline', 'frontmatter has no author: Zaid Bin Ashraf for security and IT, Sameer Misger for everything else');
  else if (!AUTH.includes(au)) fail('byline', `author "${au}": only ${AUTH.join(' or ')}`);
  if (/editorial team/i.test(text)) fail('byline', '"Editorial Team" is credited: only Zaid or Sameer');
  // 4. Absence claims ("we found no X", "not documented"): the most-contradicted claim type in past audits.
  //    A sentence that quotes and links the vendor's own words is a documented limitation, not an absence claim.
  const ABS = /\b(we found no|found no|(could not|couldn't|did not|didn't) find|no (public|published|documented|listed|stated)\b|not (listed|documented|published|mentioned|stated)\b|(doesn't|does not|don't|do not) (list|document|mention|publish|say|show|state)\b|lists no|publishes no|(didn't|did not) (display|show|load)|nowhere (in|on))/i;
  const absent = [...new Set(allSent.filter(s => ABS.test(plain(s)) && !(/"[^"]{6,}"|“[^”]{6,}”/.test(s) && /\]\(https?:/.test(s)) && !/\bmeans (we|that)\b|\bmissing element\b/i.test(plain(s))))];
  if (absent.length) {
    const rp = path.join(path.dirname(file), 'research.md'); const res = fs.existsSync(rp) ? fs.readFileSync(rp, 'utf8').replace(/\r\n/g, '\n') : '';
    const sec = (res.split(/^## Absence checks/m)[1] || '').split(/^## /m)[0];
    const rows = Math.max(0, sec.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).length - 1);
    const msg = `${absent.length} absence sentence(s); research.md "## Absence checks" has ${rows} row(s). Each needs a row: the claim, every page searched (docs, pricing, help, trust, changelog), the site search used, and the result.`;
    if (rows < absent.length) fail('absence claims', msg); else info('absence claims', msg);
    absent.forEach(s => warn('absence claim', `"${short(s)}"`));
  }
  // 5. Say it once: the same sentence twice
  const seen = new Map(); for (const s of allSent) { const k = plain(s).toLowerCase().replace(/[^a-z0-9 ]/g, '').trim(); if (k.split(' ').length >= 8) seen.set(k, (seen.get(k) || 0) + 1); }
  for (const [k, n] of seen) if (n > 1) warn('say it once', `sentence appears ${n} times: "${k.slice(0, 70)}…"`);
  // 6. Internal links must point at a page that exists (else use [LINK PENDING: /slug/])
  const live = [...fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8').matchAll(/'(\/[a-z0-9-]+\/)':/g)].map(m => m[1]);
  for (const m of new Set([...body.matchAll(/\]\((?:https?:\/\/(?:www\.)?thedevedit\.com)?(\/[a-z0-9-]+\/)(?:#[^)]*)?\)/g)].map(m => m[1])))
    if (m !== fmv('url') && !live.includes(m) && !fs.existsSync(path.join(ROOT, m, 'index.html'))) fail('links', `internal link ${m} has no page: use [LINK PENDING: ${m}]`);
}
// 7. Review and comparison pages: paragraph caps everywhere. Review pages only (the one type that shows a score since
//    2026-12-05): the weighted score table's math, every score shown, and a Rule: line per criterion.
if (!LIST) {
  const faqAt = text.indexOf('`// FAQ`'), authorAt = text.search(/^\*\*About the author/m);
  let where = 'page';
  for (const b of blocks(text.slice(0, faqAt < 0 ? undefined : faqAt))) {
    const e = b.match(EYE); if (e) { where = e[1].toLowerCase(); continue; }
    if (isSkip(b)) continue;
    // A label line ("Choose Cypress if:", "**WHAT WE LIKED**") followed by bullets: cap the label as text, each bullet alone.
    const ls = b.split('\n'), li = ls.findIndex(l => /^\s*([-*]|\d+\.) /.test(l));
    const head = li < 0 ? b : ls.slice(0, li).join(' ').trim();
    if (head) para(where, head);
    if (li >= 0) for (const it of listItems(ls.slice(li).join('\n'))) if (words(it) > 45) fail(where, `bullet of ${words(it)} words (max 45): "${short(it)}"`);
  }
  if (authorAt > 0) blocks(text.slice(authorAt)).filter(b => !isSkip(b) && !isList(b)).slice(1).forEach(b => para('about', b, 3, 60));
}
if (TYPE === 'review') {
  const tables = []; { const L = text.split('\n'); for (let i = 0; i < L.length; i++) { if (!/^\|.*\bWeight\b/i.test(L[i])) continue; const t = []; while (i < L.length && /^\|/.test(L[i])) t.push(L[i++]); tables.push(t.filter(l => !/^\|\s*-/.test(l)).map(l => l.split('|').slice(1, -1).map(c => plain(c)))); } }
  if (!tables.length) fail('score', 'no weighted score table (Criterion | Weight | Score | Total)');
  const totals = [];
  for (const t of tables.slice(0, 1)) {
    const hdr = t[0].map(h => h.toLowerCase()), wi = hdr.findIndex(h => h.startsWith('weight'));
    const cols = hdr.map((h, i) => i).filter(i => i > wi && !/winner|rule|note|why/.test(hdr[i]));
    const rows = t.slice(1).filter(r => !/total|overall/i.test(r[0])), tot = t.slice(1).find(r => /total|overall/i.test(r[0]));
    const ws = rows.map(r => parseFloat(r[wi]) / 100); weights = rows.map((r, k) => [r[0].toLowerCase(), ws[k]]);
    const wsum = ws.reduce((a, b) => a + b, 0); if (Math.abs(wsum - 1) > 1e-6) fail('rubric', `weights add up to ${Math.round(wsum * 100)}%`);
    if (!tot) fail('score', 'score table has no Total row');
    for (const c of cols) {
      const sc = rows.map(r => parseFloat(r[c])); if (sc.some(isNaN)) continue;
      if (sc.some(s => s < 0 || s > 10)) fail('rubric', `${t[0][c]}: a criterion score is outside 0 to 10`);
      const tt = sc.reduce((a, s, k) => a + s * ws[k], 0), r1 = Math.round(tt * 10 + 1e-9) / 10, shown = tot ? parseFloat(tot[c]) : NaN;
      if (!isNaN(shown) && Math.abs(shown - r1) > 1e-9) fail('rubric math', `${t[0][c]}: weighted total ${tt.toFixed(3)} rounds to ${r1.toFixed(1)}, table says ${shown}`);
      totals.push(r1.toFixed(1));
    }
    // Every score shown above the breakdown, and in the meta, must be a rubric total.
    const top = text.slice(0, Math.max(0, text.indexOf('`// SCORE BREAKDOWN`')) || text.length);
    const tset = new Set(totals);
    for (const m of top.matchAll(/(\d{1,2}(?:\.\d)?) ?\/ ?10\b/g)) if (tset.size && !tset.has((+m[1]).toFixed(1))) fail('score', `page shows ${m[1]} /10, rubric total(s) ${[...tset].join(', ')}`);
    for (const m of (fmv('meta_description') + ' ' + fmv('seo_title') + ' ' + fmv('title')).matchAll(/(?:[Ss]cored?|score of)\s+(\d{1,2}(?:\.\d)?)/g)) if (tset.size && !tset.has((+m[1]).toFixed(1))) fail('score', `meta says scored ${m[1]}, rubric total(s) ${[...tset].join(', ')}`);
    const ruleLines = (text.match(/^\s*[-*]\s+Rule:/gm) || []).length;
    if (ruleLines < rows.length) fail('rubric', `${rows.length} criteria but ${ruleLines} "Rule:" lines on the page: show each criterion's literal rule under the table`);
  }
}
// 8. The rubric must be an approved one from rubrics.md, with the same criteria and weights. Weights come from the page
//    (tools-list HOW WE EVALUATED table, review score table) or, on pages that publish no weights (comparisons and
//    alternatives since 2026-12-05), from the rubric table in the article's research.md.
{
  const rid = fmv('rubric'), rf = path.join(TEAM, 'rubrics.md');
  let from = 'Page';
  if (!weights.length) {
    const rp = path.join(path.dirname(file), 'research.md');
    if (fs.existsSync(rp)) {
      const L = fs.readFileSync(rp, 'utf8').replace(/\r\n/g, '\n').split('\n'), i = L.findIndex(l => /^\|.*\bWeight\b/i.test(l));
      if (i >= 0) {
        const wi = L[i].split('|').map(c => c.trim().toLowerCase()).findIndex(h => h.startsWith('weight'));
        for (let k = i + 1; k < L.length && /^\|/.test(L[k]); k++) { const c = L[k].split('|').map(x => x.trim()); const w = parseFloat(c[wi]); if (!/^\|\s*-/.test(L[k]) && !isNaN(w) && !/total|overall/i.test(c[1])) weights.push([plain(c[1]).toLowerCase(), w / 100]); }
        if (weights.length) from = 'research.md';
      }
    }
  }
  if (!rid) fail('rubric', 'no "rubric:" in frontmatter: use an approved id from tech-listicle-team/rubrics.md ("Pick by category")');
  else if (!weights.length) fail('rubric', `no rubric weights found on the page or in research.md: copy rubric "${rid}" from rubrics.md into research.md`);
  else {
    const rs = fs.existsSync(rf) ? fs.readFileSync(rf, 'utf8').replace(/\r\n/g, '\n') : '';
    const sec = (rs.split(new RegExp('^## ' + rid.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$', 'm'))[1] || '').split(/^## /m)[0];
    if (!sec) fail('rubric', `"${rid}" is not in rubrics.md: a new rubric needs the user's approval first`);
    else {
      const st = (sec.match(/^Status:\s*(.+)$/m) || [, ''])[1]; if (!/^approved/i.test(st)) fail('rubric', `"${rid}" status is "${st}", not approved`);
      const want = sec.split('\n').filter(l => /^\|/.test(l) && !/^\|\s*-/.test(l)).slice(1).map(l => l.split('|').map(c => c.trim())).map(c => [plain(c[1]).toLowerCase(), parseFloat(c[2]) / 100]);
      const got = weights.map(([n, w]) => `${n} ${Math.round(w * 100)}%`).join(', '), exp = want.map(([n, w]) => `${n} ${Math.round(w * 100)}%`).join(', ');
      const norm2 = s => s.replace(/\s*\([^)]*\)/g, '').trim();
      if (want.length !== weights.length || want.some(([n, w], k) => Math.abs(w - weights[k][1]) > 1e-6 || norm2(n) !== norm2(weights[k][0]))) fail('rubric', `criteria and weights differ from rubrics.md "${rid}". ${from}: ${got}. Approved: ${exp}`);
    }
  }
}

// ---- length, read time
const bodyWords = words(text.replace(/^\|.*$/gm, m => m));
const wc = +fmv('word_count'); if (wc && Math.abs(wc - bodyWords) / bodyWords > 0.05) fail('word count', `frontmatter word_count ${wc}, lint counts about ${bodyWords}: set it to ${bodyWords}`);
const rt = +((text.match(/(\d+) min read/) || [])[1]); const want = Math.round((wc || bodyWords) / 225);
if (rt && Math.abs(rt - want) > 1) warn('read time', `${rt} min read, words ÷ 225 gives ${want}`);
if (bodyWords > 3600) warn('length', `about ${bodyWords} words (target 3,000 to 3,400 under the 1.6 caps)`);

// ---- the converter must accept it
if (!LIST) try {
  // Review and comparison pages are built by build-article-page.mjs, not the tools-list converter.
  const tmp = path.join(os.tmpdir(), 'lint-' + process.pid + '.html');
  execFileSync(process.execPath, [path.join(HERE, 'build-article-page.mjs'), file, tmp], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  fs.rmSync(tmp, { force: true });
} catch (e) { fail('builder', String(e.stderr || e.message).split('\n').find(l => /^\s*\w*Error:/.test(l)) || 'build-article-page.mjs failed'); }
else if (TYPE === 'alternatives') try {
  // Alternatives pages ("Switch" layout, page-structures.md section 4) are built by build-alternatives-page.mjs.
  const tmp = path.join(os.tmpdir(), 'lint-' + process.pid + '.html');
  execFileSync(process.execPath, [path.join(HERE, 'build-alternatives-page.mjs'), file, tmp], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  fs.rmSync(tmp, { force: true });
} catch (e) { fail('builder', String(e.stderr || e.message).split('\n').find(l => /^\s*\w*Error:|^die:|^Error/.test(l)) || 'build-alternatives-page.mjs failed'); }
else try {
  const tmp = path.join(os.tmpdir(), 'lint-' + process.pid + '.mjs');
  // Older pages take SSO / score breakdowns from their published page-content.mjs (the converter's base argument).
  const basePc = path.join(path.dirname(file), 'page-content.mjs');
  const err = execFileSync(process.execPath, [path.join(HERE, 'final-to-content.mjs'), file, tmp, new Date().toISOString().slice(0, 10), ...(fs.existsSync(basePc) ? [basePc] : [])], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  fs.rmSync(tmp, { force: true });
} catch (e) { fail('converter', String(e.stderr || e.message).split('\n').find(l => /^\s*\w*Error:/.test(l)) || 'final-to-content.mjs failed'); }

// ---- report
const out = [`# Lint: ${path.basename(file)} (${new Date().toLocaleString('sv-SE').slice(0, 16)})`, '',
  `**${R.FAIL.length} FAIL · ${R.WARN.length} WARN** · ${tools.length} tools · about ${bodyWords} words`, '',
  ...(R.FAIL.length ? ['## FAIL (fix before audit)', ...R.FAIL.map(x => '- ' + x), ''] : []),
  ...(R.WARN.length ? ['## WARN (check by eye)', ...R.WARN.map(x => '- ' + x), ''] : []),
  ...(R.INFO.length ? ['## Info', ...R.INFO.map(x => '- ' + x), ''] : [])].join('\n');
// Pipeline drafts keep lint.md beside them. Anything else (a live page folder such as
// cursor-review/) writes to the git-ignored cache, never into a page folder (user, 2026-12-14).
const dir = path.resolve(path.dirname(file));
const inArticles = dir.split(path.sep).join('/').includes('tech-listicle-team/articles/');
const lintOut = inArticles ? path.join(dir, 'lint.md')
  : path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'cache', 'lint', path.basename(dir) + '.md');
fs.mkdirSync(path.dirname(lintOut), { recursive: true });
fs.writeFileSync(lintOut, out);
console.log(out);
process.exit(R.FAIL.length ? 1 : 0);
