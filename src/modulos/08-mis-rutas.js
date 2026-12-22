/* ---------- Mis rutas ---------- */
function pintarMis(m){
  const H = R.filter(hecha).sort((a, b) => (S.h[b.id].f || "").localeCompare(S.h[a.id].f || "") || S.h[b.id].t - S.h[a.id].t);
  const Q = R.filter(r => quiero(r) && !hecha(r));
  const O = R.filter(sinConexion);
  const pendientes = R.filter(r => S.off[r.id] && !sinConexion(r));
  const suma = k => H.reduce((t, r) => t + (r[k] || 0), 0);
  Q.sort((a, b) => (diaQuiero(a) || "9").localeCompare(diaQuiero(b) || "9"));     // primero las que tienen día
  const huerfanas = Object.keys(S.h).filter(id => !RID[id]).length;
  m.innerHTML = `<section class="pantalla"><h1>Mis rutas</h1>
    ${H.length ? `<div class="cifras">
      <div><b>${H.length}</b> <span>de ${R.length} rutas</span></div>
      <div><b>${nf(suma("km"), 0)}</b> <span>km andados</span></div>
      <div><b>${nf(suma("desnivel"), 0)}</b> <span>m de subida</span></div>
      <div><b>${nf(suma("horas"), 0)}</b> <span>horas de camino</span></div></div>
      <p class="ayuda">Las cifras salen de las fichas de las rutas, no de lo que hayas andado de verdad.</p>`
      : Q.length || O.length || pendientes.length || huerfanas ? "" : `<div class="vacio-grande">${ico("mochila")}<p><b>Aún no has marcado ninguna ruta.</b></p><p>En la ficha de cada ruta puedes marcar <b>«La he hecho»</b> (con la fecha y una nota) o <b>«La quiero hacer»</b>.</p><button type="button" class="btn btn-1" data-ir="#rutas">${ico("lista")}Ver las rutas</button></div>`}
    ${copiaPendiente() ? `<div class="copia-aviso">${ico("aviso")}<p><b>Guarda una copia.</b> ${ultimaCopia().t ? `La última es del ${esc(new Date(ultimaCopia().t).toLocaleDateString("es-ES"))}` : "Aún no tienes ninguna"} y lo que apuntas solo está en este móvil.</p><button type="button" class="btn btn-2" id="mis-copia-ya">Guardar ahora</button></div>` : ""}
    ${Q.length ? `<h2 class="seccion">Las que quiero hacer (${Q.length})</h2><ul class="tarjetas">${Q.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${H.length ? `<h2 class="seccion">Hechas (${H.length})</h2>${porMeses(H).map(([mes, L]) => `<h3 class="mes">${esc(mes)} <span>${L.length === 1 ? "1 ruta" : L.length + " rutas"} · ${nf(L.reduce((t, r) => t + (r.km || 0), 0), 0)} km</span></h3><ul class="tarjetas">${L.map(r => { const h = S.h[r.id];
      return tarjeta(r, "#mis", `<span class="tj-f">${h.f ? esc(fechaCorta(h.f)) : "Sin fecha"}${h.con ? " · con " + esc(h.con) : ""}</span>${h.nota ? `<span class="tj-nota">${esc(h.nota)}</span>` : ""}`); }).join("")}</ul>`).join("")}` : ""}
    ${H.length ? sellosHtml(H) + zonasHtml(H) : ""}
    ${O.length ? `<h2 class="seccion">Guardadas para sin conexión (${O.length})</h2><ul class="tarjetas">${O.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${pendientes.length ? `<h2 class="seccion">Descargas por completar (${pendientes.length})</h2><ul class="tarjetas">${pendientes.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${huerfanas ? `<p class="ayuda">${huerfanas === 1 ? "Una ruta que marcaste ya no está" : huerfanas + " rutas que marcaste ya no están"} en senderosdealmeria.es. Tus notas se conservan en la copia.</p>` : ""}
    <div class="copia-caja"><h2>Tu copia</h2>
      <p class="ayuda">Lo que marcas solo está en este móvil: guarda una copia de vez en cuando.${ultimaCopia().t ? ` La última, el ${esc(new Date(ultimaCopia().t).toLocaleDateString("es-ES"))}.` : ""}</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="mis-copia">Guardar una copia</button><label class="btn btn-3" for="mis-recuperar">Recuperar una copia</label></div>
      <input type="file" id="mis-recuperar" accept="application/json,.json" class="sr-only">
      <details class="aj-det"><summary>Más información</summary><p class="ayuda">La copia lleva las rutas marcadas, sus fechas y notas. Puedes dejarla en Archivos de iCloud. Al recuperarla en otro móvil se junta con lo que haya; las fichas para usar sin conexión se descargan de nuevo.</p></details></div>
  </section>`;
  $("#mis-copia").onclick = guardarCopia;
  const ya = $("#mis-copia-ya"); if (ya) ya.onclick = guardarCopia;
  $("#mis-recuperar").onchange = e => recuperarCopia(e.target.files[0]);
}

// Las hechas, como un diario: «Noviembre de 2026»
function porMeses(H){
  const M = new Map();
  for (const r of H){ const f = S.h[r.id].f, k = f ? MESES[+f.slice(5, 7) - 1].replace(/^./, c => c.toUpperCase()) + " de " + f.slice(0, 4) : "Sin fecha"; if (!M.has(k)) M.set(k, []); M.get(k).push(r); }
  return [...M];
}
// Primero las zonas empezadas; las demás, plegadas
function zonasHtml(H){
  const Z = ZONAS.map(z => [z, H.filter(r => r.zona === z).length, R.filter(r => r.zona === z).length]), con = Z.filter(z => z[1]).sort((a, b) => b[1] / b[2] - a[1] / a[2]), sin = Z.filter(z => !z[1]);
  return `<h2 class="seccion">Por zonas</h2><ul class="zonas-prog">${con.map(([z, n, t]) => `<li><span class="zp-t"><b>${esc(z)}</b> <span>${n} de ${t}</span></span><span class="barra" aria-hidden="true"><i style="width:${Math.max(3, Math.round(n / t * 100))}%"></i></span></li>`).join("")}</ul>
    ${sin.length ? `<details class="aj-det"><summary>${sin.length === 1 ? "Una zona" : sin.length + " zonas"} sin empezar</summary><p class="ayuda">${sin.map(([z, , t]) => `${esc(z)} (${t} rutas)`).join(" · ")}</p></details>` : ""}`;
}
// Sellos: siempre con icono y texto; debajo, el siguiente y lo que falta
function sellos(H){
  const n = H.length, kms = H.reduce((t, r) => t + (r.km || 0), 0), nz = new Set(H.map(r => r.zona)).size, mar = H.filter(r => r.mar).length, L = [];
  for (const x of [1, 5, 10, 25, 50, R.length]) L.push([x === 1 ? "Primera ruta" : x === R.length ? "Todas las rutas" : x + " rutas", n, x, "rutas"]);
  for (const x of [50, 100, 250, 500]) L.push([x + " km", Math.floor(kms), x, "km"]);
  L.push(["Una de cada zona", nz, ZONAS.length, "zonas"], ["5 junto al mar", mar, 5, "junto al mar"]);
  for (const z of ZONAS){ const t = R.filter(r => r.zona === z).length; L.push([z + " entera", H.filter(r => r.zona === z).length, t, "de sus rutas"]); }
  return L.map(([nom, v, meta, u]) => ({nom, v, meta, u, si: v >= meta}));
}
function sellosHtml(H){
  const L = sellos(H), si = L.filter(s => s.si), sig = L.filter(s => !s.si && s.v).sort((a, b) => b.v / b.meta - a.v / a.meta)[0];
  return `<h2 class="seccion">Sellos (${si.length})</h2><ul class="sellos">${si.map(s => `<li>${ico("medalla")}<b>${esc(s.nom)}</b></li>`).join("")}</ul>${sig ? `<p class="ayuda">El siguiente: <b>${esc(sig.nom)}</b> (llevas ${sig.v} de ${sig.meta}).</p>` : ""}`;
}

/* ---------- Copia de lo guardado ---------- */
// Se recuerda si hay 3 rutas o más y no hay copia, si has apuntado 5 desde la última o si han pasado 60 días con algo nuevo
function ultimaCopia(){ const c = store.get("senderos-copia", null); return c && typeof c === "object" ? c : {t: +c || 0, n: 0, m: +c || 0}; }
function copiaPendiente(){
  const c = ultimaCopia(), H = Object.values(S.h), nuevas = H.filter(h => (h.m || h.t || 0) > c.t).length;
  return !c.t ? H.length >= 3 : nuevas >= 5 || (nuevas > 0 && Date.now() - c.t > 60 * 864e5);
}
async function guardarCopia(){
  const nombre = `Senderos - copia ${hoyISO()}.json`;
  const file = new File([JSON.stringify({app: "senderos", version: VERSION, fecha: new Date().toISOString(), datos: {esq: ESQUEMA, h: S.h, q: S.q}}, null, 1)], nombre, {type: "application/json"});
  try {
    if (navigator.canShare && navigator.canShare({files: [file]})){ await navigator.share({files: [file], title: "Copia de Senderos"}); }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
    store.set("senderos-copia", {t: Date.now(), n: Object.keys(S.h).length}); aviso("✓ Copia guardada."); if (ruta() === "#mis") refrescar();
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
    if (Number.isFinite(+v.m) && +v.m > 0) r.h[id].m = +v.m;
  }
  for (const id of Object.keys(ob(d.q))) if (/^\d+$/.test(id)){ const v = d.q[id]; r.q[id] = v && typeof v.d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.d) ? {d: v.d} : 1; }
  return r;
}
async function recuperarCopia(file){
  if (!file) return;
  try {
    const j = JSON.parse(await file.text());
    if (!j || j.app !== "senderos" || !j.datos) throw new Error("no es una copia de Senderos");
    const nuevo = limpiarDatos(j.datos), nH = Object.keys(nuevo.h).length, nQ = Object.keys(nuevo.q).length;
    // Si una ruta está en los dos sitios, se queda lo último que se escribió. Las copias antiguas no llevan la hora del cambio: vale la fecha de la copia
    const hora = (h, tope) => h.m || Math.max(h.t || 0, tope || 0), fCopia = Date.parse(j.fecha) || 0;
    const distintas = Object.keys(nuevo.h).filter(id => S.h[id] && ["f", "con", "nota"].some(k => (S.h[id][k] || "") !== (nuevo.h[id][k] || "")));
    const mias = new Set(distintas.filter(id => S.h[id].m ? S.h[id].m > hora(nuevo.h[id], fCopia) : !nuevo.h[id].m && (S.h[id].nota || "").length > (nuevo.h[id].nota || "").length));
    ventana(`<h2>¿Recuperar esta copia?</h2><p>Es del ${esc(new Date(j.fecha).toLocaleDateString("es-ES"))} y tiene ${nH} ${nH === 1 ? "ruta hecha" : "rutas hechas"} y ${nQ} que querías hacer.</p>
      <p>Se juntará con lo que ya tienes en este móvil.${distintas.length ? ` Hay ${distintas.length === 1 ? "una ruta apuntada de forma distinta" : distintas.length + " rutas apuntadas de forma distinta"} en los dos sitios: se queda lo más reciente${mias.size ? ` (${mias.size === 1 ? "en una" : "en " + mias.size}, lo de este móvil)` : ""}.` : ""}</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="rc-si">Recuperar</button><button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>`, "Recuperar copia");
    $("#rc-si").onclick = () => { for (const id of Object.keys(nuevo.h)) if (!mias.has(id)) S.h[id] = nuevo.h[id];
      for (const id of Object.keys(nuevo.q)) if (!S.q[id] || !S.q[id].d) S.q[id] = nuevo.q[id]; for (const id of Object.keys(S.h)) delete S.q[id]; guardar(); cerrarVentana(true); refrescar(); aviso("✓ Copia recuperada."); };
  } catch(e){ aviso("Ese archivo no es una copia de Senderos."); }
}
