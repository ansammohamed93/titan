import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const T='https://ansammohamed93.github.io/titan';
async function shot(w,h,path){
  const ctx=await b.createBrowserContext(); const p=await ctx.newPage();
  await p.setViewport({width:w,height:h});
  await p.goto(T+'/',{waitUntil:'networkidle0',timeout:60000}); await new Promise(r=>setTimeout(r,1000));
  const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,
    asset:[...document.querySelectorAll('script[src]')].map(s=>s.src.split('/').pop()).join(','),
    brand:document.querySelector('.header__name')?.innerText.replace(/\n/g,' | ')}));
  await p.screenshot({path}); await ctx.close(); return o;
}
console.log(JSON.stringify({d1440:await shot(1440,900,'/tmp/LVT-ar1440.png'), m390:await shot(390,844,'/tmp/LVT-ar390.png')}));
await b.close();
