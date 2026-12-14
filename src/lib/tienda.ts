/* Todo lo que se calcula a partir de los datos: colores, textos, filtros, WhatsApp */
import type { CSSProperties } from "react";
import { FAMILIAS, PERFUMES, TIENDA } from "@/data/catalogo";
import { TONOS } from "@/data/tonos";
import type { Familia, Momento, Perfume } from "@/data/tipos";

export { FAMILIAS, PERFUMES, TIENDA };

export const reduceMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export const fam = (k?: string): Familia => (k && FAMILIAS[k]) || { nombre: "", luz: "#E4DCCF", tinta: "#6B5B45", frase: "" };
export const familiaCorta = (k?: string) => fam(k).nombre.split(" · ")[0];
export const tienePrecio = (p: Perfume) => p.precio != null && p.precio !== "";
export const precioTxt = (p: Perfume) => (tienePrecio(p) ? `${TIENDA.moneda}${Number(p.precio).toLocaleString("es")}` : "Precio por WhatsApp");
export const sinAcentos = (s: string) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
export const mayus = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export const generoTxt: Record<string, string> = { mujer: "para ella", hombre: "para él", unisex: "unisex" };
export const momentoTxt: Record<Momento, string> = { dia: "De día", noche: "De noche", ambos: "De día y de noche" };
export const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/* ---------- Colecciones por origen de la marca ---------- */
export const ORIGENES: Record<string, { nombre: string; marcas: string[] }> = {
  arabe: { nombre: "Árabes", marcas: ["Lattafa", "Armaf", "Rasasi", "Afnan", "Rayhaan", "French Avenue", "Al Haramain", "Fragrance World", "Khadlaj", "Asdaaf", "Orientica"] },
  disenador: { nombre: "De diseñador", marcas: ["Carolina Herrera", "Ariana Grande", "Valentino", "Jean Paul Gaultier", "Mugler", "Billie Eilish", "Tommy Hilfiger", "Rabanne", "Prada", "Marc Jacobs", "Katy Perry", "Hugo Boss", "Givenchy", "Dolce&Gabbana", "Dior", "Diesel", "Davidoff", "Azzaro", "Halloween"] },
  nicho: { nombre: "Nicho", marcas: [] }, // todo lo demás
};
export const origenDe = (p: Perfume) => (ORIGENES.arabe.marcas.includes(p.marca) ? "arabe" : ORIGENES.disenador.marcas.includes(p.marca) ? "disenador" : "nicho");

