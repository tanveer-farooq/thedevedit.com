// Publishes an audited review: builds the Split page from final.md and updates content.js
// (the category's review rating and the LIVE entry). Usage: node publish-review.mjs <slug> [date label, e.g. "Dec 07"]
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');
const [, , slug, dateLabel = 'Dec 07'] = process.argv;
const dir = path.join(ROOT, 'tech-listicle-team/articles', slug);
fs.copyFileSync(path.join(dir, 'draft.md'), path.join(dir, 'final.md'));
const out = execFileSync(process.execPath, [path.join(HERE, 'build-review-page.mjs'), path.join(dir, 'final.md'), path.join(ROOT, slug, 'index.html')], { encoding: 'utf8' });
const score = out.match(/score (\d+\.\d)\/10/)[1];
const tool = fs.readFileSync(path.join(dir, 'final.md'), 'utf8').match(/^tool:\s*(.+)$/m)[1].trim().replace(/^"(.*)"$/, '$1');
let c = fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const raw = new RegExp(`(\\['${esc(tool)}', '(?:[^'\\\\]|\\\\.)*', )null\\]`, 'g');
const hits = c.match(raw) || [];
if (hits.length !== 1) throw new Error(`expected 1 review row for ${tool} with null rating, found ${hits.length}`);
c = c.replace(raw, `$1${score}]`);
const live = new RegExp(`'/${esc(slug)}/': \\{ summary: 'Full review coming soon\\.', date: '[^']*', soon: true \\}`);
if (!live.test(c)) throw new Error(`no placeholder LIVE entry for /${slug}/`);
c = c.replace(live, `'/${slug}/': { summary: 'Reviewed from official docs and pricing.', date: '${dateLabel}' }`);
fs.writeFileSync(path.join(ROOT, 'content.js'), c);
console.log(`${out.trim()} | content.js: ${tool} rating ${score}, LIVE updated`);
