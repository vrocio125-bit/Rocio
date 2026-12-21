const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+process.cwd()+'/video.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
 const FPS=30, N=Math.round(26.2*FPS); const t0=Date.now();
 for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/FPS); await p.screenshot({path:'frames/f'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92});}
 console.log('frames',N,'seg',(Date.now()-t0)/1000); await b.close();})();
