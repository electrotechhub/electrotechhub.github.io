const version='eth-study-20261227-4';
const files=['','index.html','founder.css','founder.jpg','field-guide.html','project-photo-credits.html','project-v1.css','assets/project-photos/bjt.webp','assets/project-photos/breadboard.webp','assets/project-photos/buzzer.webp','assets/project-photos/dht.webp','assets/project-photos/driver.webp','assets/project-photos/electronics.webp','assets/project-photos/esp32.webp','assets/project-photos/fan.webp','assets/project-photos/float.webp','assets/project-photos/ldr.webp','assets/project-photos/leds.webp','assets/project-photos/ledseries.webp','assets/project-photos/lm35real.webp','assets/project-photos/logic.webp','assets/project-photos/mosfet.webp','assets/project-photos/ntc.webp','assets/project-photos/pirreal.webp','assets/project-photos/pot10k.webp','assets/project-photos/reed.webp','assets/project-photos/rgb.webp','assets/project-photos/schottky.webp','assets/project-photos/segment.webp','assets/project-photos/servo.webp','assets/project-photos/tactile.webp','assets/project-photos/timer.webp','assets/project-photos/ultrasonic.webp','assets/project-photos/uno.webp','assets/project-photos/zener.webp','hindi-notes.html','circuit-lab.html','quiz.html','figures.css','figures.js','hub26.css','hub26.js','assets/style.css','theme.js','theme.css','student.js','chapters.js','quiz-app.js','quiz-bank.js','quiz.css','lab.js','favicon.svg','manifest.webmanifest','app192.png','app512.png'].map(f=>'/'+f);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('eth-study-')&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 const item=files.includes(url.pathname);
 if(!item&&e.request.mode!=='navigate')return;
 e.respondWith((async()=>{
   try{return await fetch(e.request)}
   catch{
     const cache=await caches.open(version);
     if(item){const hit=await cache.match(url.pathname);if(hit)return hit}
     return new Response('<!doctype html><meta name="viewport" content="width=device-width"><h1>Offline</h1><p>This page needs a connection.</p><a href="/">Open offline study tools</a>',{headers:{'Content-Type':'text/html; charset=utf-8'},status:503});
   }
 })());
});
