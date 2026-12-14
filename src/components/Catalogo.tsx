import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Panel } from "./Panel";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { useEsCelular } from "@/hooks/use-medida";
import { useTienda } from "@/estado";
import {
  FAMILIAS, FILTROS_INICIALES, MOMENTOS, NOTAS_POPULARES, ORDENES, ORIGENES, PERFUMES, cercanos, enGenero, fam, filtrar, origenDe, plural, reduceMotion, tituloCatalogo,
  type Filtros,
} from "@/lib/tienda";
import { Gota } from "./piezas";
import { Tarjeta } from "./Tarjeta";

gsap.registerPlugin(Flip, ScrollTrigger);
const GENEROS = [["todos", "Todos"], ["mujer", "Mujer"], ["hombre", "Hombre"], ["unisex", "Unisex"]];
const SIN_FILTROS = { familia: null, marca: null, origen: null, momento: null };
const TANDA = 20; // perfumes que se muestran de una vez

export function Catalogo() {
  const { filtros, cambiarFiltros, favs, abrirFicha } = useTienda();
  const [panel, setPanel] = useState(false);
  const [texto, setTexto] = useState(filtros.texto);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lista = useMemo(() => filtrar(filtros, favs), [filtros, favs]);
  const parecidos = useMemo(() => (lista.length ? [] : cercanos(filtros, favs)), [lista, filtros, favs]);
  const grid = useRef<HTMLDivElement>(null);

  /* ---- Se muestran por tandas: al cambiar los filtros vuelve a la primera ---- */
  const firmaFiltros = lista.map((p) => p.id).join(",");
  const [tanda, setTanda] = useState({ firma: firmaFiltros, n: TANDA });
  if (tanda.firma !== firmaFiltros) setTanda({ firma: firmaFiltros, n: TANDA });
  const visibles = lista.slice(0, tanda.n);
  const faltan = lista.length - visibles.length;

  // El texto de la búsqueda se sincroniza si otro lugar lo cambia (ej. "Quitar todo")
  const [textoVisto, setTextoVisto] = useState(filtros.texto);
  if (filtros.texto !== textoVisto) { setTextoVisto(filtros.texto); setTexto(filtros.texto); }

  /* ---- Flip: al filtrar, las tarjetas que quedan se deslizan a su nuevo lugar ---- */
  const firma = visibles.map((p) => p.id).join(",");
  const firmaAnterior = useRef(firma);
  const estadoFlip = useRef<Flip.FlipState | null>(null);
  if (firma !== firmaAnterior.current && grid.current && !estadoFlip.current && !reduceMotion()) {
    // se toma la foto de dónde estaba cada tarjeta ANTES de que React cambie la lista
    estadoFlip.current = Flip.getState(grid.current.querySelectorAll(".tarjeta"));
  }
  useLayoutEffect(() => {
    if (firma === firmaAnterior.current) return;
    firmaAnterior.current = firma;
    const antes = estadoFlip.current;
    estadoFlip.current = null;
    // la página cambió de alto: las animaciones de más abajo recalculan dónde empiezan
    if (!antes || !grid.current) { ScrollTrigger.refresh(); return; }
    const tarjetas = grid.current.querySelectorAll(".tarjeta");
    gsap.set(tarjetas, { clearProps: "opacity,visibility,transform" });
    Flip.from(antes, {
      targets: tarjetas,
      duration: 0.55,
      ease: "power3.inOut",
      stagger: 0.012,
      absoluteOnLeave: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.45, delay: 0.15 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [firma]);

  /* ---- Primera vez: las tarjetas suben por tandas al aparecer ---- */
  useLayoutEffect(() => {
    if (reduceMotion() || !grid.current) return;
    const tarjetas = gsap.utils.toArray<HTMLElement>(grid.current.querySelectorAll(".tarjeta"));
    gsap.set(tarjetas, { autoAlpha: 0, y: 40 });
    const mostrar = (lote: Element[]) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true, clearProps: "transform,opacity,visibility" });
    // si se pasa de largo (salto al final, enlace) igual se muestran, sin esperar a que entren
    const ya = (lote: Element[]) => gsap.set(lote, { autoAlpha: 1, y: 0, overwrite: true, clearProps: "transform,opacity,visibility" });
    const lotes = ScrollTrigger.batch(tarjetas, { start: "top 95%", onEnter: mostrar, onEnterBack: mostrar, onLeave: ya, onLeaveBack: () => {} });
    return () => lotes.forEach((t) => t.kill());
  }, []);

  /* ---- En el celular la barra se esconde al bajar y vuelve al subir: más espacio para los perfumes ---- */
  const esCelular = useEsCelular();
  const [barraOculta, setBarraOculta] = useState(false);
  useEffect(() => {
    if (!esCelular) { setBarraOculta(false); return; }
    let y0 = scrollY;
    const alMover = () => {
      const y = scrollY, d = y - y0;
      if (Math.abs(d) < 12) return;
      y0 = y;
      const dentro = (grid.current?.getBoundingClientRect().top ?? 1) < 0; // ya se pasó el inicio del catálogo
      const escribiendo = document.activeElement?.matches("#catalogo input");
      setBarraOculta(d > 0 && dentro && !escribiendo);
    };
    addEventListener("scroll", alMover, { passive: true });
    return () => removeEventListener("scroll", alMover);
  }, [esCelular]);

  /* ---- Filtros activos, cada uno con su ✕ ---- */
  const activos: [keyof Filtros, string][] = [];
  if (filtros.soloFav) activos.push(["soloFav", "Tus favoritos"]);
  if (filtros.texto.trim()) activos.push(["texto", `«${filtros.texto.trim()}»`]);
  if (filtros.origen) activos.push(["origen", ORIGENES[filtros.origen].nombre]);
  if (filtros.familia) activos.push(["familia", fam(filtros.familia).nombre]);
  if (filtros.momento) activos.push(["momento", MOMENTOS[filtros.momento]]);
  if (filtros.marca) activos.push(["marca", filtros.marca]);
  const nPanel = (["origen", "familia", "momento", "marca"] as const).filter((k) => filtros[k]).length;
  const quitar = (k: keyof Filtros) => cambiarFiltros({ [k]: k === "texto" ? "" : k === "soloFav" ? false : null });

  return (
    <main id="catalogo" className="contenedor pt-[clamp(3.5rem,8vw,6.5rem)] pb-16">
      <div className="mb-5 flex flex-wrap items-baseline gap-x-3.5">
        <h2 className="ancho text-[clamp(2rem,4.4vw,3.6rem)] leading-none font-extrabold tracking-[-.02em]">{tituloCatalogo(filtros)}</h2>
        <p className="text-muted-foreground tabular-nums" aria-live="polite">{plural(lista.length, "perfume", "perfumes")}</p>
      </div>

      {/* Barra del catálogo: una sola fila que acompaña al bajar */}
      <div
        onFocusCapture={() => setBarraOculta(false)}
        className={cn(
          "sticky top-(--top-alto) z-20 -mx-(--margen) flex items-center gap-2 bg-background/90 px-(--margen) py-3 backdrop-blur-md transition-[translate,opacity] duration-400 ease-suave max-md:flex-wrap max-md:py-2.5",
          barraOculta && "pointer-events-none -translate-y-[calc(100%+var(--top-alto))] opacity-0",
        )}
      >
        <label className="relative block min-w-0 flex-1 max-md:basis-full">
          <span className="sr-only">Buscar perfume</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-[19px] -translate-y-1/2 text-muted-foreground" strokeWidth={1.8} />
          <input
            type="search"
            value={texto}
            autoComplete="off"
            placeholder="Busca por nombre, marca o nota"
            onChange={(e) => {
              const v = e.target.value;
              setTexto(v);
              clearTimeout(espera.current);
              espera.current = setTimeout(() => cambiarFiltros({ texto: v }), 160);
            }}
            className="h-[46px] w-full rounded-full border-[1.5px] border-transparent bg-white pr-4 pl-11 outline-none transition-colors placeholder:text-[#8b8a85] focus:border-black"
          />
        </label>
        <ToggleGroup
          type="single"
          value={filtros.genero}
          onValueChange={(v) => v && cambiarFiltros({ genero: v, marca: null })}
          aria-label="Para quién"
          className="h-[46px] rounded-full bg-white p-1 max-md:min-w-0 max-md:flex-1"
        >
          {GENEROS.map(([v, t]) => (
            <ToggleGroupItem
              key={v}
              value={v}
              className="h-[38px] rounded-full! px-4 text-[.92rem] font-medium text-muted-foreground data-[state=on]:bg-black data-[state=on]:text-white max-md:flex-1 max-md:px-1 max-md:text-[.84rem]"
            >
              {t}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <button
          onClick={() => setPanel(true)}
          className="group/f inline-flex h-[46px] flex-none items-center gap-2 rounded-full bg-white px-4 text-[.92rem] font-semibold transition-colors hover:bg-black hover:text-white"
        >
          <SlidersHorizontal className="size-5" strokeWidth={1.7} />
          <span className="max-md:sr-only">Filtros</span>
          {nPanel > 0 && <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-black px-1.5 text-xs text-white group-hover/f:bg-white group-hover/f:text-black">{nPanel}</span>}
        </button>
        <Select value={filtros.orden} onValueChange={(v) => cambiarFiltros({ orden: v })}>
          <SelectTrigger aria-label="Ordenar" className="h-[46px]! flex-none gap-2 rounded-full border-0 bg-white px-4 text-[.92rem] font-semibold shadow-none max-md:hidden">
            <span className="font-medium text-muted-foreground">Ordenar</span>
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" className="rounded-2xl">
            {Object.entries(ORDENES).map(([k, t]) => (
              <SelectItem key={k} value={k} className="rounded-xl py-2">{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {activos.length > 0 && (
        <div className="mt-1 mb-1 flex flex-wrap items-center gap-1.5">
          {activos.map(([k, t]) => (
            <button
              key={k}
              onClick={() => quitar(k)}
              aria-label={`Quitar filtro ${t}`}
              className="group/a inline-flex h-[34px] items-center gap-1.5 rounded-full bg-black pr-2.5 pl-3.5 text-[.86rem] font-medium text-white"
            >
              {t}
              <X className="size-4 opacity-75 group-hover/a:opacity-100" strokeWidth={2} />
            </button>
          ))}
          {activos.length > 1 && (
            <button onClick={() => cambiarFiltros({ ...SIN_FILTROS, texto: "", soloFav: false })} className="ml-1.5 text-[.92rem] font-medium text-muted-foreground underline underline-offset-[3px] hover:text-black">
              Quitar todo
            </button>
          )}
        </div>
      )}

      <div
        ref={grid}
        className="relative mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-x-[clamp(.6rem,1.5vw,1.25rem)] gap-y-[clamp(1.4rem,2.5vw,2.2rem)] max-md:grid-cols-2 max-md:gap-x-2.5 max-md:gap-y-6"
      >
        {visibles.map((p) => (
          <Tarjeta key={p.id} p={p} onAbrir={() => abrirFicha(p.id, lista)} />
        ))}
      </div>
      {faltan > 0 && (
        <div className="mt-12 grid justify-items-center gap-4 text-center">
          <p className="text-[.95rem] text-muted-foreground tabular-nums">
            Viendo {visibles.length} de {lista.length}
          </p>
          <div aria-hidden="true" className="h-[3px] w-[min(240px,60vw)] overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-black transition-[width] duration-500 ease-suave" style={{ width: `${(visibles.length / lista.length) * 100}%` }} />
          </div>
          <Button
            variant="outline"
            className="mt-2 h-12 rounded-full border-[1.5px] border-black bg-transparent px-7 font-semibold text-black hover:bg-black hover:text-white"
            onClick={() => setTanda((t) => ({ ...t, n: t.n + TANDA }))}
          >
            Ver {Math.min(faltan, TANDA)} más
          </Button>
        </div>
      )}
      {!lista.length && parecidos.length > 0 && (
        <section aria-labelledby="parecidos-titulo" className="mt-2">
          <h3 id="parecidos-titulo" className="ancho text-[1.35rem] font-extrabold">Ninguno tiene todo eso junto</h3>
          <p className="mt-1 text-muted-foreground">Estos tienen parte de lo que buscas:</p>
          <div className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-x-[clamp(.6rem,1.5vw,1.25rem)] gap-y-[clamp(1.4rem,2.5vw,2.2rem)] max-md:grid-cols-2 max-md:gap-x-2.5 max-md:gap-y-6">
            {parecidos.map((p) => (
              <Tarjeta key={p.id} p={p} onAbrir={() => abrirFicha(p.id, parecidos)} />
            ))}
          </div>
        </section>
      )}
      {!lista.length && !parecidos.length && (
        <div className="grid justify-items-center gap-5 px-4 py-14 text-center">
          <p className="text-muted-foreground">
            {filtros.texto.trim() ? <>No encontramos «{filtros.texto.trim()}» en el catálogo.</> : "Ningún perfume coincide con esos filtros."}
          </p>
          {filtros.texto.trim() && (
            <div className="grid justify-items-center gap-2.5">
              <p className="text-[.92rem] font-semibold">Prueba con una nota</p>
              <div className="flex max-w-[34rem] flex-wrap justify-center gap-1.5">
                {NOTAS_POPULARES.map((n) => (
                  <button
                    key={n}
                    onClick={() => cambiarFiltros({ texto: n })}
                    className="h-9 rounded-full bg-white px-3.5 text-[.88rem] font-medium shadow-[inset_0_0_0_1px_var(--border)] transition-colors hover:bg-black hover:text-white"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}
          <Button variant="outline" className="h-12 rounded-full border-[1.5px] border-black bg-transparent px-6 font-semibold text-black" onClick={() => cambiarFiltros({ ...FILTROS_INICIALES, orden: filtros.orden })}>
            Quitar filtros
          </Button>
        </div>
      )}

      <PanelFiltros abierto={panel} setAbierto={setPanel} total={lista.length} />
    </main>
  );
}

function Chip({ on, onClick, children, n }: { on: boolean; onClick: () => void; children: React.ReactNode; n?: number }) {
  return (
  <button
    aria-pressed={on}
    onClick={onClick}
    className="inline-flex h-9 flex-none items-center gap-2 rounded-full px-3.5 text-[.88rem] shadow-[inset_0_0_0_1px_var(--border)] transition-[background-color,color,box-shadow] hover:shadow-[inset_0_0_0_1px_#000] aria-pressed:bg-black aria-pressed:text-white aria-pressed:shadow-none"
  >
    {children}
    {n != null && <span className={cn("text-[.8rem]", on ? "text-white/65" : "text-muted-foreground")}>{n}</span>}
  </button>
  );
}
function Grupo({ titulo, children, className }: { titulo: string; children: React.ReactNode; className?: string }) {
  return (
  <section className={cn("border-b border-border py-4 last:border-0", className)}>
    <h3 className="mb-3 font-bold">{titulo}</h3>
    <div role="group" aria-label={titulo} className="flex flex-wrap gap-1.5">{children}</div>
  </section>
  );
}

/* ---------- Panel de filtros: lateral en computadora, desde abajo en el celular ---------- */
function PanelFiltros({ abierto, setAbierto, total }: { abierto: boolean; setAbierto: (v: boolean) => void; total: number }) {
  const { filtros, cambiarFiltros, favs, irAlCatalogo } = useTienda();
  const celular = useEsCelular();
  // cuántos perfumes quedarían si cambias SOLO este filtro
  const cuantos = (cambio: Partial<Filtros>) => filtrar({ ...filtros, ...cambio }, favs).length;
  const alternar = (k: "origen" | "familia" | "momento" | "marca", v: string) => cambiarFiltros({ [k]: filtros[k] === v ? null : v, ...(k === "origen" ? { marca: null } : {}) });

  const marcas: Record<string, number> = {};
  PERFUMES.filter((p) => enGenero(p, filtros.genero) && (!filtros.origen || origenDe(p) === filtros.origen)).forEach((p) => (marcas[p.marca] = (marcas[p.marca] || 0) + 1));

  return (
    <Panel
      abierto={abierto}
      cambiar={setAbierto}
      titulo="Filtros"
      descripcion="Elige colección, aroma, momento y marca"
      descripcionOculta
      pieClassName="grid grid-cols-[auto_1fr]"
      pie={
        <>
          <Button variant="outline" className="h-12 rounded-full border-[1.5px] border-black px-5 font-semibold" onClick={() => cambiarFiltros(SIN_FILTROS)}>
            Quitar filtros
          </Button>
          <Button className="h-12 rounded-full font-semibold" disabled={!total} onClick={() => { setAbierto(false); irAlCatalogo(); }}>
            {total ? `Ver ${plural(total, "perfume", "perfumes")}` : "Ningún perfume con estos filtros"}
          </Button>
        </>
      }
    >
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-6">
          <Grupo titulo="Colección">
            {Object.entries(ORIGENES).map(([k, o]) => (
              <Chip key={k} on={filtros.origen === k} n={cuantos({ origen: k, marca: null })} onClick={() => alternar("origen", k)}>{o.nombre}</Chip>
            ))}
          </Grupo>
          <Grupo titulo="Aroma">
            {Object.keys(FAMILIAS)
              .map((k) => [k, cuantos({ familia: k })] as const)
              .filter(([k, n]) => n || filtros.familia === k)
              .map(([k, n]) => (
                <Chip key={k} on={filtros.familia === k} n={n} onClick={() => alternar("familia", k)}>
                  <Gota color={FAMILIAS[k].luz} />
                  {FAMILIAS[k].nombre}
                </Chip>
              ))}
          </Grupo>
          <Grupo titulo="Cuándo lo vas a usar">
            {Object.entries(MOMENTOS).map(([k, t]) => (
              <Chip key={k} on={filtros.momento === k} n={cuantos({ momento: k })} onClick={() => alternar("momento", k)}>{t}</Chip>
            ))}
          </Grupo>
          <Grupo titulo="Marca">
            {Object.entries(marcas)
              .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
              .map(([m, n]) => (
                <Chip key={m} on={filtros.marca === m} n={n} onClick={() => alternar("marca", m)}>{m}</Chip>
              ))}
          </Grupo>
          {celular && (
            <Grupo titulo="Ordenar">
              {Object.entries(ORDENES).map(([k, t]) => (
                <Chip key={k} on={filtros.orden === k} onClick={() => cambiarFiltros({ orden: k })}>{t}</Chip>
              ))}
            </Grupo>
          )}
        </div>
    </Panel>
  );
}
