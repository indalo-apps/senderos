const VERSION = "1.7.2";
const NOVEDADES = [["1.7.2",["🗺️ Fuera las rayas claras que salían entre los trozos del mapa topográfico y del satélite."]],["1.7.1",["🖐️ Mapa en el iPad: con el mapa alejado ya se puede arrastrar (antes volvía solo a su sitio), el pellizco se queda en el zoom que dejas sin dar saltos y no salen rayas entre los trozos del mapa."]],["1.7",["🗺️ Mapa nuevo: en la pestaña Mapa se ve el mapa topográfico del Instituto Geográfico Nacional, con relieve, pueblos, carreteras y caminos, y se mueve y acerca con los dedos.","🛰️ Botón «Satélite» para ver la foto aérea del IGN (PNOA), y «Dibujo» para el mapa de antes.","🔢 Las rutas que salen juntas forman un número: al tocarlo el mapa se acerca y se separan. De cerca sale el nombre de cada ruta, y las hechas (✓) y las que quieres hacer (★) se ven siempre.","📴 Sin conexión, la pestaña Mapa enseña el dibujo de la provincia, como hasta ahora."]],["1.6",["🎨 Revisión de diseño: la acción principal de cada pantalla va rellena («Rutas cerca de mí» en el inicio, «Cómo llegar» en la ficha) y las demás con borde o como texto.","🎨 Ajustes es ahora el engranaje de la esquina, sin competir con el nombre de la app.","📖 En la ficha, las descripciones largas salen plegadas con «Leer la descripción entera», la dificultad ya no se parte en dos líneas y los botones de arriba alinean sus nombres.","🗺️ Mapa: la cabecera ya no baja al entrar, los nombres de las sierras se leen mejor (sobre todo en oscuro) y la lista «Rutas que se ven en el mapa» vuelve a ponerse al día al abrirla.","✨ Tarjetas con la dificultad más grande, desplegable de ordenar con el estilo de la app y la misma letra de títulos en Android y Windows (Source Serif 4)."]],["1.5.2",["🔄 Rutas puestas al día con senderosdealmeria.es: Los Molinos y las Fuentes (PR-A 354)."]],["1.5.1",["🛠️ Con el lector de pantalla, los botones del inicio, de Mis rutas y del paso a paso ya no juntan el nombre y el número (antes se oía «Para niños49 rutas»).","🛠️ Sin conexión, las fotos de la descripción que no se pueden cargar ya no dejan enlaces vacíos."]],["1.5",["🥾 Primera ruta con el recorrido dentro de la app: Playazo de Rodalquilar – Cerro de los Lobos. Plano con el sentido de la marcha, perfil de altitud, sus 23 puntos de paso y «¿Dónde estoy en la ruta?», que funciona sin cobertura si guardas la ruta.","🛠️ Esa ruta sale ahora entre las de junto al mar.","🛠️ Con la letra muy grande, «La he hecho» y «Quiero hacerla» se ponen una debajo de la otra en lugar de salirse de la pantalla."]],["1.4",["🗺️ El inicio abre con el mapa de la provincia: toca una sierra para ver sus rutas; las que has hecho salen marcadas.","📷 «Una ruta para hoy» con la foto de borde a borde y sus cifras debajo.","🎨 Colores nuevos «cal, esparto y baliza»: fondo blanco de cal, tierra de esparto en los mapas y ocre de Tabernas en «La quiero hacer».","👆 «Para elegir rápido» en botones cortos con el número de rutas."]],["1.3",["🥾 Cada sendero homologado lleva su baliza de dos franjas con el código (PR-A, SL-A o GR), como en el camino.","🔢 Las cifras (km, desnivel, horas) van en una letra estrecha y clara, como la de los paneles de los senderos.","🧹 Listas más limpias: las rutas, las cifras de la ficha y de Mis rutas y los enlaces van separados por una línea, sin cajas."]],["1.2.2",["🛠️ La pantalla ya no se mueve de lado: las tarjetas de ruta y el índice de la descripción se ajustan al ancho del móvil.","🗺️ En el mapa, los círculos con número se apartan de tus rutas hechas (✓) y de las que quieres hacer (★).","📖 Si «En pocas palabras» dice lo mismo que el principio de la descripción, ya no se repite.","🥾 El código del sendero (PR-A, SL-A, GR) sale aparte y no alarga el nombre de la ruta."]],["1.2.1",["🛠️ Desnivel corregido en seis rutas en las que salía la altitud de salida en lugar de la subida (por ejemplo, Barranco de las Morcillas: 526 m, no 1.940 m)."]],["1.2",["🗺️ En el mapa, tus rutas hechas (✓) y las que quieres hacer (★) se ven siempre, aunque estén junto a otras; los nombres de las sierras ya no quedan tapados ni cortados, y los de las rutas salen antes al acercar.","🎨 Mapa con la tierra en un tono suave y el borde más fino; la fila de botones avisa de que se puede deslizar.","🧾 Ficha más clara: distancia, desnivel, duración y dificultad en grande, el resto en una lista, sin datos repetidos; «Quiero hacerla» en una línea.","🏠 Inicio: «Llevas N rutas hechas» lleva a Mis rutas y los accesos rápidos tienen textos más cortos.","📊 Mis rutas: cifras más claras, barras más gruesas y, en oscuro, tarjetas que se distinguen mejor del fondo."]],["1.1",["🗺️ Mapa más grande y a la vista nada más entrar, con los botones encima. Al tocar una ruta, su tarjeta sale sobre el propio mapa.","📍 «En el mapa» en cada ficha, y «Mapa» en Rutas para ver en el mapa las rutas que has filtrado.","🧭 La ficha empieza con Cómo llegar · Track · En el mapa · Sin conexión, los datos van en dos columnas y la descripción tiene un índice de apartados.","📋 Tarjetas más compactas (se ven más rutas a la vez) y con palabra junto a cada icono: Niños, Mar, Río, Cine.","🔎 Filtros en una ventana desde abajo, con el botón «Ver 14 rutas» que dice cuántas salen; buscador más ancho; «Una ruta para hoy», más arriba.","🛠️ El aviso de instalar ya solo sale en el inicio y no tapa las ventanas, y una ventana abierta se cierra al cambiar de pantalla."]],["1.0.1",["🛠️ En la ficha ya no se repite el título «Descripción de la ruta…» y la fecha de actualización solo sale si es posterior a la de publicación."]],["1.0",["🥾 Primera versión: las rutas de senderosdealmeria.es con buscador y filtros (zona, distancia, dificultad, aptas para niños, junto al mar o a un río…).","🗺️ Mapa de la provincia con la salida de cada ruta y «Dónde estoy».","📶 Las fichas se leen sin cobertura, y cada ruta se puede guardar entera (con su mapa y su perfil) para el monte.","✓ Mis rutas: marca las que has hecho (con fecha y nota) y las que quieres hacer.","🔄 Las rutas se ponen al día solas cada lunes con la web."]]];
/* ===== Kit común de las apps de indalo-apps (copiado de la Tabla periódica) =====
   Ayuda para instalar según el móvil, aviso para instalar y búsqueda de versión.
   Uso: IK.init({nombre, clave, version, onBuscar, esInicio})                        */
const IK = (function(){
  const UA = navigator.userAgent;
  const IS_IPAD = /iPad/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const IS_IOS = /iPhone|iPad|iPod/.test(UA) || IS_IPAD;
  const IS_ANDROID = /Android/.test(UA);
  const IN_APP = /FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)|GSA\//.test(UA);
  const IOS_OTHER = IS_IOS && /CriOS|FxiOS|EdgiOS/.test(UA);
  const EN_WEB = /\.github\.io$/.test(location.hostname) || location.hostname === "localhost";
  let cfg = {nombre: document.title, clave: "app", version: "dev"};
  let deferred = null;
  const st = {
    get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
    set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  // Versión de iOS: Safari 26 deja fija la del sistema en 18_x, así que se usa «Version/NN» cuando está
  function iosVersion(){
    const sv = UA.match(/Version\/(\d+)(?:\.(\d+))?.*Safari/);
    if (sv && !IOS_OTHER) return [+sv[1], +(sv[2] || 0)];
    const os = UA.match(/OS (\d+)_(\d+)/); return os ? [+os[1], +os[2]] : [0, 0];
  }
  function instalada(){ try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch(e){ return false; } }
  const SHARE = '<svg class="ik-ic" viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  const DOTS = '<svg class="ik-ic" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
  const MENU3 = '<svg class="ik-ic" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h10"/></svg>';
  const HDOTS = '<svg class="ik-ic" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>';
  const PLUS = '<svg class="ik-ic" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';

  function pasos(){
    const n = cfg.nombre;
    if (IN_APP) return tr(`<p>Has abierto el enlace dentro de otra app. Para instalarla, ábrela primero en el navegador:</p>
      <ol class="ik-steps"><li>Toca el menú ${DOTS} o el botón ${SHARE} de esta pantalla.</li>
      <li>Elige <b>«Abrir en ${IS_IOS ? "Safari" : "Chrome"}»</b> (o «Abrir en el navegador»).</li>
      <li>Allí, vuelve a <b>Ajustes → Cómo añadirla a la pantalla de inicio</b>.</li></ol>`,
      `<p>You opened the link inside another app. To install it, first open it in the browser:</p>
      <ol class="ik-steps"><li>Tap the ${DOTS} menu or the ${SHARE} button on this screen.</li>
      <li>Choose <b>“Open in ${IS_IOS ? "Safari" : "Chrome"}”</b> (or “Open in browser”).</li>
      <li>There, go back to <b>Settings → How to add it to the Home Screen</b>.</li></ol>`);
    if (IS_IOS){
      const [maj, min] = iosVersion(), dev = IS_IPAD ? "iPad" : "iPhone";
      const ver = maj ? tr(`<p class="ik-nota">Tu ${dev} tiene <b>iOS ${maj}${min ? "." + min : ""}</b>. Estos son los pasos para esa versión.</p>`,
        `<p class="ik-nota">Your ${dev} has <b>iOS ${maj}${min ? "." + min : ""}</b>. These are the steps for that version.</p>`) : "";
      const fin = tr(`<li>Si aparece <b>«Abrir como app web»</b>, déjalo activado y pulsa <span class="ik-kbd">Añadir</span> (arriba a la derecha).</li>
        <li>Listo: el icono <b>${n}</b> aparecerá en tu pantalla de inicio. Ábrela siempre desde ahí.</li>`,
        `<li>If you see <b>“Open as Web App”</b>, leave it on and tap <span class="ik-kbd">Add</span> (top right).</li>
        <li>Done: the <b>${n}</b> icon will appear on your Home Screen. Always open it from there.</li>`);
      const ADD = tr("«Añadir a pantalla de inicio»", "“Add to Home Screen”");
      if (maj && (maj < 16 || (maj === 16 && min < 4)) && IOS_OTHER)
        return ver + tr(`<p>En esta versión de iOS solo se puede instalar desde <b>Safari</b>:</p>`, `<p>On this iOS version it can only be installed from <b>Safari</b>:</p>`) +
          `<ol class="ik-steps"><li>${tr("Copia el enlace y ábrelo en <b>Safari</b>.", "Copy the link and open it in <b>Safari</b>.")} <button class="ik-btn ik-ghost" data-ik="copiar">${tr("Copiar enlace", "Copy link")}</button></li>
          <li>${tr(`Toca el botón <b>Compartir</b> ${SHARE} de la barra de abajo.`, `Tap the <b>Share</b> button ${SHARE} in the bottom bar.`)}</li>
          <li>${tr("Elige", "Choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      if (IOS_OTHER)
        return ver + `<p>${tr("Desde este navegador (o desde Safari):", "From this browser (or from Safari):")}</p>
          <ol class="ik-steps"><li>${tr(`Toca el botón <b>Compartir</b> ${SHARE}, en la barra de direcciones (arriba a la derecha) o en el menú del navegador.`, `Tap the <b>Share</b> button ${SHARE}, in the address bar (top right) or in the browser menu.`)}</li>
          <li>${tr("Elige", "Choose")} <b>${ADD}</b> ${PLUS}. ${tr("Si no está, toca <b>«Más»</b> o baja en la lista.", "If it isn't there, tap <b>“More”</b> or scroll down the list.")}</li>${fin}</ol>`;
      if (maj >= 27 && !IS_IPAD)
        return ver + `<ol class="ik-steps">
          <li>${tr(`Toca el botón ${MENU3} de tres rayas que está a la izquierda, dentro de la barra de la dirección (abajo).`, `Tap the three-line button ${MENU3} on the left, inside the address bar (at the bottom).`)}</li>
          <li>${tr(`Toca <b>«Compartir»</b> ${SHARE}.`, `Tap <b>“Share”</b> ${SHARE}.`)}</li>
          <li>${tr("Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige", "Tap <b>“View More”</b> if needed, scroll down and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      if (maj >= 26)
        return ver + `<ol class="ik-steps">
          <li>${tr(`Toca el botón ${HDOTS} que está a la derecha de la barra de la dirección${IS_IPAD ? " (arriba)" : " (abajo)"}.`, `Tap the ${HDOTS} button to the right of the address bar${IS_IPAD ? " (at the top)" : " (at the bottom)"}.`)}</li>
          <li>${tr(`Toca <b>«Compartir»</b> ${SHARE}.`, `Tap <b>“Share”</b> ${SHARE}.`)}</li>
          <li>${tr("Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige", "Tap <b>“View More”</b> if needed, scroll down and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
      return ver + `<ol class="ik-steps">
        <li>${tr(`Toca el botón <b>Compartir</b> ${SHARE}${IS_IPAD ? ", arriba a la derecha." : ", en el centro de la barra de abajo. Si no ves la barra, desliza un poco la página hacia arriba."}`, `Tap the <b>Share</b> button ${SHARE}${IS_IPAD ? ", at the top right." : ", in the middle of the bottom bar. If you can't see the bar, scroll the page up a little."}`)}</li>
        <li>${tr("Baja en la lista y elige", "Scroll down the list and choose")} <b>${ADD}</b> ${PLUS}.</li>${fin}</ol>`;
    }
    if (IS_ANDROID) return tr(`<p>En el móvil o la tablet Android, con Chrome:</p>
      <ol class="ik-steps"><li>Toca el menú ${DOTS} (arriba a la derecha).</li>
      <li>Elige <b>«Añadir a pantalla de inicio»</b> o <b>«Instalar aplicación»</b>.</li>
      <li>Pulsa <span class="ik-kbd">Instalar</span>. El icono aparecerá en tu pantalla de inicio.</li></ol>`,
      `<p>On an Android phone or tablet, with Chrome:</p>
      <ol class="ik-steps"><li>Tap the ${DOTS} menu (top right).</li>
      <li>Choose <b>“Add to Home screen”</b> or <b>“Install app”</b>.</li>
      <li>Tap <span class="ik-kbd">Install</span>. The icon will appear on your Home screen.</li></ol>`);
    return tr(`<p>Está pensada para el móvil o la tablet: abre este mismo enlace allí y sigue los pasos que salen.</p>
      <ol class="ik-steps"><li>En el ordenador también se puede instalar con Chrome o Edge: busca el icono de instalar ${PLUS} a la derecha de la barra de direcciones.</li></ol>`,
      `<p>It is designed for phones and tablets: open this same link there and follow the steps shown.</p>
      <ol class="ik-steps"><li>On a computer you can also install it with Chrome or Edge: look for the install icon ${PLUS} at the right of the address bar.</li></ol>`);
  }

  function cerrar(){ const s = document.getElementById("ik-sheet"); if (s) s.remove(); }
  function abrir(html, etiqueta){
    cerrar();
    const s = document.createElement("div");
    s.id = "ik-sheet"; s.className = "ik-bg";
    s.innerHTML = `<div class="ik-sheet" role="dialog" aria-modal="true" aria-label="${etiqueta}"><button class="ik-x" data-ik="cerrar" aria-label="${tr("Cerrar","Close")}">✕</button>${html}</div>`;
    s.addEventListener("click", ev => {
      if (ev.target === s || ev.target.closest('[data-ik="cerrar"]')) { cerrar(); return; }
      const b = ev.target.closest("[data-ik]"); if (!b) return;
      if (b.dataset.ik === "ya") instalarYa();
      if (b.dataset.ik === "copiar"){
        const u = location.origin + location.pathname;
        (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { b.textContent = tr("✓ Enlace copiado", "✓ Link copied"); }).catch(() => { b.textContent = u; });
      }
    });
    document.body.appendChild(s);
    const x = s.querySelector(".ik-x"); if (x) x.focus();
  }
  async function instalarYa(){
    if (!deferred) return;
    deferred.prompt(); try { await deferred.userChoice; } catch(e){}
    deferred = null; cerrar();
  }
  function abrirInstalar(){
    if (instalada()){ abrir(tr(`<h2>Ya está instalada</h2><p>✓ Ya la estás usando como app instalada. Ábrela siempre desde su icono.</p><div class="ik-nav"><button class="ik-btn" data-ik="cerrar">Entendido</button></div>`,
      `<h2>Already installed</h2><p>✓ You are already using it as an installed app. Always open it from its icon.</p><div class="ik-nav"><button class="ik-btn" data-ik="cerrar">Got it</button></div>`), tr("Instalar", "Install")); return; }
    if (deferred && !IS_IOS && !IN_APP){ instalarYa(); return; }
    abrir(`<div class="ik-head"><img src="icon-192.png" alt=""><div><h2>${tr("Instalar la app", "Install the app")}</h2><span class="ik-muted">${tr("Gratis, sin tienda y sin registrarse", "Free, no app store, no sign-up")}</span></div></div>
      ${pasos()}
      <p class="ik-muted">${tr("Una vez instalada se abre a pantalla completa, funciona sin conexión y se actualiza sola.", "Once installed it opens full screen, works offline and updates itself.")}</p>
      <div class="ik-nav">${deferred ? `<button class="ik-btn" data-ik="ya">${tr("Instalar ahora", "Install now")}</button>` : `<button class="ik-btn" data-ik="cerrar">${tr("Entendido", "Got it")}</button>`}</div>`, tr("Instalar en el móvil", "Install on your phone"));
  }

  // El aviso amarillo va fijo abajo: la página deja su alto libre al final para que no tape nada (v2.15)
  let roAviso = null;
  function sitioAviso(b){
    const poner = () => document.documentElement.style.setProperty("--ik-alto", b && b.isConnected ? (b.offsetHeight + 24) + "px" : "0px");
    if (roAviso) { roAviso.disconnect(); roAviso = null; }
    if (b && window.ResizeObserver) { roAviso = new ResizeObserver(poner); roAviso.observe(b); }
    poner();
  }
  // Aviso amarillo «Instálala en tu móvil» (solo en móvil o tablet, si no está instalada y no se ha cerrado)
  function pintarAviso(){
    const viejo = document.getElementById("ik-banner");
    const toca = !instalada() && !st.get(cfg.clave + "-install-hide", 0) && (IS_IOS || IS_ANDROID || deferred)
      && (!cfg.esInicio || cfg.esInicio());
    if (!toca){ if (viejo) viejo.remove(); sitioAviso(null); return; }
    if (viejo) return;
    const b = document.createElement("div");
    b.id = "ik-banner"; b.className = "ik-banner"; b.setAttribute("role", "region"); b.setAttribute("aria-label", tr("Instalar la app", "Install the app"));
    b.innerHTML = `<img src="icon-192.png" alt=""><div><b>📲 ${tr("Instálala en tu", "Install it on your")} ${IS_IPAD ? "iPad" : tr("móvil", "phone")}</b>${tr("Tenla en la pantalla de inicio, como una app.", "Keep it on your Home Screen, like an app.")}</div>
      <button class="ik-btn" data-b="ver">${deferred && !IS_IOS ? tr("Instalar", "Install") : tr("Ver cómo", "Show me how")}</button><button class="ik-bx" data-b="x" aria-label="${tr("No mostrar más", "Don't show again")}">×</button>`;
    b.addEventListener("click", ev => {
      const t = ev.target.closest("[data-b]"); if (!t) return;
      if (t.dataset.b === "ver") abrirInstalar();
      else { st.set(cfg.clave + "-install-hide", 1); b.remove(); sitioAviso(null); }
    });
    // 3.16 (Mosaicos): si la página tiene un hueco para el aviso (#ik-sitio), va ahí, dentro de la página, y no tapa nada
    const hueco = document.getElementById("ik-sitio");
    if (hueco && hueco.offsetParent !== null){ b.classList.add("ik-en-linea"); hueco.appendChild(b); sitioAviso(null); return; }
    document.body.appendChild(b); sitioAviso(b);
  }

  // Comprueba la versión publicada leyendo el <meta name="app-version"> de la página
  const verCmp = (a, b) => { const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (let i = 0; i < 3; i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
  async function versionPublicada(){
    if (!EN_WEB) return null;
    try {
      const txt = await (await fetch(location.pathname + "?v=" + Date.now(), {cache: "no-store"})).text();
      const m = txt.match(/name="app-version" content="([^"]+)"/);
      return m ? m[1] : null;
    } catch(e){ return null; }
  }
  // Botón «Buscar actualizaciones»: escribe el resultado en el elemento msg
  async function buscar(boton, msg){
    if (boton) boton.disabled = true;
    if (msg) msg.textContent = tr("Comprobando…", "Checking…");
    const v = await versionPublicada();
    if (boton) boton.disabled = false;
    if (!msg) return v;
    if (!EN_WEB) msg.textContent = tr("Solo se puede comprobar en la app publicada.", "This can only be checked in the published app.");
    else if (v == null) msg.textContent = tr("No se ha podido comprobar. ¿Tienes conexión a internet?", "Couldn't check. Are you connected to the internet?");
    else if (verCmp(v, cfg.version) > 0){ msg.textContent = tr(`Hay una versión nueva (${v}). Se instalará en cuanto cierres esta ventana.`, `There is a new version (${v}). It will be installed as soon as you close this window.`); if (cfg.onNueva) cfg.onNueva(v); }
    else msg.textContent = tr(`✓ Tienes la última versión (${cfg.version}).`, `✓ You have the latest version (${cfg.version}).`);
    return v;
  }

  // ---- Actualización automática (3.10, común a las cuatro páginas) ----
  // Busca la versión publicada al abrir, al volver a la app y cada 90 s. Fuera de un dibujo (portada, listas) recarga sola;
  // dentro de un dibujo saca un aviso con «Actualizar» y «Más tarde»: con «Más tarde», se actualiza al salir del dibujo
  // o al dejar la app en segundo plano. Nunca con una ventana abierta ni con el dedo sobre la pantalla.
  function autoActualizar(o){
    let pulsando = false, nueva = null, forzar = false, aplazada = false;
    addEventListener("pointerdown", () => pulsando = true, true); addEventListener("pointerup", () => pulsando = false, true); addEventListener("pointercancel", () => pulsando = false, true);
    const seguro = () => !document.querySelector(".dlg:not([hidden])") && !document.getElementById("ik-sheet") && !pulsando && !(document.activeElement && document.activeElement.type === "color");
    const quitarAviso = () => { const a = document.getElementById("ik-nueva"); if (a) a.remove(); };
    // Con service worker, la página sale de la caché de su versión: antes de recargar hay que esperar (máx. 10 s)
    // a que la versión nueva esté instalada y activa; si no, la recarga volvería a enseñar la vieja.
    async function swListo(){
      try {
        if (!("serviceWorker" in navigator)) return;
        const reg = await navigator.serviceWorker.getRegistration(); if (!reg) return;
        await reg.update().catch(() => {});
        const w = reg.installing || reg.waiting; if (!w || w.state === "activated") return;
        await new Promise(ok => { const t = setTimeout(ok, 10000); w.addEventListener("statechange", () => { if (w.state === "activated" || w.state === "redundant"){ clearTimeout(t); ok(); } }); });
      } catch(e){}
    }
    function recargar(){
      quitarAviso(); const b = document.getElementById("barra-act"); if (b) b.hidden = false;
      swListo().then(() => setTimeout(() => location.replace(location.pathname + "?u=" + Date.now() + location.hash), 900));
    }
    function aviso(){
      if (document.getElementById("ik-nueva") || aplazada) return;
      const d = document.createElement("div"); d.id = "ik-nueva"; d.className = "ik-nueva"; d.setAttribute("role", "status");
      d.innerHTML = `<span class="ik-nueva-t"><b>${tr("Hay una versión nueva", "A new version is available")}</b> <span>${nueva ? "(" + nueva + ")" : ""}</span><small>${tr("Lo que llevas hecho está guardado.", "Your work is saved.")}</small></span>`
        + `<button type="button" class="ik-nueva-no" data-a="no">${tr("Más tarde", "Later")}</button><button type="button" class="ik-nueva-si" data-a="si">${tr("Actualizar", "Update")}</button>`;
      d.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return;
        if (b.dataset.a === "si") recargar(); else { aplazada = true; quitarAviso(); } });
      document.body.appendChild(d);
    }
    // decide qué hacer con la versión nueva según dónde se está
    function aplicar(){
      if (!nueva) return;
      if (!seguro()) return;
      if (forzar || document.visibilityState === "hidden" || !o.enDibujo()) recargar(); else aviso();
    }
    function actualizar(v, f){ if (v) nueva = v; else if (!nueva) nueva = "?"; if (f) forzar = true; aplicar(); }
    async function buscarVersion(){ const v = await versionPublicada(); if (v && verCmp(v, o.version) > 0) actualizar(v); }
    if (/[?&]u=\d/.test(location.search)) history.replaceState(null, "", location.pathname + location.search.replace(/[?&]u=\d+/, "").replace(/^&/, "?") + location.hash);
    new MutationObserver(() => { if (nueva && !document.getElementById("ik-nueva")) aplicar(); }).observe(document.body, {subtree: true, attributes: true, childList: true, attributeFilter: ["hidden"]});
    addEventListener("pointerup", () => setTimeout(() => { if (nueva && (forzar || !o.enDibujo())) aplicar(); }, 300));
    addEventListener("hashchange", () => setTimeout(() => { if (nueva && !o.enDibujo()) aplicar(); }, 50));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") buscarVersion(); else if (nueva) aplicar(); });
    addEventListener("focus", buscarVersion);
    setInterval(buscarVersion, 90 * 1000);
    setTimeout(buscarVersion, 3000);
    return actualizar;
  }

  function init(c){
    Object.assign(cfg, c);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.getElementById("ik-sheet")) cerrar(); });
    addEventListener("beforeinstallprompt", ev => { ev.preventDefault(); deferred = ev; pintarAviso(); });
    addEventListener("appinstalled", () => { deferred = null; st.set(cfg.clave + "-install-hide", 1); pintarAviso(); cerrar(); });
    let pend = false;
    if (cfg.esInicio) new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; pintarAviso(); }, 250); }).observe(document.body, {subtree: true, attributes: true, attributeFilter: ["class", "hidden"]});
    setTimeout(pintarAviso, 1200);
    // Enlace directo a las instrucciones: …/?instalar
    if (/[?&]instalar\b/.test(location.search)){ history.replaceState(history.state, "", location.pathname); if (!instalada()) setTimeout(abrirInstalar, 500); }
  }
  return {init, abrirInstalar, buscar, versionPublicada, verCmp, instalada, EN_WEB, autoActualizar};
})();

