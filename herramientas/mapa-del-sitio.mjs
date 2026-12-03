// ============================================================
// Valentramites — generador del mapa del sitio
// ------------------------------------------------------------
// Escribe public/sitemap.xml a partir de las propias páginas.
//
// Por qué un guion y no un archivo escrito a mano: un mapa del
// sitio hecho a mano se queda viejo en cuanto se añade una
// convocatoria, y un mapa incompleto es peor que no tenerlo,
// porque Google deja de fiarse de él. Aquí la lista sale de los
// archivos que hay en public/ y la fecha, del último commit que
// tocó cada uno, así que no puede mentir.
//
// La dirección de cada página NO se inventa: se lee su etiqueta
// <link rel="canonical">. Si una página no la tiene, el guion
// falla a propósito, porque entonces la web tendría dos
// direcciones distintas para el mismo contenido y es justo lo
// que el mapa debe evitar.
//
// Uso:
//   node herramientas/mapa-del-sitio.mjs            (escribe)
//   node herramientas/mapa-del-sitio.mjs --revisar  (solo comprueba)
//
// Se ejecuta a mano al añadir una página y, automáticamente, en
// cada publicación (.github/workflows/produccion.yml).
// ============================================================
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const RAIZ = path.resolve(import.meta.dirname, "..");
const PUBLICO = path.join(RAIZ, "public");
const DESTINO = path.join(PUBLICO, "sitemap.xml");
const soloRevisar = process.argv.includes("--revisar");

/* ---------- La fecha del último cambio ---------- */
// %cs da la fecha del commit en formato 2026-12-03, que es
// justo lo que pide la norma del sitemap (W3C Datetime).
function fechaDelUltimoCambio(archivo) {
  try {
    const salida = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", path.join("public", archivo)],
      { cwd: RAIZ, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(salida)) return salida;
  } catch {
    /* Sin git, o archivo recién creado y todavía sin commit. */
  }
  // Una página nueva sin commit se fecha hoy: es la verdad más
  // aproximada que se puede dar, y no vale dejar el campo vacío.
  return new Date().toISOString().slice(0, 10);
}

/* ---------- Recoger las páginas ---------- */
const paginas = [];
const problemas = [];

for (const archivo of fs.readdirSync(PUBLICO).filter((f) => f.endsWith(".html")).sort()) {
  const texto = fs.readFileSync(path.join(PUBLICO, archivo), "utf8");

  // Una página marcada como borrador no llega a producción, así
  // que tampoco puede figurar en el mapa: sería un 404 anunciado.
  if (texto.includes("NO-PUBLICAR")) {
    console.log(`  (omitida, es borrador) ${archivo}`);
    continue;
  }

  const canonica = texto.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonica) {
    problemas.push(`${archivo}: le falta <link rel="canonical">`);
    continue;
  }

  const direccion = canonica[1];
  if (!direccion.startsWith("https://valentramites.com/")) {
    problemas.push(`${archivo}: su canónica no apunta al dominio (${direccion})`);
    continue;
  }

  paginas.push({ archivo, direccion, fecha: fechaDelUltimoCambio(archivo) });
}

/* ---------- Comprobaciones ---------- */
const vistas = new Map();
for (const p of paginas) {
  if (vistas.has(p.direccion)) {
    problemas.push(
      `${p.archivo} y ${vistas.get(p.direccion)} declaran la misma canónica: ${p.direccion}`
    );
  }
  vistas.set(p.direccion, p.archivo);
}

if (!paginas.length) problemas.push("no se ha encontrado ninguna página en public/");

if (problemas.length) {
  console.error("\nEl mapa del sitio no se puede generar:\n");
  for (const p of problemas) console.error("  · " + p);
  console.error("");
  process.exit(1);
}

/* ---------- Escribir ---------- */
// La portada primero y el resto por dirección. El orden no
// cambia nada para Google, pero hace legible el diff cuando se
// añade una convocatoria.
paginas.sort((a, b) => {
  if (a.archivo === "index.html") return -1;
  if (b.archivo === "index.html") return 1;
  return a.direccion.localeCompare(b.direccion, "es");
});

// Sin <changefreq> ni <priority> a propósito: Google dejó de
// usarlos hace años y rellenarlos sería ruido que además habría
// que mantener. Solo la dirección y la fecha, que sí se usan.
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  "<!-- Generado por herramientas/mapa-del-sitio.mjs. No editar a mano. -->\n" +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paginas
    .map((p) => `  <url>\n    <loc>${p.direccion}</loc>\n    <lastmod>${p.fecha}</lastmod>\n  </url>`)
    .join("\n") +
  "\n</urlset>\n";

if (soloRevisar) {
  const actual = fs.existsSync(DESTINO) ? fs.readFileSync(DESTINO, "utf8") : "";
  if (actual !== xml) {
    console.error(
      "\npublic/sitemap.xml no coincide con las páginas que hay en public/.\n" +
        "Ejecute: node herramientas/mapa-del-sitio.mjs\n"
    );
    process.exit(1);
  }
  console.log(`El mapa del sitio está al día: ${paginas.length} páginas.`);
} else {
  fs.writeFileSync(DESTINO, xml, "utf8");
  console.log(`Mapa del sitio escrito con ${paginas.length} páginas: public/sitemap.xml`);
}
