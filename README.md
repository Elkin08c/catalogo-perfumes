# Catálogo Jonnas Perfum

Catálogo web de perfumes para ella y para él: más de 120 fragancias árabes, de diseñador y de nicho.

- Buscador por nombre, marca o nota, con filtros por colección, aroma, momento del día y marca.
- Ficha de cada perfume con sus notas, intensidad, duración y perfumes parecidos.
- Test «Encuentra tu aroma» que recomienda tres perfumes.
- Favoritos guardados en el navegador y pedidos por WhatsApp.

Es un sitio estático: no necesita compilarse. Para verlo en tu computadora:

```bash
python3 -m http.server 5178
```

y abre http://localhost:5178.

## Datos de la tienda

Todo se edita en `js/data.js`, dentro de `TIENDA`:

- `whatsapp`: número comercial con código de país. Mientras esté vacío, no aparecen los botones de pedir.
- `ayuda`: preguntas frecuentes de la sección «Cómo pedir».
- `destacados`: perfumes de la portada.

Cada perfume de `PERFUMES` tiene `precio: null`. Pon el número para mostrar el precio en vez de «Precio por WhatsApp».

Al cambiar archivos CSS o JS, sube el número `?v=` en `index.html` para que los navegadores no usen la versión anterior.