// © 2026 Carlos Moreno Otto. Todos los derechos reservados. Senderos · Rutas a pie por Almería.
// Contenido de las rutas: senderosdealmeria.es (CC BY 4.0).
"use strict";
function tr(es){ return es; }           // el kit común es bilingüe; esta app va solo en español
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
};
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const ordenAZ = (a, b) => a.localeCompare(b, "es", {ignorePunctuation: true, sensitivity: "base"});
const normal = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const R = RUTAS.slice().sort((a, b) => ordenAZ(a.nombre, b.nombre));
const RID = Object.fromEntries(R.map(r => [r.id, r]));
const ZONAS = ["Sierra Nevada", "Filabres", "Sierra de Gádor", "Cabo de Gata", "Sierra de María – Los Vélez", "Otras zonas"].filter(z => R.some(r => r.zona === z));
const FRANJAS = {paseo: "Paseo (menos de 5 km)", corta: "Ruta corta (5 a 15 km)", larga: "Ruta larga (más de 15 km)"};
const NIVELES = {1: "Baja", 2: "Media-baja", 3: "Media", 4: "Media-alta", 5: "Alta"};
// Para filtrar se agrupan en tres: baja (1-2), media (3), alta (4-5)
const grupoNivel = n => n == null ? null : n <= 2 ? "baja" : n === 3 ? "media" : "alta";
// Códigos de sendero homologado (PR-A 297, SL-A 61, GR 7…): se sacan del nombre para enseñarlos aparte
const RE_COD = /\b(PR|SL|GR)[-\s]?(A[-\s]?)?\d+\b/gi;
for (const r of R){
  const cods = [...new Set((r.nombre.match(RE_COD) || []).concat(r.codigo ? [r.codigo] : []).map(c => c.toUpperCase().replace(/^(PR|SL)[-\s]?A[-\s]?(\d+)$/, "$1-A $2").replace(/^GR[-\s]?(\d+)$/, "GR $1")))];
  r.codigos = cods;
  r.corto = cods.length ? r.nombre
    .replace(/\s*\(\s*(sendero\s+)?((PR|SL|GR)[-\s]?(A[-\s]?)?\d+[\s\/,y]*)+\)/gi, "")
    .replace(/(sendero\s+)?(PR|SL|GR)[-\s]?(A[-\s]?)?\d+\s*/gi, "")
    .replace(/\(\s*\)/g, "").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s{2,}/g, " ").trim() : r.nombre;
}
// Busca en nombre, zona, comarca, población y código del sendero
for (const r of R) r._q = normal([r.nombre, r.zona, (r.comarcas || []).join(" "), r.poblacion, r.codigo, r.camino].join(" "));

/* ---------- Lo guardado ---------- */
// S.h: rutas hechas {id: {f: "2026-12-01", nota: "", con: ""}} · S.q: las que quiero hacer {id: 1} · S.off: guardadas sin conexión {id: fecha}
const CLAVE = "senderos-v1";
const ESQUEMA = 1;
const MIGRACIONES = {};
function migrar(d){
  let n = Number.isInteger(d.esq) && d.esq >= 1 ? d.esq : 1;
  if (n > ESQUEMA) return d;
  while (n < ESQUEMA) d = MIGRACIONES[n++](d);
  d.esq = ESQUEMA; return d;
}
let S = migrar(Object.assign({h: {}, q: {}, off: {}}, store.get(CLAVE, {})));
const PREF = Object.assign({letra: "grande", tema: "auto", orden: "nombre"}, store.get("senderos-pref", {}));
let protegerPedido = false;
function protegerDatos(){ try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch(e){} }
function guardar(){
  if (!store.set(CLAVE, S)) aviso("No se ha podido guardar. Puede que el móvil tenga poco espacio.");
  else if (!protegerPedido){ protegerPedido = true; protegerDatos(); }
}
function guardarPref(){ store.set("senderos-pref", PREF); aplicarPref(); }
function aplicarPref(){
  const r = document.documentElement;
  r.dataset.letra = PREF.letra === "normal" ? "normal" : PREF.letra === "muy" ? "muy" : "";
  if (PREF.tema === "auto") delete r.dataset.tema; else r.dataset.tema = PREF.tema;
  const oscuro = PREF.tema === "oscuro" || (PREF.tema === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  $$('meta[name="theme-color"]').forEach(m => m.setAttribute("content", oscuro ? "#12171a" : "#2f5546"));
}
aplicarPref();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", aplicarPref);

const hecha = r => !!S.h[r.id];
const quiero = r => !!S.q[r.id];
const sinConexion = r => !!S.off[r.id];
const CORREO = "bufete@abogadosmoreno.com";

/* ---------- Formatos ---------- */
const nf = (n, d = 1) => n == null ? "" : n.toLocaleString("es-ES", {maximumFractionDigits: d});
const km = r => r.km != null ? nf(r.km) + " km" : "";
const desn = r => r.desnivel != null ? nf(r.desnivel, 0) + " m" : "";
function horas(h){
  if (h == null) return "";
  const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
  return hh && mm ? `${hh} h ${mm} min` : hh ? `${hh} h` : `${mm} min`;
}
function fechaTexto(f){
  if (!f) return "";
  const [a, m, d] = f.split("-");
  return d ? `${+d} de ${MESES[+m - 1]} de ${a}` : m ? `${MESES[+m - 1]} de ${a}` : a;
}
const hoyISO = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
function hash(s){ let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/* ---------- Dónde estoy (solo si se pide; la posición no sale del móvil) ---------- */
let POS = null;           // {lat, lng, t}
function distanciaKm(a, b){
  const rad = x => x * Math.PI / 180, dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}
function pedirPosicion(){
  return new Promise((ok, ko) => {
    if (!navigator.geolocation) return ko(new Error("Este navegador no sabe dónde estás."));
    navigator.geolocation.getCurrentPosition(p => { POS = {lat: p.coords.latitude, lng: p.coords.longitude, t: Date.now()}; ok(POS); },
      e => ko(new Error(e.code === 1 ? "No has dado permiso para usar tu ubicación. Puedes darlo en los ajustes del móvil (Privacidad › Localización)." : "No se ha podido saber dónde estás. Prueba otra vez al aire libre.")),
      {enableHighAccuracy: false, timeout: 15000, maximumAge: 5 * 60e3});
  });
}
const aMiKm = r => POS && r.lat != null ? distanciaKm(POS, r) : null;

/* ---------- Enlaces ---------- */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const urlApple = r => `https://maps.apple.com/?daddr=${r.lat},${r.lng}&dirflg=d`;
const urlGoogle = r => `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
const fotoUrl = (r, w) => r.f ? `fotos/${r.id}-${w}.webp` : null;

/* ---------- Filas que se deslizan: se difuminan por el lado en que hay más ---------- */
function deslizable(el){
  if (!el) return;
  const marca = () => { const max = el.scrollWidth - el.clientWidth; el.classList.toggle("mas-izq", el.scrollLeft > 4); el.classList.toggle("mas-dcha", el.scrollLeft < max - 4); };
  el.addEventListener("scroll", marca, {passive: true}); addEventListener("resize", marca); marca();
}

/* ---------- Iconos (trazo, sin depender del color) ---------- */
const ICO = {
  casa: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  lista: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
  mapa: '<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  mochila: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/>',
  ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  atras: '<path d="m15 18-6-6 6-6"/>',
  sigue: '<path d="m9 18 6-6-6-6"/>',
  abajo: '<path d="m6 9 6 6 6-6"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  coche: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/>',
  track: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6"/>',
  perfil: '<path d="M3 20h18"/><path d="m3 17 5-7 4 4 3-5 6 8"/>',
  tiempo: '<circle cx="9" cy="9" r="3.5"/><path d="M9 2v1.5M9 14.5V16M2 9h1.5M14.5 9H16M4 4l1 1M13 13l1 1M14 4l-1 1"/><path d="M10 19h8a3 3 0 0 0 0-6 4.5 4.5 0 0 0-7.6-1"/>',
  fotos: '<rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="9" cy="11" r="2"/><path d="m21 17-5-5-9 8"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  estrella: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  nube: '<path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z"/><path d="M12 10v6m-2.5-2.5L12 16l2.5-2.5"/>',
  ubicacion: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/>',
  nino: '<circle cx="12" cy="5.5" r="2.5"/><path d="M12 9v6m0 0-3 6m3-6 3 6M7 11.5l5-2 5 2"/>',
  mar: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 20c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M8 10a4 4 0 0 1 8 0"/>',
  rio: '<path d="M8 3c0 4 6 4 6 9s-6 5-6 9M14 3c0 2 2 3 2 5M10 21c0-2-2-3-2-5"/>',
  cine: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="m3 8 3-4 4 4M10 8l3-4 4 4M17 8l3-4"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  subida: '<path d="M3 20h18"/><path d="m3 18 7-9 4 4 7-8"/><path d="M16 5h5v5"/>',
  regla: '<path d="M4 17 17 4l3 3L7 20z"/><path d="m8 13 2 2m1-5 2 2m1-5 2 2"/>',
  filtro: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  menos: '<path d="M5 12h14"/>',
  ampliar: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  papelera: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  compartir: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',
};
const ico = (n, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ""}</svg>`;

// Dificultad: escalones que suben (uno a cinco rellenos) más el texto. No depende del color.
function nivelSvg(n){
  if (!n) return "";
  return `<svg class="nivel" viewBox="-1 -1 36 18" aria-hidden="true">${[1, 2, 3, 4, 5].map(i =>
    `<rect x="${(i - 1) * 7}" y="${16 - i * 3}" width="5" height="${i * 3}" rx="1" class="${i <= n ? "on" : "off"}"/>`).join("")}</svg>`;
}
function dificultad(r, largo){
  if (!r.dificultadTxt && !r.nivel) return "";
  const t = r.dificultadTxt || NIVELES[r.nivel];
  return `<span class="dif">${nivelSvg(r.nivel)}<span>${largo ? "Dificultad " + esc(t.toLowerCase()) : esc(t)}</span></span>`;
}
// Etiquetas de la ruta (icono + texto)
function etiquetas(r){
  const L = [];
  if (r.ninos) L.push(["nino", "Apta niños"]);
  if (r.mar) L.push(["mar", "Junto al mar"]);
  if (r.rio) L.push(["rio", "Junto a un río"]);
  if (r.cine) L.push(["cine", "Escenario de cine"]);
  return L;
}
// Señal de estado de la ruta (hecha / la quiero hacer / guardada sin conexión), siempre con icono y texto
function estado(r){
  const L = [];
  if (hecha(r)) L.push(`<span class="est est-h">${ico("check")}Hecha</span>`);
  else if (quiero(r)) L.push(`<span class="est est-q">${ico("estrella")}La quiero hacer</span>`);
  if (sinConexion(r)) L.push(`<span class="est est-o">${ico("nube")}Sin conexión</span>`);
  return L.join("");
}

/* ---------- Navegación ---------- */
let desde = store.get("senderos-desde", "#inicio");
const NOMBRE_RUTA = {"#inicio": "Inicio", "#rutas": "Rutas", "#mapa": "Mapa", "#mis": "Mis rutas"};
const TABS = [["#inicio", "Inicio", "casa"], ["#rutas", "Rutas", "lista"], ["#mapa", "Mapa", "mapa"], ["#mis", "Mis rutas", "mochila"]];
function ruta(){ return location.hash || "#inicio"; }
function ir(h){ if (location.hash === h) render(); else location.hash = h; }
addEventListener("hashchange", render);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ir]");
  if (!b) return;
  if (b.dataset.desde){ desde = b.dataset.desde; store.set("senderos-desde", desde); }
  if (b.dataset.filtro){ try { Object.assign(FILTRO, JSON.parse(b.dataset.filtro)); } catch(e){} }
  ir(b.dataset.ir);
});

