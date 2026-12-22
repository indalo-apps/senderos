// © 2026 Carlos Moreno Otto. Pruebas de los datos y de los archivos de la app (sin navegador).
const fs = require("fs"), path = require("path"), assert = require("assert");
const R = p => path.join(__dirname, "..", p);
const leer = p => fs.readFileSync(R(p), "utf8");
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

const rutas = JSON.parse(leer("datos/rutas.json"));
ok(rutas.length >= 80, `hay pocas rutas (${rutas.length})`);
ok(rutas.find(r => r.id === 1300).nivel === 1, "Los Escullos tiene dificultad Baja aunque su nota diga extremar la precaución");
const ids = new Set();
const FOTOS = JSON.parse(leer("fotos/indice.json"));
for (const r of rutas){
  ok(!ids.has(r.id), "ruta repetida " + r.id); ids.add(r.id);
  ok(r.nombre && r.nombre.length > 3, "ruta sin nombre " + r.id);
  ok(r.zona, "ruta sin zona " + r.nombre);
  ok(r.km > 0 && r.km < 80, "distancia rara en " + r.nombre + ": " + r.km);
  if (r.desnivel != null) ok(r.desnivel >= 0 && r.desnivel < 4000, "desnivel raro en " + r.nombre);
  // El desnivel no puede ser la altitud de salida (pasó en la 1.2: «1.940 m» en un sendero de 12 km con 526 m de subida)
  if (r.desnivel != null && r.km) ok(r.desnivel / r.km <= 150, "el desnivel de " + r.nombre + " parece una altitud: " + r.desnivel + " m en " + r.km + " km");
  // Auditoría de la 1.11.2: la cifra tiene que ser la del texto (medias horas perdidas, altitudes por desniveles, idas sin decir)
  const ent = t => +String(t).replace(/\./g, "").replace(",", ".");
  if (/^\d+ horas? y media/i.test(r.duracionTxt || "") && !r.kmIda) ok(r.horas % 1 === 0.5, `${r.nombre}: «${r.duracionTxt}» y sale ${r.horas} h`);
  { const m = String(r.desnivelTxt || "").match(/([\d.,]+)\s*m\.?\s*(?:de\s+)?desnivel/i); if (m) ok(r.desnivel === Math.round(ent(m[1])), `${r.nombre}: «${r.desnivelTxt}» y sale ${r.desnivel} m`); }
  if (/^(sin desnivel|despreciable)/i.test(r.desnivelTxt || "")) ok(r.desnivel === 0 && r.llano, r.nombre + " es llana y sale con " + r.desnivel + " m");
  if (/s[oó]lo (la )?ida|\+ ?vuelta|otros tantos/i.test(r.distanciaTxt || "")) ok(r.kmIda > 0 && r.km > r.kmIda, r.nombre + ": da solo la ida y no se dice");
  if (r.kmIda) ok(r.km > r.kmIda && r.km <= r.kmIda * 3.6, "ida y total raros en " + r.nombre);
  ok(r.km != null && r.franja === (r.km < 5 ? "paseo" : r.km <= 15 ? "corta" : "larga"), "la franja de distancia no es la del total en " + r.nombre);
  if (r.mapa) ok(/\.(jpe?g|png|gif|webp)(\?[^"']*)?$/i.test(r.mapa), "el mapa de " + r.nombre + " no es una imagen: " + r.mapa);
  ok(!/\S-\s|\s-\S/.test(r.nombre), "guion mal puesto en " + r.nombre);
  if (r.horas != null) ok(r.horas > 0 && r.horas < 15, "duración rara en " + r.nombre);
  if (r.nivel != null) ok([1, 2, 3, 4, 5].includes(r.nivel), "nivel raro en " + r.nombre);
  if (r.lat != null) ok(r.lat > 36.6 && r.lat < 38 && r.lng > -3.3 && r.lng < -1.5, "punto fuera de Almería: " + r.nombre);
  ok(/^https:\/\/senderosdealmeria\.es\//.test(r.web), "enlace a la web raro en " + r.nombre);
  for (const k of ["mapa", "perfil", "wikiloc", "aemet", "album"]) if (r[k]) ok(/^https:\/\//.test(r[k]), `enlace ${k} sin https en ${r.nombre}`);
  ok(fs.existsSync(R(`textos/${r.id}.html`)), "falta el texto de " + r.nombre);
  if (r.f){ ok(fs.existsSync(R(`fotos/${r.id}-480.webp`)) && fs.existsSync(R(`fotos/${r.id}-960.webp`)), "falta la foto de " + r.nombre); const fi = FOTOS[r.id]; ok(fi && fi.an >= 300 && fi.an / fi.al < 2.6, "la foto de " + r.nombre + " no es una foto (icono o perfil)"); }
  // Los nombres que ya han salido mal una vez
  ok(!/^(Sierra Nevada|Cabo de Gata|Otras Zonas|Sierra de Gádor|Sierra de los Filabres|Sierra de María – Los Vélez)$/.test(r.nombre), "una página de zona se ha colado como ruta: " + r.nombre);
  ok(!/senderos por almer|almendros en flor en almer|m[aá]s visitadas|despertado m[aá]s inter/i.test(r.nombre), "una entrada recopilatoria se ha colado como nombre: " + r.nombre);
}
ok(rutas.filter(r => r.lat != null).length >= rutas.length * 0.9, "faltan muchos puntos en el mapa");
ok(rutas.filter(r => r.entrada).length >= rutas.length * 0.8, "muchas rutas sin su entrada (sin categorías)");
// Los textos no llevan nada peligroso
for (const f of fs.readdirSync(R("textos")).filter(f => f.endsWith(".html"))){
  const t = leer("textos/" + f);
  ok(!/<script|<iframe|\son\w+=|javascript:/i.test(t), "texto con código: " + f);
}
// Recorridos (trazados/<id>.json): de una ruta que existe, que salen donde la ruta y miden lo que dice la ficha
const rad = x => x * Math.PI / 180, mts = (a, b) => 6371000 * 2 * Math.asin(Math.sqrt(Math.sin(rad(b[0] - a[0]) / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(rad(b[1] - a[1]) / 2) ** 2));
const conTr = fs.existsSync(R("trazados")) ? fs.readdirSync(R("trazados")).filter(f => /^\d+\.json$/.test(f)) : [];
for (const f of conTr){
  const t = JSON.parse(leer("trazados/" + f)), r = rutas.find(r => r.id === t.id);
  ok(r && f === t.id + ".json", "recorrido de una ruta que no existe: " + f);
  ok(t.p.length >= 50 && t.p.every(q => q.length === 4 && q[2] >= 0 && q[2] < 3500), "trazado raro en " + f);
  ok(t.p.every((q, i) => !i || q[3] >= t.p[i - 1][3]), "distancias que no crecen en " + f);
  const largo = !t.circular && r.km > t.km * 1.5 ? t.km * 2 : t.km;     // de ida: la ficha cuenta la vuelta
  if (r.km) ok(Math.abs(largo - r.km) / r.km < 0.2, `el recorrido de ${r.nombre} mide ${t.km} km y la ficha dice ${r.km}`);
  if (r.lat != null) ok(mts([r.lat, r.lng], t.p[0]) < 1500, "el recorrido de " + r.nombre + " no sale donde la ruta");
  ok(t.w.every((w, i) => w.n && w.km >= 0 && w.km <= t.km + 0.01 && (!i || w.km >= t.w[i - 1].km)), "puntos de paso desordenados en " + r.nombre);
  ok(fs.existsSync(R(`crudo/kml/${t.id}.kml`)), "falta el KML original de " + r.nombre);
}
ok(conTr.includes("2780.json"), "falta el recorrido del Playazo de Rodalquilar – Cerro de los Lobos");
ok(rutas.find(r => r.id === 2780).mar === true, "el Playazo de Rodalquilar – Cerro de los Lobos debe salir junto al mar (CORRECCIONES en extraer.js)");
// La app: construida y al día, con la versión en todos los sitios
const v = leer("src/version.txt").trim();
const idx = leer("index.html");
ok(idx.includes(`<meta name="app-version" content="${v}">`), "index.html sin la versión " + v);
for (const m of ['name="author"', 'name="copyright"', 'name="theme-color"', "viewport-fit=cover", 'rel="manifest"', "og:image"]) ok(idx.includes(m), "index.html sin " + m);
ok(leer("sw.js").includes(`const CACHE = "senderos-${v}"`), "sw.js sin la versión " + v);
ok(/const ARCHIVOS = \["index\.html",/.test(leer("sw.js")), "sw.js sin la lista de archivos");
ok(JSON.parse(leer("src/novedades.json"))[0][0] === v, "falta la novedad de la versión " + v);
const man = JSON.parse(leer("manifest.webmanifest"));
for (const i of man.icons) ok(fs.existsSync(R(i.src)), "falta el icono " + i.src);
for (const f of ["apple-touch-icon.png", "favicon-32.png", "icon-152.png", "icon-167.png", "og.png", "README.md", "LICENSE", ".nojekyll"]) ok(fs.existsSync(R(f)), "falta " + f);
ok(leer("sw.js").includes("trazados\\/\\d+\\.(json|webp)"), "sw.js no guarda los recorridos");
const rut = id => rutas.find(r => r.id === id);
ok(rut(873).desnivel === 619 && rut(1989).desnivel === 750 && rut(5688).km === 12.85 && rut(1321).horas === 1.5, "han vuelto las cifras malas de la 1.11.2");
ok(rutas.filter(r => r.muni).length === rutas.length, "rutas sin municipio (no se encuentran por el pueblo): " + rutas.filter(r => !r.muni).map(r => r.nombre).join(", "));
console.log(`datos: ${n} comprobaciones bien (${rutas.length} rutas, ${conTr.length} con recorrido)`);
