// Applies the link rule to a Cards-layout Tools page, in place: inline anchors of 3 words at most and spaced out;
// every other source link becomes a numbered citation to a Sources list under the FAQ. Visible wording never changes.
// Usage: node cite-cards-page.mjs <page/index.html>
import fs from 'fs';
import { fixLinks } from './fix-links.mjs';
const f = process.argv[2]; const h = fs.readFileSync(f, 'utf8');
if (h.includes('id="sources"')) { console.log('already cited', f); process.exit(0); }
const GAP = 120, VERB = /\b(lists|says|notes|states|includes|offers|shows|adds|explains|confirms|describes|warns)$/i;
const s0 = h.indexOf('<main'), s1 = h.indexOf('</main>'); let main = h.slice(s0, s1);
const strip = t => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), wc = t => strip(t).split(' ').filter(w => /[A-Za-z0-9]/.test(w)).length;
const cites = new Map(), used = new Set(), inl = []; let since = 1e9, seen = new Set();
const before = strip(main);
main = main.replace(/<(p|li)\b[^>]*>|<a ([^>]*)>([\s\S]*?)<\/a>|<[^>]+>|[^<]+/g, (m, blk, attrs, txt) => {
  if (blk) { seen = new Set(); return m; }
  if (attrs === undefined) { if (m[0] !== '<') since += wc(m); return m; }
  if (/class=|sponsored|href="#/.test(attrs)) return m;
  const href = attrs.match(/href="([^"]+)"/)[1], n = wc(txt), own = /thedevedit\.com|^\//.test(href);
  if (own) {
    if (used.has(href)) return txt; used.add(href); inl.push(txt); since = n;
    const w = txt.split(' ');
    return n <= 3 ? `<a ${attrs}>${txt}</a>` : `<a ${attrs}>${w.slice(0, 3).join(' ')}</a> ${w.slice(3).join(' ')}`;
  }
  if (n <= 3 && !/^(&quot;|["“])/.test(txt.trim()) && !VERB.test(txt.trim()) && !/^(per month|team|computer|daily limit)$/i.test(txt.trim()) && !used.has(href) && since >= GAP) { used.add(href); inl.push(txt); since = n; return m; }
  since += n;
  if (!cites.has(href)) cites.set(href, cites.size + 1);
  const k = cites.get(href); if (seen.has(k)) return txt; seen.add(k);
  return `${txt}<sup class="cite"><a href="#src-${k}" aria-label="Source ${k}">[${k}]</a></sup>`;
});
const after = strip(main.replace(/<sup class="cite">[\s\S]*?<\/sup>/g, ''));
if (before !== after) throw new Error('visible text changed in ' + f);
const label = u => { const x = new URL(u.replace(/&amp;/g, '&')); const p = (x.hostname.replace(/^www\./, '') + decodeURIComponent(x.pathname)).replace(/\/$/, ''); return p.length > 72 ? p.slice(0, 69) + '…' : p; };
const sources = `      <section id="sources" class="sec"><h2 class="h2">Sources</h2><div class="srcs"><p>Official pages cited above.</p><ol>
${[...cites].map(([u, k]) => `          <li id="src-${k}"><a href="${u}" target="_blank" rel="noopener">${label(u)}</a></li>`).join('\n')}
        </ol></div>
      </section>\n`;
const css = `.cite{font-size:.68em;line-height:0;margin-left:1px}.rt .cite a,.cite a{color:#6b6b66;text-decoration:none}.cite a:hover{text-decoration:underline}
.srcs{background:#fff;border:1px solid #ECEAE4;border-radius:16px;padding:20px 24px;font-size:13px;line-height:20px;color:#5a5a5a}.srcs p{margin:0 0 10px}.srcs ol{margin:0;padding-left:26px;columns:2;column-gap:32px}.srcs li{margin-bottom:6px;break-inside:avoid;overflow-wrap:anywhere;scroll-margin-top:24px}.srcs li:target{background:#FFF3B0}.srcs a{color:#4D4D4D;text-underline-offset:3px}@media (max-width:620px){.srcs ol{columns:1}}
`;
const ab = main.lastIndexOf('<section class="abox"'); const ls = main.lastIndexOf('\n', ab) + 1;
main = main.slice(0, ls) + sources + main.slice(ls);
let out = h.slice(0, s0) + main + h.slice(s1);
out = out.replace('<a class="toc-a" href="#faq">FAQ</a>', m => m + '<a class="toc-a" href="#sources">Sources</a>');
const se = out.lastIndexOf('</style>'); out = out.slice(0, se) + css + out.slice(se);
fs.writeFileSync(f, fixLinks(out).page); // links rule: page-structures.md section 0
console.log(f, 'inline', inl.length, inl.join(' | '), '| markers', (out.match(/class="cite"/g) || []).length, '| sources', cites.size);
