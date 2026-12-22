// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Junta las partes de src/ y los datos y deja en la raíz: index.html (pequeña), app.<huella>.css, app.<huella>.js y datos.<huella>.js.
// Cada archivo lleva en el nombre la huella de su contenido: si no cambia, el móvil no lo vuelve a bajar al actualizar.
// También pone la versión y la lista de archivos en sw.js.  Uso: node herramientas/construir.js [--ver]
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const R = p => path.join(__dirname, "..", p);
const leer = p => fs.readFileSync(R(p), "utf8");
const huella = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);

const VERSION = leer("src/version.txt").trim();
const NOV = JSON.parse(leer("src/novedades.json"));

const modulos = fs.readdirSync(R("src/modulos")).filter(f => f.endsWith(".js")).sort();
const codigoApp = modulos.map(f => leer("src/modulos/" + f)).join("\n");

// ---- Datos: las rutas (sin el texto largo, que va en textos/<id>.html) y el mapa
const RUTAS = JSON.parse(leer("datos/rutas.json"));
// Rutas con recorrido (trazados/<id>.json, de herramientas/trazado.js): la ficha lo enseña
for (const r of RUTAS) if (fs.existsSync(R(`trazados/${r.id}.json`))) r.tr = 1;
// Fondo (relieve y mar) del plano de cada recorrido, y lo que pesa cada ruta para guardarla sin conexión (KB)
const FONDOS = fs.existsSync(R("trazados/fondos.json")) ? JSON.parse(leer("trazados/fondos.json")) : {};
const peso = p => fs.existsSync(R(p)) ? fs.statSync(R(p)).size : 0;
for (const r of RUTAS){
  if (r.tr && FONDOS[r.id] && fs.existsSync(R(`trazados/${r.id}.webp`))) r.fondo = FONDOS[r.id];
  r.kb = Math.round((peso(`textos/${r.id}.html`) + peso(`fotos/${r.id}-480.webp`) + peso(`fotos/${r.id}-960.webp`) + peso(`trazados/${r.id}.json`) + peso(`trazados/${r.id}.webp`)) / 1024);
}
const M = JSON.parse(leer("datos/mapa.json"));
// Fondo del dibujo (herramientas/mapa-base.js): ríos, autovías y los pueblos que interesan para ir de senderismo
if (fs.existsSync(R("datos/mapa-base.json"))){
  const B = JSON.parse(leer("datos/mapa-base.json"));
  const GRANDES = ["El Ejido", "Roquetas de Mar", "Adra", "Berja", "Vera", "Huércal-Overa", "Albox", "Níjar", "Tabernas", "Vélez-Rubio", "Carboneras", "Mojácar"];
  const OTROS = ["Dalías", "Garrucha", "Cuevas del Almanzora", "Olula del Río", "Macael", "Tíjola", "Serón", "Vélez-Blanco", "María", "Pulpí", "Sorbas", "Gérgal", "Fiñana", "Abla", "Laujar de Andarax", "Bayárcal", "Alhama de Almería", "Lucainena de las Torres", "Bacares", "Cóbdar", "Turre", "Gádor"];
  M.base = {rios: B.rios, autovias: B.autovias,
    pueblos: B.pueblos.filter(p => GRANDES.includes(p[0]) || OTROS.includes(p[0])).map(([n, x, y]) => [n, x, y, GRANDES.includes(n) ? 1 : 0]).sort((a, b) => b[3] - a[3])};
}
const ACT = (fs.existsSync(R("crudo/informe.txt")) ? leer("crudo/informe.txt").slice(0, 10) : "").trim();
const datosJs = "const RUTAS = " + JSON.stringify(RUTAS) + ";\nconst MAPA = " + JSON.stringify(M) + ";\nconst DATOS_FECHA = " + JSON.stringify(ACT) + ";\n";

// ---- Archivos que salen
const css = leer("src/kit.css") + "\n" + leer("src/app.css");
const js = `const VERSION = ${JSON.stringify(VERSION)};\nconst NOVEDADES = ${JSON.stringify(NOV)};\n` + leer("src/kit.js") + "\n" + codigoApp;
const nCss = `app.${huella(css)}.css`, nJs = `app.${huella(js)}.js`, nDatos = `datos.${huella(datosJs)}.js`;
const html = leer("src/plantilla.html")
  .replace(/@VERSION@/g, VERSION)
  .replace("@CSS@", nCss).replace("@JS@", nJs).replace("@DATOS@", nDatos);
const archivos = {[nCss]: css, [nJs]: js, [nDatos]: datosJs, "index.html": html};
const ARCHIVOS = ["index.html", nCss, nDatos, nJs, "fuentes/barlow-sc-600.woff2", "fuentes/barlow-sc-700.woff2", "fuentes/source-serif-4-700.woff2", "fuentes/source-serif-4-400-italic.woff2", "mapa/relieve.webp"];
const sw = leer("sw.js")
  .replace(/const CACHE = "senderos-[^"]+"/, `const CACHE = "senderos-${VERSION}"`)
  .replace(/const ARCHIVOS = \[.*?\];/, `const ARCHIVOS = ${JSON.stringify(ARCHIVOS)};`);
archivos["sw.js"] = sw;

const viejos = () => fs.readdirSync(R(".")).filter(f => /^(app|datos)\.[0-9a-f]{8}\.(css|js)$/.test(f) && !(f in archivos));
if (process.argv.includes("--ver")){
  const mal = Object.entries(archivos).filter(([n, c]) => !fs.existsSync(R(n)) || leer(n) !== c).map(([n]) => n).concat(viejos().map(n => "sobra " + n));
  console.log(mal.length ? "NO está al día: " + mal.join(", ") : "los archivos están al día"); process.exit(mal.length ? 1 : 0);
}
for (const f of viejos()) fs.unlinkSync(R(f));
for (const [n, c] of Object.entries(archivos)) fs.writeFileSync(R(n), c);
const kb = s => (Buffer.byteLength(s) / 1024).toFixed(0) + " KB";
console.log(`versión ${VERSION}: index.html ${kb(html)}, ${nCss} ${kb(css)}, ${nJs} ${kb(js)}, ${nDatos} ${kb(datosJs)} (${RUTAS.length} rutas)`);
