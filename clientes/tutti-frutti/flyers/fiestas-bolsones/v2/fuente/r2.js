const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
 for(const k of ['basico','frutas2','rojos']){const p=await b.newPage({viewport:{width:1080,height:1920}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+process.cwd()+'/flyer2.html#'+k); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(700);
  const r=await p.evaluate(()=>{const g=s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom)]};return {h1:g('h1'),chips:g('.chips'),cta:g('.cta'),santa:g('.santa')}});
  console.log(k,JSON.stringify(r),errs);
  await p.screenshot({path:'tf2-'+k+'.png'}); }
 await b.close();})();
