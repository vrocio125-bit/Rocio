const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const oc of ['noche','anio'])for(const m of ['ultimos','hoy'])for(const fm of ['v','c']){const H=fm==='v'?1920:1350;const p=await b.newPage({viewport:{width:1080,height:H}});
await p.goto('file://'+__dirname+'/urgencia.html?'+oc+m+fm+'#'+oc+'-'+m+'-'+fm);await p.waitForTimeout(1200);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'urg-'+oc+'-'+m+'-'+fm+'.png'});await p.close();}
await b.close();})();
