// Cookie consent banner. Loaded by Site Footer, so it appears on every page with the footer.
// The site has no optional services yet. To add one (analytics, ads, embeds):
//   1. Load it only through window.tdeConsent.onAccept(() => { /* add the script here */ });
//   2. Raise VERSION, so everyone is asked again about the new service.
//   3. Update TEXT below, /cookie-policy/ and /privacy-policy/ to name it.
(() => {
  if (window.tdeConsent) return;
  const KEY = 'tde-consent';
  const VERSION = 1;
  const MAX_AGE = 365 * 24 * 60 * 60 * 1000; // ask again after a year
  const TEXT = 'We don’t use analytics or advertising cookies today. If we add any, they run only if you accept, and we will ask you again first. We save your choice in this browser.';

  const gpc = navigator.globalPrivacyControl === true;
  let memory = null, ran = false, opener = null, box = null;
  const waiting = [];

  const read = () => {
    let c = memory;
    try { c = JSON.parse(localStorage.getItem(KEY)) || c; } catch (e) {}
    return c && c.v === VERSION && Date.now() - c.t < MAX_AGE ? c : null;
  };
  const accepted = () => { const c = read(); return !!(c && c.optional); };
  const run = () => { while (waiting.length) { ran = true; waiting.shift()(); } };

  const close = () => {
    if (box) box.remove();
    box = null;
    if (opener && opener.isConnected) opener.focus();
    opener = null;
  };
  const choose = optional => {
    memory = { v: VERSION, optional, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) {}
    close();
    if (optional) run();
    else if (ran) location.reload(); // stop services that are already running
  };

  const CSS = `
.tdc{position:fixed;left:16px;right:16px;bottom:16px;z-index:45;max-width:560px;margin:0 auto 0 0;padding:20px;background:#fff;color:#121212;border:1px solid #D3D2CD;border-radius:16px;box-shadow:0 16px 48px rgba(18,18,18,.18);font-family:'BDO Grotesk','Manrope',sans-serif;font-size:15px;line-height:23px;box-sizing:border-box;max-height:calc(100vh - 32px);overflow:auto}
.tdc strong{display:block;font-size:17px;line-height:24px;font-weight:600}
.tdc p{margin:6px 0 0;color:#33322f}
.tdc a{color:#121212;text-underline-offset:3px}
.tdc div{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.tdc button{flex:1 1 150px;min-height:44px;padding:0 18px;border:1px solid #121212;border-radius:999px;background:#fff;color:#121212;font:inherit;font-weight:600;cursor:pointer}
.tdc button:hover{background:#121212;color:#fff}
.tdc button:focus-visible,.tdc a:focus-visible{outline:2px solid #336EF6;outline-offset:2px}
@media print{.tdc{display:none}}`;

  const open = from => {
    if (box) return;
    opener = from || null;
    if (!document.getElementById('tdc-css')) {
      const st = document.createElement('style');
      st.id = 'tdc-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    box = document.createElement('section');
    box.className = 'tdc';
    box.setAttribute('aria-label', 'Cookie choices');
    box.innerHTML = `<strong>Your cookie choices</strong><p>${TEXT} <a href="/cookie-policy/">Cookie policy</a></p><div><button type="button" data-c="0">Reject optional</button><button type="button" data-c="1">Accept optional</button></div>`;
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) choose(b.dataset.c === '1'); });
    document.body.prepend(box);
    if (from) box.querySelector('button').focus();
  };

  window.tdeConsent = {
    accepted,
    open,
    onAccept: fn => { waiting.push(fn); if (accepted()) run(); },
  };

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (a) { e.preventDefault(); open(a); }
  });

  // A Global Privacy Control signal counts as a rejection, so there is nothing to ask.
  if (!read() && !gpc) {
    if (document.body) open();
    else document.addEventListener('DOMContentLoaded', () => open());
  }
})();
