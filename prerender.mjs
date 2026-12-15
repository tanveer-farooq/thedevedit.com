// Prerender pages so their content is in the HTML before any JavaScript runs.
//
//   node prerender.mjs index.html              build (safe to rerun: it starts from the stored template)
//   node prerender.mjs --restore index.html    put the original template page back
//
// Needs Node 22+ and Chrome (set CHROME to its path if it is not in the default place). No packages.
//
// A built page holds: the finished HTML (#dc-prerender), the original template in an inert
// <script id="dc-source">, and a small handoff script. support.js builds the live page hidden, and
// the handoff swaps it in once it is complete. If JavaScript fails, the finished HTML stays.
// To edit a built page, edit the template inside #dc-source and rerun this script. Rerun it as well
// after changing content.js, the header or the footer, because the snapshot does not update itself.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const HEAD = ['<!--prerender-head-->', '<!--/prerender-head-->'];
const BODY = ['<!--prerender-body-->', '<!--/prerender-body-->'];
const SRC_OPEN = '<script type="text/x-dc-source" id="dc-source">';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain' };
export const sleep = ms => new Promise(r => setTimeout(r, ms));

// Runs in the visitor's browser. Must not contain the template's tag names literally:
// support.js re-reads the page source and looks for them.
function handoff() {
  const snap = document.getElementById('dc-prerender'), root = document.documentElement;
  const holder = document.createElement('div');
  holder.innerHTML = document.getElementById('dc-source').textContent;
  snap.after(holder.firstElementChild);
  root.setAttribute('data-prerendered', '');
  const heads = el => el.querySelectorAll('h1,h2,h3').length;
  const want = heads(snap), start = Date.now();
  let last = '', timer = setInterval(() => {
    const live = document.getElementById('dc-root');
    if (!live) return;
    const now = live.innerHTML, still = now === last;
    last = now;
    const built = live.querySelector('header') && live.querySelector('footer') && live.querySelector('h1') && !live.querySelector('.sc-placeholder,.sc-missing');
    // The snapshot can be older than content.js, so stop insisting on the same heading count after 6s.
    if (!still || !built || (heads(live) < want && Date.now() - start < 6000)) return;
    clearInterval(timer);
    const y = scrollY;
    snap.remove();
    root.removeAttribute('data-prerendered');
    document.querySelectorAll('style[data-prerender]').forEach(s => s.remove());
    if (scrollY !== y) scrollTo({ top: y, behavior: 'instant' });
  }, 60);
}

const cut = (s, [a, b], fn) => {
  const i = s.indexOf(a), j = s.indexOf(b);
  return i < 0 || j < i ? s : s.slice(0, i) + fn(s.slice(i + a.length, j)) + s.slice(j + b.length);
};
export function original(html) {
  html = cut(html, HEAD, () => '');
  return cut(html, BODY, b => {
    const i = b.indexOf(SRC_OPEN) + SRC_OPEN.length;
    return b.slice(i, b.indexOf('</script>', i));
  });
}

export function serve(overrides = {}) {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(ROOT, p);
      if (!file.startsWith(ROOT + path.sep) || /[\\/]\./.test(p)) throw 0;
      const body = overrides[p.slice(1)] ?? await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r({ url: `http://127.0.0.1:${server.address().port}/`, close: () => { server.closeAllConnections(); server.close(); } })));
}

export async function launch() {
  const exe = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => p && existsSync(p));
  if (!exe) throw new Error('Chrome not found. Set CHROME to its path.');
  const dir = await mkdtemp(path.join(tmpdir(), 'prerender-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let port;
  for (let i = 0; i < 100 && !port; i++) { await sleep(100); port = await readFile(path.join(dir, 'DevToolsActivePort'), 'utf8').then(t => t.split('\n')[0], () => 0); }
  if (!port) { proc.kill(); throw new Error('Chrome did not start'); }
  return {
    async page() {
      const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
      const ws = new WebSocket(t.webSocketDebuggerUrl);
      await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
      let id = 0; const wait = new Map(), events = [];
      ws.onmessage = e => { const m = JSON.parse(e.data); if (!m.id) return events.push(m); const w = wait.get(m.id); wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); };
      const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
      const run = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
      await send('Page.enable'); await send('Runtime.enable');
      return { send, run, events, size: (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 }), close: () => ws.close() };
    },
    async close() { const gone = new Promise(r => proc.once('exit', r)); proc.kill(); await gone; await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }).catch(() => {}); },
  };
}

