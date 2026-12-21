const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
 for(const k of ['completo-navidad','ensalada-fruta','clerico','todos']){const p=await b.newPage({viewport:{width:1080,height:1920}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+process.cwd()+'/estado.html#'+k); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(800);
  const r=await p.evaluate(()=>{const g=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.bottom)]};return {cont:g('.cont'),foto:g('.foto'),lista:g('.lista'),precio:g('.precio'),santa:g('.santa'),pie:g('.pie'),fuente:document.fonts.check('40px Anton')}});
  console.log(k,JSON.stringify(r),errs);
  await p.screenshot({path:'estado-'+k+'.png'}); }
 await b.close();})();
