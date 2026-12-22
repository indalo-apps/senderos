/* ---------- Lista de rutas con buscador y filtros ---------- */
const FILTRO_VACIO = {q: "", zona: "", franja: "", tiempo: "", nivel: "", ninos: false, mar: false, rio: false, cine: false, estado: ""};
const FILTRO = Object.assign({}, FILTRO_VACIO, store.get("senderos-filtro", {}));
const ORDENES = {zona: "Por zonas", nombre: "Nombre", km: "Más cortas", desnivel: "Menos desnivel", recientes: "Más recientes", cerca: "Más cerca de mí"};
const TIEMPOS = {corto: "Hasta 2 h", media: "De 2 a 4 h", dia: "Más de 4 h"};
const enTiempo = (r, t) => !t || (r.horas != null && (t === "corto" ? r.horas <= 2 : t === "media" ? r.horas > 2 && r.horas <= 4 : r.horas > 4));
// Filtros rápidos, a la vista bajo el buscador (los mismos que en la ventana de Filtros)
const RAPIDOS = [["ninos", true, "nino", "Niños"], ["mar", true, "mar", "Mar"], ["franja", "paseo", "regla", "Menos de 5 km"], ["tiempo", "corto", "reloj", "Hasta 2 h"], ["estado", "pendientes", "mochila", "Sin hacer"]];
const ESTADOS = {"": "Todas", pendientes: "Sin hacer", quiero: "Quiero hacer", hechas: "Hechas"};

