import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,800));
const out=await p.evaluate(()=>{
  const st=document.createElement('style'); st.textContent='*{pointer-events:auto !important}'; document.head.appendChild(st);
  const m=document.querySelector('.header__mark').getBoundingClientRect();
  const x=m.x+m.width/2, y=m.y+3;
  const els=document.elementsFromPoint(x,y).slice(0,8).map(el=>{const cs=getComputedStyle(el);const r=el.getBoundingClientRect();return `${el.tagName}.${el.className||''} bg=${cs.backgroundColor} op=${cs.opacity} pe=${cs.pointerEvents} rect=${Math.round(r.top)}..${Math.round(r.bottom)} z=${cs.zIndex} pos=${cs.position}`;});
  return {x:Math.round(x),y:Math.round(y),els};
});
console.log(JSON.stringify(out,null,1));
await b.close();
