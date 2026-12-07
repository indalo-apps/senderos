/* ---------- Mapa de la provincia ---------- */
// Proyección sencilla (equirectangular corregida a la latitud de Almería), la misma con la que se hizo datos/mapa.json
const proy = (lat, lng) => [(lng - MAPA.L0) * MAPA.c * MAPA.k, (MAPA.B1 - lat) * MAPA.k];
for (const r of R) if (r.lat != null){ [r.x, r.y] = proy(r.lat, r.lng); }
const CON_PUNTO = R.filter(r => r.x != null);
let VB = null, VER_MAPA = store.get("senderos-ver-mapa", ""), SEL = null;
const VER_OPC = {"": "Todas", pendientes: "Sin hacer", quiero: "Las que quiero hacer", hechas: "Hechas", filtros: "Con mis filtros"};
if (!(VER_MAPA in VER_OPC)) VER_MAPA = "";
// Capa del mapa: el topográfico y el satélite del IGN necesitan conexión; sin ella se ve el dibujo de la provincia
const CAPAS = {topo: "Topográfico", sat: "Satélite", dibujo: "Dibujo"};
let CAPA = store.get("senderos-capa", "topo"); if (!(CAPA in CAPAS)) CAPA = "topo";
let ENFOQUE = null, LM = null, FALLO_REAL = "";
const ROTULOS = [
  ["Mar Mediterráneo", 36.645, -2.45, "mar"], ["GRANADA", 37.62, -3.16, "vec", "start"], ["MURCIA", 37.88, -1.60, "vec", "end"],
  ["Sierra Nevada", 37.11, -2.97, "z"], ["Filabres", 37.27, -2.48, "z"], ["Sierra de Gádor", 36.92, -2.74, "z"], ["Cabo de Gata", 36.80, -2.13, "z"], ["Los Vélez", 37.67, -2.17, "z"], ["Tabernas", 37.06, -2.36, "z"],
];
const ROT_POS = ROTULOS.map(([t, la, lo, c, an]) => { const [x, y] = proy(la, lo); return [t, x, y, c, an]; });
function rutasMapa(){
  if (VER_MAPA === "filtros"){ const ok = new Set(filtrar().map(r => r.id)); return CON_PUNTO.filter(r => ok.has(r.id)); }
  return CON_PUNTO.filter(r => !VER_MAPA || (VER_MAPA === "pendientes" ? !hecha(r) : VER_MAPA === "hechas" ? hecha(r) : quiero(r)));
}
// Encuadre que deja a la vista unas rutas (o toda la provincia)
function encuadre(L, minW = MAPA.W / 10){
  if (!L.length) return [0, 0, MAPA.W, MAPA.H];
  const xs = L.map(p => p.x), ys = L.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const w = Math.min(MAPA.W, Math.max((x1 - x0) * 1.6 + 80, ((y1 - y0) * 1.6 + 80) * MAPA.W / MAPA.H, minW)), h = w * MAPA.H / MAPA.W;
  return [Math.min(MAPA.W - w, Math.max(0, (x0 + x1) / 2 - w / 2)), Math.min(MAPA.H - h, Math.max(0, (y0 + y1) / 2 - h / 2)), w, h];
}
// Desde la ficha: el mapa acercado a esa ruta, con su tarjeta
function verEnMapa(r){
  if (!rutasMapa().includes(r)) VER_MAPA = "";
  store.set("senderos-ver-mapa", VER_MAPA);
  SEL = r.id; ENFOQUE = {r}; VB = encuadre([r], MAPA.W / 3.5);
  VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1] + VB[3] * 0.18));   // la ruta, en la parte de arriba: abajo va su tarjeta
  store.set("senderos-vb", VB);
  desde = "#mapa"; store.set("senderos-desde", desde); ir("#mapa");
}
// Desde Rutas: las rutas que salen con los filtros puestos
function verFiltradasEnMapa(){
  VER_MAPA = hayFiltros() ? "filtros" : ""; store.set("senderos-ver-mapa", VER_MAPA);
  SEL = null; ENFOQUE = {lista: 1}; VB = encuadre(rutasMapa(), MAPA.W / 6); store.set("senderos-vb", VB);
  ir("#mapa");
}
const usarReal = () => CAPA !== "dibujo" && typeof L !== "undefined" && L.markerClusterGroup && navigator.onLine !== false && !FALLO_REAL;
function pintarMapa(m){
  if (LM){ try { LM.remove(); } catch(e){} LM = null; }
  const real = usarReal();
  const [ax, ay] = proy(36.8403, -2.4679);
  if (VER_MAPA === "filtros" && !hayFiltros()) VER_MAPA = "";
  const opc = Object.entries(VER_OPC).filter(([v]) => v !== "filtros" || hayFiltros());
  m.innerHTML = `<section class="pantalla pantalla-mapa"><h1>Mapa</h1>
    <p class="sub sub-1">Toca un punto para ver su ruta; un número, para acercarte.</p>
    <div class="chips" role="group" aria-label="Qué rutas se ven">${opc.map(([v, t]) => `<button type="button" data-ver="${v}" aria-pressed="${VER_MAPA === v}">${esc(t)}${v === "filtros" ? ` (${filtrar().filter(r => r.x != null).length})` : ""}</button>`).join("")}</div>
    <div class="mapa-caja${real ? " real" : ""}" id="mapa-caja">
      ${real ? `<div id="mapa-l" class="mapa-l" style="aspect-ratio:${MAPA.W}/${MAPA.H}" role="region" aria-label="Mapa ${CAPA === "sat" ? "con la foto de satélite" : "topográfico"} de Almería con la salida de cada ruta. Debajo está la lista de las rutas que se ven."></div>` : `<svg id="mapa-svg" viewBox="0 0 ${MAPA.W} ${MAPA.H}" role="img" aria-label="Mapa de la provincia de Almería con la salida de cada ruta. Debajo está la lista de las rutas que se ven.">
        <defs><pattern id="olas" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 8h16" class="m-ola"/></pattern></defs>
        <rect x="-500" y="-500" width="${MAPA.W + 1000}" height="${MAPA.H + 1000}" class="m-mar"/><rect x="-500" y="-500" width="${MAPA.W + 1000}" height="${MAPA.H + 1000}" fill="url(#olas)"/>
        <path class="m-vec" d="${MAPA.vecinas}"/>
        <path class="m-halo" d="${MAPA.almeria}"/><path class="m-tierra" d="${MAPA.almeria}"/>
        <g class="m-rot" aria-hidden="true">${ROT_POS.map(([t, x, y, c, an]) => `<text class="${c}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="${an || "middle"}">${esc(t)}</text>`).join("")}
          <circle class="m-ciudad" cx="${ax}" cy="${ay}" r="6"/><text class="ciudad" x="${ax + 12}" y="${ay + 6}">Almería</text></g>
        <g id="m-puntos"></g><g id="m-yo"></g></svg>`}
      <div class="mapa-zoom" role="group" aria-label="Mover el mapa">
        <button type="button" id="z-mas" aria-label="Acercar">${ico("mas")}</button><button type="button" id="z-menos" aria-label="Alejar">${ico("menos")}</button>
        <button type="button" id="z-todo" aria-label="Ver toda la provincia">${ico("ampliar")}</button><button type="button" id="z-yo" aria-label="Dónde estoy">${ico("ubicacion")}</button></div>
      <div class="mapa-sel" id="mapa-sel" aria-live="polite"></div>
    </div>
    <div class="capas" role="group" aria-label="Tipo de mapa"><span class="capas-t" aria-hidden="true">Ver:</span>${Object.entries(CAPAS).map(([v, t]) => `<button type="button" data-capa="${v}" aria-pressed="${CAPA === v}">${t}</button>`).join("")}</div>
    <p class="ayuda" id="mapa-msg" aria-live="polite">${FALLO_REAL && CAPA !== "dibujo" ? esc(FALLO_REAL) : ""}</p>
    <div class="leyenda">
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" class="lg-p"/></svg>Por hacer</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" class="lg-h"/><path d="m6.5 11 3 3 6-6.5" class="lg-ck"/></svg>Hecha</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><path d="m11 1.8 2.6 5.6 6.1.7-4.5 4.2 1.2 6L11 15.3l-5.4 3 1.2-6L2.3 8.1l6.1-.7z" class="lg-q"/></svg>La quiero hacer</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" class="lg-g"/><text x="11" y="15" text-anchor="middle" class="lg-n">4</text></svg>Varias juntas</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" class="lg-yo1"/><circle cx="11" cy="11" r="4" class="lg-yo2"/></svg>Tú</span>
    </div>
    <details class="lista-mapa"><summary id="mapa-n">Rutas que se ven en el mapa</summary><ul class="tarjetas" id="mapa-lista"></ul></details>
    <p class="credito">${real ? `Mapa: © Instituto Geográfico Nacional (IGN), ${CAPA === "sat" ? "PNOA" : "Mapa Topográfico Nacional"}, licencia CC BY 4.0. Visor: Leaflet.` : "Límites provinciales: Code for America (click_that_hood, licencia MIT)."} Situación de las rutas: mapa de senderosdealmeria.es.</p>
  </section>`;
  $$(".capas [data-capa]").forEach(b => b.onclick = () => { CAPA = b.dataset.capa; store.set("senderos-capa", CAPA); if (CAPA !== "dibujo") FALLO_REAL = ""; pintarMapa(m); });
  if (real) mapaReal();
  else { VB = store.get("senderos-vb", null) || [0, 0, MAPA.W, MAPA.H]; puntosMapa(); gestosMapa(); }
  ENFOQUE = null; pintarSel();
  deslizable($(".chips"));
  const elegido = $('.chips [aria-pressed="true"]'); if (elegido && elegido.offsetLeft > $(".chips").clientWidth - 60) $(".chips").scrollLeft = elegido.offsetLeft - 20;
}
function escalaPx(){ const svg = $("#mapa-svg"); return svg && svg.clientWidth ? svg.clientWidth / VB[2] : 0.4; }
const escalaPunto = () => PREF.letra === "muy" ? 1.25 : 1;
let gruposMapa = [], centrosMapa = [];
const radioGrupo = n => 14 + Math.min(n, 12) * .45;
function agrupar(L, rPx, k){
  const lim = 2 * rPx / k, grupos = [];
  for (const p of L){ const g = grupos.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < lim); g ? g.push(p) : grupos.push([p]); }
  const centro = g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length];
  const radio = g => g.length === 1 ? rPx * 1.2 : radioGrupo(g.length) * escalaPunto();
  for (let cambio = true; cambio;){
    cambio = false;
    for (let i = 0; i < grupos.length && !cambio; i++) for (let j = i + 1; j < grupos.length && !cambio; j++){
      const a = centro(grupos[i]), b = centro(grupos[j]);
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) * k < radio(grupos[i]) + radio(grupos[j])){ grupos[i] = grupos[i].concat(grupos.splice(j, 1)[0]); cambio = true; }
    }
  }
  return grupos;
}
function puntosMapa(){
  if (LM) return puntosReal();
  const svg = $("#mapa-svg"); if (!svg) return;
  svg.setAttribute("viewBox", VB.join(" "));
  const k = escalaPx(), ms = escalaPunto(), rPx = (VB[2] > MAPA.W / 1.6 ? 7.5 : 9.5) * ms, r = rPx / k;
  const L = rutasMapa().sort((a, b) => hecha(a) - hecha(b));
  const nombres = VB[2] <= MAPA.W / 2;
  const dentro = p => p.x > VB[0] - 30 && p.x < VB[0] + VB[2] + 30 && p.y > VB[1] - 30 && p.y < VB[1] + VB[3] + 30;
  // Las rutas hechas y las que quieres hacer no se agrupan nunca: siempre se ve su ✓ o su ★ (se pintan encima)
  const marcadas = L.filter(r => hecha(r) || quiero(r));
  gruposMapa = agrupar(L.filter(r => !hecha(r) && !quiero(r)), rPx, k).concat(marcadas.map(r => [r]));
  // Centro de cada grupo; los grupos se apartan de las ✓ y ★ para que no las tapen
  const centros = gruposMapa.map(g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length]);
  const rMarca = r * 1.85 + 3 / k;
  for (let vuelta = 0; vuelta < 4; vuelta++) gruposMapa.forEach((g, i) => {
    if (g.length < 2) return;
    const R0 = radioGrupo(g.length) * ms / k;
    for (const p of marcadas){
      const dx = centros[i][0] - p.x, dy = centros[i][1] - p.y, d = Math.hypot(dx, dy) || 1e-6, min = R0 + rMarca;
      if (d < min){ const f = (min - d) / d; centros[i][0] += dx * f || min; centros[i][1] += dy * f; }
    }
  });
  centrosMapa = centros;
  const sueltos = [];
  const dib = gruposMapa.map((g, i) => {
    if (g.length === 1){ sueltos.push(g[0]); return punto(g[0]); }
    const [cx, cy] = centros[i];
    const R0 = radioGrupo(g.length) * ms / k, fs = 14 * ms / k, nh = g.filter(hecha).length;
    const marca = nh ? `<path class="g-ck" d="M${cx + R0 * .45} ${cy - R0 * .95} l${R0 * .22} ${R0 * .24} l${R0 * .42} -${R0 * .46}" style="stroke-width:${2.4 / k}"/>` : "";
    return `<g class="m-g${nh === g.length ? " todo" : ""}"><circle class="f" cx="${cx}" cy="${cy}" r="${R0}" style="stroke-width:${2.6 / k}"/><text class="cn" x="${cx}" y="${cy + fs * .36}" font-size="${fs}">${g.length}</text>${marca}</g>`;
  });
  function punto(p){
    const sel = SEL === p.id ? " sel" : "", w = 2.2 / k;
    if (hecha(p)){ const rh = r * 1.4; return `<g class="m-p h${sel}"><circle class="f" cx="${p.x}" cy="${p.y}" r="${rh}" style="stroke-width:${w}"/><path class="ck" d="M${p.x - rh * .5} ${p.y} l${rh * .33} ${rh * .35} l${rh * .6} -${rh * .66}" style="stroke-width:${2.6 / k}"/></g>`; }
    if (quiero(p)){ const s = r * 1.85; return `<g class="m-p q${sel}"><path class="f" transform="translate(${p.x} ${p.y}) scale(${s / 10})" d="M0-10 2.6-3.6 9.5-2.9 4.3 1.8 5.9 8.6 0 5.1-5.9 8.6-4.3 1.8-9.5-2.9-2.6-3.6z" style="stroke-width:${w / (s / 10)}"/></g>`; }
    return `<g class="m-p${sel}"><circle class="f" cx="${p.x}" cy="${p.y}" r="${r}" style="stroke-width:${w}"/></g>`;
  }
  // Rótulos con el mismo tamaño en pantalla, colocados donde no pisan puntos ni se salen del mapa
  const TAM = {z: 13, vec: 11, mar: 13, ciudad: 12.5};
  const obst = gruposMapa.map((g, i) => [centros[i][0], centros[i][1], (g.length > 1 ? radioGrupo(g.length) * ms : rPx * 1.85) / k]);
  const puestos = [];
  $$(".m-rot text").forEach(t => {
    const c = t.getAttribute("class"), fs = (TAM[c] || 12) * ms / k;
    t.style.fontSize = fs + "px";
    if (c === "z") t.style.strokeWidth = 3 / k + "px";
    if (c !== "z" && c !== "ciudad") return;
    if (!t.dataset.x){ t.dataset.x = t.getAttribute("x"); t.dataset.y = t.getAttribute("y"); }
    const x0 = +t.dataset.x, y0 = +t.dataset.y, w = t.textContent.length * fs * .56, h = fs * 1.1;
    const izq = c === "ciudad";                       // «Almería» se escribe a la derecha de su punto
    let mejor = [x0, y0], pm = 1e9;
    for (const [dx, dy] of [[0, 0], [0, -22], [0, 22], [-38, 0], [38, 0], [-34, -20], [34, -20], [-34, 20], [34, 20], [0, -42], [0, 42], [-60, 0], [60, 0], [-50, -40], [50, -40], [-50, 40], [50, 40], [0, -62], [0, 62], [-80, 0], [80, 0], [-70, -28], [70, -28], [-70, 28], [70, 28]]){
      const cx = x0 + dx / k, cy = y0 + dy / k;
      const L = izq ? cx : cx - w / 2, Rr = L + w, T = cy - h * .8, B = cy + h * .25;
      let n = obst.filter(([ox, oy, orr]) => ox + orr > L && ox - orr < Rr && oy + orr > T && oy - orr < B).length * 10;
      if (L < VB[0] + 6 / k || Rr > VB[0] + VB[2] - 54 / k || T < VB[1] + 4 / k || B > VB[1] + VB[3] - 4 / k) n += 25;   // fuera, o bajo los botones
      n += Math.hypot(dx, dy) / 18;
      n += puestos.filter(([a, b, c, d]) => a < Rr && c > L && b < B && d > T).length * 15;   // ni encima de otro rótulo
      if (n < pm){ pm = n; mejor = [cx, cy]; }
    }
    t.setAttribute("x", mejor[0].toFixed(1)); t.setAttribute("y", mejor[1].toFixed(1));
    { const L = izq ? mejor[0] : mejor[0] - w / 2; puestos.push([L, mejor[1] - h * .8, L + w, mejor[1] + h * .25]); }
  });
  $("#m-puntos").innerHTML = dib.join("") + (nombres ? sueltos.filter(dentro).map(p => `<text class="m-t" x="${p.x + r * 1.3}" y="${p.y + 4.5 / k}" font-size="${12.5 * ms / k}" stroke-width="${3.5 / k}" aria-hidden="true">${esc(p.corto)}</text>`).join("") : "");
  pintarYo();
  // lista de las que se ven
  const vis = L.filter(dentro).sort((a, b) => ordenAZ(a.nombre, b.nombre));
  $("#mapa-n").textContent = `Rutas que se ven en el mapa (${vis.length})`;
  const lista = $("#mapa-lista"); if (lista && lista.closest("details").open) lista.innerHTML = vis.map(p => tarjeta(p, "#mapa")).join("");
}
function pintarYo(){
  if (LM) return pintarYoReal();
  const g = $("#m-yo"); if (!g) return;
  if (!POS){ g.innerHTML = ""; return; }
  const [x, y] = proy(POS.lat, POS.lng), k = escalaPx();
  g.innerHTML = `<circle class="yo1" cx="${x}" cy="${y}" r="${12 / k}" style="stroke-width:${2.5 / k}"/><circle class="yo2" cx="${x}" cy="${y}" r="${5 / k}"/>`;
}
function pintarSel(){
  const c = $("#mapa-sel"); if (!c) return;
  const r = SEL && RID[SEL];
  c.innerHTML = r ? `<ul class="tarjetas">${tarjeta(r, "#mapa")}</ul><button type="button" class="sel-x" id="sel-x" aria-label="Cerrar la ruta elegida">${ico("cerrar")}</button>` : "";
  c.classList.toggle("con", !!r);
  const x = $("#sel-x"); if (x) x.onclick = () => { SEL = null; pintarSel(); puntosMapa(); };
}
function gestosMapa(){
  const svg = $("#mapa-svg");
  const pts = new Map(); let mov = 0, pinch = null;
  const aSvg = (cx, cy) => { const b = svg.getBoundingClientRect(); return [VB[0] + (cx - b.left) / b.width * VB[2], VB[1] + (cy - b.top) / b.height * VB[3]]; };
  function limitar(){
    const minW = MAPA.W / 10; VB[2] = Math.min(MAPA.W, Math.max(minW, VB[2])); VB[3] = VB[2] * MAPA.H / MAPA.W;
    VB[0] = Math.min(MAPA.W - VB[2], Math.max(0, VB[0])); VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1]));
    store.set("senderos-vb", VB); puntosMapa();
  }
  function zoom(f, cx, cy){ const [x, y] = cx == null ? [VB[0] + VB[2] / 2, VB[1] + VB[3] / 2] : aSvg(cx, cy);
    const nw = VB[2] / f; VB = [x - (x - VB[0]) / f, y - (y - VB[1]) / f, nw, nw * MAPA.H / MAPA.W]; limitar(); }
  function acercarA(L){ VB = encuadre(L); limitar(); }
  $$(".chips [data-ver]").forEach(b => b.onclick = () => { VER_MAPA = b.dataset.ver; store.set("senderos-ver-mapa", VER_MAPA);
    $$(".chips [data-ver]").forEach(x => x.setAttribute("aria-pressed", x === b));
    if (SEL && !rutasMapa().some(r => r.id === SEL)){ SEL = null; pintarSel(); }
    if (VER_MAPA === "filtros") acercarA(rutasMapa()); else puntosMapa(); });
  $("#z-mas").onclick = () => zoom(1.6); $("#z-menos").onclick = () => zoom(1 / 1.6); $("#z-todo").onclick = () => { VB = [0, 0, MAPA.W, MAPA.H]; limitar(); };
  $("#z-yo").onclick = async () => {
    const msg = $("#mapa-msg"); msg.textContent = "Buscando dónde estás…";
    try {
      await pedirPosicion();
      const [x, y] = proy(POS.lat, POS.lng);
      if (x < 0 || y < 0 || x > MAPA.W || y > MAPA.H){ msg.textContent = "Estás fuera de la provincia de Almería."; puntosMapa(); return; }
      const w = MAPA.W / 3.5; VB = [x - w / 2, y - w * MAPA.H / MAPA.W / 2, w, w * MAPA.H / MAPA.W]; limitar();
      const cerca = CON_PUNTO.map(r => [r, aMiKm(r)]).sort((a, b) => a[1] - b[1])[0];
      msg.textContent = cerca ? `La ruta más cercana es ${cerca[0].nombre}, a ${nf(cerca[1], cerca[1] < 10 ? 1 : 0)} km en línea recta.` : "";
    } catch(e){ msg.textContent = e.message; }
  };
  $(".lista-mapa").addEventListener("toggle", puntosMapa);
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); mov = 0;
    if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), vb: VB.slice(), c: aSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)}; } });
  svg.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch){
      const [a, b] = [...pts.values()], f = Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, nw = pinch.vb[2] / f;
      VB = [pinch.c[0] - (pinch.c[0] - pinch.vb[0]) / f, pinch.c[1] - (pinch.c[1] - pinch.vb[1]) / f, nw, nw * MAPA.H / MAPA.W]; mov = 99; limitar(); return;
    }
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; mov += Math.abs(dx) + Math.abs(dy);
    if (mov > 8){ const k = escalaPx(); VB[0] -= dx / k; VB[1] -= dy / k; limitar(); }
  });
  const fin = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (e.type === "pointerup" && mov <= 8 && pts.size === 0){
      const [x, y] = aSvg(e.clientX, e.clientY), k = escalaPx(), rad = 26 * escalaPunto() / k;
      const cerca = rutasMapa().map(p => [p, Math.hypot(p.x - x, p.y - y)]).filter(([, d]) => d < rad).sort((a, b) => a[1] - b[1]).map(([p]) => p);
      // un círculo con número se toca donde se ve (puede estar algo apartado de sus rutas)
      const iG = gruposMapa.findIndex((g, i) => g.length > 1 && Math.hypot(centrosMapa[i][0] - x, centrosMapa[i][1] - y) < radioGrupo(g.length) * escalaPunto() / k + 4 / k);
      const marcadaToque = cerca.find(p => hecha(p) || quiero(p));
      if (iG >= 0 && !marcadaToque && VB[2] > MAPA.W / 10 * 1.05){ acercarA(gruposMapa[iG]); return; }
      const grupo = cerca.length ? gruposMapa.find(g => g.length > 1 && g.includes(cerca[0])) : null;
      if (grupo && VB[2] > MAPA.W / 10 * 1.05) acercarA(grupo);
      else if (cerca.length === 1 || (cerca.length && grupo == null)){ SEL = cerca[0].id; puntosMapa(); pintarSel(); }
      else if (!cerca.length && SEL){ SEL = null; puntosMapa(); pintarSel(); }
      else if (cerca.length > 1) elegirCerca(cerca.slice(0, 8));
    }
  };
  svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  svg.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, {passive: false});
}
addEventListener("resize", () => { if (ruta() !== "#mapa") return; if (LM) LM.invalidateSize(); else puntosMapa(); });
// Si se va la conexión con el mapa del IGN abierto, se pasa al dibujo
addEventListener("offline", () => { if (LM && ruta() === "#mapa"){ FALLO_REAL = "Sin conexión: se ve el dibujo de la provincia."; pintarMapa($("#main")); } });
function elegirCerca(L){
  ventana(`<h2>¿Cuál de estas?</h2><p class="sub">Ahí salen varias rutas desde casi el mismo sitio.</p>
    <ul class="tarjetas" data-cierra-al-ir>${L.map(r => tarjeta(r, "#mapa")).join("")}</ul>`, "Rutas cercanas");
}