function cabecera(atras){
  const c = $("#cab");
  const aj = `<button type="button" class="btn-ajustes" id="abrir-ajustes" aria-label="Ajustes" title="Ajustes">${ico("ajustes")}</button>`;
  c.innerHTML = atras
    ? `<button type="button" class="volver" data-ir="${atras}" aria-label="Volver a ${esc(NOMBRE_RUTA[atras] || "Inicio")}">${ico("atras")}${esc(NOMBRE_RUTA[atras] || "Inicio")}</button><span class="esp"></span>${aj}`
    : `<span class="marca"><img src="icon-192.png" alt="" width="34" height="34">Senderos</span><span class="esp"></span>${aj}`;
  $("#abrir-ajustes").onclick = abrirAjustes;
}
function tabActual(r){
  if (TABS.some(t => t[0] === r)) return r;
  if (r.startsWith("#r/")) return TABS.some(t => t[0] === desde) ? desde : "#rutas";
  return "#inicio";
}
function pintarTabs(actual){
  $("#tabs").innerHTML = TABS.map(([h, t, i]) => `<button type="button" data-ir="${h}"${h === actual ? ' class="act" aria-current="page"' : ""}>${ico(i)}<span>${t}</span></button>`).join("");
}
function ajustarCab(){ document.documentElement.style.setProperty("--cab-h", ($("#cab").offsetHeight || 60) + "px"); }
addEventListener("resize", ajustarCab);

