// Swaps a tool's initials for its logo on built pages, for every tool that has an entry in LOGOS in /content.js.
// Initials are <span class="lg"><span class="lg-ini">XX</span></span>; the tool name is the first text after them.
// Run it after building or copying any page, so a rebuilt page never goes back to initials (user, 2026-12-05).
// Usage: node tech-listicle-team/scripts/apply-logos.mjs [--check] [<slug>|<path/to/index.html> ...]
//   no paths: every live page (<slug>/index.html, <slug>/<sub>/index.html and the homepage; previews skipped)
//   --check:  change nothing; list the swaps that would be made and exit 1 if there are any
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { LOGOS } = await import(new URL('../../content.js', import.meta.url).href);
const args = process.argv.slice(2);
const check = args.includes('--check');
const targets = args.filter(a => a !== '--check');

const pagesUnder = dir => fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => path.join(dir, d.name, 'index.html')).filter(f => fs.existsSync(f));
let files;
if (targets.length) {
  files = targets.map(t => t.endsWith('.html') ? path.resolve(t) : path.join(root, t.replace(/^\/|\/$/g, ''), 'index.html'));
} else {
  const top = pagesUnder(root).filter(f => !/[\\/](tech-listicle-team|hub-preview|tools-preview|node_modules)[\\/]/.test(f));
  files = [path.join(root, 'index.html'), ...top, ...top.flatMap(f => pagesUnder(path.dirname(f)))];
}

const INI = /<span class="lg"><span class="lg-ini">[^<]*<\/span><\/span>/g;
const LABEL = /^(No\. ?\d+|\d+$|vs$|Best |Our score|OUR SCORE|Coming soon|Open models|Read review|Visit|BEST |SWITCHING)/;
const unescape = s => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const nameAfter = (s, end) => {
  const text = s.slice(end, end + 400).replace(/<[^>]+>/g, '\n').split('\n').map(t => t.trim()).find(t => t && !LABEL.test(t)) || '';
  return unescape(text).replace(/^Choose (.*) if$/, '$1');
};

let swaps = 0, changed = 0;
for (const f of files) {
  if (!fs.existsSync(f)) { console.error(`missing: ${path.relative(root, f)}`); process.exitCode = 2; continue; }
  const s = fs.readFileSync(f, 'utf8');
  const hits = [];
  const out = s.replace(INI, (m, off) => {
    const name = nameAfter(s, off + m.length);
    const src = LOGOS[name];
    if (!src || !fs.existsSync(path.join(root, src))) return m;
    hits.push(name);
    return `<span class="lg"><img src="${src}" alt="" width="60" height="60"></span>`;
  });
  if (!hits.length) continue;
  swaps += hits.length; changed++;
  console.log(`${path.relative(root, f).replace(/\\/g, '/')}: ${[...new Set(hits)].join(', ')}`);
  if (!check) fs.writeFileSync(f, out);
}
console.log(`${check ? 'would swap' : 'swapped'} ${swaps} initials on ${changed} page(s)`);
if (check && swaps) process.exitCode = 1;
