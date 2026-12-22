/* ---------- Ficha de una ruta ---------- */
function pintarFicha(m, r){
  const f = fotoUrl(r, 960);
  const cifra = (i, t, v, clase = "", nota = "") => `<div class="cifra ${clase}">${i}<span class="cf-t">${t}</span>${v ? `<b>${v}</b>${nota ? `<span class="cf-n">${nota}</span>` : ""}` : '<span class="cf-n">Sin dato</span>'}</div>`;
  const enlace = (u, i, t, sub) => u ? `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</a>` : "";
  const boton = (id, i, t, sub) => `<button type="button" class="enl" id="${id}">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</button>`;
  const h = S.h[r.id];
  // Datos cortos (dos columnas, a la izquierda) y notas largas (como texto); fuera lo que ya dicen las cifras de arriba
  const detalles = [["Tipo de camino", r.camino], ["Población más cercana", r.poblacion], ["Municipio", r.muni && !normal(r.poblacion).includes(normal(r.muni)) ? r.muni : ""], ["Mapa IGN", r.ign]].filter(([, dato]) => dato);
  const notas = notasFicha(r);
  m.innerHTML = `<article class="pantalla ficha">
    <h1>${esc(r.corto)}</h1>
    <p class="sub">${baliza(r)}${esc([r.zona, ...(r.comarcas || []).filter(c => !normal(c).includes(normal(r.zona)) && !normal(r.zona).includes(normal(c)))].join(" · "))}${r.poblacion ? " · " + esc(r.poblacion) : ""}</p>
    <h2 class="sr-only">Ficha</h2>
    <div class="cifras-ruta">
      ${cifra(ico("regla"), "Distancia", km(r), "", r.kmIda ? `${nf(r.kmIda)} km de ida` : "")}
      ${cifra(ico("subida"), "Desnivel", desn(r), desn(r) === "Casi llano" ? "cifra-txt" : "")}
      ${cifra(ico("reloj"), "Duración", horas(r.horas), "", r.horasIda ? `${horas(r.horasIda)} de ida` : "")}
      ${cifra(nivelSvg(r.nivel) || ico("perfil"), "Dificultad", esc(r.dificultadTxt || NIVELES[r.nivel]), "cifra-txt")}
    </div>
    <div class="barra-ruta" role="group" aria-label="Acciones de la ruta">
      ${r.lat != null ? `<button type="button" id="f-llegar" class="prin">${ico("coche")}<span>Cómo llegar</span></button>` : ""}
      ${r.tr ? `<button type="button" id="f-ir-rec">${ico("track")}<span>Ver recorrido</span></button>` : r.wikiloc ? `<a href="${esc(r.wikiloc)}" target="_blank" rel="noopener">${ico("track")}<span>Track en Wikiloc</span></a>` : ""}
      ${r.lat != null ? `<button type="button" id="f-enmapa" aria-label="Dónde sale, en el mapa">${ico("mapa")}<span>Dónde sale</span></button>` : ""}
      <button type="button" id="f-off">${ico("nube")}<span></span></button>
    </div>
    <div id="f-off-estado">
      <p class="ayuda" id="f-off-msg" role="status"></p>
      <button type="button" class="btn btn-3" id="f-off-quitar" hidden>Quitar de mis descargas</button>
    </div>
    <div class="marcar">
      <button type="button" class="btn ${h ? "btn-1" : "btn-2"}" id="f-hecha" aria-pressed="${!!h}">${ico("check")}<span>${h ? "Hecha" : "La he hecho"}</span></button>
      <button type="button" class="btn ${quiero(r) ? "btn-1" : "btn-2"}" id="f-quiero" aria-pressed="${quiero(r)}">${ico("estrella")}<span>${quiero(r) ? "En mi lista" : "Quiero hacerla"}</span></button>
    </div>
    ${quiero(r) && !h ? diaHtml(r) : ""}
    ${h ? `<div class="mi-nota"><p><b>${h.f ? "La hiciste el " + esc(fechaTexto(h.f)) : "La has hecho"}</b>${h.con ? " con " + esc(h.con) : ""}.</p>${h.nota ? `<p class="nota">${esc(h.nota)}</p>` : ""}<button type="button" class="btn btn-3" id="f-editar">${ico("lapiz")}Cambiar la fecha o la nota</button></div>` : ""}
    ${f ? `<figure class="foto-ficha${(r.fa || 1.5) < 1.1 ? " entera" : ""}" style="--fondo:url('${f}')"><img src="${f}" alt="" width="960" height="${Math.round(960 / (r.fa || 1.5))}" decoding="async" onload="if(this.naturalWidth<700)this.parentNode.classList.add('entera')" onerror="this.parentNode.remove()"><figcaption>Foto: Senderos de Almería (CC BY 4.0)</figcaption></figure>` : ""}
    <div class="etis">${etiquetas(r).map(([i, t]) => `<span class="eti eti-t">${ico(i)}${t}</span>`).join("")}</div>
    ${r.ninos ? `<p class="ayuda">«Apta niños» es una indicación de Senderos de Almería. Ten en cuenta las cifras y las condiciones del recorrido.</p>` : ""}
    ${r.resumen ? `<div id="f-resumen" class="entradilla"><h2 class="sr-only">En pocas palabras</h2>${r.resumen.split("\n").map(p => p.trim()).filter(p => p.length > 60 || /[.!?…»)]$/.test(p)).map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
    ${notas.length ? `<div class="notas-ruta">${notas.map(([titulo, dato]) => `<p><b>${titulo}.</b> ${esc(dato)}</p>`).join("")}</div>` : ""}
    ${detalles.length ? `<dl class="datos-txt">${detalles.map(([titulo, dato]) => `<div><dt>${titulo}</dt><dd>${esc(dato)}</dd></div>`).join("")}</dl>` : ""}
    ${r.lat != null ? `<h2 class="seccion">Luz y tiempo</h2><div class="luz" id="f-luz">${luzHtml(r)}</div><div id="f-tiempo" aria-live="polite"></div>` : ""}
    ${r.tr ? `<h2 class="seccion" id="f-rec-titulo" tabindex="-1">El recorrido</h2><div class="recorrido" id="f-rec"><p class="ayuda">Cargando el recorrido…</p></div>` : ""}
    <h2 class="seccion">Para preparar la ruta</h2>
    <div class="enlaces">
      ${r.mapa && !r.tr ? boton("f-mapa", "mapa", "Mapa de la ruta") : ""}
      ${r.perfil && !r.tr ? boton("f-perfil", "perfil", "Perfil de la ruta", "Las subidas y bajadas") : ""}
      ${enlace(r.aemet, "tiempo", "El tiempo (AEMET)", "Previsión en el pueblo más cercano")}
      ${enlace(r.album, "fotos", "Álbum de fotos", "")}
    </div>
    <h2 class="seccion">Descripción</h2>
    <nav class="indice" id="f-indice" aria-label="Apartados de la descripción" hidden></nav>
    <div class="texto" id="f-texto"><p class="ayuda">Cargando la descripción…</p></div>
    <button type="button" class="btn btn-2 btn-ancho" id="f-leer" aria-controls="f-texto-resto" aria-expanded="false" hidden>${ico("abajo")}Leer la descripción entera</button>
    <div class="aviso-monte"><p><b>Antes de salir:</b> mira la previsión, lleva agua, el track en el móvil y el mapa, y avisa de tu ruta. Los senderos cambian: un camino puede estar cortado o mal señalizado. Esta información es orientativa.</p></div>
    <p class="credito">Texto, fotos, mapa y perfil: <a href="${esc(r.web)}" target="_blank" rel="noopener">Senderos de Almería</a> (senderosdealmeria.es), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>. En la app se ha quitado el diseño de la web y se han ordenado los datos de la ficha.${r.fecha ? ` Publicada el ${esc(fechaTexto(r.fecha))}` : ""}${r.mod && r.fecha && r.mod > r.fecha ? `; actualizada el ${esc(fechaTexto(r.mod))}` : ""}.</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(r.web)}" target="_blank" rel="noopener">${ico("web")}Ver en senderosdealmeria.es</a></div>
  </article>`;
  $("#f-hecha").onclick = () => hecha(r) ? quitarHecha(r) : marcarHecha(r);
  const ed = $("#f-editar"); if (ed) ed.onclick = () => marcarHecha(r);
  $("#f-quiero").onclick = () => { cambiarQuiero(r); $("#f-quiero").focus({preventScroll: true}); };
  conectarDia(r);
  if (r.lat != null) cargarTiempo(r);
  $("#f-off").onclick = () => sinConexion(r) ? quitarSinConexion(r) : guardarSinConexion(r);
  $("#f-off-quitar").onclick = () => quitarSinConexion(r);
  pintarDescarga(r);
  if (S.off[r.id] && !descargasEnCurso.has(r.id)){
    const boton = $("#f-off");
    revisarDescarga(r).then(() => { if (boton.isConnected) pintarDescarga(r); });
  }
  const rec = $("#f-ir-rec");
  if (rec) rec.onclick = () => $("#f-rec-titulo").focus();
  const ll = $("#f-llegar"); if (ll) ll.onclick = () => comoLlegar(r);
  const em = $("#f-enmapa"); if (em) em.onclick = () => verEnMapa(r);
  const mp = $("#f-mapa"); if (mp) mp.onclick = () => verImagen(r.mapa, "Mapa de " + r.nombre);
  const pf = $("#f-perfil"); if (pf) pf.onclick = () => verImagen(r.perfil, "Perfil de " + r.nombre);
  cargarTexto(r);
  if (r.tr) cargarRecorrido(r); else REC = null;
}
// Notas largas de la ficha, solo si añaden algo a las cifras («Media» ya está arriba; «Media, hay cuatro tramos…» sí añade)
function notasFicha(r){
  const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
  const cifras = t => (String(t).match(/\d[\d.,]*/g) || []).length;
  const N = [];
  if (r.distanciaTxt && !/^[\d.,]+\s*km$/i.test(r.distanciaTxt)) N.push(["Distancia", r.distanciaTxt]);
  if (r.desnivelTxt && cifras(r.desnivelTxt) >= 2) N.push(["Desnivel", r.desnivelTxt]);
  if (r.duracionTxt && /ida|vuelta|parada|sin contar/i.test(r.duracionTxt)) N.push(["Duración", r.duracionTxt]);
  if (r.nota) N.push([r.kmIda ? "Ida y vuelta" : "Nota", r.nota]);
  if (r.dificultadNota){
    const base = normal(r.dificultadTxt || ""), resto = r.dificultadNota.replace(/^[^,.:;(]+[,.:;]\s*/, m => normal(m) === base ? "" : m).trim();
    if (resto && normal(resto) !== base) N.push(["Dificultad", mayus(resto)]);
  }
  return N;
}
// Palabras de 4 letras o más del resumen que aparecen en el primer tramo de la descripción
function resumenRepetido(res, texto){
  const pal = t => new Set(normal(t).replace(/[^a-zñ ]/g, " ").split(/\s+/).filter(w => w.length > 3));
  const A = pal(res || ""), B = pal(String(texto).slice(0, Math.max(1500, (res || "").length * 3)));
  if (A.size < 8) return false;
  let n = 0; A.forEach(w => B.has(w) && n++);
  return n / A.size >= 0.75;
}
async function cargarTexto(r){
  const c = $("#f-texto");
  try {
    const res = await fetch(`textos/${r.id}.html`);
    if (!res.ok) throw new Error(res.status);
    const html = await res.text();
    if (!c.isConnected || ruta() !== "#r/" + r.id) return;
    c.innerHTML = html;
    // Por si acaso: solo enlaces web, que se abren fuera; las fotos que no cargan (sin conexión) se quitan
    $$("a", c).forEach(a => { if (!/^https?:\/\//.test(a.getAttribute("href") || "")) a.removeAttribute("href"); else { a.target = "_blank"; a.rel = "noopener"; } });
    const leer = $("#f-leer");
    const resto = document.createElement("div");
    resto.id = "f-texto-resto";
    const desplegar = () => {
      resto.hidden = false;
      c.classList.remove("plegado");
      leer.setAttribute("aria-expanded", "true");
      leer.hidden = true;
    };
    $$("img", c).forEach(i => { i.alt = i.alt || ""; i.onerror = () => { const fig = i.closest("figure"), a = i.closest("a"); if (a && !a.textContent.trim()) a.hidden = true; (fig || i).classList.add("sin-img"); }; });   // sin conexión, un enlace que solo llevaba la foto se queda sin nombre: se esconde
    // Si «En pocas palabras» ya está dicho casi igual al principio de la descripción, no se repite
    const rs = $("#f-resumen"); if (rs && resumenRepetido(r.resumen, c.textContent)) rs.remove();
    const prim = c.querySelector("h2, h3, h4"); if (prim && /^descripci[oó]n/i.test(prim.textContent.trim()) && prim === c.firstElementChild) prim.remove();   // ya está el título «Descripción»
    $$("h2, h3, h4", c).forEach(h => { const n = document.createElement(h.tagName === "H2" ? "h3" : "h4"); n.innerHTML = h.innerHTML; h.replaceWith(n); });
    // Índice de apartados (si hay al menos tres), para saltar a «Punto de partida», «Tramo final»…
    const tit = $$("h3, h4", c).filter(h => h.textContent.trim().length > 1);
    const ind = $("#f-indice");
    if (ind && tit.length >= 3){
      tit.forEach((h, i) => { h.id = "ap-" + i; h.tabIndex = -1; });
      ind.innerHTML = `<p class="ind-t">En esta descripción</p><div class="chips chips-ind">${tit.map((h, i) => `<button type="button" data-ap="${i}">${esc(h.textContent.trim().replace(/^descripci[oó]n de la ruta\s*/i, "").slice(0, 60))}</button>`).join("")}</div>`;
      ind.hidden = false;
      $$("[data-ap]", ind).forEach(b => b.onclick = () => { desplegar(); const h = $("#ap-" + b.dataset.ap); h.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"}); h.focus({preventScroll: true}); });
    }
    // Divide entre elementos completos para compartir la misma vista con el teclado y el lector de pantalla.
    const bloques = [...c.children];
    let corte = 0, longitud = 0;
    while (corte < bloques.length - 1 && longitud < 420 && corte < 4){
      longitud += bloques[corte].textContent.trim().length;
      corte++;
    }
    const primero = bloques[corte];
    if (primero && corte && (c.scrollHeight > 900 || (c.textContent.length > 1300 && bloques.length > 4))){
      resto.append(...bloques.slice(corte));
      c.append(resto);
      resto.hidden = true;
      c.classList.add("plegado");
      leer.hidden = false;
      leer.onclick = () => {
        desplegar();
        primero.tabIndex = -1;
        primero.focus();
      };
    } else {
      leer.removeAttribute("aria-controls");
    }
  } catch(e){
    c.innerHTML = `<p>No se ha podido cargar la descripción${navigator.onLine === false ? " porque no hay conexión" : ""}. ${sinConexion(r) ? "" : "Guarda la ruta para usarla sin conexión la próxima vez."}</p><p><a href="${esc(r.web)}" target="_blank" rel="noopener">Leerla en senderosdealmeria.es</a></p>`;
  }
}
function comoLlegar(r){
  const d = aMiKm(r);
  const a = (u, t) => `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico("coche")}<span><b>${t}</b></span>${ico("sigue", "fl")}</a>`;
  ventana(`<h2>Cómo llegar a la salida</h2><p class="sub">${esc(r.nombre)}${d != null ? ` · a ${nf(d, d < 10 ? 1 : 0)} km de ti en línea recta` : ""}</p>
    <div class="enlaces">${IOS ? a(urlApple(r), "Abrir en Mapas de Apple") + a(urlGoogle(r), "Abrir en Google Maps") : a(urlGoogle(r), "Abrir en Google Maps") + a(urlApple(r), "Abrir en Mapas de Apple")}</div>
    <p class="ayuda">El punto de salida es el del mapa de senderosdealmeria.es. En la descripción de la ruta se explica cómo llegar y dónde aparcar.</p>`, "Cómo llegar");
}
function verImagen(url, titulo){
  ventana(`<h2>${esc(titulo)}</h2><div class="visor"><img src="${esc(url)}" alt="${esc(titulo)}" onerror="this.parentNode.innerHTML='<p>No se puede ver ahora (¿sin conexión?). Guarda la ruta para usarla sin conexión.</p>'"></div>
    <p class="ayuda">Separa dos dedos sobre la imagen para verla más grande. Imagen de Senderos de Almería (CC BY 4.0).</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(url)}" target="_blank" rel="noopener">Abrir la imagen aparte</a><button type="button" class="btn btn-1" data-cierra>Cerrar</button></div>`, titulo);
}

