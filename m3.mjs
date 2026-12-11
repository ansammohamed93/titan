import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,700));
const o=await p.evaluate(()=>{
  const R=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),r:Math.round(r.right)};};
  const mark=document.querySelector('.header__mark'), brand=document.querySelector('.header__brand'), name=document.querySelector('.header__name strong'), inr=document.querySelector('.header__in');
  const cs=getComputedStyle(mark);
  const bspans=[...document.querySelectorAll('.header__burger span')].map(s=>R(s));
  return {mark:R(mark), markW:cs.width, markFlex:cs.flex, brand:R(brand), name:R(name), inner:R(inr), bspans, sw:document.documentElement.scrollWidth};
});
console.log(JSON.stringify(o,null,1));
await b.close();