// Transición suave al entrar en una ficha y al volver (sin movimiento si el móvil tiene «Reducir movimiento»)
let rutaPintada = null, primeraVez = true;
const profundidad = r => r.startsWith("#r/") ? 1 : 0;
const scrollGuardado = {};
function render(){
  const r = ruta(), antes = rutaPintada;
  if (antes && !antes.startsWith("#r/")) scrollGuardado[antes] = scrollY;
  rutaPintada = r;
  if (!antes || antes === r || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return pintarPantalla(antes);
  const a = profundidad(antes), b = profundidad(r), D = document.documentElement;
  if (a === b) return pintarPantalla(antes);
  D.dataset.dir = b > a ? "adelante" : "atras";
  try { const t = document.startViewTransition(() => pintarPantalla(antes)); t.finished.finally(() => { delete D.dataset.dir; }); }
  catch(e){ pintarPantalla(antes); }
}
function pintarPantalla(antes){
  const r = ruta(), m = $("#main");
  if ($("#dlg")) cerrarVentana(true);              // al cambiar de pantalla (también con el botón atrás) no se queda una ventana encima
  if (r === "#rutas"){ cabecera(null); pintarLista(m); }
  else if (r === "#mapa"){ cabecera(null); pintarMapa(m); }
  else if (r === "#mis"){ cabecera(null); pintarMis(m); }
  else if (r.startsWith("#r/") && RID[r.slice(3)]){ cabecera(NOMBRE_RUTA[desde] ? desde : "#rutas"); pintarFicha(m, RID[r.slice(3)]); }
  else { cabecera(null); pintarInicio(m); }
  pintarTabs(tabActual(r));
  ajustarCab();
  // El aviso de instalar solo va en el inicio: el kit lo revisa cuando cambia una clase, así que se marca la pantalla en <body>
  document.body.className = "en-" + (tabActual(r).slice(1) || "inicio") + (r.startsWith("#r/") ? " en-ficha" : "");   // ojo: ninguna clase de la página puede llamarse «en-…» (la 1.5 tenía .en-mapa y el mapa bajaba 12 px)
  const h = m.querySelector("h1");
  if (h && !primeraVez){ h.setAttribute("tabindex", "-1"); h.focus({preventScroll: true}); }
  primeraVez = false;
  // Al volver de una ficha a la lista, se queda donde estaba
  const volviendo = antes && antes.startsWith("#r/") && scrollGuardado[r] != null;
  scrollTo(0, volviendo ? scrollGuardado[r] : 0);
}

/* ---------- Tarjeta de ruta (lista, inicio, mis rutas) ---------- */
// Compacta: nombre (dos líneas como mucho), zona, datos en una línea y dificultad con etiquetas (icono + palabra)
const ETI_CORTA = {nino: "Niños", mar: "Mar", rio: "Río", cine: "Cine"};
function horasCorto(h){ if (h == null) return ""; const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh && mm ? `${hh} h ${mm}` : hh ? `${hh} h` : `${mm} min`; }
function tarjeta(r, origen, extra = ""){
  const f = fotoUrl(r, 480), d = aMiKm(r);
  const datos = [km(r), r.desnivel != null && "↑" + nf(r.desnivel, 0) + " m", horasCorto(r.horas)].filter(Boolean).join(" · ");
  return `<li><button type="button" class="tj" data-ir="#r/${r.id}" data-desde="${origen}">
    ${f ? `<img src="${f}" alt="" width="76" height="76" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'tj-sin',innerHTML:ICO_SIN}))">` : `<span class="tj-sin">${ICO_SIN}</span>`}
    <span class="tj-t"><b>${esc(r.corto)}</b>
      <span class="tj-z">${baliza(r)}${esc(r.zona)}${d != null ? ` · a ${nf(d, d < 10 ? 1 : 0)} km` : r.poblacion ? " · " + esc(r.poblacion) : ""}</span>
      <span class="tj-d">${esc(datos)}</span>
      <span class="tj-e">${dificultad(r)}${estado(r)}${etiquetas(r).map(([i]) => `<span class="eti">${ico(i)}${ETI_CORTA[i]}</span>`).join("")}</span>
      ${extra}</span></button></li>`;
}
// Código del sendero con su baliza de dos franjas (blanco sobre amarillo PR, verde SL, rojo GR); lo que manda es el texto
function baliza(r){
  return r.codigos.map(c => `<span class="baliza b-${c.slice(0, 2).toLowerCase()}"><i aria-hidden="true"></i><span class="sr-only">Sendero </span>${esc(c)}<span class="sr-only">, </span></span>`).join("");
}
const ICO_SIN = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 40 18 18l8 10 6-8 12 20z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';

/* ---------- Inicio ---------- */
function pintarInicio(m){
  const nH = R.filter(hecha).length;
  const delDia = R.filter(r => r.f)[hash(hoyISO()) % R.filter(r => r.f).length];
  const ultimas = R.slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).slice(0, 3);
  const rapido = [
    ["nino", "Para niños", {ninos: true}, R.filter(r => r.ninos).length, "aptas"],
    ["mar", "Junto al mar", {mar: true}, R.filter(r => r.mar).length, ""],
    ["rio", "Junto a un río", {rio: true}, R.filter(r => r.rio).length, ""],
    ["cine", "De cine", {cine: true}, R.filter(r => r.cine).length, "escenarios"],
    ["reloj", "Menos de 5 km", {franja: "paseo"}, R.filter(r => r.franja === "paseo").length, "menos de 5 km"],
    ["subida", "Más de 15 km", {franja: "larga"}, R.filter(r => r.franja === "larga").length, "más de 15 km"],
  ].filter(x => x[3]);
  const limpio = JSON.stringify(Object.assign({}, FILTRO_VACIO));
  m.innerHTML = `<section class="pantalla">
    <h1 class="hola">Rutas a pie por Almería</h1>
    <p class="sub">${R.length} senderos de <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">senderosdealmeria.es</a>.</p>
    <form class="buscador" id="ini-buscar" role="search"><label class="sr-only" for="ini-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="ini-q" type="search" placeholder="Nombre, pueblo o sierra" enterkeyhint="search" autocomplete="off"></form>
    <div class="ini-acc">
      <button type="button" class="btn btn-1" id="ini-cerca">${ico("ubicacion")}Rutas cerca de mí</button>
      ${nH ? `<button type="button" class="llevas" data-ir="#mis">${ico("check")}<span>Llevas <b>${nH}</b> ${nH === 1 ? "ruta hecha" : "rutas hechas"}</span></button>` : ""}
    </div>
    <p class="ayuda" id="ini-msg" aria-live="polite"></p>
    <h2 class="sr-only">Por zonas</h2>
    ${mapaZonas(limpio)}
    ${R.some(r => r.zona === "Otras zonas") ? `<button type="button" class="otras" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), {zona: "Otras zonas"})))}'><b>Otras zonas</b> <span>${R.filter(r => r.zona === "Otras zonas").length} rutas</span>${ico("sigue", "fl")}</button>` : ""}
    ${delDia ? `<h2 class="seccion">Una ruta para hoy</h2>
    <button type="button" class="destacada" data-ir="#r/${delDia.id}" data-desde="#inicio">
      <img src="${fotoUrl(delDia, 960)}" alt="" width="960" height="${Math.round(960 / (delDia.fa || 1.5))}" decoding="async">
      <span class="dt"><b>${esc(delDia.corto)}</b> <span>${baliza(delDia)}${esc(delDia.zona)}</span> <span class="dt-c">${esc([km(delDia), delDia.desnivel != null && "↑" + nf(delDia.desnivel, 0) + " m", horasCorto(delDia.horas)].filter(Boolean).join(" · "))}</span> ${dificultad(delDia)}</span></button>
    <p class="credito">Foto: Senderos de Almería (CC BY 4.0)</p>` : ""}
    <h2 class="seccion">Para elegir rápido</h2>
    <div class="rapido">${rapido.map(([i, t, f, n]) => `<button type="button" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), f)))}'>${ico(i)}<span><b>${t}</b> <span>${n}<span class="sr-only"> rutas</span></span></span></button>`).join("")}</div>
    <h2 class="seccion">Las últimas publicadas</h2>
    <ul class="tarjetas">${ultimas.map(r => tarjeta(r, "#inicio", r.fecha ? `<span class="tj-f">Publicada el ${esc(fechaTexto(r.fecha))}</span>` : "")).join("")}</ul>
    <p class="pie"><button type="button" id="ini-ajustes">Ajustes · Versión ${VERSION} · Novedades</button></p>
  </section>`;
  $("#ini-buscar").onsubmit = e => { e.preventDefault(); Object.assign(FILTRO, FILTRO_VACIO, {q: $("#ini-q").value.trim()}); desde = "#inicio"; ir("#rutas"); };
  $("#ini-cerca").onclick = async () => {
    const msg = $("#ini-msg"); msg.textContent = "Buscando dónde estás…";
    try { await pedirPosicion(); Object.assign(FILTRO, FILTRO_VACIO); PREF.orden = "cerca"; guardarPref(); ir("#rutas"); }
    catch(e){ msg.textContent = e.message; }
  };
  $("#ini-ajustes").onclick = abrirAjustes;
}

/* Portada: la provincia con sus sierras, que se tocan para ver sus rutas */
const ZONA_SITIO = {"Sierra Nevada": [215, 600, "Sierra Nevada"], "Filabres": [575, 490, "Filabres"], "Sierra de Gádor": [330, 885, "Sierra de Gádor"], "Cabo de Gata": [770, 855, "Cabo de Gata"], "Sierra de María – Los Vélez": [650, 215, "Los Vélez"]};
function mapaZonas(limpio){
  const pts = R.filter(r => r.lat != null).map(r => { const [x, y] = proy(r.lat, r.lng); return {x, y, h: hecha(r)}; });
  return `<div class="ini-mapa">
    <svg viewBox="0 0 ${MAPA.W} ${MAPA.H}" aria-hidden="true" focusable="false">
      <rect width="${MAPA.W}" height="${MAPA.H}" class="m-mar"/>
      <path class="m-vec" d="${MAPA.vecinas}"/><path class="m-halo" d="${MAPA.almeria}"/><path class="m-tierra" d="${MAPA.almeria}"/>
      ${pts.filter(p => !p.h).map(p => `<circle class="im-p" cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="11"/>`).join("")}
      ${pts.filter(p => p.h).map(p => `<circle class="im-h" cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="17"/>`).join("")}
    </svg>
    ${ZONAS.filter(z => ZONA_SITIO[z]).map(z => { const [x, y, t] = ZONA_SITIO[z], L = R.filter(r => r.zona === z), nh = L.filter(hecha).length;
      return `<button type="button" class="im-z" style="left:${x / MAPA.W * 100}%;top:${y / MAPA.H * 100}%" data-ir="#rutas" data-desde="#inicio" data-filtro='${esc(JSON.stringify(Object.assign(JSON.parse(limpio), {zona: z})))}'><b>${esc(t)}</b> <span>${L.length} rutas${nh ? ` · <span aria-hidden="true">✓</span> ${nh}<span class="sr-only"> ${nh > 1 ? "hechas" : "hecha"}</span>` : ""}</span></button>`; }).join("")}
    <span class="im-mar" aria-hidden="true">Mar Mediterráneo</span>
  </div>`;
}

/* ---------- Lista de rutas con buscador y filtros ---------- */
const FILTRO_VACIO = {q: "", zona: "", franja: "", nivel: "", ninos: false, mar: false, rio: false, cine: false, estado: ""};
const FILTRO = Object.assign({}, FILTRO_VACIO, store.get("senderos-filtro", {}));
const ORDENES = {nombre: "Nombre", km: "Más cortas", desnivel: "Menos desnivel", recientes: "Más recientes", cerca: "Más cerca de mí"};
const ESTADOS = {"": "Todas", pendientes: "Sin hacer", quiero: "Las que quiero hacer", hechas: "Hechas"};

function filtrar(F = FILTRO){
  const q = normal(F.q).split(" ").filter(Boolean);
  return R.filter(r => (!q.length || q.every(w => r._q.includes(w)))
    && (!F.zona || r.zona === F.zona) && (!F.franja || r.franja === F.franja) && (!F.nivel || grupoNivel(r.nivel) === F.nivel)
    && (!F.ninos || r.ninos) && (!F.mar || r.mar) && (!F.rio || r.rio) && (!F.cine || r.cine)
    && (F.estado !== "hechas" || hecha(r)) && (F.estado !== "pendientes" || !hecha(r)) && (F.estado !== "quiero" || quiero(r)));
}
function ordenar(L){
  const o = PREF.orden === "cerca" && !POS ? "nombre" : PREF.orden;
  const n = (x, d) => x == null ? d : x;
  if (o === "km") return L.sort((a, b) => n(a.km, 1e9) - n(b.km, 1e9));
  if (o === "desnivel") return L.sort((a, b) => n(a.desnivel, 1e9) - n(b.desnivel, 1e9));
  if (o === "recientes") return L.sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
  if (o === "cerca") return L.sort((a, b) => n(aMiKm(a), 1e9) - n(aMiKm(b), 1e9));
  return L.sort((a, b) => ordenAZ(a.nombre, b.nombre));
}
// Filtros puestos, como etiquetas que se quitan con un toque
function filtrosPuestos(){
  const L = [];
  if (FILTRO.zona) L.push(["zona", FILTRO.zona]);
  if (FILTRO.franja) L.push(["franja", FRANJAS[FILTRO.franja]]);
  if (FILTRO.nivel) L.push(["nivel", "Dificultad " + FILTRO.nivel]);
  if (FILTRO.ninos) L.push(["ninos", "Apta niños"]);
  if (FILTRO.mar) L.push(["mar", "Junto al mar"]);
  if (FILTRO.rio) L.push(["rio", "Junto a un río"]);
  if (FILTRO.cine) L.push(["cine", "Escenario de cine"]);
  if (FILTRO.estado) L.push(["estado", ESTADOS[FILTRO.estado]]);
  return L;
}
function pintarLista(m){
  m.innerHTML = `<section class="pantalla"><h1>Rutas</h1>
    <div class="fila-busca"><div class="buscador"><label class="sr-only" for="l-q">Buscar una ruta</label>
      ${ico("buscar", "lupa")}<input id="l-q" type="search" placeholder="Buscar ruta" value="${esc(FILTRO.q)}" enterkeyhint="search" autocomplete="off"></div>
      <button type="button" class="btn btn-2" id="l-filtros" aria-haspopup="dialog">${ico("filtro")}Filtros<span id="l-nf"></span></button></div>
    <div class="puestos" id="l-puestos"></div>
    <div class="cuantas-fila"><p class="cuantas" id="l-cuantas" role="status" aria-live="polite"></p>
      <label class="orden"><span class="sr-only">Ordenar</span><select id="l-orden" aria-label="Ordenar">${Object.entries(ORDENES).map(([v, t]) => `<option value="${v}"${PREF.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
      <button type="button" class="btn btn-3" id="l-mapa" aria-label="Mapa: ver estas rutas en el mapa">${ico("mapa")}Mapa</button></div>
    <ul class="tarjetas" id="l-lista"></ul>
  </section>`;
  const q = $("#l-q");
  q.oninput = () => { FILTRO.q = q.value; pintarResultados(); };
  q.onkeydown = e => { if (e.key === "Enter") q.blur(); };
  $("#l-filtros").onclick = abrirFiltros;
  $("#l-mapa").onclick = () => verFiltradasEnMapa();
  $("#l-orden").onchange = async e => {
    const v = e.target.value;
    if (v === "cerca" && !POS){
      $("#l-cuantas").textContent = "Buscando dónde estás…";
      try { await pedirPosicion(); } catch(err){ e.target.value = PREF.orden; $("#l-cuantas").textContent = err.message; return; }
    }
    PREF.orden = v; guardarPref(); pintarResultados();
  };
  if (PREF.orden === "cerca" && !POS) pedirPosicion().then(pintarResultados).catch(() => {});
  pintarResultados();
}
// Los filtros, en una ventana desde abajo; el botón del pie dice cuántas rutas salen y se pone al día con cada toque
function abrirFiltros(){
  const op = (g, v, t, act) => `<button type="button" data-g="${g}" data-v="${esc(v)}" aria-pressed="${act}">${t}</button>`;
  ventana(`<h2>Filtros</h2>
    <label class="campo"><span>Zona</span><select id="fz">${["", ...ZONAS].map(z => `<option value="${esc(z)}"${FILTRO.zona === z ? " selected" : ""}>${z ? esc(z) : "Todas las zonas"}</option>`).join("")}</select></label>
    <fieldset class="fset"><legend>Distancia</legend><div class="opciones">${op("franja", "", "Todas", !FILTRO.franja)}${op("franja", "paseo", "Menos de 5 km", FILTRO.franja === "paseo")}${op("franja", "corta", "5 a 15 km", FILTRO.franja === "corta")}${op("franja", "larga", "Más de 15 km", FILTRO.franja === "larga")}</div></fieldset>
    <fieldset class="fset"><legend>Dificultad</legend><div class="opciones">${op("nivel", "", "Todas", !FILTRO.nivel)}${op("nivel", "baja", nivelSvg(1) + "Baja", FILTRO.nivel === "baja")}${op("nivel", "media", nivelSvg(3) + "Media", FILTRO.nivel === "media")}${op("nivel", "alta", nivelSvg(5) + "Alta", FILTRO.nivel === "alta")}</div></fieldset>
    <fieldset class="fset"><legend>Que sea…</legend><div class="opciones">${[["ninos", "nino", "Apta niños"], ["mar", "mar", "Junto al mar"], ["rio", "rio", "Junto a un río"], ["cine", "cine", "Escenario de cine"]].map(([k, i, t]) => `<button type="button" data-t="${k}" aria-pressed="${!!FILTRO[k]}">${ico(i)}${t}</button>`).join("")}</div></fieldset>
    <fieldset class="fset"><legend>Mis rutas</legend><div class="opciones">${Object.entries(ESTADOS).map(([v, t]) => op("estado", v, t, FILTRO.estado === v)).join("")}</div></fieldset>
    <div class="pie-fijo"><button type="button" class="btn btn-3" id="f-limpiar">Quitar filtros</button><button type="button" class="btn btn-1" id="f-ver" data-cierra></button></div>`, "Filtros");
  const contar = () => { const n = filtrar().length; $("#f-ver").textContent = n === 1 ? "Ver 1 ruta" : n ? `Ver ${n} rutas` : "No sale ninguna ruta"; $("#f-ver").disabled = !n; pintarResultados(); };
  $("#fz").onchange = e => { FILTRO.zona = e.target.value; contar(); };
  $$("#dlg [data-g]").forEach(b => b.onclick = () => { FILTRO[b.dataset.g] = b.dataset.v;
    $$(`#dlg [data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); contar(); });
  $$("#dlg [data-t]").forEach(b => b.onclick = () => { FILTRO[b.dataset.t] = !FILTRO[b.dataset.t]; b.setAttribute("aria-pressed", FILTRO[b.dataset.t]); contar(); });
  $("#f-limpiar").onclick = () => { Object.assign(FILTRO, FILTRO_VACIO, {q: FILTRO.q}); cerrarVentana(true); pintarResultados(); abrirFiltros(); };
  contar();
}
function pintarResultados(){
  store.set("senderos-filtro", FILTRO);
  if (!$("#l-lista")) return;
  const L = ordenar(filtrar()), puestos = filtrosPuestos();
  $("#l-nf").textContent = puestos.length ? ` (${puestos.length})` : "";
  $("#l-puestos").innerHTML = puestos.map(([k, t]) => `<button type="button" data-quita="${k}" aria-label="${esc(t)}: quitar este filtro">${esc(t)}${ico("cerrar")}</button>`).join("");
  $$("#l-puestos [data-quita]").forEach(b => b.onclick = () => { const k = b.dataset.quita; FILTRO[k] = FILTRO_VACIO[k]; pintarResultados(); $("#l-filtros").focus(); });
  $("#l-cuantas").textContent = L.length === R.length ? `${L.length} rutas` : L.length === 1 ? "1 ruta" : L.length ? `${L.length} rutas de ${R.length}` : "";
  $("#l-mapa").hidden = !L.length;
  $("#l-lista").innerHTML = L.length ? L.map(r => tarjeta(r, "#rutas")).join("")
    : `<li class="vacio"><p>No hay ninguna ruta así.</p><button type="button" class="btn btn-2" id="l-todo">Quitar los filtros y la búsqueda</button></li>`;
  const t = $("#l-todo"); if (t) t.onclick = () => { Object.assign(FILTRO, FILTRO_VACIO); pintarLista($("#main")); };
}
const hayFiltros = () => filtrosPuestos().length > 0 || !!normal(FILTRO.q);

/* ---------- Mapa de la provincia ---------- */
// Proyección sencilla (equirectangular corregida a la latitud de Almería), la misma con la que se hizo datos/mapa.json
const proy = (lat, lng) => [(lng - MAPA.L0) * MAPA.c * MAPA.k, (MAPA.B1 - lat) * MAPA.k];
for (const r of R) if (r.lat != null){ [r.x, r.y] = proy(r.lat, r.lng); }
const CON_PUNTO = R.filter(r => r.x != null);
let VB = null, VER_MAPA = store.get("senderos-ver-mapa", ""), SEL = null;
const VER_OPC = {"": "Todas", pendientes: "Sin hacer", quiero: "Las que quiero hacer", hechas: "Hechas", filtros: "Con mis filtros"};
if (!(VER_MAPA in VER_OPC)) VER_MAPA = "";
// Capa del mapa: el topográfico y el satélite del IGN necesitan conexión; sin ella se ve el dibujo de la provincia
const CAPAS = {topo: "Topográfico", sat: "Satélite", dibujo: "Dibujo"};
let CAPA = store.get("senderos-capa", "topo"); if (!(CAPA in CAPAS)) CAPA = "topo";
let ENFOQUE = null, LM = null, FALLO_REAL = "";
const ROTULOS = [
  ["Mar Mediterráneo", 36.645, -2.45, "mar"], ["GRANADA", 37.62, -3.16, "vec", "start"], ["MURCIA", 37.88, -1.60, "vec", "end"],
  ["Sierra Nevada", 37.11, -2.97, "z"], ["Filabres", 37.27, -2.48, "z"], ["Sierra de Gádor", 36.92, -2.74, "z"], ["Cabo de Gata", 36.80, -2.13, "z"], ["Los Vélez", 37.67, -2.17, "z"], ["Tabernas", 37.06, -2.36, "z"],
];
const ROT_POS = ROTULOS.map(([t, la, lo, c, an]) => { const [x, y] = proy(la, lo); return [t, x, y, c, an]; });
function rutasMapa(){
  if (VER_MAPA === "filtros"){ const ok = new Set(filtrar().map(r => r.id)); return CON_PUNTO.filter(r => ok.has(r.id)); }
  return CON_PUNTO.filter(r => !VER_MAPA || (VER_MAPA === "pendientes" ? !hecha(r) : VER_MAPA === "hechas" ? hecha(r) : quiero(r)));
}
// Encuadre que deja a la vista unas rutas (o toda la provincia)
function encuadre(L, minW = MAPA.W / 10){
  if (!L.length) return [0, 0, MAPA.W, MAPA.H];
  const xs = L.map(p => p.x), ys = L.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const w = Math.min(MAPA.W, Math.max((x1 - x0) * 1.6 + 80, ((y1 - y0) * 1.6 + 80) * MAPA.W / MAPA.H, minW)), h = w * MAPA.H / MAPA.W;
  return [Math.min(MAPA.W - w, Math.max(0, (x0 + x1) / 2 - w / 2)), Math.min(MAPA.H - h, Math.max(0, (y0 + y1) / 2 - h / 2)), w, h];
}
// Desde la ficha: el mapa acercado a esa ruta, con su tarjeta
function verEnMapa(r){
  if (!rutasMapa().includes(r)) VER_MAPA = "";
  store.set("senderos-ver-mapa", VER_MAPA);
  SEL = r.id; ENFOQUE = {r}; VB = encuadre([r], MAPA.W / 3.5);
  VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1] + VB[3] * 0.18));   // la ruta, en la parte de arriba: abajo va su tarjeta
  store.set("senderos-vb", VB);
  desde = "#mapa"; store.set("senderos-desde", desde); ir("#mapa");
}
// Desde Rutas: las rutas que salen con los filtros puestos
function verFiltradasEnMapa(){
  VER_MAPA = hayFiltros() ? "filtros" : ""; store.set("senderos-ver-mapa", VER_MAPA);
  SEL = null; ENFOQUE = {lista: 1}; VB = encuadre(rutasMapa(), MAPA.W / 6); store.set("senderos-vb", VB);
  ir("#mapa");
}
const usarReal = () => CAPA !== "dibujo" && typeof L !== "undefined" && L.markerClusterGroup && navigator.onLine !== false && !FALLO_REAL;
function pintarMapa(m){
  if (LM){ try { LM.remove(); } catch(e){} LM = null; }
  const real = usarReal();
  const [ax, ay] = proy(36.8403, -2.4679);
  if (VER_MAPA === "filtros" && !hayFiltros()) VER_MAPA = "";
  const opc = Object.entries(VER_OPC).filter(([v]) => v !== "filtros" || hayFiltros());
  m.innerHTML = `<section class="pantalla pantalla-mapa"><h1>Mapa</h1>
    <p class="sub sub-1">Toca un punto para ver su ruta; un número, para acercarte.</p>
    <div class="chips" role="group" aria-label="Qué rutas se ven">${opc.map(([v, t]) => `<button type="button" data-ver="${v}" aria-pressed="${VER_MAPA === v}">${esc(t)}${v === "filtros" ? ` (${filtrar().filter(r => r.x != null).length})` : ""}</button>`).join("")}</div>
    <div class="mapa-caja${real ? " real" : ""}" id="mapa-caja">
      ${real ? `<div id="mapa-l" class="mapa-l" style="aspect-ratio:${MAPA.W}/${MAPA.H}" role="region" aria-label="Mapa ${CAPA === "sat" ? "con la foto de satélite" : "topográfico"} de Almería con la salida de cada ruta. Debajo está la lista de las rutas que se ven."></div>` : `<svg id="mapa-svg" viewBox="0 0 ${MAPA.W} ${MAPA.H}" role="img" aria-label="Mapa de la provincia de Almería con la salida de cada ruta. Debajo está la lista de las rutas que se ven.">
        <defs><pattern id="olas" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 8h16" class="m-ola"/></pattern></defs>
        <rect x="-500" y="-500" width="${MAPA.W + 1000}" height="${MAPA.H + 1000}" class="m-mar"/><rect x="-500" y="-500" width="${MAPA.W + 1000}" height="${MAPA.H + 1000}" fill="url(#olas)"/>
        <path class="m-vec" d="${MAPA.vecinas}"/>
        <path class="m-halo" d="${MAPA.almeria}"/><path class="m-tierra" d="${MAPA.almeria}"/>
        <g class="m-rot" aria-hidden="true">${ROT_POS.map(([t, x, y, c, an]) => `<text class="${c}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="${an || "middle"}">${esc(t)}</text>`).join("")}
          <circle class="m-ciudad" cx="${ax}" cy="${ay}" r="6"/><text class="ciudad" x="${ax + 12}" y="${ay + 6}">Almería</text></g>
        <g id="m-puntos"></g><g id="m-yo"></g></svg>`}
      <div class="mapa-zoom" role="group" aria-label="Mover el mapa">
        <button type="button" id="z-mas" aria-label="Acercar">${ico("mas")}</button><button type="button" id="z-menos" aria-label="Alejar">${ico("menos")}</button>
        <button type="button" id="z-todo" aria-label="Ver toda la provincia">${ico("ampliar")}</button><button type="button" id="z-yo" aria-label="Dónde estoy">${ico("ubicacion")}</button></div>
      <div class="mapa-sel" id="mapa-sel" aria-live="polite"></div>
    </div>
    <div class="capas" role="group" aria-label="Tipo de mapa"><span class="capas-t" aria-hidden="true">Ver:</span>${Object.entries(CAPAS).map(([v, t]) => `<button type="button" data-capa="${v}" aria-pressed="${CAPA === v}">${t}</button>`).join("")}</div>
    <p class="ayuda" id="mapa-msg" aria-live="polite">${FALLO_REAL && CAPA !== "dibujo" ? esc(FALLO_REAL) : ""}</p>
    <div class="leyenda">
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="8" class="lg-p"/></svg>Por hacer</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" class="lg-h"/><path d="m6.5 11 3 3 6-6.5" class="lg-ck"/></svg>Hecha</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><path d="m11 1.8 2.6 5.6 6.1.7-4.5 4.2 1.2 6L11 15.3l-5.4 3 1.2-6L2.3 8.1l6.1-.7z" class="lg-q"/></svg>La quiero hacer</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" class="lg-g"/><text x="11" y="15" text-anchor="middle" class="lg-n">4</text></svg>Varias juntas</span>
      <span><svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" class="lg-yo1"/><circle cx="11" cy="11" r="4" class="lg-yo2"/></svg>Tú</span>
    </div>
    <details class="lista-mapa"><summary id="mapa-n">Rutas que se ven en el mapa</summary><ul class="tarjetas" id="mapa-lista"></ul></details>
    <p class="credito">${real ? `Mapa: © Instituto Geográfico Nacional (IGN), ${CAPA === "sat" ? "PNOA" : "Mapa Topográfico Nacional"}, licencia CC BY 4.0. Visor: Leaflet.` : "Límites provinciales: Code for America (click_that_hood, licencia MIT)."} Situación de las rutas: mapa de senderosdealmeria.es.</p>
  </section>`;
  $$(".capas [data-capa]").forEach(b => b.onclick = () => { CAPA = b.dataset.capa; store.set("senderos-capa", CAPA); if (CAPA !== "dibujo") FALLO_REAL = ""; pintarMapa(m); });
  if (real) mapaReal();
  else { VB = store.get("senderos-vb", null) || [0, 0, MAPA.W, MAPA.H]; puntosMapa(); gestosMapa(); }
  ENFOQUE = null; pintarSel();
  deslizable($(".chips"));
  const elegido = $('.chips [aria-pressed="true"]'); if (elegido && elegido.offsetLeft > $(".chips").clientWidth - 60) $(".chips").scrollLeft = elegido.offsetLeft - 20;
}
function escalaPx(){ const svg = $("#mapa-svg"); return svg && svg.clientWidth ? svg.clientWidth / VB[2] : 0.4; }
const escalaPunto = () => PREF.letra === "muy" ? 1.25 : 1;
let gruposMapa = [], centrosMapa = [];
const radioGrupo = n => 14 + Math.min(n, 12) * .45;
function agrupar(L, rPx, k){
  const lim = 2 * rPx / k, grupos = [];
  for (const p of L){ const g = grupos.find(g => Math.hypot(g[0].x - p.x, g[0].y - p.y) < lim); g ? g.push(p) : grupos.push([p]); }
  const centro = g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length];
  const radio = g => g.length === 1 ? rPx * 1.2 : radioGrupo(g.length) * escalaPunto();
  for (let cambio = true; cambio;){
    cambio = false;
    for (let i = 0; i < grupos.length && !cambio; i++) for (let j = i + 1; j < grupos.length && !cambio; j++){
      const a = centro(grupos[i]), b = centro(grupos[j]);
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) * k < radio(grupos[i]) + radio(grupos[j])){ grupos[i] = grupos[i].concat(grupos.splice(j, 1)[0]); cambio = true; }
    }
  }
  return grupos;
}
function puntosMapa(){
  if (LM) return puntosReal();
  const svg = $("#mapa-svg"); if (!svg) return;
  svg.setAttribute("viewBox", VB.join(" "));
  const k = escalaPx(), ms = escalaPunto(), rPx = (VB[2] > MAPA.W / 1.6 ? 7.5 : 9.5) * ms, r = rPx / k;
  const L = rutasMapa().sort((a, b) => hecha(a) - hecha(b));
  const nombres = VB[2] <= MAPA.W / 2;
  const dentro = p => p.x > VB[0] - 30 && p.x < VB[0] + VB[2] + 30 && p.y > VB[1] - 30 && p.y < VB[1] + VB[3] + 30;
  // Las rutas hechas y las que quieres hacer no se agrupan nunca: siempre se ve su ✓ o su ★ (se pintan encima)
  const marcadas = L.filter(r => hecha(r) || quiero(r));
  gruposMapa = agrupar(L.filter(r => !hecha(r) && !quiero(r)), rPx, k).concat(marcadas.map(r => [r]));
  // Centro de cada grupo; los grupos se apartan de las ✓ y ★ para que no las tapen
  const centros = gruposMapa.map(g => [g.reduce((t, p) => t + p.x, 0) / g.length, g.reduce((t, p) => t + p.y, 0) / g.length]);
  const rMarca = r * 1.85 + 3 / k;
  for (let vuelta = 0; vuelta < 4; vuelta++) gruposMapa.forEach((g, i) => {
    if (g.length < 2) return;
    const R0 = radioGrupo(g.length) * ms / k;
    for (const p of marcadas){
      const dx = centros[i][0] - p.x, dy = centros[i][1] - p.y, d = Math.hypot(dx, dy) || 1e-6, min = R0 + rMarca;
      if (d < min){ const f = (min - d) / d; centros[i][0] += dx * f || min; centros[i][1] += dy * f; }
    }
  });
  centrosMapa = centros;
  const sueltos = [];
  const dib = gruposMapa.map((g, i) => {
    if (g.length === 1){ sueltos.push(g[0]); return punto(g[0]); }
    const [cx, cy] = centros[i];
    const R0 = radioGrupo(g.length) * ms / k, fs = 14 * ms / k, nh = g.filter(hecha).length;
    const marca = nh ? `<path class="g-ck" d="M${cx + R0 * .45} ${cy - R0 * .95} l${R0 * .22} ${R0 * .24} l${R0 * .42} -${R0 * .46}" style="stroke-width:${2.4 / k}"/>` : "";
    return `<g class="m-g${nh === g.length ? " todo" : ""}"><circle class="f" cx="${cx}" cy="${cy}" r="${R0}" style="stroke-width:${2.6 / k}"/><text class="cn" x="${cx}" y="${cy + fs * .36}" font-size="${fs}">${g.length}</text>${marca}</g>`;
  });
  function punto(p){
    const sel = SEL === p.id ? " sel" : "", w = 2.2 / k;
    if (hecha(p)){ const rh = r * 1.4; return `<g class="m-p h${sel}"><circle class="f" cx="${p.x}" cy="${p.y}" r="${rh}" style="stroke-width:${w}"/><path class="ck" d="M${p.x - rh * .5} ${p.y} l${rh * .33} ${rh * .35} l${rh * .6} -${rh * .66}" style="stroke-width:${2.6 / k}"/></g>`; }
    if (quiero(p)){ const s = r * 1.85; return `<g class="m-p q${sel}"><path class="f" transform="translate(${p.x} ${p.y}) scale(${s / 10})" d="M0-10 2.6-3.6 9.5-2.9 4.3 1.8 5.9 8.6 0 5.1-5.9 8.6-4.3 1.8-9.5-2.9-2.6-3.6z" style="stroke-width:${w / (s / 10)}"/></g>`; }
    return `<g class="m-p${sel}"><circle class="f" cx="${p.x}" cy="${p.y}" r="${r}" style="stroke-width:${w}"/></g>`;
  }
  // Rótulos con el mismo tamaño en pantalla, colocados donde no pisan puntos ni se salen del mapa
  const TAM = {z: 13, vec: 11, mar: 13, ciudad: 12.5};
  const obst = gruposMapa.map((g, i) => [centros[i][0], centros[i][1], (g.length > 1 ? radioGrupo(g.length) * ms : rPx * 1.85) / k]);
  const puestos = [];
  $$(".m-rot text").forEach(t => {
    const c = t.getAttribute("class"), fs = (TAM[c] || 12) * ms / k;
    t.style.fontSize = fs + "px";
    if (c === "z") t.style.strokeWidth = 3 / k + "px";
    if (c !== "z" && c !== "ciudad") return;
    if (!t.dataset.x){ t.dataset.x = t.getAttribute("x"); t.dataset.y = t.getAttribute("y"); }
    const x0 = +t.dataset.x, y0 = +t.dataset.y, w = t.textContent.length * fs * .56, h = fs * 1.1;
    const izq = c === "ciudad";                       // «Almería» se escribe a la derecha de su punto
    let mejor = [x0, y0], pm = 1e9;
    for (const [dx, dy] of [[0, 0], [0, -22], [0, 22], [-38, 0], [38, 0], [-34, -20], [34, -20], [-34, 20], [34, 20], [0, -42], [0, 42], [-60, 0], [60, 0], [-50, -40], [50, -40], [-50, 40], [50, 40], [0, -62], [0, 62], [-80, 0], [80, 0], [-70, -28], [70, -28], [-70, 28], [70, 28]]){
      const cx = x0 + dx / k, cy = y0 + dy / k;
      const L = izq ? cx : cx - w / 2, Rr = L + w, T = cy - h * .8, B = cy + h * .25;
      let n = obst.filter(([ox, oy, orr]) => ox + orr > L && ox - orr < Rr && oy + orr > T && oy - orr < B).length * 10;
      if (L < VB[0] + 6 / k || Rr > VB[0] + VB[2] - 54 / k || T < VB[1] + 4 / k || B > VB[1] + VB[3] - 4 / k) n += 25;   // fuera, o bajo los botones
      n += Math.hypot(dx, dy) / 18;
      n += puestos.filter(([a, b, c, d]) => a < Rr && c > L && b < B && d > T).length * 15;   // ni encima de otro rótulo
      if (n < pm){ pm = n; mejor = [cx, cy]; }
    }
    t.setAttribute("x", mejor[0].toFixed(1)); t.setAttribute("y", mejor[1].toFixed(1));
    { const L = izq ? mejor[0] : mejor[0] - w / 2; puestos.push([L, mejor[1] - h * .8, L + w, mejor[1] + h * .25]); }
  });
  $("#m-puntos").innerHTML = dib.join("") + (nombres ? sueltos.filter(dentro).map(p => `<text class="m-t" x="${p.x + r * 1.3}" y="${p.y + 4.5 / k}" font-size="${12.5 * ms / k}" stroke-width="${3.5 / k}" aria-hidden="true">${esc(p.corto)}</text>`).join("") : "");
  pintarYo();
  // lista de las que se ven
  const vis = L.filter(dentro).sort((a, b) => ordenAZ(a.nombre, b.nombre));
  $("#mapa-n").textContent = `Rutas que se ven en el mapa (${vis.length})`;
  const lista = $("#mapa-lista"); if (lista && lista.closest("details").open) lista.innerHTML = vis.map(p => tarjeta(p, "#mapa")).join("");
}
function pintarYo(){
  if (LM) return pintarYoReal();
  const g = $("#m-yo"); if (!g) return;
  if (!POS){ g.innerHTML = ""; return; }
  const [x, y] = proy(POS.lat, POS.lng), k = escalaPx();
  g.innerHTML = `<circle class="yo1" cx="${x}" cy="${y}" r="${12 / k}" style="stroke-width:${2.5 / k}"/><circle class="yo2" cx="${x}" cy="${y}" r="${5 / k}"/>`;
}
function pintarSel(){
  const c = $("#mapa-sel"); if (!c) return;
  const r = SEL && RID[SEL];
  c.innerHTML = r ? `<ul class="tarjetas">${tarjeta(r, "#mapa")}</ul><button type="button" class="sel-x" id="sel-x" aria-label="Cerrar la ruta elegida">${ico("cerrar")}</button>` : "";
  c.classList.toggle("con", !!r);
  const x = $("#sel-x"); if (x) x.onclick = () => { SEL = null; pintarSel(); puntosMapa(); };
}
function gestosMapa(){
  const svg = $("#mapa-svg");
  const pts = new Map(); let mov = 0, pinch = null;
  const aSvg = (cx, cy) => { const b = svg.getBoundingClientRect(); return [VB[0] + (cx - b.left) / b.width * VB[2], VB[1] + (cy - b.top) / b.height * VB[3]]; };
  function limitar(){
    const minW = MAPA.W / 10; VB[2] = Math.min(MAPA.W, Math.max(minW, VB[2])); VB[3] = VB[2] * MAPA.H / MAPA.W;
    VB[0] = Math.min(MAPA.W - VB[2], Math.max(0, VB[0])); VB[1] = Math.min(MAPA.H - VB[3], Math.max(0, VB[1]));
    store.set("senderos-vb", VB); puntosMapa();
  }
  function zoom(f, cx, cy){ const [x, y] = cx == null ? [VB[0] + VB[2] / 2, VB[1] + VB[3] / 2] : aSvg(cx, cy);
    const nw = VB[2] / f; VB = [x - (x - VB[0]) / f, y - (y - VB[1]) / f, nw, nw * MAPA.H / MAPA.W]; limitar(); }
  function acercarA(L){ VB = encuadre(L); limitar(); }
  $$(".chips [data-ver]").forEach(b => b.onclick = () => { VER_MAPA = b.dataset.ver; store.set("senderos-ver-mapa", VER_MAPA);
    $$(".chips [data-ver]").forEach(x => x.setAttribute("aria-pressed", x === b));
    if (SEL && !rutasMapa().some(r => r.id === SEL)){ SEL = null; pintarSel(); }
    if (VER_MAPA === "filtros") acercarA(rutasMapa()); else puntosMapa(); });
  $("#z-mas").onclick = () => zoom(1.6); $("#z-menos").onclick = () => zoom(1 / 1.6); $("#z-todo").onclick = () => { VB = [0, 0, MAPA.W, MAPA.H]; limitar(); };
  $("#z-yo").onclick = async () => {
    const msg = $("#mapa-msg"); msg.textContent = "Buscando dónde estás…";
    try {
      await pedirPosicion();
      const [x, y] = proy(POS.lat, POS.lng);
      if (x < 0 || y < 0 || x > MAPA.W || y > MAPA.H){ msg.textContent = "Estás fuera de la provincia de Almería."; puntosMapa(); return; }
      const w = MAPA.W / 3.5; VB = [x - w / 2, y - w * MAPA.H / MAPA.W / 2, w, w * MAPA.H / MAPA.W]; limitar();
      const cerca = CON_PUNTO.map(r => [r, aMiKm(r)]).sort((a, b) => a[1] - b[1])[0];
      msg.textContent = cerca ? `La ruta más cercana es ${cerca[0].nombre}, a ${nf(cerca[1], cerca[1] < 10 ? 1 : 0)} km en línea recta.` : "";
    } catch(e){ msg.textContent = e.message; }
  };
  $(".lista-mapa").addEventListener("toggle", puntosMapa);
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); mov = 0;
    if (pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), vb: VB.slice(), c: aSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)}; } });
  svg.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2 && pinch){
      const [a, b] = [...pts.values()], f = Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, nw = pinch.vb[2] / f;
      VB = [pinch.c[0] - (pinch.c[0] - pinch.vb[0]) / f, pinch.c[1] - (pinch.c[1] - pinch.vb[1]) / f, nw, nw * MAPA.H / MAPA.W]; mov = 99; limitar(); return;
    }
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; mov += Math.abs(dx) + Math.abs(dy);
    if (mov > 8){ const k = escalaPx(); VB[0] -= dx / k; VB[1] -= dy / k; limitar(); }
  });
  const fin = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (e.type === "pointerup" && mov <= 8 && pts.size === 0){
      const [x, y] = aSvg(e.clientX, e.clientY), k = escalaPx(), rad = 26 * escalaPunto() / k;
      const cerca = rutasMapa().map(p => [p, Math.hypot(p.x - x, p.y - y)]).filter(([, d]) => d < rad).sort((a, b) => a[1] - b[1]).map(([p]) => p);
      // un círculo con número se toca donde se ve (puede estar algo apartado de sus rutas)
      const iG = gruposMapa.findIndex((g, i) => g.length > 1 && Math.hypot(centrosMapa[i][0] - x, centrosMapa[i][1] - y) < radioGrupo(g.length) * escalaPunto() / k + 4 / k);
      const marcadaToque = cerca.find(p => hecha(p) || quiero(p));
      if (iG >= 0 && !marcadaToque && VB[2] > MAPA.W / 10 * 1.05){ acercarA(gruposMapa[iG]); return; }
      const grupo = cerca.length ? gruposMapa.find(g => g.length > 1 && g.includes(cerca[0])) : null;
      if (grupo && VB[2] > MAPA.W / 10 * 1.05) acercarA(grupo);
      else if (cerca.length === 1 || (cerca.length && grupo == null)){ SEL = cerca[0].id; puntosMapa(); pintarSel(); }
      else if (!cerca.length && SEL){ SEL = null; puntosMapa(); pintarSel(); }
      else if (cerca.length > 1) elegirCerca(cerca.slice(0, 8));
    }
  };
  svg.addEventListener("pointerup", fin); svg.addEventListener("pointercancel", fin);
  svg.addEventListener("wheel", e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, {passive: false});
}
addEventListener("resize", () => { if (ruta() !== "#mapa") return; if (LM) LM.invalidateSize(); else puntosMapa(); });
// Si se va la conexión con el mapa del IGN abierto, se pasa al dibujo
addEventListener("offline", () => { if (LM && ruta() === "#mapa"){ FALLO_REAL = "Sin conexión: se ve el dibujo de la provincia."; pintarMapa($("#main")); } });
function elegirCerca(L){
  ventana(`<h2>¿Cuál de estas?</h2><p class="sub">Ahí salen varias rutas desde casi el mismo sitio.</p>
    <ul class="tarjetas" data-cierra-al-ir>${L.map(r => tarjeta(r, "#mapa")).join("")}</ul>`, "Rutas cercanas");
}

