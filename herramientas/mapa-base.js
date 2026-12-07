// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Prepara el fondo del dibujo de la pestaña Mapa (se hace una vez, en GitHub Actions: «Mapa base»):
//  - mapa/relieve.webp: sombreado de las sierras, con la misma proyección que datos/mapa.json.
//    Altitudes: Terrain Tiles (Mapzen / AWS Open Data, terrarium, zoom 10), que vienen de SRTM y otros modelos públicos.
//  - datos/mapa-base.json: pueblos, ríos y autovías de la provincia, de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL).
// Uso: node herramientas/mapa-base.js   (necesita sharp e internet)
const fs = require("fs"), path = require("path"), sharp = require("sharp");
const R = p => path.join(__dirname, "..", p);
const M = JSON.parse(fs.readFileSync(R("datos/mapa.json"), "utf8"));
const proy = (lat, lng) => [(lng - M.L0) * M.c * M.k, (M.B1 - lat) * M.k];
const inv = (x, y) => [M.B1 - y / M.k, M.L0 + x / (M.c * M.k)];   // [lat, lng]

/* ---------- Relieve ---------- */
const Z = 10, N = 256 * 2 ** Z;
const mx = lng => (lng + 180) / 360 * N;
const my = lat => { const s = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * N; };
async function relieve(){
  const [latS] = inv(0, M.H), [, lngE] = inv(M.W, 0);
  const x0 = Math.floor(mx(M.L0) / 256) - 1, x1 = Math.floor(mx(lngE) / 256) + 1, y0 = Math.floor(my(M.B1) / 256) - 1, y1 = Math.floor(my(latS) / 256) + 1;
  const TW = x1 - x0 + 1, TH = y1 - y0 + 1, gw = TW * 256, gh = TH * 256, G = new Float32Array(gw * gh);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++){
    const u = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${tx}/${ty}.png`;
    let buf = null;
    for (let i = 0; i < 4 && !buf; i++){ try { const r = await fetch(u); if (r.ok) buf = Buffer.from(await r.arrayBuffer()); } catch(e){} if (!buf) await new Promise(r => setTimeout(r, 1500)); }
    if (!buf) throw new Error("no llega " + u);
    const {data} = await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject: true});
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++){
      const o = (j * 256 + i) * 3, e = data[o] * 256 + data[o + 1] + data[o + 2] / 256 - 32768;
      G[((ty - y0) * 256 + j) * gw + (tx - x0) * 256 + i] = e;
    }
  }
  console.log(`relieve: ${TW * TH} teselas de altitud`);
  const muestra = (lat, lng) => {
    const gx = mx(lng) - x0 * 256, gy = my(lat) - y0 * 256, i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j;
    const a = G[j * gw + i], b = G[j * gw + i + 1], c = G[(j + 1) * gw + i], d = G[(j + 1) * gw + i + 1];
    return a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) + c * (1 - fx) * fy + d * fx * fy;
  };
  const S = 0.85, W = Math.round(M.W * S), H = Math.round(M.H * S), E0 = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ const [lat, lng] = inv((x + .5) / S, (y + .5) / S); E0[y * W + x] = muestra(lat, lng); }
  // Suavizado 5×5: quita el ruido y las juntas de las teselas de altitud (en Sierra Nevada salían rayas)
  const E = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ let t = 0, n = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++){ const yy = y + j, xx = x + i; if (yy >= 0 && yy < H && xx >= 0 && xx < W){ t += E0[yy * W + xx]; n++; } } E[y * W + x] = t / n; }
  // Sombreado (luz del noroeste, 45°), con el relieve algo exagerado para que se lea a escala de provincia
  const metros = 111320 / (M.k * S), zf = 1.3, azm = (360 - 315 + 90) * Math.PI / 180, zen = (90 - 45) * Math.PI / 180;   // fórmula de sombreado de ESRI
  const out = Buffer.alloc(W * H * 4);
  let altas = 0;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++){
    const e = (dx, dy) => E[(y + dy) * W + x + dx];
    const dzdx = ((e(1, -1) + 2 * e(1, 0) + e(1, 1)) - (e(-1, -1) + 2 * e(-1, 0) + e(-1, 1))) / (8 * metros) * zf;
    const dzdy = ((e(-1, 1) + 2 * e(0, 1) + e(1, 1)) - (e(-1, -1) + 2 * e(0, -1) + e(1, -1))) / (8 * metros) * zf;
    const pend = Math.atan(Math.hypot(dzdx, dzdy)), asp = Math.atan2(dzdy, -dzdx);
    const hs = Math.max(0, Math.cos(zen) * Math.cos(pend) + Math.sin(zen) * Math.sin(pend) * Math.cos(azm - asp));
    const o = (y * W + x) * 4, h = e(0, 0);
    if (h <= 1){ continue; }                                       // el mar, transparente
    const base = Math.cos(zen);                                    // lo llano
    if (hs < base){ const a = Math.min(1, (base - hs) / base * 1.5); out[o] = 38; out[o + 1] = 36; out[o + 2] = 28; out[o + 3] = Math.round(a * 200); }
    else { const a = Math.min(1, (hs - base) / (1 - base) * 1.4); out[o] = 255; out[o + 1] = 255; out[o + 2] = 250; out[o + 3] = Math.round(a * 120); }
    if (h > 1500) altas++;
  }
  fs.mkdirSync(R("mapa"), {recursive: true});
  await sharp(out, {raw: {width: W, height: H, channels: 4}}).webp({quality: 55, alphaQuality: 60, effort: 6}).toFile(R("mapa/relieve.webp"));
  console.log(`relieve: mapa/relieve.webp ${W}×${H}, ${(fs.statSync(R("mapa/relieve.webp")).size / 1024).toFixed(0)} KB (${altas} píxeles por encima de 1.500 m)`);
}

/* ---------- Pueblos, ríos y autovías (OpenStreetMap) ---------- */
function simplificar(P, tol){
  if (P.length < 3) return P;
  let dmax = 0, im = 0; const [a, b] = [P[0], P[P.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
  for (let i = 1; i < P.length - 1; i++){ const d = Math.abs((b[0] - a[0]) * (a[1] - P[i][1]) - (a[0] - P[i][0]) * (b[1] - a[1])) / L; if (d > dmax){ dmax = d; im = i; } }
  return dmax > tol ? simplificar(P.slice(0, im + 1), tol).slice(0, -1).concat(simplificar(P.slice(im), tol)) : [a, b];
}
const camino = L => L.map(P => "M" + P.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")).join("");
const largo = P => P.reduce((t, p, i) => i ? t + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0, 0);
async function overpass(q){
  for (const host of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"]){
    for (let i = 0; i < 2; i++){
      try { const r = await fetch(host, {method: "POST", body: "data=" + encodeURIComponent(q), headers: {"Content-Type": "application/x-www-form-urlencoded", "User-Agent": "Senderos (indalo-apps.github.io/senderos)"}});
        if (r.ok) return (await r.json()).elements; console.log(host, r.status); } catch(e){ console.log(host, e.message); }
      await new Promise(r => setTimeout(r, 5000));
    }
  }
  throw new Error("Overpass no responde");
}
async function osm(){
  const A = 'area["boundary"="administrative"]["admin_level"="6"]["name"="Almería"]->.a;';
  const pueblos = await overpass(`[out:json][timeout:180];${A}node["place"~"^(city|town|village)$"](area.a);out body;`);
  const rios = await overpass(`[out:json][timeout:180];${A}way["waterway"="river"](area.a);out geom;`);
  const vias = await overpass(`[out:json][timeout:180];${A}way["highway"~"^(motorway|trunk)$"](area.a);out geom;`);
  // Pueblos: las ciudades y villas con más habitantes (Almería ya está en el dibujo)
  const hab = e => parseInt(String(e.tags.population || "").replace(/\D/g, "")) || (e.tags.place === "city" ? 50000 : e.tags.place === "town" ? 5000 : 0);
  const P = pueblos.filter(e => e.tags && e.tags.name && e.tags.name !== "Almería").map(e => { const [x, y] = proy(e.lat, e.lon); return [e.tags.name, +x.toFixed(1), +y.toFixed(1), hab(e)]; })
    .filter(p => p[1] > 0 && p[1] < M.W && p[2] > 0 && p[2] < M.H && (p[3] >= 2500 || /^(Vélez-Blanco|Vélez-Rubio|María|Rodalquilar|San José|Bayárcal|Laujar de Andarax|Serón|Mojácar|Níjar|Tabernas|Sorbas|Abla|Alhama de Almería|Fiñana|Gérgal|Bacares|Cóbdar|Lucainena de las Torres)$/.test(p[0])))
    .sort((a, b) => b[3] - a[3]).slice(0, 60);
  // Ríos: los que tienen nombre y cierta longitud, juntando sus tramos
  const porRio = {};
  for (const w of rios) if (w.tags && w.tags.name && w.geometry) (porRio[w.tags.name] ||= []).push(w.geometry.map(g => proy(g.lat, g.lon)));
  const R0 = Object.entries(porRio).map(([n, L]) => [n, L, L.reduce((t, P) => t + largo(P), 0)]).filter(([, , l]) => l > 25).sort((a, b) => b[2] - a[2]).slice(0, 12);
  const VI = vias.filter(w => w.geometry).map(w => w.geometry.map(g => proy(g.lat, g.lon)));
  const base = {
    fuente: "© colaboradores de OpenStreetMap (ODbL)", fecha: new Date().toISOString().slice(0, 10),
    pueblos: P,
    rios: camino(R0.flatMap(([, L]) => L).map(P => simplificar(P, .7)).filter(P => P.length > 1)),
    nombresRios: R0.map(([n]) => n),
    autovias: camino(VI.map(P => simplificar(P, .7)).filter(P => P.length > 1 && largo(P) > 2))
  };
  fs.writeFileSync(R("datos/mapa-base.json"), JSON.stringify(base) + "\n");
  console.log(`osm: ${P.length} pueblos, ${R0.length} ríos (${base.nombresRios.join(", ")}), autovías ${(base.autovias.length / 1024).toFixed(0)} KB, ríos ${(base.rios.length / 1024).toFixed(0)} KB`);
}

(async () => { await relieve(); if (!fs.existsSync(R("datos/mapa-base.json")) || process.argv.includes("--osm")) await osm(); else console.log("osm: ya está datos/mapa-base.json (con --osm se vuelve a bajar)"); })().catch(e => { console.error(e); process.exit(1); });