/* ---------- Color propio de cada perfume (sacado de su frasco) ---------- */
function hexHsl(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
const hsl = (h: number, s: number, l: number) => `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
/** Luminancia relativa (WCAG) de un color HSL; redondea igual que hsl() para medir el color que se pinta */
function luz(h: number, s: number, l: number) {
  s = Math.round(s * 100) / 100; l = Math.round(l * 100) / 100; h = Math.round(h);
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const c = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(c(0)) + 0.7152 * lin(c(8)) + 0.0722 * lin(c(4));
}
const contraste = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
export const claveImg = (p: Perfume) => (p.imagen || "").split("/").pop()!.replace(/\.\w+$/, "");
export const tieneTono = (p: Perfume) => Boolean(TONOS[claveImg(p)]);

export interface Tono { fondo: string; gigante: string; celda: string; "celda-h": string; acento: string }
const cacheTono = new Map<string, Tono>();
export function tono(p: Perfume): Tono {
  const hecho = cacheTono.get(p.id);
  if (hecho) return hecho;
  const [h, s] = hexHsl(TONOS[claveImg(p)] || fam(p.familia).tinta);
  // el acento (texto chico sobre la tarjeta) baja de luz hasta leerse bien: 4.5:1 incluso sobre el color de hover
  const sa = Math.min(Math.max(s, 0.25), 0.6), fondoH = luz(h, Math.min(s, 0.4), 0.85);
  let la = 0.4;
  while (la > 0.15 && contraste(luz(h, sa, la), fondoH) < 4.6) la -= 0.01; // 4.6: margen por redondeo del navegador
  const t: Tono = {
    fondo: hsl(h, Math.min(s, 0.5), 0.2), // portada y ficha
    gigante: hsl(h, Math.min(s, 0.45), 0.28), // nombre gigante sobre el fondo
    celda: hsl(h, Math.min(s, 0.3), 0.9), // tarjeta
    "celda-h": hsl(h, Math.min(s, 0.4), 0.85),
    acento: hsl(h, sa, la),
  };
  cacheTono.set(p.id, t);
  return t;
}
/** Variables CSS del perfume para un style={} */
export const varsTono = (p: Perfume) =>
  Object.fromEntries(Object.entries(tono(p)).map(([k, v]) => [`--${k}`, v])) as CSSProperties;
export const varsFamilia = (k: string) => ({ "--c": fam(k).luz, "--t": fam(k).tinta }) as CSSProperties;

/* ---------- Descriptor corto: "Vainilla, orquídea y mandarina" ---------- */
export function acorde(p: Perfume) {
  const n = [p.notas?.fondo?.[0], p.notas?.corazon?.[0], p.notas?.salida?.[0]]
    .filter((x): x is string => Boolean(x) && !/^acorde/i.test(x!))
    .map((x) => x.toLowerCase());
  if (!n.length) return fam(p.familia).frase;
  const t = n.length > 1 ? `${n.slice(0, -1).join(", ")} y ${n.at(-1)}` : n[0];
  return mayus(t);
}
export const todasLasNotas = (p: Perfume) => Object.values(p.notas || {}).flat() as string[];
export const enGenero = (p: Perfume, g: string) =>
  g === "todos" || p.genero === g || (p.genero === "unisex" && (g === "mujer" || g === "hombre"));
export const buscarPerfume = (id: string) => PERFUMES.find((p) => p.id === id);

/* ---------- WhatsApp ---------- */
const numeroWa = TIENDA.whatsapp.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
export const hayWhatsapp = /^[1-9]\d{6,14}$/.test(numeroWa);
export const waLink = (texto: string) => (hayWhatsapp ? `https://wa.me/${numeroWa}?text=${encodeURIComponent(texto)}` : null);
export const mensajePerfume = (p: Perfume) =>
  `Hola ${TIENDA.nombre}, me interesa el perfume ${p.nombre} de ${p.marca}. ¿Me confirman el precio y la disponibilidad?`;
export const mensajeVarios = (lista: Perfume[]) =>
  `Hola ${TIENDA.nombre}, me interesan estos perfumes:\n${lista.map((p) => `• ${p.nombre} de ${p.marca}`).join("\n")}\n¿Me confirman precios y disponibilidad?`;
/** Enlace propio del perfume: al compartirlo sale su foto (lo arma herramientas/paginas-perfume.ts) */
export const enlacePerfume = (p: Perfume) => `${location.origin}${location.pathname.replace(/[^/]*$/, "")}p/${encodeURIComponent(p.id)}/`;
export const waPerfume = (p: Perfume) => waLink(`${mensajePerfume(p)}\n${enlacePerfume(p)}`);
export const waGeneral = waLink(`Hola ${TIENDA.nombre}, quiero información sobre sus perfumes.`);

/* ---------- Destacados ---------- */
export const DESTACADOS: Perfume[] = (() => {
  const lista = (TIENDA.destacados || []).map(buscarPerfume).filter((p): p is Perfume => Boolean(p));
  if (lista.length < 3) PERFUMES.filter((p) => p.imagen && !lista.includes(p)).slice(0, 8 - lista.length).forEach((p) => lista.push(p));
  return lista;
})();

/** Un frasco bonito para representar a un público */
export const elegirPara = (g: string) =>
  DESTACADOS.find((p) => p.genero === g && p.imagen) || PERFUMES.find((p) => p.genero === g && p.imagen && tieneTono(p)) || PERFUMES[0];

/* ---------- Familias ---------- */
export const FAMILIAS_CON_PERFUMES = Object.keys(FAMILIAS).filter((k) => PERFUMES.some((p) => p.familia === k));
export const deFamilia = (k: string) => PERFUMES.filter((p) => p.familia === k);
export function notasFrecuentes(k: string, n = 6) {
  const conteo = new Map<string, { nota: string; veces: number }>();
  deFamilia(k).forEach((p) =>
    new Set(todasLasNotas(p)).forEach((nota) => {
      if (/^acorde/i.test(nota)) return;
      const clave = sinAcentos(nota);
      const actual = conteo.get(clave) || { nota, veces: 0 };
      actual.veces++;
      conteo.set(clave, actual);
    }),
  );
  return [...conteo.values()].sort((a, b) => b.veces - a.veces).slice(0, n).map((x) => x.nota);
}
/** Las notas que más se repiten en todo el catálogo: sirven de sugerencias en el buscador */
export const NOTAS_POPULARES = (() => {
  const conteo = new Map<string, { nota: string; veces: number }>();
  PERFUMES.forEach((p) => new Set(todasLasNotas(p)).forEach((nota) => {
    if (/^acorde/i.test(nota) || nota.length > 14) return;
    const clave = sinAcentos(nota);
    const actual = conteo.get(clave) || { nota, veces: 0 };
    actual.veces++;
    conteo.set(clave, actual);
  }));
  return [...conteo.values()].sort((a, b) => b.veces - a.veces).slice(0, 8).map((x) => x.nota);
})();
export const muestraFamilia = (k: string, n: number) => {
  const lista = deFamilia(k).filter((p) => p.imagen);
  return [...lista.filter(tieneTono), ...lista.filter((p) => !tieneTono(p))].slice(0, n);
};

/* ---------- Parecidos: comparten notas y familia ---------- */
export function similares(p: Perfume, n = 4) {
  const mias = new Set(todasLasNotas(p).map(sinAcentos));
  return PERFUMES.filter((x) => x.id !== p.id && x.imagen && enGenero(x, p.genero === "unisex" ? "todos" : p.genero))
    .map((x) => ({ x, puntos: todasLasNotas(x).filter((nota) => mias.has(sinAcentos(nota))).length + (x.familia === p.familia ? 3 : 0) }))
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, n)
    .map((r) => r.x);
}

