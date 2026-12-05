// Fetches every source URL once into a shared page cache (tech-listicle-team/cache/), then checks:
//   1. links: status and final URL after redirects for every URL in the given files
//   2. quotes: every "quoted" string in research.md's claim tables (Evidence column) is on its source page, and
//      every quote in draft.md that sits in a sentence with a link is on one of that sentence's linked pages.
// Writers, auditors and later cycles read the cached text (cache/<id>.txt) instead of refetching. Pages that come
// back blocked or mostly script (JS-rendered) are marked NO-TEXT: those quotes still need a manual check.
// Usage: node source-check.mjs <article folder> [--max-age-h 24]   (reads draft.md and research.md, writes source-check.md)
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import os from 'os';
import { execFile } from 'child_process';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CACHE = path.join(path.dirname(HERE), 'cache');
fs.mkdirSync(CACHE, { recursive: true });
const IDX = path.join(CACHE, 'index.json');
const index = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, 'utf8')) : {};
const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith('--')); if (!dir) { console.error('usage: node source-check.mjs <article folder>'); process.exit(2); }
const maxAgeH = args.includes("--max-age-h") ? +args[args.indexOf("--max-age-h") + 1] : 12; // fresh by default: a page older than 12 hours is fetched again
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const id = u => crypto.createHash('sha1').update(u).digest('hex').slice(0, 16);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', copy: '©', reg: '®', trade: '™' };
const toText = (raw, type) => /html|xml/.test(type || '') || /^\s*</.test(raw)
  ? raw.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e.toLowerCase()] ?? m)).replace(/\s+/g, ' ').trim()
  : raw.replace(/\s+/g, ' ').trim();
