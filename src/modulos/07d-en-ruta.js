/* ---------- En ruta: el GPS te sigue por el recorrido, con la pantalla encendida ---------- */
let VIVA = null;     // {r, t, yo, pos, fuera, max, watch, lock, despierta, llegada}
const FUERA_M = 60;  // a partir de aquí se avisa de que te has salido (o del error del GPS, si es mayor)
function abrirViva(r, t){
  if (!navigator.geolocation){ aviso("Este navegador no sabe dónde estás."); return; }
  cerrarViva();
  VIVA = {r, t, yo: null, pos: null, fuera: 0, max: 0, despierta: true, foco: document.activeElement};
  const d = document.createElement("div"); d.id = "viva"; d.className = "viva"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "En ruta: " + r.corto);
  d.innerHTML = `<div class="vv-cab"><b>${esc(r.corto)}</b><button type="button" class="btn-112" id="vv-112" aria-label="112: ayuda en una emergencia">112</button><button type="button" class="btn btn-2" id="vv-fin">Terminar</button></div>
    <div class="vv-sig" id="vv-sig" role="status" aria-live="polite"><p class="vv-d">Buscando el GPS…</p><p>Puede tardar un poco al aire libre.</p></div>
    <div class="vv-plano" id="vv-plano">${planoRecorrido({r, t})}</div>
    <div class="vv-pie"><p id="vv-datos"></p><button type="button" class="btn btn-3" id="vv-luz" aria-pressed="true"></button></div>`;
  document.body.appendChild(d); document.body.style.overflow = "hidden";
  $("#main").inert = $("#tabs").inert = $("#cab").inert = true;
  $("#vv-fin").onclick = () => cerrarViva(true);
  $("#vv-112").onclick = () => abrir112(r);
  $("#vv-luz").onclick = () => { VIVA.despierta = !VIVA.despierta; pantallaEncendida(); };
  $("#vv-fin").focus();
  pantallaEncendida();
  VIVA.watch = navigator.geolocation.watchPosition(p => pasoViva({lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy, t: Date.now()}),
    e => { if (!VIVA) return; if (e.code === 1 || !VIVA.yo) $("#vv-sig").innerHTML = `<p class="vv-d">Sin GPS</p><p>${esc(FALLO_POS(e))}</p>`; }, {enableHighAccuracy: true, maximumAge: 2000, timeout: 30000});
}
async function pantallaEncendida(){
  const v = VIVA, b = $("#vv-luz"); if (!v || !b) return;
  const pinta = () => { b.hidden = !navigator.wakeLock; b.setAttribute("aria-pressed", !!v.lock); b.textContent = v.lock ? "Pantalla encendida: dejar que se apague" : "Mantener la pantalla encendida"; };
  if (v.despierta && !v.lock && navigator.wakeLock && document.visibilityState === "visible"){
    try { const l = await navigator.wakeLock.request("screen"); if (VIVA !== v){ l.release(); return; } v.lock = l; l.addEventListener("release", () => { if (v.lock === l) v.lock = null; if (VIVA === v && $("#vv-luz")) pinta(); }); } catch(e){}
  } else if (!v.despierta && v.lock){ const l = v.lock; v.lock = null; l.release().catch(() => {}); }
  pinta();
}
document.addEventListener("visibilitychange", () => { if (VIVA && document.visibilityState === "visible") pantallaEncendida(); });
function pasoViva(pos){
  const v = VIVA; if (!v || !$("#viva")) return;
  const {r, t} = v, dentro = v.yo && v.yo.dist < 300, y = situar(pos, t, dentro ? v.yo.km : v.max || null), lejos = Math.max(FUERA_M, Math.min(150, pos.acc || 0));
  POS = pos; v.pos = pos; v.yo = y;
  const estaba = v.fuera >= 2;
  v.fuera = y.dist > lejos ? v.fuera + 1 : 0;
  const fuera = v.fuera >= 2;
  if (!v.fuera) v.max = Math.max(v.max, y.km);
  if (fuera && !estaba && navigator.vibrate) navigator.vibrate([300, 150, 300]);
  const i = t.w.findIndex(w => w.km > y.km + 0.02), w = t.w[i], w2 = t.w[i + 1], c = $("#vv-sig");
  const fin = !fuera && t.km - y.km < 0.06 && v.max > t.km * 0.6;
  const soloIda = !t.circular && r.km > t.km * 1.5;      // el recorrido es la ida y la ficha cuenta también la vuelta
  let h;
  if (fuera) h = `<p class="vv-d">${ico("aviso")}${v.max || y.dist < 300 ? "Fuera del camino" : "Lejos de la ruta"}</p><p>Estás a <b>${metrosTxt(y.dist)}</b>. El camino queda al <b>${y.rumbo}</b>.</p>`;
  else if (fin) h = `<p class="vv-d">Has llegado</p><p>${soloIda ? `${nf(t.km)} km. La vuelta es por el mismo camino.` : `${nf(t.km)} km. ¡Bien hecho!`}</p>${hecha(r) ? "" : `<button type="button" class="btn btn-1" id="vv-hecha">${ico("check")}Apuntarla como hecha</button>`}`;
  else if (w) h = `<p class="vv-d">En ${metrosTxt((w.km - y.km) * 1000)}</p><p class="vv-n"><span class="ps-n">${i + 1}</span> <b>${esc(w.n)}</b></p>${w2 ? `<p class="vv-l">Después, a ${metrosTxt((w2.km - w.km) * 1000)}: ${esc(w2.n)}</p>` : ""}`;
  else if (!t.w.length) h = `<p class="vv-d">Quedan ${metrosTxt((t.km - y.km) * 1000)}</p><p>Vas por el camino. Sigue la línea del plano.</p>`;
  else h = `<p class="vv-d">Llegando al final</p>`;
  c.classList.toggle("fuera", fuera);
  if (c.innerHTML !== h){ c.innerHTML = h; const b = $("#vv-hecha"); if (b) b.onclick = () => { cerrarViva(); marcarHecha(r); }; }
  $("#vv-plano").innerHTML = planoRecorrido({r, t, sel: !fuera && w ? i : null, yo: y});
  const km = fuera ? v.max : y.km;      // fuera del camino, lo último que se anduvo por él
  const queda = r.horas ? r.horas * Math.max(0, 1 - km / (soloIda ? t.km * 2 : t.km)) : null, s = sol(pos.lat, pos.lng, new Date()), llega = queda != null ? new Date(Date.now() + queda * HORA) : null, noche = llega && llega > s.pone && new Date() < s.pone;
  $("#vv-datos").innerHTML = `Km <b>${nf(km)}</b> de ${nf(t.km)}${fuera ? "" : ` · <b>${nf(y.e, 0)}</b> m`}${queda != null ? ` · quedan unas <b>${horasCorto(Math.max(5 / 60, Math.round(queda * 12) / 12)).replace(/ /g, "\u00a0")}</b>` : ""} · anochece a las <b>${horaTxt(s.pone)}</b>${noche ? `<br><b>${ico("aviso")}A este paso se hace de noche antes de llegar.</b>` : ""}${pos.acc > 50 ? `<br>GPS poco preciso ahora (± ${nf(Math.round(pos.acc), 0)} m)` : ""}`;
}
function cerrarViva(foco){
  const v = VIVA; if (!v) return;
  VIVA = null;
  if (v.watch != null) navigator.geolocation.clearWatch(v.watch);
  if (v.lock) v.lock.release().catch(() => {});
  $("#viva")?.remove(); document.body.style.overflow = "";
  for (const s of ["#main", "#tabs", "#cab"]) $(s).inert = false;
  if (REC && REC.t === v.t && v.yo){ REC.yo = null; }
  if (foco && v.foco && v.foco.isConnected) v.foco.focus({preventScroll: true});
}
