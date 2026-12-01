// Drive headless Chrome over CDP: test filter, sort, compare tray and details on a tools page.
import { spawn } from 'child_process';
const [, , url, prof, shot] = process.argv;
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--remote-debugging-port=9333', `--user-data-dir=${prof}`, '--disk-cache-size=1', '--window-size=1440,1000', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
try {
  let list; for (let i = 0; i < 40; i++) { try { list = await (await fetch('http://127.0.0.1:9333/json/list')).json(); if (list.find(t => t.type === 'page')) break; } catch { } await sleep(250); }
  ws = new WebSocket(list.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)({ result: d.result }); pending.delete(d.id); } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url }); await sleep(7000);
  const rows = `[...document.querySelectorAll('input[type=checkbox][aria-label^="Compare "]')].map(c=>{const r=c.closest('div');return c.getAttribute('aria-label').slice(8)+':'+getComputedStyle(r).order}).sort((a,b)=>+a.split(':').pop()-+b.split(':').pop()).map(x=>x.split(':')[0]).join(', ')`;
  const out = {};
  out.title = await ev('document.title');
  out.initialRows = await ev(rows);
  out.consoleErrors = await ev('(window.__errs||[]).length');
  await ev(`[...document.querySelectorAll('#compare button')].find(b=>b.textContent.trim()==='Free tier').click()`); await sleep(400);
  out.freeTier = await ev(rows);
  await ev(`[...document.querySelectorAll('#compare button')].find(b=>b.textContent.trim()==='Self-hosted option').click()`); await sleep(400);
  out.selfHosted = await ev(rows);
  await ev(`[...document.querySelectorAll('#compare button')].find(b=>b.textContent.trim()==='Business plan with SSO').click()`); await sleep(400);
  out.sso = await ev(rows);
  await ev(`[...document.querySelectorAll('#compare button')].find(b=>b.textContent.trim()==='All').click()`); await sleep(400);
  await ev(`(()=>{const s=document.querySelector('#compare select');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,'price');s.dispatchEvent(new Event('change',{bubbles:true}))})()`); await sleep(400);
  out.byPrice = await ev(rows);
  await ev(`(()=>{const s=document.querySelector('#compare select');const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(s,'rating');s.dispatchEvent(new Event('change',{bubbles:true}))})()`); await sleep(400);
  out.byScore = await ev(rows);
  await ev(`document.querySelector('input[aria-label="Compare Claude"]').click()`); await sleep(300);
  await ev(`document.querySelector('input[aria-label="Compare Cursor"]').click()`); await sleep(300);
  out.tray = await ev(`[...document.querySelectorAll('button')].find(b=>/Compare side by side|Pick one more/.test(b.textContent))?.parentElement.innerText.replace(/\\s+/g,' ')`);
  await ev(`[...document.querySelectorAll('button')].find(b=>/Compare side by side/.test(b.textContent)).click()`); await sleep(500);
  out.modal = await ev(`[...document.querySelectorAll('span')].find(s=>s.textContent==='// SIDE BY SIDE')?.closest('div[style*="max-width"]')?.innerText.replace(/\\s+/g,' ').slice(0,400)`);
  await ev(`[...document.querySelectorAll('button[aria-label=Close]')][0].click()`); await sleep(300);
  out.detailsOpen = await ev(`[...document.querySelectorAll('details.tl-det')].map(d=>d.open?1:0).join('')`);
  await ev(`document.querySelector('#tool-gemini details summary').click()`); await sleep(300);
  out.geminiOpened = await ev(`document.querySelector('#tool-gemini details').open + ' / label: ' + [...document.querySelectorAll('#tool-gemini summary span')].filter(s=>getComputedStyle(s).display!=='none').map(s=>s.textContent).join('|')`);
  out.faqSigns = await ev(`[...document.querySelectorAll('details.tl-faq .tl-sign')].map(s=>getComputedStyle(s,'::before').content).join(' ')`);
  out.h1 = await ev(`document.querySelector('h1')?.innerText`);
  out.breadcrumb = await ev(`document.querySelector('nav[aria-label], [aria-current=page]')?.closest('div')?.innerText.replace(/\\s+/g,' ').slice(0,120)`);
  if (shot) {
    await ev(`document.querySelector('[aria-label="Close"]')?.click(); window.scrollTo(0,0)`);
    const { result } = await send('Page.captureScreenshot', { format: 'png' });
    (await import('fs')).writeFileSync(shot, Buffer.from(result.data, 'base64'));
  }
  console.log(JSON.stringify(out, null, 1));
} finally { try { ws?.close(); } catch { } chrome.kill(); }
