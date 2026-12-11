// Measures the countable signals for the article scorer (.claude/agents/devedit-article-scorer.md), so the agent spends
// its judgment on quality instead of counting. It measures and never scores:
//   eligibility  HTTP status, meta robots, X-Robots-Tag, robots.txt access for search and AI crawlers, text in raw HTML
//   structure    headings, H2 sections, intro length, where tables / lists / the keyword first appear (% of the page)
//   sourcing     citations, external links by domain, numbers with and without a source in the same block
//   trust        dates (visible, JSON-LD, git), byline and author page, disclosure text, sponsored and affiliate links,
//                testing claims (the house method is docs-based), excluded vendors (tech-listicle-team/excluded-vendors.md)
//   style        paragraph caps (2 sentences / 45 words), hype and AI-tell words, content.md banned terms, em dashes,
//                repeated sentences, invisible Unicode characters
//   on-page      title, meta description, canonical, lang, JSON-LD types, images and alt text
// Input: a live URL (fetched with curl, no JavaScript, like AI crawlers), a local .html file, or a .md/.txt draft.
// Usage: node score-signals.mjs <URL | file> [--keyword "primary keyword"] [--out <folder>]
//   With --out it writes signals.json, signals.md and article.txt (the main text in reading order, with heading
//   markers) to that folder and prints the signals.md path. Without --out it prints the JSON.
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TEAM = path.dirname(HERE), ROOT = path.dirname(TEAM);
const argv = process.argv.slice(2);
const opt = k => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : undefined; };
const input = argv.find((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
if (!input) { console.error('usage: node score-signals.mjs <URL | file.html | file.md> [--keyword "..."] [--out <folder>]'); process.exit(2); }
const KEYWORD = (opt('keyword') || '').toLowerCase().trim();
const OUT = opt('out');
const TODAY = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'];

// ---------- text helpers
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', copy: '©', reg: '®', trade: '™', middot: '·', rarr: '→' };
const decode = s => String(s ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#'
  ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e.toLowerCase()] ?? m));
const strip = h => decode(String(h ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attr = (tag, name) => { const m = String(tag).match(new RegExp('\\s' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i')); return m ? decode(m[1] ?? m[2] ?? m[3]) : null; };
const words = s => String(s ?? '').split(/\s+/).filter(w => /[A-Za-z0-9$€£%]/.test(w)).length;
const sentences = s => String(s ?? '').replace(/\b(e\.g|i\.e|vs|etc|Inc|No|approx)\./g, '$1').split(/(?<=[.!?]["”’)]?)\s+(?=["“(\[]?[A-Z0-9])/).filter(x => words(x) > 0);
const short = (s, n = 90) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; };
const pct = (a, b) => b ? Math.round(1000 * a / b) / 10 : null;
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };
const toIso = s => {
  s = String(s).trim(); let m;
  if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})/))) return `${m[1]}-${m[2]}-${m[3]}`;
  if ((m = s.match(/^([a-z]{3,4})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/i)) && MONTHS[m[1].toLowerCase()] !== undefined) return new Date(Date.UTC(+m[3], MONTHS[m[1].toLowerCase()], +m[2])).toISOString().slice(0, 10);
  if ((m = s.match(/^(\d{1,2})\s+([a-z]{3,4})[a-z]*\.?,?\s+(\d{4})/i)) && MONTHS[m[2].toLowerCase()] !== undefined) return new Date(Date.UTC(+m[3], MONTHS[m[2].toLowerCase()], +m[1])).toISOString().slice(0, 10);
  return null;
};
const ageDays = iso => iso ? Math.round((TODAY - new Date(iso + 'T00:00:00Z')) / 864e5) : null;
const host = u => { try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };

