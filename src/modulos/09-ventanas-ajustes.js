/* ---------- Ventanas y avisos ---------- */
let focoAntes = null;
function ventana(html, etiqueta){
  cerrarVentana(true);
  focoAntes = document.activeElement;
  const d = document.createElement("div"); d.className = "dlg"; d.id = "dlg";
  d.innerHTML = `<div class="dlg-c" role="dialog" aria-modal="true" aria-label="${esc(etiqueta || "Ventana")}"><button type="button" class="dlg-x" data-cierra aria-label="Cerrar">${ico("cerrar")}</button>${html}</div>`;
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cierra]") || e.target.closest("[data-ir]")) cerrarVentana(!!e.target.closest("[data-ir]")); });
  document.body.appendChild(d);
  document.body.style.overflow = "hidden";
  const c = $(".dlg-c", d), primero = c.querySelector("h2");
  if (primero){ primero.tabIndex = -1; primero.focus(); }
  let y0 = null;
  c.addEventListener("touchstart", e => { y0 = c.scrollTop <= 0 && !e.target.closest(".visor") ? e.touches[0].clientY : null; }, {passive: true});
  c.addEventListener("touchend", e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) cerrarVentana(); y0 = null; }, {passive: true});
  return d;
}
function cerrarVentana(sinFoco){
  const d = $("#dlg"); if (!d) return;
  d.remove(); document.body.style.overflow = "";
  if (!sinFoco && focoAntes && focoAntes.isConnected) focoAntes.focus();
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#dlg")) cerrarVentana();
  if (e.key === "Tab" && $("#dlg")){ const f = $$('#dlg button, #dlg a[href], #dlg input, #dlg select, #dlg textarea, #dlg [tabindex="0"]').filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); } }
});
let tAviso = null;
function aviso(t, deshacer){
  const a = $("#aviso-vivo"); a.textContent = ""; a.hidden = false; clearTimeout(tAviso);
  const s = document.createElement("span"); s.className = "aviso-t"; s.textContent = t; a.appendChild(s);
  if (deshacer){
    const b = document.createElement("button"); b.type = "button"; b.className = "ik-nueva-si"; b.textContent = "Deshacer";
    b.setAttribute("aria-label", "Deshacer el último cambio");
    b.onclick = () => { clearTimeout(tAviso); a.hidden = true; deshacer(); };
    a.appendChild(b);
  }
  tAviso = setTimeout(() => a.hidden = true, deshacer ? 8000 : 3500);
}

