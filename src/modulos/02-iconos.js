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
  puntos: '<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>',
  calendario: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  medalla: '<circle cx="12" cy="15" r="6"/><path d="m8 10-3-7h5l2 5 2-5h5l-3 7"/><path d="m9.5 15 1.8 1.8 3.2-3.6"/>',
  luna: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  aviso: '<path d="M12 3 2 20h20z"/><path d="M12 10v5M12 17.6v.2"/>',
  andar: '<circle cx="13" cy="4" r="2"/><path d="m9 21 3-7-3-3 2-4 4 1 2 3h3"/><path d="m12 14 4 3 1 4"/>',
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
  else if (quiero(r)) L.push(`<span class="est est-q">${ico("estrella")}La quiero hacer${diaQuiero(r) ? " · " + esc(fechaCorta(diaQuiero(r)).replace(/ \d{4}$/, "")) : ""}</span>`);
  else if (esNueva(r)) L.push(`<span class="est est-n">Nueva</span>`);
  if (sinConexion(r)) L.push(`<span class="est est-o">${ico("nube")}Sin conexión</span>`);
  return L.join("");
}
