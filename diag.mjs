import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,800));
const out=await p.evaluate(()=>{
  const m=document.querySelector('.header__mark').getBoundingClientRect();
  const pts=[[m.x+m.width/2, m.y+2],[m.x+2, m.y+2],[m.x+m.width/2, m.y+m.height-2]];
  const desc=el=>{ if(!el) return 'none'; const cs=getComputedStyle(el); return `${el.tagName}.${el.className||''} bg=${cs.backgroundColor} bb=${cs.borderBottomWidth} pos=${cs.position} z=${cs.zIndex} rect=${Math.round(el.getBoundingClientRect().top)}..${Math.round(el.getBoundingClientRect().bottom)}`; };
  return {mark:[Math.round(m.x),Math.round(m.y),Math.round(m.width),Math.round(m.height)],
    points: pts.map(([x,y])=>[Math.round(x),Math.round(y),desc(document.elementFromPoint(x,y))]),
    headerH: getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
    headerRect: (()=>{const h=document.querySelector('.header').getBoundingClientRect();return [Math.round(h.top),Math.round(h.bottom)];})(),
    stack: (()=>{const el=document.querySelector('.header__mark');const arr=[];let n=el;while(n&&n!==document.body){const cs=getComputedStyle(n);arr.push(`${n.tagName}.${n.className||''} bg=${cs.backgroundColor} ov=${cs.overflow}`);n=n.parentElement;}return arr;})()};
});
console.log(JSON.stringify(out,null,1));
await b.close();
