/* ---------- El recorrido: trazado, perfil y puntos de paso (rutas con track de Wikiloc pasado a la app) ---------- */
// trazados/<id>.json lo hace herramientas/trazado.js. Se guarda como los textos: se lee sin cobertura y el GPS funciona sin internet.
const TIPOS_PASO = {salida: "Salida y llegada", cumbre: "Cumbre", collado: "Collado", cruce: "Cruce", cortijo: "Cortijo", ruinas: "Ruinas", monumento: "Monumento", punto: "Punto de interés"};
let REC = null;           // {r, t, sel, yo}

async function cargarRecorrido(r){
  const c = $("#f-rec"); if (!c) return;
  try {
    const res = await fetch(`trazados/${r.id}.json`);
    if (!res.ok) throw new Error(res.status);
    const t = await res.json();
    if (!$("#f-rec") || ruta() !== "#r/" + r.id) return;
    REC = {r, t, sel: null, yo: null};
    pintarRecorrido();
  } catch(e){
    c.innerHTML = `<p class="ayuda">No se ha podido cargar el recorrido${navigator.onLine === false ? " porque no hay conexión" : ""}. ${sinConexion(r) ? "" : "Guarda la ruta para usarla sin conexión la próxima vez."}</p>`;
  }
}

// Forma de cada punto: nada depende solo del color
function marcaPaso(w, x, y, i, sel){
  const s = sel ? 1.5 : 1;
  if (w.t === "salida") return `<rect class="m-salida" x="${x - 6 * s}" y="${y - 6 * s}" width="${12 * s}" height="${12 * s}" rx="2"/>`;
  if (w.t === "cumbre") return `<path class="m-cumbre" d="M${x} ${y - 9 * s}L${x + 8 * s} ${y + 5 * s}H${x - 8 * s}Z"/>`;
  if (w.t === "cruce") return `<circle class="m-cruce" cx="${x}" cy="${y}" r="${3.6 * s}"/>`;
  return `<circle class="m-lugar" cx="${x}" cy="${y}" r="${5.2 * s}"/>`;
}

// El plano, para la ficha y para «En ruta»: relieve y mar de fondo (trazados/<id>.webp), trazado, puntos, y tú
function planoRecorrido({r, t, sel, yo}){
  const p = t.p;
  // Proyección local en metros y caja de 360 de ancho
  const lat0 = p.reduce((a, q) => a + q[0], 0) / p.length, k = Math.cos(lat0 * Math.PI / 180);
  const pr = (lat, lng) => [lng * 111320 * k, -lat * 110574];
  const xy = p.map(q => pr(q[0], q[1]));
  const xs = xy.map(q => q[0]), ys = xy.map(q => q[1]);
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = 360, M = 24, escP = Math.min((W - 2 * M) / (x1 - x0), (W * 1.15 - 2 * M) / (y1 - y0));
  const H = Math.round((y1 - y0) * escP + 2 * M), dx = (W - (x1 - x0) * escP) / 2;
  const P = (lat, lng) => { const [a, b] = pr(lat, lng); return [+(dx + (a - x0) * escP).toFixed(1), +(M + (b - y0) * escP).toFixed(1)]; };
  const linea = p.map(q => P(q[0], q[1]).join(",")).join(" ");
  let fondo = "";
  if (r.fondo){ const [a, b] = P(r.fondo[0], r.fondo[1]), [c, d] = P(r.fondo[2], r.fondo[3]); fondo = `<rect class="r-suelo" x="-600" y="-600" width="${W + 1200}" height="${H + 1200}"/><image class="r-fondo" href="trazados/${r.id}.webp" x="${a}" y="${b}" width="${(c - a).toFixed(1)}" height="${(d - b).toFixed(1)}" preserveAspectRatio="none"/>`; }
  // Flechas del sentido de la marcha, cada kilómetro
  let flechas = "";
  for (let km = 0.5; km < t.km - 0.2; km += 1){
    const i = p.findIndex(q => q[3] >= km); if (i < 1 || i >= p.length - 1) continue;
    const [ax, ay] = P(p[i - 1][0], p[i - 1][1]), [bx, by] = P(p[i + 1][0], p[i + 1][1]), [cx, cy] = P(p[i][0], p[i][1]);
    const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
    flechas += `<path class="r-flecha" d="M-4 -4L3 0L-4 4" transform="translate(${cx} ${cy}) rotate(${ang.toFixed(0)})"/>`;
  }
  const marcas = t.w.map((w, i) => { if (w.t === "salida" && i) return ""; const [x, y] = P(w.lat, w.lng); return marcaPaso(w, x, y, i, false); }).join("")
    + (t.w.some((w, i) => !i && w.t === "salida") ? "" : marcaPaso({t: "salida"}, ...P(p[0][0], p[0][1]), 0, false));   // la salida se marca siempre
  let destacado = "";
  if (sel != null){
    const w = t.w[sel], [x, y] = P(w.lat, w.lng);
    destacado = `<circle class="m-anillo" cx="${x}" cy="${y}" r="13"/>${marcaPaso(w, x, y, sel, true)}<text class="m-num" x="${x}" y="${y - 17}" text-anchor="middle">${sel + 1}</text>`;
  }
  let tu = "";
  if (yo && yo.dist < 2000){
    const [x, y] = P(yo.lat, yo.lng);
    if (x > -20 && x < W + 20 && y > -20 && y < H + 20) tu = `<circle class="m-tu-h" cx="${x}" cy="${y}" r="11"/><circle class="m-tu" cx="${x}" cy="${y}" r="6"/><text class="m-tu-t" x="${x > W - 50 ? x - 13 : x + 13}" y="${y + 5}"${x > W - 50 ? ' text-anchor="end"' : ""}>Tú</text>`;
  }
  // Escala: 500 m o 1 km
  const esM = (t.km > 6 ? 1000 : 500), largo = esM * escP;
  const escala = `<g class="r-escala" transform="translate(${M - 8} ${H - 8})"><path d="M0 -5V0H${largo.toFixed(1)}V-5"/><text x="${(largo / 2).toFixed(1)}" y="-8" text-anchor="middle">${esM === 1000 ? "1 km" : "500 m"}</text></g>`;
  const norte = `<g class="r-norte" transform="translate(${W - 16} 18)"><path d="M0 -10L6 6L0 2L-6 6Z"/><text y="18" text-anchor="middle">N</text></g>`;
  const cumbre = t.w.find(w => w.t === "cumbre");
  const desc = `Plano del recorrido, ${t.circular ? "circular" : "de ida"}, de ${nf(t.km)} km${cumbre ? `, con la cumbre (${esc_(cumbre.n)}, ${nf(cumbre.e, 0)} m) marcada con un triángulo` : ""}${t.w.length ? ". La salida es el cuadrado; los cruces, puntos pequeños; los lugares, círculos." : "."}${r.mar ? " El mar va sombreado, con la costa marcada." : ""}`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc_(desc)}">${fondo}<polyline class="r-casco" points="${linea}"/><polyline class="r-linea" points="${linea}"/>${flechas}${marcas}${destacado}${tu}${escala}${norte}</svg>`;
}

