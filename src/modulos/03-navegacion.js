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

function cabecera(atras, r){
  const c = $("#cab");
  const aj = `<button type="button" class="btn-ajustes" id="abrir-ajustes" aria-label="Ajustes" title="Ajustes">${ico("ajustes")}</button>`;
  c.innerHTML = atras
    ? `<button type="button" class="volver" data-ir="${atras}" aria-label="Volver a ${esc(NOMBRE_RUTA[atras] || "Inicio")}">${ico("atras")}${esc(NOMBRE_RUTA[atras] || "Inicio")}</button><span class="esp"></span>${r ? `<button type="button" class="btn-112" id="abrir-112" aria-label="112: ayuda en una emergencia">112</button><button type="button" class="btn-ajustes" id="f-compartir" aria-label="Compartir esta ruta" title="Compartir">${ico("compartir")}</button>` : ""}${aj}`
    : `<span class="marca"><img src="icon-192.png" alt="" width="34" height="34">Senderos</span><span class="esp"></span>${aj}`;
  $("#abrir-ajustes").onclick = abrirAjustes;
  if (r){ $("#abrir-112").onclick = () => abrir112(r); $("#f-compartir").onclick = () => compartirRuta(r); }
}
// En pantallas anchas (iPad en horizontal), la ficha se abre al lado de la lista de Rutas
const ANCHA = matchMedia("(min-width:1000px)");
const enDos = r => ANCHA.matches && r.startsWith("#r/") && desde === "#rutas";
ANCHA.addEventListener?.("change", () => refrescar());
// Vuelve a pintar la pantalla sin moverla de sitio
function refrescar(){ const y = scrollY; pintarPantalla(ruta()); scrollTo(0, y); }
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
  const r = ruta(); let m = $("#main");
  if ($("#viva") && antes !== r) cerrarViva();
  if ($("#dlg")) cerrarVentana(true);              // al cambiar de pantalla (también con el botón atrás) no se queda una ventana encima
  const dos = enDos(r) && !!RID[r.slice(3)];
  if (dos){
    if (!$("#dos-lista")){ m.innerHTML = '<div class="dos"><div class="dos-lista" id="dos-lista" tabindex="-1"></div><div id="dos-ficha"></div></div>'; pintarLista($("#dos-lista")); const L = $("#dos-lista"), b = $(`[data-ir="${r}"]`, L); if (b) L.scrollTop = b.getBoundingClientRect().top - L.getBoundingClientRect().top - 160; }
    else pintarResultados();
    $$("#dos-lista .tj").forEach(b => b.dataset.ir === r ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
    m = $("#dos-ficha");
  }
  if (r === "#rutas"){ cabecera(null); pintarLista(m); }
  else if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#mis"){ cabecera(null); pintarMis(m); }
  else if (r.startsWith("#r/") && RID[r.slice(3)]){ cabecera(NOMBRE_RUTA[desde] ? desde : "#rutas", RID[r.slice(3)]); pintarFicha(m, RID[r.slice(3)]); darPorVistas([RID[r.slice(3)]]); }
  else { cabecera(null); pintarInicio(m); }
  pintarTabs(tabActual(r));
  ajustarCab();
  // El aviso de instalar solo va en el inicio: el kit lo revisa cuando cambia una clase, así que se marca la pantalla en <body>
  document.body.className = "en-" + (tabActual(r).slice(1) || "inicio") + (r.startsWith("#r/") ? " en-ficha" : "") + (dos ? " en-dos" : "");   // ojo: ninguna clase de la página puede llamarse «en-…» (la 1.5 tenía .en-mapa y el mapa bajaba 12 px)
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
function tarjeta(r, origen, extra = ""){
  const f = fotoUrl(r, 480), d = aMiKm(r);
  const mas = origen === "#rutas";     // en la lista, el botón de puntos marca la ruta sin entrar en la ficha
  const datos = cifrasLinea(r).map(x => `<span>${esc(x)}</span>`).join(" · ");
  return `<li${mas ? ' class="con-mas"' : ""}><button type="button" class="tj${hecha(r) ? " tj-h" : quiero(r) ? " tj-q" : ""}" data-ir="#r/${r.id}" data-desde="${origen}">
    ${f ? `<img src="${f}" alt="" width="76" height="76" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'tj-sin',innerHTML:ICO_SIN}))">` : `<span class="tj-sin">${ICO_SIN}</span>`}
    <span class="tj-t"><b>${esc(r.corto)}</b>
      <span class="tj-z">${baliza(r)}${esc(r.zona)}${d != null ? ` · a ${nf(d, d < 10 ? 1 : 0)} km` : r.poblacion || r.muni ? " · " + esc(r.poblacion || r.muni) : ""}</span>
      <span class="tj-d">${datos}</span>
      <span class="tj-e">${dificultad(r)}${estado(r)}${r.tr ? `<span class="eti">${ico("track")}Recorrido en la app</span>` : ""}${etiquetas(r).map(([i]) => `<span class="eti">${ico(i)}${ETI_CORTA[i]}</span>`).join("")}</span>
      ${extra}</span></button>${mas ? `<button type="button" class="tj-mas" data-marcar="${r.id}" aria-haspopup="dialog" aria-label="Marcar ${esc(r.corto)}">${ico("puntos")}</button>` : ""}</li>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-marcar]"); if (b) abrirMarcar(RID[b.dataset.marcar]); });
function abrirMarcar(r){
  const h = hecha(r), q = quiero(r);
  ventana(`<h2>${esc(r.corto)}</h2><p class="sub">${esc(cifrasLinea(r).join(" · "))}</p>
    <div class="menu-marcar">
      <button type="button" class="btn ${h ? "btn-2" : "btn-1"}" id="mk-h">${ico("check")}${h ? "Cambiar la fecha o la nota" : "La he hecho"}</button>
      ${h ? "" : `<button type="button" class="btn btn-2" id="mk-q">${ico("estrella")}${q ? "Quitar de las que quiero hacer" : "La quiero hacer"}</button>`}
      <button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>`, "Marcar la ruta");
  $("#mk-h").onclick = () => marcarHecha(r);
  const k = $("#mk-q"); if (k) k.onclick = () => { cerrarVentana(true); cambiarQuiero(r); };
}
// Código del sendero con su baliza de dos franjas (blanco sobre amarillo PR, verde SL, rojo GR); lo que manda es el texto
function baliza(r){
  return r.codigos.map(c => `<span class="baliza b-${c.slice(0, 2).toLowerCase()}"><i aria-hidden="true"></i><span class="sr-only">Sendero </span>${esc(c)}<span class="sr-only">, </span></span>`).join("");
}
const ICO_SIN = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 40 18 18l8 10 6-8 12 20z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
