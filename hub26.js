(() => {
 const $ = q => document.querySelector(q);
 const make = (tag, label) => Object.assign(document.createElement(tag), {textContent:label});
 const nav = $('header nav'), menu = make('button','Menu ☰');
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
 if(!$('#study-count,#project-count,#count'))return;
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
