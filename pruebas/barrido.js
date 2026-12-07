// © 2026 Carlos Moreno Otto. Barrido de solapes, desbordes, textos cortados y botones pequeños en todas las pantallas del móvil.
// Recorre Inicio, Rutas (con filtros y distintos órdenes), las ventanas, Mapa, Mis rutas y varias fichas, con 3 anchos de iPhone,
// 3 tamaños de letra y una letra más ancha de prueba, y agrupa lo que encuentra. Tarda unos 15 minutos: no va en «npm test».
// Uso: CHROME=/ruta/a/chrome node pruebas/barrido.js      (SOLO="^Mapa" para una pantalla; LETRAS=grande,muy; SOLOPROPIA=1 sin la letra ancha)
const {chromium}=require("playwright");const http=require("http"),fs=require("fs"),path=require("path");
const RAIZ=path.join(__dirname,"..");
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webmanifest":"application/json",".png":"image/png",".webp":"image/webp",".jpg":"image/jpeg",".svg":"image/svg+xml"};
const srv=http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split("?")[0]);if(p.endsWith("/"))p+="index.html";const f=path.join(RAIZ,p);if(!f.startsWith(RAIZ)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}s.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(s);});
const UA="Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1";
const hallazgos=new Map();
function anota(clave,msg){ if(!hallazgos.has(clave)) hallazgos.set(clave,{msg,n:0}); hallazgos.get(clave).n++; }

// se ejecuta dentro de la página: devuelve problemas de la pantalla visible (o de la ventana abierta)
const MIDE=()=>{
  const recorte=e=>{ let r=e.getBoundingClientRect(); let L=r.left,T=r.top,R=r.right,B=r.bottom;
    for(let a=e.parentElement;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){ const c=getComputedStyle(a); if(c.position==="sticky"||c.position==="fixed")return null;
      if(c.overflowX!=="visible"||c.overflowY!=="visible"){ const q=a.getBoundingClientRect(); if(c.overflowX!=="visible"){L=Math.max(L,q.left);R=Math.min(R,q.right);} if(c.overflowY!=="visible"){T=Math.max(T,q.top);B=Math.min(B,q.bottom);} } }
    const cs=getComputedStyle(e); if(cs.position==="sticky"||cs.position==="fixed")return null;
    return R-L>2&&B-T>2?{left:L,right:R,top:T,bottom:B}:null; };
  const out=[]; const raiz=document.querySelector("#dlg")||document.querySelector("main")||document.body;
  const vw=document.documentElement.clientWidth;
  const sel=e=>{let s=e.tagName.toLowerCase();if(e.id)s+="#"+e.id;else if(e.className&&typeof e.className==="string")s+="."+e.className.trim().split(/\s+/).slice(0,2).join(".");return s;};
  const vis=e=>{if(e.closest(".sr-only"))return false;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=="hidden"&&c.display!=="none"&&!e.closest("[hidden]");};
  if(document.documentElement.scrollWidth>vw+1) out.push(["desborde-pagina",`la página se mueve de lado (${document.documentElement.scrollWidth} > ${vw})`]);
  const todos=[...raiz.querySelectorAll("*")].filter(vis);
  // 1) se sale por los lados
  for(const e of todos){ if(e.closest("svg")&&e.tagName!=="svg")continue; const r=e.getBoundingClientRect(); if(!recorte(e))continue; if(e.closest(".chips,.carril,[data-desliza],.m-chips"))continue;
    if(r.right>vw+1||r.left<-1) out.push(["fuera",`${sel(e)} se sale de la pantalla (${Math.round(r.left)}–${Math.round(r.right)} de ${vw})`]); }
  // 2) texto cortado (overflow oculto con contenido más ancho)
  for(const e of todos){ if(e.closest("svg"))continue; const c=getComputedStyle(e);
    if(e.children.length===0&&e.textContent.trim()&&(c.overflow!=="visible"||c.textOverflow==="ellipsis")&&e.scrollWidth>e.clientWidth+1&&e.tagName!=="SELECT"&&e.tagName!=="INPUT") out.push(["cortado",`${sel(e)} corta su texto «${e.textContent.trim().slice(0,30)}»`]);
    if(e.tagName==="SELECT"&&e.scrollWidth>e.clientWidth+2){ /* select: opción seleccionada cortada */ const o=e.options[e.selectedIndex]; const m=document.createElement("span");m.style.cssText="position:absolute;visibility:hidden;white-space:nowrap;font:"+c.font;m.textContent=o.textContent;document.body.appendChild(m);const w=m.getBoundingClientRect().width;m.remove(); if(w>e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-4) out.push(["cortado",`${sel(e)} corta la opción «${o.textContent}»`]); }
  }
  // 3) solapes entre hermanos que llevan texto/controles
  const util=e=>e.matches("a,button,select,input,label,p,h1,h2,h3,b,span,li,legend,.cifra,.dato,.enl")&&!e.closest("svg");
  const hoja=e=>[...e.children].every(h=>!util(h)||h.tagName==="SVG")||e.matches("a,button,select,input");
  const cand=todos.filter(e=>util(e)&&(e.children.length===0||e.matches("a,button,select,input,label,.cifra,.dato,.enl,li")));
  const cruza=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
  for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++){const a=cand[i],b=cand[j]; if(a.contains(b)||b.contains(a))continue; if(getComputedStyle(a).position==="absolute"||getComputedStyle(b).position==="absolute"||getComputedStyle(a).position==="fixed"||getComputedStyle(b).position==="fixed")continue;
    if(a.closest("#tabs")!==b.closest("#tabs"))continue; if(a.closest("header,.cab")!==b.closest("header,.cab")&&false)continue;
    const ra=recorte(a),rb=recorte(b); if(ra&&rb&&cruza(ra,rb)) out.push(["solape",`${sel(a)} «${a.textContent.trim().slice(0,22)}» pisa a ${sel(b)} «${b.textContent.trim().slice(0,22)}»`]); }
  // 4) objetivos táctiles pequeños (botones y enlaces sueltos)
  for(const e of todos){ if(!e.matches("button,a[href],select,input:not([type=hidden])"))continue; if(e.closest("p,li,figcaption,#f-texto"))continue; if(!recorte(e))continue; const r=e.getBoundingClientRect(); if((r.height<43||r.width<43)&&!e.matches("input[type=range]")) out.push(["toque",`${sel(e)} «${(e.textContent||e.getAttribute("aria-label")||"").trim().slice(0,22)}» mide ${Math.round(r.width)}×${Math.round(r.height)}`]); }
  return out;
};