/* ---------- Hecha: fecha, con quién y nota ---------- */
function marcarHecha(r){
  const h = S.h[r.id] || {};
  ventana(`<h2>${h.t ? "Tu ruta" : "¡Bien hecho!"}</h2><p class="sub">${esc(r.nombre)}</p>
    <form id="f-h">
      <label class="campo"><span>¿Cuándo la hiciste?</span><input type="date" id="h-f" value="${esc(h.f || hoyISO())}" max="${hoyISO()}"></label>
      <label class="campo"><span>¿Con quién? (si quieres)</span><input id="h-con" maxlength="80" value="${esc(h.con || "")}" autocomplete="off"></label>
      <label class="campo"><span>Una nota para acordarte (si quieres)</span><textarea id="h-nota" rows="4" maxlength="2000">${esc(h.nota || "")}</textarea></label>
      <div class="acciones"><button type="submit" class="btn btn-1">${ico("check")}Guardar</button><button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>
    </form>`, "Ruta hecha");
  $("#f-h").onsubmit = e => {
    e.preventDefault();
    S.h[r.id] = {f: $("#h-f").value || "", con: $("#h-con").value.trim(), nota: $("#h-nota").value.trim(), t: h.t || Date.now(), m: Date.now()};
    delete S.q[r.id];
    guardar(); cerrarVentana(true); refrescar(); aviso(copiaPendiente() ? "✓ Apuntada. Guarda una copia en Mis rutas." : "✓ Apuntada en tus rutas hechas.");
  };
}
// Si hay algo escrito, se pregunta antes: se perderían la nota y con quién fuiste
function quitarHecha(r){
  const h = S.h[r.id];
  if (!h.nota && !h.con) return quitarHechaYa(r);
  ventana(`<h2>¿Quitarla de las hechas?</h2><p>Se borrará lo que apuntaste de <b>${esc(r.corto)}</b>${h.f ? ` el ${esc(fechaTexto(h.f))}` : ""}:</p>
    <blockquote class="mi-cita">${h.con ? `<p>Con ${esc(h.con)}.</p>` : ""}${h.nota ? `<p>${esc(h.nota)}</p>` : ""}</blockquote>
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>No, dejarla</button><button type="button" class="btn btn-2" id="qh-si">Sí, quitarla</button></div>`, "Quitar de las hechas");
  $("#qh-si").onclick = () => { cerrarVentana(true); quitarHechaYa(r); };
}
function cambiarQuiero(r){
  if (quiero(r)) delete S.q[r.id]; else S.q[r.id] = 1;
  guardar(); refrescar(); aviso(quiero(r) ? "☆ Añadida a las que quieres hacer." : "Quitada de las que quieres hacer.");
}
function quitarHechaYa(r){
  const antes = S.h[r.id], q = S.q[r.id];
  delete S.h[r.id]; guardar(); refrescar();
  aviso("Ya no está marcada como hecha.", () => { S.h[r.id] = antes; if (q) S.q[r.id] = q; guardar(); refrescar(); });
}

