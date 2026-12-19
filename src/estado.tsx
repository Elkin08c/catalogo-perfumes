/* Estado compartido de la página: favoritos, filtros, vistos y qué panel está abierto */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Perfume } from "@/data/tipos";
import { FILTROS_INICIALES, PERFUMES, buscarPerfume, type Filtros, type Respuestas } from "@/lib/tienda";
import { irA } from "@/lib/suave";

/* El navegador puede bloquear el guardado (modo privado, visores embebidos): la página funciona igual sin él */
const leer = (k: string): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(k) || "[]");
    return Array.isArray(v) ? v.filter((id) => PERFUMES.some((p) => p.id === id)) : [];
  } catch {
    return [];
  }
};
const escribir = (k: string, v: string[]) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin guardado */ } };
const ponerHash = (h: string) => { try { history.replaceState(null, "", h); } catch { /* sin historial */ } };

export interface FichaAbierta { id: string; lista: Perfume[] }
export interface TestAbierto { inicial: Respuestas; paso: number }

interface Estado {
  favs: Set<string>;
  listaFavs: Perfume[];
  alternarFav: (id: string) => void;
  vistos: Perfume[];
  borrarVistos: () => void;
  filtros: Filtros;
  cambiarFiltros: (cambio: Partial<Filtros>) => void;
  ficha: FichaAbierta | null;
  abrirFicha: (id: string, lista?: Perfume[]) => void;
  cerrarFicha: () => void;
  test: TestAbierto | null;
  abrirTest: (inicial?: Respuestas) => void;
  cerrarTest: () => void;
  buscador: boolean;
  setBuscador: (v: boolean) => void;
  panelFavs: boolean;
  setPanelFavs: (v: boolean) => void;
  irAlCatalogo: () => void;
  coleccion: string;
  setColeccion: (k: string) => void;
  /** Abre una pestaña de «Nuestras colecciones» y lleva la página hasta ella */
  verColeccion: (k: string) => void;
}

const Ctx = createContext<Estado | null>(null);
export const useTienda = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTienda fuera de <TiendaProvider>");
  return c;
};

export function TiendaProvider({ children }: { children: ReactNode }) {
  const [favIds, setFavIds] = useState<string[]>(() => leer("perfumes-favs"));
  const [vistoIds, setVistoIds] = useState<string[]>(() => leer("perfumes-vistos"));
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [ficha, setFicha] = useState<FichaAbierta | null>(null);
  const [test, setTest] = useState<TestAbierto | null>(null);
  const [buscador, setBuscador] = useState(false);
  const [panelFavs, setPanelFavs] = useState(false);
  const [coleccion, setColeccion] = useState("destacados");

  useEffect(() => escribir("perfumes-favs", favIds), [favIds]);
  useEffect(() => escribir("perfumes-vistos", vistoIds), [vistoIds]);

  const favs = useMemo(() => new Set(favIds), [favIds]);
  const listaFavs = useMemo(() => favIds.map(buscarPerfume).filter((p): p is Perfume => Boolean(p)), [favIds]);
  const vistos = useMemo(() => vistoIds.map(buscarPerfume).filter((p): p is Perfume => Boolean(p)), [vistoIds]);

  const alternarFav = useCallback((id: string) => {
    const p = buscarPerfume(id);
    if (!p) return;
    setFavIds((antes) => {
      const estaba = antes.includes(id);
      const despues = estaba ? antes.filter((x) => x !== id) : [...antes, id];
      // el aviso se programa fuera del setState para no duplicarlo
      queueMicrotask(() => {
        if (estaba) {
          toast(`Quitaste ${p.nombre} de tus favoritos`, {
            id: `fav-${id}`,
            action: { label: "Deshacer", onClick: () => setFavIds((l) => (l.includes(id) ? l : [...l, id])) },
          });
        } else {
          toast(`${p.nombre} está en tus favoritos`, {
            id: `fav-${id}`,
            action: { label: "Ver favoritos", onClick: () => setPanelFavs(true) },
          });
        }
      });
      return despues;
    });
  }, []);

  const cambiarFiltros = useCallback((cambio: Partial<Filtros>) => setFiltros((f) => ({ ...f, ...cambio })), []);

  const abrirFicha = useCallback((id: string, lista?: Perfume[]) => {
    const p = buscarPerfume(id);
    if (!p) return;
    setFicha((antes) => {
      const base = lista ?? antes?.lista ?? [p];
      return { id, lista: base.some((x) => x.id === id) ? base : [p] };
    });
    setVistoIds((v) => [id, ...v.filter((x) => x !== id)].slice(0, 10));
    ponerHash(`#p-${id}`);
  }, []);
  const cerrarFicha = useCallback(() => {
    setFicha(null);
    if (location.hash.startsWith("#p-")) ponerHash(location.pathname + location.search);
  }, []);

  // Si alguien llega con el enlace de un perfume, se abre su ficha
  useEffect(() => {
    const desdeEnlace = () => {
      if (!location.hash.startsWith("#p-")) return;
      const id = decodeURIComponent(location.hash.slice(3));
      if (buscarPerfume(id)) abrirFicha(id, PERFUMES);
    };
    desdeEnlace();
    addEventListener("hashchange", desdeEnlace);
    return () => removeEventListener("hashchange", desdeEnlace);
  }, [abrirFicha]);

  const irAlCatalogo = useCallback(() => {
    irA("catalogo");
  }, []);
  const verColeccion = useCallback((k: string) => {
    setColeccion(k);
    irA("colecciones");
  }, []);

  const valor: Estado = {
    favs, listaFavs, alternarFav,
    vistos, borrarVistos: () => setVistoIds([]),
    filtros, cambiarFiltros,
    ficha, abrirFicha, cerrarFicha,
    test,
    abrirTest: (inicial = {}) => setTest({ inicial, paso: inicial.genero ? 1 : 0 }),
    cerrarTest: () => setTest(null),
    buscador, setBuscador,
    panelFavs, setPanelFavs,
    irAlCatalogo,
    coleccion, setColeccion, verColeccion,
  };
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}
