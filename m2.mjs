import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
for (const [w,h,en,path] of [[1440,900,false,'/tmp/T2-h.png'],[390,844,false,'/tmp/T2-m.png'],[1440,900,true,'/tmp/T2-en.png']]){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,700));
  if(en){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(y=>/English|العربية/.test(y.textContent));x&&x.click();});await new Promise(r=>setTimeout(r,800));}
  const g=await p.evaluate(()=>{const s=document.querySelector('.header__name small');const st=document.querySelector('.header__name strong');const R=e=>e?e.getBoundingClientRect():null;const a=R(s),c=R(st);return {strongRight:Math.round(c.right),smallLeft:Math.round(a.left),gap:Math.round(a.left-c.right), scrollW:document.documentElement.scrollWidth};});
  console.log(w,en,JSON.stringify(g));
  await p.screenshot({path}); await p.close();
}
await b.close();
