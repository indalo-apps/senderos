/* ---------- Preparar la salida: luz, previsión, día en el calendario, compartir y 112 ---------- */
const DIA = 864e5, HORA = 36e5;
// Salida y puesta del sol (fórmula habitual, con error de un par de minutos). Se calcula en el móvil, sin conexión.
function sol(lat, lng, fecha){
  const rad = Math.PI / 180, J = v => new Date((v + 0.5 - 2440588) * DIA);
  const d = Math.round(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), 12) / DIA - 0.5 + 2440588 - 2451545 - 0.0009 + lng / 360);
  const ds = 0.0009 - lng / 360 + d, M = rad * (357.5291 + 0.98560028 * ds);
  const L = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(L) * Math.sin(rad * 23.4397)), transito = 2451545 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const w = Math.acos((Math.sin(rad * -0.833) - Math.sin(rad * lat) * Math.sin(dec)) / (Math.cos(rad * lat) * Math.cos(dec))) / (2 * Math.PI);
  return {sale: J(transito - w), pone: J(transito + w)};
}
const horaTxt = d => d.toLocaleTimeString("es-ES", {hour: "numeric", minute: "2-digit", timeZone: "Europe/Madrid"});
const MARGEN_H = 1;       // margen para paradas e imprevistos
// Hasta qué hora se puede salir para volver con luz (redondeado hacia abajo, a los cuartos de hora)
function salidaTope(r, fecha){
  const s = sol(r.lat, r.lng, fecha); if (r.horas == null) return {...s, tope: null};
  const tope = new Date(Math.floor((s.pone - (r.horas + MARGEN_H) * HORA) / (15 * 6e4)) * 15 * 6e4);
  return {...s, tope};
}
function luzHtml(r, ahora = new Date()){
  let f = ahora, l = salidaTope(r, f), dia = "Hoy";
  const tarde = ahora > l.pone;
  if (tarde){ f = new Date(+ahora + DIA); l = salidaTope(r, f); dia = "Mañana"; }
  const linea = `${dia} amanece a las <b>${horaTxt(l.sale)}</b> y anochece a las <b>${horaTxt(l.pone)}</b>.`;
  if (!l.tope) return `<p>${ico("luna")}<span>${linea}</span></p>`;
  const cuanto = `La ruta dura ${horas(r.horas).replace(/ /g, "\u00a0")}; con una hora de margen, `;
  const que = l.tope < l.sale ? `no cabe entera con luz: hay que madrugar mucho o acortarla.` : !tarde && ahora > l.tope ? `hoy ya no da tiempo a volver con luz.` : `sal antes de las <b>${horaTxt(l.tope)}</b>.`;
  return `<p>${ico("luna")}<span>${linea} ${cuanto}${que}</span></p>`;
}
/* Previsión de tres días en la salida (Open-Meteo, CC BY 4.0). Si no llega, no pasa nada: queda el enlace a la AEMET */
const CIELO = c => c === 0 ? "Despejado" : c <= 2 ? "Poco nuboso" : c === 3 ? "Nublado" : c <= 48 ? "Niebla" : c <= 57 ? "Llovizna" : c <= 67 ? "Lluvia" : c <= 77 ? "Nieve" : c <= 82 ? "Chubascos" : c <= 86 ? "Nieve" : "Tormenta";
const TIEMPO = new Map();
async function cargarTiempo(r){
  const c = $("#f-tiempo"); if (!c) return;
  try {
    let g = TIEMPO.get(r.id);
    if (!g || Date.now() - g.t > HORA){
      const u = `https://api.open-meteo.com/v1/forecast?latitude=${r.lat.toFixed(2)}&longitude=${r.lng.toFixed(2)}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FMadrid&forecast_days=3`;
      const res = await fetch(u, {signal: AbortSignal.timeout?.(8000)}); if (!res.ok) throw new Error(res.status);
      g = {t: Date.now(), d: (await res.json()).daily}; if (!g.d || !g.d.time) throw new Error("sin datos"); TIEMPO.set(r.id, g);
    }
    if (!c.isConnected) return;
    const d = g.d, n = v => v == null ? "–" : nf(v, 0), avisos = new Set();
    d.time.forEach((_, i) => { if (d.temperature_2m_max[i] >= 32) avisos.add("Mucho calor: sal muy temprano, lleva más agua o déjala para otro día."); if (d.wind_speed_10m_max[i] >= 45) avisos.add("Viento fuerte: cuidado en cumbres y acantilados."); if (d.weather_code[i] >= 95) avisos.add("Tormentas: evita cumbres y ramblas."); else if (d.precipitation_probability_max[i] >= 60) avisos.add("Lluvia probable: las ramblas pueden bajar con agua."); });
    c.innerHTML = `<ul class="prev">${d.time.map((f, i) => `<li><b>${["Hoy", "Mañana"][i] || new Date(f + "T12:00:00").toLocaleDateString("es-ES", {weekday: "long"}).replace(/^./, x => x.toUpperCase())}</b><span>${CIELO(d.weather_code[i])}</span><span class="pv-t">${n(d.temperature_2m_max[i])}° <i>/ ${n(d.temperature_2m_min[i])}°</i></span><span>Lluvia ${n(d.precipitation_probability_max[i])} %</span><span>Viento ${n(d.wind_speed_10m_max[i])} km/h</span></li>`).join("")}</ul>
      ${[...avisos].map(a => `<p class="pv-av">${ico("aviso")}<span>${a}</span></p>`).join("")}<p class="credito">En la salida de la ruta. Previsión de <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0); la oficial, en AEMET.</p>`;
  } catch(e){ if (c.isConnected) c.innerHTML = `<p class="ayuda">${navigator.onLine === false ? "Sin conexión no hay previsión del tiempo." : "Ahora no llega la previsión del tiempo: mírala en la AEMET, más abajo."}</p>`; }
}
/* «La quiero hacer» con su día y su cita en el calendario */
function diaHtml(r){
  const d = diaQuiero(r);
  return `<div class="mi-dia"><label><span>¿Qué día?</span><input type="date" id="q-dia" min="${hoyISO()}" value="${esc(d)}"></label>${d ? `<button type="button" class="btn btn-2" id="q-cal">${ico("calendario")}Al calendario</button>` : ""}</div>`;
}
function conectarDia(r){
  const i = $("#q-dia"), c = $("#q-cal");
  if (i) i.onchange = () => { S.q[r.id] = /^\d{4}-\d{2}-\d{2}$/.test(i.value) ? {d: i.value} : 1; guardar(); refrescar(); };
  if (c) c.onclick = () => alCalendario(r);
}
function citaICS(r, d){
  const dia = new Date(d + "T12:00:00"), l = r.lat != null ? salidaTope(r, dia) : null, dos = n => String(n).padStart(2, "0");
  // A las 9, o antes si hace falta para volver con luz (nunca antes de amanecer)
  const hm = x => x.toLocaleTimeString("es-ES", {hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Europe/Madrid"}).split(":").map(Number), min = x => { const [h, m] = hm(x); return h * 60 + m; };
  let ini = 540; if (l){ if (l.tope) ini = Math.min(ini, min(l.tope)); ini = Math.max(ini, Math.ceil(min(l.sale) / 15) * 15); }
  const fin = Math.min(1439, ini + Math.round((r.horas || 3) * 60)), f = d.replace(/-/g, ""), t = m => `${f}T${dos(Math.floor(m / 60))}${dos(m % 60)}00`;
  const tx = s => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, m => "\\" + m);
  const lineas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Carlos Moreno Otto//Senderos//ES", "BEGIN:VEVENT", `UID:senderos-${r.id}-${f}@indalo-apps.github.io`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;TZID=Europe/Madrid:${t(ini)}`, `DTEND;TZID=Europe/Madrid:${t(fin)}`, `SUMMARY:${tx("Ruta: " + r.corto)}`, `DESCRIPTION:${tx(`${cifrasLinea(r).join(" · ")}\n${l ? `Anochece a las ${horaTxt(l.pone)}.\n` : ""}${enlaceApp(r)}`)}`,
    `URL:${enlaceApp(r)}`, ...(r.lat != null ? [`LOCATION:${tx(`Salida de ${r.corto}`)}`, `GEO:${r.lat};${r.lng}`] : []), "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${tx("Mañana, ruta: " + r.corto)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
  // Las líneas de más de 75 bytes se parten, como pide el formato
  return lineas.map(s => { const o = []; let a = ""; for (const ch of s){ if (new TextEncoder().encode(a + ch).length > 73){ o.push(a); a = " "; } a += ch; } o.push(a); return o.join("\r\n"); }).join("\r\n") + "\r\n";
}
async function alCalendario(r){
  const file = new File([citaICS(r, diaQuiero(r))], `Ruta ${r.slug}.ics`, {type: "text/calendar"});
  try {
    if (navigator.canShare && navigator.canShare({files: [file]})) await navigator.share({files: [file], title: "Ruta: " + r.corto});
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); }
  } catch(e){ if (e && e.name !== "AbortError") aviso("No se ha podido crear la cita."); }
}
/* Compartir: el enlace abre esta misma ficha en la app */
const enlaceApp = r => location.origin + location.pathname.replace(/index\.html$/, "") + "#r/" + r.id;
async function compartirRuta(r){
  const d = {title: r.corto, text: `${r.corto} (${r.zona}) · ${cifrasLinea(r).join(" · ")}`, url: enlaceApp(r)};
  try {
    if (navigator.share) await navigator.share(d);
    else { await navigator.clipboard.writeText(d.text + "\n" + d.url); aviso("✓ Enlace copiado."); }
  } catch(e){ if (e && e.name !== "AbortError") aviso("No se ha podido compartir."); }
}
/* 112: llamar y decir dónde estás */
function gms(v, pos, neg){ const a = Math.abs(v), g = Math.floor(a), m = Math.floor((a - g) * 60), s = (a - g - m / 60) * 3600; return `${g}° ${m}′ ${nf(s)}″ ${v >= 0 ? pos : neg}`; }
function abrir112(r){
  ventana(`<h2>Emergencia</h2>
    <a class="btn btn-1 btn-ancho" href="tel:112">Llamar al 112</a>
    <p class="ayuda">Es gratis y funciona con la cobertura de cualquier compañía. Di qué ha pasado, cuántos sois y dónde estáis.</p>
    <h3>Dónde estás</h3><div id="sos-pos"><p class="ayuda" role="status">Buscando tu posición…</p></div>
    ${r && r.lat != null ? `<h3>La ruta</h3><p>${esc(r.nombre)}, ${esc(r.muni || r.zona)} (Almería). Sale de <b>${nf(r.lat, 5)}, ${nf(r.lng, 5)}</b>.</p>` : ""}
    <div class="acciones"><button type="button" class="btn btn-3" data-cierra>Cerrar</button></div>`, "Emergencia");
  const pinta = p => { const c = $("#sos-pos"); if (!c) return; c.innerHTML = `<p class="sos-c">${gms(p.lat, "N", "S")}<br>${gms(p.lng, "E", "O")}</p><p class="ayuda" role="status">En decimales: ${p.lat.toFixed(5)}, ${p.lng.toFixed(5)}${p.acc ? ` · con un error de unos ${nf(Math.round(p.acc), 0)} m` : ""}</p><button type="button" class="btn btn-2" id="sos-cp">Copiar la posición</button>`;
    $("#sos-cp").onclick = () => navigator.clipboard?.writeText(`${p.lat.toFixed(5)}, ${p.lng.toFixed(5)} https://maps.google.com/?q=${p.lat.toFixed(5)},${p.lng.toFixed(5)}`).then(() => { $("#sos-cp").textContent = "✓ Copiada"; }).catch(() => {}); };
  if (VIVA && VIVA.pos && Date.now() - VIVA.pos.t < 3e4) return pinta(VIVA.pos);
  pedirPosicion(true).then(pinta).catch(e => { const c = $("#sos-pos"); if (c) c.innerHTML = `<p role="status">${esc(e.message)}</p>`; });
}
