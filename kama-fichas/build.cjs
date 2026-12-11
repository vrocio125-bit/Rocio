// Genera las fichas a partir de las preguntas de cada rubro.
// Ejecutar: node build.cjs            (genera todas)
//           node build.cjs comida     (genera una)
const fs=require("fs");
const FICHAS={
 panaderias:{file:"./preguntas-panaderias.cjs",out:"panaderias.html",cfg:{
  TITLE:"Ficha de inicio · Panaderías · KAMA",DESC:"Contanos sobre tu panadería para armar tu página web con KAMA.",
  OGD:"Unos 10 minutos para conocer su panadería y armar su página.",H1:"Ficha de inicio<br><em>para su panadería</em>",
  INTRO:"Con estas preguntas conozco su panadería para armarles una página a medida y recomendarles lo mejor para sus redes. Si alguna no la saben, la dejan en blanco y la vemos juntos. Lo que escriban se guarda en este celular, así que pueden seguir después.",
  FACTS:["11 secciones","Unos 15 minutos","Solo el nombre es obligatorio"],FORM:"ficha-panaderias",SUBJ:"Nueva ficha de panadería · KAMA",
  SENDP:"Revisen que esté todo y toquen enviar. Me llegan las respuestas al instante.",
  OKP:"<p>Ya recibí sus respuestas. En breve les escribo con la propuesta para su página.</p>\n<p>Si quieren, también me pueden mandar el resumen por WhatsApp:</p>",
  FOOTER:"KAMA · Nos adaptamos a tu negocio · WhatsApp 3543 58-9401",KEY:"kama-ficha-pan-v2",SUMT:"FICHA DE INICIO · PANADERÍA · KAMA",
  NAMEERR:"Falta el nombre de la panadería (está al principio).",SUBJP:"Ficha de panadería: ",
  NETERR:"No se pudo enviar. Revisen la conexión y prueben de nuevo, o escríbanme al 3543 58-9401.",
  VARIAS:"(pueden marcar varias)",FEATS:"¿Qué les gustaría que tenga la página? <em>(marquen las que quieran)</em>",
  fix:S=>{S[5].d="Marquen lo que les gustaría tener. Si no saben, lo vemos juntos."}}},
 comida:{file:"./preguntas-comida.cjs",out:"comida.html",cfg:{
  TITLE:"Ficha de inicio · Web de pedidos · KAMA",DESC:"Los datos para armar tu web de pedidos por WhatsApp con KAMA.",
  OGD:"Unos 15 minutos para dejar lista tu web de pedidos.",H1:"Ficha de inicio<br><em>de tu web de pedidos</em>",
  INTRO:"Con esta ficha armo tu web de pedidos a medida. Lo más importante son los productos, los precios y cómo entregas: con eso ya puedo empezar. Si alguna pregunta no la sabes, déjala en blanco y la vemos juntos. Lo que escribas se guarda en este dispositivo, así que puedes seguir después.",
  FACTS:null,FORM:"ficha-comida",SUBJ:"Nueva ficha de web de pedidos · KAMA",
  SENDP:"Revisa que esté todo y toca enviar. Me llegan las respuestas al instante.",
  OKP:"<p>Ya recibí tus respuestas. Te escribo para confirmar el material y arrancamos con tu web.</p>\n<p>Si quieres, también puedes mandarme el resumen por WhatsApp:</p>",
  FOOTER:"KAMA · Webs que venden · WhatsApp +54 9 3543 58-9401",KEY:"kama-ficha-comida-v1",SUMT:"FICHA DE INICIO · WEB DE PEDIDOS · KAMA",
  NAMEERR:"Falta el nombre del negocio (está al principio).",SUBJP:"Ficha web de pedidos: ",
  NETERR:"No se pudo enviar. Revisa la conexión y prueba de nuevo, o escríbeme por WhatsApp al +54 9 3543 58-9401.",
  VARIAS:"(puedes marcar varias)",FEATS:"¿Qué te gustaría que tenga la web? <em>(marca las que quieras)</em>"}}
};
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function build(name){
 const F=FICHAS[name],c=F.cfg;delete require.cache[require.resolve(F.file)];
 const S=JSON.parse(JSON.stringify(require(F.file)));if(c.fix)c.fix(S);
 const field=q=>{const id="f-"+q.k,help=q.h?`<small>${e(q.h)}</small>`:"",ph=q.ph?` placeholder="${e(q.ph)}"`:"",req=q.req?' <b class="req">*</b>':"";
  if(q.type==="text")return `<div class="q"><label for="${id}">${e(q.l)}${req}</label>${help}<input type="text" id="${id}" name="${q.k}"${ph}${q.req?" required":""}></div>`;
  if(q.type==="area")return `<div class="q"><label for="${id}">${e(q.l||"Comentarios")}</label>${help}<textarea id="${id}" name="${q.k}"${ph}></textarea></div>`;
  if(q.type==="radio")return `<div class="q" role="radiogroup" aria-label="${e(q.l)}"><span class="ql">${e(q.l)}</span>${help}<div class="opts">${q.o.map(o=>`<label><input type="radio" name="${q.k}" value="${e(o)}"><span>${e(o)}</span></label>`).join("")}</div></div>`;
  if(q.type==="chips")return `<div class="q"><span class="ql">${e(q.l)} <em>${c.VARIAS}</em></span>${help}<input type="hidden" name="${q.k}"><div class="chips">${q.o.map(o=>`<label><input type="checkbox" data-k="${q.k}" value="${e(o)}"><span>${e(o)}</span></label>`).join("")}</div></div>`;
  if(q.type==="feats")return `<div class="q"><span class="ql">${c.FEATS}</span><input type="hidden" name="${q.k}"><div class="feats">${q.o.map(([o,d])=>`<label><input type="checkbox" data-k="${q.k}" value="${e(o)}"><span><b>${e(o)}</b><i>${e(d)}</i></span></label>`).join("")}</div></div>`;};
 const secs=S.map((s,i)=>`<fieldset id="s-${s.id}"><legend class="sh"><i>${String(i+1).padStart(2,"0")}</i><h2>${e(s.t)}</h2></legend><p class="sd">${e(s.d)}</p>${s.q.map(field).join("")}</fieldset>`).join("");
 const labels=Object.fromEntries(S.flatMap(s=>s.q.map(q=>[q.k,q.l||"Funciones"])));
 const sec=S.map(s=>({t:s.t,k:s.q.map(q=>q.k)}));
 const nq=S.reduce((a,s)=>a+s.q.length,0);
 const facts=(c.FACTS||[S.length+" secciones","Unos "+Math.max(10,Math.round(nq/2/5)*5)+" minutos","Solo el nombre y el WhatsApp son obligatorios"]).map(f=>`<span>${f}</span>`).join("");
 const V={...c,FACTS:facts,SECCIONES:secs,LABELS:JSON.stringify(labels),SEC:JSON.stringify(sec)};
 let html=fs.readFileSync(__dirname+"/plantilla.html","utf8").replace(/\{\{([A-Z0-9]+)\}\}/g,(m,k)=>k in V?V[k]:m);
 if(/\{\{[A-Z0-9]+\}\}/.test(html))throw new Error("Falta reemplazar en "+name);
 fs.writeFileSync(__dirname+"/public/"+F.out,html);
 console.log("ok",F.out,nq,"preguntas");
}
(process.argv[2]?[process.argv[2]]:Object.keys(FICHAS)).forEach(build);