// ---------- load
function curl(url) {
  const tmp = path.join(os.tmpdir(), 'score-signals-' + crypto.randomBytes(6).toString('hex'));
  let meta = '', err = '';
  try { meta = execFileSync('curl', ['-sS', '-L', '--compressed', '-A', UA, '-H', 'Accept-Language: en-US,en;q=0.9', '--max-time', '30', '-D', tmp + '.h', '-o', tmp + '.b', '-w', '%{http_code} %{url_effective}', url], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { meta = String(e.stdout || ''); err = String(e.stderr || e.message).trim().slice(0, 160); }
  const read = f => { try { const t = fs.readFileSync(f, 'utf8'); fs.rmSync(f, { force: true }); return t; } catch { return ''; } };
  const [code, finalUrl] = meta.trim().split(' ');
  const hdr = read(tmp + '.h').split(/\r?\n\r?\n/).filter(b => /^HTTP\//.test(b.trim())).pop() || '';
  return { status: +code || 0, finalUrl: finalUrl || url, headers: hdr, body: read(tmp + '.b'), err };
}

const isUrl = /^https?:\/\//i.test(input);
let raw = '', kind = 'html', http = null, robots = { source: null, status: null, text: '' }, git = null, localFile = null;
const fm = {};
if (isUrl) {
  const r = curl(input);
  http = { status: r.status, finalUrl: r.finalUrl, redirected: r.finalUrl.replace(/\/$/, '') !== input.replace(/\/$/, ''),
    xRobotsTag: (r.headers.match(/^x-robots-tag:\s*(.+)$/im) || [])[1]?.trim() || null,
    contentType: (r.headers.match(/^content-type:\s*(.+)$/im) || [])[1]?.trim() || null, error: r.err || null };
  raw = r.body;
  try {
    const rb = curl(new URL(r.finalUrl || input).origin + '/robots.txt');
    robots = { source: new URL(r.finalUrl || input).origin + '/robots.txt', status: rb.status, text: rb.status === 200 ? rb.body : '' };
  } catch { }
  // A live thedevedit.com page has its source file in this repo: use its git history for the date-honesty check.
  try {
    const u = new URL(r.finalUrl || input);
    if (/(^|\.)thedevedit\.com$/.test(u.hostname)) {
      const p = decodeURIComponent(u.pathname).replace(/^\/+/, '');
      const f = path.join(ROOT, p, /\.html?$/.test(p) ? '' : 'index.html');
      if (fs.existsSync(f)) localFile = f;
    }
  } catch { }
} else {
  localFile = path.resolve(input);
  if (!fs.existsSync(localFile)) { console.error('not found: ' + localFile); process.exit(2); }
  raw = fs.readFileSync(localFile, 'utf8');
  kind = /\.html?$/i.test(localFile) ? 'html' : /\.(md|markdown)$/i.test(localFile) ? 'md' : 'text';
  const rel = path.relative(ROOT, localFile);
  if (!rel.startsWith('..') && !path.isAbsolute(rel) && kind === 'html' && fs.existsSync(path.join(ROOT, 'robots.txt')))
    robots = { source: 'robots.txt in the repo', status: 200, text: fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8') };
}
if (localFile) {
  const rel = path.relative(ROOT, localFile);
  if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
    try {
      const run = a => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      const log = run(['log', '--format=%cs', '--', rel]).split('\n').filter(Boolean);
      git = { file: rel.replace(/\\/g, '/'), lastCommit: log[0] || null, commits: log.length, uncommittedChanges: !!run(['status', '--porcelain', '--', rel]) };
    } catch { }
  }
}
raw = raw.replace(/\r\n/g, '\n');

// ---------- markdown / text to HTML (enough structure for the same measurements)
function mdToHtml(md) {
  let body = md;
  if (md.startsWith('---\n')) {
    const end = md.indexOf('\n---', 4);
    for (const l of md.slice(4, end).split('\n')) { const m = l.match(/^([A-Za-z_]+):\s*(.*)$/); if (m) fm[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1'); }
    body = md.slice(end + 4);
  }
  body = body.replace(/<!--[\s\S]*?-->/g, '').replace(/^```[\s\S]*?^```/gm, '');
  const inl = s => s.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g, '<img alt="$1" src="$2">').replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const LIST = /^\s*([-*+]|\d+\.)\s+/, STOP = /^(#{1,6}\s|\s*\||\s*([-*+]|\d+\.)\s)/;
  const out = [], lines = body.split('\n'); let i = 0;
  while (i < lines.length) {
    const l = lines[i]; let m;
    if (!l.trim()) { i++; continue; }
    if ((m = l.match(/^(#{1,6})\s+(.*)$/))) { out.push(`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => inl(c.trim()));
      out.push('<table>' + rows.filter(r => !/^\s*\|\s*:?-/.test(r)).map((r, k) => '<tr>' + cells(r).map(c => k ? `<td>${c}</td>` : `<th>${c}</th>`).join('') + '</tr>').join('') + '</table>');
      continue;
    }
    if (LIST.test(l)) {
      const items = [];
      while (i < lines.length && lines[i].trim() && (LIST.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
        if (LIST.test(lines[i])) items.push(lines[i].replace(LIST, '')); else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      out.push('<ul>' + items.map(t => `<li>${inl(t)}</li>`).join('') + '</ul>');
      continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !STOP.test(lines[i])) para.push(lines[i++].trim());
    if (!para.length) { para.push(l.trim()); i++; }
    out.push(`<p>${inl(para.join(' '))}</p>`);
  }
  const head = `<title>${fm.seo_title || fm.title || ''}</title>` + (fm.meta_description ? `<meta name="description" content="${fm.meta_description.replace(/"/g, '&quot;')}">` : '')
    + (fm.canonical ? `<link rel="canonical" href="${fm.canonical}">` : '');
  return `<html><head>${head}</head><body><main>${out.join('\n')}</main></body></html>`;
}
const textToHtml = t => `<html><head><title></title></head><body><main>${t.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map((p, k) => k === 0 && p.length < 140 && !/[.!?]$/.test(p) ? `<h1>${p}</h1>` : `<p>${p.replace(/\n/g, ' ')}</p>`).join('\n')}</main></body></html>`;
const html = kind === 'html' ? raw : kind === 'md' ? mdToHtml(raw) : textToHtml(raw);

// ---------- head
const head = (html.match(/<head\b[\s\S]*?<\/head>/i) || [''])[0];
const metaTags = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
const metaBy = n => { const t = metaTags.find(t => (attr(t, 'name') || attr(t, 'property') || '').toLowerCase() === n); return t ? attr(t, 'content') : null; };
const title = strip((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '') || fm.seo_title || fm.title || '';
const metaDescription = metaBy('description');
const canonical = attr((head.match(/<link\b[^>]*rel=["']?canonical[^>]*>/i) || [''])[0], 'href');
const robotsMeta = [metaBy('robots'), metaBy('googlebot'), metaBy('bingbot')].filter(Boolean).join(', ') || null;
const lang = attr((html.match(/<html\b[^>]*>/i) || [''])[0], 'lang');

// ---------- JSON-LD
const ld = { blocks: 0, parseErrors: [], types: {}, headline: null, datePublished: null, dateModified: null, authors: [] };
const walk = o => {
  if (Array.isArray(o)) return o.forEach(walk);
  if (!o || typeof o !== 'object') return;
  for (const t of [].concat(o['@type'] || [])) ld.types[t] = (ld.types[t] || 0) + 1;
  if (o.headline && !ld.headline) ld.headline = String(o.headline);
  if (o.datePublished && !ld.datePublished) ld.datePublished = String(o.datePublished);
  if (o.dateModified && !ld.dateModified) ld.dateModified = String(o.dateModified);
  if (o.author) for (const a of [].concat(o.author)) { const n = typeof a === 'string' ? a : a?.name; if (n && !ld.authors.includes(n)) ld.authors.push(n); }
  for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v);
};
for (const m of html.matchAll(/<script[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
  ld.blocks++; try { walk(JSON.parse(m[1])); } catch (e) { ld.parseErrors.push(short(e.message, 80)); }
}

// ---------- main content
let bodyHtml = (html.match(/<body\b[\s\S]*<\/body>/i) || [html])[0];
const scriptTags = (bodyHtml.match(/<script\b/gi) || []).length;
bodyHtml = bodyHtml.replace(/<(script|style|noscript|svg|template|iframe)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
const fullText = strip(bodyHtml);
// Site chrome out: nav, footer, aside, and any <header> without the H1 (the H1 often sits in a hero header outside <main>).
const mainHtml = bodyHtml.replace(/<(nav|footer|aside)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<header\b[\s\S]*?<\/header>/gi, h => /<h1\b/i.test(h) ? h : ' ');
const mainText = strip(mainHtml);
const mainWords = words(mainText);

// Blocks in reading order. Real text blocks (headings, p, li, table, ...) keep their tag. Text that sits only in
// div/span markup (short answers, pick cards, div-built comparison grids) becomes "div" blocks, so nothing is lost.
const linksIn = h => [...h.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(a => ({ href: attr(a[0], 'href') || '', rel: (attr(a[0], 'rel') || '').toLowerCase(), text: strip(a[2]) }));
const stash = [];
const marked = mainHtml.replace(/<(select|button)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<(h[1-6]|p|li|table|figcaption|blockquote|dt|dd|pre)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (m, tag, a, inner) => { stash.push({ tag: tag.toLowerCase(), a, inner }); return `\u0001${stash.length - 1}\u0001`; })
  .replace(/<\/?(div|section|article|figure|header|main|ul|ol|dl|tr|form|label|br|hr)\b[^>]*>/gi, '\n');
const blocks = [];
for (const part of marked.split(/(\u0001\d+\u0001)/)) {
  const mk = part.match(/^\u0001(\d+)\u0001$/);
  if (mk) {
    const { tag, a, inner } = stash[+mk[1]];
    const text = strip(inner.replace(/<sup\b[\s\S]*?<\/sup>/gi, ' '));
    if (!text && tag !== 'table') continue;
    const rowsText = tag === 'table' ? [...inner.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map(r => [...r[0].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => strip(c[1].replace(/<sup\b[\s\S]*?<\/sup>/gi, ' '))).join(' | ')) : null;
    blocks.push({ tag, text, links: linksIn(inner), words: words(text), id: attr('<x' + a + '>', 'id'), rows: rowsText ? rowsText.length : 0, rowsText, th: tag === 'table' ? /<th\b/i.test(inner) : false });
    continue;
  }
  for (const line of part.split('\n')) {
    const text = strip(line.replace(/<sup\b[\s\S]*?<\/sup>/gi, ' '));
    if (words(text) >= 3) blocks.push({ tag: 'div', text, links: linksIn(line), words: words(text) });
  }
}
// Comparison grids built from div/span rows instead of <table>: crawlers and LLMs read them as loose text.
const divGridRows = (mainHtml.match(/<(div|li|a)\b[^>]*class=["'][^"']*\b[\w-]*row\b/gi) || []).length + (mainHtml.match(/role=["'](table|grid|row)["']/gi) || []).length;
let acc = 0; for (const b of blocks) { b.startPct = pct(acc, mainWords); acc += b.words; }
const blockWords = acc;

// ---------- links
const pageHost = host(http?.finalUrl || canonical || fm.canonical || 'https://thedevedit.com/');
const linkKind = l => /^#(src|ref|fn|cite|note)/i.test(l.href) ? 'citation' : /^#/.test(l.href) ? 'anchor'
  : /^(mailto|tel|javascript):/i.test(l.href) ? 'other' : /^https?:\/\//i.test(l.href) && host(l.href) !== pageHost ? 'external' : 'internal';
const allLinks = [...mainHtml.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(a => ({ href: attr(a[0], 'href') || '', rel: (attr(a[0], 'rel') || '').toLowerCase(), text: strip(a[2]) }));
for (const l of allLinks) l.kind = linkKind(l);
const extDomains = {}; for (const l of allLinks.filter(l => l.kind === 'external')) { const h = host(l.href); extDomains[h] = (extDomains[h] || 0) + 1; }
const AFF = /[?&](ref|aff|aff_id|affiliate|via|partner|irclickid|clickid|fpr|sscid|tag)=|partnerstack|impact\.com|shareasale|awin1|go\.[a-z0-9-]+\.[a-z]+\/|\/aff\/|\/go\//i;
const links = {
  total: allLinks.length, internal: allLinks.filter(l => l.kind === 'internal').length, external: allLinks.filter(l => l.kind === 'external').length,
  citations: allLinks.filter(l => l.kind === 'citation').length,
  sponsoredRel: allLinks.filter(l => /sponsored/.test(l.rel)).length, nofollowRel: allLinks.filter(l => /nofollow/.test(l.rel)).length,
  affiliateLooking: allLinks.filter(l => AFF.test(l.href)).map(l => l.href).slice(0, 10),
  externalDomains: Object.entries(extDomains).sort((a, b) => b[1] - a[1]).map(([d, n]) => `${d} (${n})`),
};

// ---------- headings and sections
const headings = blocks.filter(b => /^h[1-6]$/.test(b.tag)).map(b => ({ level: +b.tag[1], text: b.text, startPct: b.startPct }));
const h1s = headings.filter(h => h.level === 1);
const skips = []; for (let k = 1; k < headings.length; k++) if (headings[k].level > headings[k - 1].level + 1) skips.push(`H${headings[k - 1].level} "${short(headings[k - 1].text, 40)}" → H${headings[k].level} "${short(headings[k].text, 40)}"`);
const NUM = /(?:[$€£]\s?\d[\d,.]*\s?[kKmMbB]?\b|\b\d[\d,.]*\s?(?:%|percent\b|x\b|ms\b|GB\b|MB\b|TB\b|K\b|M\b|seconds?\b|minutes?\b|hours?\b|days?\b|users?\b|seats?\b|requests?\b|credits?\b|tokens?\b|languages?\b|integrations?\b|models?\b)|\b(?!(?:19|20)\d\d\b)\d{2,}[\d,.]*\b)/g;
const PRON = /^(it|this|they|these|that|those|its|their|he|she|here)\b/i;
const sections = []; let cur = { heading: '(intro, before the first H2)', level: 1, blocks: [] };
for (const b of blocks) {
  if (b.tag === 'h1') continue;
  if (b.tag === 'h2') { sections.push(cur); cur = { heading: b.text, level: 2, startPct: b.startPct, blocks: [] }; continue; }
  cur.blocks.push(b);
}
sections.push(cur);
const sectionStats = sections.filter(s => s.blocks.length || s.level === 2).map(s => {
  const bs = s.blocks, prose = bs.filter(b => ['p', 'li', 'dd', 'blockquote', 'div'].includes(b.tag));
  const numBlocks = prose.filter(b => (b.text.match(NUM) || []).length);
  const sourced = numBlocks.filter(b => b.links.some(l => /^#(src|ref|fn|cite|note)/i.test(l.href) || /^https?:/i.test(l.href)));
  const firstP = bs.find(b => b.tag === 'p') || bs.find(b => b.tag === 'div');
  return {
    heading: s.heading, startPct: s.startPct ?? 0, questionHeading: /\?\s*$/.test(s.heading),
    words: bs.reduce((a, b) => a + b.words, 0), paragraphs: bs.filter(b => b.tag === 'p').length, listItems: bs.filter(b => b.tag === 'li').length,
    tables: bs.filter(b => b.tag === 'table').length, subheadings: bs.filter(b => /^h[3-6]$/.test(b.tag)).length,
    citations: bs.reduce((a, b) => a + b.links.filter(l => /^#(src|ref|fn|cite|note)/i.test(l.href)).length, 0),
    externalLinks: bs.reduce((a, b) => a + b.links.filter(l => /^https?:/i.test(l.href) && host(l.href) !== pageHost).length, 0),
    blocksWithNumbers: numBlocks.length, blocksWithNumbersSourced: sourced.length,
    firstSentence: firstP ? short(sentences(firstP.text)[0] || firstP.text, 140) : null,
    opensWithPronoun: firstP ? PRON.test(firstP.text) : null,
  };
});
const intro = sectionStats[0]?.heading.startsWith('(intro') ? sectionStats[0] : null;
const firstTable = blocks.find(b => b.tag === 'table'), firstList = blocks.find(b => b.tag === 'li');

// ---------- house style and writing signals
const paraBlocks = blocks.filter(b => ['p', 'dd'].includes(b.tag));
const overCap = paraBlocks.map(b => ({ b, s: sentences(b.text).length })).filter(x => x.s > 2 || x.b.words > 45);
const sectionOf = b => { let h = '(intro)'; for (const x of blocks) { if (x.tag === 'h2') h = x.text; if (x === b) return h; } return h; };
const noQuotes = mainText.replace(/"[^"]*"|“[^”]*”/g, ' ');
const HYPE = ['best-in-class', 'world-class', 'cutting-edge', 'game-changer', 'game-changing', 'revolutionary', 'revolutionize', 'next-gen', 'next-generation', 'seamless', 'seamlessly', 'robust', 'powerful', 'leverage', 'unlock', 'unleash', 'supercharge', 'elevate', 'empower', 'effortless', 'effortlessly', 'unparalleled', 'unmatched', 'industry-leading', 'state-of-the-art', 'must-have', 'ultimate', 'delve', 'tapestry', 'landscape', 'realm', 'plethora', 'myriad', 'paramount', 'navigate the', 'in the ever-evolving', "in today's", "whether you're", 'look no further', "it's worth noting", 'it is worth noting', 'at the end of the day', 'when it comes to', 'stands out', 'a testament to'];
let banned = [];
try {
  const rows = fs.readFileSync(path.join(TEAM, 'content.md'), 'utf8').split('## 5.')[1]?.split('\n## ')[0].split('\n').filter(l => /^\| [a-z]/i.test(l) && !/^\| Avoid/.test(l)) || [];
  banned = rows.flatMap(l => l.split('|')[1].replace(/\([^)]*\)/g, '').split(',')).map(t => t.trim()).filter(t => t.length > 3 && !/\bX\b/.test(t));
} catch { }
const countTerm = t => (noQuotes.match(new RegExp('(^|[^A-Za-z])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'gi')) || []).length;
const wordHits = [...new Set([...HYPE, ...banned].map(t => t.toLowerCase()))].map(t => [t, countTerm(t)]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} x${n}`);
const TEST = /\b(we|I|our team)\s+(tested|tried|ran|benchmarked|measured|installed|deployed|clocked|timed)\b|\bhands-on\b|\bin (our|my) (own )?(tests?|testing|trials?|benchmarks?)\b|\bour (own )?(tests?|testing|benchmarks?|test results)\b|\bwe (found|noticed|saw) that\b|\bwhen we (used|tried|ran|tested)\b/i;
const allSentences = blocks.filter(b => b.tag !== 'table').flatMap(b => sentences(b.text));
const NEGATED = /\b(not|no|never|without|rather than|instead of)\s+(?:\w+\s+){0,3}(hands-on|tested|tests?|testing|tried|benchmark)/i; // "not hands-on tests" states the method, it is not a claim
const testingClaims = allSentences.filter(s => TEST.test(s) && !NEGATED.test(s)).map(s => short(s, 160));
const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const seen = {}; for (const s of allSentences) { const n = norm(s); if (n.length >= 50) seen[n] = (seen[n] || 0) + 1; }
const repeated = Object.entries(seen).filter(([, n]) => n > 1).map(([s, n]) => `x${n}: ${short(s, 110)}`);
const invisible = (raw.match(/[\u200B-\u200D\u2060-\u2064\uFEFF\u00AD\u202A-\u202E]/g) || []).length;
const emDashes = (mainText.match(/—/g) || []).length;

// ---------- trust: dates, byline, disclosure, vendors
const DATE = /(last updated|updated|published|reviewed|fact[- ]checked|prices checked(?: by hand)?(?: on)?|checked|as of)\s*:?\s*(?:on\s+)?((?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{1,2},?\s+\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?,?\s+\d{4})/gi;
const visibleDates = []; for (const m of fullText.matchAll(DATE)) { const iso = toIso(m[2]); if (iso && !visibleDates.some(d => d.label === m[1].toLowerCase() && d.date === iso)) visibleDates.push({ label: m[1].toLowerCase(), date: iso }); }
const updatedVisible = visibleDates.find(d => /updated|reviewed/.test(d.label))?.date || (fm.updated ? toIso(fm.updated) : null);
const publishedVisible = visibleDates.find(d => /published/.test(d.label))?.date || null;
const pricesChecked = visibleDates.find(d => /checked|as of/.test(d.label))?.date || null;
const ldMod = ld.dateModified ? ld.dateModified.slice(0, 10) : null;
const yearNow = TODAY.getUTCFullYear();
const titleYears = [...new Set([...(title + ' ' + (h1s[0]?.text || '')).matchAll(/\b(20\d\d)\b/g)].map(m => +m[1]))];
const dates = {
  updatedVisible, publishedVisible, pricesChecked, jsonLdDatePublished: ld.datePublished, jsonLdDateModified: ld.dateModified,
  updatedMatchesJsonLd: updatedVisible && ldMod ? updatedVisible === ldMod : null,
  daysSinceUpdate: ageDays(updatedVisible || ldMod), daysSincePricesChecked: ageDays(pricesChecked),
  staleYearInTitle: titleYears.filter(y => y < yearNow), git, allVisible: visibleDates.slice(0, 8),
};
const authorLinks = [...bodyHtml.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)].map(a => a[0]).filter(a => /rel=["'][^"']*author|href=["'][^"']*\/(authors?|team|people|writers?)\//i.test(a))
  .map(a => ({ href: attr(a, 'href'), text: strip(a) })).filter((a, k, arr) => a.text && arr.findIndex(x => x.href === a.href) === k);
const byText = [...new Set([...fullText.matchAll(/\b(?:By|Written by|Reviewed by|Edited by|Author:)\s+([A-Z][a-zA-Z'-]+(?:\s+(?:bin\s+|de\s+|van\s+)?[A-Z][a-zA-Z'-]+){0,3})/g)].map(m => m[0]))].slice(0, 5);
const authorPages = authorLinks.slice(0, 4).map(a => {
  let exists = null;
  if (!isUrl && /^\//.test(a.href || '')) { const p = path.join(ROOT, decodeURIComponent(a.href.split(/[?#]/)[0])); exists = fs.existsSync(p.endsWith(path.sep) || /\/$/.test(a.href) ? path.join(p, 'index.html') : p) || fs.existsSync(path.join(p, 'index.html')); }
  return { ...a, existsLocally: exists };
});
const DISC = /[^.]{0,120}\b(affiliate|commissions?|sponsor(?:ed|s|ship)?|advertis(?:ing|ers?|ement)|paid placements?|we may earn|earn a (?:fee|commission)|partner links?)\b[^.]{0,120}\.?/gi;
const disclosure = [...new Set([...fullText.matchAll(DISC)].map(m => short(m[0].trim(), 180)))].slice(0, 6);
let excluded = [];
try {
  const ex = fs.readFileSync(path.join(TEAM, 'excluded-vendors.md'), 'utf8').split('\n').filter(l => /^\| [^-|]/.test(l) && !/^\| Vendor/.test(l))
    .map(l => l.split('|').map(c => c.trim())).map(c => ({ name: c[1].replace(/\s*\(.*\)$/, ''), domain: c[2] }));
  const scan = mainText.replace(/GitHub Copilot/g, ' ');
  const urls = allLinks.map(l => l.href).filter(h => /^https?:/i.test(h));
  for (const v of ex) {
    if (/^(Cursor|LangChain)$/i.test(v.name) || v.name.length <= 2) continue;
    const re = new RegExp('(^|[^A-Za-z0-9])' + v.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9])');
    const hit = sentences(scan).find(s => re.test(s) && !(v.name === 'Lambda' && /AWS Lambda|Lambda function/.test(s)));
    if (hit) excluded.push(`${v.name}: "${short(hit, 110)}"`);
    if (v.domain && !/^(cursor\.com|langchain\.com)$/.test(v.domain)) for (const u of urls) {
      const h = host(u); if ((h === v.domain || h.endsWith('.' + v.domain)) && !(/github\.com$/.test(v.domain) && /copilot/i.test(u))) { excluded.push(`${v.name}: link ${u}`); break; }
    }
  }
} catch { }

// ---------- images, tables, keyword
const imgs = [...mainHtml.matchAll(/<img\b[^>]*>/gi)].map(m => ({ src: attr(m[0], 'src') || '', alt: attr(m[0], 'alt') }));
const images = { total: imgs.length, missingAlt: imgs.filter(i => i.alt === null).length, emptyAlt: imgs.filter(i => i.alt === '').length,
  externalHosted: imgs.filter(i => /^https?:/i.test(i.src) && host(i.src) !== pageHost).length, altSamples: imgs.filter(i => i.alt).slice(0, 8).map(i => i.alt) };
const tables = blocks.filter(b => b.tag === 'table').map(b => ({ startPct: b.startPct, rows: b.rows, headerRow: b.th }));
let keyword = null;
if (KEYWORD) {
  const kwWords = KEYWORD.split(/\s+/).filter(w => w.length > 2);
  const has = s => String(s).toLowerCase().includes(KEYWORD), hasAll = s => kwWords.every(w => String(s).toLowerCase().includes(w.replace(/s$/, '')));
  const first = blocks.find(b => has(b.text));
  keyword = { phrase: KEYWORD, inTitle: has(title), inH1: has(h1s[0]?.text || ''), inMetaDescription: has(metaDescription || ''), inFirst100Words: has(mainText.split(/\s+/).slice(0, 100).join(' ')),
    exactCount: (mainText.toLowerCase().match(new RegExp(KEYWORD.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length,
    firstOccurrencePct: first ? first.startPct : null, h2sWithAllWords: headings.filter(h => h.level === 2 && hasAll(h.text)).map(h => h.text) };
}

// ---------- robots.txt and eligibility
function robotsCheck(txt, bot, p) {
  const groups = []; let g = null, prevUA = false;
  for (let line of String(txt).split('\n')) {
    line = line.replace(/#.*/, '').trim(); const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { if (!g || !prevUA) { g = { agents: [], rules: [] }; groups.push(g); } g.agents.push(v.toLowerCase()); prevUA = true; }
    else { prevUA = false; if (g && (k === 'allow' || k === 'disallow')) g.rules.push({ allow: k === 'allow', path: v }); }
  }
  const t = bot.toLowerCase(); let best = null;
  for (const gr of groups) for (const a of gr.agents) if (a !== '*' && t.startsWith(a) && (!best || a.length > best.length)) best = a;
  const chosen = best ? groups.filter(gr => gr.agents.includes(best)) : groups.filter(gr => gr.agents.includes('*'));
  let win = null;
  for (const r of chosen.flatMap(gr => gr.rules)) {
    if (!r.path) continue;
    const re = new RegExp('^' + r.path.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(p) && (!win || r.path.length > win.path.length || (r.path.length === win.path.length && r.allow))) win = r;
  }
  return { group: best || (chosen.length ? '*' : 'none'), allowed: !win || win.allow, rule: win ? `${win.allow ? 'Allow' : 'Disallow'}: ${win.path}` : null };
}
let pagePath = '/';
try { pagePath = new URL(http?.finalUrl || canonical || fm.canonical || ('https://x' + (fm.url || '/'))).pathname; } catch { }
const robotsTxt = robots.text ? Object.fromEntries(BOTS.map(b => [b, robotsCheck(robots.text, b, pagePath)])) : null;
const directives = [robotsMeta, http?.xRobotsTag].filter(Boolean).join(', ').toLowerCase();
const blockers = [];
if (http && http.status !== 200) blockers.push(`HTTP ${http.status}${http.error ? ' (' + http.error + ')' : ''}`);
if (/noindex|\bnone\b/.test(directives)) blockers.push('noindex (meta robots or X-Robots-Tag): no search engine or AI answer engine can show or cite the page');
if (/nosnippet|max-snippet\s*:\s*0\b/.test(directives)) blockers.push('nosnippet / max-snippet:0: Google AI features cannot use the text');
if (/noarchive/.test(directives)) blockers.push('noarchive: Bing excludes the page from Copilot answers');
if (robotsTxt) for (const b of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot']) if (!robotsTxt[b].allowed) blockers.push(`robots.txt blocks ${b} (${robotsTxt[b].rule})`);
const contentInHtml = mainWords >= 300;
if (kind === 'html' && !contentInHtml) blockers.push(`only ${mainWords} words of main text in the HTML without JavaScript: AI crawlers that do not run JS see almost nothing`);
const eligibility = {
  checked: isUrl ? 'live URL' : kind === 'html' ? 'local HTML (robots.txt from the repo; HTTP and X-Robots-Tag not checked)' : 'draft (only frontmatter; not checkable until published)',
  httpStatus: http?.status ?? null, finalUrl: http?.finalUrl ?? null, canonical, canonicalMatchesUrl: http && canonical ? canonical.replace(/\/$/, '') === http.finalUrl.replace(/\/$/, '') : null,
  robotsMeta, xRobotsTag: http?.xRobotsTag ?? null, robotsTxtSource: robots.source, robotsTxtStatus: robots.status, pagePath, robotsTxt,
  mainWordsInRawHtml: mainWords, scriptTags, blockers,
  // House rule: every thedevedit.com page carries noindex until the user lifts it. Noindex alone there is a choice.
  status: !(kind === 'html' || isUrl) ? 'NOT CHECKABLE' : !blockers.length ? 'OPEN'
    : blockers.every(b => b.startsWith('noindex')) && (pageHost === 'thedevedit.com' || (!isUrl && !!git)) ? 'BLOCKED BY CHOICE' : 'BLOCKED',
};

// ---------- assemble
const signals = {
  generated: new Date().toISOString(), input, inputKind: isUrl ? 'url' : kind, frontmatter: Object.keys(fm).length ? fm : undefined,
  eligibility,
  onPage: { title, titleLength: title.length, metaDescription, metaDescriptionLength: metaDescription?.length ?? 0, canonical, lang, h1Count: h1s.length, h1: h1s.map(h => h.text), headingSkips: skips,
    jsonLd: { blocks: ld.blocks, parseErrors: ld.parseErrors, types: ld.types, headline: ld.headline, authors: ld.authors }, images },
  structure: { mainWords, capturedWords: blockWords, capturedPct: pct(blockWords, mainWords), introWords: intro?.words ?? 0,
    h2Count: headings.filter(h => h.level === 2).length, questionHeadings: headings.filter(h => /\?\s*$/.test(h.text)).length,
    firstTablePct: firstTable?.startPct ?? null, divGridRows, firstListItemPct: firstList?.startPct ?? null, tables, faqSection: headings.some(h => /\b(faq|frequently asked)/i.test(h.text)),
    headings: headings.map(h => `${'  '.repeat(Math.max(0, h.level - 1))}H${h.level} @${h.startPct}%: ${short(h.text, 80)}`) },
  sections: sectionStats,
  sourcing: { ...links, numberBlocks: sectionStats.reduce((a, s) => a + s.blocksWithNumbers, 0), numberBlocksSourced: sectionStats.reduce((a, s) => a + s.blocksWithNumbersSourced, 0) },
  trust: { dates, byline: { textMatches: byText, authorLinks: authorPages, jsonLdAuthors: ld.authors }, disclosure, testingClaims, excludedVendors: excluded },
  style: { paragraphs: paraBlocks.length, overCap: overCap.length, overCapSamples: overCap.slice(0, 8).map(x => `[${short(sectionOf(x.b), 30)}] ${x.s} sentences, ${x.b.words} words: ${short(x.b.text, 80)}`),
    hypeAndBannedWords: wordHits, repeatedSentences: repeated, emDashes, invisibleCharacters: invisible },
  keyword,
};

// ---------- markdown summary
const yes = v => v === null || v === undefined ? 'n/a' : v === true ? 'yes' : v === false ? 'no' : v;
const md = [];
md.push(`# Signals: ${short(title || h1s[0]?.text || input, 100)}`, '', `Input: ${input} (${signals.inputKind}). Generated ${signals.generated.slice(0, 16).replace('T', ' ')} UTC by score-signals.mjs. Measurements only: the scorer judges.`, '');
md.push('## Eligibility', '', `Status: **${eligibility.status}** (${eligibility.checked})`);
for (const b of blockers) md.push(`- ${b}`);
md.push(`- HTTP ${yes(eligibility.httpStatus)}; final URL ${yes(eligibility.finalUrl)}; canonical ${yes(canonical)} (matches: ${yes(eligibility.canonicalMatchesUrl)})`,
  `- meta robots: ${yes(robotsMeta)}; X-Robots-Tag: ${yes(eligibility.xRobotsTag)}; main words in raw HTML: ${mainWords}; script tags: ${scriptTags}`);
if (robotsTxt) md.push(`- robots.txt (${robots.source}) for ${pagePath}: ` + BOTS.map(b => `${b} ${robotsTxt[b].allowed ? 'allowed' : 'BLOCKED'}`).join(', '));
else md.push(`- robots.txt: ${robots.source ? 'HTTP ' + robots.status : 'not checked'}`);
md.push('', '## On-page', '', `- Title (${title.length} chars): ${title}`, `- Meta description (${signals.onPage.metaDescriptionLength} chars): ${yes(metaDescription)}`,
  `- H1 count: ${h1s.length}${h1s.length ? ' (' + h1s.map(h => short(h.text, 80)).join(' | ') + ')' : ''}; heading skips: ${skips.length ? skips.join('; ') : 'none'}`,
  `- lang: ${yes(lang)}; JSON-LD blocks: ${ld.blocks}${ld.parseErrors.length ? ' (PARSE ERRORS: ' + ld.parseErrors.join('; ') + ')' : ''}; types: ${Object.entries(ld.types).map(([t, n]) => n > 1 ? `${t} x${n}` : t).join(', ') || 'none'}`,
  `- Images: ${images.total} (missing alt ${images.missingAlt}, empty alt ${images.emptyAlt}, hosted elsewhere ${images.externalHosted})`);
md.push('', '## Structure', '', `- Main text: ${mainWords} words (blocks captured ${signals.structure.capturedPct}%: below 85% means some text sits outside p/li/table tags); intro before first H2: ${signals.structure.introWords} words`,
  `- H2s: ${signals.structure.h2Count}; question-style headings: ${signals.structure.questionHeadings}; FAQ section: ${yes(signals.structure.faqSection)}`,
  `- First table at ${yes(signals.structure.firstTablePct)}% of the text; first list item at ${yes(signals.structure.firstListItemPct)}%; tables: ${tables.map(t => `${t.rows} rows @${t.startPct}%${t.headerRow ? '' : ' (no header row)'}`).join(', ') || 'none'}; div/span rows that look like a grid: ${divGridRows}${divGridRows >= 3 && !tables.length ? ' (comparison built from divs, not <table>)' : ''}`);
if (keyword) md.push(`- Keyword "${keyword.phrase}": title ${yes(keyword.inTitle)}, H1 ${yes(keyword.inH1)}, meta ${yes(keyword.inMetaDescription)}, first 100 words ${yes(keyword.inFirst100Words)}, exact x${keyword.exactCount}, first at ${yes(keyword.firstOccurrencePct)}%, H2s with all its words: ${keyword.h2sWithAllWords.length}`);
md.push('', '```', ...signals.structure.headings, '```', '', '## Sections (by H2)', '', '| Section | Starts | Words | Paras | List items | Tables | Citations | Ext links | Blocks with numbers (sourced) | Opens with pronoun |', '|---|---|---|---|---|---|---|---|---|---|');
for (const s of sectionStats) md.push(`| ${short(s.heading, 50)}${s.questionHeading ? ' (Q)' : ''} | ${s.startPct}% | ${s.words} | ${s.paragraphs} | ${s.listItems} | ${s.tables} | ${s.citations} | ${s.externalLinks} | ${s.blocksWithNumbers} (${s.blocksWithNumbersSourced}) | ${yes(s.opensWithPronoun)} |`);
md.push('', '## Sourcing', '', `- Links: ${links.total} (internal ${links.internal}, external ${links.external}, footnote citations ${links.citations}); rel=sponsored ${links.sponsoredRel}; rel=nofollow ${links.nofollowRel}`,
  `- Blocks with numbers: ${signals.sourcing.numberBlocks}, with a citation or link in the same block: ${signals.sourcing.numberBlocksSourced}`,
  `- External domains: ${links.externalDomains.slice(0, 25).join(', ') || 'none'}`, `- Affiliate-looking URLs: ${links.affiliateLooking.join(', ') || 'none'}`);
md.push('', '## Trust', '', `- Visible dates: ${visibleDates.map(d => `${d.label} ${d.date}`).join('; ') || 'none found'}`,
  `- Updated (visible) ${yes(updatedVisible)}; JSON-LD dateModified ${yes(ld.dateModified)} (match: ${yes(dates.updatedMatchesJsonLd)}); days since update ${yes(dates.daysSinceUpdate)}; prices checked ${yes(pricesChecked)} (${yes(dates.daysSincePricesChecked)} days ago)`,
  `- Stale year in title/H1: ${dates.staleYearInTitle.join(', ') || 'none'}${git ? `; git: last commit ${git.lastCommit} (${git.commits} commits${git.uncommittedChanges ? ', uncommitted changes' : ''})` : ''}`,
  `- Byline text: ${byText.join('; ') || 'none'}; author links: ${authorPages.map(a => `${a.text} → ${a.href}${a.existsLocally === false ? ' (MISSING locally)' : ''}`).join('; ') || 'none'}; JSON-LD authors: ${ld.authors.join(', ') || 'none'}`,
  `- Disclosure text: ${disclosure.length ? '' : 'none found'}`, ...disclosure.map(d => `  - "${d}"`),
  `- Testing claims (house method is docs-based): ${testingClaims.length ? '' : 'none'}`, ...testingClaims.slice(0, 8).map(t => `  - "${t}"`),
  `- Excluded vendors: ${excluded.length ? '' : 'none'}`, ...excluded.slice(0, 10).map(e => `  - ${e}`));
md.push('', '## Style', '', `- Paragraphs over the house cap (2 sentences / 45 words): ${overCap.length} of ${paraBlocks.length}`, ...signals.style.overCapSamples.map(s => `  - ${s}`),
  `- Hype, AI-tell and content.md banned words: ${wordHits.join(', ') || 'none'}`, `- Repeated sentences: ${repeated.length ? '' : 'none'}`, ...repeated.slice(0, 6).map(r => `  - ${r}`),
  `- Em dashes: ${emDashes}; invisible Unicode characters: ${invisible}`);

// article.txt: main text in reading order with heading markers, for the scorer to read and quote
const articleTxt = blocks.map(b => /^h[1-6]$/.test(b.tag) ? `\n${'#'.repeat(+b.tag[1])} ${b.text}` : b.tag === 'li' ? `- ${b.text}` : b.tag === 'table' ? `[table, ${b.rows} rows]\n` + b.rowsText.map(r => `| ${r} |`).join('\n') + '\n[/table]' : b.text).join('\n');
if (OUT) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'signals.json'), JSON.stringify(signals, null, 2));
  fs.writeFileSync(path.join(OUT, 'signals.md'), md.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'article.txt'), articleTxt.trim() + '\n');
  console.log(path.join(OUT, 'signals.md'));
} else console.log(JSON.stringify(signals, null, 2));