const curl = url => new Promise(res => {
  const tmp = path.join(CACHE, 'tmp-' + id(url));
  execFile('curl', ['-sSL', '--compressed', '-A', UA, '-H', 'Accept-Language: en-US,en;q=0.9', '--max-time', '25', '-o', tmp, '-w', '%{http_code} %{url_effective} %{content_type}', url], { windowsHide: true }, (err, out) => {
    const [code, eff, type] = String(out || '').trim().split(' ');
    let raw = ''; try { raw = fs.readFileSync(tmp, 'utf8'); fs.rmSync(tmp, { force: true }); } catch { }
    res({ status: +code || 0, finalUrl: eff || url, type: type || '', raw, err: err && !raw ? String(err.message).slice(0, 120) : '' });
  });
});
// Pages that fill in prices with JavaScript come back as "$-" placeholders or with no prices at all. Two audits were
// failed by claims built on that ("hosted compute rates show as $-", "the pricing page didn't display prices"), so such
// pages are loaded again in headless Chrome and the rendered text is cached instead. One Chrome at a time.
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const PLACEHOLDER = /\$\s?-(?!\d)|\$—|\{\{[^}]*\}\}|\bNaN\b|\$undefined/;
const money = t => (t.match(/[$€£]\s?\d/g) || []).length;
const needsRender = (url, text) => text.length <= 800 || PLACEHOLDER.test(text) || (/pric|plans?\b|billing|cost/i.test(url) && money(text) < 3);
let renderQ = Promise.resolve();
const render = url => (renderQ = renderQ.then(() => new Promise(res => {
  if (!CHROME) return res('');
  execFile(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${path.join(os.tmpdir(), 'source-check-chrome')}`, '--virtual-time-budget=12000', '--lang=en-US', `--user-agent=${UA}`, '--dump-dom', url],
    { windowsHide: true, timeout: 60000, maxBuffer: 64 * 1024 * 1024 }, (err, out) => res(String(out || '')));
})));
async function get(url) {
  const c = index[url];
  if (c && Date.now() - c.fetched < maxAgeH * 3600e3 && fs.existsSync(path.join(CACHE, c.file))) return { ...c, text: fs.readFileSync(path.join(CACHE, c.file), 'utf8'), cached: true };
  let r;
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA, 'accept': 'text/html,application/xhtml+xml,text/plain,*/*', 'accept-language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(25000) });
    r = { status: res.status, finalUrl: res.url || url, type: res.headers.get('content-type') || '', raw: await res.text() };
    if ([401, 403, 406, 429, 503].includes(r.status)) { const c2 = await curl(url); if (c2.status && c2.status < 400) r = c2; }
  } catch (e) { r = await curl(url); }
  let text = toText(r.raw || '', r.type), rendered = false;
  if (r.status >= 200 && r.status < 400 && /html/.test(r.type || 'html') && needsRender(url, text)) {
    const t2 = toText(await render(url), 'text/html');
    if (t2.length > 800 && (t2.length > text.length || money(t2) > money(text) || PLACEHOLDER.test(text))) { text = t2; rendered = true; }
  }
  const entry = { status: r.status, finalUrl: r.finalUrl, fetched: Date.now(), chars: text.length, file: id(url) + '.txt', rendered };
  fs.writeFileSync(path.join(CACHE, entry.file), text); index[url] = entry;
  return { ...entry, text, cached: false };
}

// ---- collect URLs
const read = f => fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n') : '';
const draft = read('draft.md'), research = read('research.md');
const URLRE = /https?:\/\/[^\s)\]>"'`|<]+/g;
const clean = u => u.replace(/[.,;:!?*_]+$/, '');
const draftUrls = [...new Set([...draft.matchAll(URLRE)].map(m => clean(m[0])))].filter(u => !/thedevedit\.com/.test(u) || true);
const resUrls = [...new Set([...research.matchAll(URLRE)].map(m => clean(m[0])))];
const own = (draft.match(/^canonical:\s*"?([^"\n]+)"?/m) || [])[1]?.trim(); // the page itself isn't live yet
const all = [...new Set([...draftUrls, ...resUrls])].filter(u => u !== own);
const pages = {};
let i = 0; await Promise.all(Array.from({ length: 6 }, async () => { while (i < all.length) { const u = all[i++]; pages[u] = await get(u); } }));
fs.writeFileSync(IDX, JSON.stringify(index, null, 1));

// ---- quote matching
// Prices render in split spans ("$0" "/month", "20 €/mo"), so spacing around $, €, % and / is ignored.
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[“”«»]/g, '"').replace(/[–—−]/g, '-').replace(/ |​/g, ' ').replace(/[✓✔]/g, '')
  .replace(/\s+/g, ' ').replace(/\s*\/\s*/g, '/').replace(/([$€£])\s+/g, '$1').replace(/\s+([€%])/g, '$1').trim();
const found = (q, text) => { const t = norm(text); return q.replace(/\[([^\]]+)\](\([^)]*\))?/g, '$1').split(/\s*(?:\.\.\.|…|\[\.\.\.\])\s*/).map(x => norm(x).replace(/^[.,;:]+|[.,;:]+$/g, '')).filter(x => x.length >= 3).every(x => t.includes(x)); };
// A real quote never starts or ends with a space or a slash; those are gaps between two quotes ("A" / "B").
const quotesIn = s => [...s.matchAll(/"([^"\n]{4,400})"|“([^”\n]{4,400})”/g)].map(m => m[1] || m[2]).filter(q => /[a-z]{2}/i.test(q) && q === q.trim() && !/^[\/,;]|[\/]$/.test(q));
const okPage = p => p && p.status >= 200 && p.status < 400 && p.chars > 800;

// research.md claim rows
const rows = [];
for (const l of research.split('\n')) {
  const c = l.split('|').map(x => x.trim()); if (c.length < 4 || !/^[A-Z]{1,4}\d+[a-z]?$/.test(c[1] || '')) continue;
  const url = (l.match(URLRE) || []).map(clean)[0]; if (!url) continue;
  const ev = c[c.length - 2] || ''; const qs = quotesIn(ev); if (!qs.length) continue;
  const p = pages[url];
  if (!okPage(p)) { rows.push({ id: c[1], url, res: 'NO-TEXT', note: p ? `HTTP ${p.status}, ${p.chars} chars of text` : 'not fetched' }); continue; }
  const miss = qs.filter(q => !found(q, p.text));
  rows.push({ id: c[1], url, res: miss.length ? (miss.length === qs.length ? 'MISSING' : 'PARTIAL') : 'OK', note: miss.length ? `${qs.length - miss.length}/${qs.length} found; not found: ${miss.map(q => '"' + q.slice(0, 80) + '"').join(', ')}` : `${qs.length} quote(s)` });
}
// draft quotes next to a link
const dq = [];
const body = draft.replace(/^---[\s\S]*?\n---/, '').replace(/<!--[\s\S]*?-->/g, ' ');
for (const blk of body.split(/\n\s*\n|\n(?=\s*[-*] |\s*\d+\. )/)) for (const sent of blk.split(/(?<=[.!?]["”)]?)\s+(?=[A-Z\[(“"*])/)) {
  const links = [...sent.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map(m => clean(m[1])); if (!links.length) continue;
  const qs = quotesIn(sent.replace(/\]\([^)]*\)/g, ']')); if (!qs.length) continue;
  const ps = links.map(u => pages[u]).filter(okPage);
  for (const q of qs) {
    if (!ps.length) { dq.push({ res: 'NO-TEXT', q, url: links.join(' ') }); continue; }
    dq.push({ res: ps.some(p => found(q, p.text)) ? 'OK' : 'MISSING', q, url: links.join(' ') });
  }
}

