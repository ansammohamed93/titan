import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--font-render-hinting=none']});
const p=await b.newPage(); await p.setViewport({width:1440,height:900});
await p.goto('http://localhost:4182/titan/',{waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,700));
const h=await p.evaluate(()=>document.body.scrollHeight);
console.log('height',h);
for(const [y,n] of [[0,'/tmp/T-1.png'],[1000,'/tmp/T-2.png'],[2600,'/tmp/T-3.png'],[4000,'/tmp/T-4.png']]){
  await p.evaluate(v=>window.scrollTo(0,v),y); await new Promise(r=>setTimeout(r,1100)); await p.screenshot({path:n});
}
await b.close();
