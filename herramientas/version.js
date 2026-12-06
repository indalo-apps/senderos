// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Versión nueva en un paso: cambia src/version.txt, añade la novedad y reconstruye.
//   node herramientas/version.js 1.2 "✨ …" "🛠️ …"
//   node herramientas/version.js --auto     (lo usa «Rutas al día»: sube el último número y escribe la novedad con crudo/cambios.json)
const fs = require("fs"), path = require("path"), {execFileSync} = require("child_process");
const R = p => path.join(__dirname, "..", p);
const actual = fs.readFileSync(R("src/version.txt"), "utf8").trim();
const nov = JSON.parse(fs.readFileSync(R("src/novedades.json"), "utf8"));
let v, items;
if (process.argv[2] === "--auto"){
  const p = actual.split(".").map(Number); while (p.length < 3) p.push(0); p[p.length - 1]++;
  v = p.join(".");
  const c = fs.existsSync(R("crudo/cambios.json")) ? JSON.parse(fs.readFileSync(R("crudo/cambios.json"), "utf8")) : {nuevas: [], quitadas: [], cambiadas: []};
  const lista = (L, max = 4) => L.slice(0, max).join(", ") + (L.length > max ? ` y ${L.length - max} más` : "");
  items = [];
  if (c.nuevas.length) items.push(`🥾 ${c.nuevas.length === 1 ? "Ruta nueva" : c.nuevas.length + " rutas nuevas"} de senderosdealmeria.es: ${lista(c.nuevas)}.`);
  if (c.cambiadas.length || c.textos) items.push(`🔄 Rutas puestas al día con senderosdealmeria.es${c.cambiadas.length ? ": " + lista(c.cambiadas) : ""}.`);
  if (c.quitadas.length) items.push(`🗑️ Ya no están en la web: ${lista(c.quitadas)}. Si las tenías marcadas, tus notas se conservan.`);
  if (!items.length) items.push("🔄 Rutas puestas al día con senderosdealmeria.es.");
  fs.writeFileSync(R("crudo/titulo-commit.txt"), `v${v}: rutas al día con senderosdealmeria.es`);
} else {
  v = process.argv[2]; items = process.argv.slice(3);
  if (!v || !items.length){ console.error('Uso: node herramientas/version.js 1.2 "✨ novedad" […]'); process.exit(2); }
}
fs.writeFileSync(R("src/version.txt"), v + "\n");
nov.unshift([v, items]);
fs.writeFileSync(R("src/novedades.json"), JSON.stringify(nov.slice(0, 30), null, 1) + "\n");
execFileSync("node", [R("herramientas/construir.js")], {stdio: "inherit"});
console.log(`${actual} → ${v}`);
