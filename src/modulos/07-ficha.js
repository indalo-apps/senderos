/* ---------- Ficha de una ruta ---------- */
function pintarFicha(m, r){
  const f = fotoUrl(r, 960), d = aMiKm(r);
  const fila = (i, t, v, nota) => v ? `<div class="dato">${ico(i)}<span><span class="dt-t">${t}</span><b>${v}</b>${nota ? `<span class="dt-n">${esc(nota)}</span>` : ""}</span></div>` : "";
  const enlace = (u, i, t, sub) => u ? `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</a>` : "";
  const boton = (id, i, t, sub) => `<button type="button" class="enl" id="${id}">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</button>`;
  const h = S.h[r.id];
  m.innerHTML = `<article class="pantalla ficha">
    <h1>${esc(r.nombre)}</h1>
    <p class="sub">${esc([r.zona, ...(r.comarcas || []).filter(c => !normal(c).includes(normal(r.zona)) && !normal(r.zona).includes(normal(c)))].join(" · "))}${r.poblacion ? " · " + esc(r.poblacion) : ""}</p>
    ${f ? `<figure class="foto-ficha"><img src="${f}" alt="" width="960" height="${Math.round(960 / (r.fa || 1.5))}" decoding="async" onerror="this.parentNode.remove()"><figcaption>Foto: Senderos de Almería (CC BY 4.0)</figcaption></figure>` : ""}
    <div class="marcar">
      <button type="button" class="btn ${h ? "btn-1" : "btn-2"}" id="f-hecha" aria-pressed="${!!h}">${ico("check")}${h ? "Hecha" : "La he hecho"}</button>
      <button type="button" class="btn ${quiero(r) ? "btn-1" : "btn-2"}" id="f-quiero" aria-pressed="${quiero(r)}">${ico("estrella")}${quiero(r) ? "En mi lista" : "La quiero hacer"}</button>
    </div>
    ${h ? `<div class="mi-nota"><p><b>${h.f ? "La hiciste el " + esc(fechaTexto(h.f)) : "La has hecho"}</b>${h.con ? " con " + esc(h.con) : ""}.</p>${h.nota ? `<p class="nota">${esc(h.nota)}</p>` : ""}<button type="button" class="btn btn-3" id="f-editar">${ico("lapiz")}Cambiar la fecha o la nota</button></div>` : ""}
    <div class="etis">${dificultad(r, true)}${etiquetas(r).map(([i, t]) => `<span class="eti eti-t">${ico(i)}${t}</span>`).join("")}${r.codigo ? `<span class="eti eti-t">${ico("track")}Sendero ${esc(r.codigo)}</span>` : ""}</div>
    <h2 class="seccion">Ficha</h2>
    <div class="datos">
      ${fila("regla", "Distancia", km(r), r.distanciaTxt && !/^[\d.,]+\s*km$/i.test(r.distanciaTxt) ? r.distanciaTxt : "")}
      ${fila("subida", "Desnivel acumulado", desn(r), r.desnivelTxt && r.desnivelTxt.length > 12 ? r.desnivelTxt : "")}
      ${fila("reloj", "Duración", horas(r.horas), r.duracionTxt && /ida|vuelta|aprox|parada|sin contar/i.test(r.duracionTxt) ? r.duracionTxt : "")}
      ${fila("perfil", "Dificultad", esc(r.dificultadTxt || NIVELES[r.nivel] || ""), r.dificultadNota)}
      ${fila("track", "Tipo de camino", esc(r.camino || ""))}
      ${fila("casa", "Población más cercana", esc(r.poblacion || ""))}
      ${fila("mapa", "Mapa IGN", esc(r.ign || ""))}
    </div>
    ${r.lat != null ? `<h2 class="seccion">Cómo llegar a la salida</h2>
    <div class="enlaces">
      ${IOS ? enlace(urlApple(r), "coche", "Abrir en Mapas de Apple", d != null ? `A ${nf(d, d < 10 ? 1 : 0)} km de ti en línea recta` : "") + enlace(urlGoogle(r), "coche", "Abrir en Google Maps", "")
            : enlace(urlGoogle(r), "coche", "Abrir en Google Maps", d != null ? `A ${nf(d, d < 10 ? 1 : 0)} km de ti en línea recta` : "") + enlace(urlApple(r), "coche", "Abrir en Mapas de Apple", "")}
    </div><p class="ayuda">El punto de salida es el del mapa de senderosdealmeria.es. Lee en la descripción cómo llegar y dónde aparcar.</p>` : ""}
    <h2 class="seccion">Para preparar la ruta</h2>
    <div class="enlaces">
      ${r.mapa ? boton("f-mapa", "mapa", "Mapa de la ruta", sinConexion(r) ? "Guardado para verlo sin conexión" : "Imagen de senderosdealmeria.es") : ""}
      ${r.perfil ? boton("f-perfil", "perfil", "Perfil de la ruta", "Las subidas y bajadas") : ""}
      ${enlace(r.wikiloc, "track", "Track en Wikiloc", "Para seguirlo con el GPS o el móvil")}
      ${enlace(r.aemet, "tiempo", "El tiempo (AEMET)", "Previsión en el pueblo más cercano")}
      ${enlace(r.album, "fotos", "Álbum de fotos", "De senderosdealmeria.es")}
    </div>
    <div class="offline">
      <button type="button" class="btn ${sinConexion(r) ? "btn-1" : "btn-2"} btn-ancho" id="f-off" aria-pressed="${sinConexion(r)}">${ico("nube")}${sinConexion(r) ? "Guardada para usarla sin conexión" : "Guardar para usarla sin conexión"}</button>
      <p class="ayuda" id="f-off-msg" aria-live="polite">${sinConexion(r) ? "La descripción, la foto, el mapa y el perfil están en el móvil. El track de Wikiloc hay que bajarlo en Wikiloc." : "Guarda la descripción, la foto, el mapa y el perfil, por si no hay cobertura en el monte."}</p>
    </div>
    ${r.resumen ? `<h2 class="seccion">En pocas palabras</h2>${r.resumen.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}` : ""}
    <h2 class="seccion">Descripción</h2>
    <div class="texto" id="f-texto"><p class="ayuda">Cargando la descripción…</p></div>
    <div class="aviso-monte"><p><b>Antes de salir:</b> mira la previsión, lleva agua, el track en el móvil y el mapa, y avisa de tu ruta. Los senderos cambian: un camino puede estar cortado o mal señalizado. Esta información es orientativa.</p></div>
    <p class="credito">Texto, fotos, mapa y perfil: <a href="${esc(r.web)}" target="_blank" rel="noopener">Senderos de Almería</a> (senderosdealmeria.es), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>. En la app se ha quitado el diseño de la web y se han ordenado los datos de la ficha.${r.fecha ? ` Publicada el ${esc(fechaTexto(r.fecha))}` : ""}${r.mod && r.fecha && r.mod > r.fecha ? `; actualizada el ${esc(fechaTexto(r.mod))}` : ""}.</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(r.web)}" target="_blank" rel="noopener">${ico("web")}Ver en senderosdealmeria.es</a>${navigator.share ? `<button type="button" class="btn btn-2" id="f-compartir">${ico("compartir")}Compartir</button>` : ""}</div>
  </article>`;
  $("#f-hecha").onclick = () => hecha(r) ? quitarHecha(r) : marcarHecha(r);
  const ed = $("#f-editar"); if (ed) ed.onclick = () => marcarHecha(r);
  $("#f-quiero").onclick = () => { if (quiero(r)) delete S.q[r.id]; else S.q[r.id] = 1; guardar(); pintarFicha(m, r); $("#f-quiero").focus(); aviso(quiero(r) ? "☆ Añadida a las que quieres hacer." : "Quitada de las que quieres hacer."); };
  $("#f-off").onclick = () => sinConexion(r) ? quitarSinConexion(r) : guardarSinConexion(r);
  const mp = $("#f-mapa"); if (mp) mp.onclick = () => verImagen(r.mapa, "Mapa de " + r.nombre);
  const pf = $("#f-perfil"); if (pf) pf.onclick = () => verImagen(r.perfil, "Perfil de " + r.nombre);
  const cp = $("#f-compartir"); if (cp) cp.onclick = () => navigator.share({title: r.nombre, text: `${r.nombre} (${r.zona}) · ${[km(r), horas(r.horas)].filter(Boolean).join(" · ")}`, url: r.web}).catch(() => {});
  cargarTexto(r);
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
    $$("img", c).forEach(i => { i.alt = i.alt || ""; i.onerror = () => { const fig = i.closest("figure"); (fig || i).classList.add("sin-img"); }; });
    const prim = c.querySelector("h2, h3, h4"); if (prim && /^descripci[oó]n/i.test(prim.textContent.trim()) && prim === c.firstElementChild) prim.remove();   // ya está el título «Descripción»
    $$("h2, h3, h4", c).forEach(h => { const n = document.createElement(h.tagName === "H2" ? "h3" : "h4"); n.innerHTML = h.innerHTML; h.replaceWith(n); });
  } catch(e){
    c.innerHTML = `<p>No se ha podido cargar la descripción${navigator.onLine === false ? " porque no hay conexión" : ""}. ${sinConexion(r) ? "" : "Guarda la ruta para usarla sin conexión la próxima vez."}</p><p><a href="${esc(r.web)}" target="_blank" rel="noopener">Leerla en senderosdealmeria.es</a></p>`;
  }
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
