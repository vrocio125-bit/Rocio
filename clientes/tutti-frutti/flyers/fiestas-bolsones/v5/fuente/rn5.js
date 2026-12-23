const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+process.cwd()+'/flyer5n.html#navideno'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
 console.log(await p.evaluate(()=>{const g=s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom),Math.round(r.width)]};return {foto:g('.foto'),h1:g('h1'),ul:g('ul'),card:g('.card'),cta:g('.cta'),sw:document.querySelector('.card').scrollWidth}}),errs);
 await p.screenshot({path:'tf5-navideno.png'});await b.close();})();
