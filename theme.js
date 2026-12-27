/* Shared theme preference; works without cookies or external services. */
(function(){if(typeof document==='undefined')return;const root=document.documentElement,key='eth-theme';let saved=null;try{saved=localStorage.getItem(key)}catch(_){}let theme=saved==='light'||saved==='dark'?saved:'dark';root.dataset.theme=theme;function install(){if(!document.querySelector('.theme-toggle')){const top=document.querySelector('header .top')||document.querySelector('header');if(top){const b=document.createElement('button');b.className='theme-toggle';b.type='button';function refresh(){b.textContent=theme==='dark'?'☀ Day mode':'☾ Night mode';b.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');b.setAttribute('aria-pressed',String(theme==='light'));}refresh();b.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';root.dataset.theme=theme;try{localStorage.setItem(key,theme)}catch(_){}refresh();});top.appendChild(b);}}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();})();

/* Load shared optional analytics preferences. */
(function(){if(typeof document==='undefined'||document.getElementById('eth-analytics-loader'))return;const s=document.createElement('script');s.id='eth-analytics-loader';s.src='/analytics.js';s.async=true;document.head.appendChild(s);})();

/* Site-wide policy links, preserving existing footer and analytics controls. */
(function(){
  if(typeof document==='undefined')return;
  function addPolicyLinks(){
    const foot=document.querySelector('footer .wrap')||document.querySelector('footer');
    if(!foot)return;
    [['/terms.html','Terms & Conditions'],['/disclaimer.html','Disclaimer']].forEach(function(item){
      const exists=Array.from(foot.querySelectorAll('a[href]')).some(function(a){try{return new URL(a.href,document.baseURI).pathname===item[0];}catch(_){return false;}});
      if(exists)return;
      foot.appendChild(document.createTextNode(' · '));
      const a=document.createElement('a');a.href=item[0];a.textContent=item[1];foot.appendChild(a);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPolicyLinks,{once:true});else addPolicyLinks();
})();

/* Shared professional profile link; preserves static links and avoids duplicates. */
(function(){
  if(typeof document==='undefined')return;
  function addLinkedIn(){
    const foot=document.querySelector('footer .wrap')||document.querySelector('footer');
    if(!foot)return;
    const url="https://www.linkedin.com/in/abhishek-chaurasiya-7b4b073a4/";
    if(Array.from(foot.querySelectorAll('a[href]')).some(a=>a.href===url))return;
    const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Founder on LinkedIn ↗';
    foot.appendChild(document.createTextNode(' · '));foot.appendChild(a);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addLinkedIn,{once:true});else addLinkedIn();
})();


;(()=>{
 if(typeof document==='undefined'||document.getElementById('eth-student'))return;
 window.addEventListener('beforeinstallprompt',event=>{window.ethPrompt=event});
 const load=(name,id)=>{const script=document.createElement('script');script.src='/'+name;script.async=false;script.id=id;document.head.append(script)};
 if(/\/(study-|analog-|mcu-|comm-|optical-|dashboard\.html)/.test(location.pathname))load('chapters.js','eth-notes');
 function ready(){load('student.js','eth-student')}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