/* ---------- Ajustes ---------- */
function abrirAjustes(){
  const op = (g, v, t, act) => `<button type="button" data-g="${g}" data-v="${v}" aria-pressed="${act === v}">${t}</button>`;
  const asunto = encodeURIComponent("Senderos " + VERSION);
  const nF = R.filter(r => r.f).length;
  ventana(`<h2>Ajustes</h2>
    <section class="aj-sec"><h3>Apariencia</h3>
      <p class="ayuda">Tamaño de la letra</p><div class="opciones">${op("letra", "normal", "Normal", PREF.letra)}${op("letra", "grande", "Grande", PREF.letra)}${op("letra", "muy", "Muy grande", PREF.letra)}</div>
      <p class="ayuda" style="margin-top:12px">Colores</p><div class="opciones">${op("tema", "auto", "Como el móvil", PREF.tema)}${op("tema", "claro", "Claro", PREF.tema)}${op("tema", "oscuro", "Oscuro", PREF.tema)}</div></section>
    <section class="aj-sec"><h3>Sin conexión</h3>
      <p class="ayuda">El catálogo funciona sin internet una vez instalada la app. Cada ficha indica qué se ha descargado. Los enlaces a Wikiloc, AEMET y las apps de mapas requieren conexión. Si quieres ver también todas las fotos sin conexión, bájalas aquí (unos ${Math.round(nF * 0.03)} MB, mejor con wifi).</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-fotos">${ico("nube")}Bajar las fotos de todas las rutas</button></div>
      <p class="ayuda" id="aj-msg" aria-live="polite"></p>
      <label class="campo"><span>Guardar las fichas de una zona entera</span><select id="aj-zona"><option value="">Elige una zona</option>${ZONAS.map(z => `<option>${esc(z)}</option>`).join("")}</select></label>
      <p class="ayuda">Lo que marcas (hechas, las que quieres hacer, notas) se guarda solo en este móvil. Haz una copia en <b>Mis rutas</b>.</p></section>
    <section class="aj-sec"><h3>Instalar en el móvil</h3>
      ${IK.instalada() ? `<p class="aviso-ok">✓ Ya la estás usando como app instalada.</p>` : `<button type="button" class="btn btn-2 btn-ancho" id="aj-instalar">📲 Cómo añadirla a la pantalla de inicio</button>`}</section>
    <section class="aj-sec"><h3>Acerca de</h3>
      <p style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:13px"><span><b>Senderos · Rutas a pie por Almería</b><br>Versión ${VERSION}</span></p>
      <p>App hecha por <b>Carlos Moreno Otto</b>.</p>
      <p class="ayuda">© 2026 Carlos Moreno Otto. Todos los derechos reservados (el programa). El contenido de las rutas es de Senderos de Almería, con licencia CC BY 4.0. Uso personal gratuito.</p>
      <p class="ayuda">Escríbeme a <b>${esc(CORREO)}</b></p>
      <div class="acciones"><a class="btn btn-2" href="mailto:${esc(CORREO)}?subject=${asunto}">✉️ Contacto y sugerencias</a><button type="button" class="btn btn-2" id="aj-priv">🔒 Privacidad</button></div></section>
    <section class="aj-sec"><h3>Fuentes</h3>
      <ul class="creditos">
        <li><b>Las rutas</b> (textos, fichas, fotos, mapas y perfiles) son de <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">Senderos de Almería</a>, que las publica con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">Creative Commons Reconocimiento 4.0</a>. La app las toma de su web cada lunes, quita el diseño, ordena los datos de la ficha (distancia, desnivel, duración, dificultad) y reduce las fotos de portada. ${DATOS_FECHA ? `Última puesta al día: ${esc(fechaTexto(DATOS_FECHA))}.` : ""}</li>
        <li><b>Los puntos de salida</b> son los del mapa de senderosdealmeria.es (Google My Maps).</li>
        <li><b>Letra de las cifras</b>: Barlow Semi Condensed, de The Barlow Project Authors (licencia SIL Open Font 1.1).</li>
        <li><b>Letra de los títulos</b> (fuera del iPhone, que usa la suya): Source Serif 4, de Adobe (licencia SIL Open Font 1.1).</li>
        <li><b>El mapa de la provincia</b>: límites de Code for America (click_that_hood, licencia MIT). Los nombres de las sierras están puestos a mano, de forma aproximada.</li>
        <li><b>Relieve del mapa</b>: Terrain Tiles (Mapzen y AWS Open Data, a partir de SRTM y otros modelos públicos).</li>
        <li><b>Pueblos, ríos y autovías del mapa</b>: © colaboradores de OpenStreetMap (licencia ODbL).</li>
        <li><b>Los tracks</b> son de Senderos de Almería en Wikiloc. En las rutas que tienen el apartado «El recorrido», el track (trazado, altitudes y puntos de paso) va dentro de la app; en las demás, la app solo enlaza con Wikiloc. El relieve de su plano viene de Terrain Tiles.</li>
        <li><b>La previsión del tiempo</b>: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (licencia CC BY 4.0), con los datos resumidos por día. La oficial está en AEMET, con un enlace en cada ficha. Las horas de luz se calculan en el móvil.</li>
      </ul></section>
    <section class="aj-sec"><h3>Aviso</h3>
      <p class="ayuda">Esta app no es de Senderos de Almería ni de ninguna administración: es una forma cómoda de consultar su contenido. Puede contener errores o estar desactualizada. El senderismo tiene riesgos: comprueba el estado de los caminos y la previsión, y en caso de duda consulta <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">senderosdealmeria.es</a>. En una emergencia, llama al <b>112</b>.</p></section>
    <section class="aj-sec"><h3>Versión</h3>
      <p>Versión ${VERSION}. Se actualiza sola cuando hay una versión nueva (las rutas se ponen al día cada lunes).</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-buscar">🔄 Buscar actualizaciones</button><button type="button" class="btn btn-2" id="aj-nov">Ver novedades</button></div>
      <p class="ayuda" id="aj-ver" aria-live="polite"></p></section>`, "Ajustes");
  $$("#dlg .opciones button").forEach(b => b.onclick = () => { PREF[b.dataset.g] = b.dataset.v; guardarPref();
    $$(`#dlg .opciones button[data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); if (ruta() === "#mapa") puntosMapa(); });
  const ins = $("#aj-instalar"); if (ins) ins.onclick = () => { cerrarVentana(); IK.abrirInstalar(); };
  $("#aj-fotos").onclick = bajarFotos;
  $("#aj-zona").onchange = e => { const z = e.target.value; if (z) abrirDescargaVarias(R.filter(r => r.zona === z), z); };
  $("#aj-priv").onclick = () => ventana(`<h2>Privacidad</h2><p>Esta app no recoge ningún dato. No hay cuentas, ni publicidad, ni estadísticas.</p>
    <p>Lo que marcas se guarda solo en este móvil. Si usas «Dónde estoy» o «Rutas cerca de mí», el móvil te pide permiso; tu posición se usa solo en el móvil y no se envía a ningún sitio. «Empezar la ruta» la sigue mientras está abierta; no guarda por dónde has pasado.</p>
    <p>Al abrir una ficha se pide la previsión a Open-Meteo con las coordenadas de la salida de la ruta, no con las tuyas.</p>
    <p>Las imágenes de los mapas y perfiles se cargan desde senderosdealmeria.es, y los enlaces llevan a Wikiloc, AEMET, Google Fotos, Mapas de Apple y Google Maps, que tienen sus propias normas de privacidad.</p>
    <p>Si me escribes por correo, usaré tu dirección solo para contestarte.</p><div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Privacidad");
  $("#aj-buscar").onclick = e => IK.buscar(e.currentTarget, $("#aj-ver"));
  $("#aj-nov").onclick = () => verNovedades(null);
}
async function bajarFotos(){
  const msg = $("#aj-msg"), b = $("#aj-fotos");
  if (!window.caches){ msg.textContent = "Este navegador no deja guardar para usar sin conexión."; return; }
  b.disabled = true;
  const L = R.filter(r => r.f).flatMap(r => [fotoUrl(r, 480), fotoUrl(r, 960)]);
  let mal = 0;
  const c = await caches.open("senderos-fotos-1");
  for (let i = 0; i < L.length; i += 4){
    const res = await Promise.all(L.slice(i, i + 4).map(async u => { const abs = new URL(u, location.href).href;
      if (await c.match(abs)) return true; try { const r = await fetch(abs); if (r.ok){ await c.put(abs, r); return true; } } catch(e){} return false; }));
    mal += res.filter(x => !x).length;
    if (msg) msg.textContent = `${Math.min(i + 4, L.length)} de ${L.length} fotos…`;
  }
  b.disabled = false;
  if (msg) msg.textContent = mal ? `Faltan ${mal} fotos (¿se ha cortado la conexión?). Vuelve a tocar el botón para terminar.` : "✓ Todas las fotos están en el móvil.";
  if (!mal) store.set("senderos-fotos", 2);
}
