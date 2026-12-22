/* ---------- Novedades ---------- */
function verNovedades(desdeV){
  const L = NOVEDADES.filter(([v]) => !desdeV || IK.verCmp(v, desdeV) > 0).slice(0, 4);
  ventana(`<h2>${desdeV ? "¡La app se ha actualizado!" : "Novedades"}</h2>${L.map(([v, it]) => `<h3 style="margin-top:12px">Versión ${v}</h3><ul>${it.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Novedades");
}
// La actualización no corta nada a medias: espera si hay una ventana abierta o se está escribiendo
const enCurso = () => !!$("#dlg") || !!$("#viva") || !!bajandoVarias || (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));

/* ---------- Arranque ---------- */
if (Object.keys(S.off).length) revisarDescargas().finally(render); else render();
IK.init({nombre: "Senderos", clave: "senderos", version: VERSION, esInicio: () => ruta() === "#inicio"});
IK.autoActualizar({version: VERSION, enDibujo: enCurso});
(function(){
  const vista = store.get("senderos-version", null);
  store.set("senderos-version", VERSION);
  if (vista && IK.verCmp(VERSION, vista) > 0) setTimeout(() => verNovedades(vista), 700);
})();
if (IK.EN_WEB && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));

// En segundo plano, con la app quieta, se guardan las fotos pequeñas de las rutas (unos 2 MB, una sola vez)
// para que la lista salga completa aunque no haya cobertura. No se hace con el ahorro de datos activado.
(function(){
  if (!IK.EN_WEB || !("serviceWorker" in navigator) || !window.caches || store.get("senderos-fotos", 0) >= 1) return;
  if (navigator.connection && navigator.connection.saveData) return;
  const L = R.filter(r => r.f).map(r => fotoUrl(r, 480));
  async function bajar(){
    if (!navigator.serviceWorker.controller) return;
    let mal = 0;
    for (let i = 0; i < L.length; i += 3){
      if (enCurso()){ mal++; break; }
      const res = await Promise.all(L.slice(i, i + 3).map(u => fetch(u).then(x => x.ok).catch(() => false)));
      mal += res.filter(x => !x).length;
      await new Promise(ok => setTimeout(ok, 150));
    }
    if (!mal) store.set("senderos-fotos", 1);
  }
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 0)))(bajar), 8000);
})();