// Runs in the headless browser.
function capture() {
  const root = document.getElementById('dc-root').cloneNode(true);
  root.querySelectorAll('script').forEach(e => e.remove());
  root.querySelectorAll('[data-dc-tpl]').forEach(e => e.removeAttribute('data-dc-tpl'));
  // Rules are read from the CSSOM because support.js adds hover styles with insertRule.
  const css = [...document.head.querySelectorAll('style')].filter(s => s.id !== 'tdc-css').map(s => [...s.sheet.cssRules].map(r => r.cssText).join('\n')).filter(c => c && !c.startsWith('x-dc')).join('\n').replaceAll('#dc-root', '#dc-prerender');
  const fonts = [...new Set([...document.head.querySelectorAll('link[rel="stylesheet"]')].map(l => l.outerHTML))].join('\n');
  return { html: root.innerHTML, css, fonts };
}

async function build(browser, rel) {
  const file = path.join(ROOT, rel), src = original(await readFile(file, 'utf8'));
  const m = /<x-dc(?:\s[^>]*)?>[\s\S]*<\/x-dc>/.exec(src);
  if (!m) throw new Error(`${rel}: no template found`);
  if (/<\/?script|<!--/i.test(m[0])) throw new Error(`${rel}: the template contains a script or comment, which can't be stored safely`);
  const site = await serve({ [rel]: src }), page = await browser.page();
  let snap;
  try {
    await page.size(1440, 900);
    await page.send('Page.navigate', { url: site.url + rel.replace(/index\.html$/, '') });
    let last = '', same = 0;
    for (let i = 0; i < 120 && same < 6; i++) {
      await sleep(250);
      const now = await page.run(`(()=>{const r=document.getElementById('dc-root');return r&&r.querySelector('header')&&r.querySelector('footer')&&r.querySelector('h1')&&!r.querySelector('.sc-placeholder,.sc-missing')?r.innerHTML:''})()`);
      same = now && now === last ? same + 1 : 0; last = now;
    }
    if (same < 6) throw new Error(`${rel}: page did not finish rendering in 30s`);
    snap = await page.run(`(${capture})()`);
  } finally { page.close(); site.close(); }
  if (snap.html.includes('{{')) throw new Error(`${rel}: unfilled placeholders in the result`);
  const head = `${HEAD[0]}${snap.fonts}
<style data-prerender>${snap.css}
x-dc{display:none!important}
html[data-prerendered] #dc-root{position:absolute;top:0;left:0;width:100%;height:0!important;overflow:hidden;visibility:hidden}
/* The snapshot has the desktop header. On narrow screens, hide what doesn't fit until the live header arrives. */
@media(max-width:1179px){#dc-prerender header nav+button{width:44px!important}#dc-prerender header nav+button span{display:none!important}}
@media(max-width:959px){#dc-prerender header nav,#dc-prerender header nav+button{display:none!important}#dc-prerender header div:has(>nav){min-height:68px!important}}</style>${HEAD[1]}`;
  const body = `${BODY[0]}<div id="dc-prerender">${snap.html}</div>
${SRC_OPEN}${m[0]}</script>
<script>(${handoff})()</script>${BODY[1]}`;
  const out = (src.slice(0, m.index) + body + src.slice(m.index + m[0].length)).replace('</head>', () => head + '</head>');
  if (original(out) !== src) throw new Error(`${rel}: the original could not be recovered from the result, nothing written`);
  await writeFile(file, out);
  console.log(`${rel}: ${(src.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), restore = args[0] === '--restore';
  const files = (restore ? args.slice(1) : args).map(f => f.replaceAll('\\', '/').replace(/^\.\//, ''));
  if (!files.length) { console.error('Usage: node prerender.mjs [--restore] index.html [more pages]'); process.exit(1); }
  if (restore) for (const f of files) await writeFile(path.join(ROOT, f), original(await readFile(path.join(ROOT, f), 'utf8')));
  else { const b = await launch(); try { for (const f of files) await build(b, f); } finally { await b.close(); } }
}
