(()=>{
 const el=id=>document.getElementById(id),num=id=>Number(el(id).value);
 const set=(id,v)=>el(id).textContent=v;
 function calculate(){
   const v=num('volts'),a=num('rOne'),b=num('rTwo'),i=v/(a+b),out=(i*b).toFixed(2);
   set('supply',v+' V');set('topR','R1 · '+a+' kΩ');set('bottomR','R2 · '+b+' kΩ');
   set('tap',out+' V');set('voltage',out+' V  ·  '+i.toFixed(2)+' mA');
   set('math','Vout = Vin × R2 / (R1 + R2) = '+v+' × '+b+' / ('+a+' + '+b+') V');
 }
 for(const id of ['volts','rOne','rTwo'])el(id).oninput=calculate;
 calculate();
 let a=0,b=0;
 function update(){
   const name=el('gate').value;
   const y={AND:a&b,OR:a|b,XOR:a^b,NAND:1-(a&b),NOR:1-(a|b),XNOR:1-(a^b)}[name];
   for(const [letter,bit] of [['A',a],['B',b]]){
     set('bit'+letter,letter+' = '+bit);el('bit'+letter).setAttribute('aria-pressed',!!bit);
     set(letter.toLowerCase()+'Label',letter+' '+bit);
   }
   set('symbol',name);set('logic',a+' '+name+' '+b+' = '+y);set('yLabel','Y = '+y);
   el('lamp').setAttribute('fill',y?'#ffca54':'#22384b');
 }
 el('bitA').onclick=()=>{a^=1;update()};el('bitB').onclick=()=>{b^=1;update()};el('gate').onchange=update;update();
})();
