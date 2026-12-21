const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const k of ['completo-navidad','ensalada-fruta','clerico','frutal-navideno','menu']){await p.goto('file://'+__dirname+'/nuevo.html?'+k+'#'+k);await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:(k==='menu'?'menu-fiestas':'full-'+k)+'.png'});}
await b.close();})();
