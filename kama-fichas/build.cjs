// Genera panaderias.html a partir de las preguntas (S). Ejecutar: node build.cjs
const fs=require("fs");
const S=require(process.argv[2]||"./preguntas-panaderias.cjs");
S[5].d="Marquen lo que les gustaría tener. Si no saben, lo vemos juntos.";
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const field=q=>{const id="f-"+q.k,help=q.h?`<small>${e(q.h)}</small>`:"",ph=q.ph?` placeholder="${e(q.ph)}"`:"";
 if(q.type==="text")return `<div class="q"><label for="${id}">${e(q.l)}${q.req?' <b class="req">*</b>':""}</label>${help}<input type="text" id="${id}" name="${q.k}"${ph}${q.req?" required":""}></div>`;
 if(q.type==="area")return `<div class="q"><label for="${id}">${e(q.l||"Comentarios")}</label>${help}<textarea id="${id}" name="${q.k}"${ph}></textarea></div>`;
 if(q.type==="radio")return `<div class="q" role="radiogroup" aria-label="${e(q.l)}"><span class="ql">${e(q.l)}</span>${help}<div class="opts">${q.o.map(o=>`<label><input type="radio" name="${q.k}" value="${e(o)}"><span>${e(o)}</span></label>`).join("")}</div></div>`;
 if(q.type==="chips")return `<div class="q"><span class="ql">${e(q.l)} <em>(pueden marcar varias)</em></span>${help}<input type="hidden" name="${q.k}"><div class="chips">${q.o.map(o=>`<label><input type="checkbox" data-k="${q.k}" value="${e(o)}"><span>${e(o)}</span></label>`).join("")}</div></div>`;
 if(q.type==="feats")return `<div class="q"><span class="ql">¿Qué les gustaría que tenga la página? <em>(marquen las que quieran)</em></span><input type="hidden" name="${q.k}"><div class="feats">${q.o.map(([o,d])=>`<label><input type="checkbox" data-k="${q.k}" value="${e(o)}"><span><b>${e(o)}</b><i>${e(d)}</i></span></label>`).join("")}</div></div>`;};
const secs=S.map((s,i)=>`<fieldset id="s-${s.id}"><legend class="sh"><i>${String(i+1).padStart(2,"0")}</i><h2>${e(s.t)}</h2></legend><p class="sd">${e(s.d)}</p>${s.q.map(field).join("")}</fieldset>`).join("");
const labels=Object.fromEntries(S.flatMap(s=>s.q.map(q=>[q.k,q.l||"Funciones"])));
const sec=S.map(s=>({t:s.t,k:s.q.map(q=>q.k)}));
const tpl=fs.readFileSync(__dirname+"/plantilla.html","utf8");
fs.writeFileSync(__dirname+"/public/panaderias.html",tpl.replace("{{SECCIONES}}",secs).replace("{{LABELS}}",JSON.stringify(labels)).replace("{{SEC}}",JSON.stringify(sec)));
console.log("ok",S.reduce((a,s)=>a+s.q.length,0),"preguntas");
