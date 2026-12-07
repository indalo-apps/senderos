// © 2026 Carlos Moreno Otto. Prueba de usabilidad en el móvil (auditoría de la 1.0.1): mide lo que axe no ve.
// iPhone SE (375×667) y un iPhone con las barras de Safari (390×664), como quien entra por primera vez, con el aviso de instalar puesto.
// Uso: node pruebas/usabilidad.js   (CHROME=/ruta/a/chrome para usar otro navegador)
const http = require("http"), fs = require("fs"), path = require("path");
const {chromium} = require("playwright");
const RAIZ = path.join(__dirname, "..");
const TIPOS = {".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp"};
const srv = http.createServer((q, s) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(RAIZ, p);
  if (!f.startsWith(RAIZ) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ s.writeHead(404); return s.end(); }
  s.writeHead(200, {"Content-Type": TIPOS[path.extname(f)] || "application/octet-stream"}); fs.createReadStream(f).pipe(s);
});
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1";
const TESELA = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8+/btfwAJYQPS6cS8kQAAAABJRU5ErkJggg==", "base64");
let fallos = 0, bien = 0;
const ok = (c, m) => { if (c) bien++; else { fallos++; console.error("✗ " + m); } };

(async () => {
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const U = `http://localhost:${srv.address().port}/`;
  const nav = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  for (const [W, H] of [[375, 667], [390, 664]]){
    const ctx = await nav.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA, serviceWorkers: "block"});
    await ctx.route(/senderosdealmeria\.es/, r => r.abort());
    // El mapa del IGN no se pide: cada tesela es una imagen gris. Las pruebas del dibujo lo fuerzan; las del mapa real, al final.
    await ctx.route(/ign\.es/, r => r.fulfill({status: 200, contentType: "image/png", body: TESELA}));
    await ctx.addInitScript(() => { if (!localStorage.getItem("prueba-real")) localStorage.setItem("senderos-capa", "\"dibujo\""); });
    const p = await ctx.newPage(), T = `${W}×${H}`;
    // límite de lo que se ve: la barra de abajo (y el aviso de instalar, si está)
    const limite = () => p.evaluate(() => { const t = document.querySelector("#tabs").getBoundingClientRect().top; const ik = document.querySelector(".ik-banner"); const b = ik && ik.getBoundingClientRect(); return b && b.height ? Math.min(t, b.top) : t; });
    const aLaVista = async sel => { const lim = await limite(); return p.evaluate(([s, lim]) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= lim + 1; }, [sel, lim]); };
    const ir = async h => { await p.goto(U + h); await p.waitForSelector("main h1"); await p.waitForTimeout(300); };

    await ir(""); await p.waitForSelector(".ik-banner", {timeout: 3000}).catch(() => {});
    ok(await p.$(".ik-banner") != null, `${T}: no sale el aviso de instalar en el inicio (la prueba debe hacerse con él)`);
    ok(await p.evaluate(() => { const r = document.querySelector("#ini-cerca").getBoundingClientRect(), b = document.querySelector(".ik-banner").getBoundingClientRect(); return r.bottom <= b.top; }), `${T}: el aviso de instalar tapa «Rutas cerca de mí»`);
    // 1.4: la portada es el mapa de las sierras; tiene que empezar en la primera pantalla y sus botones, verse enteros
    ok(await p.evaluate(() => document.querySelector(".ini-mapa").getBoundingClientRect().top < innerHeight - 120), `${T}: el mapa de las sierras no empieza en la primera pantalla`);
    ok(await p.evaluate(() => [...document.querySelectorAll(".rapido button, .im-z, .otras, .destacada")].every(b => !/[a-záéíóúñü)][0-9]/i.test(b.textContent.replace(/\s+/g, " ")))), `${T}: el lector de pantalla junta texto y número en un botón del inicio («Para niños49 rutas»)`);
    ok(await p.evaluate(() => { const c = document.querySelector(".ini-mapa").getBoundingClientRect(), B = [...document.querySelectorAll(".im-z")].map(b => b.getBoundingClientRect());
      return B.every(b => b.left >= c.left - 1 && b.right <= c.right + 1) && B.every((a, i) => B.every((b, j) => i >= j || a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)); }), `${T}: los nombres de las sierras se salen del mapa o se pisan`);
    ok(await p.evaluate(() => { const i = document.querySelector("#ini-q"); return i.scrollWidth <= i.clientWidth + 2 && i.getBoundingClientRect().width > innerWidth * 0.75; }), `${T}: el buscador del inicio es estrecho`);

    // Rutas: varias tarjetas a la vista y compactas
    await ir("#rutas");
    const lim = await limite();
    const enteras = await p.evaluate(l => [...document.querySelectorAll(".tj")].filter(e => e.getBoundingClientRect().bottom <= l).length, lim);
    ok(enteras >= 3, `${T}: solo se ven ${enteras} rutas enteras al entrar en Rutas`);
    const altos = await p.$$eval(".tj", L => L.map(e => e.getBoundingClientRect().height));
    ok(Math.max(...altos) <= 132, `${T}: hay tarjetas de ${Math.round(Math.max(...altos))} px (máximo 132)`);
    ok(await p.$$eval(".tj-e .eti", L => L.every(e => e.textContent.trim().length > 1)), `${T}: etiquetas de tarjeta sin palabra`);
    // Filtros: el botón del pie se ve y lleva el número al día
    await p.click("#l-filtros"); await p.waitForSelector("#dlg #f-ver");
    ok(await aLaVista("#f-ver") || await p.evaluate(() => { const r = document.querySelector("#f-ver").getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), `${T}: el botón «Ver N rutas» no se ve`);
    await p.click('#dlg [data-t="mar"]'); await p.waitForTimeout(100);
    const [txt, n] = await p.evaluate(() => [document.querySelector("#f-ver").textContent, filtrar().length]);
    ok(txt.includes(String(n)), `${T}: el pie dice «${txt}» y salen ${n}`);
    ok(await p.evaluate(() => { const r = document.querySelector("#f-ver").getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), `${T}: tras tocar un filtro, «Ver N rutas» no se ve`);
    // con el botón atrás del móvil y una ventana abierta, la ventana se cierra
    await p.evaluate(() => { location.hash = "#inicio"; }); await p.waitForTimeout(250);
    ok(await p.$("#dlg") == null, `${T}: al cambiar de pantalla se queda una ventana abierta`);
    await p.evaluate(() => { location.hash = "#rutas"; }); await p.waitForTimeout(250);
    ok(await p.$eval("#l-cuantas", e => /14|rutas de/.test(e.textContent)), `${T}: la lista no se ha filtrado`);
    // Rutas → mapa con los filtros
    await p.click("#l-mapa"); await p.waitForSelector("#mapa-svg"); await p.waitForTimeout(300);
    ok(await p.$eval('.chips [data-ver="filtros"]', b => b.getAttribute("aria-pressed") === "true").catch(() => false), `${T}: «Ver en el mapa» no usa los filtros de Rutas`);
    await p.evaluate(() => { localStorage.removeItem("senderos-filtro"); localStorage.removeItem("senderos-ver-mapa"); localStorage.removeItem("senderos-vb"); });
    await p.evaluate(() => { Object.assign(FILTRO, FILTRO_VACIO); });

    // Mapa: entero a la vista al entrar, y al tocar un punto se ve su ruta
    await ir("#mapa");
    const mapa = await p.evaluate(() => { const r = document.querySelector("#mapa-caja").getBoundingClientRect(); return {top: r.top, bottom: r.bottom, h: r.height}; });
    ok(mapa.top < 260, `${T}: el mapa empieza a ${Math.round(mapa.top)} px`);
    ok(mapa.bottom <= await p.evaluate(() => document.querySelector("#tabs").getBoundingClientRect().top) + 1, `${T}: el mapa queda cortado por la barra de abajo`);
    const pt = await p.evaluate(() => { const g = [...document.querySelectorAll(".m-p .f")].find(e => { const r = e.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight - 150; }); if (!g) return null; const r = g.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    ok(pt, `${T}: no hay ningún punto suelto que tocar`);
    if (pt){ await p.mouse.click(pt[0], pt[1]); await p.waitForTimeout(300);
      ok(await p.evaluate(() => { const e = document.querySelector("#mapa-sel .tj"); if (!e) return false; const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= document.querySelector("#tabs").getBoundingClientRect().top; }), `${T}: tras tocar un punto no se ve la tarjeta de la ruta`); }

    // Auditoría visual: las rutas marcadas no se agrupan y la fila de botones avisa de que se desliza
    await p.evaluate(() => { localStorage.setItem("senderos-v1", JSON.stringify({h: {"5719": {f: "2026-11-30", t: 1}}, q: {"2691": 1}, off: {}, esq: 1})); localStorage.removeItem("senderos-vb"); localStorage.removeItem("senderos-ver-mapa"); localStorage.removeItem("senderos-filtro"); });
    await p.goto(U + "#mapa"); await p.reload(); await p.waitForSelector("#mapa-svg"); await p.waitForTimeout(400);
    ok(await p.$$eval("#m-puntos .m-p.h", L => L.length) === 1 && await p.$$eval("#m-puntos .m-p.q", L => L.length) === 1, `${T}: a vista de provincia no se ven la ruta hecha y la que quiero hacer`);
    ok(await p.$eval(".chips", e => e.scrollWidth <= e.clientWidth + 2 || e.classList.contains("mas-dcha")), `${T}: la fila de botones del mapa no avisa de que se desliza`);
    ok(await p.$$eval(".m-rot text.z", L => { const c = document.querySelector("#mapa-caja").getBoundingClientRect(); return L.every(t => { const r = t.getBoundingClientRect(); return r.left >= c.left - 1 && r.right <= c.right + 1; }); }), `${T}: algún rótulo del mapa se sale`);
    // Revisión de diseño (1.2.2): ningún círculo con número tapa una ✓ o una ★
    ok(await p.evaluate(() => { const M = [...document.querySelectorAll("#m-puntos .m-p.h .f, #m-puntos .m-p.q .f")].map(e => e.getBoundingClientRect());
      return [...document.querySelectorAll("#m-puntos .m-g .f")].every(e => { const g = e.getBoundingClientRect(), gx = g.x + g.width / 2, gy = g.y + g.height / 2;
        return M.every(m => Math.hypot(m.x + m.width / 2 - gx, m.y + m.height / 2 - gy) >= g.width / 2 + m.width / 2 - 2); }); }), `${T}: un círculo con número tapa una ruta hecha o la que quiero hacer`);
    // Ficha: acciones en la primera pantalla y «En el mapa»
    await ir("#r/5719");
    ok(await p.$$eval(".marcar .btn", L => L.every(b => b.getBoundingClientRect().height <= 58)), `${T}: los botones Hecha / Quiero hacerla se parten en dos líneas`);
    ok(await p.$$eval(".cifras-ruta .cifra", L => L.length === 4), `${T}: la ficha no tiene las cuatro cifras`);
    ok(await p.evaluate(() => { const e = document.querySelector("#f-llegar"); return e && e.getBoundingClientRect().top < innerHeight; }), `${T}: «Cómo llegar» no está en la primera pantalla de la ficha`);
    ok(await p.$("#f-off") != null && await p.$("#f-enmapa") != null, `${T}: faltan botones en la barra de la ficha`);
    await p.waitForSelector("#f-indice:not([hidden])", {timeout: 3000}).catch(() => {});
    ok(await p.$$eval("#f-indice [data-ap]", L => L.length >= 3), `${T}: la descripción no tiene índice de apartados`);
    ok(await p.$("#f-resumen") == null, `${T}: «En pocas palabras» repite el principio de la descripción`);
    ok(await p.$("#f-rec") == null, `${T}: una ruta sin track enseña «El recorrido»`);
    // Ficha con recorrido: plano, perfil, 23 pasos; al tocar un paso se marca en el plano y en el perfil
    await ir("#r/2780"); await p.waitForSelector(".pasos [data-paso]", {timeout: 4000}).catch(() => {});
    ok(await p.$$eval(".pasos [data-paso]", L => L.length === 23), `${T}: el recorrido no tiene sus 23 puntos de paso`);
    ok(await p.evaluate(() => { const s = document.querySelectorAll("#f-rec svg[role=img]"); return s.length === 2 && [...s].every(e => e.getBoundingClientRect().width > innerWidth * 0.75 && e.getAttribute("aria-label").length > 40); }), `${T}: faltan el plano o el perfil, o son estrechos o sin descripción`);
    await p.click('[data-paso="8"]');
    ok(await p.evaluate(() => !!document.querySelector(".m-anillo") && !!document.querySelector(".p-sel") && document.querySelector('[data-paso="8"]').getAttribute("aria-pressed") === "true" && /Cerro de los Lobos/.test(document.querySelector("#rec-sel").textContent)), `${T}: tocar un paso no lo marca en el plano y el perfil`);
    await ir("#r/5719");
    await p.click("#f-enmapa"); await p.waitForSelector("#mapa-svg"); await p.waitForTimeout(300);
    ok(await aLaVista("#mapa-sel .tj") || await p.evaluate(() => !!document.querySelector("#mapa-sel .tj")), `${T}: «En el mapa» no enseña la ruta en el mapa`);

    // 1.6: la cabecera no se mueve al cambiar de pestaña (en la 1.5 el body tomaba la clase .en-mapa y bajaba 12 px)
    for (const h of ["", "#rutas", "#mapa", "#mis"]){ await ir(h); ok(await p.evaluate(() => document.querySelector("#cab").getBoundingClientRect().top === 0 && getComputedStyle(document.body).marginTop === "0px"), `${T} ${h || "#inicio"}: la cabecera no empieza arriba del todo`); }
    // 1.6: en la ficha la dificultad no se parte en dos líneas; la descripción larga sale plegada y se abre
    await ir("#r/2780"); await p.waitForTimeout(500);
    ok(await p.evaluate(() => { const b = document.querySelector(".cifra-txt b"); return !b || b.getBoundingClientRect().height < parseFloat(getComputedStyle(b).lineHeight) * 1.6; }), `${T}: la dificultad de la ficha ocupa dos líneas`);
    ok(await p.evaluate(() => document.querySelector("#f-texto").classList.contains("plegado") && !document.querySelector("#f-leer").hidden), `${T}: la descripción larga no sale plegada`);
    await p.click("#f-leer");
    ok(await p.evaluate(() => !document.querySelector("#f-texto").classList.contains("plegado") && document.querySelector("#f-leer").hidden), `${T}: «Leer la descripción entera» no abre el texto`);
    // Nada de menos de 44 px ni nada que se salga, también con letra muy grande
    for (const letra of ["grande", "muy"]){
      await p.evaluate(l => localStorage.setItem("senderos-pref", JSON.stringify({letra: l, tema: "auto", orden: "nombre"})), letra);
      for (const h of ["", "#rutas", "#mapa", "#mis", "#r/5719", "#r/2780"]){
        await ir(h);
        const r = await p.evaluate(() => ({
          peq: [...document.querySelectorAll("button, a[href], input:not(.sr-only), select, summary")].filter(e => { const b = e.getBoundingClientRect(); return b.width && !e.closest(".texto, .creditos, .credito, .ayuda, p") && (b.height < 43.5 || b.width < 43.5); }).map(e => (e.textContent || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 25)),
          sale: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1}));   // innerWidth crece con lo que se sale en el móvil: se mide con clientWidth
        ok(!r.peq.length, `${T} letra ${letra} ${h || "#inicio"}: menos de 44 px: ${r.peq.slice(0, 4).join(" · ")}`);
        ok(!r.sale, `${T} letra ${letra} ${h || "#inicio"}: algo se sale por la derecha`);
        if (!h) ok(await p.evaluate(() => { const c = document.querySelector(".ini-mapa").getBoundingClientRect(), B = [...document.querySelectorAll(".im-z")].map(b => b.getBoundingClientRect());
          return B.every(b => b.left >= c.left - 1 && b.right <= c.right + 1) && B.every((a, i) => B.every((b, j) => i >= j || a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)); }), `${T} letra ${letra}: los nombres de las sierras se salen o se pisan`);
      }
    }
    // 1.7: el mapa real del IGN (teselas falsas en la prueba): se ve entero, agrupa, acerca al tocar un número y abre la ruta al tocar un punto
    await p.evaluate(() => { localStorage.setItem("prueba-real", "1"); localStorage.setItem("senderos-capa", "\"topo\""); localStorage.removeItem("senderos-vista"); localStorage.removeItem("senderos-ver-mapa");
      localStorage.setItem("senderos-pref", JSON.stringify({letra: "normal", tema: "auto", orden: "nombre"})); });
    await ir("#mapa"); await p.reload(); await p.waitForSelector("#mapa-l .leaflet-marker-icon", {timeout: 5000}).catch(() => {});
    ok(await p.$("#mapa-l .leaflet-tile") != null, `${T}: el mapa real no pide teselas del IGN`);
    ok(await p.$$eval("#mapa-l .l-p, #mapa-l .l-g", L => L.length) > 5, `${T}: el mapa real casi no tiene puntos`);
    { const c = await p.evaluate(() => { const r = document.querySelector("#mapa-caja").getBoundingClientRect(); return {top: r.top, bottom: r.bottom, h: r.height}; });
      ok(c.top < 260 && c.h >= 300, `${T}: el mapa real empieza a ${Math.round(c.top)} px y mide ${Math.round(c.h)} px`);
      ok(c.bottom <= await p.evaluate(() => document.querySelector("#tabs").getBoundingClientRect().top) + 1, `${T}: el mapa real queda cortado por la barra de abajo`); }
    ok(await p.$$eval("#mapa-l [role=button]", L => L.every(e => (e.getAttribute("aria-label") || "").trim())), `${T}: algún punto del mapa real no tiene nombre para el lector de pantalla`);
    { const z0 = await p.evaluate(() => LM.getZoom()); await p.click("#mapa-l .l-g"); await p.waitForTimeout(700);
      ok(await p.evaluate(() => LM.getZoom()) > z0, `${T}: tocar un número no acerca el mapa real`); }
    await p.evaluate(() => LM.setView([RID["5719"].lat, RID["5719"].lng], 15, {animate: false})); await p.waitForTimeout(400);
    await p.evaluate(() => { const m = marcadores["5719"]; m.fire("click"); }); await p.waitForTimeout(500);
    ok(await aLaVista("#mapa-sel .tj"), `${T}: en el mapa real, tocar un punto no enseña su ruta`);
    ok(await p.evaluate(() => document.querySelector("#mapa-l").classList.contains("con-nombres")), `${T}: de cerca no salen los nombres de las rutas`);
    await p.click('.capas [data-capa="sat"]'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => [...document.querySelectorAll("#mapa-l .leaflet-tile")].some(i => /pnoa/.test(i.src))), `${T}: «Satélite» no pone la foto del IGN`);
    await ir("#r/5719"); await p.click("#f-enmapa"); await p.waitForSelector("#mapa-l"); await p.waitForTimeout(600);
    ok(await aLaVista("#mapa-sel .tj") && await p.evaluate(() => { const m = marcadores["5719"]; const r = m && m.getElement() && m.getElement().getBoundingClientRect(), s = document.querySelector("#mapa-sel").getBoundingClientRect(); return r && r.bottom < s.top; }), `${T}: «En el mapa» con el mapa real no enseña la ruta por encima de su tarjeta`);
    { const r = await p.evaluate(() => [...document.querySelectorAll("button, a[href], summary")].filter(e => { const b = e.getBoundingClientRect(); return b.width && !e.closest(".texto, .credito, .ayuda, p, .leaflet-control-attribution") && (b.height < 43.5 || b.width < 43.5); }).map(e => (e.textContent || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 25)));
      ok(!r.length, `${T}: en el mapa real hay botones de menos de 44 px: ${r.slice(0, 4).join(" · ")}`); }
    // 1.7.1: en un iPad (pantalla ancha), el mapa alejado se deja arrastrar y el pellizco no salta a un zoom entero
    await p.setViewportSize({width: 820, height: 1180}); await ir("#mapa"); await p.reload(); await p.waitForSelector("#mapa-l .leaflet-marker-icon", {timeout: 5000}).catch(() => {});
    await p.evaluate(() => { LM.setZoom(LM.getMinZoom(), {animate: false}); }); await p.waitForTimeout(300);
    { const a = await p.evaluate(() => LM.getCenter().lng);
      await p.evaluate(() => { LM.panBy([-300, 0], {animate: false}); LM.fire("dragend"); }); await p.waitForTimeout(700);   // los límites justos de la 1.7 lo devolvían a su sitio
      ok(Math.abs(await p.evaluate(() => LM.getCenter().lng) - a) > .3, `${T}: en el iPad el mapa alejado no se deja arrastrar`); }
    ok(await p.evaluate(() => LM.options.zoomSnap < 1), `${T}: el zoom del mapa salta a números enteros`);
    // 1.7.2: sin rayas entre teselas: se solapan y no se suman (la mezcla «plus-lighter» de Leaflet las hacía claras)
    ok(await p.$eval("#mapa-l img.leaflet-tile", t => { const c = getComputedStyle(t); return c.mixBlendMode === "normal" && parseFloat(c.width) > 256; }), `${T}: las teselas del mapa dejan rayas entre ellas`);
    await p.setViewportSize({width: W, height: H});
    // Si no llegan las teselas, se ve el dibujo y se avisa
    await ctx.unroute(/ign\.es/); await ctx.route(/ign\.es/, r => r.abort());
    await p.evaluate(() => localStorage.setItem("senderos-capa", "\"topo\"")); await ir("#mapa"); await p.reload(); await p.waitForSelector("#mapa-svg", {timeout: 6000}).catch(() => {});
    ok(await p.$("#mapa-svg") != null && /dibujo/.test(await p.$eval("#mapa-msg", e => e.textContent)), `${T}: sin teselas del IGN no se pasa al dibujo con aviso`);
    await p.evaluate(() => localStorage.removeItem("prueba-real"));
    await ctx.close();
  }
  await nav.close(); srv.close();
  console.log(`usabilidad: ${bien} comprobaciones bien, ${fallos} mal`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
