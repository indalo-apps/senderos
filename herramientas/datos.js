// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Baja las rutas de senderosdealmeria.es (contenido CC BY 4.0) y deja:
//   crudo/          lo que da la web tal cual (API de WordPress y puntos del mapa de My Maps), para poder repetir sin red
//   datos/rutas.json  las rutas, una por línea
//   textos/<id>.html  la descripción de cada ruta, limpia, para leerla en la app y guardarla sin conexión
//   fotos/<id>-480.webp y -960.webp  la foto de portada de cada ruta, en dos tamaños
//   crudo/cambios.json  rutas nuevas, quitadas y cambiadas respecto a la vez anterior (lo usa herramientas/version.js)
// Uso: node herramientas/datos.js            (con red: GitHub Actions)
//      node herramientas/datos.js --sin-red  (vuelve a extraer desde crudo/, sin bajar nada)
const fs = require("fs"), path = require("path");
const {extraer} = require("./extraer.js");
const R = p => path.join(__dirname, "..", p);
const SIN_RED = process.argv.includes("--sin-red");
const WEB = "https://senderosdealmeria.es";
const MID = "1NZfzjGYn5Sa5OBy8RwgqXkzvrILqaUk";      // mapa «Senderos de Almería» de la portada de la web
const UA = {"User-Agent": "Mozilla/5.0 (compatible; senderos-app/1.0; +https://indalo-apps.github.io/senderos/)"};

async function pedir(url, tipo = "json", intentos = 3){
  for (let i = 1; ; i++){
    try {
      const r = await fetch(url, {headers: UA});
      if (!r.ok) throw new Error(r.status + " " + url);
      return tipo === "json" ? await r.json() : tipo === "bin" ? Buffer.from(await r.arrayBuffer()) : await r.text();
    } catch (e){ if (i >= intentos) throw e; await new Promise(ok => setTimeout(ok, 1500 * i)); }
  }
}
async function todo(tipo, campos){
  let out = [];
  for (let p = 1; p < 20; p++){
    const j = await pedir(`${WEB}/wp-json/wp/v2/${tipo}?per_page=100&page=${p}&_fields=${campos}`).catch(e => { if (p > 1 && /^400/.test(e.message)) return []; throw e; });
    out = out.concat(j); if (j.length < 100) break;
  }
  return out;
}

