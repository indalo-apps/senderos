// © 2026 Carlos Moreno Otto. Todos los derechos reservados. Senderos · Rutas a pie por Almería.
// Contenido de las rutas: senderosdealmeria.es (CC BY 4.0).
"use strict";
function tr(es){ return es; }           // el kit común es bilingüe; esta app va solo en español
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
};
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const ordenAZ = (a, b) => a.localeCompare(b, "es", {ignorePunctuation: true, sensitivity: "base"});
const normal = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const R = RUTAS.slice().sort((a, b) => ordenAZ(a.nombre, b.nombre));
const RID = Object.fromEntries(R.map(r => [r.id, r]));
const ZONAS = ["Sierra Nevada", "Filabres", "Sierra de Gádor", "Cabo de Gata", "Sierra de María – Los Vélez", "Otras zonas"].filter(z => R.some(r => r.zona === z));
const FRANJAS = {paseo: "Paseo (menos de 5 km)", corta: "Ruta corta (5 a 15 km)", larga: "Ruta larga (más de 15 km)"};
const NIVELES = {1: "Baja", 2: "Media-baja", 3: "Media", 4: "Media-alta", 5: "Alta"};
// Para filtrar se agrupan en tres: baja (1-2), media (3), alta (4-5)
const grupoNivel = n => n == null ? null : n <= 2 ? "baja" : n === 3 ? "media" : "alta";
// Códigos de sendero homologado (PR-A 297, SL-A 61, GR 7…): se sacan del nombre para enseñarlos aparte
const RE_COD = /\b(PR|SL|GR)[-\s]?(A[-\s]?)?\d+\b/gi;
for (const r of R){
  const cods = [...new Set((r.nombre.match(RE_COD) || []).concat(r.codigo ? [r.codigo] : []).map(c => c.toUpperCase().replace(/^(PR|SL)[-\s]?A[-\s]?(\d+)$/, "$1-A $2").replace(/^GR[-\s]?(\d+)$/, "GR $1")))];
  r.codigos = cods;
  r.corto = cods.length ? r.nombre
    .replace(/\s*\(\s*(sendero\s+)?((PR|SL|GR)[-\s]?(A[-\s]?)?\d+[\s\/,y]*)+\)/gi, "")
    .replace(/(sendero\s+)?(PR|SL|GR)[-\s]?(A[-\s]?)?\d+\s*/gi, "")
    .replace(/\(\s*\)/g, "").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s{2,}/g, " ").trim() : r.nombre;
}
// Busca en nombre, zona, comarca, población y código del sendero
// _q: lo que es la ruta (nombre, sierra, pueblo, municipio, código con y sin espacios, dificultad y etiquetas); _q2: pueblos y cosas que nombra su descripción
for (const r of R){
  r._q = normal([r.nombre, r.zona, (r.comarcas || []).join(" "), r.poblacion, r.muni, r.codigo, r.codigos.map(c => c.replace(/[^A-Z0-9]/g, "")).join(" "), r.camino, r.dificultadTxt || NIVELES[r.nivel],
    r.ninos && "niños", r.mar && "mar playa", r.rio && "río", r.cine && "cine película", r.llano && "llana"].filter(Boolean).join(" "));
  r._q2 = normal((r.pueblos || []).concat(r.temas || []).join(" "));
}

