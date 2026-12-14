# Catálogo Jonnas Perfum

Catálogo web de perfumes para ella y para él: más de 120 fragancias árabes, de diseñador y de nicho.

- Portada animada con los perfumes destacados.
- Buscador rápido (Ctrl K o «/») y filtros por colección, aroma, momento del día y marca.
- Ficha de cada perfume con sus notas, intensidad, duración y perfumes parecidos.
- Test «Encuentra tu aroma» que recomienda tres perfumes.
- Favoritos guardados en el navegador y pedidos por WhatsApp.

Hecho con Vite, React, Tailwind, shadcn/ui y GSAP.

## Verlo en tu computadora

Necesitas Node.js 20 o más nuevo.

```bash
npm install
npm run dev
```

y abre http://localhost:5178.

Para generar la versión final en la carpeta `dist`:

```bash
npm run build
```

## Publicación

- **GitHub Pages:** cada push a `main` compila y publica el sitio solo (`.github/workflows/deploy.yml`).
- **Vercel:** detecta Vite y publica cada push a `main` sin configurar nada.

## Datos de la tienda

Todo se edita en `src/data/catalogo.ts`, dentro de `TIENDA`:

- `whatsapp`: número comercial con código de país. Mientras esté vacío, no aparecen los botones de pedir.
- `ayuda`: preguntas frecuentes de la sección «Cómo pedir».
- `destacados`: perfumes de la portada.

Cada perfume de `PERFUMES` tiene `precio: null`. Pon el número para mostrar el precio en vez de «Precio por WhatsApp».

Las fotos están en `public/img/perfumes/` en formato WebP.