(async () => {
  fs.mkdirSync(R("crudo"), {recursive: true});
  let pages, posts, cats, embed;
  if (SIN_RED){
    [pages, posts, cats] = ["paginas", "entradas", "categorias"].map(n => JSON.parse(fs.readFileSync(R(`crudo/${n}.json`), "utf8")));
    embed = fs.readFileSync(R("crudo/mymaps.html"), "utf8");
  } else {
    pages = await todo("pages", "id,slug,parent,link,title,content,modified");
    posts = await todo("posts", "id,slug,link,title,content,categories,date,modified,jetpack_featured_media_url");
    cats = await todo("categories", "id,name,slug,parent,count");
    let mid = MID;
    try { const home = await pedir(WEB + "/", "text"); mid = (home.match(/maps\/d\/[^"'\s]*mid=([\w-]+)/) || [])[1] || MID; } catch (e){}
    const html = await pedir(`https://www.google.com/maps/d/embed?mid=${mid}`, "text");
    const m = html.match(/var _pageData = "(?:[^"\\]|\\.)*";/);
    embed = m ? "<script>" + m[0] + "</script>" : "";
    if (!embed) console.warn("AVISO: no se encuentran los datos del mapa de My Maps");
    const guardar = (n, d) => fs.writeFileSync(R("crudo/" + n), JSON.stringify(d));
    guardar("paginas.json", pages); guardar("entradas.json", posts); guardar("categorias.json", cats);
    fs.writeFileSync(R("crudo/mymaps.html"), embed);
  }

  const {rutas, textos, avisos, nPuntos} = extraer({pages, posts, cats, embed});
  if (rutas.length < 80) throw new Error(`Solo salen ${rutas.length} rutas: la web ha cambiado o no responde. No se toca nada.`);

  // ---- Fotos de portada (solo las nuevas o cambiadas)
  fs.mkdirSync(R("fotos"), {recursive: true});
  const indiceF = R("fotos/indice.json");
  const indice = fs.existsSync(indiceF) ? JSON.parse(fs.readFileSync(indiceF, "utf8")) : {};
  let sharp = null; try { sharp = require("sharp"); } catch (e){ if (!SIN_RED) console.warn("AVISO: falta sharp; no se hacen fotos"); }
  let nuevasF = 0;
  for (const r of rutas){
    const prev = indice[r.id];
    if (r.foto && sharp && !SIN_RED && (!prev || prev.url !== r.foto || !fs.existsSync(R(`fotos/${r.id}-480.webp`)))){
      try {
        const bin = await pedir(r.foto, "bin");
        const img = sharp(bin).rotate();
        const meta = await img.metadata();
        for (const w of [480, 960]) await sharp(bin).rotate().resize({width: w, withoutEnlargement: true}).webp({quality: w === 480 ? 70 : 72}).toFile(R(`fotos/${r.id}-${w}.webp`));
        const an = meta.autoOrient ? meta.autoOrient.width : meta.width, al = meta.autoOrient ? meta.autoOrient.height : meta.height;
        indice[r.id] = {url: r.foto, an, al}; nuevasF++;
      } catch (e){ avisos.push("foto que no se puede bajar: " + r.nombre + " (" + e.message + ")"); }
    }
    const f = indice[r.id];
    if (f && fs.existsSync(R(`fotos/${r.id}-480.webp`))){ r.f = 1; r.fa = Math.round(f.an / f.al * 100) / 100; }
  }
  fs.writeFileSync(indiceF, JSON.stringify(indice, null, 0).replace(/},"/g, '},\n"'));

  // ---- Cambios respecto a la vez anterior
  const previoF = R("datos/rutas.json");
  const previas = fs.existsSync(previoF) ? JSON.parse(fs.readFileSync(previoF, "utf8")) : [];
  const pid = new Map(previas.map(r => [r.id, r]));
  const sin = r => { const c = {...r}; delete c.f; delete c.fa; return JSON.stringify(c); };
  const cambios = {
    nuevas: rutas.filter(r => !pid.has(r.id)).map(r => r.nombre),
    quitadas: previas.filter(p => !rutas.some(r => r.id === p.id)).map(r => r.nombre),
    cambiadas: rutas.filter(r => pid.has(r.id) && sin(pid.get(r.id)) !== sin(r)).map(r => r.nombre),
  };
  let textosCambiados = 0;

  // ---- Salida
  fs.mkdirSync(R("datos"), {recursive: true}); fs.mkdirSync(R("textos"), {recursive: true});
  fs.writeFileSync(previoF, "[\n" + rutas.map(r => JSON.stringify(r)).join(",\n") + "\n]\n");
  for (const [id, h] of Object.entries(textos)){
    const f = R(`textos/${id}.html`), nuevo = h + "\n";
    if (!fs.existsSync(f) || fs.readFileSync(f, "utf8") !== nuevo){ fs.writeFileSync(f, nuevo); textosCambiados++; }
  }
  for (const f of fs.readdirSync(R("textos"))) if (/^\d+\.html$/.test(f) && !textos[f.split(".")[0]]) fs.unlinkSync(R("textos/" + f));
  cambios.textos = textosCambiados;
  fs.writeFileSync(R("crudo/cambios.json"), JSON.stringify(cambios, null, 1));
  const informe = [`${new Date().toISOString().slice(0, 10)} · ${rutas.length} rutas · ${nPuntos} puntos en el mapa · ${nuevasF} fotos nuevas · ${textosCambiados} textos cambiados`,
    `nuevas: ${cambios.nuevas.length} · quitadas: ${cambios.quitadas.length} · con datos cambiados: ${cambios.cambiadas.length}`, ...avisos.map(a => "· " + a)].join("\n");
  fs.writeFileSync(R("crudo/informe.txt"), informe + "\n");
  console.log(informe);
})().catch(e => { console.error(e.message); process.exit(1); });
