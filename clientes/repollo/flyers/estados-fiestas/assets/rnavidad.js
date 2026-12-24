const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/navidad.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
 console.log(await p.evaluate(()=>{const g=s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]};return {cab:g('.cab'),carta:g('.carta'),santa:g('.santa'),pie:g('.pie')}}));
 await p.screenshot({path:'navidad.png'});await b.close();})();
