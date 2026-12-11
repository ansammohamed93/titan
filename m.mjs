import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,900));
const out=await p.evaluate(()=>{
  const h=document.querySelector('.hero__title');
  const cs=getComputedStyle(h);
  const probe=document.createElement('span');
  probe.textContent='قوة بتتبني';
  probe.style.cssText=`position:absolute;visibility:hidden;white-space:nowrap;font-family:${cs.fontFamily};font-size:${cs.fontSize};font-weight:${cs.fontWeight};letter-spacing:${cs.letterSpacing};word-spacing:${cs.wordSpacing}`;
  document.body.appendChild(probe);
  const probeW=probe.getBoundingClientRect().width;
  probe.remove();
  const masks=[...h.querySelectorAll('.words__mask')].map(m=>Math.round(m.getBoundingClientRect().width));
  return {titleW:Math.round(h.getBoundingClientRect().width), plainW:Math.round(probeW), masks, wordSpacing:cs.wordSpacing, ls:cs.letterSpacing, fs:cs.fontSize};
});
console.log(JSON.stringify(out));
await b.close();
