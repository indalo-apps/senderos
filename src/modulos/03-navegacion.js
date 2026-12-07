/* ---------- Navegación ---------- */
let desde = store.get("senderos-desde", "#inicio");
const NOMBRE_RUTA = {"#inicio": "Inicio", "#rutas": "Rutas", "#mapa": "Mapa", "#mis": "Mis rutas"};
const TABS = [["#inicio", "Inicio", "casa"], ["#rutas", "Rutas", "lista"], ["#mapa", "Mapa", "mapa"], ["#mis", "Mis rutas", "mochila"]];
function ruta(){ return location.hash || "#inicio"; }
function ir(h){ if (location.hash === h) render(); else location.hash = h; }
addEventListener("hashchange", render);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ir]");
  if (!b) return;
  if (b.dataset.desde){ desde = b.dataset.desde; store.set("senderos-desde", desde); }
  if (b.dataset.filtro){ try { Object.assign(FILTRO, JSON.parse(b.dataset.filtro)); } catch(e){} }
  ir(b.dataset.ir);
});

function cabecera(atras){
  const c = $("#cab");
  const aj = `<button type="button" class="btn-ajustes" id="abrir-ajustes" aria-label="Ajustes" title="Ajustes">${ico("ajustes")}</button>`;
  c.innerHTML = atras
    ? `<button type="button" class="volver" data-ir="${atras}" aria-label="Volver a ${esc(NOMBRE_RUTA[atras] || "Inicio")}">${ico("atras")}${esc(NOMBRE_RUTA[atras] || "Inicio")}</button><span class="esp"></span>${aj}`
    : `<span class="marca"><img src="icon-192.png" alt="" width="34" height="34">Senderos</span><span class="esp"></span>${aj}`;
  $("#abrir-ajustes").onclick = abrirAjustes;
}
function tabActual(r){
  if (TABS.some(t => t[0] === r)) return r;
  if (r.startsWith("#r/")) return TABS.some(t => t[0] === desde) ? desde : "#rutas";
  return "#inicio";
}
function pintarTabs(actual){
  $("#tabs").innerHTML = TABS.map(([h, t, i]) => `<button type="button" data-ir="${h}"${h === actual ? ' class="act" aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
}
function ajustarCab(){ document.documentElement.style.setProperty("--cab-h", ($("#cab").offsetHeight || 60) + "px"); }
addEventListener("resize", ajustarCab);

// Transición suave al entrar en una ficha y al volver (sin movimiento si el móvil tiene «Reducir movimiento»)
let rutaPintada = null, primeraVez = true;
const profundidad = r => r.startsWith("#r/") ? 1 : 0;
const scrollGuardado = {};
function render(){
  const r = ruta(), antes = rutaPintada;
  if (antes && !antes.startsWith("#r/")) scrollGuardado[antes] = scrollY;
  rutaPintada = r;
  if (!antes || antes === r || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return pintarPantalla(antes);
  const a = profundidad(antes), b = profundidad(r), D = document.documentElement;
  if (a === b) return pintarPantalla(antes);
  D.dataset.dir = b > a ? "adelante" : "atras";
  try { const t = document.startViewTransition(() => pintarPantalla(antes)); t.finished.finally(() => { delete D.dataset.dir; }); }
  catch(e){ pintarPantalla(antes); }
}
function pintarPantalla(antes){
  const r = ruta(), m = $("#main");
  if ($("#dlg")) cerrarVentana(true);              // al cambiar de pantalla (también con el botón atrás) no se queda una ventana encima
  if (r === "#rutas"){ cabecera(null); pintarLista(m); }
  else if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#mis"){ cabecera(null); pintarMis(m); }
  else if (r.startsWith("#r/") && RID[r.slice(3)]){ cabecera(NOMBRE_RUTA[desde] ? desde : "#rutas"); pintarFicha(m, RID[r.slice(3)]); }
  else { cabecera(null); pintarInicio(m); }
  pintarTabs(tabActual(r));
  ajustarCab();
  // El aviso de instalar solo va en el inicio: el kit lo revisa cuando cambia una clase, así que se marca la pantalla en <body>
  document.body.className = "en-" + (tabActual(r).slice(1) || "inicio") + (r.startsWith("#r/") ? " en-ficha" : "");   // ojo: ninguna clase de la página puede llamarse «en-…» (la 1.5 tenía .en-mapa y el mapa bajaba 12 px)
  const h = m.querySelector("h1");
  if (h && !primeraVez){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll: true}); }
  primeraVez = false;
  // Al volver de una ficha a la lista, se queda donde estaba
  const volviendo = antes && antes.startsWith("#r/") && scrollGuardado[r] != null;
  scrollTo(0, volviendo ? scrollGuardado[r] : 0);
}

/* ---------- Tarjeta de ruta (lista, inicio, mis rutas) ---------- */
// Compacta: nombre (dos líneas como mucho), zona, datos en una línea y dificultad con etiquetas (icono + palabra)
const ETI_CORTA = {nino: "Niños", mar: "Mar", rio: "Río", cine: "Cine"};
function horasCorto(h){ if (h == null) return ""; const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh && mm ? `${hh} h ${mm}` : hh ? `${hh} h` : `${mm} min`; }
function tarjeta(r, origen, extra = ""){
  const f = fotoUrl(r, 480), d = aMiKm(r);
  const datos = [km(r), r.desnivel != null && "↑" + nf(r.desnivel, 0) + " m", horasCorto(r.horas)].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join(" · ");
  return `<li><button type="button" class="tj${hecha(r) ? " tj-h" : quiero(r) ? " tj-q" : ""}" data-ir="#r/${r.id}" data-desde="${origen}">
    ${f ? `<img src="${f}" alt="" width="76" height="76" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'tj-sin',innerHTML:ICO_SIN}))">` : `<span class="tj-sin">${ICO_SIN}</span>`}
    <span class="tj-t"><b>${esc(r.corto)}</b>
      <span class="tj-z">${baliza(r)}${esc(r.zona)}${d != null ? ` · a ${nf(d, d < 10 ? 1 : 0)} km` : r.poblacion ? " · " + esc(r.poblacion) : ""}</span>
      <span class="tj-d">${datos}</span>
      <span class="tj-e">${dificultad(r)}${estado(r)}${r.tr ? `<span class="eti">${ico("track")}Recorrido en la app</span>` : ""}${etiquetas(r).map(([i]) => `<span class="eti">${ico(i)}${ETI_CORTA[i]}</span>`).join("")}</span>
      ${extra}</span></button></li>`;
}
// Código del sendero con su baliza de dos franjas (blanco sobre amarillo PR, verde SL, rojo GR); lo que manda es el texto
function baliza(r){
  return r.codigos.map(c => `<span class="baliza b-${c.slice(0, 2).toLowerCase()}"><i aria-hidden="true"></i><span class="sr-only">Sendero </span>${esc(c)}<span class="sr-only">, </span></span>`).join("");
}
const ICO_SIN = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 40 18 18l8 10 6-8 12 20z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
