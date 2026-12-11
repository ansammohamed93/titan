import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:4});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,600));
const el=await p.$('.header__mark');
console.log(await p.evaluate(()=>{const m=document.querySelector('.header__mark');const cs=getComputedStyle(m);return {clip:cs.clipPath,w:cs.width,h:cs.height,bg:cs.backgroundColor, transform:cs.transform};}));
await el.screenshot({path:'/tmp/mark4x.png'});
await b.close();