function pintarRecorrido(){
  const c = $("#f-rec"); if (!c || !REC) return;
  const {t, sel, yo} = REC, p = t.p;

  // Perfil de altitud
  const PW = 360, PH = 150, pl = 36, pr2 = 8, pt = 12, pb = 26;
  const emin = 0, emax = Math.max(50, Math.ceil(t.max / 50) * 50);
  const PX = d => +(pl + d / t.km * (PW - pl - pr2)).toFixed(1), PY = e => +(pt + (1 - (e - emin) / (emax - emin)) * (PH - pt - pb)).toFixed(1);
  const lp = p.map(q => `${PX(q[3])},${PY(q[2])}`).join(" ");
  const area = `${PX(0)},${PY(emin)} ${lp} ${PX(t.km)},${PY(emin)}`;
  let ejes = "";
  for (let e = 0; e <= emax; e += emax > 400 ? 200 : emax > 150 ? 100 : 50) ejes += `<path class="p-guia" d="M${pl} ${PY(e)}H${PW - pr2}"/><text class="p-txt" x="${pl - 5}" y="${PY(e) + 4}" text-anchor="end">${nf(e, 0)}</text>`;
  const paso = t.km > 12 ? 4 : t.km > 6 ? 2 : 1;
  for (let d = 0; d <= t.km + 0.01; d += paso) ejes += `<text class="p-txt" x="${PX(d)}" y="${PH - 8}" text-anchor="middle">${d}${d ? "" : " km"}</text>`;
  let pSel = "";
  if (sel != null){ const w = t.w[sel]; pSel = `<path class="p-sel" d="M${PX(w.km)} ${pt}V${PH - pb}"/><circle class="p-punto" cx="${PX(w.km)}" cy="${PY(w.e)}" r="5"/>`; }
  if (yo && yo.dist < 300) pSel += `<path class="p-tu" d="M${PX(yo.km)} ${pt}V${PH - pb}"/><circle class="m-tu" cx="${PX(yo.km)}" cy="${PY(yo.e)}" r="5"/>`;
  const iMax = p.reduce((m, q, i) => q[2] > p[m][2] ? i : m, 0);
  const descP = `Perfil de altitud: sale a ${nf(p[0][2], 0)} m, sube hasta ${nf(t.max, 0)} m en el km ${nf(p[iMax][3])} y termina a ${nf(p[p.length - 1][2], 0)} m. ${REC.r.desnivel ? `Sube unos ${nf(REC.r.desnivel, 0)} m en total.` : ""}`;

  const s = sel != null ? t.w[sel] : null;
  // Paso a paso: los cinco primeros; el resto con «Ver los N pasos» (se abre solo si hay un paso marcado más abajo o «¿Dónde estoy?» habla de él)
  const sig = REC.yo && REC.yo.dist <= 300 ? t.w.findIndex(w => w.km > REC.yo.km + 0.02) : -1;
  if ((sel != null && sel >= VISTOS) || sig >= VISTOS) REC.todos = true;
  const todos = !!REC.todos;
  c.innerHTML = `
    <figure class="rec-plano">
      ${planoRecorrido(REC)}
      <figcaption class="leyenda"><span><svg viewBox="-8 -8 16 16" aria-hidden="true"><rect class="m-salida" x="-6" y="-6" width="12" height="12" rx="2"/></svg>Salida${t.circular ? " y llegada" : ""}</span>${t.w.some(w => w.t === "cumbre") ? `<span><svg viewBox="-9 -10 18 17" aria-hidden="true"><path class="m-cumbre" d="M0 -9L8 5H-8Z"/></svg>Cumbre</span>` : ""}${t.w.some(w => !["salida", "cumbre", "collado", "cruce"].includes(w.t)) ? `<span><svg viewBox="-8 -8 16 16" aria-hidden="true"><circle class="m-lugar" r="5.2"/></svg>Lugar</span>` : ""}${t.w.some(w => w.t === "cruce" || w.t === "collado") ? `<span><svg viewBox="-8 -8 16 16" aria-hidden="true"><circle class="m-cruce" r="3.6"/></svg>Cruce</span>` : ""}<span><svg viewBox="-8 -8 16 16" aria-hidden="true"><path class="r-flecha" d="M-4 -4L3 0L-4 4"/></svg>Sentido</span></figcaption>
    </figure>
    ${t.w.length ? `<p class="rec-sel" id="rec-sel" aria-live="polite">${s ? `<b>${sel + 1} · ${esc(s.n)}</b> · km ${nf(s.km)} · ${nf(s.e, 0)} m` : "Toca un punto de la lista para verlo en el plano y en el perfil."}</p>` : ""}
    <figure class="rec-perfil"><svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${esc_(descP)}">${ejes}<polygon class="p-area" points="${area}"/><polyline class="p-linea" points="${lp}"/>${pSel}<text class="p-txt" x="${pl}" y="${pt - 2}">m</text></svg>
      <figcaption class="ayuda">Altitud: de ${nf(t.min, 0)} a ${nf(t.max, 0)} m${REC.r.desnivel ? ` · sube unos ${nf(REC.r.desnivel, 0)} m en total` : ""}</figcaption></figure>
    <button type="button" class="btn btn-1 rec-yo" id="rec-ir">${ico("andar")}Empezar la ruta</button>
    <p class="ayuda">Te sigue con el GPS, sin internet: ${t.w.length ? "el próximo cruce, " : ""}lo que queda y un aviso si te sales del camino.</p>
    <button type="button" class="btn btn-2 rec-yo" id="rec-yo">${ico("ubicacion")}¿Dónde estoy en la ruta?</button>
    <p class="rec-msg" id="rec-msg" aria-live="polite">${yo ? yo.txt : ""}</p>
    ${t.w.length ? `<h3 class="rec-t">Paso a paso</h3>` : ""}
    <ol class="pasos" id="rec-pasos">${t.w.map((w, i) => `<li${i >= VISTOS && !todos ? " hidden" : ""}><button type="button" data-paso="${i}" aria-pressed="${sel === i}"><span class="ps-n" aria-hidden="true">${i + 1}</span><span class="ps-tx"><b>${esc(w.n)}</b> <span>km ${nf(w.km)} · ${nf(w.e, 0)} m${w.t !== "cruce" && w.t !== "salida" ? " · " + TIPOS_PASO[w.t] : ""}</span></span></button></li>`).join("")}</ol>
    ${t.w.length > VISTOS && !todos ? `<button type="button" class="btn btn-2 btn-ancho" id="rec-todos" aria-controls="rec-pasos" aria-expanded="false">${ico("abajo")}Ver los ${t.w.length} pasos</button>` : ""}
    <p class="credito">Recorrido${t.w.length ? " y puntos de paso" : ""}: track de Senderos de Almería${t.fuente ? ` en <a href="${esc(t.fuente)}" target="_blank" rel="noopener">Wikiloc</a>` : ""}. Distancias y altitudes medidas sobre el track, orientativas.</p>`;
  $$("[data-paso]", c).forEach(b => b.onclick = () => {
    const i = +b.dataset.paso; REC.sel = REC.sel === i ? null : i; pintarRecorrido();
    const nb = $(`[data-paso="${i}"]`); if (nb) nb.focus({preventScroll: true});
    if (REC.sel != null){ const pl = $(".rec-plano"); if (pl && pl.getBoundingClientRect().bottom < 0) pl.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }
  });
  $("#rec-yo").onclick = dondeEnRuta;
  $("#rec-ir").onclick = () => abrirViva(REC.r, REC.t);
  const vt = $("#rec-todos");
  if (vt) vt.onclick = () => { REC.todos = true; pintarRecorrido(); const b = $(`[data-paso="${VISTOS}"]`); if (b) b.focus(); };
}
const VISTOS = 5;
const esc_ = s => esc(s).replace(/\n/g, " ");