/* ---------- Mapa real: topográfico y satélite del IGN, con Leaflet ---------- */
const IGN = (servicio, capa) => `https://www.ign.es/wmts/${servicio}?service=WMTS&request=GetTile&version=1.0.0&format=image/jpeg&layer=${capa}&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}`;
const ALM = [[36.62, -3.20], [38.12, -1.58]];   // la provincia, con un poco de margen
let capaPuntos = null, capaMarcadas = null, marcaYo = null, marcadores = {};
function iconoRuta(r){
  const ms = escalaPunto(), sel = SEL === r.id ? " sel" : "", t = Math.round(44 * ms);
  let dib;
  if (hecha(r)) dib = `<svg viewBox="0 0 24 24" class="l-h"><circle cx="12" cy="12" r="10.5"/><path d="m7 12.3 3.3 3.3 6.6-7"/></svg>`;
  else if (quiero(r)) dib = `<svg viewBox="0 0 24 24" class="l-q"><path d="m12 1.8 2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 16.7l-6 3.4 1.4-6.7-5-4.6 6.7-.8z"/></svg>`;
  else dib = `<svg viewBox="0 0 24 24" class="l-ph"><circle cx="12" cy="12" r="7.5"/></svg>`;
  return L.divIcon({className: "l-p" + sel, iconSize: [t, t], html: `${dib}<span class="l-nom" aria-hidden="true">${esc(r.corto)}</span>`});
}
function iconoGrupo(c){
  const n = c.getChildCount(), t = Math.round((34 + Math.min(n, 20) * .8) * escalaPunto());
  return L.divIcon({className: "l-g", iconSize: [Math.max(44, t), Math.max(44, t)], html: `<span style="width:${t}px;height:${t}px">${n}</span>`});
}
function mapaReal(){
  const el = $("#mapa-l");
  // Límites amplios y sin «viscosidad»: con unos justos, en el iPad (pantalla ancha) el mapa alejado no se dejaba arrastrar.
  // zoomSnap .25: al pellizcar se queda donde lo dejas, sin saltar al zoom entero más cercano.
  LM = L.map(el, {zoomControl: false, minZoom: 8, maxZoom: 17, maxBounds: [[34.6, -6.6], [40.4, 1.8]], zoomSnap: .25, zoomDelta: 1, wheelPxPerZoomLevel: 90, bounceAtZoomLimits: false, tapTolerance: 12});
  if (window.ResizeObserver) new ResizeObserver(() => LM && LM.invalidateSize({pan: false})).observe(el);   // al girar el iPad
  LM.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  const op = {maxZoom: 17, maxNativeZoom: 17, crossOrigin: false, attribution: CAPA === "sat" ? '© <a href="https://www.ign.es">IGN</a> (PNOA)' : '© <a href="https://www.ign.es">Instituto Geográfico Nacional</a>'};
  const capa = L.tileLayer(CAPA === "sat" ? IGN("pnoa-ma", "OI.OrthoimageCoverage") : IGN("mapa-raster", "MTN"), op).addTo(LM);
  // Si no llega ninguna imagen del IGN, se vuelve al dibujo (sin conexión o el IGN no responde)
  let bien = 0, mal = 0;
  capa.on("tileload", () => { bien++; });
  capa.on("tileerror", () => { if (++mal >= 6 && !bien && LM){ FALLO_REAL = "No llega el mapa del IGN (¿sin conexión?): se ve el dibujo de la provincia."; pintarMapa($("#main")); } });
  // Vista: la que pide la ficha o Rutas, la última que se vio o toda la provincia
  const vista = store.get("senderos-vista", null);
  if (ENFOQUE && ENFOQUE.r) LM.setView([ENFOQUE.r.lat, ENFOQUE.r.lng], 13);
  else if (ENFOQUE && ENFOQUE.lista && rutasMapa().length) LM.fitBounds(rutasMapa().map(r => [r.lat, r.lng]), {padding: [30, 30], maxZoom: 13});
  else if (vista) LM.setView([vista[0], vista[1]], vista[2]);
  else LM.fitBounds(ALM);
  if (ENFOQUE && ENFOQUE.r) LM.panBy([0, el.clientHeight * .2], {animate: false});   // la ruta arriba: abajo va su tarjeta
  capaPuntos = L.markerClusterGroup({showCoverageOnHover: false, maxClusterRadius: 46, disableClusteringAtZoom: 14, spiderfyOnMaxZoom: true, iconCreateFunction: iconoGrupo, chunkedLoading: true});
  capaMarcadas = L.layerGroup();
  LM.addLayer(capaPuntos); LM.addLayer(capaMarcadas);
  LM.on("moveend zoomend", () => {
    const c = LM.getCenter(); store.set("senderos-vista", [+c.lat.toFixed(5), +c.lng.toFixed(5), LM.getZoom()]);
    el.classList.toggle("con-nombres", LM.getZoom() >= 13); listaReal();
  });
  LM.on("click", () => { if (SEL){ SEL = null; pintarSel(); refrescarIconos(); } });
  // Nombres para el lector de pantalla en los círculos con número (los crea el complemento)
  new MutationObserver(() => $$(".l-g:not([aria-label])", el).forEach(g => g.setAttribute("aria-label", `${g.textContent} rutas juntas: acercar`))).observe(el, {childList: true, subtree: true});
  puntosReal(); gestosReal(); pintarYo();
  el.classList.toggle("con-nombres", LM.getZoom() >= 13);
}
function puntosReal(){
  capaPuntos.clearLayers(); capaMarcadas.clearLayers(); marcadores = {};
  const L0 = rutasMapa();
  const sueltas = [];
  for (const r of L0){
    const mk = L.marker([r.lat, r.lng], {icon: iconoRuta(r), keyboard: true, title: r.nombre, riseOnHover: true, zIndexOffset: hecha(r) || quiero(r) ? 1000 : 0});
    mk.on("click", e => { L.DomEvent.stopPropagation(e); SEL = r.id; pintarSel(); refrescarIconos();
      const p = LM.latLngToContainerPoint(mk.getLatLng()), h = $("#mapa-l").clientHeight;
      if (p.y > h * .55) LM.panBy([0, p.y - h * .35]); });
    mk.on("add", () => { const e = mk.getElement(); if (e) e.setAttribute("aria-label", `${r.nombre}${hecha(r) ? ", hecha" : quiero(r) ? ", la quiero hacer" : ""}`); });
    marcadores[r.id] = mk;
    if (hecha(r) || quiero(r)) capaMarcadas.addLayer(mk); else sueltas.push(mk);   // las ✓ y ★ no se agrupan nunca
  }
  capaPuntos.addLayers(sueltas);
  listaReal();
}
function refrescarIconos(){ for (const [id, mk] of Object.entries(marcadores)) if (RID[id]) mk.setIcon(iconoRuta(RID[id])); }
function listaReal(){
  if (!LM || !$("#mapa-n")) return;
  const b = LM.getBounds(), vis = rutasMapa().filter(r => b.contains([r.lat, r.lng])).sort((a, c) => ordenAZ(a.nombre, c.nombre));
  $("#mapa-n").textContent = `Rutas que se ven en el mapa (${vis.length})`;
  const lista = $("#mapa-lista"); if (lista && lista.closest("details").open) lista.innerHTML = vis.map(p => tarjeta(p, "#mapa")).join("");
}
function pintarYoReal(){
  if (marcaYo){ marcaYo.remove(); marcaYo = null; }
  if (POS) marcaYo = L.marker([POS.lat, POS.lng], {interactive: false, keyboard: false, zIndexOffset: 2000,
    icon: L.divIcon({className: "l-yo", iconSize: [26, 26], html: '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10"/><circle cx="13" cy="13" r="4.5"/></svg>'})}).addTo(LM);
}
function gestosReal(){
  $$(".chips [data-ver]").forEach(b => b.onclick = () => { VER_MAPA = b.dataset.ver; store.set("senderos-ver-mapa", VER_MAPA);
    $$(".chips [data-ver]").forEach(x => x.setAttribute("aria-pressed", x === b));
    if (SEL && !rutasMapa().some(r => r.id === SEL)){ SEL = null; pintarSel(); }
    puntosReal();
    if (VER_MAPA === "filtros" && rutasMapa().length) LM.fitBounds(rutasMapa().map(r => [r.lat, r.lng]), {padding: [30, 30], maxZoom: 13}); });
  $("#z-mas").onclick = () => LM.zoomIn(); $("#z-menos").onclick = () => LM.zoomOut(); $("#z-todo").onclick = () => LM.fitBounds(ALM);
  $("#z-yo").onclick = async () => {
    const msg = $("#mapa-msg"); msg.textContent = "Buscando dónde estás…";
    try {
      await pedirPosicion(); pintarYoReal();
      if (!L.latLngBounds(ALM).contains([POS.lat, POS.lng])){ msg.textContent = "Estás fuera de la provincia de Almería."; return; }
      LM.setView([POS.lat, POS.lng], 12);
      const cerca = CON_PUNTO.map(r => [r, aMiKm(r)]).sort((a, b) => a[1] - b[1])[0];
      msg.textContent = cerca ? `La ruta más cercana es ${cerca[0].nombre}, a ${nf(cerca[1], cerca[1] < 10 ? 1 : 0)} km en línea recta.` : "";
    } catch(e){ msg.textContent = e.message; }
  };
  $(".lista-mapa").addEventListener("toggle", listaReal);
}
