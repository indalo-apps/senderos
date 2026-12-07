/* ---------- Lista de rutas con buscador y filtros ---------- */
const FILTRO_VACIO = {q: "", zona: "", franja: "", nivel: "", ninos: false, mar: false, rio: false, cine: false, estado: ""};
const FILTRO = Object.assign({}, FILTRO_VACIO, store.get("senderos-filtro", {}));
const ORDENES = {nombre: "Nombre", km: "Más cortas", desnivel: "Menos desnivel", recientes: "Más recientes", cerca: "Más cerca de mí"};
const ESTADOS = {"": "Todas", pendientes: "Sin hacer", quiero: "Las que quiero hacer", hechas: "Hechas"};

function filtrar(F = FILTRO){
  const q = normal(F.q).split(" ").filter(Boolean);
  return R.filter(r => (!q.length || q.every(w => r._q.includes(w)))
    && (!F.zona || r.zona === F.zona) && (!F.franja || r.franja === F.franja) && (!F.nivel || grupoNivel(r.nivel) === F.nivel)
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
  return L.sort((a, b) => ordenAZ(a.nombre, b.nombre));
}
// Filtros puestos, como etiquetas que se quitan con un toque
function filtrosPuestos(){
  const L = [];
  if (FILTRO.zona) L.push(["zona", FILTRO.zona]);
  if (FILTRO.franja) L.push(["franja", FRANJAS[FILTRO.franja]]);
  if (FILTRO.nivel) L.push(["nivel", "Dificultad " + FILTRO.nivel]);
  if (FILTRO.ninos) L.push(["ninos", "Apta niños"]);
  if (FILTRO.mar) L.push(["mar", "Junto al mar"]);
  if (FILTRO.rio) L.push(["rio", "Junto a un río"]);
  if (FILTRO.cine) L.push(["cine", "Escenario de cine"]);
  if (FILTRO.estado) L.push(["estado", ESTADOS[FILTRO.estado]]);
  return L;
}
function pintarLista(m){
  m.innerHTML = `<section class="pantalla"><h1>Rutas</h1>
    <div class="fila-busca"><div class="buscador"><label class="sr-only" for="l-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="l-q" type="search" placeholder="Buscar ruta" value="${esc(FILTRO.q)}" enterkeyhint="search" autocomplete="off"></div>
      <button type="button" class="btn btn-2" id="l-filtros" aria-haspopup="dialog">${ico("filtro")}Filtros<span id="l-nf"></span></button></div>
    <div class="puestos" id="l-puestos"></div>
    <div class="cuantas-fila"><p class="cuantas" id="l-cuantas" role="status" aria-live="polite"></p>
      <div class="cf-acciones"><label class="orden"><span class="sr-only">Ordenar</span><select id="l-orden" aria-label="Ordenar">${Object.entries(ORDENES).map(([v, t]) => `<option value="${v}"${PREF.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      <button type="button" class="btn btn-3" id="l-mapa" aria-label="Mapa: ver estas rutas en el mapa">${ico("mapa")}Mapa</button></div></div>
    <ul class="tarjetas" id="l-lista"></ul>
  </section>`;
  const q = $("#l-q");
  q.oninput = () => { FILTRO.q = q.value; pintarResultados(); };
  q.onkeydown = e => { if (e.key === "Enter") q.blur(); };
  $("#l-filtros").onclick = abrirFiltros;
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
  ventana(`<h2>Filtros</h2>
    <label class="campo"><span>Zona</span><select id="fz">${["", ...ZONAS].map(z => `<option value="${esc(z)}"${FILTRO.zona === z ? " selected" : ""}>${z ? esc(z) : "Todas las zonas"}</option>`).join("")}</select></label>
    <fieldset class="fset"><legend>Distancia</legend><div class="opciones">${op("franja", "", "Todas", !FILTRO.franja)}${op("franja", "paseo", "Menos de 5 km", FILTRO.franja === "paseo")}${op("franja", "corta", "5 a 15 km", FILTRO.franja === "corta")}${op("franja", "larga", "Más de 15 km", FILTRO.franja === "larga")}</div></fieldset>
    <fieldset class="fset"><legend>Dificultad</legend><div class="opciones">${op("nivel", "", "Todas", !FILTRO.nivel)}${op("nivel", "baja", nivelSvg(1) + "Baja", FILTRO.nivel === "baja")}${op("nivel", "media", nivelSvg(3) + "Media", FILTRO.nivel === "media")}${op("nivel", "alta", nivelSvg(5) + "Alta", FILTRO.nivel === "alta")}</div><p class="ayuda">Baja incluye Fácil y Media-baja. Alta incluye Media-alta y Difícil.</p></fieldset>
    <fieldset class="fset"><legend>Que sea…</legend><div class="opciones">${[["ninos", "nino", "Apta niños"], ["mar", "mar", "Junto al mar"], ["rio", "rio", "Junto a un río"], ["cine", "cine", "Escenario de cine"]].map(([k, i, t]) => `<button type="button" data-t="${k}" aria-pressed="${!!FILTRO[k]}">${ico(i)}${t}</button>`).join("")}</div><p class="ayuda">Los criterios se combinan. «Apta niños» es una indicación de la fuente. Consulta la distancia, el desnivel y las notas de cada ruta.</p></fieldset>
    <fieldset class="fset"><legend>Mis rutas</legend><div class="opciones">${Object.entries(ESTADOS).map(([v, t]) => op("estado", v, t, FILTRO.estado === v)).join("")}</div></fieldset>
    <div class="pie-fijo"><button type="button" class="btn btn-3" id="f-limpiar">Quitar filtros</button><button type="button" class="btn btn-1" id="f-ver" data-cierra></button></div>`, "Filtros");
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
  $("#l-cuantas").textContent = L.length === R.length ? `${L.length} rutas` : L.length === 1 ? "1 ruta" : L.length ? `${L.length} rutas de ${R.length}` : "";
  $("#l-mapa").hidden = !L.length;
  $("#l-lista").innerHTML = L.length ? L.map(r => tarjeta(r, "#rutas")).join("")
    : `<li class="vacio"><p>No hay ninguna ruta así.</p><button type="button" class="btn btn-2" id="l-todo">Quitar los filtros y la búsqueda</button></li>`;
  const t = $("#l-todo"); if (t) t.onclick = () => { Object.assign(FILTRO, FILTRO_VACIO); pintarLista($("#main")); };
}
const hayFiltros = () => filtrosPuestos().length > 0 || !!normal(FILTRO.q);
