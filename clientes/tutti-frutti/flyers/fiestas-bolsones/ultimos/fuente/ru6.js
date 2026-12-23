const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/ultimos.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 console.log(await p.evaluate(()=>{const g=s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.left),Math.round(r.right)]};return {mid:g('.mid'),h1:g('h1'),santa:g('.santa'),pie:g('.pie')}}));
 await p.screenshot({path:'tf-ultimos.png'});await b.close();})();
