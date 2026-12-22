// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Extrae las rutas de senderosdealmeria.es (contenido CC BY 4.0) a partir de lo que da su API de WordPress
// y del mapa de Google My Maps de la propia web. Funciones puras: se usan igual en Node (herramientas/datos.js)
// y en el navegador (para probarlas contra la web real). No hace peticiones.

const ENT = {amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", laquo: "«", raquo: "»", iexcl: "¡", iquest: "¿",
  aacute: "á", eacute: "é", iacute: "í", oacute: "ó", uacute: "ú", ntilde: "ñ", Aacute: "Á", Eacute: "É", Iacute: "Í", Oacute: "Ó", Uacute: "Ú", Ntilde: "Ñ", uuml: "ü", ordm: "º", ordf: "ª", deg: "°", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“"};
function des(s){
  return String(s || "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, c) =>
    c[0] === "#" ? String.fromCodePoint(c[1].toLowerCase() === "x" ? parseInt(c.slice(2), 16) : +c.slice(1)) : (ENT[c] !== undefined ? ENT[c] : m));
}
const sinTags = h => des(String(h || "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
function lineas(h){
  return des(String(h || "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(li|p|h\d|td|tr|figcaption|div)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, ""))
    .split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}
const normal = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
// «1.200» = 1200, «11,5» = 11.5
function num(s){
  if (s == null) return null;
  let t = String(s).trim();
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  t = t.replace(",", ".");
  const n = parseFloat(t); return isFinite(n) ? n : null;
}
// Título: la web los escribe en mayúsculas en las páginas; se pasa a tipo frase respetando siglas (PR-A 35, GR 7…)
function titulo(s){
  s = sinTags(s);
  if (s !== s.toUpperCase()) return s;
  const PEQ = new Set(["de", "del", "la", "las", "el", "los", "y", "a", "al", "en", "por", "o", "e", "con", "desde", "hasta"]);
  const partes = s.toLowerCase().split(/(\s+|-|–|\(|\)|\/)/);
  let previo = "";
  return partes.map((w, i) => {
    if (!w || /^\s+$/.test(w) || /^[-–()\/]$/.test(w)){ if (w && !/^\s+$/.test(w)) previo = w; return w; }
    const tras = previo; previo = w;
    if (/^(pr|gr|sl|ign|cn|pn|p\.n\.)$/i.test(w)) return w.toUpperCase();
    if (/^[ivx]+$/i.test(w) && w.length > 1) return w.toUpperCase();
    if (i > 0 && PEQ.has(w) && !/^[–(\/]$/.test(tras)) return w;
    return w.charAt(0).toUpperCase() + w.slice(1);
  }).join("").replace(/\b(PR|GR|SL)-a\b/g, m => m.slice(0, -1) + "A");
}

// ---- Ficha técnica
const ETIQ = [
  ["distancia", /^(distancia|longitud)( total)?\b/],
  ["desnivel", /^desnivel( acumulado| positivo| total)?\b/],
  ["duracion", /^(duracion|tiempo)( aproximad[ao])?\b/],
  ["camino", /^tipo de camino\b/],
  ["tipo", /^tipo de (ruta|recorrido|sendero)\b/],
  ["poblacion", /^poblaci(on|ones)( mas cercanas?)?\b/],
  ["dificultad", /^dificultad\b/],
  ["ign", /^mapa ign\b/],
];
function ficha(html){
  const f = {};
  for (const l of lineas(html)){
    const m = l.match(/^([^:]{3,40}):\s*(.*)$/); if (!m) continue;
    const et = normal(m[1]), val = m[2].trim().replace(/\.$/, "");
    for (const [k, re] of ETIQ) if (!(k in f) && re.test(et) && val){ f[k] = val; break; }
  }
  const out = {};
  if (f.distancia){ const m = f.distancia.match(/([\d.,]+)\s*(km|kil|m\b)?/i); if (m){ let v = num(m[1]); if (m[2] && /^m$/i.test(m[2])) v = v / 1000; out.km = v; } out.distanciaTxt = f.distancia; }
  if (f.desnivel){
    // Si el texto explica la subida («el desnivel acumulado es de unos 300 m»), vale esa cifra; si da altitudes
    // («de 950 m a 1.180 m»), la diferencia; si no, la primera cifra. Antes se cogía siempre la primera, que a veces era la altitud.
    const t = f.desnivel, n = x => Math.round(num(x));
    let m;
    // «750 m de desnivel acumulado (altitud mínima 906 m…)» y «Sin desnivel destacable, a 300 m de altitud»: antes se cogía la altitud (2.0)
    if ((m = t.match(/([\d.,]+)\s*m(?:etros)?\.?\s*(?:de\s+)?desnivel/i))) out.desnivel = n(m[1]);
    else if (/^(sin desnivel|despreciable)/i.test(t)){ out.desnivel = 0; out.llano = true; }
    else if ((m = t.match(/desnivel[^.]*?(?:acumulado|de subida|positivo|descendido|total)[^.\d]*?([\d.,]+)\s*m\b/i))) out.desnivel = n(m[1]);
    else if ((m = t.match(/\bde\s+([\d.,]+)\s*m(?:\s*de altitud)?\s+(?:a|hasta)\s+(?:los\s+)?([\d.,]+)\s*m/i))) out.desnivel = Math.abs(n(m[2]) - n(m[1]));
    else if ((m = t.match(/(?:partimos|parte|comienza|empieza|sale)[^.]*?([\d.,]+)\s*m[^.]*?(?:hasta|a|en)\s+(?:los\s+)?([\d.,]+)\s*m/i)) && !/acumulad/i.test(t)) out.desnivel = Math.abs(n(m[2]) - n(m[1]));
    else if ((m = t.match(/([\d.,]+)\s*m/i) || t.match(/([\d.,]+)/))) out.desnivel = n(m[1]);
    out.desnivelTxt = t;
  }
  if (f.duracion){
    const d = f.duracion.toLowerCase();
    let h = null, m;
    if ((m = d.match(/(\d+)\s*:\s*(\d{2})/))) h = +m[1] + +m[2] / 60;
    else if ((m = d.match(/([\d.,]+)\s*(h|horas?)\b\s*(?:y\s*)?(?:(\d+)\s*(min|m\b))?/))) h = num(m[1]) + (m[3] ? +m[3] / 60 : 0);
    else if ((m = d.match(/(\d+)\s*min/))) h = +m[1] / 60;
    else if (/hora y media/.test(d)) h = 1.5;
    else if (/media hora/.test(d)) h = 0.5;
    else if (/menos de una hora/.test(d)) h = 0.75;
    else if (/una hora/.test(d)) h = 1;
    // «5 horas y media», «1 hora y media»: la media hora se perdía (2.0)
    if (h != null && Number.isInteger(h) && /\bhoras?\s+y\s+media\b/.test(d)) h += 0.5;
    if (h != null) out.horas = Math.round(h * 100) / 100;
    out.duracionTxt = f.duracion;
  }
  if (f.dificultad){
    const corta = f.dificultad.split(/[,.;:(]| por | tan solo| solo /)[0].trim();
    const d = normal(corta);
    out.dificultadTxt = corta.charAt(0).toUpperCase() + corta.slice(1).toLowerCase();
    if (corta.length < f.dificultad.length - 2) out.dificultadNota = f.dificultad.charAt(0).toUpperCase() + f.dificultad.slice(1);
    out.nivel = /muy alta|muy dificil|extrem/.test(d) ? 5 : /media alta|moderada alta/.test(d) ? 4 : /alta|dificil/.test(d) ? 5 :
      /media baja|baja media/.test(d) ? 2 : /baja|facil/.test(d) ? 1 : /media|moderad/.test(d) ? 3 : null;
  }
  if (f.camino) out.camino = f.camino;
  if (f.poblacion) out.poblacion = f.poblacion;
  if (f.ign) out.ign = f.ign;
  if (f.tipo) out.tipo = f.tipo;
  const tipo = normal((f.tipo || "") + " " + (f.camino || ""));
  if (/circular/.test(tipo)) out.circular = true; else if (/lineal|ida y vuelta/.test(tipo)) out.circular = false;
  return out;
}

// ---- Enlaces de la ficha (mapa, track, álbum, tiempo) e imágenes de mapa y perfil
function enlaces(html){
  const e = {};
  for (const m of String(html).matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)){
    const href = des(m[1]), txt = normal(sinTags(m[2])), tit = normal((m[0].match(/title="([^"]*)"/) || [])[1] || "");
    if (/^http:\/\/(www\.)?aemet/.test(href)) { if (!e.aemet) e.aemet = href.replace(/^http:/, "https:"); continue; }
    if (!e.wikiloc && /wikiloc\.com/.test(href)) e.wikiloc = href;
    else if (!e.album && /photos\.app\.goo\.gl|photos\.google\.com|flickr\.com/.test(href)) e.album = href;
    else if (!e.aemet && /aemet\.es/.test(href)) e.aemet = href;
    else if (!e.mapa && /\.(jpe?g|png|gif|pdf)$/i.test(href) && /^mapa|croquis/.test(txt + " " + tit) && /senderosdealmeria/.test(href)) e.mapa = href;
    else if (!e.mapa && /^mapa\b|^croquis/.test(txt) && /senderosdealmeria\.es/.test(href)) e.mapa = href;
  }
  for (const m of String(html).matchAll(/<img\b[^>]*>/gi)){
    const src = des((m[0].match(/\ssrc="([^"]+)"/) || [])[1] || ""), alt = normal(des((m[0].match(/alt="([^"]*)"/) || [])[1] || ""));
    const fichero = normal(src.split("/").pop());
    if (!e.perfil && (/perfil/.test(fichero) || /^perfil/.test(alt))) e.perfil = abs(src);
    else if (!e.mapaImg && (/^mapa/.test(fichero) || /^mapa/.test(alt)) && !/uploads\/20\d\d\/\d\d\/mapa\.png$/.test(src) && !/2015\/01\/mapa/.test(src)) e.mapaImg = abs(src);
  }
  if (!e.mapa && e.mapaImg) e.mapa = e.mapaImg.replace(/-\d+x\d+(\.\w+)$/, "$1");
  for (const k of Object.keys(e)) e[k] = e[k].replace(/^http:\/\//, "https://");
  return e;
}
const abs = u => u.startsWith("/") ? "https://senderosdealmeria.es" + u : u.replace(/^http:\/\//, "https://");

// ---- Texto de la ruta para leerlo en la app: desde la descripción (sin la ficha ni la tabla de enlaces), solo etiquetas seguras
const PERMITIDAS = new Set(["h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "b", "em", "i", "a", "figure", "figcaption", "img", "br", "blockquote"]);
function textoLimpio(html){
  let h = String(html || "");
  // empieza en la descripción si la hay; si no, después de la tabla de enlaces o de la ficha
  const iDesc = h.search(/<h[23][^>]*>\s*(descripci|el sendero|la ruta|recorrido)/i);
  if (iDesc > 0) h = h.slice(iDesc);
  else { const iT = h.lastIndexOf("</table>"); if (iT > 0 && iT < h.length * 0.5) h = h.slice(iT + 8); }
  h = h.replace(/<(script|style|iframe|noscript|form)[\s\S]*?<\/\1>/gi, "")
       .replace(/<table[\s\S]*?<\/table>/gi, "")
       .replace(/<!--[\s\S]*?-->/g, "");
  h = h.replace(/<\/?([a-z0-9]+)\b([^>]*)>/gi, (m, tag, attrs) => {
    tag = tag.toLowerCase(); const cierre = m[1] === "/";
    if (!PERMITIDAS.has(tag)) return "";
    if (cierre) return `</${tag}>`;
    if (tag === "a"){ const href = (attrs.match(/href="([^"]+)"/) || [])[1]; return href ? `<a href="${abs(des(href)).replace(/"/g, "&quot;")}">` : "<a>"; }
    if (tag === "img"){
      const src = (attrs.match(/\ssrc="([^"]+)"/) || [])[1]; if (!src) return "";
      const alt = (attrs.match(/alt="([^"]*)"/) || [])[1] || "", w = (attrs.match(/width="(\d+)"/) || [])[1], hh = (attrs.match(/height="(\d+)"/) || [])[1];
      if (/\/2015\/01\/|\/2020\/10\/track/.test(src)) return "";   // iconos de la tabla de enlaces
      return `<img src="${abs(des(src))}" alt="${alt.replace(/"/g, "&quot;")}"${w ? ` width="${w}"` : ""}${hh ? ` height="${hh}"` : ""} loading="lazy" decoding="async">`;
    }
    return `<${tag}>`;
  });
  // fuera los párrafos vacíos y el de redes sociales
  h = h.replace(/<p>\s*(<br>)?\s*<\/p>/g, "").replace(/<p>[^<]*Recuerda que nos puedes seguir[\s\S]*?<\/p>/gi, "")
       .replace(/<figure>\s*<\/figure>/g, "").replace(/\n{2,}/g, "\n").trim();
  return h;
}

// ---- Puntos de salida del mapa de Google My Maps (_pageData de la página /maps/d/embed)
function puntosMyMaps(htmlEmbed){
  const m = String(htmlEmbed || "").match(/var _pageData = ("(?:[^"\\]|\\.)*")/);
  if (!m) return [];
  let datos; try { datos = JSON.parse(JSON.parse(m[1])); } catch (e){ return []; }
  const out = [];
  (function andar(a){
    if (!Array.isArray(a)) return;
    if (typeof a[0] === "string" && Array.isArray(a[1]) && Array.isArray(a[1][0]) && Array.isArray(a[1][0][0]) && typeof a[1][0][0][0] === "number" && Array.isArray(a[5])){
      const [lat, lng] = a[1][0][0];
      const campo = n => { const c = a[5].find(x => Array.isArray(x) && x[0] === n); return c && Array.isArray(c[1]) ? c[1][0] : ""; };
      const desc = campo("descripción") || campo("description") || "";
      const url = (desc.match(/https?:\/\/(?:www\.)?senderosdealmeria\.es\/[^\s"]+/) || [""])[0];
      out.push({nombre: campo("nombre") || campo("name"), lat, lng, url, desc});
      return;
    }
    for (const x of a) andar(x);
  })(datos);
  return out;
}

// Lo que la web no tiene bien etiquetado (se comprueba en pruebas/datos.js)
const CORRECCIONES = {
  2780: {mar: true},                               // Playazo de Rodalquilar – Cerro de los Lobos: sale y llega al Playazo
  6022: {lat: 37.30275, lng: -2.57929},            // Aldeire – Los Canos: no está en el mapa de la web; es el inicio de su track en Wikiloc (296803799)
  356: {muni: "Serón"}, 4366: {muni: "Cuevas del Almanzora"},   // su enlace a la AEMET no lleva el municipio
};
const ZONAS = {"sierra-nevada": "Sierra Nevada", "cabo-de-gata": "Cabo de Gata", "sierra-de-los-filabres": "Filabres", "sierra-de-gador": "Sierra de Gádor", "sierra-de-maria-los-velez": "Sierra de María – Los Vélez", "otras-zonas": "Otras zonas"};
const slugUrl = u => String(u || "").replace(/^https?:\/\/(www\.)?senderosdealmeria\.es/, "").replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop();
// Rutas en las que la web da solo la ida: km y horas pasan a ser los de andar en total, y la ida va aparte (kmIda, horasIda).
// Cada una lleva el texto de la web con el que se comprobó: si la web lo cambia, no se aplica y sale en el informe.
const VUELTA = {
  324: ["2 km (Sólo ida)", {km: 4, kmIda: 2, nota: "La web no dice si la hora es solo de ida."}],
  478: ["1,06 km. (2,12 ida y vuelta, ya que es lineal)", {km: 2.12, kmIda: 1.06, horas: 0.67, horasIda: 0.33}],
  639: ["13 km. (2 km. más para retornar al punto de inicio)", {km: 15, kmIda: 13}],
  943: ["5,5 km (Solo ida, es una ruta lineal)", {km: 11, kmIda: 5.5, horas: 3, horasIda: 1.5}],
  1489: ["2,2 km. (solo ida)", {km: 4.4, kmIda: 2.2, horas: 1.5, horasIda: 0.75}],
  1524: ["6,1 km. (12,2 km ida y vuelta)", {km: 12.2, kmIda: 6.1}],
  1802: ["4,4 Km. (solo ida. Ida y vuelta de 8 a 11 km. en función de la ruta de vuelta )", {km: 11, kmIda: 4.4}],
  1941: ["5,9 km. (y otros tantos de vuelta al no ser ruta circular, salvo que situemos vehículos en ambos extremos de la ruta)", {km: 11.8, kmIda: 5.9}],
  2168: ["7,4 km. Sendero lineal, por lo que que ida y vuelta serían 14,8 km. Ver alternativas en mapa y apartado «La vuelta» al final de la descripción", {km: 14.8, kmIda: 7.4, horas: 7, horasIda: 3.5}],
  2309: ["9 km. Al ser sendero lineal, ida y vuelta serían 18 km. que se puede reducir a 11,4 km. dejando vehículos al principio de la ruta y en el Barranco del Palmer (ver descripción)", {km: 18, kmIda: 9, horas: 5.5}],
  2374: ["9 km. Al ser sendero lineal hay que dejar vehículos al principio y al final de la ruta, o hacer ida y vuelta con lo que serían 18 km", {km: 18, kmIda: 9, horas: 5, horasIda: 2.5, nota: "La web da 2,5 horas; la app cuenta el doble, por la vuelta."}],
  4535: ["4,2 km. senda + pista forestal (4,1 km) o Senda de Monterrey (4,3 km)", {km: 8.3, kmIda: 4.2}],
  5440: ["15,8 km + vuelta (ver opciones en sección «Regreso»)", {km: 31.6, kmIda: 15.8, horas: 9, horasIda: 4.5, nota: "Volviendo por el mismo camino; el tiempo de vuelta es una estimación de la app."}],
  5688: ["3,7 km + Vuelta. Total 12,85 km, si se sigue el recorrido circular explicado", {km: 12.85, kmIda: 3.7}],
};
function conVuelta(id, fi, nombre, avisos){
  const t = fi.distanciaTxt || "", v = VUELTA[id];
  if (v && v[0] === t) return Object.assign(fi, v[1]);
  if (v) avisos.push(`REVISAR: ha cambiado la distancia de ${nombre} («${t}»); la ida y la vuelta se calculan solas`);
  if (fi.km != null && /s[oó]lo (la )?ida|\+ ?vuelta|otros tantos|ida y vuelta (ser[ií]an|de)/i.test(t)){
    fi.kmIda = fi.km; fi.km = Math.round(fi.km * 200) / 100;
    if (fi.horas != null && /s[oó]lo (la )?ida/i.test(fi.duracionTxt || "")){ fi.horasIda = fi.horas; fi.horas = Math.round(fi.horas * 200) / 100; }
    if (!v) avisos.push(`REVISAR: ${nombre} parece dar solo la ida («${t}»); se cuenta el doble`);
  }
  return fi;
}
// ---- Pueblos que toca cada ruta, para el buscador: el municipio (del enlace a la AEMET) y los que se nombran al menos dos veces en la descripción
const {PUEBLOS, MUNICIPIOS, TEMAS} = typeof require !== "undefined" ? require("./pueblos.js") : {PUEBLOS: [], MUNICIPIOS: {}, TEMAS: {}};
function lugares(r, texto){
  const muni = MUNICIPIOS[(String(r.aemet || "").match(/(?:municipios|localidades)\/([a-z-]+?)-(?:id)?\d/) || [])[1]] || r.muni || null;
  const t = " " + normal(r.nombre + " . " + r.nombre + " . " + sinTags(texto)).replace(/\b(sierra|santa|calle|virgen|puerto|rambla|rio) (de |del |de la )?[a-z]+/g, " ") + " ";
  const ya = normal([muni, r.poblacion, r.nombre].join(" "));
  const pueblos = PUEBLOS.filter(p => { const n = normal(p); return n !== "almeria" && !(" " + ya + " ").includes(" " + n + " ") && t.split(" " + n + " ").length > 2; });
  const plano = " " + normal(sinTags(texto)) + " ";
  const temas = Object.keys(TEMAS).filter(k => TEMAS[k].test(plano));
  return {muni, pueblos, temas};
}
function franja(km){ return km == null ? null : km < 5 ? "paseo" : km <= 15 ? "corta" : "larga"; }

// ---- Todo junto
// pages, posts: lo que da /wp-json/wp/v2/{pages,posts}; cats: /categories; embed: HTML de My Maps
function extraer({pages, posts, cats, embed}){
  posts = posts.slice();
  const porId = new Map(pages.map(p => [p.id, p]));
  const catPorId = new Map(cats.map(c => [c.id, c]));
  const puntos = puntosMyMaps(embed);
  const puntoPorSlug = new Map(); for (const p of puntos) if (p.url) puntoPorSlug.set(slugUrl(p.url), p);
  const puntoPorNombre = new Map(); for (const p of puntos) puntoPorNombre.set(normal(p.nombre), p);
  const usados = new Set();
  // qué entrada enlaza a cada página (por data-id, por la dirección completa o por el último tramo de la dirección)
  const pagPorSlug = new Map(pages.map(p => [p.slug, p]));
  const pagPorSlug2 = pagPorSlug;
  // Solo cuentan las entradas que hablan de una ruta (las recopilatorias, «General», enlazan a muchas)
  const enlazadas = p => { const s = new Set(); const h = p.content.rendered;
    for (const m of h.matchAll(/data-id="(\d+)"/g)) if (porId.has(+m[1])) s.add(+m[1]);
    for (const m of h.matchAll(/href="([^"]+)"/g)){ const u = des(m[1]); if (!/senderosdealmeria\.es|^\//.test(u)) continue;
      const pid = (u.match(/[?&]page_id=(\d+)/) || [])[1]; const pg = pid ? porId.get(+pid) : pagPorSlug2.get(slugUrl(u)); if (pg && pg.parent) s.add(pg.id); }
    return s; };
  posts = posts.filter(p => !p.categories.includes(6) && enlazadas(p).size <= 3);
  // emparejado entrada ↔ página, de uno en uno y empezando por el más seguro: enlace + nombre parecido > enlace > solo nombre parecido (erratas)
  const pal = t => new Set(normal(t).split(" ").filter(w => w.length > 2 && !/^(sendero|senda|ruta|subida|del|las|los|por|pra|sla|de)$/.test(w)));
  const parecido = (a, b) => { const A = pal(a), B = pal(b); if (!A.size || !B.size) return 0; let c = 0; for (const w of A) if (B.has(w)) c++; return c / Math.max(A.size, B.size); };
  const candidatas = [];
  const rutasPag = pages.filter(p => p.parent);
  for (const p of posts){
    const enl = enlazadas(p);
    for (const pg of rutasPag){
      const par = Math.max(parecido(p.slug.replace(/-/g, " "), pg.slug.replace(/-/g, " ")), parecido(sinTags(p.title.rendered), sinTags(pg.title.rendered)));
      const v = (enl.has(pg.id) ? 1 : 0) + par;
      if (enl.has(pg.id) || par >= 0.6) candidatas.push([v, p, pg]);
    }
  }
  candidatas.sort((x, y) => y[0] - x[0]);
  const postPorPagina = new Map(), postUsado = new Set();
  for (const [, p, pg] of candidatas) if (!postPorPagina.has(pg.id) && !postUsado.has(p)){ postPorPagina.set(pg.id, p); postUsado.add(p); }
  const rutas = [], textos = {}, avisos = [];
  for (const pg of pages){
    if (!pg.parent) continue;                                      // portada y páginas de zona
    const html = pg.content.rendered;
    const fi = ficha(html);
    if (fi.km == null && fi.horas == null && fi.desnivel == null) continue;   // no es una ruta (portada, zona, página de mapa…)
    conVuelta(pg.id, fi, titulo(pg.title.rendered), avisos);
    const padre = porId.get(pg.parent);
    let zonaSlug = padre ? padre.slug : "otras-zonas";
    for (let a = padre, n = 0; a && n < 4; a = porId.get(a.parent), n++) if (ZONAS[a.slug]){ zonaSlug = a.slug; break; }
    const post = postPorPagina.get(pg.id);
    const cs = post ? post.categories.map(id => catPorId.get(id)).filter(Boolean) : [];
    const slugs = new Set(cs.map(c => c.slug));
    const comarcas = cs.filter(c => catPorId.get(c.parent) && catPorId.get(c.parent).slug === "por-zonas").map(c => sinTags(c.name));
    const en = enlaces(html);
    // El mapa a veces enlaza a una página de la web y no a la imagen: se busca la imagen dentro de esa página; si no la hay, no se pone
    if (en.mapa) en.mapa = en.mapa.replace(/["'].*$/, "");
    if (en.mapa && !/\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(en.mapa)){
      const pm = pagPorSlug.get(slugUrl(en.mapa)), im = pm ? [...pm.content.rendered.matchAll(/(?:href|src)="([^"]+\.(?:jpe?g|png|gif|webp))"/gi)].map(m => abs(des(m[1]))).filter(u => /uploads/.test(u)) : [];
      if (im.length) en.mapa = im[im.length - 1].replace(/-\d+x\d+(\.\w+)$/, "$1"); else { delete en.mapa; avisos.push("el mapa no es una imagen: " + titulo(pg.title.rendered)); }
    }
    const pt = puntoPorSlug.get(pg.slug) || puntoPorNombre.get(normal(sinTags(pg.title.rendered))) || (post && puntoPorNombre.get(normal(sinTags(post.title.rendered))));
    if (pt) usados.add(pt);
    // foto de portada: la destacada de la entrada; si no, la primera foto de la entrada o de la página que no sea mapa ni perfil
    const fotos = [post && post.jetpack_featured_media_url, ...[post && post.content.rendered, html].flatMap(h => [...String(h || "").matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)].map(m => m[1]))]
      .filter(Boolean).map(u => abs(des(u)).replace(/\?.*$/, "")).filter(u => /\/wp-content\/uploads\//.test(u) && !/\/2015\/01\/|\/2020\/10\//.test(u) && !/mapa|perfil|croquis|track|icono|logo/i.test(u.split("/").pop()) && !/\.gif$/i.test(u));
    const parrafos = h => [...String(h || "").matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m => sinTags(m[1]));
    const resumen = post ? parrafos(post.content.rendered).filter(l => !/^ver (la )?descripci|recuerda que nos puedes seguir/i.test(l) && l.length > 40).slice(0, 3).join("\n") : "";
    const nombre = titulo(pg.title.rendered).replace(/\s+-\s*|\s*-\s+/g, " – ");   // «Rodalquilar- Cerro» → «Rodalquilar – Cerro»
    const r = {
      id: pg.id, slug: pg.slug, nombre,
      zona: ZONAS[zonaSlug] || "Otras zonas", zonaSlug: ZONAS[zonaSlug] ? zonaSlug : "otras-zonas",
      comarcas,
      ...fi,
      franja: franja(fi.km),
      ninos: slugs.has("apta-ninos"), rio: slugs.has("junto-a-un-rio"), mar: slugs.has("junto-al-mar"), cine: slugs.has("escenarios-de-peliculas"),
      lat: pt ? +pt.lat.toFixed(5) : null, lng: pt ? +pt.lng.toFixed(5) : null,
      ...en,
      foto: fotos[0] || null, fotos: [...new Set(fotos)].slice(0, 6),
      resumen,
      web: pg.link, entrada: post ? post.link : null,
      fecha: (post ? post.date : pg.modified || "").slice(0, 10), mod: (pg.modified || "").slice(0, 10),
    };
    Object.assign(r, CORRECCIONES[pg.id] || {});
    Object.assign(r, lugares(r, html));
    const codigo = (nombre.match(/\b((?:PR|GR|SL)-?A?\s?-?\d+)/i) || [])[1]; if (codigo) r.codigo = codigo.toUpperCase().replace(/\s+/g, " ");
    for (const k of Object.keys(r)) if (r[k] == null || r[k] === "" || (Array.isArray(r[k]) && !r[k].length)) delete r[k];
    rutas.push(r);
    textos[pg.id] = textoLimpio(html);
    if (r.lat == null) avisos.push("sin punto en el mapa: " + r.nombre);
    if (!post) avisos.push("sin entrada (categorías): " + r.nombre);
  }
  for (const p of puntos) if (!usados.has(p)) avisos.push("punto del mapa sin ruta: " + p.nombre);
  // rutas repetidas (la web tiene algunas páginas duplicadas): se queda la que tiene entrada, punto y más datos
  const puntua = r => (r.entrada ? 4 : 0) + (r.lat ? 2 : 0) + Object.keys(r).length / 100 + (r.mod || "").replace(/-/g, "") / 1e9;
  const porNombre = new Map();
  for (const r of rutas){ const k = normal(r.nombre); const o = porNombre.get(k); if (!o || puntua(r) > puntua(o)) porNombre.set(k, r); }
  for (const r of rutas) if (porNombre.get(normal(r.nombre)) !== r){ delete textos[r.id]; avisos.push("repetida (se omite): " + r.nombre + " · " + r.web); }
  rutas.splice(0, rutas.length, ...porNombre.values());
  rutas.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return {rutas, textos, avisos, nPuntos: puntos.length};
}

if (typeof module !== "undefined") module.exports = {extraer, ficha, enlaces, textoLimpio, puntosMyMaps, titulo, num, lineas, normal};
