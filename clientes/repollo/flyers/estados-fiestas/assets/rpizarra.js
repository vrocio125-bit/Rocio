const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/pizarra.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
 console.log(await p.evaluate(()=>{const g=s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.right)]};return {hue:g('.hue'),pie:g('.pie'),pre:g('.pre'),font:document.fonts.check('40px Anton')}}));
 await p.screenshot({path:'pizarra.png'});await b.close();})();
