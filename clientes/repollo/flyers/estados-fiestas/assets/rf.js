const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const k of ['completo-navidad','ensalada-fruta','clerico','frutal-navideno','menu']){await p.goto('file://'+__dirname+'/feed.html?'+k+'#'+k);await p.waitForTimeout(1500);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'feed-'+k+'.png'});}
await b.close();})();
