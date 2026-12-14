// Adds or refreshes the Open Graph and Twitter tags in built pages, from each page's own <title>, meta description,
// canonical and first content image (/images/...). Safe to re-run: it replaces its own marked block and changes
// nothing else. Run it after any build script writes a page (page-structures.md section 5).
// Usage: node add-social-meta.mjs <page>/index.html [...more]   or   node add-social-meta.mjs --all-live
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const SITE = 'https://thedevedit.com';
const args = process.argv.slice(2);
const files = args.includes('--all-live')
  ? [...fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8').matchAll(/'(\/[a-z0-9-]+\/)':\s*\{\s*summary/g)].map(m => path.join(ROOT, m[1], 'index.html'))
  : args.map(a => path.resolve(a));
if (!files.length) { console.error('usage: node add-social-meta.mjs <page>/index.html [...] | --all-live'); process.exit(2); }

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const dec = s => String(s ?? '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let done = 0, skipped = [];
for (const f of files) {
  if (!fs.existsSync(f)) { skipped.push(`${f}: missing`); continue; }
  let h = fs.readFileSync(f, 'utf8');
  const head = (h.match(/<head\b[\s\S]*?<\/head>/i) || [''])[0];
  const title = dec((head.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').trim();
  const desc = dec((head.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i) || [])[1] || '').trim();
  const canon = (head.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i) || [])[1];
  if (!title || !canon) { skipped.push(`${path.relative(ROOT, f)}: no title or canonical`); continue; }
  const body = h.slice(h.indexOf('</head>'));
  const img = (body.match(/<img\b[^>]*src=["'](\/images\/[^"']+)["']/i) || [])[1];
  const ogTitle = title.replace(/\s*\|\s*TheDevEdit\s*$/, '');
  const tags = [
    ['property', 'og:type', 'article'], ['property', 'og:site_name', 'TheDevEdit'], ['property', 'og:title', ogTitle],
    desc && ['property', 'og:description', desc], ['property', 'og:url', canon], img && ['property', 'og:image', SITE + img],
    ['name', 'twitter:card', img ? 'summary_large_image' : 'summary'], ['name', 'twitter:title', ogTitle],
    desc && ['name', 'twitter:description', desc], img && ['name', 'twitter:image', SITE + img],
  ].filter(Boolean).map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}">`);
  const block = `<!-- social:start -->\n${tags.join('\n')}\n<!-- social:end -->`;
  h = /<!-- social:start -->[\s\S]*?<!-- social:end -->/.test(h)
    ? h.replace(/<!-- social:start -->[\s\S]*?<!-- social:end -->/, () => block)
    : h.replace(/(<link\s+rel=["']canonical["'][^>]*>)/i, m => m + '\n' + block);
  fs.writeFileSync(f, h); done++;
}
console.log(`social tags written to ${done} page(s)${skipped.length ? '; skipped: ' + skipped.join('; ') : ''}`);