/* ---------- Mapa real: topográfico y satélite del IGN, con Leaflet ---------- */
const IGN = (servicio, capa) => `https://www.ign.es/wmts/${servicio}?service=WMTS&request=GetTile&version=1.0.0&format=image/jpeg&layer=${capa}&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}`;
const ALM = [[36.62, -3.20], [38.12, -1.58]];   // la provincia, con un poco de margen
let capaPuntos = null, capaMarcadas = null, marcaYo = null, marcadores = {};
function iconoRuta(r){
  const ms = escalaPunto(), sel = SEL === r.id ? " sel" : "", t = Math.round(44 * ms);
  let dib;
  if (hecha(r)) dib = `<svg viewBox="0 0 24 24" class="l-h"><circle cx="12" cy="12" r="10.5"/><path d="m7 12.3 3.3 3.3 6.6-7"/></svg>`;
  else if (quiero(r)) dib = `<svg viewBox="0 0 24 24" class="l-q"><path d="m12 1.8 2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 16.7l-6 3.4 1.4-6.7-5-4.6 6.7-.8z"/></svg>`;
  else dib = `<svg viewBox="0 0 24 24" class="l-ph"><circle cx="12" cy="12" r="7.5"/></svg>`;
  return L.divIcon({className: "l-p" + sel, iconSize: [t, t], html: `${dib}<span class="l-nom" aria-hidden="true">${esc(r.corto)}</span>`});
}
function iconoGrupo(c){
  const n = c.getChildCount(), t = Math.round((34 + Math.min(n, 20) * .8) * escalaPunto());
  return L.divIcon({className: "l-g", iconSize: [Math.max(44, t), Math.max(44, t)], html: `<span style="width:${t}px;height:${t}px">${n}</span>`});
}
function mapaReal(){
  const el = $("#mapa-l");
  // Límites amplios y sin «viscosidad»: con unos justos, en el iPad (pantalla ancha) el mapa alejado no se dejaba arrastrar.
  // zoomSnap .25: al pellizcar se queda donde lo dejas, sin saltar al zoom entero más cercano.
  LM = L.map(el, {zoomControl: false, minZoom: 8, maxZoom: 17, maxBounds: [[34.6, -6.6], [40.4, 1.8]], zoomSnap: .25, zoomDelta: 1, wheelPxPerZoomLevel: 90, bounceAtZoomLimits: false, tapTolerance: 12});
  if (window.ResizeObserver) new ResizeObserver(() => LM && LM.invalidateSize({pan: false})).observe(el);   // al girar el iPad
  LM.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  const op = {maxZoom: 17, maxNativeZoom: 17, crossOrigin: false, attribution: CAPA === "sat" ? '© <a href="https://www.ign.es">IGN</a> (PNOA)' : '© <a href="https://www.ign.es">Instituto Geográfico Nacional</a>'};
  const capa = L.tileLayer(CAPA === "sat" ? IGN("pnoa-ma", "OI.OrthoimageCoverage") : IGN("mapa-raster", "MTN"), op).addTo(LM);
  // Si no llega ninguna imagen del IGN, se vuelve al dibujo (sin conexión o el IGN no responde)
  let bien = 0, mal = 0;
  capa.on("tileload", () => { bien++; });
  capa.on("tileerror", () => { if (++mal >= 6 && !bien && LM){ FALLO_REAL = "No llega el mapa del IGN (¿sin conexión?): se ve el dibujo de la provincia."; pintarMapa($("#main")); } });
  // Vista: la que pide la ficha o Rutas, la última que se vio o toda la provincia
  const vista = store.get("senderos-vista", null);
  if (ENFOQUE && ENFOQUE.r) LM.setView([ENFOQUE.r.lat, ENFOQUE.r.lng], 13);
  else if (ENFOQUE && ENFOQUE.lista && rutasMapa().length) LM.fitBounds(rutasMapa().map(r => [r.lat, r.lng]), {padding: [30, 30], maxZoom: 13});
  else if (vista) LM.setView([vista[0], vista[1]], vista[2]);
  else LM.fitBounds(ALM);
  if (ENFOQUE && ENFOQUE.r) LM.panBy([0, el.clientHeight * .2], {animate: false});   // la ruta arriba: abajo va su tarjeta
  capaPuntos = L.markerClusterGroup({showCoverageOnHover: false, maxClusterRadius: 46, disableClusteringAtZoom: 14, spiderfyOnMaxZoom: true, iconCreateFunction: iconoGrupo, chunkedLoading: true});
  capaMarcadas = L.layerGroup();
  LM.addLayer(capaPuntos); LM.addLayer(capaMarcadas);
  LM.on("moveend zoomend", () => {
    const c = LM.getCenter(); store.set("senderos-vista", [+c.lat.toFixed(5), +c.lng.toFixed(5), LM.getZoom()]);
    el.classList.toggle("con-nombres", LM.getZoom() >= 13); listaReal();
  });
  LM.on("click", () => { if (SEL){ SEL = null; pintarSel(); refrescarIconos(); } });
  // Nombres para el lector de pantalla en los círculos con número (los crea el complemento)
  new MutationObserver(() => $$(".l-g:not([aria-label])", el).forEach(g => g.setAttribute("aria-label", `${g.textContent} rutas juntas: acercar`))).observe(el, {childList: true, subtree: true});
  puntosReal(); gestosReal(); pintarYo();
  el.classList.toggle("con-nombres", LM.getZoom() >= 13);
}
function puntosReal(){
  capaPuntos.clearLayers(); capaMarcadas.clearLayers(); marcadores = {};
  const L0 = rutasMapa();
  const sueltas = [];
  for (const r of L0){
    const mk = L.marker([r.lat, r.lng], {icon: iconoRuta(r), keyboard: true, title: r.nombre, riseOnHover: true, zIndexOffset: hecha(r) || quiero(r) ? 1000 : 0});
    mk.on("click", e => { L.DomEvent.stopPropagation(e); SEL = r.id; pintarSel(); refrescarIconos();
      const p = LM.latLngToContainerPoint(mk.getLatLng()), h = $("#mapa-l").clientHeight;
      if (p.y > h * .55) LM.panBy([0, p.y - h * .35]); });
    mk.on("add", () => { const e = mk.getElement(); if (e) e.setAttribute("aria-label", `${r.nombre}${hecha(r) ? ", hecha" : quiero(r) ? ", la quiero hacer" : ""}`); });
    marcadores[r.id] = mk;
    if (hecha(r) || quiero(r)) capaMarcadas.addLayer(mk); else sueltas.push(mk);   // las ✓ y ★ no se agrupan nunca
  }
  capaPuntos.addLayers(sueltas);
  listaReal();
}
function refrescarIconos(){ for (const [id, mk] of Object.entries(marcadores)) if (RID[id]) mk.setIcon(iconoRuta(RID[id])); }
function listaReal(){
  if (!LM || !$("#mapa-n")) return;
  const b = LM.getBounds(), vis = rutasMapa().filter(r => b.contains([r.lat, r.lng])).sort((a, c) => ordenAZ(a.nombre, c.nombre));
  $("#mapa-n").textContent = `Rutas que se ven en el mapa (${vis.length})`;
  const lista = $("#mapa-lista"); if (lista && lista.closest("details").open) lista.innerHTML = vis.map(p => tarjeta(p, "#mapa")).join("");
}
function pintarYoReal(){
  if (marcaYo){ marcaYo.remove(); marcaYo = null; }
  if (POS) marcaYo = L.marker([POS.lat, POS.lng], {interactive: false, keyboard: false, zIndexOffset: 2000,
    icon: L.divIcon({className: "l-yo", iconSize: [26, 26], html: '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="10"/><circle cx="13" cy="13" r="4.5"/></svg>'})}).addTo(LM);
}
function gestosReal(){
  $$(".chips [data-ver]").forEach(b => b.onclick = () => { VER_MAPA = b.dataset.ver; store.set("senderos-ver-mapa", VER_MAPA);
    $$(".chips [data-ver]").forEach(x => x.setAttribute("aria-pressed", x === b));
    if (SEL && !rutasMapa().some(r => r.id === SEL)){ SEL = null; pintarSel(); }
    puntosReal();
    if (VER_MAPA === "filtros" && rutasMapa().length) LM.fitBounds(rutasMapa().map(r => [r.lat, r.lng]), {padding: [30, 30], maxZoom: 13}); });
  $("#z-mas").onclick = () => LM.zoomIn(); $("#z-menos").onclick = () => LM.zoomOut(); $("#z-todo").onclick = () => LM.fitBounds(ALM);
  $("#z-yo").onclick = async () => {
    const msg = $("#mapa-msg"); msg.textContent = "Buscando dónde estás…";
    try {
      await pedirPosicion(); pintarYoReal();
      if (!L.latLngBounds(ALM).contains([POS.lat, POS.lng])){ msg.textContent = "Estás fuera de la provincia de Almería."; return; }
      LM.setView([POS.lat, POS.lng], 12);
      const cerca = CON_PUNTO.map(r => [r, aMiKm(r)]).sort((a, b) => a[1] - b[1])[0];
      msg.textContent = cerca ? `La ruta más cercana es ${cerca[0].nombre}, a ${nf(cerca[1], cerca[1] < 10 ? 1 : 0)} km en línea recta.` : "";
    } catch(e){ msg.textContent = e.message; }
  };
  $(".lista-mapa").addEventListener("toggle", listaReal);
}

