/* ---------- Mis rutas ---------- */
function pintarMis(m){
  const H = R.filter(hecha).sort((a, b) => (S.h[b.id].f || "").localeCompare(S.h[a.id].f || "") || S.h[b.id].t - S.h[a.id].t);
  const Q = R.filter(r => quiero(r) && !hecha(r));
  const O = R.filter(sinConexion);
  const pendientes = R.filter(r => S.off[r.id] && !sinConexion(r));
  const suma = k => H.reduce((t, r) => t + (r[k] || 0), 0);
  const huerfanas = Object.keys(S.h).filter(id => !RID[id]).length;
  m.innerHTML = `<section class="pantalla"><h1>Mis rutas</h1>
    ${H.length ? `<div class="cifras">
      <div><b>${H.length}</b> <span>de ${R.length} rutas</span></div>
      <div><b>${nf(suma("km"), 0)}</b> <span>km andados</span></div>
      <div><b>${nf(suma("desnivel"), 0)}</b> <span>m de subida</span></div>
      <div><b>${nf(suma("horas"), 0)}</b> <span>horas de camino</span></div></div>
      <p class="ayuda">Las cifras salen de las fichas de las rutas, no de lo que hayas andado de verdad.</p>`
      : Q.length || O.length || pendientes.length || huerfanas ? "" : `<div class="vacio-grande">${ico("mochila")}<p><b>Aún no has marcado ninguna ruta.</b></p><p>En la ficha de cada ruta puedes marcar <b>«La he hecho»</b> (con la fecha y una nota) o <b>«La quiero hacer»</b>.</p><button type="button" class="btn btn-1" data-ir="#rutas">${ico("lista")}Ver las rutas</button></div>`}
    ${H.length ? `<h2 class="seccion">Por zonas</h2><ul class="zonas-prog">${ZONAS.map(z => { const t = R.filter(r => r.zona === z).length, n = H.filter(r => r.zona === z).length;
      return `<li><span class="zp-t"><b>${esc(z)}</b> <span>${n} de ${t}</span></span><span class="barra" aria-hidden="true"><i style="width:${Math.max(n ? 3 : 0, Math.round(n / t * 100))}%"></i></span></li>`; }).join("")}</ul>` : ""}
    ${Q.length ? `<h2 class="seccion">Las que quiero hacer (${Q.length})</h2><ul class="tarjetas">${Q.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${H.length ? `<h2 class="seccion">Hechas (${H.length})</h2><ul class="tarjetas">${H.map(r => { const h = S.h[r.id];
      return tarjeta(r, "#mis", `<span class="tj-f">${h.f ? esc(fechaCorta(h.f)) : "Sin fecha"}${h.con ? " · con " + esc(h.con) : ""}</span>`); }).join("")}</ul>` : ""}
    ${O.length ? `<h2 class="seccion">Guardadas para sin conexión (${O.length})</h2><ul class="tarjetas">${O.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${pendientes.length ? `<h2 class="seccion">Descargas por completar (${pendientes.length})</h2><ul class="tarjetas">${pendientes.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${huerfanas ? `<p class="ayuda">${huerfanas === 1 ? "Una ruta que marcaste ya no está" : huerfanas + " rutas que marcaste ya no están"} en senderosdealmeria.es. Tus notas se conservan en la copia.</p>` : ""}
    <div class="copia-caja"><h2>Tu copia</h2>
      <p class="ayuda">Lo que marcas se guarda solo en este móvil. Haz una copia de vez en cuando (por ejemplo, en Archivos de iCloud) por si cambias de móvil. Incluye las rutas marcadas, sus fechas y notas. En el otro dispositivo tendrás que descargar de nuevo las fichas para usarlas sin conexión.</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="mis-copia">Guardar una copia</button><label class="btn btn-3" for="mis-recuperar">Recuperar una copia</label></div>
      <input type="file" id="mis-recuperar" accept="application/json,.json" class="sr-only"></div>
  </section>`;
  $("#mis-copia").onclick = guardarCopia;
  $("#mis-recuperar").onchange = e => recuperarCopia(e.target.files[0]);
}

/* ---------- Copia de lo guardado ---------- */
async function guardarCopia(){
  const nombre = `Senderos - copia ${hoyISO()}.json`;
  const file = new File([JSON.stringify({app: "senderos", version: VERSION, fecha: new Date().toISOString(), datos: {esq: ESQUEMA, h: S.h, q: S.q}}, null, 1)], nombre, {type: "application/json"});
  try {
    if (navigator.canShare && navigator.canShare({files: [file]})){ await navigator.share({files: [file], title: "Copia de Senderos"}); }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
    store.set("senderos-copia", Date.now()); aviso("✓ Copia guardada.");
  } catch(e){ if (e && e.name !== "AbortError") aviso("No se ha podido guardar la copia."); }
}
function limpiarDatos(d){
  const ob = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const txt = (x, max) => typeof x === "string" ? x.slice(0, max) : "";
  d = migrar(Object.assign({}, ob(d)));
  const r = {esq: ESQUEMA, h: {}, q: {}, off: {}};
  for (const [id, v] of Object.entries(ob(d.h))){
    if (!/^\d+$/.test(id) || !v || typeof v !== "object") continue;      // se conservan aunque la ruta ya no esté en la web
    r.h[id] = {f: typeof v.f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.f) ? v.f : "", con: txt(v.con, 80).trim(), nota: txt(v.nota, 2000).trim(), t: Number.isFinite(+v.t) && +v.t > 0 ? +v.t : Date.now()};
  }
  for (const id of Object.keys(ob(d.q))) if (/^\d+$/.test(id)) r.q[id] = 1;
  return r;
}
async function recuperarCopia(file){
  if (!file) return;
  try {
    const j = JSON.parse(await file.text());
    if (!j || j.app !== "senderos" || !j.datos) throw new Error("no es una copia de Senderos");
    const nuevo = limpiarDatos(j.datos), nH = Object.keys(nuevo.h).length, nQ = Object.keys(nuevo.q).length;
    ventana(`<h2>¿Recuperar esta copia?</h2><p>Es del ${esc(new Date(j.fecha).toLocaleDateString("es-ES"))} y tiene ${nH} ${nH === 1 ? "ruta hecha" : "rutas hechas"} y ${nQ} que querías hacer.</p>
      <p>Se juntará con lo que ya tienes en este móvil (si una ruta está en los dos sitios, se queda la nota de la copia). Las fichas descargadas en este dispositivo se conservan. Puedes volver a descargar las que necesites.</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="rc-si">Recuperar</button><button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>`, "Recuperar copia");
    $("#rc-si").onclick = () => { Object.assign(S.h, nuevo.h); Object.assign(S.q, nuevo.q); for (const id of Object.keys(S.h)) delete S.q[id]; guardar(); cerrarVentana(true); render(); aviso("✓ Copia recuperada."); };
  } catch(e){ aviso("Ese archivo no es una copia de Senderos."); }
}
