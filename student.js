(() => {
 const $=s=>document.querySelector(s);
 const key='eth-study-v1';
 const path=location.pathname.split('/').pop()||'index.html';
 const make=(tag,label,cls='')=>Object.assign(document.createElement(tag),{textContent:label,className:cls});
 const link=(to,label)=>Object.assign(make('a',label),{href:to});
 const button=(label,click)=>Object.assign(make('button',label,'eth-action'),{type:'button',onclick:click});
 let data={};
 function read(){
   try{data=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
   for(const k of ['saved','recent','done','scores'])if(!Array.isArray(data[k]))data[k]=[];
 }
 read();
 function save(){
   try{localStorage.setItem(key,JSON.stringify(data))}
   catch{if(!$('#eth-warning')){const warning=make('p','Storage unavailable. Changes will only last on this page.');warning.id='eth-warning';$('main').prepend(warning)}}
 }
 const nav=$('header nav');
 if(nav&&!nav.querySelector('[href="dashboard.html"]'))nav.prepend(link('dashboard.html','My dashboard'));
 const bar=()=>make('div','','eth-row');
 const heading=$('main h1');
 const chapter=window.ETH_CHAPTERS?.find(x=>x[0]===path);
 const calc=$('#calculator')||path==='ohms-law.html';
 const project=path.startsWith('project-')&&path!=='project-photo-credits.html';
 if(heading&&(chapter||calc||project)){
   const actions=bar(), item={path,name:heading.textContent.trim(),type:chapter?'Note':calc?'Calculator':'Project'};
   const has=k=>data[k].some(x=>x.path===path);
   const except=k=>data[k].filter(x=>x.path!==path);
   if(chapter){data.recent=[item,...except('recent')].slice(0,8);save()}
   function control(k,on,off){
     const b=button('',()=>{read();data[k]=has(k)?except(k):[item,...data[k]];save();refresh()});
     function refresh(){b.textContent=has(k)?on:off;b.setAttribute('aria-pressed',has(k))}
     refresh();actions.append(b);
     window.addEventListener('pageshow',()=>{read();refresh()});
   }
   control('saved','★ Saved','☆ Save');
   if(chapter)control('done','✓ Completed','Mark complete');
   actions.append(link('dashboard.html','My dashboard →'));
   heading.after(actions);
   if(chapter){
     const note=make('details','','eth-note');
     const label=make('summary','हिन्दी में दोहराएँ · Quick revision');
     const para=make('p',chapter[2]);para.lang='hi';note.append(label,para);actions.after(note);
     note.open=location.hash==='#hindi'||data.hindi===true;
     note.ontoggle=()=>{read();data.hindi=note.open;save()};
     const next=window.ETH_CHAPTERS[window.ETH_CHAPTERS.indexOf(chapter)+1];
     if(next)$('main').append(link(next[0],'Next chapter · '+next[1]+' →'));
   }
 }
 document.querySelectorAll('.copy-code').forEach((b,i)=>{
   const code=b.nextElementSibling?.querySelector('code');
   if(!code)return;
   const dl=button('Download .ino',()=>{
     const url=URL.createObjectURL(new Blob([code.textContent],{type:'text/plain;charset=utf-8'}));
     const a=link(url,'Arduino sketch');a.download=path.slice(0,-5).replaceAll('-','_')+(i?'_'+i:'')+'.ino';
     document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
   });
   b.before(dl);
 });
 if($('#eth-dash')){
   function render(){
     read();
     const chapters=window.ETH_CHAPTERS;
     const done=new Set(data.done.map(x=>x.path));
     $('#completed').textContent=chapters.filter(x=>done.has(x[0])).length;
     $('#savedTotal').textContent=data.saved.length;
     $('#lastScore').textContent=data.scores.length?data.scores[0].score:'—';
     const start=data.recent.find(x=>!done.has(x.path));
     const next=chapters.find(x=>!done.has(x[0]));
     const go=$('#resume');
     go.textContent=start?'Continue · '+start.name:next?'Start · '+next[1]:'Review all chapters';
     go.href=start?.path||next?.[0]||'learn.html';
     const courses=$('#courses');courses.replaceChildren();
     let i=0;
     for(const [subject,n,id] of [['Digital electronics',13,'digital'],['Analog electronics',15,'analog'],['Embedded systems',12,'microcontrollers'],['Communication',18,'communication'],['Optical fiber',21,'optical']]){
       const part=chapters.slice(i,i+n);i+=n;
       const val=part.filter(x=>done.has(x[0])).length;
       const group=make('details',''),summary=make('summary',subject+' · '+val+' / '+n);
       const meter=Object.assign(make('progress',''),{max:n,value:val});meter.setAttribute('aria-label',subject);
       group.append(summary);
       for(const [url,name] of part){const row=bar();row.append(link(url,(done.has(url)?'✓ ':'')+name),link(url+'#hindi','हिन्दी'));group.append(row)}
       courses.append(group,meter);
     }
     for(const [k,hint] of [['saved','Use ☆ Save on a calculator, project or chapter.'],['recent','Open a study chapter to keep your place here.'],['scores','Finish a quiz to see your results.']]){
       const box=$('#'+k);box.replaceChildren();
       if(!data[k].length)box.append(make('p',hint));
       for(const x of data[k]){
         const row=bar();
         if(k==='scores')row.append(make('strong',x.score),make('span',x.subject+' · '+x.mode+' · '+new Date(x.date).toLocaleDateString('en-IN')));
         else if(/^[a-z0-9-]+\.html$/.test(x.path)){
           row.append(link(x.path,x.name));
           if(k==='saved')row.append(button('Remove',()=>{read();data.saved=data.saved.filter(y=>y.path!==x.path);save();render()}));
         }
         box.append(row);
       }
     }
   }
   $('#erase').onclick=()=>{if(confirm('Delete saved items, recent chapters, progress and test history from this browser?')){data={};save();render()}};
   window.addEventListener('pageshow',render);window.addEventListener('storage',render);render();
 }
 if($('#eth-hindi')){
   const labels=['Digital electronics','Analog electronics','Embedded systems','Communication','Optical fiber'];
   const filter=$('#rev-topic'), search=$('#rev-search');
   labels.forEach(s=>filter.add(new Option(s,s)));
   const list=$('#rev-list');
   function draw(){
     let count=0;
     const q=search.value.trim().toLowerCase();
     for(const article of list.children){
       article.hidden=!!((filter.value&&filter.value!==article.querySelector('small').textContent)||!article.textContent.toLowerCase().includes(q));
       if(!article.hidden)count++;
     }
     $('#rev-count').textContent=count+' of 79 notes';
   }
   filter.onchange=search.oninput=draw;draw();
 }
 if('serviceWorker' in navigator&&location.protocol!=='file:'){
   navigator.serviceWorker.register('/study-worker.js').catch(()=>{if($('#offline-status'))$('#offline-status').textContent='Offline mode unavailable.'});
   navigator.serviceWorker.ready.then(()=>{if($('#offline-status'))$('#offline-status').textContent='Available offline · Dashboard, Hindi notes, circuit lab and quiz.'});
 }
 const install=$('#install-app');
 if(install){
   function offer(){install.hidden=false;install.onclick=async()=>{await window.ethPrompt.prompt();window.ethPrompt=null;install.hidden=true}}
   if(window.ethPrompt)offer();
   window.addEventListener('beforeinstallprompt',offer);
 }
})();