/* ---------- Filtros del catálogo ---------- */
export interface Filtros {
  genero: string;
  familia: string | null;
  marca: string | null;
  origen: string | null;
  momento: string | null;
  texto: string;
  orden: string;
  soloFav: boolean;
}
export const FILTROS_INICIALES: Filtros = { genero: "todos", familia: null, marca: null, origen: null, momento: null, texto: "", orden: "destacados", soloFav: false };
export const MOMENTOS: Record<string, string> = { dia: "De día", noche: "De noche" };
export const ORDENES: Record<string, string> = { destacados: "Destacados", nombre: "Nombre A–Z", marca: "Marca", "precio-asc": "Precio: menor a mayor", "precio-desc": "Precio: mayor a menor" };

/* ---------- Búsqueda por palabras: "vainilla hombre" o "chocolate menta" en cualquier orden ---------- */
const VACIAS = new Set(["y", "e", "o", "de", "del", "con", "para", "el", "la", "los", "las", "un", "una", "que", "a", "en"]);
export const palabrasDe = (t: string) => sinAcentos(t).split(/[^a-z0-9ñ]+/).filter((w) => w.length > 1 && !VACIAS.has(w));
// palabras con las que la gente busca cada género ("mujer" encuentra los de ella y los unisex)
const GENERO_BUSQUEDA: Record<string, string> = {
  mujer: "para ella mujer mujeres dama damas femenino femenina",
  hombre: "para el hombre hombres caballero caballeros masculino",
  unisex: "unisex mujer mujeres hombre hombres para ella para el",
};
const cacheTexto = new Map<string, string>();
const textoDe = (p: Perfume) => {
  let t = cacheTexto.get(p.id);
  if (!t) cacheTexto.set(p.id, (t = sinAcentos(`${p.nombre} ${p.marca} ${todasLasNotas(p).join(" ")} ${fam(p.familia).nombre} ${GENERO_BUSQUEDA[p.genero] ?? ""}`)));
  return t;
};
// "rosas" también encuentra "rosa"
const tiene = (texto: string, w: string) => texto.includes(w) || (w.length > 3 && w.endsWith("s") && texto.includes(w.slice(0, -1)));

