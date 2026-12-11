// © 2026 Carlos Moreno Otto. Pruebas en el navegador: pantallas sin errores, accesibilidad (axe) en claro y oscuro,
// buscar, filtrar, marcar una ruta, Ajustes y funcionar sin conexión.
// Uso: node pruebas/navegador.js   (CHROME=/ruta/a/chrome para usar otro navegador)
const http = require("http"), fs = require("fs"), path = require("path");
const {chromium} = require("playwright");
const AXE = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const RAIZ = path.join(__dirname, "..");
const TIPOS = {".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml"};
let imagenValida = false;
const srv = http.createServer((q, s) => {
  if (q.url === "/mapa-prueba"){
    s.writeHead(200, {"Content-Type": imagenValida ? "image/png" : "text/html", "Cache-Control": "no-store"});
    if (imagenValida) fs.createReadStream(path.join(RAIZ, "icon-192.png")).pipe(s);
    else s.end("<h1>Imagen no disponible</h1>");
    return;
  }
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(RAIZ, p);
  if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end("no"); }
  s.writeHead(200, {"Content-Type": TIPOS[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache"}); fs.createReadStream(f).pipe(s);
});
let fallos = 0, bien = 0;
const ok = (c, m) => { if (c) bien++; else { fallos++; console.error("✗ " + m); } };

(async () => {
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const URL0 = `http://localhost:${srv.address().port}/`;
  const navegador = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  const ctx = await navegador.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 2, serviceWorkers: "allow"});
  const p = await ctx.newPage();
  const errores = [];
  p.on("pageerror", e => errores.push(e.message));
  p.on("console", m => { if (m.type() === "error" && !/Failed to load resource|ERR_INTERNET_DISCONNECTED|net::/.test(m.text())) errores.push(m.text()); });
  // Las imágenes de senderosdealmeria.es no se piden en las pruebas
  await ctx.route(/senderosdealmeria\.es/, r => r.abort());

  async function axe(nombre){
    await p.evaluate(AXE);
    const res = await p.evaluate(() => axe.run(document, {runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"], resultTypes: ["violations"]}));
    for (const v of res.violations) ok(false, `axe en ${nombre}: ${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 2).map(n => n.target.join(" ")).join(" | ")}`);
    if (!res.violations.length) bien++;
  }
  const ir = async h => { await p.goto(URL0 + h); await p.waitForSelector("main h1"); await p.waitForTimeout(250); };

  // 1. Pantallas, en claro y en oscuro
  for (const tema of ["light", "dark"]){
    await p.emulateMedia({colorScheme: tema});
    for (const h of ["", "#rutas", "#mapa", "#mis"]){ await ir(h); await axe(`${h || "#inicio"} (${tema})`); }
    await ir("#rutas"); const id = await p.$eval(".tj", b => b.dataset.ir); await ir(id);
    await p.waitForSelector("#f-texto h3, #f-texto p:not(.ayuda)"); await axe(`ficha (${tema})`);
    await ir("#r/2780"); await p.waitForSelector(".pasos [data-paso]"); await p.click("#rec-todos"); await p.click('[data-paso="8"]'); await axe(`ficha con recorrido (${tema})`);
    await p.click("#abrir-ajustes"); await p.waitForSelector("#dlg h2"); await axe(`Ajustes (${tema})`);
    await p.keyboard.press("Escape");
  }
  await p.emulateMedia({colorScheme: "light"});

  // 2. Buscar y filtrar
  await ir("#rutas");
  await p.fill("#l-q", "calar alto"); await p.waitForTimeout(150);
  const nCalar = await p.$$eval("#l-lista .tj", L => L.length);
  ok(nCalar >= 1 && nCalar <= 5, "buscar «calar alto» da " + nCalar);
  await p.fill("#l-q", ""); await p.click("#l-filtros"); await p.click('#dlg [data-t="ninos"]'); await p.click("#f-ver"); await p.waitForTimeout(150);
  const nNinos = await p.$$eval("#l-lista .tj", L => L.length);
  ok(nNinos > 5 && nNinos < 100, "filtro «apta niños» da " + nNinos);
  ok(await p.$eval("#l-puestos", e => /Apta niños/.test(e.textContent)), "el filtro puesto no sale como etiqueta");
  await p.evaluate(() => { Object.assign(FILTRO, FILTRO_VACIO); pintarResultados(); });

  await ir("");
  await p.fill("#ini-q", "tijola"); await p.click("#ini-buscar button");
  await p.waitForURL("**/#rutas");
  await p.locator("#l-lista .tj").filter({hasText: "La Cerrá de Tíjola"}).waitFor();
  ok(await p.locator("#l-lista .tj").count() === 1 && /Tíjola/.test(await p.locator("#l-lista").textContent()), "el botón Buscar no encuentra Tíjola sin tilde");
  await p.evaluate(() => { Object.assign(FILTRO, FILTRO_VACIO); pintarResultados(); });
  await ir("#r/1936"); await p.click("#f-quiero");
  await ir("#mis");
  ok(await p.locator("h2").filter({hasText: "Las que quiero hacer (1)"}).count() === 1 && await p.locator(".vacio-grande").count() === 0, "Mis rutas se declara vacía pese a tener una ruta pendiente");
  await ir("#r/1936"); await p.click("#f-quiero");

  // 3. Marcar una ruta como hecha y verla en Mis rutas
  await ir("#rutas"); const id1 = await p.$eval(".tj", b => b.dataset.ir); await ir(id1);
  await p.click("#f-hecha"); await p.waitForSelector("#f-h"); await p.fill("#h-nota", "Prueba"); await p.click('#f-h button[type="submit"]');
  await p.waitForTimeout(200);
  ok(await p.$eval("#f-hecha", b => b.getAttribute("aria-pressed") === "true"), "la ruta no queda marcada como hecha");
  await ir("#mis");
  ok(await p.$eval(".cifras div", e => /^\s*1\s*de \d+ rutas/.test(e.textContent)).catch(() => false), "Mis rutas no cuenta la ruta hecha");

  // 4. El mapa pinta puntos y abre una ruta al tocar un punto suelto
  await ir("#mapa");
  const nPuntos = await p.$$eval("#m-puntos .m-p, #m-puntos .m-g", L => L.length);
  ok(nPuntos > 5, "el mapa casi no tiene puntos: " + nPuntos);

  // 5. Sin conexión: con el service worker ya instalado, la app y la ficha visitada se abren sin red
  await p.goto(URL0); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(800);
  await ir(id1); await p.waitForSelector("#f-texto h3, #f-texto p:not(.ayuda)");
  await ctx.setOffline(true);
  await p.goto(URL0 + id1).catch(() => {}); await p.waitForSelector("main h1", {timeout: 5000}).catch(() => {});
  ok(await p.$("main h1") != null, "sin conexión la app no se abre");
  await p.waitForTimeout(600);
  ok(await p.$eval("#f-texto", e => !/No se ha podido cargar/.test(e.textContent)).catch(() => false), "sin conexión no sale el texto de una ruta ya vista");
  await ctx.setOffline(false);

  // Una respuesta opaca de error no completa la descarga; al reintentar, el visor usa la imagen de la caché.
  const mapaPrueba = `http://127.0.0.1:${srv.address().port}/mapa-prueba`;
  await ir("#r/2780");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  await p.evaluate(url => { const r = RID[2780]; r.mapa = url; r.perfil = null; pintarFicha(document.querySelector("main"), r); }, mapaPrueba);
  await p.click("#f-off");
  await p.waitForFunction(() => /Por guardar o verificar: mapa de la ruta/.test(document.querySelector("#f-off-msg").textContent));
  ok(await p.locator("#f-off").textContent() === "Completar descarga", "un mapa opaco que contiene HTML aparece como guardado");
  imagenValida = true;
  await p.click("#f-off");
  await p.waitForFunction(() => /mapa de la ruta/.test(document.querySelector("#f-off-msg").textContent) && !document.querySelector("#f-off-msg").textContent.includes("Por guardar"));
  ok(await p.locator("#f-off").textContent() === "Gestionar descarga", "una descarga completa no se puede gestionar");
  await ctx.setOffline(true);
  await p.click("#f-mapa");
  await p.waitForFunction(() => document.querySelector("#dlg img")?.naturalWidth > 0);
  ok(await p.locator("#dlg img").count() === 1, "el mapa verificado no se abre sin conexión");
  await p.keyboard.press("Escape");
  await p.reload();
  await p.waitForSelector("#f-rec svg[role=img]");
  await p.waitForFunction(() => !document.querySelector("#f-texto").textContent.includes("Cargando la descripción"));
  ok(await p.$eval("#f-texto", e => !/No se ha podido cargar/.test(e.textContent)), "el recorrido guardado o la descripción se pierden al recargar sin conexión");
  await ctx.setOffline(false);

  // 1.8: el relieve del mapa se guarda para usarlo sin conexión
  ok(/mapa\/relieve\.webp/.test(fs.readFileSync(path.join(RAIZ, "sw.js"), "utf8")), "el relieve del mapa no se guarda para usarlo sin conexión");
  ok(!errores.length, "errores en la consola: " + errores.slice(0, 5).join(" | "));
  await navegador.close(); srv.close();
  console.log(`navegador: ${bien} comprobaciones bien, ${fallos} mal`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
