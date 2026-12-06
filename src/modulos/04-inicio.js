/* ---------- Inicio ---------- */
function pintarInicio(m){
  const nH = R.filter(hecha).length;
  const delDia = R.filter(r => r.f)[hash(hoyISO()) % R.filter(r => r.f).length];
  const ultimas = R.slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).slice(0, 3);
  const rapido = [
    ["nino", "Para niños", {ninos: true}, R.filter(r => r.ninos).length, "aptas"],
    ["mar", "Junto al mar", {mar: true}, R.filter(r => r.mar).length, ""],
    ["rio", "Junto a un río", {rio: true}, R.filter(r => r.rio).length, ""],
    ["cine", "De cine", {cine: true}, R.filter(r => r.cine).length, "escenarios"],
    ["reloj", "Paseos cortos", {franja: "paseo"}, R.filter(r => r.franja === "paseo").length, "menos de 5 km"],
    ["subida", "Rutas largas", {franja: "larga"}, R.filter(r => r.franja === "larga").length, "más de 15 km"],
  ].filter(x => x[3]);
  const limpio = JSON.stringify(Object.assign({}, FILTRO_VACIO));
  m.innerHTML = `<section class="pantalla">
    <h1 class="hola">Rutas a pie por Almería</h1>
    <p class="sub">${R.length} senderos de <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">senderosdealmeria.es</a>.</p>
    ${nH ? `<button type="button" class="llevas" data-ir="#mis">${ico("check")}<span>Llevas <b>${nH}</b> ${nH === 1 ? "ruta hecha" : "rutas hechas"}</span>${ico("sigue", "fl")}</button>` : ""}
    <form class="buscador" id="ini-buscar" role="search"><label class="sr-only" for="ini-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="ini-q" type="search" placeholder="Nombre, pueblo o sierra" enterkeyhint="search" autocomplete="off"></form>
    <button type="button" class="btn btn-2 btn-ancho" id="ini-cerca">${ico("ubicacion")}Rutas cerca de mí</button>
    <p class="ayuda" id="ini-msg" aria-live="polite"></p>
    ${delDia ? `<h2 class="seccion">Una ruta para hoy</h2>
    <button type="button" class="destacada" data-ir="#r/${delDia.id}" data-desde="#inicio">
      <img src="${fotoUrl(delDia, 960)}" alt="" width="960" height="${Math.round(960 / (delDia.fa || 1.5))}" decoding="async">
      <span class="dt"><b>${esc(delDia.nombre)}</b><span>${esc(delDia.zona)} · ${esc([km(delDia), horas(delDia.horas)].filter(Boolean).join(" · "))}</span>${dificultad(delDia)}</span></button>
    <p class="credito">Foto: Senderos de Almería (CC BY 4.0)</p>` : ""}
    <h2 class="seccion">Para elegir rápido</h2>
    <div class="rapido">${rapido.map(([i, t, f, n, d]) => `<button type="button" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), f)))}'>${ico(i)}<span><b>${t}</b><span>${d ? d + " · " : ""}${n} rutas</span></span></button>`).join("")}</div>
    <h2 class="seccion">Por zonas</h2>
    <div class="zonas">${ZONAS.map(z => `<button type="button" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), {zona: z})))}'><b>${esc(z)}</b><span>${R.filter(r => r.zona === z).length} rutas</span></button>`).join("")}</div>
    <h2 class="seccion">Las últimas publicadas</h2>
    <ul class="tarjetas">${ultimas.map(r => tarjeta(r, "#inicio", r.fecha ? `<span class="tj-f">Publicada el ${esc(fechaTexto(r.fecha))}</span>` : "")).join("")}</ul>
    <p class="pie"><button type="button" id="ini-ajustes">Ajustes · Versión ${VERSION} · Novedades</button></p>
  </section>`;
  $("#ini-buscar").onsubmit = e => { e.preventDefault(); Object.assign(FILTRO, FILTRO_VACIO, {q: $("#ini-q").value.trim()}); desde = "#inicio"; ir("#rutas"); };
  $("#ini-cerca").onclick = async () => {
    const msg = $("#ini-msg"); msg.textContent = "Buscando dónde estás…";
    try { await pedirPosicion(); Object.assign(FILTRO, FILTRO_VACIO); PREF.orden = "cerca"; guardarPref(); ir("#rutas"); }
    catch(e){ msg.textContent = e.message; }
  };
  $("#ini-ajustes").onclick = abrirAjustes;
}
