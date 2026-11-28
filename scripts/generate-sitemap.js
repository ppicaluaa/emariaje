import { writeFile } from "node:fs/promises";
import { products } from "../src/js/pages/productos-data.js";

// Dominio principal de EMARIAJES
const SITE_URL = "https://emariajes.com";

// Páginas públicas principales
const staticUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/productos/productos.html`
];

// Generar una URL individual por cada producto
const productUrls = products
  .filter(product => product && product.id)
  .map(product =>
    `${SITE_URL}/producto.html?id=${encodeURIComponent(product.id)}`
  );

// Evitar URLs duplicadas
const allUrls = [...new Set([...staticUrls, ...productUrls])];

// Escapar caracteres especiales para XML
function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

// Construir el documento XML
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${escapeXml(url)}</loc>
  </url>`).join("\n")}
</urlset>
`;

// Guardar directamente en public
await writeFile("public/sitemap.xml", sitemap, "utf8");

console.log(`Sitemap generado correctamente.`);
console.log(`Total de URLs: ${allUrls.length}`);
console.log(`Productos incluidos: ${productUrls.length}`);
