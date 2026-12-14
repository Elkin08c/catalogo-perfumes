/* El frasco que tocas vuela hasta la ficha.
   Cada clic guarda de dónde salió el frasco (la foto y su caja de color);
   si en seguida se abre la ficha, esta toma ese punto de partida. */

export interface Origen {
  foto: DOMRect; // lo que se ve del frasco (sin el espacio vacío de la imagen)
  caja: DOMRect; // la caja de color que lo rodea
  color: string | null; // color de esa caja, si tiene
  radio: number;
  ancho: number; // tamaño real de la foto
  alto: number;
  t: number;
}

let origen: Origen | null = null;

/** Rectángulo de lo que se ve de una foto con object-fit: contain */
export function fotoVisible(img: HTMLImageElement, ancho = img.naturalWidth, alto = img.naturalHeight) {
  const r = img.getBoundingClientRect();
  if (!ancho || !alto) return r;
  const s = Math.min(r.width / ancho, r.height / alto);
  const w = ancho * s, h = alto * s;
  const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
  return new DOMRect(r.left + (r.width - w) * px, r.top + (r.height - h) * py, w, h);
}

function alHacerClic(e: MouseEvent) {
  origen = null;
  const t = e.target as Element | null;
  if (!t?.closest) return;
  // Dónde buscar la foto: lo que indique data-vuelo, o el botón / tarjeta / opción tocada
  const marcado = t.closest("[data-vuelo]");
  const zonas = marcado
    ? [document.querySelector(marcado.getAttribute("data-vuelo")!), marcado]
    : [t.closest("button"), t.closest(".tarjeta"), t.closest("[role=option]")];
  const img = zonas.map((z) => z?.querySelector<HTMLImageElement>("img.frasco")).find(Boolean);
  if (!img || !img.complete || !img.naturalWidth) return;
  const caja = img.closest(".piso") ?? img.parentElement!;
  const estilo = getComputedStyle(caja);
  const color = estilo.backgroundColor;
  origen = {
    foto: fotoVisible(img),
    caja: caja.getBoundingClientRect(),
    color: color && !/rgba\(.*,\s*0\)$|transparent/.test(color) ? color : null,
    radio: parseFloat(estilo.borderTopLeftRadius) || 0,
    ancho: img.naturalWidth,
    alto: img.naturalHeight,
    t: performance.now(),
  };
}

if (typeof document !== "undefined") document.addEventListener("click", alHacerClic, true);

/** Devuelve el punto de partida si el clic fue hace un momento (y lo olvida) */
export function tomarOrigen() {
  const o = origen;
  origen = null;
  return o && performance.now() - o.t < 800 ? o : null;
}