// Dónde caes en el recorrido: el punto más cercano de cada tramo. Si el camino pasa dos veces por el mismo sitio (la ida y la vuelta),
// manda por dónde ibas (kmPrev); si no se sabe, la primera pasada.
function situar(pos, t, kmPrev = null){
  const p = t.p, ky = 110574, kx = 111320 * Math.cos(pos.lat * Math.PI / 180), C = [];
  for (let i = 0; i < p.length - 1; i++){
    const ax = (p[i][1] - pos.lng) * kx, ay = (p[i][0] - pos.lat) * ky, vx = (p[i + 1][1] - p[i][1]) * kx, vy = (p[i + 1][0] - p[i][0]) * ky;
    const L2 = vx * vx + vy * vy, f = L2 ? Math.min(1, Math.max(0, -(ax * vx + ay * vy) / L2)) : 0, qx = ax + vx * f, qy = ay + vy * f;
    C.push({dist: Math.hypot(qx, qy), km: p[i][3] + (p[i + 1][3] - p[i][3]) * f, e: p[i][2] + (p[i + 1][2] - p[i][2]) * f, dx: qx, dy: qy});
  }
  const dmin = Math.min(...C.map(c => c.dist)), L = C.filter(c => c.dist <= dmin + Math.max(25, Math.min(60, pos.acc || 0)));
  let q;
  if (kmPrev == null){ const k0 = Math.min(...L.map(c => c.km)); q = L.filter(c => c.km < k0 + 0.3).sort((a, b) => a.dist - b.dist)[0]; }
  else { const pena = c => c.dist + Math.abs(c.km - kmPrev) * (c.km < kmPrev ? 90 : 60); q = L.sort((a, b) => pena(a) - pena(b))[0]; }
  const otra = L.find(c => Math.abs(c.km - q.km) > 1);
  const rumbo = ["norte", "noreste", "este", "sureste", "sur", "suroeste", "oeste", "noroeste"][Math.round(((Math.atan2(q.dx, q.dy) * 180 / Math.PI + 360) % 360) / 45) % 8];
  return {lat: pos.lat, lng: pos.lng, dist: q.dist, km: q.km, e: q.e, rumbo, otra: otra ? otra.km : null, acc: pos.acc};
}
const metrosTxt = d => d < 1000 ? nf(Math.max(10, Math.round(d / 10) * 10), 0) + " m" : nf(d / 1000) + " km";

