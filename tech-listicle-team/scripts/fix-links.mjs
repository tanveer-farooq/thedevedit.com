// Site-wide links rule (page-structures.md section 0, user 2026-12-11). Edits pages in place, so other edits stay.
// - Inside <main>: outside links in the content become plain text, citation numbers (<sup class="cite">) are removed.
//   Buttons (class "btn…") stay as links.
// - One Sources line names the kinds of official pages used. Replaces a numbered Sources list,
//   or is added under the FAQ when the page has none. A review's `<ul class="src-list">` of nofollow
//   source links under that line is kept (user, 2026-12-14).
// - Every outside link left on the page gets rel="nofollow noopener".
// - "hands-on" wording is removed.
// Usage: node fix-links.mjs <page/index.html>... [--dry]
import fs from 'fs';

const args = process.argv.slice(2); const dry = args.includes('--dry');
const files = args.filter(a => a !== '--dry');
const isOut = u => /^https?:\/\//.test(u) && !/^https?:\/\/(www\.)?thedevedit\.com/.test(u);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const KINDS = [['pricing pages', /pric|\/plans/i], ['documentation', /docs\.|\/docs\b|documentation|learn\.|developer\./i],
  ['help centers', /help\.|support\.|\/support|\/help|community\./i], ['changelogs', /changelog|release-?notes|\/releases/i],
  ['trust centers', /trust\.|\/trust|\/security|\/compliance|\/legal|\/privacy/i], ['GitHub repositories', /github\.com\//i],
  ['blogs', /blog/i], ['product pages', /./]];

export function fixLinks(page) {
  const a = page.indexOf('<main'), b = page.indexOf('</main>');
  if (a < 0 || b < 0) return { page, n: 0 };
  let main = page.slice(a, b);
  const urls = new Set();
  // collect URLs from an existing Sources list, then drop the list
  const srcRe = /(<section id="sources"[^>]*>)([\s\S]*?)(<\/section>)/;
  const src = main.match(srcRe);
  if (src) for (const m of src[2].matchAll(/href="([^"]+)"/g)) if (isOut(m[1])) urls.add(m[1]);
  main = main.replace(/<sup class="cite">[\s\S]*?<\/sup>/g, '');
  let n = 0;
  main = main.replace(/<a\s([^>]*)>([\s\S]*?)<\/a>/g, (all, attrs, text) => {
    const href = (attrs.match(/href="([^"]+)"/) || [])[1] || '';
    if (!isOut(href) || /class="[^"]*\bbtn/.test(attrs)) return all;
    if (src && main.indexOf(all) > -1 && src[0].includes(all)) return all; // handled below
    urls.add(href); n++; return text;
  });
  const hit = new Set([...urls].map(u => KINDS.find(([, re]) => re.test(u))[0]));
  const kinds = KINDS.map(([k]) => k).filter(k => hit.has(k));
  if (!kinds.includes('pricing pages')) kinds.unshift('pricing pages');
  const list = kinds.length > 1 ? kinds.slice(0, -1).join(', ') + ' and ' + kinds.at(-1) : kinds[0];
  const isReview = /id="verdict"/.test(page) && /class="ring /.test(page);
  {
    const TOOL = (page.match(/<span class="kick">Our score<\/span><b>([^<]+)<\/b>/) || [])[1];
    const who = isReview && TOOL ? `this review from ${esc(TOOL)}&#39;s` : 'this page from each vendor&#39;s';
    const line = `<p class="rt">We built ${who} official ${list}, checked on the date in the byline.</p>`;
    if (src && /class="src-list"/.test(src[0])) { /* review Sources link list (user 2026-12-14): keep */ }
    else if (src && !urls.size) { /* already one line: keep */ }
    else if (src) {
      const h2 = (src[2].match(/<h2[^>]*>[\s\S]*?<\/h2>/) || ['<h2>Sources</h2>'])[0];
      main = main.replace(srcRe, (_, o, _b, c) => `${o}${h2}${line}${c}`);
    } else if (urls.size || isReview) {
      const faq = main.match(/<section id="faq"([^>]*)>[\s\S]*?<\/section>/);
      const cls = faq ? (faq[1].match(/class="([^"]*)"/) || [, ''])[1] : '';
      const h2 = faq ? (faq[0].match(/<h2([^>]*)>/) || [, ''])[1] : '';
      const sec = `<section id="sources"${cls ? ` class="${cls}"` : ''}><h2${h2}>Sources</h2>${line}</section>`;
      main = faq ? main.replace(faq[0], () => faq[0] + sec) : main + sec;
    }
  }
  page = page.slice(0, a) + main + page.slice(b);
  // nofollow on every outside link left
  page = page.replace(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g, (tag, href) => {
    if (!isOut(href)) return tag;
    if (/rel="/.test(tag)) return tag.replace(/rel="([^"]*)"/, (_, r) => `rel="${[...new Set(['nofollow', ...r.split(/\s+/).filter(Boolean), 'noopener'])].join(' ')}"`);
    return tag.replace(/<a\s/, '<a rel="nofollow noopener" ');
  });
  // hands-on wording
  page = page.replace(/\s*No hands-on testing\.?/g, '')
    .replace(/,?\s*(?:with\s+)?(?:no|not)\s+hands-on\s+(?:tests?|testing|use)\b/gi, '');
  return { page, n, urls: urls.size };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) for (const f of files) {
  const before = fs.readFileSync(f, 'utf8');
  const { page, n, urls } = fixLinks(before);
  if (page !== before && !dry) fs.writeFileSync(f, page);
  console.log(`${f}: ${n} inline outside links unlinked, ${urls ?? 0} source URLs${page === before ? ' (no change)' : ''}`);
}