/* ---------- Guardar para sin conexión ---------- */
const descargasEnCurso = new Set();
const urlAbsoluta = url => new URL(url, location.href).href;
function recursosSinConexion(r){
  const recursos = [{nombre: "descripción", cache: "senderos-textos-1", urls: [urlAbsoluta(`textos/${r.id}.html`)]}];
  if (r.tr) recursos.push({nombre: "recorrido", cache: "senderos-textos-1", urls: [urlAbsoluta(`trazados/${r.id}.json`)].concat(r.fondo ? [urlAbsoluta(`trazados/${r.id}.webp`)] : [])});
  if (r.f) recursos.push({nombre: "foto de portada", cache: "senderos-fotos-1", urls: [480, 960].map(w => urlAbsoluta(fotoUrl(r, w)))});
  if (r.mapa) recursos.push({nombre: "mapa de la ruta", cache: "senderos-web-1", urls: [r.mapa], externa: true});
  if (r.perfil) recursos.push({nombre: "perfil de la ruta", cache: "senderos-web-1", urls: [r.perfil], externa: true});
  return recursos;
}
async function revisarDescarga(r){
  const marca = S.off[r.id];
  if (!marca) return;
  const recursos = recursosSinConexion(r);
  const verificadas = new Set(marca.imagenes || []);
  await Promise.all(recursos.map(async recurso => {
    try {
      if (!navigator.serviceWorker?.controller) return;
      const cache = await caches.open(recurso.cache);
      const presentes = await Promise.all(recurso.urls.map(async url => {
        const res = await cache.match(url);
        return recurso.externa ? !!res && verificadas.has(url) : !!res?.ok;
      }));
      recurso.disponible = presentes.every(Boolean);
    } catch(e){ recurso.disponible = false; }
  }));
  if (S.off[r.id] === marca && !descargasEnCurso.has(r.id)) descargadas.set(r.id, recursos);
}
async function revisarDescargas(){
  await Promise.all(Object.keys(S.off).filter(id => RID[id]).map(id => revisarDescarga(RID[id])));
}
function pintarDescarga(r){
  const guardada = sinConexion(r), solicitada = !!S.off[r.id];
  const b = $("#f-off"), msg = $("#f-off-msg");
  b.disabled = descargasEnCurso.has(r.id);
  b.classList.toggle("on", guardada);
  $("span", b).textContent = guardada ? "Gestionar descarga" : solicitada ? "Completar descarga" : "Descargar ficha";
  const quitar = $("#f-off-quitar");
  quitar.hidden = !solicitada || guardada;
  quitar.disabled = b.disabled;
  if (b.disabled){ msg.textContent = "Comprobando y guardando la ficha…"; return; }
  const recursos = descargadas.get(r.id);
  if (!solicitada){ msg.textContent = ""; return; }
  if (!recursos){ msg.textContent = "Comprobando los recursos guardados…"; return; }
  const lista = ok => recursos.filter(x => !!x.disponible === ok).map(x => x.nombre).join(", ");
  msg.textContent = [
    lista(true) ? `Disponible sin conexión: ${lista(true)}.` : "",
    lista(false) ? `Por guardar o verificar: ${lista(false)}.` : "",
    !r.tr && r.wikiloc ? "El track se consulta en Wikiloc con conexión." : ""
  ].filter(Boolean).join(" ");
}
let nPruebaImagen = Date.now();
async function comprobarImagenEnCache(url){
  const prueba = new URL(url);
  prueba.searchParams.append("__senderos_copia", String(++nPruebaImagen));
  const img = new Image();
  img.src = prueba.href;
  await img.decode();                    // El service worker solo responde desde la caché en esta comprobación.
}
async function descargarRecurso(recurso, verificadas){
  try {
    const cache = await caches.open(recurso.cache);
    const resultados = await Promise.all(recurso.urls.map(async url => {
      try {
        const previa = await cache.match(url);
        if (!recurso.externa && previa?.ok) return true;
        if (recurso.externa && previa){
          try { await comprobarImagenEnCache(url); verificadas.add(url); return true; }
          catch(e){ verificadas.delete(url); }
        }
        const res = await fetch(url, {cache: "reload", mode: recurso.externa ? "no-cors" : "same-origin", signal: AbortSignal.timeout?.(20000)});
        if (!res.ok && !(recurso.externa && res.type === "opaque")) return false;
        await cache.put(url, res);
        if (recurso.externa){
          await comprobarImagenEnCache(url);
          verificadas.add(url);
        }
        return true;
      } catch(e){ verificadas.delete(url); return false; }
    }));
    recurso.disponible = resultados.every(Boolean);
  } catch(e){ recurso.disponible = false; }
}
async function guardarSinConexion(r){
  if (descargasEnCurso.has(r.id)) return;
  if (!window.caches || !navigator.serviceWorker?.controller){
    $("#f-off-msg").textContent = "El guardado sin conexión aún no está disponible. Si acabas de abrir la app, inténtalo en unos segundos.";
    return;
  }
  descargasEnCurso.add(r.id);
  pintarDescarga(r);
  await bajarRuta(r);
  if (ruta() === "#r/" + r.id && $("#f-off")) pintarDescarga(r);
  if (ruta() === "#mis" && !$("#dlg")) pintarMis($("#main"));
}
async function bajarRuta(r){
  descargasEnCurso.add(r.id);
  const recursos = recursosSinConexion(r), verificadas = new Set();
  await Promise.all(recursos.map(recurso => descargarRecurso(recurso, verificadas)));
  S.off[r.id] = {fecha: hoyISO(), imagenes: [...verificadas]};
  descargadas.set(r.id, recursos);
  guardar();
  descargasEnCurso.delete(r.id);
  return recursos.every(x => x.disponible);
}
/* Varias rutas de una vez (una zona, o las que salen con los filtros) */
let bajandoVarias = null;       // {hechas, total}
function abrirDescargaVarias(L, titulo){
  const faltan = L.filter(r => !sinConexion(r)), kb = faltan.reduce((t, r) => t + (r.kb || 0), 0), im = faltan.reduce((t, r) => t + !!r.mapa + !!r.perfil, 0);
  ventana(`<h2>Guardar para sin conexión</h2><p class="sub">${esc(titulo || "Rutas elegidas")} · ${L.length} rutas</p>
    ${faltan.length ? `<p>Se guardan la descripción, la foto, el mapa y el perfil de ${faltan.length === L.length ? "todas" : `las ${faltan.length} que faltan`}: unos ${nf(Math.max(1, kb / 1024), 0)} MB, más ${im} imágenes de mapas y perfiles de la web. Mejor con wifi.</p>` : "<p>✓ Ya están todas guardadas.</p>"}
    <p id="dv-msg" role="status" class="ayuda"></p>
    <div class="acciones">${faltan.length ? `<button type="button" class="btn btn-1" id="dv-ir">${ico("nube")}Guardar ${faltan.length} rutas</button>` : ""}<button type="button" class="btn btn-3" data-cierra>Cerrar</button></div>`, "Guardar varias rutas");
  const b = $("#dv-ir"); if (!b) return;
  if (bajandoVarias){ b.disabled = true; $("#dv-msg").textContent = "Ya hay una descarga en marcha."; return; }
  b.onclick = async () => {
    const msg = t => { const e = $("#dv-msg"); if (e) e.textContent = t; };
    if (!window.caches || !navigator.serviceWorker?.controller){ msg("El guardado sin conexión aún no está disponible. Si acabas de abrir la app, inténtalo en unos segundos."); return; }
    b.disabled = true; bajandoVarias = {hechas: 0, total: faltan.length};
    let mal = 0; const cola = faltan.slice();
    msg(`0 de ${faltan.length}…`);
    await Promise.all([0, 1].map(async () => { for (let r; (r = cola.shift());){ try { if (!await bajarRuta(r)) mal++; } catch(e){ mal++; descargasEnCurso.delete(r.id); } bajandoVarias.hechas++; msg(`${bajandoVarias.hechas} de ${faltan.length}…`); } }));
    bajandoVarias = null;
    const fin = mal ? `Guardadas ${faltan.length - mal} de ${faltan.length}. A las demás les falta algo: vuelve a intentarlo con mejor conexión.` : `✓ ${faltan.length} rutas guardadas para verlas sin conexión.`;
    if ($("#dv-msg")){ msg(fin); if (mal) b.disabled = false; else b.hidden = true; } else { refrescar(); aviso(fin); }
  };
}
function quitarSinConexion(r){
  if (descargasEnCurso.has(r.id)) return;
  if (sinConexion(r) && $("#f-off-quitar").hidden){
    $("#f-off-quitar").hidden = false;
    $("#f-off-quitar").focus();
    return;
  }
  // Las cachés de lectura también sirven a otras fichas y a las fotos que se bajan desde Ajustes.
  delete S.off[r.id];
  descargadas.delete(r.id);
  guardar();
  pintarDescarga(r);
  $("#f-off").focus();
  aviso("Ficha retirada de tus descargas.");
}