// ---- report
const L = [];
const bad = all.filter(u => { const p = pages[u]; return !p || p.status < 200 || p.status >= 400; });
const redir = all.filter(u => { const p = pages[u]; return p && p.status < 400 && p.finalUrl && clean(p.finalUrl).replace(/\/$/, '') !== u.replace(/\/$/, '') && !/[?#]/.test(u); });
const thin = all.filter(u => { const p = pages[u]; return p && p.status < 400 && p.chars <= 800; });
const rendered = all.filter(u => pages[u]?.rendered);
const placeholders = all.filter(u => { const p = pages[u]; return p && p.status < 400 && PLACEHOLDER.test(p.text || ''); });
const cnt = (a, r) => a.filter(x => x.res === r).length;
L.push(`# Source check: ${path.basename(path.resolve(dir))} (${new Date().toLocaleString('sv-SE').slice(0, 16)})`, '',
  `**Links:** ${all.length} URLs (${draftUrls.length} in draft.md) · ${bad.length} broken or blocked · ${redir.length} redirect · ${thin.length} with little text · ${rendered.length} read in headless Chrome (JavaScript-filled)`,
  `**research.md quotes:** ${rows.length} rows · ${cnt(rows, 'OK')} OK · ${cnt(rows, 'PARTIAL')} PARTIAL · ${cnt(rows, 'MISSING')} MISSING · ${cnt(rows, 'NO-TEXT')} NO-TEXT (check by hand)`,
  `**draft.md quotes beside a link:** ${dq.length} · ${cnt(dq, 'OK')} OK · ${cnt(dq, 'MISSING')} MISSING · ${cnt(dq, 'NO-TEXT')} NO-TEXT (check by hand)`, '',
  `Cached page text for every URL: tech-listicle-team/cache/ (index.json maps URL to file). Read the cache before refetching.`, '');
const inDraft = u => draftUrls.includes(u) ? ' (in draft)' : '';
if (bad.length) L.push('## Broken or blocked links', ...bad.map(u => `- HTTP ${pages[u]?.status || 'error'}: ${u}${inDraft(u)}`), '');
if (redir.length) L.push('## Redirects (cite the final URL)', ...redir.map(u => `- ${u}${inDraft(u)} -> ${pages[u].finalUrl}`), '');
if (placeholders.length) L.push('## Pages still showing price placeholders after rendering ($-, {{...}}, NaN)', 'Never write a claim from a placeholder ("shows $-", "lists no price"). Find the figure on another vendor page, or leave the claim out.', ...placeholders.map(u => `- ${u}${inDraft(u)}`), '');
const flag = rows.filter(r => r.res !== 'OK');
if (flag.length) L.push('## research.md rows to check by hand', '| ID | Result | URL | Note |', '|---|---|---|---|', ...flag.map(r => `| ${r.id} | ${r.res} | ${r.url} | ${r.note.replace(/\|/g, '/')} |`), '');
const dflag = dq.filter(r => r.res !== 'OK');
if (dflag.length) L.push('## draft.md quotes not found on the linked page', ...dflag.map(r => `- ${r.res}: "${r.q.slice(0, 120)}" -> ${r.url}`), '');
L.push('A MISSING quote can be a real error or text the page loads with scripts; NO-TEXT means the page blocked us or renders with scripts. Both need a manual look (curl or WebFetch) before they count as verified.');
fs.writeFileSync(path.join(dir, 'source-check.md'), L.join('\n'));
console.log(L.slice(0, 6).join('\n'));
console.log(`wrote ${path.join(dir, 'source-check.md')}`);
