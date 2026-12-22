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
  await ctx.route(/senderosdealmeria\.es|open-meteo/, r => r.abort());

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
  await p.fill("#ini-q", "tijola"); await p.press("#ini-q", "Enter");
  await p.waitForURL("**/#rutas");
  await p.locator("#l-lista .tj").filter({hasText: "La Cerrá de Tíjola"}).waitFor();
  ok(/La Cerrá de Tíjola/.test(await p.locator("#l-lista .tj").first().textContent()) && /Tíjola/.test(await p.locator("#l-lista").textContent()), "el botón Buscar no encuentra Tíjola sin tilde");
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

  // 2.0 · Quitar una ruta con nota pregunta antes; recuperar una copia vieja no pisa lo nuevo
  await ir(id1); await p.click("#f-hecha"); await p.waitForSelector("#qh-si");
  ok(await p.evaluate(id => !!S.h[id], id1.slice(3)), "la ruta con nota se borra sin preguntar");
  await p.click('#dlg .btn[data-cierra]');
  await ir("#mis");
  const copia = f => ({name: "c.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(f))});
  await p.setInputFiles("#mis-recuperar", copia({app: "senderos", fecha: "2026-12-01T10:00:00Z", datos: {esq: 1, h: {[id1.slice(3)]: {f: "2026-11-01", nota: "vieja", con: "", t: 1}, 869: {f: "2026-10-01", nota: "otra", con: "", t: 1}}, q: {1300: {d: "2027-02-03"}}}}));
  await p.waitForSelector("#rc-si"); await p.click("#rc-si");
  ok(await p.evaluate(id => S.h[id].nota === "Prueba" && S.h[869].nota === "otra" && S.q[1300].d === "2027-02-03", id1.slice(3)), "al recuperar una copia vieja se pierde la nota nueva, o no entra lo que faltaba");
  ok(await p.locator(".mes").count() === 2 && await p.locator(".sellos li").count() >= 1, "Mis rutas no sale por meses o sin sellos");
  await ir("#r/1300"); await p.waitForSelector("#q-cal");
  const ics = await p.evaluate(() => citaICS(RID[1300], "2027-02-03"));
  ok(/DTSTART;TZID=Europe\/Madrid:20270203T090000/.test(ics) && /END:VCALENDAR\r\n$/.test(ics) && ics.split("\r\n").every(l => Buffer.byteLength(l) <= 75), "la cita del calendario no está bien hecha");
  await p.evaluate(() => { delete S.q[1300]; delete S.h[869]; guardar(); });

  // 2.0 · Luz: en Almería, el 22 de diciembre amanece sobre las 8:18 y anochece sobre las 17:57; el 21 de junio, 6:55 y 21:34
  const luz = await p.evaluate(() => [new Date(2026, 11, 22, 12), new Date(2026, 5, 21, 12)].flatMap(d => { const s = sol(36.84, -2.46, d); return [horaTxt(s.sale), horaTxt(s.pone)]; }));
  const min = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  ok(["8:18", "17:57", "6:55", "21:34"].every((h, i) => Math.abs(min(luz[i]) - min(h)) <= 5), "horas de sol malas: " + luz.join(" "));

  // 2.0 · Buscar por pueblo, por código pegado y por lo que se ve
  const busca = q => p.evaluate(q => filtrar(Object.assign({}, FILTRO_VACIO, {q})).length, q);
  for (const [q, n] of [["laujar", 5], ["berja", 5], ["carboneras", 4], ["pra297", 1], ["cascada", 5], ["facil", 5]]) ok(await busca(q) >= n, `buscar «${q}» da ${await busca(q)}`);

  // 2.0 · En ruta: sigue al GPS, avisa al salirse, distingue la ida de la vuelta y suelta el GPS al terminar
  await ctx.grantPermissions(["geolocation"]);
  const tr = JSON.parse(fs.readFileSync(path.join(RAIZ, "trazados/2780.json"), "utf8")), en = km => { const q = tr.p.find(q => q[3] >= km); return {latitude: q[0], longitude: q[1], accuracy: 8}; };
  await ctx.setGeolocation(en(0.3)); await ir("#r/2780"); await p.waitForSelector("#rec-ir"); await p.click("#rec-ir");
  const dice = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector("#viva")?.textContent || ""), re, {timeout: 6000}).then(() => true, () => false);
  ok(await dice("Km 0,3 de"), "En ruta no sitúa en la ida (km 0,3)");
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9]){ await ctx.setGeolocation(en(k)); await p.waitForTimeout(120); }
  await ctx.setGeolocation(en(9.4)); ok(await dice("Km 9,4 de"), "En ruta confunde la vuelta con la ida");
  await axe("En ruta");
  for (const d of [0, 1, 2]){ await ctx.setGeolocation({latitude: 36.8500 + d * 1e-5, longitude: -2.0130, accuracy: 8}); await p.waitForTimeout(150); }
  ok(await dice("Fuera del camino.*al (este|noreste|sureste)"), "En ruta no avisa al salirse, o no dice hacia dónde está el camino");
  await ctx.setGeolocation(en(9.67)); ok(await dice("Has llegado"), "En ruta no dice que has llegado");
  await p.click("#vv-112"); await p.waitForSelector('#dlg a[href="tel:112"]'); ok(await p.waitForFunction(() => /36°/.test(document.querySelector("#sos-pos").textContent), null, {timeout: 4000}).then(() => true, () => false), "el 112 no dice dónde estás");
  await p.keyboard.press("Escape"); await p.click("#vv-fin");
  ok(await p.evaluate(() => !VIVA && !document.querySelector("#viva") && !document.querySelector("#main").inert), "al terminar la ruta algo se queda abierto");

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
  await p.evaluate(url => verImagen(url, "Mapa de prueba"), mapaPrueba);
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
