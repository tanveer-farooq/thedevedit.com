// Captures a 1280x800 WebP screenshot of each tool's public landing page for a tools article and writes
// <article folder>/images.json for build-tools-page.mjs. Pages that block headless browsers are skipped (no
// workarounds); the build then shows no image for that tool. Check every capture by eye for excluded vendors.
// Usage: node capture-images.mjs <slug> [--only id1,id2] [--url id=https://...]
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TEAM = path.dirname(HERE), ROOT = path.dirname(TEAM);
const args = process.argv.slice(2); const slug = args[0];
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',').filter(Boolean) : [];
const overrides = Object.fromEntries(args.flatMap((a, i) => a === '--url' ? [args[i + 1].split(/=(.*)/s).slice(0, 2)] : []));
// --h id=500 crops a capture to the top 500px (for example to keep an excluded vendor's logo out of frame).
const heights = Object.fromEntries(args.flatMap((a, i) => a === '--h' ? [args[i + 1].split('=')] : []));
const dir = path.join(TEAM, 'articles', slug);
const d = (await import(pathToFileURL(path.join(dir, 'page-content.mjs')).href)).default;
const outDir = path.join(ROOT, 'images', slug); fs.mkdirSync(outDir, { recursive: true });
const manPath = path.join(dir, 'images.json');
const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : {};
const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
// Landing page: the Visit URL, minus pricing paths (those go to the product's landing page instead).
const landing = t => overrides[t.id] || (/\/pricing\b|\/plans\b/i.test(new URL(t.site).pathname) ? new URL(t.site).origin + '/' : t.site);

const prof = path.join(process.env.TEMP || '/tmp', 'tde-capture-prof');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--remote-debugging-port=9341', `--user-data-dir=${prof}`, '--window-size=1280,800', '--hide-scrollbars', '--lang=en-US', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms)); let ws, id = 0; const P = new Map();
const send = (m, p = {}) => new Promise(r => { const i = ++id; P.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
try {
  let l; for (let i = 0; i < 40; i++) { try { l = await (await fetch('http://127.0.0.1:9341/json/list')).json(); if (l.find(t => t.type === 'page')) break; } catch { } await sleep(250); }
  ws = new WebSocket(l.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const x = JSON.parse(m.data); if (x.id && P.has(x.id)) { P.get(x.id)(x.result || { error: x.error }); P.delete(x.id); } };
  await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  for (const t of d.tools) {
    if (only.length && !only.includes(t.id)) continue;
    const url = landing(t);
    await send('Page.navigate', { url }); await sleep(6500);
    const r = await send('Runtime.evaluate', { expression: 'JSON.stringify({u: location.href, t: document.title, n: document.body ? document.body.innerText.length : 0})', returnByValue: true });
    const info = JSON.parse(r.result?.value || '{}');
    if (!info.n || /^chrome-error:/.test(info.u || '') || /just a moment|access denied|attention required|verify you are human|page not found|404/i.test(info.t || '')) { delete man[t.id]; console.log(`SKIP ${t.id}: blocked or empty (${info.t || 'no title'})`); continue; }
    // Close a cookie banner the normal way (prefer reject / decline), so it doesn't cover the page.
    await send('Runtime.evaluate', { expression: `(() => { const b = [...document.querySelectorAll('button,a[role=button]')]; const pick = re => b.find(x => re.test((x.innerText || '').trim())); const x = pick(/^(reject all( cookies)?|reject|decline optional|decline( all)?|necessary only|only necessary)$/i) || pick(/^(got it|ok|accept all( cookies)?|accept)$/i); if (x) x.click(); })()` });
    await sleep(1200);
    const H = +(heights[t.id] || 800);
    const shot = await send('Page.captureScreenshot', { format: 'webp', quality: 72, clip: { x: 0, y: 0, width: 1280, height: H, scale: 1 } });
    if (!shot.data) { console.log(`SKIP ${t.id}: no image`); continue; }
    const file = path.join(outDir, t.id + '.webp'); fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
    const host = new URL(info.u).hostname.replace(/^www\./, ''), isHome = /^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(new URL(info.u).pathname);
    man[t.id] = { type: 'screenshot', src: `/images/${slug}/${t.id}.webp`, alt: `${t.name} ${isHome ? 'homepage' : 'product page'}`, caption: `${t.name} ${isHome ? 'homepage' : 'page'} on ${host}, captured ${today}`, w: 1280, h: H, page: info.u };
    console.log(`ok ${t.id} ${Math.round(fs.statSync(file).size / 1024)} KB ${info.u}`);
  }
  fs.writeFileSync(manPath, JSON.stringify(man, null, 1));
} finally { try { ws?.close(); } catch { } chrome.kill(); }
