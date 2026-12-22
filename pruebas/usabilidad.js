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
let fallos = 0, bien = 0;
const ok = (c, m) => { if (c) bien++; else { fallos++; console.error("✗ " + m); } };

(async () => {
  await new Promise(r => srv.listen(0, "127.0.0.1", r));
  const U = `http://localhost:${srv.address().port}/`;
  const nav = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  for (const [W, H] of [[375, 667], [390, 664]]){
    const ctx = await nav.newContext({viewport: {width: W, height: H}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA, serviceWorkers: "block"});
    await ctx.route(/senderosdealmeria\.es|open-meteo/, r => r.abort());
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
    // 1.8.2: el mapa del inicio tiene el mismo fondo que la pestaña Mapa (relieve, ríos y autovías)
    ok(await p.evaluate(() => !!document.querySelector(".ini-mapa .m-relieve") && !!document.querySelector(".ini-mapa .m-rio") && !!document.querySelector(".ini-mapa .m-via")), `${T}: el mapa del inicio no tiene el relieve, los ríos o las autovías`);
    ok(await p.evaluate(() => { const i = document.querySelector("#ini-q"); return i.scrollWidth <= i.clientWidth + 2 && i.getBoundingClientRect().width > innerWidth * 0.80 && !document.querySelector("#ini-buscar button"); }), `${T}: el buscador del inicio es estrecho o lleva un botón que sobra`);
    // 1.11: «Una ruta para hoy» asoma en la primera pantalla y dice por qué se propone (si hay motivo); los accesos rápidos, en dos columnas
    await p.evaluate(() => scrollTo(0, 0));
    ok(await p.evaluate(() => { const h = [...document.querySelectorAll("h2.seccion")].find(e => /para hoy/.test(e.textContent)), t = document.querySelector("#tabs").getBoundingClientRect().top, r = h.getBoundingClientRect(); return r.bottom <= t + 1 || r.top >= t - 1; }), `${T}: la barra de abajo corta el título «Una ruta para hoy»`);
    ok(await p.$$eval(".rapido button", L => new Set(L.map(b => Math.round(b.getBoundingClientRect().left))).size === 2), `${T}: los accesos rápidos no van en dos columnas`);

    // Rutas: varias tarjetas a la vista y compactas
    await ir("#rutas");
    const lim = await limite();
    const enteras = await p.evaluate(l => [...document.querySelectorAll(".tj")].filter(e => e.getBoundingClientRect().bottom <= l).length, lim);
    // 1.8.5 · una tarjeta con las etiquetas partidas en dos líneas mide una línea más: se piden 2 enteras y la tercera, al menos a medias
    const tercera = await p.evaluate(l => { const t = document.querySelectorAll(".tj")[2]; if (!t) return 1; const r = t.getBoundingClientRect(); return Math.max(0, Math.min(r.bottom, l) - r.top) / r.height; }, lim);
    ok(enteras >= 3 || (enteras >= 2 && tercera >= 0.5), `${T}: solo se ven ${enteras} rutas enteras al entrar en Rutas`);
    const altos = await p.$$eval(".tj", L => L.map(e => { const te = e.querySelector(".tj-e"), un = te && te.firstElementChild ? te.firstElementChild.getBoundingClientRect().height : 0; return e.getBoundingClientRect().height - (te ? Math.max(0, te.getBoundingClientRect().height - un) : 0); }));
    ok(Math.max(...altos) <= 132, `${T}: hay tarjetas de ${Math.round(Math.max(...altos))} px (máximo 132)`);
    ok(await p.$$eval(".tj-e .eti", L => L.every(e => e.textContent.trim().length > 1)), `${T}: etiquetas de tarjeta sin palabra`);
    // Filtros: el botón del pie se ve y lleva el número al día
    await p.click("#l-filtros"); await p.waitForSelector("#dlg #f-ver");
    ok(await aLaVista("#f-ver") || await p.evaluate(() => { const r = document.querySelector("#f-ver").getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), `${T}: el botón «Ver N rutas» no se ve`);
    ok(await p.$eval(".dlg-c", c => c.scrollHeight) <= 980, `${T}: la ventana de filtros es muy larga`);
    await p.click('#dlg [data-t="mar"]'); await p.waitForTimeout(100);
    const [txt, n] = await p.evaluate(() => [document.querySelector("#f-ver").textContent, filtrar().length]);
    ok(txt.includes(String(n)), `${T}: el pie dice «${txt}» y salen ${n}`);
    ok(await p.evaluate(() => { const r = document.querySelector("#f-ver").getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), `${T}: tras tocar un filtro, «Ver N rutas» no se ve`);
    // con el botón atrás del móvil y una ventana abierta, la ventana se cierra
    await p.evaluate(() => { location.hash = "#inicio"; }); await p.waitForTimeout(250);
    ok(await p.$("#dlg") == null, `${T}: al cambiar de pantalla se queda una ventana abierta`);
    await p.evaluate(() => { location.hash = "#rutas"; }); await p.waitForTimeout(250);
    ok(await p.$eval("#l-cuantas", e => / de \d+/.test(e.textContent)), `${T}: la lista no se ha filtrado`);
    // 1.11 · filtros rápidos a la vista, filtro por tiempo y lista por zonas con encabezados
    await ir("#rutas"); const filtroAntes = await p.evaluate(() => { const f = Object.assign({}, FILTRO); Object.assign(FILTRO, FILTRO_VACIO); PREF.orden = "zona"; pintarLista(document.querySelector("#main")); return f; });
    ok(await aLaVista("#l-rapidos") && await p.$$eval("#l-rapidos button", L => L.length === 5 && L.every(b => b.getBoundingClientRect().height >= 44)), `${T}: los filtros rápidos no se ven o son pequeños`);
    await p.click('#l-rapidos [data-rap="3"]');
    ok(await p.evaluate(() => FILTRO.tiempo === "corto" && document.querySelector('#l-rapidos [data-rap="3"]').getAttribute("aria-pressed") === "true" && filtrar().every(r => r.horas <= 2) && filtrar().length > 0), `${T}: «Hasta 2 h» no filtra`);
    await p.click('#l-rapidos [data-rap="3"]');
    ok(await p.evaluate(() => !FILTRO.tiempo && filtrar().length === R.length), `${T}: «Hasta 2 h» no se quita con otro toque`);
    ok(await p.evaluate(() => { const H = [...document.querySelectorAll(".l-zona h2")]; return H.length === ZONAS.length && document.querySelector("#l-lista").firstElementChild.classList.contains("l-zona"); }), `${T}: la lista por zonas no tiene un encabezado por zona`);
    await p.evaluate(f => { Object.assign(FILTRO, f); PREF.orden = "nombre"; pintarLista(document.querySelector("#main")); }, filtroAntes);
    // 1.8.3 · la fila «N rutas de 105 · Ordenar · Mapa» no se pisa, con cualquier orden y con letra grande
    for (const [fs, orden] of [["", "nombre"], ["", "cerca"], ["21px", "desnivel"]]){
      await p.evaluate(([fs, o]) => { document.documentElement.style.fontSize = fs; document.querySelector("#l-orden").value = o; }, [fs, orden]);
      await p.waitForTimeout(80);
      const pisa = await p.evaluate(() => {
        const r = s => document.querySelector(s).getBoundingClientRect();
        const A = [r("#l-cuantas"), r("#l-orden"), r("#l-mapa")], m = document.querySelector(".pantalla").getBoundingClientRect();
        const cruza = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        return cruza(A[0], A[1]) || cruza(A[1], A[2]) || cruza(A[0], A[2]) || A.some(a => a.right > m.right + 1 || a.left < m.left - 1);
      });
      ok(!pisa, `${T}: en Rutas, el desplegable de ordenar pisa «Mapa» o el número de rutas (orden ${orden}${fs ? ", letra " + fs : ""})`);
    }
    await p.evaluate(() => { document.documentElement.style.fontSize = ""; document.querySelector("#l-orden").value = "nombre"; });
    // 1.8.5 · las tarjetas no cortan ni sacan de la pantalla sus etiquetas ni sus datos de km, desnivel y horas (con la letra normal, grande y muy grande)
    const filtroGuardado = await p.evaluate(() => { const g = Object.assign({}, FILTRO); FILTRO.ninos = true; FILTRO.mar = true; FILTRO.cine = true; pintarResultados(); return g; });
    for (const letra of ["normal", "grande", "muy"]){
      await p.evaluate(l => { document.documentElement.dataset.letra = l === "grande" ? "" : l; }, letra);
      await p.waitForTimeout(80);
      const mal = await p.evaluate(() => { const v = document.documentElement.clientWidth, m = [];
        document.querySelectorAll("#l-lista .tj").forEach(t => { const nom = (t.querySelector(".tj-t b") || {}).textContent;
          t.querySelectorAll(".eti,.tj-e,.tj-d").forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > v - 1 || r.right > t.getBoundingClientRect().right + 1)) m.push(`${nom}: «${e.textContent.trim()}» se sale de la tarjeta`); });
          t.querySelectorAll(".tj-f,.tj-e,.tj-d").forEach(e => { if (e.scrollWidth > e.clientWidth + 1) m.push(`${nom}: «${e.textContent.trim().slice(0, 30)}» queda cortado`); }); });
        return m; });
      ok(!mal.length, `${T}: tarjetas de Rutas con la letra ${letra}: ${mal.slice(0, 3).join("; ")}`);
    }
    await p.evaluate(g => { document.documentElement.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : ""; Object.assign(FILTRO, g); pintarResultados(); }, filtroGuardado);
    // Rutas → mapa con los filtros
    await p.click("#l-mapa"); await p.waitForSelector("#mapa-svg"); await p.waitForTimeout(300);
    ok(await p.$eval('.chips [data-ver="filtros"]', b => b.getAttribute("aria-pressed") === "true").catch(() => false), `${T}: «Ver en el mapa» no usa los filtros de Rutas`);
    await p.evaluate(() => { localStorage.removeItem("senderos-filtro"); localStorage.removeItem("senderos-ver-mapa"); localStorage.removeItem("senderos-vb"); });
    await p.evaluate(() => { Object.assign(FILTRO, FILTRO_VACIO); });

    // 1.8.5 · con una ruta elegida en el mapa, su tarjeta no tapa los botones del mapa ni corta sus datos (letra normal, grande y muy grande)
    await ir("#mapa");
    for (const letra of ["normal", "grande", "muy"]){
      await p.evaluate(l => { document.documentElement.dataset.letra = l === "grande" ? "" : l; }, letra);
      const mal = await p.evaluate(() => { const m = [];
        for (const id of R.slice().sort((a, b) => (b.corto.length + b.zona.length) - (a.corto.length + a.zona.length)).slice(0, 3).map(r => r.id)){
          SEL = id; pintarSel(); const c = document.querySelector("#mapa-sel .tj").getBoundingClientRect();
          document.querySelectorAll(".mapa-zoom button").forEach(b => { const q = b.getBoundingClientRect(); if (q.right > c.left && q.left < c.right && q.bottom > c.top + 1 && q.top < c.bottom) m.push(`la tarjeta de «${RID[id].corto}» tapa el botón «${b.getAttribute("aria-label")}»`); });
          document.querySelectorAll("#mapa-sel .tj-d,#mapa-sel .tj-e").forEach(e => { if (e.scrollWidth > e.clientWidth + 1) m.push(`«${e.textContent.trim().slice(0, 30)}» queda cortado en la tarjeta del mapa`); }); }
        SEL = null; pintarSel(); return m; });
      ok(!mal.length, `${T}: mapa con la letra ${letra}: ${mal.slice(0, 2).join("; ")}`);
    }
    await p.evaluate(() => { document.documentElement.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : ""; });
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
    ok(await p.$$eval(".m-rot text.z", L => { const c = document.querySelector("#mapa-caja").getBoundingClientRect(); return L.filter(t => t.style.display !== "none").every(t => { const r = t.getBoundingClientRect(); return r.left >= c.left - 1 && r.right <= c.right + 1; }); }), `${T}: algún rótulo del mapa se sale`);
    // 1.8: el dibujo lleva relieve, ríos, autovías y pueblos; los nombres de los pueblos no pisan los puntos ni se pisan entre sí
    ok(await p.evaluate(() => { const i = document.querySelector(".m-relieve"); return !!i && !!document.querySelector(".m-rio").getAttribute("d") && !!document.querySelector(".m-via").getAttribute("d"); }), `${T}: al dibujo le falta el relieve, los ríos o las autovías`);
    ok(await p.$$eval(".m-pb text", L => L.filter(t => t.style.display !== "none" && t.closest(".m-pb").style.display !== "none").length) >= 2, `${T}: de lejos casi no salen nombres de pueblos`);
    ok(await p.evaluate(() => { const vis = sel => [...document.querySelectorAll(sel)].filter(t => t.style.display !== "none" && getComputedStyle(t.closest("g")).display !== "none").map(t => t.getBoundingClientRect());
      const T = vis(".m-pb text"), Z = vis(".m-rot text.z"), P = [...document.querySelectorAll("#m-puntos .m-g .f, #m-puntos .m-p .f")].map(c => c.getBoundingClientRect());
      const pisa = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      return T.every((a, i) => !P.some(b => pisa(a, b)) && !Z.some(b => pisa(a, b)) && T.every((b, j) => j <= i || !pisa(a, b))); }), `${T}: algún nombre de pueblo pisa un punto u otro nombre`);
    // 1.11: a vista de provincia ningún rótulo de zona tapa el número de un grupo ni se sale; los rótulos no se pisan; nada bajo los botones
    ok(await p.evaluate(() => { const caja = document.querySelector("#mapa-caja").getBoundingClientRect(), zb = document.querySelector(".mapa-zoom").getBoundingClientRect();
      const R = [...document.querySelectorAll(".m-rot text")].filter(t => t.style.display !== "none" && t.getBBox().width).map(t => t.getBoundingClientRect());
      const N = [...document.querySelectorAll("#m-puntos .m-g .cn")].map(t => t.getBoundingClientRect());
      const pisa = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      return R.every((a, i) => !N.some(n => pisa(a, n)) && !pisa(a, zb) && a.bottom <= caja.bottom + 1 && a.right <= caja.right + 1 && R.every((b, j) => j <= i || !pisa(a, b))); }), `${T}: un rótulo del mapa tapa un número, otro rótulo o los botones, o se sale`);
    // 1.11: la leyenda va plegada; la explicación del mapa sale solo la primera vez
    ok(await p.$eval(".leyenda-d", d => !d.open), `${T}: la leyenda del mapa no va plegada`);
    ok(await p.$(".pantalla-mapa .sub-1") == null, `${T}: la explicación del mapa sale también la segunda vez`);
    // 1.8.1: muy de cerca, el punto de Almería y la costa no engordan
    await p.evaluate(() => { for (let i = 0; i < 6; i++) document.querySelector("#z-mas").click(); }); await p.waitForTimeout(300);
    ok(await p.evaluate(() => document.querySelector(".m-ciudad").getBoundingClientRect().width < 16 && getComputedStyle(document.querySelector("#mapa-svg .m-borde")).vectorEffect === "non-scaling-stroke"), `${T}: de cerca el punto de Almería o la costa salen enormes`);
    await p.evaluate(() => document.querySelector("#z-todo").click());
    // Revisión de diseño (1.2.2): ningún círculo con número tapa una ✓ o una ★
    ok(await p.evaluate(() => { const M = [...document.querySelectorAll("#m-puntos .m-p.h .f, #m-puntos .m-p.q .f")].map(e => e.getBoundingClientRect());
      return [...document.querySelectorAll("#m-puntos .m-g .f")].every(e => { const g = e.getBoundingClientRect(), gx = g.x + g.width / 2, gy = g.y + g.height / 2;
        return M.every(m => Math.hypot(m.x + m.width / 2 - gx, m.y + m.height / 2 - gy) >= g.width / 2 + m.width / 2 - 2); }); }), `${T}: un círculo con número tapa una ruta hecha o la que quiero hacer`);
    // Ficha: datos y acciones en la primera pantalla, antes de la foto
    await ir("#r/5719");
    ok(await p.$$eval(".marcar .btn", L => L.every(b => b.getBoundingClientRect().height <= 58)), `${T}: los botones Hecha / Quiero hacerla se parten en dos líneas`);
    // 1.10: «La he hecho» y «Quiero hacerla» en la primera pantalla, en una fila; sin la tabla que repetía desnivel y dificultad
    ok(await aLaVista(".marcar"), `${T}: «La he hecho» y «Quiero hacerla» quedan debajo de la barra inferior`);
    ok(await p.$$eval(".marcar .btn", L => L.length === 2 && Math.abs(L[0].getBoundingClientRect().top - L[1].getBoundingClientRect().top) < 2), `${T}: los botones de estado no van en una fila`);
    ok(await p.$$eval(".datos-txt dt", L => L.every(d => !/^(Desnivel|Dificultad|Distancia|Duración)$/.test(d.textContent))), `${T}: la tabla de la ficha repite las cifras`);
    ok(await p.$$eval(".cifras-ruta .cifra", L => L.length === 4), `${T}: la ficha no tiene las cuatro cifras`);
    ok(await aLaVista(".cifras-ruta") && await aLaVista(".barra-ruta"), `${T}: los datos esenciales o las acciones quedan debajo de la barra inferior`);
    ok(await p.evaluate(() => document.querySelector(".barra-ruta").compareDocumentPosition(document.querySelector(".foto-ficha")) & Node.DOCUMENT_POSITION_FOLLOWING), `${T}: la foto aparece antes de las acciones`);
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
    // 1.10: el paso a paso enseña los cinco primeros y «Ver los 23 pasos»
    ok(await p.$$eval(".pasos li", L => L.filter(l => !l.hidden).length === 5) && await p.$("#rec-todos") != null, `${T}: el paso a paso no sale plegado a cinco pasos`);
    await p.click("#rec-todos");
    ok(await p.$$eval(".pasos li", L => L.every(l => !l.hidden)) && await p.$("#rec-todos") == null, `${T}: «Ver los 23 pasos» no abre la lista`);
    await p.click('[data-paso="8"]');
    ok(await p.evaluate(() => !!document.querySelector(".m-anillo") && !!document.querySelector(".p-sel") && document.querySelector('[data-paso="8"]').getAttribute("aria-pressed") === "true" && /Cerro de los Lobos/.test(document.querySelector("#rec-sel").textContent)), `${T}: tocar un paso no lo marca en el plano y el perfil`);
    await ir("#r/5719");
    await p.click("#f-enmapa"); await p.waitForSelector("#mapa-svg"); await p.waitForTimeout(300);
    ok(await aLaVista("#mapa-sel .tj") || await p.evaluate(() => !!document.querySelector("#mapa-sel .tj")), `${T}: «En el mapa» no enseña la ruta en el mapa`);

    // 2.0: ningún texto se sale de su botón en la ficha, con cualquier letra; en Rutas todo cabe en la línea del título
    for (const letra of ["normal", "grande", "muy"]){
      await p.evaluate(l => localStorage.setItem("senderos-pref", JSON.stringify({letra: l, tema: "auto", orden: "zona"})), letra);
      for (const h of ["#r/5719", "#r/2780", "#r/1167"]){ await ir(h); await p.reload(); await p.waitForSelector(".barra-ruta"); await p.waitForTimeout(150);
        const mal = await p.$$eval(".barra-ruta>*, .marcar .btn, .cab button", L => L.filter(b => { const s = b.querySelector("span") || b, g = document.createRange(); g.selectNodeContents(s); const a = g.getBoundingClientRect(), c = b.getBoundingClientRect(); return a.width && (a.left < c.left || a.right > c.right); }).map(b => b.textContent.trim()));
        ok(!mal.length, `${T} letra ${letra} ${h}: el texto se sale de ${mal.join(", ")}`); }
      await ir("#rutas"); ok(await p.evaluate(() => { const a = document.querySelector(".l-cab h1").getBoundingClientRect(), b = document.querySelector("#l-mapa").getBoundingClientRect(); return b.top < a.bottom && b.right <= innerWidth; }), `${T} letra ${letra}: «Mapa» baja de línea en Rutas`);
      ok(await p.$eval(".tj", e => e.getBoundingClientRect().top) < 300, `${T} letra ${letra}: la primera ruta empieza muy abajo`);
    }
    await p.evaluate(() => localStorage.removeItem("senderos-pref"));
    // 2.0: marcar desde la lista sin perder el sitio
    await ir("#rutas"); await p.reload(); await p.waitForSelector(".tj-mas"); await p.evaluate(() => scrollTo(0, 1500)); const y0 = await p.evaluate(() => scrollY);
    await p.evaluate(() => { [...document.querySelectorAll(".tj-mas")].find(b => b.getBoundingClientRect().top > 100).click(); }); await p.click("#mk-q");
    ok(await p.evaluate(y => Math.abs(scrollY - y) < 5 && Object.keys(S.q).length >= 1, y0), `${T}: al marcar desde la lista se pierde el sitio o no se marca`);
    // 2.0: los nombres de las sierras están en su sitio (a menos de 60 px) o no están
    await ir("#mapa"); ok(await p.evaluate(() => { const k = escalaPx(); return ROT_POS.filter(z => z[3] === "z").every(([t, x, y]) => { const e = [...document.querySelectorAll(".m-rot text.z")].find(e => e.textContent === t); return e.style.display === "none" || Math.hypot(e.getAttribute("x") - x, e.getAttribute("y") - y) * k < 60; }); }), `${T}: un nombre de sierra sale lejos de su sierra`);
    // 1.6: la cabecera no se mueve al cambiar de pestaña (en la 1.5 el body tomaba la clase .en-mapa y bajaba 12 px)
    for (const h of ["", "#rutas", "#mapa", "#mis"]){ await ir(h); ok(await p.evaluate(() => document.querySelector("#cab").getBoundingClientRect().top === 0 && getComputedStyle(document.body).marginTop === "0px"), `${T} ${h || "#inicio"}: la cabecera no empieza arriba del todo`); }
    // 1.6: en la ficha la dificultad no se parte en dos líneas; la descripción larga sale plegada y se abre
    await ir("#r/2780"); await p.waitForTimeout(500);
    ok(await p.evaluate(() => { const b = document.querySelector(".cifra-txt b"); return !b || b.getBoundingClientRect().height < parseFloat(getComputedStyle(b).lineHeight) * 1.6; }), `${T}: la dificultad de la ficha ocupa dos líneas`);
    ok(await p.evaluate(() => document.querySelector("#f-texto-resto")?.hidden && !document.querySelector("#f-leer").hidden), `${T}: la descripción larga no sale plegada`);
    await p.click("#f-leer");
    ok(await p.evaluate(() => !document.querySelector("#f-texto-resto").hidden && document.querySelector("#f-leer").hidden && document.querySelector("#f-texto-resto").contains(document.activeElement)), `${T}: «Leer la descripción entera» no abre el texto`);
    // Nada de menos de 44 px ni nada que se salga, también con letra muy grande
    for (const letra of ["grande", "muy"]){
      await p.evaluate(l => localStorage.setItem("senderos-pref", JSON.stringify({letra: l, tema: "auto", orden: "nombre"})), letra);
      for (const h of ["", "#rutas", "#mapa", "#mis", "#r/5719", "#r/2780"]){
        await ir(h);
        const r = await p.evaluate(() => ({
          peq: [...document.querySelectorAll("button, a[href], input:not(.sr-only), select, summary")].filter(e => { const b = e.getBoundingClientRect(); return b.width && !e.closest(".texto, .creditos, .credito, .ayuda, p") && (b.height < 43.5 || b.width < 43.5); }).map(e => (e.textContent || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 25)),
          sale: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
          quien: [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).slice(-3).map(e => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className ? "." + e.className.split(" ")[0] : "")).join(", ")}));   // innerWidth crece con lo que se sale en el móvil: se mide con clientWidth
        ok(!r.peq.length, `${T} letra ${letra} ${h || "#inicio"}: menos de 44 px: ${r.peq.slice(0, 4).join(" · ")}`);
        ok(!r.sale, `${T} letra ${letra} ${h || "#inicio"}: algo se sale por la derecha (${r.quien})`);
        if (!h) ok(await p.evaluate(() => { const c = document.querySelector(".ini-mapa").getBoundingClientRect(), B = [...document.querySelectorAll(".im-z")].map(b => b.getBoundingClientRect());
          return B.every(b => b.left >= c.left - 1 && b.right <= c.right + 1) && B.every((a, i) => B.every((b, j) => i >= j || a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)); }), `${T} letra ${letra}: los nombres de las sierras se salen o se pisan`);
      }
    }
    await ctx.close();
  }
  // 2.0: iPad. De pie, dos columnas; en horizontal, la lista al lado de la ficha, y nada se sale
  for (const [W, H] of [[820, 1180], [1180, 820]]){
    const ctx = await nav.newContext({viewport: {width: W, height: H}, serviceWorkers: "block", hasTouch: true}); await ctx.route(/senderosdealmeria\.es|open-meteo/, r => r.abort());
    const p = await ctx.newPage(); await p.goto(U + "#rutas"); await p.waitForSelector(".tj"); await p.waitForTimeout(300);
    ok(await p.$$eval(".tj", L => new Set(L.map(e => Math.round(e.getBoundingClientRect().left))).size) === 2, `iPad ${W}×${H}: Rutas no va en dos columnas`);
    await p.click('.tj[data-ir="#r/2780"]'); await p.waitForSelector("#f-rec svg"); await p.waitForTimeout(400);
    const lado = await p.evaluate(() => { const b = document.querySelector('#dos-lista [aria-current="true"]'); if (!b) return null; const r = b.getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; });
    ok(W > H ? lado === true : lado === null, `iPad ${W}×${H}: la lista al lado de la ficha no está como debe`);
    if (W > H){ await p.click('#dos-lista .tj[data-ir="#r/869"]').catch(() => {}); await p.waitForTimeout(400); ok(await p.$eval("#dos-ficha h1", h => /Agua Amarga/.test(h.textContent)), "iPad: tocar en la lista de al lado no cambia la ficha"); }
    for (const h of ["", "#rutas", "#mapa", "#mis", "#r/2780"]){ await p.goto(U + h); await p.waitForTimeout(250); ok(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `iPad ${W}×${H} ${h}: algo se sale por la derecha`); }
    await ctx.close();
  }
  await nav.close(); srv.close();
  console.log(`usabilidad: ${bien} comprobaciones bien, ${fallos} mal`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
