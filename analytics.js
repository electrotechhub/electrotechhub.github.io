/* Optional first-party analytics preference; Google tag is loaded only after consent. */
(function () {
  'use strict';
  if (window.ethAnalyticsInitialized) return;
  window.ethAnalyticsInitialized = true;
  const id = 'G-0EH71N4S65';
  const key = 'eth-analytics-consent';
  const disabledKey = 'ga-disable-' + id;
  let choice = null, started = false, panel, settings;
  try { choice = localStorage.getItem(key); } catch (_) {}
  window[disabledKey] = choice !== 'allow';
  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function start() {
    if (started || choice !== 'allow') return;
    started = true;
    window[disabledKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const gtag = window.gtag;
    const denied = {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
    gtag('consent', 'default', denied);
    gtag('consent', 'update', Object.assign({}, denied, {analytics_storage:'granted'}));
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location:location.origin + location.pathname,
      page_referrer:document.referrer ? document.referrer.split(/[?#]/)[0] : ''});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').map(s=>s.trim().split('=')[0]).filter(n=>/^_ga(?:_|$)/.test(n)).forEach(n=>{
      document.cookie = n+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = n+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; Secure; SameSite=Lax';
    });
  }
  function close() { if (panel) panel.remove(); panel = null; }
  function decline() {
    save('deny');
    window[disabledKey] = true;
    clearAnalyticsCookies();
    close();
    if (started) location.reload();
  }
  function makeButton(label, onClick) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.addEventListener('click', onClick);
    b.style.cssText = 'font:inherit;color:#e9f3ff;background:#17344b;border:1px solid #7693a8;border-radius:8px;padding:9px 14px;cursor:pointer;';
    return b;
  }
  function open() {
    if (panel) return;
    panel = document.createElement('section');
    panel.setAttribute('role','region'); panel.setAttribute('aria-label','Analytics preferences');
    panel.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;max-width:560px;margin:0 auto;z-index:9999;background:#102438;color:#f1f7ff;border:1px solid #53738c;border-radius:12px;padding:16px;box-shadow:0 6px 28px #0006;font:14px/1.5 system-ui,sans-serif;box-sizing:border-box;max-height:70vh;overflow:auto;';
    const h = document.createElement('strong'); h.textContent='Optional website analytics'; panel.appendChild(h);
    const p = document.createElement('p'); p.textContent='We use Google Analytics to understand how visitors use our learning resources. Analytics cookies are optional. You can decline and use every website feature. '; p.style.margin='8px 0 12px';
    const link=document.createElement('a');link.href='/privacy.html';link.textContent='Privacy policy';link.style.color='#8eead7';p.appendChild(link);panel.appendChild(p);
    const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:8px;';
    actions.appendChild(makeButton('Accept analytics',()=>{save('allow');close();start();}));
    actions.appendChild(makeButton('Decline analytics',decline));
    if(choice==='allow'||choice==='deny') actions.appendChild(makeButton('Close',close));
    panel.appendChild(actions);document.body.appendChild(panel);
  }
  function install() {
    if (!document.body) return;
    settings = document.createElement('button');settings.type='button';settings.textContent='Analytics preferences';settings.addEventListener('click',open);
    settings.style.cssText='font:inherit;font-size:0.85rem;color:inherit;background:transparent;border:1px solid currentColor;border-radius:6px;padding:5px 9px;margin:8px;cursor:pointer;';
    const footer=document.querySelector('footer .wrap')||document.querySelector('footer')||document.body;
    footer.appendChild(settings);
    if(choice==='allow') start(); else if(choice!=='deny') open();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