/* ---------- Ficha de una ruta ---------- */
function pintarFicha(m, r){
  const f = fotoUrl(r, 960), d = aMiKm(r);
  const cifra = (i, t, v, nota) => v ? `<div class="cifra">${ico(i)}<span class="cf-t">${t}</span><b>${v}</b>${nota ? `<span class="cf-n">${esc(nota)}</span>` : ""}</div>` : "";
  const fila = (i, t, v, nota) => v ? `<div class="dato">${ico(i)}<span><span class="dt-t">${t}</span><b>${v}</b>${nota ? `<span class="dt-n">${esc(nota)}</span>` : ""}</span></div>` : "";
  const enlace = (u, i, t, sub) => u ? `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</a>` : "";
  const boton = (id, i, t, sub) => `<button type="button" class="enl" id="${id}">${ico(i)}<span><b>${t}</b>${sub ? `<span>${sub}</span>` : ""}</span>${ico("sigue", "fl")}</button>`;
  const h = S.h[r.id];
  m.innerHTML = `<article class="pantalla ficha">
    <h1>${esc(r.corto)}</h1>
    <p class="sub">${baliza(r)}${esc([r.zona, ...(r.comarcas || []).filter(c => !normal(c).includes(normal(r.zona)) && !normal(r.zona).includes(normal(c)))].join(" · "))}${r.poblacion ? " · " + esc(r.poblacion) : ""}</p>
    ${f ? `<figure class="foto-ficha"><img src="${f}" alt="" width="960" height="${Math.round(960 / (r.fa || 1.5))}" decoding="async" onerror="this.parentNode.remove()"><figcaption>Foto: Senderos de Almería (CC BY 4.0)</figcaption></figure>` : ""}
    <div class="barra-ruta" role="group" aria-label="Acciones de la ruta">
      ${r.lat != null ? `<button type="button" id="f-llegar" class="prin">${ico("coche")}<span>Cómo llegar</span></button>` : ""}
      ${r.wikiloc ? `<a href="${esc(r.wikiloc)}" target="_blank" rel="noopener">${ico("track")}<span>Track</span></a>` : ""}
      ${r.lat != null ? `<button type="button" id="f-enmapa">${ico("mapa")}<span>En el mapa</span></button>` : ""}
      <button type="button" id="f-off" aria-pressed="${sinConexion(r)}"${sinConexion(r) ? ' class="on"' : ""}>${ico("nube")}<span>${sinConexion(r) ? "Guardada" : "Sin conexión"}</span></button>
    </div>
    <p class="ayuda" id="f-off-msg" aria-live="polite">${sinConexion(r) ? `Guardada para usarla sin conexión: descripción, foto, mapa${r.tr ? ", perfil y recorrido (con «¿Dónde estoy en la ruta?»)" : " y perfil"}.` : ""}</p>
    <div class="marcar">
      <button type="button" class="btn ${h ? "btn-1" : "btn-2"}" id="f-hecha" aria-pressed="${!!h}">${ico("check")}<span>${h ? "Hecha" : "La he hecho"}</span></button>
      <button type="button" class="btn ${quiero(r) ? "btn-1" : "btn-2"}" id="f-quiero" aria-pressed="${quiero(r)}">${ico("estrella")}<span>${quiero(r) ? "En mi lista" : "Quiero hacerla"}</span></button>
    </div>
    ${h ? `<div class="mi-nota"><p><b>${h.f ? "La hiciste el " + esc(fechaTexto(h.f)) : "La has hecho"}</b>${h.con ? " con " + esc(h.con) : ""}.</p>${h.nota ? `<p class="nota">${esc(h.nota)}</p>` : ""}<button type="button" class="btn btn-3" id="f-editar">${ico("lapiz")}Cambiar la fecha o la nota</button></div>` : ""}
    <div class="etis">${etiquetas(r).map(([i, t]) => `<span class="eti eti-t">${ico(i)}${t}</span>`).join("")}</div>
    <h2 class="seccion">Ficha</h2>
    <div class="cifras-ruta">
      ${cifra("regla", "Distancia", km(r), r.distanciaTxt && !/^[\d.,]+\s*km$/i.test(r.distanciaTxt) ? r.distanciaTxt : "")}
      ${cifra("subida", "Desnivel", desn(r) ? "↑ " + desn(r) : "", r.desnivelTxt && r.desnivelTxt.length > 12 ? r.desnivelTxt : "")}
      ${cifra("reloj", "Duración", horas(r.horas), r.duracionTxt && /ida|vuelta|parada|sin contar/i.test(r.duracionTxt) ? r.duracionTxt : "")}
      ${r.dificultadTxt || r.nivel ? `<div class="cifra cifra-txt">${nivelSvg(r.nivel) || ico("perfil")}<span class="cf-t">Dificultad</span><b>${esc(r.dificultadTxt || NIVELES[r.nivel])}</b>${r.dificultadNota ? `<span class="cf-n">${esc(r.dificultadNota)}</span>` : ""}</div>` : ""}
    </div>
    ${r.camino || r.poblacion || r.ign ? `<dl class="datos-txt">${r.camino ? `<div><dt>Tipo de camino</dt><dd>${esc(r.camino)}</dd></div>` : ""}${r.poblacion ? `<div><dt>Población más cercana</dt><dd>${esc(r.poblacion)}</dd></div>` : ""}${r.ign ? `<div><dt>Mapa IGN</dt><dd>${esc(r.ign)}</dd></div>` : ""}</dl>` : ""}
    ${r.tr ? `<h2 class="seccion">El recorrido</h2><div class="recorrido" id="f-rec"><p class="ayuda">Cargando el recorrido…</p></div>` : ""}
    <h2 class="seccion">Para preparar la ruta</h2>
    <div class="enlaces">
      ${r.mapa ? boton("f-mapa", "mapa", "Mapa de la ruta", sinConexion(r) ? "Guardado para verlo sin conexión" : "") : ""}
      ${r.perfil ? boton("f-perfil", "perfil", "Perfil de la ruta", "Las subidas y bajadas") : ""}
      ${enlace(r.aemet, "tiempo", "El tiempo (AEMET)", "Previsión en el pueblo más cercano")}
      ${enlace(r.album, "fotos", "Álbum de fotos", "")}
    </div>
    ${r.resumen ? `<div id="f-resumen"><h2 class="seccion">En pocas palabras</h2>${r.resumen.split("\n").map(p => `<p>${esc(p)}</p>`).join("")}</div>` : ""}
    <h2 class="seccion">Descripción</h2>
    <nav class="indice" id="f-indice" aria-label="Apartados de la descripción" hidden></nav>
    <div class="texto" id="f-texto"><p class="ayuda">Cargando la descripción…</p></div>
    <button type="button" class="btn btn-2 btn-ancho" id="f-leer" aria-controls="f-texto" aria-expanded="false" hidden>${ico("abajo")}Leer la descripción entera</button>
    <div class="aviso-monte"><p><b>Antes de salir:</b> mira la previsión, lleva agua, el track en el móvil y el mapa, y avisa de tu ruta. Los senderos cambian: un camino puede estar cortado o mal señalizado. Esta información es orientativa.</p></div>
    <p class="credito">Texto, fotos, mapa y perfil: <a href="${esc(r.web)}" target="_blank" rel="noopener">Senderos de Almería</a> (senderosdealmeria.es), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>. En la app se ha quitado el diseño de la web y se han ordenado los datos de la ficha.${r.fecha ? ` Publicada el ${esc(fechaTexto(r.fecha))}` : ""}${r.mod && r.fecha && r.mod > r.fecha ? `; actualizada el ${esc(fechaTexto(r.mod))}` : ""}.</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(r.web)}" target="_blank" rel="noopener">${ico("web")}Ver en senderosdealmeria.es</a>${navigator.share ? `<button type="button" class="btn btn-2" id="f-compartir">${ico("compartir")}Compartir</button>` : ""}</div>
  </article>`;
  $("#f-hecha").onclick = () => hecha(r) ? quitarHecha(r) : marcarHecha(r);
  const ed = $("#f-editar"); if (ed) ed.onclick = () => marcarHecha(r);
  $("#f-quiero").onclick = () => { if (quiero(r)) delete S.q[r.id]; else S.q[r.id] = 1; guardar(); pintarFicha(m, r); $("#f-quiero").focus(); aviso(quiero(r) ? "☆ Añadida a las que quieres hacer." : "Quitada de las que quieres hacer."); };
  $("#f-off").onclick = () => sinConexion(r) ? quitarSinConexion(r) : guardarSinConexion(r);
  const ll = $("#f-llegar"); if (ll) ll.onclick = () => comoLlegar(r);
  const em = $("#f-enmapa"); if (em) em.onclick = () => verEnMapa(r);
  const mp = $("#f-mapa"); if (mp) mp.onclick = () => verImagen(r.mapa, "Mapa de " + r.nombre);
  const pf = $("#f-perfil"); if (pf) pf.onclick = () => verImagen(r.perfil, "Perfil de " + r.nombre);
  const cp = $("#f-compartir"); if (cp) cp.onclick = () => navigator.share({title: r.nombre, text: `${r.nombre} (${r.zona}) · ${[km(r), horas(r.horas)].filter(Boolean).join(" · ")}`, url: r.web}).catch(() => {});
  cargarTexto(r);
  if (r.tr) cargarRecorrido(r); else REC = null;
}
// Palabras de 4 letras o más del resumen que aparecen en el primer tramo de la descripción
function resumenRepetido(res, texto){
  const pal = t => new Set(normal(t).replace(/[^a-zñ ]/g, " ").split(/\s+/).filter(w => w.length > 3));
  const A = pal(res || ""), B = pal(String(texto).slice(0, Math.max(1500, (res || "").length * 3)));
  if (A.size < 8) return false;
  let n = 0; A.forEach(w => B.has(w) && n++);
  return n / A.size >= 0.75;
}
async function cargarTexto(r){
  const c = $("#f-texto");
  try {
    const res = await fetch(`textos/${r.id}.html`);
    if (!res.ok) throw new Error(res.status);
    const html = await res.text();
    if (!$("#f-texto") || ruta() !== "#r/" + r.id) return;
    c.innerHTML = html;
    // Por si acaso: solo enlaces web, que se abren fuera; las fotos que no cargan (sin conexión) se quitan
    $$("a", c).forEach(a => { if (!/^https?:\/\//.test(a.getAttribute("href") || "")) a.removeAttribute("href"); else { a.target = "_blank"; a.rel = "noopener"; } });
    const desplegar = () => { const t = $("#f-texto"), b = $("#f-leer"); if (t) t.classList.remove("plegado"); if (b){ b.hidden = true; b.setAttribute("aria-expanded", "true"); } };
    $$("img", c).forEach(i => { i.alt = i.alt || ""; i.onerror = () => { const fig = i.closest("figure"), a = i.closest("a"); if (a && !a.textContent.trim()) a.hidden = true; (fig || i).classList.add("sin-img"); }; });   // sin conexión, un enlace que solo llevaba la foto se queda sin nombre: se esconde
    // Si «En pocas palabras» ya está dicho casi igual al principio de la descripción, no se repite
    const rs = $("#f-resumen"); if (rs && resumenRepetido(r.resumen, c.textContent)) rs.remove();
    const prim = c.querySelector("h2, h3, h4"); if (prim && /^descripci[oó]n/i.test(prim.textContent.trim()) && prim === c.firstElementChild) prim.remove();   // ya está el título «Descripción»
    $$("h2, h3, h4", c).forEach(h => { const n = document.createElement(h.tagName === "H2" ? "h3" : "h4"); n.innerHTML = h.innerHTML; h.replaceWith(n); });
    // Índice de apartados (si hay al menos tres), para saltar a «Punto de partida», «Tramo final»…
    const tit = $$("h3, h4", c).filter(h => h.textContent.trim().length > 1);
    const ind = $("#f-indice");
    if (ind && tit.length >= 3){
      tit.forEach((h, i) => { h.id = "ap-" + i; h.tabIndex = -1; });
      ind.innerHTML = `<p class="ind-t">En esta descripción</p><div class="chips chips-ind">${tit.map((h, i) => `<button type="button" data-ap="${i}">${esc(h.textContent.trim().replace(/^descripci[oó]n de la ruta\s*/i, "").slice(0, 60))}</button>`).join("")}</div>`;
      ind.hidden = false;
      $$("[data-ap]", ind).forEach(b => b.onclick = () => { desplegar(); const h = $("#ap-" + b.dataset.ap); h.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"}); h.focus({preventScroll: true}); });
    }
    // Descripción larga: se enseña el principio y un botón para leerla entera (la ficha medía hasta 15.000 px en el móvil)
    const leer = $("#f-leer");
    if (leer && c.scrollHeight > 900){
      c.classList.add("plegado"); leer.hidden = false;
      leer.onclick = () => { desplegar(); const p = c.querySelector("p, h3, h4"); if (p){ p.tabIndex = -1; p.focus({preventScroll: true}); } };
      c.addEventListener("focusin", desplegar);   // con el teclado, un enlace de la parte tapada abre el texto
    }
  } catch(e){
    c.innerHTML = `<p>No se ha podido cargar la descripción${navigator.onLine === false ? " porque no hay conexión" : ""}. ${sinConexion(r) ? "" : "Guarda la ruta para usarla sin conexión la próxima vez."}</p><p><a href="${esc(r.web)}" target="_blank" rel="noopener">Leerla en senderosdealmeria.es</a></p>`;
  }
}
function comoLlegar(r){
  const d = aMiKm(r);
  const a = (u, t) => `<a class="enl" href="${esc(u)}" target="_blank" rel="noopener">${ico("coche")}<span><b>${t}</b></span>${ico("sigue", "fl")}</a>`;
  ventana(`<h2>Cómo llegar a la salida</h2><p class="sub">${esc(r.nombre)}${d != null ? ` · a ${nf(d, d < 10 ? 1 : 0)} km de ti en línea recta` : ""}</p>
    <div class="enlaces">${IOS ? a(urlApple(r), "Abrir en Mapas de Apple") + a(urlGoogle(r), "Abrir en Google Maps") : a(urlGoogle(r), "Abrir en Google Maps") + a(urlApple(r), "Abrir en Mapas de Apple")}</div>
    <p class="ayuda">El punto de salida es el del mapa de senderosdealmeria.es. En la descripción de la ruta se explica cómo llegar y dónde aparcar.</p>`, "Cómo llegar");
}
function verImagen(url, titulo){
  ventana(`<h2>${esc(titulo)}</h2><div class="visor"><img src="${esc(url)}" alt="${esc(titulo)}" onerror="this.parentNode.innerHTML='<p>No se puede ver ahora (¿sin conexión?). Guarda la ruta para usarla sin conexión.</p>'"></div>
    <p class="ayuda">Separa dos dedos sobre la imagen para verla más grande. Imagen de Senderos de Almería (CC BY 4.0).</p>
    <div class="acciones"><a class="btn btn-2" href="${esc(url)}" target="_blank" rel="noopener">Abrir la imagen aparte</a><button type="button" class="btn btn-1" data-cierra>Cerrar</button></div>`, titulo);
}

/* ---------- Hecha: fecha, con quién y nota ---------- */
function marcarHecha(r){
  const h = S.h[r.id] || {};
  ventana(`<h2>${h.t ? "Tu ruta" : "¡Bien hecho!"}</h2><p class="sub">${esc(r.nombre)}</p>
    <form id="f-h">
      <label class="campo"><span>¿Cuándo la hiciste?</span><input type="date" id="h-f" value="${esc(h.f || hoyISO())}" max="${hoyISO()}"></label>
      <label class="campo"><span>¿Con quién? (si quieres)</span><input id="h-con" maxlength="80" value="${esc(h.con || "")}" autocomplete="off"></label>
      <label class="campo"><span>Una nota para acordarte (si quieres)</span><textarea id="h-nota" rows="4" maxlength="2000">${esc(h.nota || "")}</textarea></label>
      <div class="acciones"><button type="submit" class="btn btn-1">${ico("check")}Guardar</button><button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>
    </form>`, "Ruta hecha");
  $("#f-h").onsubmit = e => {
    e.preventDefault();
    S.h[r.id] = {f: $("#h-f").value || "", con: $("#h-con").value.trim(), nota: $("#h-nota").value.trim(), t: h.t || Date.now()};
    delete S.q[r.id];
    guardar(); cerrarVentana(true); render(); aviso("✓ Apuntada en tus rutas hechas.");
  };
}
function quitarHecha(r){
  const antes = S.h[r.id], q = S.q[r.id];
  delete S.h[r.id]; guardar(); render();
  aviso("Ya no está marcada como hecha.", () => { S.h[r.id] = antes; if (q) S.q[r.id] = q; guardar(); render(); });
}

/* ---------- Guardar para sin conexión ---------- */
async function guardarSinConexion(r){
  const msg = $("#f-off-msg"), b = $("#f-off");
  if (!window.caches){ msg.textContent = "Este navegador no deja guardar para usar sin conexión."; return; }
  b.disabled = true; msg.textContent = "Guardando…";
  let mal = 0;
  try {
    const t = await caches.open("senderos-textos-1"), fo = await caches.open("senderos-fotos-1"), w = await caches.open("senderos-web-1");
    const tu = new URL(`textos/${r.id}.html`, location.href).href;
    const rt = await fetch(tu, {cache: "no-cache"}); if (rt.ok) await t.put(tu, rt); else mal++;
    if (r.tr){ const ju = new URL(`trazados/${r.id}.json`, location.href).href; const rj = await fetch(ju, {cache: "no-cache"}); if (rj.ok) await t.put(ju, rj); else mal++; }
    for (const wd of [480, 960]) if (r.f){ const u = new URL(fotoUrl(r, wd), location.href).href; const rf = await fetch(u); if (rf.ok) await fo.put(u, rf); else mal++; }
    for (const u of [r.mapa, r.perfil].filter(Boolean)){
      try { const ri = await fetch(u, {mode: "no-cors"}); if (ri.type === "opaque" || ri.ok) await w.put(u, ri); else mal++; } catch(e){ mal++; }
    }
    if (mal >= 3) throw new Error("sin red");
    S.off[r.id] = hoyISO(); guardar();
    protegerDatos();
    if (ruta() === "#r/" + r.id){ pintarFicha($("#main"), r); $("#f-off").focus(); }
    aviso(mal ? "Guardada, aunque alguna imagen no se ha podido bajar." : "✓ Guardada para usarla sin conexión.");
  } catch(e){
    b.disabled = false; msg.textContent = "No se ha podido guardar. ¿Hay conexión a internet?";
  }
}
async function quitarSinConexion(r){
  try {
    const w = await caches.open("senderos-web-1");
    for (const u of [r.mapa, r.perfil].filter(Boolean)) await w.delete(u);
    const fo = await caches.open("senderos-fotos-1"); if (r.f) await fo.delete(new URL(fotoUrl(r, 960), location.href).href);
  } catch(e){}
  delete S.off[r.id]; guardar();
  if (ruta() === "#r/" + r.id){ pintarFicha($("#main"), r); $("#f-off").focus(); }
  aviso("Ya no está guardada para sin conexión (la descripción se queda por si la vuelves a abrir).");
}

/* ---------- El recorrido: trazado, perfil y puntos de paso (rutas con track de Wikiloc pasado a la app) ---------- */
// trazados/<id>.json lo hace herramientas/trazado.js. Se guarda como los textos: se lee sin cobertura y el GPS funciona sin internet.
const TIPOS_PASO = {salida: "Salida y llegada", cumbre: "Cumbre", collado: "Collado", cruce: "Cruce", cortijo: "Cortijo", ruinas: "Ruinas", monumento: "Monumento", punto: "Punto de interés"};
let REC = null;           // {r, t, sel, yo}

async function cargarRecorrido(r){
  const c = $("#f-rec"); if (!c) return;
  try {
    const res = await fetch(`trazados/${r.id}.json`);
    if (!res.ok) throw new Error(res.status);
    const t = await res.json();
    if (!$("#f-rec") || ruta() !== "#r/" + r.id) return;
    REC = {r, t, sel: null, yo: null};
    pintarRecorrido();
  } catch(e){
    c.innerHTML = `<p class="ayuda">No se ha podido cargar el recorrido${navigator.onLine === false ? " porque no hay conexión" : ""}. ${sinConexion(r) ? "" : "Guarda la ruta para usarla sin conexión la próxima vez."}</p>`;
  }
}

// Forma de cada punto: nada depende solo del color
function marcaPaso(w, x, y, i, sel){
  const s = sel ? 1.5 : 1;
  if (w.t === "salida") return `<rect class="m-salida" x="${x - 6 * s}" y="${y - 6 * s}" width="${12 * s}" height="${12 * s}" rx="2"/>`;
  if (w.t === "cumbre") return `<path class="m-cumbre" d="M${x} ${y - 9 * s}L${x + 8 * s} ${y + 5 * s}H${x - 8 * s}Z"/>`;
  if (w.t === "cruce") return `<circle class="m-cruce" cx="${x}" cy="${y}" r="${3.6 * s}"/>`;
  return `<circle class="m-lugar" cx="${x}" cy="${y}" r="${5.2 * s}"/>`;
}

function pintarRecorrido(){
  const c = $("#f-rec"); if (!c || !REC) return;
  const {t, sel, yo} = REC, p = t.p;
  // Proyección local en metros y caja de 360 de ancho
  const lat0 = p.reduce((a, q) => a + q[0], 0) / p.length, k = Math.cos(lat0 * Math.PI / 180);
  const pr = (lat, lng) => [lng * 111320 * k, -lat * 110574];
  const xy = p.map(q => pr(q[0], q[1]));
  const xs = xy.map(q => q[0]), ys = xy.map(q => q[1]);
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const W = 360, M = 22, escP = Math.min((W - 2 * M) / (x1 - x0), (W * 1.15 - 2 * M) / (y1 - y0));
  const H = Math.round((y1 - y0) * escP + 2 * M), dx = (W - (x1 - x0) * escP) / 2;
  const P = (lat, lng) => { const [a, b] = pr(lat, lng); return [+(dx + (a - x0) * escP).toFixed(1), +(M + (b - y0) * escP).toFixed(1)]; };
  const linea = p.map(q => P(q[0], q[1]).join(",")).join(" ");
  // Flechas del sentido de la marcha, cada kilómetro
  let flechas = "";
  for (let km = 0.5; km < t.km - 0.2; km += 1){
    const i = p.findIndex(q => q[3] >= km); if (i < 1 || i >= p.length - 1) continue;
    const [ax, ay] = P(p[i - 1][0], p[i - 1][1]), [bx, by] = P(p[i + 1][0], p[i + 1][1]), [cx, cy] = P(p[i][0], p[i][1]);
    const ang = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
    flechas += `<path class="r-flecha" d="M-4 -4L3 0L-4 4" transform="translate(${cx} ${cy}) rotate(${ang.toFixed(0)})"/>`;
  }
  const marcas = t.w.map((w, i) => { if (w.t === "salida" && i) return ""; const [x, y] = P(w.lat, w.lng); return marcaPaso(w, x, y, i, false); }).join("");
  let destacado = "";
  if (sel != null){
    const w = t.w[sel], [x, y] = P(w.lat, w.lng);
    destacado = `<circle class="m-anillo" cx="${x}" cy="${y}" r="13"/>${marcaPaso(w, x, y, sel, true)}<text class="m-num" x="${x}" y="${y - 17}" text-anchor="middle">${sel + 1}</text>`;
  }
  let tu = "";
  if (yo && yo.dist < 2000){
    const [x, y] = P(yo.lat, yo.lng);
    if (x > -20 && x < W + 20 && y > -20 && y < H + 20) tu = `<circle class="m-tu-h" cx="${x}" cy="${y}" r="11"/><circle class="m-tu" cx="${x}" cy="${y}" r="6"/><text class="m-tu-t" x="${x + 13}" y="${y + 5}">Tú</text>`;
  }
  // Escala: 500 m o 1 km
  const esM = (t.km > 6 ? 1000 : 500), largo = esM * escP;
  const escala = `<g class="r-escala" transform="translate(${M - 8} ${H - 8})"><path d="M0 -5V0H${largo.toFixed(1)}V-5"/><text x="${(largo / 2).toFixed(1)}" y="-8" text-anchor="middle">${esM === 1000 ? "1 km" : "500 m"}</text></g>`;
  const norte = `<g class="r-norte" transform="translate(${W - 16} 18)"><path d="M0 -10L6 6L0 2L-6 6Z"/><text y="18" text-anchor="middle">N</text></g>`;
  const cumbre = t.w.find(w => w.t === "cumbre");
  const desc = `Plano del recorrido, ${t.circular ? "circular" : "de ida"}, de ${nf(t.km)} km${cumbre ? `, con la cumbre (${esc_(cumbre.n)}, ${nf(cumbre.e, 0)} m) marcada con un triángulo` : ""}. La salida es el cuadrado; los cruces, puntos pequeños; los lugares, círculos.`;

  // Perfil de altitud
  const PW = 360, PH = 150, pl = 36, pr2 = 8, pt = 12, pb = 26;
  const emin = 0, emax = Math.max(50, Math.ceil(t.max / 50) * 50);
  const PX = d => +(pl + d / t.km * (PW - pl - pr2)).toFixed(1), PY = e => +(pt + (1 - (e - emin) / (emax - emin)) * (PH - pt - pb)).toFixed(1);
  const lp = p.map(q => `${PX(q[3])},${PY(q[2])}`).join(" ");
  const area = `${PX(0)},${PY(emin)} ${lp} ${PX(t.km)},${PY(emin)}`;
  let ejes = "";
  for (let e = 0; e <= emax; e += emax > 400 ? 200 : emax > 150 ? 100 : 50) ejes += `<path class="p-guia" d="M${pl} ${PY(e)}H${PW - pr2}"/><text class="p-txt" x="${pl - 5}" y="${PY(e) + 4}" text-anchor="end">${nf(e, 0)}</text>`;
  const paso = t.km > 12 ? 4 : t.km > 6 ? 2 : 1;
  for (let d = 0; d <= t.km + 0.01; d += paso) ejes += `<text class="p-txt" x="${PX(d)}" y="${PH - 8}" text-anchor="middle">${d}${d ? "" : " km"}</text>`;
  let pSel = "";
  if (sel != null){ const w = t.w[sel]; pSel = `<path class="p-sel" d="M${PX(w.km)} ${pt}V${PH - pb}"/><circle class="p-punto" cx="${PX(w.km)}" cy="${PY(w.e)}" r="5"/>`; }
  if (yo && yo.dist < 300) pSel += `<path class="p-tu" d="M${PX(yo.km)} ${pt}V${PH - pb}"/><circle class="m-tu" cx="${PX(yo.km)}" cy="${PY(yo.e)}" r="5"/>`;
  const iMax = p.reduce((m, q, i) => q[2] > p[m][2] ? i : m, 0);
  const descP = `Perfil de altitud: sale a ${nf(p[0][2], 0)} m, sube hasta ${nf(t.max, 0)} m en el km ${nf(p[iMax][3])} y termina a ${nf(p[p.length - 1][2], 0)} m. ${REC.r.desnivel ? `Sube unos ${nf(REC.r.desnivel, 0)} m en total.` : ""}`;

  const s = sel != null ? t.w[sel] : null;
  c.innerHTML = `
    <figure class="rec-plano">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc_(desc)}"><polyline class="r-casco" points="${linea}"/><polyline class="r-linea" points="${linea}"/>${flechas}${marcas}${destacado}${tu}${escala}${norte}</svg>
      <figcaption class="leyenda"><span><svg viewBox="-8 -8 16 16" aria-hidden="true"><rect class="m-salida" x="-6" y="-6" width="12" height="12" rx="2"/></svg>Salida${t.circular ? " y llegada" : ""}</span><span><svg viewBox="-9 -10 18 17" aria-hidden="true"><path class="m-cumbre" d="M0 -9L8 5H-8Z"/></svg>Cumbre</span><span><svg viewBox="-8 -8 16 16" aria-hidden="true"><circle class="m-lugar" r="5.2"/></svg>Lugar</span><span><svg viewBox="-8 -8 16 16" aria-hidden="true"><circle class="m-cruce" r="3.6"/></svg>Cruce</span><span><svg viewBox="-8 -8 16 16" aria-hidden="true"><path class="r-flecha" d="M-4 -4L3 0L-4 4"/></svg>Sentido</span></figcaption>
    </figure>
    <p class="rec-sel" id="rec-sel" aria-live="polite">${s ? `<b>${sel + 1} · ${esc(s.n)}</b> · km ${nf(s.km)} · ${nf(s.e, 0)} m` : "Toca un punto de la lista para verlo en el plano y en el perfil."}</p>
    <figure class="rec-perfil"><svg viewBox="0 0 ${PW} ${PH}" role="img" aria-label="${esc_(descP)}">${ejes}<polygon class="p-area" points="${area}"/><polyline class="p-linea" points="${lp}"/>${pSel}<text class="p-txt" x="${pl}" y="${pt - 2}">m</text></svg>
      <figcaption class="ayuda">Altitud: de ${nf(t.min, 0)} a ${nf(t.max, 0)} m${REC.r.desnivel ? ` · sube unos ${nf(REC.r.desnivel, 0)} m en total` : ""}</figcaption></figure>
    <button type="button" class="btn btn-2 rec-yo" id="rec-yo">${ico("ubicacion")}¿Dónde estoy en la ruta?</button>
    <p class="rec-msg" id="rec-msg" aria-live="polite">${yo ? yo.txt : ""}</p>
    <h3 class="rec-t">Paso a paso</h3>
    <ol class="pasos">${t.w.map((w, i) => `<li><button type="button" data-paso="${i}" aria-pressed="${sel === i}"><span class="ps-n" aria-hidden="true">${i + 1}</span><span class="ps-tx"><b>${esc(w.n)}</b> <span>km ${nf(w.km)} · ${nf(w.e, 0)} m${w.t !== "cruce" && w.t !== "salida" ? " · " + TIPOS_PASO[w.t] : ""}</span></span></button></li>`).join("")}</ol>
    <p class="credito">Recorrido y puntos de paso: track de Senderos de Almería${t.fuente ? ` en <a href="${esc(t.fuente)}" target="_blank" rel="noopener">Wikiloc</a>` : ""}. Distancias y altitudes medidas sobre el track, orientativas.</p>`;
  $$("[data-paso]", c).forEach(b => b.onclick = () => {
    const i = +b.dataset.paso; REC.sel = REC.sel === i ? null : i; pintarRecorrido();
    const nb = $(`[data-paso="${i}"]`); if (nb) nb.focus({preventScroll: true});
    if (REC.sel != null){ const pl = $(".rec-plano"); if (pl && pl.getBoundingClientRect().bottom < 0) pl.scrollIntoView({block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }
  });
  $("#rec-yo").onclick = dondeEnRuta;
}
const esc_ = s => esc(s).replace(/\n/g, " ");

async function dondeEnRuta(){
  const msg = $("#rec-msg"), b = $("#rec-yo"); if (!REC) return;
  b.disabled = true; msg.textContent = "Buscando dónde estás…";
  try {
    const pos = await pedirPosicion();
    const {t} = REC, p = t.p;
    let mi = 0, md = Infinity;
    p.forEach((q, i) => { const d = distanciaKm(pos, {lat: q[0], lng: q[1]}); if (d < md){ md = d; mi = i; } });
    const dist = md * 1000, q = p[mi];
    let txt;
    if (dist > 300) txt = `Estás a ${dist < 1000 ? nf(Math.round(dist / 10) * 10, 0) + " m" : nf(md, md < 10 ? 1 : 0) + " km"} del recorrido. ${dist < 2000 ? "Te marco en el plano." : ""}`;
    else {
      const sig = t.w.find(w => w.km > q[3] + 0.02);
      txt = `Vas por el km ${nf(q[3])} de ${nf(t.km)}, a ${q[2] ? nf(q[2], 0) + " m de altitud" : "nivel del mar"}${dist > 40 ? ` (a unos ${nf(Math.round(dist / 10) * 10, 0)} m del camino)` : ""}.${sig ? ` Lo siguiente: ${t.w.indexOf(sig) + 1} · ${sig.n}, dentro de ${(sig.km - q[3]) < 1 ? nf(Math.round((sig.km - q[3]) * 100) * 10, 0) + " m" : nf(sig.km - q[3]) + " km"}.` : " Estás llegando al final."}`;
    }
    REC.yo = {lat: pos.lat, lng: pos.lng, dist, km: q[3], e: q[2], txt};
    pintarRecorrido();
    const nb = $("#rec-yo"); if (nb) nb.focus({preventScroll: true});
  } catch(e){
    b.disabled = false; msg.textContent = e.message;
  }
}

/* ---------- Mis rutas ---------- */
function pintarMis(m){
  const H = R.filter(hecha).sort((a, b) => (S.h[b.id].f || "").localeCompare(S.h[a.id].f || "") || S.h[b.id].t - S.h[a.id].t);
  const Q = R.filter(r => quiero(r) && !hecha(r));
  const O = R.filter(sinConexion);
  const suma = k => H.reduce((t, r) => t + (r[k] || 0), 0);
  const huerfanas = Object.keys(S.h).filter(id => !RID[id]).length;
  m.innerHTML = `<section class="pantalla"><h1>Mis rutas</h1>
    ${H.length ? `<div class="cifras">
      <div><b>${H.length}</b> <span>de ${R.length} rutas</span></div>
      <div><b>${nf(suma("km"), 0)}</b> <span>km andados</span></div>
      <div><b>${nf(suma("desnivel"), 0)}</b> <span>m de subida</span></div>
      <div><b>${nf(suma("horas"), 0)}</b> <span>horas de camino</span></div></div>
      <p class="ayuda">Las cifras salen de las fichas de las rutas, no de lo que hayas andado de verdad.</p>`
      : `<div class="vacio-grande">${ico("mochila")}<p><b>Aún no has marcado ninguna ruta.</b></p><p>En la ficha de cada ruta puedes marcar <b>«La he hecho»</b> (con la fecha y una nota) o <b>«La quiero hacer»</b>.</p><button type="button" class="btn btn-1" data-ir="#rutas">${ico("lista")}Ver las rutas</button></div>`}
    ${H.length ? `<h2 class="seccion">Por zonas</h2><ul class="zonas-prog">${ZONAS.map(z => { const t = R.filter(r => r.zona === z).length, n = H.filter(r => r.zona === z).length;
      return `<li><span class="zp-t"><b>${esc(z)}</b> <span>${n} de ${t}</span></span><span class="barra" aria-hidden="true"><i style="width:${Math.max(n ? 3 : 0, Math.round(n / t * 100))}%"></i></span></li>`; }).join("")}</ul>` : ""}
    ${Q.length ? `<h2 class="seccion">Las que quiero hacer (${Q.length})</h2><ul class="tarjetas">${Q.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${H.length ? `<h2 class="seccion">Hechas (${H.length})</h2><ul class="tarjetas">${H.map(r => { const h = S.h[r.id];
      return tarjeta(r, "#mis", `<span class="tj-f">${h.f ? esc(fechaTexto(h.f)) : "Sin fecha"}${h.con ? " · con " + esc(h.con) : ""}</span>`); }).join("")}</ul>` : ""}
    ${O.length ? `<h2 class="seccion">Guardadas para sin conexión (${O.length})</h2><ul class="tarjetas">${O.map(r => tarjeta(r, "#mis")).join("")}</ul>` : ""}
    ${huerfanas ? `<p class="ayuda">${huerfanas === 1 ? "Una ruta que marcaste ya no está" : huerfanas + " rutas que marcaste ya no están"} en senderosdealmeria.es. Tus notas se conservan en la copia.</p>` : ""}
    <div class="copia-caja"><h2>Tu copia</h2>
      <p class="ayuda">Lo que marcas se guarda solo en este móvil. Haz una copia de vez en cuando (por ejemplo, en Archivos de iCloud) por si cambias de móvil.</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="mis-copia">Guardar una copia</button><label class="btn btn-3" for="mis-recuperar">Recuperar una copia</label></div>
      <input type="file" id="mis-recuperar" accept="application/json,.json" class="sr-only"></div>
  </section>`;
  $("#mis-copia").onclick = guardarCopia;
  $("#mis-recuperar").onchange = e => recuperarCopia(e.target.files[0]);
}

/* ---------- Copia de lo guardado ---------- */
async function guardarCopia(){
  const nombre = `Senderos - copia ${hoyISO()}.json`;
  const file = new File([JSON.stringify({app: "senderos", version: VERSION, fecha: new Date().toISOString(), datos: S}, null, 1)], nombre, {type: "application/json"});
  try {
    if (navigator.canShare && navigator.canShare({files: [file]})){ await navigator.share({files: [file], title: "Copia de Senderos"}); }
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); }
    store.set("senderos-copia", Date.now()); aviso("✓ Copia guardada.");
  } catch(e){ if (e && e.name !== "AbortError") aviso("No se ha podido guardar la copia."); }
}
function limpiarDatos(d){
  const ob = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const txt = (x, max) => typeof x === "string" ? x.slice(0, max) : "";
  d = migrar(Object.assign({}, ob(d)));
  const r = {esq: ESQUEMA, h: {}, q: {}, off: {}};
  for (const [id, v] of Object.entries(ob(d.h))){
    if (!/^\d+$/.test(id) || !v || typeof v !== "object") continue;      // se conservan aunque la ruta ya no esté en la web
    r.h[id] = {f: typeof v.f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.f) ? v.f : "", con: txt(v.con, 80).trim(), nota: txt(v.nota, 2000).trim(), t: Number.isFinite(+v.t) && +v.t > 0 ? +v.t : Date.now()};
  }
  for (const id of Object.keys(ob(d.q))) if (/^\d+$/.test(id)) r.q[id] = 1;
  return r;
}
async function recuperarCopia(file){
  if (!file) return;
  try {
    const j = JSON.parse(await file.text());
    if (!j || j.app !== "senderos" || !j.datos) throw new Error("no es una copia de Senderos");
    const nuevo = limpiarDatos(j.datos), nH = Object.keys(nuevo.h).length, nQ = Object.keys(nuevo.q).length;
    ventana(`<h2>¿Recuperar esta copia?</h2><p>Es del ${esc(new Date(j.fecha).toLocaleDateString("es-ES"))} y tiene ${nH} ${nH === 1 ? "ruta hecha" : "rutas hechas"} y ${nQ} que querías hacer.</p>
      <p>Se juntará con lo que ya tienes en este móvil (si una ruta está en los dos sitios, se queda la nota de la copia).</p>
      <div class="acciones"><button type="button" class="btn btn-1" id="rc-si">Recuperar</button><button type="button" class="btn btn-3" data-cierra>Cancelar</button></div>`, "Recuperar copia");
    $("#rc-si").onclick = () => { Object.assign(S.h, nuevo.h); Object.assign(S.q, nuevo.q); for (const id of Object.keys(S.h)) delete S.q[id]; guardar(); cerrarVentana(true); render(); aviso("✓ Copia recuperada."); };
  } catch(e){ aviso("Ese archivo no es una copia de Senderos."); }
}

/* ---------- Ventanas y avisos ---------- */
let focoAntes = null;
function ventana(html, etiqueta){
  cerrarVentana(true);
  focoAntes = document.activeElement;
  const d = document.createElement("div"); d.className = "dlg"; d.id = "dlg";
  d.innerHTML = `<div class="dlg-c" role="dialog" aria-modal="true" aria-label="${esc(etiqueta || "Ventana")}"><button type="button" class="dlg-x" data-cierra aria-label="Cerrar">${ico("cerrar")}</button>${html}</div>`;
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cierra]") || e.target.closest("[data-ir]")) cerrarVentana(!!e.target.closest("[data-ir]")); });
  document.body.appendChild(d);
  document.body.style.overflow = "hidden";
  const c = $(".dlg-c", d), primero = c.querySelector("h2");
  if (primero){ primero.tabIndex = -1; primero.focus(); }
  let y0 = null;
  c.addEventListener("touchstart", e => { y0 = c.scrollTop <= 0 && !e.target.closest(".visor") ? e.touches[0].clientY : null; }, {passive: true});
  c.addEventListener("touchend", e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) cerrarVentana(); y0 = null; }, {passive: true});
  return d;
}
function cerrarVentana(sinFoco){
  const d = $("#dlg"); if (!d) return;
  d.remove(); document.body.style.overflow = "";
  if (!sinFoco && focoAntes && focoAntes.isConnected) focoAntes.focus();
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#dlg")) cerrarVentana();
  if (e.key === "Tab" && $("#dlg")){ const f = $$('#dlg button, #dlg a[href], #dlg input, #dlg select, #dlg textarea, #dlg [tabindex="0"]').filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); } }
});
let tAviso = null;
function aviso(t, deshacer){
  const a = $("#aviso-vivo"); a.textContent = ""; a.hidden = false; clearTimeout(tAviso);
  const s = document.createElement("span"); s.className = "aviso-t"; s.textContent = t; a.appendChild(s);
  if (deshacer){
    const b = document.createElement("button"); b.type = "button"; b.className = "ik-nueva-si"; b.textContent = "Deshacer";
    b.setAttribute("aria-label", "Deshacer el último cambio");
    b.onclick = () => { clearTimeout(tAviso); a.hidden = true; deshacer(); };
    a.appendChild(b);
  }
  tAviso = setTimeout(() => a.hidden = true, deshacer ? 8000 : 3500);
}

/* ---------- Ajustes ---------- */
function abrirAjustes(){
  const op = (g, v, t, act) => `<button type="button" data-g="${g}" data-v="${v}" aria-pressed="${act === v}">${t}</button>`;
  const asunto = encodeURIComponent("Senderos " + VERSION);
  const nF = R.filter(r => r.f).length;
  ventana(`<h2>Ajustes</h2>
    <section class="aj-sec"><h3>Apariencia</h3>
      <p class="ayuda">Tamaño de la letra</p><div class="opciones">${op("letra", "normal", "Normal", PREF.letra)}${op("letra", "grande", "Grande", PREF.letra)}${op("letra", "muy", "Muy grande", PREF.letra)}</div>
      <p class="ayuda" style="margin-top:12px">Colores</p><div class="opciones">${op("tema", "auto", "Como el móvil", PREF.tema)}${op("tema", "claro", "Claro", PREF.tema)}${op("tema", "oscuro", "Oscuro", PREF.tema)}</div></section>
    <section class="aj-sec"><h3>Sin conexión</h3>
      <p class="ayuda">La app funciona sin internet. Las fichas que abres se guardan solas; en cada ruta puedes además guardar el mapa y el perfil. Si quieres ver también todas las fotos sin conexión, bájalas aquí (unos ${Math.round(nF * 0.03)} MB, mejor con wifi).</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-fotos">${ico("nube")}Bajar las fotos de todas las rutas</button></div>
      <p class="ayuda" id="aj-msg" aria-live="polite"></p>
      <p class="ayuda">Lo que marcas (hechas, las que quieres hacer, notas) se guarda solo en este móvil. Haz una copia en <b>Mis rutas</b>.</p></section>
    <section class="aj-sec"><h3>Instalar en el móvil</h3>
      ${IK.instalada() ? `<p class="aviso-ok">✓ Ya la estás usando como app instalada.</p>` : `<button type="button" class="btn btn-2 btn-ancho" id="aj-instalar">📲 Cómo añadirla a la pantalla de inicio</button>`}</section>
    <section class="aj-sec"><h3>Acerca de</h3>
      <p style="display:flex;gap:12px;align-items:center"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:13px"><span><b>Senderos · Rutas a pie por Almería</b><br>Versión ${VERSION}</span></p>
      <p>App hecha por <b>Carlos Moreno Otto</b>.</p>
      <p class="ayuda">© 2026 Carlos Moreno Otto. Todos los derechos reservados (el programa). El contenido de las rutas es de Senderos de Almería, con licencia CC BY 4.0. Uso personal gratuito.</p>
      <p class="ayuda">Escríbeme a <b>${esc(CORREO)}</b></p>
      <div class="acciones"><a class="btn btn-2" href="mailto:${esc(CORREO)}?subject=${asunto}">✉️ Contacto y sugerencias</a><button type="button" class="btn btn-2" id="aj-priv">🔒 Privacidad</button></div></section>
    <section class="aj-sec"><h3>Fuentes</h3>
      <ul class="creditos">
        <li><b>Las rutas</b> (textos, fichas, fotos, mapas y perfiles) son de <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">Senderos de Almería</a>, que las publica con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">Creative Commons Reconocimiento 4.0</a>. La app las toma de su web cada lunes, quita el diseño, ordena los datos de la ficha (distancia, desnivel, duración, dificultad) y reduce las fotos de portada. ${DATOS_FECHA ? `Última puesta al día: ${esc(fechaTexto(DATOS_FECHA))}.` : ""}</li>
        <li><b>Los puntos de salida</b> son los del mapa de senderosdealmeria.es (Google My Maps).</li>
        <li><b>Letra de las cifras</b>: Barlow Semi Condensed, de The Barlow Project Authors (licencia SIL Open Font 1.1).</li>
        <li><b>Letra de los títulos</b> (fuera del iPhone, que usa la suya): Source Serif 4, de Adobe (licencia SIL Open Font 1.1).</li>
        <li><b>Mapa topográfico y satélite</b>: © Instituto Geográfico Nacional (IGN): Mapa Topográfico Nacional y ortofotos PNOA, licencia CC BY 4.0. Visor Leaflet (licencia BSD de 2 cláusulas) y Leaflet.markercluster (licencia MIT).</li>
        <li><b>El dibujo de la provincia</b> (sin conexión y en el inicio): límites de Code for America (click_that_hood, licencia MIT). Los nombres de las sierras están puestos a mano, de forma aproximada.</li>
        <li><b>Los tracks</b> son de Senderos de Almería en Wikiloc. En las rutas que tienen el apartado «El recorrido», el track (trazado, altitudes y puntos de paso) va dentro de la app; en las demás, la app solo enlaza con Wikiloc. <b>El tiempo</b> está en AEMET: solo un enlace.</li>
      </ul></section>
    <section class="aj-sec"><h3>Aviso</h3>
      <p class="ayuda">Esta app no es de Senderos de Almería ni de ninguna administración: es una forma cómoda de consultar su contenido. Puede contener errores o estar desactualizada. El senderismo tiene riesgos: comprueba el estado de los caminos y la previsión, y en caso de duda consulta <a href="https://senderosdealmeria.es/" target="_blank" rel="noopener">senderosdealmeria.es</a>. En una emergencia, llama al <b>112</b>.</p></section>
    <section class="aj-sec"><h3>Versión</h3>
      <p>Versión ${VERSION}. Se actualiza sola cuando hay una versión nueva (las rutas se ponen al día cada lunes).</p>
      <div class="acciones"><button type="button" class="btn btn-2" id="aj-buscar">🔄 Buscar actualizaciones</button><button type="button" class="btn btn-2" id="aj-nov">Ver novedades</button></div>
      <p class="ayuda" id="aj-ver" aria-live="polite"></p></section>`, "Ajustes");
  $$("#dlg .opciones button").forEach(b => b.onclick = () => { PREF[b.dataset.g] = b.dataset.v; guardarPref();
    $$(`#dlg .opciones button[data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); if (ruta() === "#mapa") puntosMapa(); });
  const ins = $("#aj-instalar"); if (ins) ins.onclick = () => { cerrarVentana(); IK.abrirInstalar(); };
  $("#aj-fotos").onclick = bajarFotos;
  $("#aj-priv").onclick = () => ventana(`<h2>Privacidad</h2><p>Esta app no recoge ningún dato. No hay cuentas, ni publicidad, ni estadísticas.</p>
    <p>Lo que marcas se guarda solo en este móvil. Si usas «Dónde estoy» o «Rutas cerca de mí», el móvil te pide permiso; tu posición se usa solo en el móvil para ordenar las rutas y no se envía a ningún sitio.</p>
    <p>El mapa topográfico y el satélite de la pestaña Mapa se cargan desde los servidores del Instituto Geográfico Nacional (ign.es), que ven la zona que estás mirando, pero no tu posición. Las imágenes de los mapas y perfiles de cada ruta se cargan desde senderosdealmeria.es, y los enlaces llevan a Wikiloc, AEMET, Google Fotos, Mapas de Apple y Google Maps, que tienen sus propias normas de privacidad.</p>
    <p>Si me escribes por correo, usaré tu dirección solo para contestarte.</p><div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Privacidad");
  $("#aj-buscar").onclick = e => IK.buscar(e.currentTarget, $("#aj-ver"));
  $("#aj-nov").onclick = () => verNovedades(null);
}
async function bajarFotos(){
  const msg = $("#aj-msg"), b = $("#aj-fotos");
  if (!window.caches){ msg.textContent = "Este navegador no deja guardar para usar sin conexión."; return; }
  b.disabled = true;
  const L = R.filter(r => r.f).flatMap(r => [fotoUrl(r, 480), fotoUrl(r, 960)]);
  let mal = 0;
  const c = await caches.open("senderos-fotos-1");
  for (let i = 0; i < L.length; i += 4){
    const res = await Promise.all(L.slice(i, i + 4).map(async u => { const abs = new URL(u, location.href).href;
      if (await c.match(abs)) return true; try { const r = await fetch(abs); if (r.ok){ await c.put(abs, r); return true; } } catch(e){} return false; }));
    mal += res.filter(x => !x).length;
    if (msg) msg.textContent = `${Math.min(i + 4, L.length)} de ${L.length} fotos…`;
  }
  b.disabled = false;
  if (msg) msg.textContent = mal ? `Faltan ${mal} fotos (¿se ha cortado la conexión?). Vuelve a tocar el botón para terminar.` : "✓ Todas las fotos están en el móvil.";
  if (!mal) store.set("senderos-fotos", 2);
}

/* ---------- Novedades ---------- */
function verNovedades(desdeV){
  const L = NOVEDADES.filter(([v]) => !desdeV || IK.verCmp(v, desdeV) > 0).slice(0, 4);
  ventana(`<h2>${desdeV ? "¡La app se ha actualizado!" : "Novedades"}</h2>${L.map(([v, it]) => `<h3 style="margin-top:12px">Versión ${v}</h3><ul>${it.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
    <div class="acciones"><button type="button" class="btn btn-1" data-cierra>Entendido</button></div>`, "Novedades");
}
// La actualización no corta nada a medias: espera si hay una ventana abierta o se está escribiendo
const enCurso = () => !!$("#dlg") || (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));

/* ---------- Arranque ---------- */
render();
IK.init({nombre: "Senderos", clave: "senderos", version: VERSION, esInicio: () => ruta() === "#inicio"});
IK.autoActualizar({version: VERSION, enDibujo: enCurso});
(function(){
  const vista = store.get("senderos-version", null);
  store.set("senderos-version", VERSION);
  if (vista && IK.verCmp(VERSION, vista) > 0) setTimeout(() => verNovedades(vista), 700);
})();
if (IK.EN_WEB && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {}));

// En segundo plano, con la app quieta, se guardan las fotos pequeñas de las rutas (unos 2 MB, una sola vez)
// para que la lista salga completa aunque no haya cobertura. No se hace con el ahorro de datos activado.
(function(){
  if (!IK.EN_WEB || !("serviceWorker" in navigator) || !window.caches || store.get("senderos-fotos", 0) >= 1) return;
  if (navigator.connection && navigator.connection.saveData) return;
  const L = R.filter(r => r.f).map(r => fotoUrl(r, 480));
  async function bajar(){
    if (!navigator.serviceWorker.controller) return;
    let mal = 0;
    for (let i = 0; i < L.length; i += 3){
      if (enCurso()){ mal++; break; }
      const res = await Promise.all(L.slice(i, i + 3).map(u => fetch(u).then(x => x.ok).catch(() => false)));
      mal += res.filter(x => !x).length;
      await new Promise(ok => setTimeout(ok, 150));
    }
    if (!mal) store.set("senderos-fotos", 1);
  }
  setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 0)))(bajar), 8000);
})();
