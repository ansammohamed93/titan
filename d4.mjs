import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,800));
const el=await p.$('.header__mark'); await el.screenshot({path:'/tmp/mk3.png'});
const navRect=await p.evaluate(()=>{const n=document.querySelector('.header__nav').getBoundingClientRect();return [Math.round(n.top),Math.round(n.bottom)];});
await p.screenshot({path:'/tmp/mk3-page.png'});
// open the menu
await p.click('.header__burger'); await new Promise(r=>setTimeout(r,600));
const openRect=await p.evaluate(()=>{const n=document.querySelector('.header__nav').getBoundingClientRect();return [Math.round(n.top),Math.round(n.bottom)];});
await p.screenshot({path:'/tmp/mk3-open.png'});
console.log(JSON.stringify({closed:navRect,open:openRect}));
await b.close();
