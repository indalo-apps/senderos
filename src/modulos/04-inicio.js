/* ---------- Inicio ---------- */
function pintarInicio(m){
  const nH = R.filter(hecha).length;
  const [delDia, porQue] = rutaParaHoy();
  const nuevas = nuevasParaTi().slice(0, 3);
  const ultimas = R.slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).slice(0, 3);
  const rapido = [
    ["nino", "Para niños", {ninos: true}, R.filter(r => r.ninos).length, "aptas"],
    ["mar", "Junto al mar", {mar: true}, R.filter(r => r.mar).length, ""],
    ["rio", "Junto a un río", {rio: true}, R.filter(r => r.rio).length, ""],
    ["cine", "De cine", {cine: true}, R.filter(r => r.cine).length, "escenarios"],
    ["reloj", "Menos de 5 km", {franja: "paseo"}, R.filter(r => r.franja === "paseo").length, "menos de 5 km"],
    ["subida", "Más de 15 km", {franja: "larga"}, R.filter(r => r.franja === "larga").length, "más de 15 km"],
  ].filter(x => x[3]);
  const limpio = JSON.stringify(Object.assign({}, FILTRO_VACIO));
  m.innerHTML = `<section class="pantalla">
    <h1 class="hola">Rutas a pie por Almería</h1>
    <p class="sub">${R.length} senderos de <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">senderosdealmeria.es</a>.</p>
    <form class="buscador" id="ini-buscar" role="search"><label class="sr-only" for="ini-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="ini-q" type="search" placeholder="Buscar ruta o pueblo" enterkeyhint="search" autocomplete="off"></form>
    <div class="ini-acc">
      <button type="button" class="btn btn-1" id="ini-cerca">${ico("ubicacion")}Rutas cerca de mí</button>
      ${nH ? `<button type="button" class="llevas" data-ir="#mis">${ico("check")}<span>Llevas <b>${nH}</b> ${nH === 1 ? "ruta hecha" : "rutas hechas"}</span></button>` : ""}
    </div>
    <p class="ayuda" id="ini-msg" aria-live="polite"></p>
    ${nuevas.length ? `<section class="nuevas" aria-label="Rutas nuevas"><div class="nv-cab"><h2>${nuevasParaTi().length === 1 ? "Una ruta nueva" : nuevasParaTi().length + " rutas nuevas"} desde tu última visita</h2><button type="button" class="btn btn-3" id="nv-ok">Entendido</button></div><ul class="tarjetas">${nuevas.map(r => tarjeta(r, "#inicio")).join("")}</ul></section>` : ""}
    <div class="ini-dos"><div>
    <h2 class="sr-only">Por zonas</h2>
    ${mapaZonas(limpio)}
    ${R.some(r => r.zona === "Otras zonas") ? `<button type="button" class="otras" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), {zona: "Otras zonas"})))}'><b>Otras zonas</b> <span>${R.filter(r => r.zona === "Otras zonas").length} rutas</span>${ico("sigue", "fl")}</button>` : ""}
    </div><div>
    ${delDia ? `<h2 class="seccion">Una ruta para hoy</h2>
    <button type="button" class="destacada" data-ir="#r/${delDia.id}" data-desde="#inicio">
      <img src="${fotoUrl(delDia, 960)}" alt="" width="960" height="${Math.round(960 / (delDia.fa || 1.5))}" decoding="async">
      <span class="dt"><b>${esc(delDia.corto)}</b> <span>${baliza(delDia)}${esc(delDia.zona)}</span> ${porQue ? `<span class="dt-por">${esc(porQue)}</span>` : ""} <span class="dt-c">${esc(cifrasLinea(delDia).join(" · "))}</span> ${dificultad(delDia)}</span></button>
    <p class="credito">Foto: Senderos de Almería (CC BY 4.0)</p>` : ""}
    </div></div>
    <h2 class="seccion">Para elegir rápido</h2>
    <div class="rapido">${rapido.map(([i, t, f, n]) => `<button type="button" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), f)))}'>${ico(i)}<span><b>${t}</b> <span>${n}<span class="sr-only"> rutas</span></span></span></button>`).join("")}</div>
    <h2 class="seccion">Las últimas publicadas</h2>
    <ul class="tarjetas">${ultimas.map(r => tarjeta(r, "#inicio", r.fecha ? `<span class="tj-f">Publicada el ${esc(fechaCorta(r.fecha))}</span>` : "")).join("")}</ul>
    <p class="pie"><button type="button" id="ini-ajustes">Ajustes · Versión ${VERSION} · Novedades</button></p>
  </section>`;
  $("#ini-buscar").onsubmit = e => { e.preventDefault(); Object.assign(FILTRO, FILTRO_VACIO, {q: $("#ini-q").value.trim()}); desde = "#inicio"; ir("#rutas"); };
  $("#ini-cerca").onclick = async () => {
    const msg = $("#ini-msg"); msg.textContent = "Buscando dónde estás…";
    try { await pedirPosicion(); Object.assign(FILTRO, FILTRO_VACIO); PREF.orden = "cerca"; guardarPref(); ir("#rutas"); }
    catch(e){ msg.textContent = e.message; }
  };
  $("#ini-ajustes").onclick = abrirAjustes;
  const nv = $("#nv-ok"); if (nv) nv.onclick = () => { darPorVistas(R); refrescar(); $("h1").focus?.({preventScroll: true}); };
}

/* «Una ruta para hoy»: una que no hayas hecho, de la época (en verano, junto al agua o corta) y, si ya se sabe dónde estás, cerca */
function rutaParaHoy(){
  const mes = new Date().getMonth() + 1, verano = mes >= 6 && mes <= 9;
  let L = R.filter(r => r.f && !hecha(r)), por = [];
  if (!L.length) L = R.filter(r => r.f);
  else if (R.some(hecha)) por.push("Aún no la has hecho");
  if (verano){ const A = L.filter(r => r.mar || r.rio || (r.horas != null && r.horas <= 3)); if (A.length >= 5){ L = A; por.push("buena para el calor: junto al agua o corta"); } }
  else if (mes === 12 || mes <= 2){ const A = L.filter(r => r.zona !== "Sierra Nevada"); if (A.length >= 5){ L = A; por.push("lejos de la nieve de Sierra Nevada"); } }
  if (POS){ const A = L.slice().sort((a, b) => (aMiKm(a) ?? 1e9) - (aMiKm(b) ?? 1e9)).slice(0, 12); if (A.length >= 3){ L = A; } }
  const r = L[hash(hoyISO()) % L.length];
  if (r && POS && aMiKm(r) != null) por.push(`a ${nf(aMiKm(r), 0)} km de ti`);
  const t = por.join(" · ");
  return [r, t ? t.charAt(0).toUpperCase() + t.slice(1) + "." : ""];
}

/* Portada: la provincia con sus sierras, que se tocan para ver sus rutas */
const ZONA_SITIO = {"Sierra Nevada": [215, 600, "Sierra Nevada"], "Filabres": [575, 490, "Filabres"], "Sierra de Gádor": [330, 885, "Sierra de Gádor"], "Cabo de Gata": [770, 855, "Cabo de Gata"], "Sierra de María – Los Vélez": [650, 215, "Los Vélez"]};
function mapaZonas(limpio){
  const pts = R.filter(r => r.lat != null).map(r => { const [x, y] = proy(r.lat, r.lng); return {x, y, h: hecha(r)}; });
  return `<div class="ini-mapa">
    <svg viewBox="0 0 ${MAPA.W} ${MAPA.H}" aria-hidden="true" focusable="false">
      <rect width="${MAPA.W}" height="${MAPA.H}" class="m-mar"/>
      <path class="m-vec" d="${MAPA.vecinas}"/><path class="m-halo" d="${MAPA.almeria}"/><path class="m-tierra" d="${MAPA.almeria}"/>
      <image href="mapa/relieve.webp" x="0" y="0" width="${MAPA.W}" height="${MAPA.H}" preserveAspectRatio="none" class="m-relieve"/>
      <path class="m-vec m-velo" d="${MAPA.vecinas}"/><path class="m-borde" d="${MAPA.almeria}"/>
      ${MAPA.base ? `<path class="m-rio" d="${MAPA.base.rios}" vector-effect="non-scaling-stroke"/><path class="m-via-f" d="${MAPA.base.autovias}" vector-effect="non-scaling-stroke"/><path class="m-via" d="${MAPA.base.autovias}" vector-effect="non-scaling-stroke"/>` : ""}
      ${pts.filter(p => !p.h).map(p => `<circle class="im-p" cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="11"/>`).join("")}
      ${pts.filter(p => p.h).map(p => `<circle class="im-h" cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="17"/>`).join("")}
    </svg>
    ${ZONAS.filter(z => ZONA_SITIO[z]).map(z => { const [x, y, t] = ZONA_SITIO[z], L = R.filter(r => r.zona === z), nh = L.filter(hecha).length;
      return `<button type="button" class="im-z" style="left:${x / MAPA.W * 100}%;top:${y / MAPA.H * 100}%" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), {zona: z})))}'><b>${esc(t)}</b> <span>${L.length} rutas${nh ? ` · <span aria-hidden="true">✓</span> ${nh}<span class="sr-only"> ${nh > 1 ? "hechas" : "hecha"}</span>` : ""}</span></button>`; }).join("")}
    <span class="im-mar" aria-hidden="true">Mar Mediterráneo</span>
  </div>`;
}
