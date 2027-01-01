const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/anio-nuevo.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 console.log(await p.evaluate(()=>['.chau','h1','.card','.pie'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return s+':'+Math.round(r.top)+'-'+Math.round(r.bottom)})));
 await p.screenshot({path:'../tf-feliz-2027.png'});await b.close();})();
