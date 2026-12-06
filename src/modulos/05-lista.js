/* ---------- Lista de rutas con buscador y filtros ---------- */
const FILTRO_VACIO = {q: "", zona: "", franja: "", nivel: "", ninos: false, mar: false, rio: false, cine: false, estado: ""};
const FILTRO = Object.assign({}, FILTRO_VACIO, store.get("senderos-filtro", {}));
const ORDENES = {nombre: "Nombre", km: "Más cortas", desnivel: "Menos desnivel", recientes: "Más recientes", cerca: "Más cerca de mí"};
const ESTADOS = {"": "Todas", pendientes: "Sin hacer", quiero: "Las que quiero hacer", hechas: "Hechas"};
let panelAbierto = false;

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
  const op = (g, v, t, act) => `<button type="button" data-g="${g}" data-v="${esc(v)}" aria-pressed="${act}">${t}</button>`;
  m.innerHTML = `<section class="pantalla"><h1>Rutas</h1>
    <div class="buscador"><label class="sr-only" for="l-q">Buscar una ruta</label>
      <input id="l-q" type="search" placeholder="Nombre, pueblo, sierra, PR-A…" value="${esc(FILTRO.q)}" enterkeyhint="search" autocomplete="off"></div>
    <div class="fila-filtros">
      <button type="button" class="btn btn-2" id="l-filtros" aria-expanded="${panelAbierto}" aria-controls="l-panel">${ico("filtro")}Filtros<span id="l-nf"></span></button>
      <label class="orden"><span>Ordenar</span><select id="l-orden">${Object.entries(ORDENES).map(([v, t]) => `<option value="${v}"${PREF.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    </div>
    <div class="panel" id="l-panel"${panelAbierto ? "" : " hidden"}>
      <fieldset><legend>Zona</legend><div class="opciones">${op("zona", "", "Todas", !FILTRO.zona)}${ZONAS.map(z => op("zona", z, esc(z), FILTRO.zona === z)).join("")}</div></fieldset>
      <fieldset><legend>Distancia</legend><div class="opciones">${op("franja", "", "Todas", !FILTRO.franja)}${op("franja", "paseo", "Menos de 5 km", FILTRO.franja === "paseo")}${op("franja", "corta", "5 a 15 km", FILTRO.franja === "corta")}${op("franja", "larga", "Más de 15 km", FILTRO.franja === "larga")}</div></fieldset>
      <fieldset><legend>Dificultad</legend><div class="opciones">${op("nivel", "", "Todas", !FILTRO.nivel)}${op("nivel", "baja", nivelSvg(1) + "Baja", FILTRO.nivel === "baja")}${op("nivel", "media", nivelSvg(3) + "Media", FILTRO.nivel === "media")}${op("nivel", "alta", nivelSvg(5) + "Alta", FILTRO.nivel === "alta")}</div></fieldset>
      <fieldset><legend>Que sea…</legend><div class="opciones">${[["ninos", "nino", "Apta niños"], ["mar", "mar", "Junto al mar"], ["rio", "rio", "Junto a un río"], ["cine", "cine", "Escenario de cine"]].map(([k, i, t]) => `<button type="button" data-t="${k}" aria-pressed="${!!FILTRO[k]}">${ico(i)}${t}</button>`).join("")}</div></fieldset>
      <fieldset><legend>Mis rutas</legend><div class="opciones">${Object.entries(ESTADOS).map(([v, t]) => op("estado", v, t, FILTRO.estado === v)).join("")}</div></fieldset>
      <div class="acciones"><button type="button" class="btn btn-3" id="l-limpiar">Quitar todos los filtros</button><button type="button" class="btn btn-1" id="l-ver">Ver las rutas</button></div>
    </div>
    <div class="puestos" id="l-puestos"></div>
    <p class="cuantas" id="l-cuantas" role="status" aria-live="polite"></p>
    <ul class="tarjetas" id="l-lista"></ul>
  </section>`;
  const q = $("#l-q");
  q.oninput = () => { FILTRO.q = q.value; pintarResultados(); };
  q.onkeydown = e => { if (e.key === "Enter") q.blur(); };
  $("#l-filtros").onclick = () => { panelAbierto = !panelAbierto; $("#l-panel").hidden = !panelAbierto; $("#l-filtros").setAttribute("aria-expanded", panelAbierto); };
  $("#l-ver").onclick = () => { panelAbierto = false; $("#l-panel").hidden = true; $("#l-filtros").setAttribute("aria-expanded", "false"); $("#l-cuantas").scrollIntoView({block: "start"}); $("#l-filtros").focus({preventScroll: true}); };
  $("#l-limpiar").onclick = () => { Object.assign(FILTRO, FILTRO_VACIO, {q: FILTRO.q}); pintarLista(m); };
  $$("#l-panel [data-g]").forEach(b => b.onclick = () => { FILTRO[b.dataset.g] = b.dataset.v;
    $$(`#l-panel [data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); pintarResultados(); });
  $$("#l-panel [data-t]").forEach(b => b.onclick = () => { FILTRO[b.dataset.t] = !FILTRO[b.dataset.t]; b.setAttribute("aria-pressed", FILTRO[b.dataset.t]); pintarResultados(); });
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
function pintarResultados(){
  store.set("senderos-filtro", FILTRO);
  const L = ordenar(filtrar()), puestos = filtrosPuestos();
  $("#l-nf").textContent = puestos.length ? ` (${puestos.length})` : "";
  $("#l-puestos").innerHTML = puestos.map(([k, t]) => `<button type="button" data-quita="${k}" aria-label="Quitar el filtro ${esc(t)}">${esc(t)}${ico("cerrar")}</button>`).join("");
  $$("#l-puestos [data-quita]").forEach(b => b.onclick = () => { const k = b.dataset.quita; FILTRO[k] = FILTRO_VACIO[k]; pintarLista($("#main")); });
  $("#l-cuantas").textContent = L.length === R.length ? `${L.length} rutas` : L.length === 1 ? "1 ruta" : L.length ? `${L.length} rutas de ${R.length}` : "";
  $("#l-lista").innerHTML = L.length ? L.map(r => tarjeta(r, "#rutas")).join("")
    : `<li class="vacio"><p>No hay ninguna ruta así.</p><button type="button" class="btn btn-2" id="l-todo">Quitar los filtros y la búsqueda</button></li>`;
  const t = $("#l-todo"); if (t) t.onclick = () => { Object.assign(FILTRO, FILTRO_VACIO); pintarLista($("#main")); };
}