async function dondeEnRuta(){
  const msg = $("#rec-msg"), b = $("#rec-yo"); if (!REC) return;
  b.disabled = true; msg.textContent = "Buscando dónde estás…";
  try {
    const {t} = REC, y = situar(await pedirPosicion(true), t, REC.yo && REC.yo.dist < 300 ? REC.yo.km : null), dist = y.dist;
    if (!REC || !$("#rec-msg")) return;
    if (dist > 300) y.txt = `Estás a ${metrosTxt(dist)} del recorrido, que te queda al ${y.rumbo}. ${dist < 2000 ? "Te marco en el plano." : ""}`;
    else {
      const sig = t.w.find(w => w.km > y.km + 0.02);
      y.txt = `Vas por el km ${nf(y.km)} de ${nf(t.km)}, a ${Math.round(y.e) ? nf(y.e, 0) + " m de altitud" : "nivel del mar"}${dist > 40 ? ` (a unos ${metrosTxt(dist)} del camino, que queda al ${y.rumbo})` : ""}.${y.otra != null ? ` Por aquí se pasa dos veces: si ya estás de vuelta, es el km ${nf(y.otra)}.` : ""}${sig ? ` Lo siguiente: ${t.w.indexOf(sig) + 1} · ${esc_(sig.n)}, dentro de ${metrosTxt((sig.km - y.km) * 1000)}.` : " Estás llegando al final."}`;
    }
    REC.yo = y;
    pintarRecorrido();
    const nb = $("#rec-yo"); if (nb) nb.focus({preventScroll: true});
  } catch(e){
    if ($("#rec-yo")){ b.disabled = false; msg.textContent = e.message; }
  }
}
