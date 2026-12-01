// Merges review blocks written in parallel (one file per tool group) back into final.md.
// Each group file holds complete review blocks in the page-structures 1.6 shape, each starting with its rank line
// ("`#3` `Px`"). A block replaces the block with the same rank in final.md; everything else is left untouched.
// Usage: node merge-reviews.mjs <final.md> <reviews-a.md> [reviews-b.md ...]
import fs from 'fs';
const [, , target, ...groups] = process.argv;
const src = fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n');
const start = src.indexOf('`// THE REVIEWS`'); if (start < 0) throw new Error('no // THE REVIEWS section');
const after = src.slice(start + 16); const endRel = after.search(/^`\/\/ [A-Z ,'-]+`/m);
const end = endRel < 0 ? src.length : start + 16 + endRel;
const section = src.slice(start, end);
const RANK = /^`#(\d+)`.*$/m;
const split = s => { const out = {}; const parts = s.split(/(?=^`#\d+`)/m); for (const p of parts) { const m = p.match(RANK); if (m && p.startsWith('`#')) out[m[1]] = p.replace(/\s+$/, '') + '\n\n'; } return out; };
const head = section.split(/(?=^`#\d+`)/m)[0];
const blocks = split(section);
let replaced = 0;
for (const g of groups) for (const [rank, block] of Object.entries(split(fs.readFileSync(g, 'utf8').replace(/\r\n/g, '\n')))) {
  if (!blocks[rank]) throw new Error(`${g}: rank #${rank} is not on the page`);
  blocks[rank] = block; replaced++;
}
const merged = head + Object.keys(blocks).sort((a, b) => a - b).map(k => blocks[k]).join('');
fs.writeFileSync(target, src.slice(0, start) + merged.replace(/\s+$/, '') + '\n\n' + src.slice(end));
console.log(`merged ${replaced} review block(s) into ${target}`);
