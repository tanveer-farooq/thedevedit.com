// Builds and refreshes tech-listicle-team/keywords.md: the site's keyword memory. One block per live page (LIVE in
// content.js) with its URL, primary and secondary keywords, fan-out queries and latest /devedit-article-score result.
// Re-running keeps every value already in the file (hand edits and scorer write-backs win) and only fills gaps:
// primary/secondary from the article's final.md or brief.md, the latest score from tech-listicle-team/scores/<slug>/.
// Usage: node build-keywords.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const TEAM = path.dirname(path.dirname(fileURLToPath(import.meta.url))), ROOT = path.dirname(TEAM);
const FILE = path.join(TEAM, 'keywords.md');
const read = f => { try { return fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); } catch { return ''; } };
const live = [...read(path.join(ROOT, 'content.js')).matchAll(/'(\/[a-z0-9-]+\/)':\s*\{\s*summary/g)].map(m => m[1]);

// existing blocks: ### /slug/ then "- Field: value" lines
const old = {};
for (const b of read(FILE).split(/\n(?=### \/)/).slice(1)) {
  const url = b.match(/^### (\/[a-z0-9-]+\/)/)?.[1]; if (!url) continue;
  const f = k => (b.match(new RegExp('^- ' + k + ': (.*)$', 'm')) || [])[1]?.trim() || '';
  old[url] = { primary: f('Primary'), secondary: f('Secondary'), fanout: f('Fan-out'), score: f('Last score') };
}
const fmv = (src, k) => {
  const m = src.match(new RegExp('^' + k + ':[ \\t]*(.*)((?:\\n[ \\t]*- .*)*)', 'm')); if (!m) return '';
  const list = (m[2] || '').split('\n').map(l => l.replace(/^\s*-\s*/, '').trim()).filter(Boolean);
  return (list.length ? list.join(', ') : m[1]).trim().replace(/^"(.*)"$/, '$1').replace(/^\[(.*)\]$/, '$1');
};
const clean = v => /^(not provided|proposed by the scout|tbd|none)?$/i.test(v.trim()) ? '' : v.replace(/\s*\((proposed|confirm)[^)]*\)\s*$/i, '').trim();

const rows = live.map(url => {
  const slug = url.slice(1, -1), dir = path.join(TEAM, 'articles', slug);
  const fin = read(path.join(dir, 'final.md')), brief = read(path.join(dir, 'brief.md'));
  const o = old[url] || {};
  let score = o.score;
  const sdir = path.join(TEAM, 'scores', slug);
  if (fs.existsSync(sdir)) {
    const n = fs.readdirSync(sdir).map(f => +(f.match(/^score-(\d+)\.md$/) || [])[1]).filter(Boolean).sort((a, b) => b - a)[0];
    if (n) {
      const s = read(path.join(sdir, `score-${n}.md`));
      const ov = s.match(/^## Overall: (.+)$/m)?.[1] || '?', d = s.match(/Scored: (\d{4}-\d{2}-\d{2})/)?.[1] || '';
      score = `${ov} · ${d} · [score-${n}](scores/${slug}/score-${n}.md)`;
    }
  }
  return {
    url, slug,
    primary: o.primary || clean(fmv(fin, 'primary_keyword') || fmv(brief, 'primary_keyword') || fmv(brief, 'keyword')),
    secondary: o.secondary || clean(fmv(fin, 'secondary_keywords') || fmv(brief, 'secondary_keywords')),
    fanout: o.fanout || '', score: score || 'not scored yet',
  };
});

const out = [
  '# Keyword memory',
  '',
  'One block per live page: its primary and secondary keywords, fan-out queries (the sub-questions a searcher or AI answer engine also asks) and the latest `/devedit-article-score` result.',
  '',
  '- **Read by** `/devedit-article-score`, so you never need to pass a keyword.',
  '- **Written by** the scorer: it fills empty Secondary and Fan-out fields on the first run and updates Last score on every run.',
  '- **Refresh** with `node tech-listicle-team/scripts/build-keywords.mjs` after new pages go live. It keeps everything already here and only fills gaps.',
  '- Edit any field by hand; hand edits are kept. Fan-out queries are separated by ` ; `.',
  '',
  `${rows.length} live pages, ${rows.filter(r => !/not scored/.test(r.score)).length} scored. Built ${new Date().toISOString().slice(0, 10)}.`,
  '',
  '| Page | Primary keyword | Last score |', '|---|---|---|',
  ...rows.map(r => `| [${r.url}](#${r.slug}) | ${r.primary || '—'} | ${r.score.split(' · ')[0]} |`),
  '',
  ...rows.flatMap(r => [
    `### ${r.url}`, '',
    `- Page: [${r.slug}/index.html](../${r.slug}/index.html) · https://thedevedit.com${r.url}`,
    `- Primary: ${r.primary}`,
    `- Secondary: ${r.secondary}`,
    `- Fan-out: ${r.fanout}`,
    `- Last score: ${r.score}`, '',
  ]),
];
fs.writeFileSync(FILE, out.join('\n').replace(/ +\n/g, '\n'));
console.log(`${FILE}: ${rows.length} pages, ${rows.filter(r => !r.primary).length} without a primary keyword`);
