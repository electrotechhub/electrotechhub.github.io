(() => {
 const $ = q => document.querySelector(q);
 const make = (tag, label) => Object.assign(document.createElement(tag), {textContent:label});
 const nav = $('header nav'), menu = make('button','Menu ☰');
 const extras=make('details','');
 extras.className='nav-more';
 const summary=make('summary','More');
 const sub=make('div','');
 extras.append(summary,sub);
 for(const a of [...nav.children]){
   if(['founder.html','contact.html','about.html','pcb.html'].includes(a.getAttribute('href').replace(/^\//,'')))sub.append(a);
 }
 nav.append(extras);
 const compact=matchMedia('(max-width:1019px)');
 function setNav(){extras.open=compact.matches}
 compact.addEventListener('change',setNav);setNav();

 document.addEventListener('click',e=>{if(!compact.matches&&!extras.contains(e.target))extras.open=false});
 document.addEventListener('keydown',e=>{if(!compact.matches&&e.key==='Escape'&&extras.open){extras.open=false;summary.focus()}});
 const brand=$('header .brand');
 if(brand)brand.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#235de1"/><path fill="white" d="M18 4 7 18h8l-1 10 11-15h-8z"/></svg> Electro <span>Tech Hub</span>';
 const trace=$('#trace');
 if(trace){
   const options=[...document.querySelectorAll('.scope button')];
   function draw(k){
     const points=[];
     for(let x=0;x<=420;x++){
       const t=x/210, s=Math.sin(2*Math.PI*t);
       const a=k===0?s:k===1?(t%1<.5?1:-1):2*Math.asin(s)/Math.PI;
       points.push((x?'L':'M')+x+' '+(86-60*a).toFixed(2));
     }
     trace.setAttribute('d',points.join(''));
     trace.ownerSVGElement.setAttribute('aria-label','Two periods of a '+options[k].textContent.toLowerCase()+' wave');
     options.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
   }
   options.forEach((b,i)=>b.onclick=()=>draw(i));draw(0);
 }

 nav.id='sections';
 menu.className='menu';
 menu.setAttribute('aria-controls',nav.id);
 function toggle(open){
   menu.setAttribute('aria-expanded',String(open));
   nav.classList.toggle('expanded',open);
   menu.textContent=open?'Close ×':'Menu ☰';
 }
 toggle(false);
 menu.onclick=()=>toggle(!nav.classList.contains('expanded'));
 nav.before(menu);
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape' && nav.classList.contains('expanded')){toggle(false);menu.focus()}
 });
 const clean = v=>v.toLowerCase().replace(/[’']/g,'').replace(/[-–/]+/g,' ').trim();
 const matches = (str,q)=>q.split(/\s+/).every(word=>clean(str).includes(word));
 if($('#finder')){
   const list=JSON.parse($('#catalog').textContent), field=$('#query'), box=$('#hits');
   $('#finder').hidden=false;
   field.oninput=()=>{
     const q=clean(field.value), results=q?list.filter(([type,name])=>matches(type+' '+name,q)):[];
     box.replaceChildren();
     $('#matches').textContent=!q?'':results.length?results.length+' matches':'No matches. Try a shorter keyword.';
     for(const [type,name,url] of results){
       const a=make('a',name); a.href=url; a.prepend(make('small',type));box.append(a);
     }
   };
   field.onkeydown=e=>{if(e.key==='Enter')box.firstChild?.click()};
   field.oninput();
   return;
 }
 if(!$('#study-count,#project-count,.tool'))return;
 const field=$('main input[type=search]'), filters=[...document.querySelectorAll('main select')];
 const count=$('#study-count,#project-count,#count'), reset=make('button','Clear filters');
 reset.className='reset';count.after(reset);
 const cards=[...document.querySelectorAll('.tool,[data-note],.project-card')];
 function filter(){
   const q=clean(field.value), [category,level]=filters.map(el=>el.value);
   let n=0;
   for(const card of cards){
     const group=card.dataset.category||card.closest('.category')?.dataset.category||card.parentElement.previousElementSibling.id;
     const content=card.dataset.search||card.dataset.note||card.textContent;
     card.hidden=!!((category && group!==category)||(level && !card.querySelector('small').textContent.includes(level.toUpperCase()))||!matches(content+' '+group,q));
     if(!card.hidden)n++;
   }
   for(const section of document.querySelectorAll('.category,.study-grid')){
     section.hidden=!section.querySelector('article:not([hidden])');
     if(section.matches('.study-grid'))section.previousElementSibling.hidden=section.hidden;
     else section.querySelector('h2 span').textContent=section.querySelectorAll('.tool:not([hidden])').length+' tools';
   }
   count.textContent=n?n+' of '+cards.length+' '+($('#subject')?'chapters':$('#level')?'projects':'calculators'):'No matches. Clear filters or try another keyword.';
 }
 reset.onclick=()=>{field.value='';filters.forEach(el=>el.value='');filter();field.focus()};
 field.addEventListener('input',filter);
 filters.forEach(el=>el.addEventListener('change',filter));
 document.querySelectorAll('.topic-links a').forEach(a=>a.addEventListener('click',()=>{field.value='';filters[0].value='';filter()}));
 window.addEventListener('pageshow',filter);
 filter();
})();
