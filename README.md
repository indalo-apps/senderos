# Senderos · Rutas a pie por Almería

Las rutas de senderismo de [senderosdealmeria.es](https://senderosdealmeria.es/) en una app para el móvil: buscador y filtros (zona, distancia, dificultad, aptas para niños, junto al mar o a un río, escenarios de cine), mapa de la provincia con la salida de cada ruta y «Dónde estoy», fichas ordenadas (distancia, desnivel, duración, dificultad), enlaces para llegar en coche, al track de Wikiloc (y, en las rutas que lo tienen, el recorrido dentro de la app: plano, perfil de altitud, puntos de paso y «¿Dónde estoy en la ruta?») y al tiempo de AEMET, la hora a la que anochece y hasta cuándo se puede salir, el 112 con las coordenadas, fichas que se leen sin cobertura y «Mis rutas» (hechas con fecha y nota, las que quiero hacer y las guardadas para sin conexión).

Publicada en **https://indalo-apps.github.io/senderos/**

## Cómo funciona

- **Rutas al día** (`.github/workflows/datos.yml`): cada lunes GitHub baja la web con `node herramientas/datos.js` (API de WordPress y mapa de Google My Maps de la portada), saca las rutas con `herramientas/extraer.js` y deja `datos/rutas.json`, `textos/<id>.html` (la descripción limpia) y `fotos/<id>-480.webp` y `-960.webp`. Si algo ha cambiado, sube la versión (con su novedad: rutas nuevas, cambiadas o quitadas), reconstruye y publica. Si salen menos de 80 rutas no toca nada. Cuando desaparece una ruta o pierde el punto de salida, la distancia, el desnivel, la duración o la dificultad, queda un aviso en GitHub Actions y en el informe.
- `crudo/` guarda lo que da la web tal cual: `node herramientas/datos.js --sin-red` repite la extracción sin internet (para probar cambios en el extractor). `crudo/informe.txt` dice qué rutas no tienen punto en el mapa o entrada, y cuáles se han omitido por repetidas.
- **Publicar** (`.github/workflows/publicar.yml`): con cada subida comprueba que `index.html` está al día con `src/`, pasa las pruebas y solo entonces publica en GitHub Pages (sin `src/`, `herramientas/`, `pruebas/` ni `crudo/`). Si una prueba falla, la web sigue con la versión anterior.

- **Ida y vuelta**: `km`, `horas` y `franja` son siempre los de andar en total. Cuando la web da solo la ida, `kmIda` y `horasIda` la guardan aparte: tabla `VUELTA` de `herramientas/extraer.js`, con el texto de la web con el que se comprobó cada una. Si la web lo cambia, o llega una ruta nueva que da solo la ida, se cuenta el doble y sale «REVISAR» en `crudo/informe.txt`.
- **Buscador**: `herramientas/pueblos.js` tiene los municipios, otras localidades y los temas («cascada», «castaños»…) que se buscan en la descripción.

## Estructura

- `src/modulos/01…10-*.js`: el código, por temas (base, iconos, navegación, inicio, lista, mapa, ficha, mis rutas, ventanas y ajustes, arranque). `src/kit.js` y `src/kit.css`: el kit común de instalar y actualizar.
- `node herramientas/construir.js` junta todo en `index.html` (2 KB), `app.<huella>.css`, `app.<huella>.js` y `datos.<huella>.js`, y pone la versión y la lista de archivos en `sw.js`.
- `trazados/<id>.json`: recorridos pasados desde el KML de Wikiloc con `node herramientas/trazado.js archivo.kml` (sin archivos, rehace los de `crudo/kml/`). `construir.js` marca esas rutas (`tr`) y la ficha enseña plano, perfil y paso a paso.
- `trazados/<id>.webp` y `trazados/fondos.json`: relieve y mar del plano de cada recorrido. Los hace la tarea «Mapa base» de GitHub Actions (`node herramientas/mapa-base.js`) para todos los `trazados/*.json`: hay que lanzarla después de añadir un recorrido.
- `src/modulos/07c-salida.js`: luz, previsión, calendario, compartir y 112. `07d-en-ruta.js`: «Empezar la ruta».
- `datos/mapa.json`: límites de Almería y sus vecinas (Code for America, MIT), ya proyectados.
- `python3 herramientas/iconos.py`: dibuja los iconos y `og.png`.

## Cómo sacar una versión nueva

1. Cambiar el código en `src/`.
2. `node herramientas/version.js 1.1 "✨ lo nuevo" "🛠️ lo arreglado"` (cambia `src/version.txt`, añade la novedad y reconstruye).
3. `npm install` (una vez) y `npm test`: datos y archivos, y navegador (axe en claro y oscuro con Ajustes abierto, buscar, filtrar, marcar una ruta, mapa y sin conexión).
4. Commit que empiece por la versión (`v1.1: …`) y subir. GitHub publica si pasan las pruebas.

## Autor

Carlos Moreno Otto.

## Fuentes

- Rutas (textos, fichas, fotos, mapas y perfiles): **Senderos de Almería**, [senderosdealmeria.es](https://senderosdealmeria.es/), con licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). La app quita el diseño de la web, ordena los datos de la ficha y reduce las fotos de portada; lo dice en cada ficha y en Ajustes.
- Puntos de salida: el mapa de Google My Maps de senderosdealmeria.es.
- Relieve del mapa (`mapa/relieve.webp`): Terrain Tiles (Mapzen y AWS Open Data, a partir de SRTM). Pueblos, ríos y autovías (`datos/mapa-base.json`): © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL). Se preparan con `herramientas/mapa-base.js` (tarea «Mapa base» de GitHub Actions).
- Límites provinciales: Code for America, [click_that_hood](https://github.com/codeforgermany/click_that_hood) (MIT).
- Letra de las cifras: Barlow Semi Condensed, The Barlow Project Authors ([SIL Open Font License 1.1](fuentes/OFL.txt)).
- Letra de los títulos fuera de iPhone y Mac (que usan Iowan Old Style): Source Serif 4, Adobe ([SIL Open Font License 1.1](fuentes/OFL.txt)).
- Tracks: los de Senderos de Almería en Wikiloc. Los que se han pasado a la app (`node herramientas/trazado.js ruta.kml`, que guarda el KML en `crudo/kml/` y deja `trazados/<id>.json`) se ven en el apartado «El recorrido»; los demás, solo enlace.
- Tiempo: previsión de [Open-Meteo](https://open-meteo.com/) (CC BY 4.0; gratis solo para uso no comercial) y enlace a la AEMET.

## Licencia

El código: todos los derechos reservados (ver `LICENSE`). Uso personal gratuito. El contenido de las rutas conserva su licencia CC BY 4.0.

## Aviso

Esta app no es de Senderos de Almería ni de ninguna administración. Puede contener errores o estar desactualizada. El senderismo tiene riesgos: comprueba el estado de los caminos y la previsión antes de salir.
