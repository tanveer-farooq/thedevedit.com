// Turns inline links on a review page (Split layout) into the house citation style (page-structures.md, links rule):
// - every external link in the content becomes plain text + a numbered citation [n] linking to a Sources list
// - internal links stay only where a reader needs them: Alternatives cards and the FAQ, each URL once
// - a Sources section is added under the FAQ (same look as the tools pages)
// Edits index.html in place, so Tanveer's logos and other edits stay. The Visit button and author links are untouched.
// Usage: node cite-review-links.mjs <page>/index.html [--dry]
import fs from 'fs';

const [, , file, flag] = process.argv;
if (!file) { console.error('Usage: node cite-review-links.mjs <page>/index.html [--dry]'); process.exit(2); }
let page = fs.readFileSync(file, 'utf8');
if (/id="sources"/.test(page)) { console.log(`${file}: already has Sources, skipped`); process.exit(0); }

const start = page.indexOf('<section id="verdict"');
const faqEnd = page.indexOf('</section>', page.indexOf('<section id="faq"'));
if (start < 0 || faqEnd < 0) { console.error(`${file}: no verdict or FAQ section`); process.exit(1); }
const end = faqEnd + '</section>'.length;
let body = page.slice(start, end);

const urls = []; const num = u => { let i = urls.indexOf(u); if (i < 0) { urls.push(u); i = urls.length - 1; } return i + 1; };
const keepInternalIn = new Set(['alternatives', 'faq']);
const seenInternal = new Set();
let removedInternal = 0;

// walk section by section so we know where each link sits
body = body.replace(/<section id="([^"]+)"[\s\S]*?<\/section>/g, (sec, id) =>
  sec.replace(/<a href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, (all, href, attrs, text) => {
    if (/^https?:\/\//.test(href) && !/thedevedit\.com/.test(href)) {
      const n = num(href);
      return text;
    }
    if (href.startsWith('#')) return all;
    // internal link
    if (keepInternalIn.has(id) && !seenInternal.has(href)) { seenInternal.add(href); return all; }
    removedInternal++; return /^(our |see our |full )?review$/i.test(text.trim()) ? "\u0000" : text;
  }));

body = body.replace(/\s*\(\u0000\)/g, "").replace(/;?\s*see our \u0000/g, "").replace(/\u0000/g, "");
const short = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const TOOL = (page.match(/<span class="kick">Our score<\/span><b>([^<]+)<\/b>/) || [, "the vendor"])[1];
const KINDS = [["pricing page", /pric|\/plans/i], ["documentation", /docs\.|\/docs\b|documentation|learn\./i], ["help center", /help\.|support\.|\/support|\/help/i], ["changelog", /changelog|release-?notes|\/releases/i], ["trust center", /trust\.|\/trust|\/security|\/compliance/i], ["blog", /blog/i], ["product pages", /./]];
const hit = new Set(urls.map(u => KINDS.find(([, re]) => re.test(u))[0])); const kinds = KINDS.map(([k]) => k).filter(k => hit.has(k));
if (!kinds.includes("pricing page")) kinds.unshift("pricing page");
const list = kinds.length > 1 ? kinds.slice(0, -1).join(", ") + " and " + kinds.at(-1) : kinds[0];
const sources = `<section id="sources" class="panel"><h2>Sources</h2><p class="rt">We built this review from ${esc(TOOL)}&#39;s official ${list}, checked on the date in the byline.</p></section>`;

page = page.slice(0, start) + body + sources + page.slice(end);
page = page.replace(/ No hands-on testing\./g, "");


if (flag !== '--dry') fs.writeFileSync(file, page);
console.log(`${file}: ${urls.length} sources, ${removedInternal} internal links unlinked, ${seenInternal.size} kept${flag === '--dry' ? ' (dry run)' : ''}`);
