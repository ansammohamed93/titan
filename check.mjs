import puppeteer from 'puppeteer-core';
const [port, base, tag] = process.argv.slice(2);
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--font-render-hinting=none']});
const url = `http://localhost:${port}${base}/`;
async function shot(w,h,en,path){
  const p = await b.newPage();
  await p.setViewport({width:w,height:h,deviceScaleFactor:1});
  await p.goto(url,{waitUntil:'networkidle0'});
  await new Promise(r=>setTimeout(r,500));
  if(en){ await p.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(x=>/English|عربي/.test(x.textContent)); btn&&btn.click();}); await new Promise(r=>setTimeout(r,900)); }
  const info = await p.evaluate(()=>{
    const R = el => el?(({x,width})=>({x:Math.round(x),w:Math.round(width)}))(el.getBoundingClientRect()):null;
    const t = document.querySelector('.hero__title') || document.querySelector('h1');
    return {lang:document.documentElement.lang, scrollW:document.documentElement.scrollWidth, inner:window.innerWidth,
      title: t? t.textContent : null,
      nav: R(document.querySelector('.header__nav')),
      tools: R(document.querySelector('.header__tools') || document.querySelector('.header__tools-wrap'))};
  });
  await p.screenshot({path});
  await p.close();
  return info;
}
const out = {};
out.ar1440 = await shot(1440,900,false,`/tmp/C-${tag}-ar1440.png`);
out.en1440 = await shot(1440,900,true,`/tmp/C-${tag}-en1440.png`);
out.ar390  = await shot(390,844,false,`/tmp/C-${tag}-ar390.png`);
out.en390  = await shot(390,844,true,`/tmp/C-${tag}-en390.png`);
console.log(JSON.stringify(out,null,1));
await b.close();
