// Builds the shared fact library, tech-listicle-team/facts/: one file per source site (registrable domain) with every
// claim row from every article's research.md (article, ID, claim, URL, accessed date, evidence), newest first.
// It is a SOURCE MAP only (user, 2026-11-15): it shows which page documented a fact before. Every fact used on a
// page is checked again against a fetch of that page made the same day; nothing here counts as verified.
// Usage: node build-facts.mjs        (rebuild after any research.md changes)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const TEAM = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ARTS = path.join(TEAM, 'articles'), OUT = path.join(TEAM, 'facts');
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.md')) fs.rmSync(path.join(OUT, f));
const URLRE = /https?:\/\/[^\s)\]>"'`|<]+/;
const site = u => { try { const h = new URL(u).hostname.replace(/^www\./, '').split('.'); return h.slice(-2).join('.'); } catch { return null; } };
const by = {};
let total = 0;
for (const art of fs.readdirSync(ARTS)) {
  const rp = path.join(ARTS, art, 'research.md'); if (!fs.existsSync(rp)) continue;
  for (const line of fs.readFileSync(rp, 'utf8').replace(/\r\n/g, '\n').split('\n')) {
    const c = line.split('|').map(x => x.trim()); if (c.length < 5 || !/^[A-Z]{1,4}\d+[a-z]?$/.test(c[1] || '')) continue;
    const m = line.match(URLRE); if (!m) continue;
    const url = m[0].replace(/[.,;:]+$/, ''), s = site(url); if (!s) continue;
    const accessed = (line.match(/20\d\d-\d\d-\d\d/) || [''])[0];
    const evidence = c.slice(2).filter(Boolean).at(-1) || '';
    (by[s] ||= []).push({ art, id: c[1], claim: c[2], url, accessed, evidence });
    total++;
  }
}
const esc = s => String(s).replace(/\|/g, '/');
const index = [];
for (const [s, rows] of Object.entries(by).sort((a, b) => b[1].length - a[1].length)) {
  rows.sort((a, b) => b.accessed.localeCompare(a.accessed));
  fs.writeFileSync(path.join(OUT, s + '.md'), [`# Facts from ${s}`, '',
    `${rows.length} claim rows from ${new Set(rows.map(r => r.art)).size} article(s). Source map only: fetch the page again and confirm the quote today before using any of these facts. Nothing here counts as verified.`, '',
    '| Article | ID | Claim | Source URL | Accessed | Evidence |', '|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.art} | ${r.id} | ${esc(r.claim)} | ${r.url} | ${r.accessed} | ${esc(r.evidence)} |`)].join('\n'));
  index.push(`| ${s} | ${rows.length} | ${[...new Set(rows.map(r => r.art))].join(', ')} | ${rows[0].accessed} |`);
}
fs.writeFileSync(path.join(OUT, 'INDEX.md'), ['# Fact library index', '', `${total} claim rows, rebuilt ${new Date().toISOString().slice(0, 10)} by scripts/build-facts.mjs. One file per source site: facts/<site>.md.`, '',
  '| Site | Rows | Articles | Newest |', '|---|---|---|---|', ...index].join('\n'));
console.log(`facts/: ${Object.keys(by).length} sites, ${total} rows`);
