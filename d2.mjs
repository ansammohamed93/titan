import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:4});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,800));
const el=await p.$('.header__mark');
await el.screenshot({path:'/tmp/mk1.png'});
// now paint a red box behind it to see the full box and what the path fills
await p.evaluate(()=>{const m=document.querySelector('.header__mark'); m.style.background='red'; m.style.fill='lime';});
await new Promise(r=>setTimeout(r,300));
await el.screenshot({path:'/tmp/mk2.png'});
console.log(await p.evaluate(()=>{const m=document.querySelector('.header__mark');const cs=getComputedStyle(m);const path=m.querySelector('path');const pb=path.getBBox();return {fill:cs.fill, w:cs.width,h:cs.height, bbox:[pb.x,pb.y,pb.width,pb.height], viewBox:m.getAttribute('viewBox'), d:path.getAttribute('d')};}));
await b.close();
