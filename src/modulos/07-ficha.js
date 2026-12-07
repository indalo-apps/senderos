/* ---------- Ficha de una ruta ---------- */
function pintarFicha(m, r){
  const f = fotoUrl(r, 960), d = aMiKm(r);
  const cifra = (i, t, v, nota) => v ? `<div class="cifra">${ico(i)}<span class="cf-t">${t}</span><b>${v}</b>${nota ? `<span class="cf-n">${esc(nota)}</span>` : ""}</div>` : "";
  const fila = (i, t, v, nota) => v ? `<div class="dato">${ico(i)}<span><span class="dt-t">${t}</span><b>${v}</b>${nota ? `<span class="dt-n">${esc(nota)}</span>` : ""}</span></div>` : "";
  const enlace = (u, i, t, sub) => u ? `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</a>` : "";
  const boton = (id, i, t, sub) => `<button type="button" class="enl" id="${id}">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</button>`;
  const h = S.h[r.id];
  m.innerHTML = `<article class="pantalla ficha">
    <h1>${esc(r.corto)}</h1>
    <p class="sub">${baliza(r)}${esc([r.zona, ...(r.comarcas || []).filter(c => !normal(c).includes(normal(r.zona)) && !normal(r.zona).includes(normal(c)))].join(" · "))}${r.poblacion ? " · " + esc(r.poblacion) : ""}</p>
    ${f ? `<figure class="foto-ficha"><img src="${f}" alt="" width="960" height="${Math.round(960 / (r.fa || 1.5))}" decoding="async" onerror="this.parentNode.remove()"><figcaption>Foto: Senderos de Almería (CC BY 4.0)</figcaption></figure>` : ""}
    <div class="barra-ruta" role="group" aria-label="Acciones de la ruta">
      ${r.lat != null ? `<button type="button" id="f-llegar" class="prin">${ico("coche")}<span>Cómo llegar</span></button>` : ""}
      ${r.wikiloc ? `<a href="${esc(r.wikiloc)}" target="_blank" rel="noopener">${ico("track")}<span>Track</span></a>` : ""}
      ${r.lat != null ? `<button type="button" id="f-enmapa">${ico("mapa")}<span>En el mapa</span></button>` : ""}
      <button type="button" id="f-off" aria-pressed="${sinConexion(r)}"${sinConexion(r) ? ' class="on"' : ""}>${ico("nube")}<span>${sinConexion(r) ? "Guardada" : "Sin conexión"}</span></button>
    </div>
    <p class="ayuda" id="f-off-msg" aria-live="polite">${sinConexion(r) ? `Guardada para usarla sin conexión: descripción, foto, mapa${r.tr ? ", perfil y recorrido (con «¿Dónde estoy en la ruta?»)" : " y perfil"}.` : ""}</p>
    <div class="marcar">
      <button type="button" class="btn ${h ? "btn-1" : "btn-2"}" id="f-hecha" aria-pressed="${!!h}">${ico("check")}<span>${h ? "Hecha" : "La he hecho"}</span></button>
      <button type="button" class="btn ${quiero(r) ? "btn-1" : "btn-2"}" id="f-quiero" aria-pressed="${quiero(r)}">${ico("estrella")}<span>${quiero(r) ? "En mi lista" : "Quiero hacerla"}</span></button>
    </div>
    ${h ? `<div class="mi-nota"><p><b>${h.f ? "La hiciste el " + esc(fechaTexto(h.f)) : "La has hecho"}</b>${h.con ? " con " + esc(h.con) : ""}.</p>${h.nota ? `<p class="nota">${esc(h.nota)}</p>` : ""}<button type="button" class="btn btn-3" id="f-editar">${ico("lapiz")}Cambiar la fecha o la nota</button></div>` : ""}
    <div class="etis">${etiquetas(r).map(([i, t]) => `<span class="eti eti-t">${ico(i)}${t}</span>`).join("")}</div>
    <h2 class="seccion">Ficha</h2>
    <div class="cifras-ruta">
      ${cifra("regla", "Distancia", km(r), r.distanciaTxt && !/^[\d.,]+\s*km$/i.test(r.distanciaTxt) ? r.distanciaTxt : "")}
      ${cifra("subida", "Desnivel", desn(r) ? "↑ " + desn(r) : "", r.desnivelTxt && r.desnivelTxt.length > 12 ? r.desnivelTxt : "")}
      ${cifra("reloj", "Duración", horas(r.horas), r.duracionTxt && /ida|vuelta|parada|sin contar/i.test(r.duracionTxt) ? r.duracionTxt : "")}
      ${r.dificultadTxt || r.nivel ? `<div class="cifra cifra-txt">${nivelSvg(r.nivel) || ico("perfil")}<span class="cf-t">Dificultad</span><b>${esc(r.dificultadTxt || NIVELES[r.nivel])}</b>${r.dificultadNota ? `<span class="cf-n">${esc(r.dificultadNota)}</span>` : ""}</div>` : ""}
    </div>
    ${r.camino || r.poblacion || r.ign ? `<dl class="datos-txt">${r.camino ? `<div><dt>Tipo de camino</dt><dd>${esc(r.camino)}</dd></div>` : ""}${r.poblacion ? `<div><dt>Población más cercana</dt><dd>${esc(r.poblacion)}</dd></div>` : ""}${r.ign ? `<div><dt>Mapa IGN</dt><dd>${esc(r.ign)}</dd></div>` : ""}</dl>` : ""}
    ${r.tr ? `<h2 class="seccion">El recorrido</h2><div class="recorrido" id="f-rec"><p class="ayuda">Cargando el recorrido…</p></div>` : ""}
    <h2 class="seccion">Para preparar la ruta</h2>
    <div class="enlaces">
      ${r.mapa ? boton("f-mapa", "mapa", "Mapa de la ruta", sinConexion(r) ? "Guardado para verlo sin conexión" : "") : ""}
      ${r.perfil ? boton("f-perfil", "perfil", "Perfil de la ruta", "Las subidas y bajadas") : ""}
      ${enlace(r.aemet, "tiempo", "El tiempo (AEMET)", "Previsión en el pueblo más cercano")}
      ${enlace(r.album, "fotos", "Álbum de fotos", "")}
    </div>
    ${r.resumen ? `<div id="f-resumen"><h2 class="seccion">En pocas palabras</h2>${r.resumen.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
    <h2 class="seccion">Descripción</h2>
    <nav class="indice" id="f-indice" aria-label="Apartados de la descripción" hidden></nav>
    <div class="texto" id="f-texto"><p class="ayuda">Cargando la descripción…</p></div>
    <button type="button" class="btn btn-2 btn-ancho" id="f-leer" aria-controls="f-texto" aria-expanded="false" hidden>${ico("abajo")}Leer la descripción entera</button>
    <div class="aviso-monte"><p><b>Antes de salir:</b> mira la previsión, lleva agua, el track en el móvil y el mapa, y avisa de tu ruta. Los senderos cambian: un camino puede estar cortado o mal señalizado. Esta información es orientativa.</p></div>
    <p class="credito">Texto, fotos, mapa y perfil: <a href="${esc(r.web)}" target="_blank" rel="noopener">Senderos de Almería</a> (senderosdealmeria.es), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>. En la app se ha quitado el diseño de la web y se han ordenado los datos de la ficha.${r.fecha ? ` Publicada el ${esc(fechaTexto(r.fecha))}` : ""}${r.mod && r.fecha && r.mod > r.fecha ? `; actualizada el ${esc(fechaTexto(r.mod))}` : ""}.</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(r.web)}" target="_blank" rel="noopener">${ico("web")}Ver en senderosdealmeria.es</a>${navigator.share ? `<button type="button" class="btn btn-2" id="f-compartir">${ico("compartir")}Compartir</button>` : ""}</div>
  </article>`;
  $("#f-hecha").onclick = () => hecha(r) ? quitarHecha(r) : marcarHecha(r);
  const ed = $("#f-editar"); if (ed) ed.onclick = () => marcarHecha(r);
  $("#f-quiero").onclick = () => { if (quiero(r)) delete S.q[r.id]; else S.q[r.id] = 1; guardar(); pintarFicha(m, r); $("#f-quiero").focus(); aviso(quiero(r) ? "☆ Añadida a las que quieres hacer." : "Quitada de las que quieres hacer."); };
  $("#f-off").onclick = () => sinConexion(r) ? quitarSinConexion(r) : guardarSinConexion(r);
  const ll = $("#f-llegar"); if (ll) ll.onclick = () => comoLlegar(r);
  const em = $("#f-enmapa"); if (em) em.onclick = () => verEnMapa(r);
  const mp = $("#f-mapa"); if (mp) mp.onclick = () => verImagen(r.mapa, "Mapa de " + r.nombre);
  const pf = $("#f-perfil"); if (pf) pf.onclick = () => verImagen(r.perfil, "Perfil de " + r.nombre);
  const cp = $("#f-compartir"); if (cp) cp.onclick = () => navigator.share({title: r.nombre, text: `${r.nombre} (${r.zona}) · ${[km(r), horas(r.horas)].filter(Boolean).join(" · ")}`, url: r.web}).catch(() => {});
  cargarTexto(r);
  if (r.tr) cargarRecorrido(r); else REC = null;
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
    if (!$("#f-texto") || ruta() !== "#r/" + r.id) return;
    c.innerHTML = html;
    // Por si acaso: solo enlaces web, que se abren fuera; las fotos que no cargan (sin conexión) se quitan
    $$("a", c).forEach(a => { if (!/^https?:\/\//.test(a.getAttribute("href") || "")) a.removeAttribute("href"); else { a.target = "_blank"; a.rel = "noopener"; } });
    const desplegar = () => { const t = $("#f-texto"), b = $("#f-leer"); if (t) t.classList.remove("plegado"); if (b){ b.hidden = true; b.setAttribute("aria-expanded", "true"); } };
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
    // Descripción larga: se enseña el principio y un botón para leerla entera (la ficha medía hasta 15.000 px en el móvil)
    const leer = $("#f-leer");
    if (leer && c.scrollHeight > 900){
      c.classList.add("plegado"); leer.hidden = false;
      leer.onclick = () => { desplegar(); const p = c.querySelector("p, h3, h4"); if (p){ p.tabIndex = -1; p.focus({preventScroll: true}); } };
      c.addEventListener("focusin", desplegar);   // con el teclado, un enlace de la parte tapada abre el texto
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
    S.h[r.id] = {f: $("#h-f").value || "", con: $("#h-con").value.trim(), nota: $("#h-nota").value.trim(), t: h.t || Date.now()};
    delete S.q[r.id];
    guardar(); cerrarVentana(true); render(); aviso("✓ Apuntada en tus rutas hechas.");
  };
}
function quitarHecha(r){
  const antes = S.h[r.id], q = S.q[r.id];
  delete S.h[r.id]; guardar(); render();
  aviso("Ya no está marcada como hecha.", () => { S.h[r.id] = antes; if (q) S.q[r.id] = q; guardar(); render(); });
}

/* ---------- Guardar para sin conexión ---------- */
async function guardarSinConexion(r){
  const msg = $("#f-off-msg"), b = $("#f-off");
  if (!window.caches){ msg.textContent = "Este navegador no deja guardar para usar sin conexión."; return; }
  b.disabled = true; msg.textContent = "Guardando…";
  let mal = 0;
  try {
    const t = await caches.open("senderos-textos-1"), fo = await caches.open("senderos-fotos-1"), w = await caches.open("senderos-web-1");
    const tu = new URL(`textos/${r.id}.html`, location.href).href;
    const rt = await fetch(tu, {cache: "no-cache"}); if (rt.ok) await t.put(tu, rt); else mal++;
    if (r.tr){ const ju = new URL(`trazados/${r.id}.json`, location.href).href; const rj = await fetch(ju, {cache: "no-cache"}); if (rj.ok) await t.put(ju, rj); else mal++; }
    for (const wd of [480, 960]) if (r.f){ const u = new URL(fotoUrl(r, wd), location.href).href; const rf = await fetch(u); if (rf.ok) await fo.put(u, rf); else mal++; }
    for (const u of [r.mapa, r.perfil].filter(Boolean)){
      try { const ri = await fetch(u, {mode: "no-cors"}); if (ri.type === "opaque" || ri.ok) await w.put(u, ri); else mal++; } catch(e){ mal++; }
    }
    if (mal >= 3) throw new Error("sin red");
    S.off[r.id] = hoyISO(); guardar();
    protegerDatos();
    if (ruta() === "#r/" + r.id){ pintarFicha($("#main"), r); $("#f-off").focus(); }
    aviso(mal ? "Guardada, aunque alguna imagen no se ha podido bajar." : "✓ Guardada para usarla sin conexión.");
  } catch(e){
    b.disabled = false; msg.textContent = "No se ha podido guardar. ¿Hay conexión a internet?";
  }
}
async function quitarSinConexion(r){
  try {
    const w = await caches.open("senderos-web-1");
    for (const u of [r.mapa, r.perfil].filter(Boolean)) await w.delete(u);
    const fo = await caches.open("senderos-fotos-1"); if (r.f) await fo.delete(new URL(fotoUrl(r, 960), location.href).href);
  } catch(e){}
  delete S.off[r.id]; guardar();
  if (ruta() === "#r/" + r.id){ pintarFicha($("#main"), r); $("#f-off").focus(); }
  aviso("Ya no está guardada para sin conexión (la descripción se queda por si la vuelves a abrir).");
}