/* ---------- Lo guardado ---------- */
// S.h: rutas hechas {id: {f: "2026-12-01", nota: "", con: "", t: cuándo se marcó, m: último cambio}} · S.q: las que quiero hacer {id: 1} o {id: {d: "2027-01-03"}} con su día · S.off: descargas solicitadas {id: {fecha, imagenes}} (antes {id: fecha})
const CLAVE = "senderos-v1";
const ESQUEMA = 1;
const MIGRACIONES = {};
function migrar(d){
  let n = Number.isInteger(d.esq) && d.esq >= 1 ? d.esq : 1;
  if (n > ESQUEMA) return d;
  while (n < ESQUEMA) d = MIGRACIONES[n++](d);
  d.esq = ESQUEMA; return d;
}
let S = migrar(Object.assign({h: {}, q: {}, off: {}}, store.get(CLAVE, {})));
const PREF = Object.assign({letra: "grande", tema: "auto", orden: "zona"}, store.get("senderos-pref", {}));
let protegerPedido = false;
function protegerDatos(){ try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch(e){} }
function guardar(){
  if (!store.set(CLAVE, S)) aviso("No se ha podido guardar. Puede que el móvil tenga poco espacio.");
  else if (!protegerPedido){ protegerPedido = true; protegerDatos(); }
}
function guardarPref(){ store.set("senderos-pref", PREF); aplicarPref(); }
function aplicarPref(){
  const r = document.documentElement;
  r.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : "";
  if (PREF.tema === "auto") delete r.dataset.tema; else r.dataset.tema = PREF.tema;
  const oscuro = PREF.tema === "oscuro" || (PREF.tema === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", oscuro ? "#12171a" : "#2f5546"));
}
aplicarPref();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", aplicarPref);

const hecha = r => !!S.h[r.id];
const quiero = r => !!S.q[r.id];
const descargadas = new Map();
const sinConexion = r => !!S.off[r.id] && descargadas.get(r.id)?.every(recurso => recurso.disponible) === true;
const CORREO = "bufete@abogadosmoreno.com";

/* ---------- Formatos ---------- */
const nf = (n, d = 1) => n == null ? "" : n.toLocaleString("es-ES", {maximumFractionDigits: d});
const km = r => r.km != null ? nf(r.km) + " km" : "";
const desn = r => r.llano || r.desnivel === 0 ? "Casi llano" : r.desnivel != null ? "↑ " + nf(r.desnivel, 0) + " m" : "";
const horasCorto = h => { if (h == null) return ""; const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh && mm ? `${hh} h ${mm}` : hh ? `${hh} h` : `${mm} min`; };
// Las tres cifras en una línea (tarjetas e inicio); los km son siempre los de andar en total, con la vuelta
const cifrasLinea = r => [km(r), desn(r).replace("↑ ", "↑").replace("Casi llano", "llano"), horasCorto(r.horas)].filter(Boolean);
const diaQuiero = r => (S.q[r.id] && S.q[r.id].d) || "";
/* Rutas nuevas: las que no estaban la última vez que se abrió la app, y «Nueva» en las publicadas hace menos de 30 días */
let VISTAS = store.get("senderos-vistas", null);
if (!Array.isArray(VISTAS)){ VISTAS = R.map(r => r.id); store.set("senderos-vistas", VISTAS); }
const nuevasParaTi = () => R.filter(r => !VISTAS.includes(r.id));
function darPorVistas(L){ VISTAS = [...new Set(VISTAS.concat(L.map(r => r.id)))]; store.set("senderos-vistas", VISTAS); }
const esNueva = r => !!r.fecha && Date.now() - new Date(r.fecha + "T12:00:00") < 30 * 864e5;
function horas(h){
  if (h == null) return "";
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return hh && mm ? `${hh} h ${mm} min` : hh ? `${hh} h` : `${mm} min`;
}
function fechaCorta(f){   // «30 nov 2026», para las tarjetas
  if (!f) return "";
  const [a, m, d] = f.split("-");
  return d ? `${+d} ${MESES[+m - 1].slice(0, 3)} ${a}` : m ? `${MESES[+m - 1].slice(0, 3)} ${a}` : a;
}
function fechaTexto(f){
  if (!f) return "";
  const [a, m, d] = f.split("-");
  return d ? `${+d} de ${MESES[+m - 1]} de ${a}` : m ? `${MESES[+m - 1]} de ${a}` : a;
}
const hoyISO = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
function hash(s){ let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/* ---------- Dónde estoy (solo si se pide; la posición no sale del móvil) ---------- */
let POS = null;           // {lat, lng, t}
function distanciaKm(a, b){
  const rad = x => x * Math.PI / 180, dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}
// precisa: GPS de verdad y posición de ahora mismo (en el camino); si no, vale una aproximada de hace unos minutos (para ordenar rutas)
const FALLO_POS = e => e.code === 1 ? "No has dado permiso para usar tu ubicación. Puedes darlo en los ajustes del móvil (Privacidad › Localización)." : "No se ha podido saber dónde estás. Prueba otra vez al aire libre.";
function pedirPosicion(precisa){
  return new Promise((ok, ko) => {
    if (!navigator.geolocation) return ko(new Error("Este navegador no sabe dónde estás."));
    navigator.geolocation.getCurrentPosition(p => { POS = {lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy, t: Date.now()}; ok(POS); },
      e => ko(new Error(FALLO_POS(e))),
      precisa ? {enableHighAccuracy: true, timeout: 30000, maximumAge: 0} : {enableHighAccuracy: false, timeout: 15000, maximumAge: 5 * 60e3});
  });
}
const aMiKm = r => POS && r.lat != null ? distanciaKm(POS, r) : null;

/* ---------- Enlaces ---------- */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const urlApple = r => `https://maps.apple.com/?daddr=${r.lat},${r.lng}&dirflg=d`;
const urlGoogle = r => `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
const fotoUrl = (r, w) => r.f ? `fotos/${r.id}-${w}.webp` : null;

/* ---------- Filas que se deslizan: se difuminan por el lado en que hay más ---------- */
function deslizable(el){
  if (!el) return;
  const marca = () => { const max = el.scrollWidth - el.clientWidth; el.classList.toggle("mas-izq", el.scrollLeft > 4); el.classList.toggle("mas-dcha", el.scrollLeft < max - 4); };
  el.addEventListener("scroll", marca, {passive: true}); addEventListener("resize", marca); marca();
}
