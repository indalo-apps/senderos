// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Pasa a la app el track de una ruta bajado de Wikiloc (KML de Senderos de Almería).
// Busca la ruta por el número de Wikiloc (o por el nombre del archivo), copia el KML tal cual en crudo/kml/<id>.kml
// y deja trazados/<id>.json: el trazado con altitud y distancia acumulada, y los puntos de paso en el orden de la ruta.
// Uso: node herramientas/trazado.js ruta1.kml [ruta2.kml …]      (sin archivos: rehace todos los de crudo/kml/)
const fs = require("fs"), path = require("path");
const R = p => path.join(__dirname, "..", p);
const RUTAS = JSON.parse(fs.readFileSync(R("datos/rutas.json"), "utf8"));

const rad = x => x * Math.PI / 180;
function metros(a, b){
  const dLat = rad(b[0] - a[0]), dLng = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(h));
}
const des = s => s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
// «Cruce de senderos,a la izquierda» → «Cruce de senderos, a la izquierda»; sin punto final
const limpiar = s => { s = des(s).replace(/\s*,\s*/g, ", ").replace(/\s*\.\s*(?=\S)/g, ". ").replace(/\s+/g, " ").replace(/[.\s]+$/, ""); return s.charAt(0).toUpperCase() + s.slice(1).replace(/\bsel sendero\b/, "del sendero"); };
// Pictogramas de Wikiloc → tipo de punto (para la forma en el mapa)
const TIPO = {97: "salida", 74: "cruce", 94: "collado", 33: "cumbre", 90: "punto", 100: "monumento", 96: "ruinas", 125: "cortijo"};

function pasar(archivo){
  const kml = fs.readFileSync(archivo, "utf8");
  const wid = (kml.match(/wikiloc\.com\/[a-z-]+\/[a-z0-9-]+-(\d{5,})/) || [])[1];
  const base = path.basename(archivo).replace(/\.kml$/i, "").replace(/^[0-9a-f]{8}-/, "");
  const r = RUTAS.find(r => wid && r.wikiloc && (r.wikiloc.endsWith("-" + wid) || r.wikiloc.endsWith("id=" + wid))) || RUTAS.find(r => r.slug === base) || RUTAS.find(r => String(r.id) === base);
  if (!r) throw new Error(`${archivo}: no encuentro la ruta (Wikiloc ${wid || "?"})`);
  const coords = (kml.match(/<LineString>\s*<coordinates>([\s\S]*?)<\/coordinates>/) || [])[1];
  if (!coords) throw new Error(`${archivo}: no tiene trazado`);
  // [lat, lng, altitud]; la altitud del GPS a veces sale bajo cero junto al mar: se deja en 0
  const p = coords.trim().split(/\s+/).map(t => t.split(",").map(Number)).filter(c => c.length >= 2 && c.every(isFinite)).map(([lng, lat, e]) => [lat, lng, Math.max(0, e || 0)]);
  const acum = [0]; for (let i = 1; i < p.length; i++) acum.push(acum[i - 1] + metros(p[i - 1], p[i]));
  // Puntos de paso en el orden del archivo; cada uno se sitúa en el trazado a partir del anterior (en las idas y vueltas por el mismo camino, el de ida)
  const w = [];
  let desde = 0;
  const marcas = kml.split("<Placemark>").slice(1).filter(pm => /waypointStyle/.test(pm));
  // Algún archivo los trae del final al principio: si el primero cae más adelante que el último, se les da la vuelta
  const dondeCae = pm => { const c = ((pm.match(/<Point>\s*<coordinates>([^<]+)</) || [])[1] || "").split(",").map(Number); let k = 0, md = Infinity; p.forEach((q, i) => { const d = metros([c[1], c[0]], q); if (d < md){ md = d; k = i; } }); return k; };
  if (marcas.length > 1 && metros(p[0], p[p.length - 1]) >= 150 && dondeCae(marcas[0]) > dondeCae(marcas[marcas.length - 1])) marcas.reverse();
  for (const pm of marcas){
    const n = limpiar((pm.match(/<name>([\s\S]*?)<\/name>/) || [])[1] || "");
    const c = ((pm.match(/<Point>\s*<coordinates>([^<]+)</) || [])[1] || "").split(",").map(Number);
    const pic = +((pm.match(/pictograms\/(\d+)\.png/) || [])[1] || 0);
    if (!n || c.length < 2) continue;
    const q = [c[1], c[0]];
    let mejor = -1;
    for (let i = desde; i < p.length; i++){ const d = metros(q, p[i]); if (d < 30 && (i + 1 >= p.length || metros(q, p[i + 1]) >= d)){ mejor = i; break; } }
    if (mejor < 0){ let md = Infinity; for (let i = desde; i < p.length; i++){ const d = metros(q, p[i]); if (d < md){ md = d; mejor = i; } } }
    if (/fin de la ruta|llegada/i.test(n) && pm === marcas[marcas.length - 1]) mejor = p.length - 1;   // «llegada a playa» a mitad de camino no es el final
    desde = mejor;
    w.push({n, t: TIPO[pic] || "punto", lat: +q[0].toFixed(5), lng: +q[1].toFixed(5), e: Math.round(p[mejor][2]), km: +(acum[mejor] / 1000).toFixed(2)});
  }
  let sube = 0, baja = 0, ref = p[0][2];       // con un umbral de 5 m para no sumar el ruido del GPS
  for (const c of p){ if (c[2] - ref >= 5){ sube += c[2] - ref; ref = c[2]; } else if (ref - c[2] >= 5){ baja += ref - c[2]; ref = c[2]; } }
  const alts = p.map(c => c[2]);
  const t = {
    id: r.id, fuente: r.wikiloc || null, autor: "Senderos de Almería",
    km: +(acum[acum.length - 1] / 1000).toFixed(2), min: Math.round(Math.min(...alts)), max: Math.round(Math.max(...alts)),
    sube: Math.round(sube), baja: Math.round(baja), circular: metros(p[0], p[p.length - 1]) < 150,
    p: p.map((c, i) => [+c[0].toFixed(5), +c[1].toFixed(5), Math.round(c[2]), +(acum[i] / 1000).toFixed(3)]),
    w,
  };
  fs.mkdirSync(R("trazados"), {recursive: true}); fs.mkdirSync(R("crudo/kml"), {recursive: true});
  const destino = R(`crudo/kml/${r.id}.kml`);
  if (path.resolve(archivo) !== destino) fs.copyFileSync(archivo, destino);
  fs.writeFileSync(R(`trazados/${r.id}.json`), JSON.stringify(t) + "\n");
  console.log(`${r.nombre} (${r.id}): ${p.length} puntos, ${t.km} km (ficha: ${r.km} km), ${w.length} puntos de paso, de ${t.min} a ${t.max} m`);
}

let archivos = process.argv.slice(2);
if (!archivos.length && fs.existsSync(R("crudo/kml"))) archivos = fs.readdirSync(R("crudo/kml")).filter(f => f.endsWith(".kml")).map(f => R("crudo/kml/" + f));
if (!archivos.length){ console.log("Uso: node herramientas/trazado.js ruta.kml"); process.exit(1); }
for (const a of archivos) pasar(a);