(async()=>{
  await new Promise(r=>srv.listen(0,"127.0.0.1",r)); const U=`http://localhost:${srv.address().port}/`;
  const nav=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  // rutas representativas: nombre más largo, con baliza, con recorrido, con más etiquetas
  const probe=await (await nav.newContext()).newPage(); await probe.goto(U); await probe.waitForSelector("main h1");
  const ids=await probe.evaluate(()=>{const L=R.slice();const por=(f,n=1)=>L.slice().sort(f).slice(0,n).map(r=>r.id);
    const largo=por((a,b)=>b.corto.length-a.corto.length,3), cod=L.filter(r=>r.codigo||r.cod||/PR-A|SL-A|GR/.test(JSON.stringify(r).slice(0,400))).slice(0,2).map(r=>r.id);
    const rec=L.filter(r=>r.recorrido||r.trazado||r.tr).slice(0,1).map(r=>r.id), tags=L.slice().sort((a,b)=>(b.ninos+b.mar+b.rio+b.cine)-(a.ninos+a.mar+a.rio+a.cine)).slice(0,2).map(r=>r.id);
    const km=L.slice().sort((a,b)=>b.km-a.km).slice(0,1).map(r=>r.id);
    return [...new Set([...largo,...cod,...rec,...tags,...km,L[0].id])];});
  console.log("fichas a revisar:",ids.length);
  await probe.context().close();
  const anchos=[[375,667],[390,664],[430,740]];
  const fuentes=process.env.SOLOPROPIA?[["propia",""]]:[["propia",""],["ancha","*{font-family:'DejaVu Sans',sans-serif!important}"]];
  const letras=process.env.LETRAS?process.env.LETRAS.split(","):["normal","grande","muy"];
  for(const [W,H] of anchos)for(const [fn,css] of fuentes)for(const letra of letras){
    const ctx=await nav.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,isMobile:true,hasTouch:true,userAgent:UA,serviceWorkers:"block",colorScheme:"light"});
    await ctx.route(/senderosdealmeria\.es/,r=>r.abort());
    await ctx.addInitScript(l=>{try{localStorage.setItem("senderos-pref",JSON.stringify({letra:l,tema:"claro",orden:"nombre"}));localStorage.setItem("senderos-instalar-visto","1");}catch(e){}},letra);
    const p=await ctx.newPage(); const E=`${W}px · letra ${fn} · tamaño ${letra}`;
    const pantalla=async(nombre,fn2)=>{ if(process.env.SOLO&&!new RegExp(process.env.SOLO).test(nombre)){ try{await fn2();}catch(e){} return; } try{ await fn2(); await p.waitForTimeout(250); if(css) await p.addStyleTag({content:css}); await p.waitForTimeout(120);
        const pr=await p.evaluate(MIDE); for(const [t,m] of pr){ const g=nombre.replace(/^Ficha .*/,"Ficha"); const k=`${g}|${t}|${m.replace(/«[^»]*»/g,"«…»").replace(/\d+/g,"N")}`; anota(k,`[${g}] ${t}: ${m}`); const h=hallazgos.get(k); (h.en=h.en||new Set()).add(E); (h.ej=h.ej||new Set()).add(nombre+" → "+m); } }catch(e){ anota("err|"+nombre+e.message,`[${nombre}] error del barrido: ${e.message.split("\n")[0]}`); } };
    const ir=async h=>{await p.goto(U+h);await p.waitForSelector("main h1, main .pantalla");};
    await pantalla("Inicio",()=>ir("#inicio"));
    await pantalla("Rutas",()=>ir("#rutas"));
    await pantalla("Rutas con filtro",async()=>{await ir("#rutas");await p.evaluate(()=>{FILTRO.zona=ZONAS.find(z=>/Gata/.test(z))||ZONAS[0];FILTRO.ninos=true;pintarResultados();});});
    await pantalla("Rutas orden cerca",async()=>{await ir("#rutas");await p.evaluate(()=>{PREF.orden="cerca";pintarLista(document.querySelector("#main"));pintarResultados();});});
    await pantalla("Rutas sin resultados",async()=>{await ir("#rutas");await p.evaluate(()=>{FILTRO.q="zzzzzz";pintarResultados();});});
    await p.evaluate(()=>{Object.assign(FILTRO,FILTRO_VACIO);PREF.orden="nombre";});
    await pantalla("Ventana Filtros",async()=>{await ir("#rutas");await p.click("#l-filtros");await p.waitForSelector("#dlg");});
    await pantalla("Ventana Ajustes",async()=>{await ir("#inicio");await p.evaluate(()=>abrirAjustes());await p.waitForSelector("#dlg");});
    await pantalla("Mapa",()=>ir("#mapa"));
    await pantalla("Mis rutas vacío",()=>ir("#mis"));
    await pantalla("Mis rutas con datos",async()=>{await p.evaluate(ids=>{ids.forEach((id,i)=>{S.h[id]={f:"2026-11-0"+(i%9+1),n:"Una nota larga de prueba para ver cómo se parte en varias líneas en el móvil",km:12.5};});if(typeof guardar==="function")guardar();},ids);await ir("#mis");});
    for(const id of ids.concat(["2780"])) await pantalla("Ficha "+id,()=>ir("#r/"+id));
    await pantalla("Ficha con ventana Cómo llegar",async()=>{await ir("#r/"+ids[0]);await p.click("#f-llegar");await p.waitForSelector("#dlg");});
    await pantalla("Ventana La he hecho",async()=>{await p.evaluate(i=>{const d=document.querySelector("#dlg");if(d)cerrarVentana(true);delete S.h[i];},ids[0]);await ir("#r/"+ids[0]);await p.click("#f-hecha");await p.waitForSelector("#dlg");});
    await pantalla("Ficha ya hecha",async()=>{await p.evaluate(id=>{S.h[id]={f:"2026-11-02",n:"Nota",km:12};},ids[0]);await ir("#r/"+ids[0]);});
    await pantalla("Mapa con ruta elegida",async()=>{await ir("#mapa");await p.evaluate(id=>{SEL=id;pintarSel();},ids[2]);});
    await pantalla("Mapa lista de rutas",async()=>{await ir("#mapa");await p.evaluate(()=>{const d=document.querySelector("#mapa-lista");if(d)d.open=true;});});
    await ctx.close();
  }
  await nav.close(); srv.close();
  const L=[...hallazgos.values()]; 
  const porClave=[...hallazgos.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
  console.log(`\n${porClave.length} hallazgos distintos\n`);
  for(const [k,h] of porClave){ const en=[...(h.en||[])]; console.log(`• ${h.msg}\n    ej.: ${[...(h.ej||[])].slice(0,2).join(" || ")}\n    ${en.length} de ${anchos.length*fuentes.length*letras.length} casos, p. ej.: ${en.slice(0,3).join(" | ")}`); }
})();