function filtrar(F = FILTRO){
  const q = normal(F.q).split(" ").filter(Boolean);
  return R.filter(r => (!q.length || q.every(w => r._q.includes(w) || r._q2.includes(w)))
    && (!F.zona || r.zona === F.zona) && (!F.franja || r.franja === F.franja) && enTiempo(r, F.tiempo) && (!F.nivel || grupoNivel(r.nivel) === F.nivel)
    && (!F.ninos || r.ninos) && (!F.mar || r.mar) && (!F.rio || r.rio) && (!F.cine || r.cine)
    && (F.estado !== "hechas" || hecha(r)) && (F.estado !== "pendientes" || !hecha(r)) && (F.estado !== "quiero" || quiero(r)));
}
function ordenar(L){
  const o = PREF.orden === "cerca" && !POS ? "nombre" : PREF.orden;
  const n = (x, d) => x == null ? d : x;
  if (o === "km") return L.sort((a, b) => n(a.km, 1e9) - n(b.km, 1e9));
  if (o === "desnivel") return L.sort((a, b) => n(a.desnivel, 1e9) - n(b.desnivel, 1e9));
  if (o === "recientes") return L.sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
  if (o === "cerca") return L.sort((a, b) => n(aMiKm(a), 1e9) - n(aMiKm(b), 1e9));
  if (o === "zona") return L.sort((a, b) => ZONAS.indexOf(a.zona) - ZONAS.indexOf(b.zona) || ordenAZ(a.nombre, b.nombre));
  return L.sort((a, b) => ordenAZ(a.nombre, b.nombre));
}
// Filtros puestos, como etiquetas que se quitan con un toque
function filtrosPuestos(){
  const L = [];
  if (FILTRO.zona) L.push(["zona", FILTRO.zona]);
  if (FILTRO.franja) L.push(["franja", FRANJAS[FILTRO.franja]]);
  if (FILTRO.tiempo) L.push(["tiempo", TIEMPOS[FILTRO.tiempo]]);
  if (FILTRO.nivel) L.push(["nivel", "Dificultad " + FILTRO.nivel]);
  if (FILTRO.ninos) L.push(["ninos", "Apta niños"]);
  if (FILTRO.mar) L.push(["mar", "Junto al mar"]);
  if (FILTRO.rio) L.push(["rio", "Junto a un río"]);
  if (FILTRO.cine) L.push(["cine", "Escenario de cine"]);
  if (FILTRO.estado) L.push(["estado", ESTADOS[FILTRO.estado]]);
  return L;
}
function pintarLista(m){
  m.innerHTML = `<section class="pantalla"><div class="l-cab"><h1>Rutas</h1><p class="cuantas" id="l-cuantas" role="status" aria-live="polite"></p>
      <button type="button" class="btn btn-3" id="l-mapa" aria-label="Mapa: ver estas rutas en el mapa">${ico("mapa")}<span>Mapa</span></button></div>
    <div class="fila-busca"><div class="buscador"><label class="sr-only" for="l-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="l-q" type="search" placeholder="Ruta o pueblo" value="${esc(FILTRO.q)}" enterkeyhint="search" autocomplete="off"></div>
      <button type="button" class="btn btn-2" id="l-filtros" aria-haspopup="dialog">${ico("filtro")}Filtros<span id="l-nf"></span></button></div>
    <div class="chips l-rapidos" id="l-rapidos" role="group" aria-label="Ordenar y filtros rápidos"><label class="orden"><span class="sr-only">Ordenar</span><select id="l-orden" aria-label="Ordenar">${Object.entries(ORDENES).map(([v, t]) => `<option value="${v}"${PREF.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>${RAPIDOS.map(([k, v, i, t], n) => `<button type="button" data-rap="${n}" aria-pressed="false">${ico(i)}${t}</button>`).join("")}</div>
    <div class="puestos" id="l-puestos"></div>
    <div id="l-zona-off"></div>
    <ul class="tarjetas" id="l-lista"></ul>
  </section>`;
  const q = $("#l-q");
  q.oninput = () => { FILTRO.q = q.value; pintarResultados(); };
  q.onkeydown = e => { if (e.key === "Enter") q.blur(); };
  $("#l-filtros").onclick = abrirFiltros;
  $$("#l-rapidos [data-rap]").forEach(b => b.onclick = () => { const [k, v] = RAPIDOS[+b.dataset.rap]; FILTRO[k] = FILTRO[k] === v ? FILTRO_VACIO[k] : v; pintarResultados(); });
  deslizable($("#l-rapidos"));
  $("#l-mapa").onclick = () => verFiltradasEnMapa();
  $("#l-orden").onchange = async e => {
    const v = e.target.value;
    if (v === "cerca" && !POS){
      $("#l-cuantas").textContent = "Buscando dónde estás…";
      try { await pedirPosicion(); } catch(err){ e.target.value = PREF.orden; $("#l-cuantas").textContent = err.message; return; }
    }
    PREF.orden = v; guardarPref(); pintarResultados();
  };
  if (PREF.orden === "cerca" && !POS) pedirPosicion().then(pintarResultados).catch(() => {});
  pintarResultados();
}
// Los filtros, en una ventana desde abajo; el botón del pie dice cuántas rutas salen y se pone al día con cada toque
function abrirFiltros(){
  const op = (g, v, t, act) => `<button type="button" data-g="${g}" data-v="${esc(v)}" aria-pressed="${act}">${t}</button>`;
  ventana(`<div class="filtros"><h2>Filtros</h2>
    <label class="campo"><span>Zona</span><select id="fz">${["", ...ZONAS].map(z => `<option value="${esc(z)}"${FILTRO.zona === z ? " selected" : ""}>${z ? esc(z) : "Todas las zonas"}</option>`).join("")}</select></label>
    <fieldset class="fset"><legend>Distancia (km)</legend><div class="opciones">${op("franja", "", "Todas", !FILTRO.franja)}${op("franja", "paseo", "Hasta 5", FILTRO.franja === "paseo")}${op("franja", "corta", "5 a 15", FILTRO.franja === "corta")}${op("franja", "larga", "Más de 15", FILTRO.franja === "larga")}</div></fieldset>
    <fieldset class="fset"><legend>Tiempo que tienes (horas)</legend><div class="opciones">${op("tiempo", "", "Todo", !FILTRO.tiempo)}${Object.entries(TIEMPOS).map(([v, t]) => op("tiempo", v, {corto: "Hasta 2", media: "2 a 4", dia: "Más de 4"}[v], FILTRO.tiempo === v)).join("")}</div></fieldset>
    <fieldset class="fset"><legend>Dificultad</legend><div class="opciones">${op("nivel", "", "Todas", !FILTRO.nivel)}${op("nivel", "baja", nivelSvg(1) + "Baja", FILTRO.nivel === "baja")}${op("nivel", "media", nivelSvg(3) + "Media", FILTRO.nivel === "media")}${op("nivel", "alta", nivelSvg(5) + "Alta", FILTRO.nivel === "alta")}</div></fieldset>
    <fieldset class="fset"><legend>Que sea…</legend><div class="opciones">${[["ninos", "nino", "Apta niños"], ["mar", "mar", "Junto al mar"], ["rio", "rio", "Junto a un río"], ["cine", "cine", "Escenario de cine"]].map(([k, i, t]) => `<button type="button" data-t="${k}" aria-pressed="${!!FILTRO[k]}">${ico(i)}${t}</button>`).join("")}</div></fieldset>
    <fieldset class="fset"><legend>Mis rutas</legend><div class="opciones">${Object.entries(ESTADOS).map(([v, t]) => op("estado", v, t, FILTRO.estado === v)).join("")}</div></fieldset>
    <details class="aj-det"><summary>Cómo se cuentan</summary><p class="ayuda">Los criterios se combinan. Distancia y tiempo cuentan la vuelta, sin paradas largas. Baja incluye Fácil y Media-baja; Alta, Media-alta y Difícil. «Apta niños» lo dice Senderos de Almería: mira también la distancia y el desnivel.</p></details>
    <div class="pie-fijo"><button type="button" class="btn btn-3" id="f-limpiar">Quitar filtros</button><button type="button" class="btn btn-1" id="f-ver" data-cierra></button></div></div>`, "Filtros");
  const contar = () => { const n = filtrar().length; $("#f-ver").textContent = n === 1 ? "Ver 1 ruta" : n ? `Ver ${n} rutas` : "No sale ninguna ruta"; $("#f-ver").disabled = !n; pintarResultados(); };
  $("#fz").onchange = e => { FILTRO.zona = e.target.value; contar(); };
  $$("#dlg [data-g]").forEach(b => b.onclick = () => { FILTRO[b.dataset.g] = b.dataset.v;
    $$(`#dlg [data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); contar(); });
  $$("#dlg [data-t]").forEach(b => b.onclick = () => { FILTRO[b.dataset.t] = !FILTRO[b.dataset.t]; b.setAttribute("aria-pressed", FILTRO[b.dataset.t]); contar(); });
  $("#f-limpiar").onclick = () => { Object.assign(FILTRO, FILTRO_VACIO, {q: FILTRO.q}); cerrarVentana(true); pintarResultados(); abrirFiltros(); };
  contar();
}
function pintarResultados(){
  store.set("senderos-filtro", FILTRO);
  if (!$("#l-lista")) return;
  const L = ordenar(filtrar()), puestos = filtrosPuestos();
  $("#l-nf").textContent = puestos.length ? ` (${puestos.length})` : "";
  $("#l-puestos").innerHTML = puestos.map(([k, t]) => `<button type="button" data-quita="${k}" aria-label="${esc(t)}: quitar este filtro">${esc(t)}${ico("cerrar")}</button>`).join("");
  $$("#l-puestos [data-quita]").forEach(b => b.onclick = () => { const k = b.dataset.quita; FILTRO[k] = FILTRO_VACIO[k]; pintarResultados(); $("#l-filtros").focus(); });
  $$("#l-rapidos [data-rap]").forEach(b => { const [k, v] = RAPIDOS[+b.dataset.rap]; b.setAttribute("aria-pressed", FILTRO[k] === v); });
  const nH = L.filter(hecha).length;
  $("#l-cuantas").textContent = "";
  if (L.length) $("#l-cuantas").innerHTML = `${L.length === R.length ? `${L.length} rutas` : L.length === 1 ? "1 ruta" : `${L.length} de ${R.length}<span class="sr-only"> rutas</span>`}${nH ? ` · ✓ ${nH}<span class="sr-only"> ${nH === 1 ? "hecha" : "hechas"}</span>` : ""}`;
  // Con una zona elegida, se puede guardar entera para verla sin conexión
  $("#l-zona-off").innerHTML = FILTRO.zona && L.length > 1 ? `<button type="button" class="btn btn-3" id="l-guardar">${ico("nube")}Guardar estas ${L.length} sin conexión</button>` : "";
  const lg = $("#l-guardar"); if (lg) lg.onclick = () => abrirDescargaVarias(filtrar(), FILTRO.zona);
  $("#l-mapa").hidden = !L.length;
  // Al buscar, primero las rutas que son de ese sitio y después las que solo lo nombran en su descripción
  const pal = normal(FILTRO.q).split(" ").filter(Boolean), directa = r => pal.every(w => r._q.includes(w));
  const nDir = pal.length ? L.filter(directa).length : L.length;
  if (pal.length && nDir < L.length) L.sort((a, b) => directa(b) - directa(a));
  const porZonas = (PREF.orden === "zona") && L.length > 6 && nDir === L.length;
  $("#l-lista").innerHTML = L.length ? L.map((r, i) => (porZonas && (i === 0 || L[i - 1].zona !== r.zona) ? `<li class="l-zona"><h2>${esc(r.zona)} <span>${L.filter(x => x.zona === r.zona).length}</span></h2></li>` : "") + (i === nDir ? `<li class="l-zona"><h2>${nDir ? "También lo nombran" : "Lo nombran en su descripción"} <span>${L.length - nDir}</span></h2></li>` : "") + tarjeta(r, "#rutas")).join("")
    : `<li class="vacio"><p>No hay ninguna ruta así.</p><button type="button" class="btn btn-2" id="l-todo">Quitar los filtros y la búsqueda</button></li>`;
  const t = $("#l-todo"); if (t) t.onclick = () => { Object.assign(FILTRO, FILTRO_VACIO); pintarLista($("#main")); };
}
const hayFiltros = () => filtrosPuestos().length > 0 || !!normal(FILTRO.q);
