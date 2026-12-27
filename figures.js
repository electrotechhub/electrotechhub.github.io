(()=>{
 const one=s=>document.querySelector(s);
 const photos=Array.from(document.querySelectorAll('.visual figure,.reference-photo,.hardware figure'));
 if(photos.length){
   const dialog=document.createElement('dialog');dialog.className='enlarge';
   dialog.innerHTML='<form method="dialog"><strong id="big-title"></strong><button>Close ×</button></form><div tabindex="0"></div>';
   dialog.setAttribute('aria-labelledby','big-title');document.body.append(dialog);
   for(const f of photos){
     const source=f.querySelector('svg,img');
     if(!source)continue;
     const name=source.getAttribute('aria-label')||source.alt;
     const b=document.createElement('button');b.type='button';b.textContent='⤢  Enlarge';
     b.setAttribute('aria-label','Enlarge '+name);
     b.onclick=()=>{
       dialog.querySelector('strong').textContent=name;
       const enlarged=source.cloneNode(true);
       enlarged.removeAttribute('loading');
       dialog.querySelector('div').replaceChildren(enlarged);dialog.showModal();
       dialog.querySelector('div').scrollLeft=0;
     };
     source.after(b);
   }
 }
 if(one('#photo-search')){
   const search=one('#photo-search'),cards=[...document.querySelectorAll('.hardware article')];
   search.oninput=()=>{
     const words=search.value.toLowerCase().trim().split(/\s+/);
     let count=0;
     for(const card of cards){
       const hay=(card.textContent+' '+card.querySelector('img').alt).toLowerCase();
       card.hidden=!words.every(w=>hay.includes(w));if(!card.hidden)count++;
     }
     one('#photo-count').textContent=count?count+' of '+cards.length+' photos':'No matches. Try LED or ESP32.';
   };
   search.oninput();
 }
})();
(()=>{
 const get=id=>document.getElementById(id);
 const trainer=get('identify');
 if(!trainer)return;
 const cards=[...document.querySelectorAll('.hardware article')];
 const mix=array=>{
   const copy=[...array];
   for(let j=copy.length-1;j>0;j--){
     const i=Math.floor(Math.random()*(j+1));
     [copy[i],copy[j]]=[copy[j],copy[i]];
   }
   return copy;
 };
 let deck=[],score=0,step=0;
 function draw(){
   const item=deck[step], name=item.querySelector('h2').textContent;
   get('round').textContent='Photo '+(step+1)+' of 5 · '+score+' correct';
   get('part-img').src=item.querySelector('img').src;
   get('source-link').href='project-photo-credits.html#photo-'+item.id.slice(5);
   get('options').replaceChildren();get('explain').textContent='';get('another').hidden=true;
   for(const option of mix([item,...mix(cards.filter(x=>x!==item)).slice(0,3)])){
     const b=document.createElement('button');b.type='button';b.textContent=option.querySelector('h2').textContent;
     b.onclick=()=>{
       const ok=option===item;if(ok)score++;
       for(const el of get('options').children){el.disabled=true;if(el.textContent===name)el.dataset.right='yes'}
       if(!ok)b.dataset.wrong='yes';
       get('explain').textContent=(ok?'Correct. ':'Answer · '+name+'. ')+item.querySelector('figcaption p').textContent;
       get('round').textContent=(step===4?'Final score · '+score+' / 5':'Photo '+(step+1)+' of 5 · '+score+' correct');
       get('another').textContent=step===4?'Try another round':'Next photo →';
       get('another').hidden=false;get('another').focus({preventScroll:true});
     };
     get('options').append(b);
   }
 }
 function start(){step=0;score=0;deck=mix(cards).slice(0,5);draw()}
 get('another').onclick=()=>{if(++step===5)start();else draw();trainer.scrollIntoView({block:'start'});get('options').firstChild.focus({preventScroll:true})};
 trainer.ontoggle=()=>{if(trainer.open&&!deck.length)start()};
 if(location.hash==='#identify'){trainer.open=true;start()}
})();