export function filtrar(f: Filtros, favs: Set<string>) {
  const ws = palabrasDe(f.texto);
  const lista = PERFUMES.filter((p) => {
    if (!enGenero(p, f.genero)) return false;
    if (f.familia && p.familia !== f.familia) return false;
    if (f.marca && p.marca !== f.marca) return false;
    if (f.origen && origenDe(p) !== f.origen) return false;
    if (f.momento && p.momento !== f.momento && p.momento !== "ambos") return false;
    if (f.soloFav && !favs.has(p.id)) return false;
    if (ws.length && !ws.every((w) => tiene(textoDe(p), w))) return false;
    return true;
  });
  const precio = (p: Perfume, si: number) => (tienePrecio(p) ? Number(p.precio) : si);
  const orden: Record<string, (a: Perfume, b: Perfume) => number> = {
    nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
    marca: (a, b) => a.marca.localeCompare(b.marca, "es") || a.nombre.localeCompare(b.nombre, "es"),
    "precio-asc": (a, b) => precio(a, Infinity) - precio(b, Infinity),
    "precio-desc": (a, b) => precio(b, -1) - precio(a, -1),
  };
  return orden[f.orden] ? [...lista].sort(orden[f.orden]) : lista;
}

/** Si ninguno tiene todas las palabras: los que tienen más de ellas (con los demás filtros iguales) */
export function cercanos(f: Filtros, favs: Set<string>, n = 8) {
  const ws = palabrasDe(f.texto);
  if (ws.length < 2) return [];
  return filtrar({ ...f, texto: "" }, favs)
    .map((p) => ({ p, puntos: ws.filter((w) => tiene(textoDe(p), w)).length }))
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, n)
    .map((x) => x.p);
}

const TITULOS: Record<string, string> = { todos: "Todo el catálogo", mujer: "Para ella", hombre: "Para él", unisex: "Unisex" };
export function tituloCatalogo(f: Filtros) {
  if (f.soloFav) return "Tus favoritos";
  let t = f.marca || (f.familia ? fam(f.familia).nombre : f.origen ? (f.origen === "nicho" ? "Perfumes de nicho" : `Perfumes ${ORIGENES[f.origen].nombre.toLowerCase()}`) : TITULOS[f.genero]);
  if (f.genero !== "todos" && (f.marca || f.familia || f.origen)) t += ` ${generoTxt[f.genero]}`;
  return t;
}

/* ---------- Test: Encuentra tu aroma ---------- */
export const VECINAS: Record<string, string[]> = {
  floral: ["frutal"], frutal: ["floral", "gourmand"], gourmand: ["oriental", "frutal"], oriental: ["gourmand", "amaderado"],
  amaderado: ["oriental", "aromatico"], aromatico: ["amaderado", "citrico"], citrico: ["acuatico", "aromatico"], acuatico: ["citrico", "aromatico"],
};
const razonFuerza: Record<number, string> = { 2: "Suave y cercano", 4: "Se nota al pasar", 5: "Deja huella" };
export interface Respuestas { genero?: string; familia?: string; momento?: string; fuerza?: string }
export function puntuar(p: Perfume, r: Respuestas) {
  let pts = 0;
  const porque: string[] = [];
  if (p.familia === r.familia) { pts += 6; porque.push(familiaCorta(p.familia)); }
  else if (r.familia && VECINAS[r.familia]?.includes(p.familia)) pts += 2.5;
  if (r.momento === "ambos") pts += p.momento === "ambos" ? 2 : 1;
  else if (p.momento === r.momento) { pts += 2; porque.push(momentoTxt[p.momento!]); }
  else if (p.momento === "ambos") { pts += 1.5; porque.push(momentoTxt.ambos); }
  const meta = Number(r.fuerza), dif = Math.abs((p.intensidad || 3) - meta);
  pts += Math.max(0, 2 - dif);
  if (dif <= 0.5) porque.push(razonFuerza[meta]);
  if (DESTACADOS.includes(p)) pts += 0.4;
  return { p, pts, porque };
}
