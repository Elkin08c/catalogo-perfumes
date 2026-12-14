/* Una página pequeña por perfume (p/<id>/) solo para compartir:
   WhatsApp y Facebook leen su foto, nombre y descripción, y quien abre el enlace
   pasa al instante a la ficha del perfume en el catálogo. */
import fs from "node:fs";
import type { Plugin } from "vite";
import { PERFUMES, TIENDA } from "../src/data/catalogo";
import type { Perfume } from "../src/data/tipos";

// Dirección pública del catálogo: de aquí salen las imágenes de la vista previa
const SITIO = "https://elkin08c.github.io/catalogo-perfumes/";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function descripcion(p: Perfume) {
  if (p.descripcion) return p.descripcion;
  const notas = [p.notas?.salida?.[0], p.notas?.corazon?.[0], p.notas?.fondo?.[0]].filter(Boolean);
  return notas.length ? `Notas de ${notas.join(", ").toLowerCase()}.` : `Perfume de ${p.marca}.`;
}

function pagina(p: Perfume) {
  const imagen = fs.existsSync(`public/compartir/${p.id}.jpg`) ? `compartir/${p.id}.jpg` : "compartir.jpg";
  const titulo = esc(`${p.nombre} de ${p.marca}`);
  const texto = esc(`${descripcion(p)} Pídelo por WhatsApp en ${TIENDA.nombre}.`);
  const destino = `#p-${encodeURIComponent(p.id)}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${titulo} · ${esc(TIENDA.nombre)}</title>
<meta name="description" content="${texto}" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="es_LA" />
<meta property="og:site_name" content="${esc(TIENDA.nombre)}" />
<meta property="og:title" content="${titulo}" />
<meta property="og:description" content="${texto}" />
<meta property="og:image" content="${SITIO}${imagen}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="../../icono.svg" type="image/svg+xml" />
<meta http-equiv="refresh" content="0; url=../../${destino}" />
<script>location.replace(location.pathname.replace(/p\\/[^/]*\\/?(index\\.html)?$/, "") + "${destino}")</script>
</head>
<body style="margin:0;background:hsl(349 35% 20%)"></body>
</html>
`;
}

export function paginasPerfume(): Plugin {
  return {
    name: "paginas-perfume",
    // En el servidor local, /p/<id>/ responde igual que en el sitio publicado
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const id = req.url?.match(/^\/p\/([^/?#]+)\/?(index\.html)?(\?.*)?$/)?.[1];
        const p = id && PERFUMES.find((x) => x.id === decodeURIComponent(id));
        if (!p) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(pagina(p));
      });
    },
    generateBundle() {
      for (const p of PERFUMES) this.emitFile({ type: "asset", fileName: `p/${p.id}/index.html`, source: pagina(p) });
    },
  };
}
