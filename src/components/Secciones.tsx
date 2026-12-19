import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Perfume } from "@/data/tipos";
import { useTienda } from "@/estado";
import {
  DESTACADOS, FAMILIAS, FAMILIAS_CON_PERFUMES, ORIGENES, PERFUMES, TIENDA, buscarPerfume, deFamilia, elegirPara, enGenero, muestraFamilia,
  SELECCIONES, notasFrecuentes, origenDe, plural, reduceMotion, tieneTono, varsFamilia, varsTono,
} from "@/lib/tienda";
import { Frasco, Gota } from "./piezas";
import { Tarjeta } from "./Tarjeta";

/** Título en dos voces: lo que nombra en mayúsculas estrechas, el tono en itálica */
export function Titulo({ titular, cursiva, id, className }: { titular: string; cursiva?: string; id?: string; className?: string }) {
  return (
    <h2 id={id} className={cn("titulo-bloque text-balance", className)}>
      <span className="titular">{titular}</span>
      {cursiva && <> <span className="cursiva text-carmin">{cursiva}</span></>}
    </h2>
  );
}

export function Bloque({ titulo, cursiva, id, ancla, accion, children, className }: { titulo: string; cursiva?: string; id: string; ancla?: string; accion?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section id={ancla} aria-labelledby={id} className={cn("contenedor pt-[clamp(4rem,9vw,7.5rem)]", className)}>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <Titulo id={id} titular={titulo} cursiva={cursiva} />
        {accion}
      </div>
      {children}
    </section>
  );
}

/* ---------- ¿Para quién buscas? ----------
   Tres filas grandes, como un índice de revista: el nombre en mayúsculas estrechas,
   cuántos perfumes hay en itálica y sus frascos en abanico. Al pasar (o tocar),
   la fila se llena de vino desde abajo, igual que el menú. */
export function ParaQuien() {
  const { cambiarFiltros, irAlCatalogo } = useTienda();
  const raiz = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.utils.toArray<HTMLElement>(".js-puerta").forEach((fila) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: fila, start: "top 88%", toggleActions: "play none none none" } });
      tl.fromTo(fila.querySelector(".js-puerta-nombre"), { yPercent: 105 }, { yPercent: 0, duration: 0.9, ease: "expo.out" })
        .fromTo(fila.querySelector(".js-puerta-cuenta"), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.25)
        .fromTo(fila.querySelectorAll(".js-abanico img"), { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07, ease: "back.out(1.4)" }, 0.1);
    });
  }, { scope: raiz });

  const puertas = ([["mujer", "Para ella"], ["hombre", "Para él"], ["unisex", "Unisex"]] as const).map(([g, t]) => {
    // los elegidos en TIENDA.puertas; si faltan, los primeros con foto de ese género
    const elegidos = (TIENDA.puertas?.[g] || []).map(buscarPerfume).filter((p): p is Perfume => Boolean(p?.imagen));
    const lista = elegidos.length >= 3 ? elegidos : PERFUMES.filter((p) => p.genero === g && p.imagen && tieneTono(p)).slice(0, 3);
    const n = PERFUMES.filter((p) => (g === "unisex" ? p.genero === "unisex" : enGenero(p, g))).length;
    return { g, t, n, frascos: lista.slice(0, 3) };
  });
  const giro = [
    "-rotate-8 translate-y-[4%] group-hover:-rotate-[14deg] group-hover:-translate-x-[8%] group-focus-visible:-rotate-[14deg]",
    "z-[1] h-full group-hover:-translate-y-[6%] group-focus-visible:-translate-y-[6%]",
    "rotate-8 translate-y-[4%] group-hover:rotate-[14deg] group-hover:translate-x-[8%] group-focus-visible:rotate-[14deg]",
  ];

  return (
    <Bloque titulo="¿Para quién" cursiva="buscas?" id="para-titulo">
      <div ref={raiz} className="border-t border-vino/25">
        {puertas.map((x) => (
          <button
            key={x.g}
            onClick={() => { cambiarFiltros({ genero: x.g, soloFav: false, marca: null, familia: null, origen: null, momento: null }); irAlCatalogo(); }}
            className="js-puerta group relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden border-b border-vino/25 px-[clamp(.25rem,2vw,2rem)] py-[clamp(.9rem,2.2vw,1.6rem)] text-left outline-offset-[-3px]"
          >
            {/* el vino que sube al pasar */}
            <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-vino transition-transform duration-500 ease-suave group-hover:scale-y-100 group-focus-visible:scale-y-100 group-active:scale-y-100 motion-reduce:transition-none" />
            <span className="relative grid gap-x-5 gap-y-1 md:flex md:items-baseline">
              {/* el recorte deja aire arriba para los acentos (Él) */}
              <span className="-mt-[.16em] block overflow-hidden pt-[.16em] pb-[.06em] text-[clamp(2.7rem,9vw,8rem)]">
                <span className="js-puerta-nombre titular block text-foreground transition-colors duration-400 group-hover:text-oro group-focus-visible:text-oro group-active:text-oro">
                  {x.t}
                </span>
              </span>
              <span className="js-puerta-cuenta cursiva text-[clamp(1.1rem,2.1vw,1.9rem)] text-carmin transition-colors duration-400 group-hover:text-oro-claro group-focus-visible:text-oro-claro group-active:text-oro-claro">
                {x.n} perfumes
              </span>
            </span>
            <span className="js-abanico relative flex h-[clamp(96px,12vw,180px)] w-[clamp(112px,19vw,290px)] items-end justify-center">
              {x.frascos.map((p, i) => (
                <Frasco key={p.id} p={p} alt="" className={cn("-mx-[5%] h-[86%] w-[38%] drop-shadow-[0_14px_14px_rgba(0,0,0,.2)] transition-transform duration-500 ease-suave", giro[i])} />
              ))}
            </span>
          </button>
        ))}
      </div>
    </Bloque>
  );
}

/* ---------- Riel de tarjetas con flechas ---------- */
export function Riel({ lista, chica = false, onAbrir }: { lista: Perfume[]; chica?: boolean; onAbrir: (p: Perfume) => void }) {
  return (
    <Carousel opts={{ align: "start", dragFree: true }} className="group/riel">
      <CarouselContent className="-ml-[clamp(.6rem,1.5vw,1.25rem)] pb-2">
        {lista.map((p) => (
          <CarouselItem
            key={p.id}
            className={cn(
              "pl-[clamp(.6rem,1.5vw,1.25rem)]",
              chica ? "basis-[38%] sm:basis-1/4 lg:basis-[14%]" : "basis-[62%] sm:basis-1/3 lg:basis-1/4",
            )}
          >
            <Tarjeta p={p} chica={chica} onAbrir={() => onAbrir(p)} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="top-[38%] left-3 size-11 border-0 bg-card shadow-md disabled:hidden max-md:hidden" />
      <CarouselNext className="top-[38%] right-3 size-11 border-0 bg-card shadow-md disabled:hidden max-md:hidden" />
    </Carousel>
  );
}

/* ---------- Galería curva: las tarjetas se doblan como el interior de un cilindro ---------- */
export function Galeria({ lista, onAbrir, cinta, ocasiones }: { lista: Perfume[]; onAbrir: (p: Perfume) => void; cinta: string; ocasiones?: Record<string, string> }) {
  const [api, setApi] = useState<CarouselApi>();
  const corrida = useRef<SVGTextPathElement>(null);

  const curvar = useCallback((a: NonNullable<CarouselApi>) => {
    const vista = a.rootNode().getBoundingClientRect();
    const centro = vista.left + vista.width / 2, mitad = vista.width / 2;
    const quieto = reduceMotion();
    a.slideNodes().forEach((nodo) => {
      const r = nodo.getBoundingClientRect();
      const d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - centro) / mitad));
      const cara = nodo.firstElementChild as HTMLElement;
      cara.style.transform = quieto ? "" : `perspective(1100px) rotateY(${(-d * 30).toFixed(2)}deg) scale(${(1 + 0.2 * d * d).toFixed(3)})`;
    });
    // la cinta de texto corre con el carrusel
    corrida.current?.setAttribute("startOffset", `${(-a.scrollProgress() * 38).toFixed(2)}%`);
  }, []);

  useEffect(() => {
    if (!api) return;
    curvar(api);
    api.on("scroll", curvar).on("reInit", curvar).on("resize", curvar);
    return () => { api.off("scroll", curvar).off("reInit", curvar).off("resize", curvar); };
  }, [api, curvar]);

  return (
    <div className="relative">
      <Carousel setApi={setApi} opts={{ align: "center", dragFree: true, startIndex: Math.min(2, lista.length - 1) }} className="group/riel -mx-(--margen)">
        <CarouselContent className="-ml-[clamp(.5rem,1.4vw,1.2rem)] py-[4%] [transform-style:preserve-3d]">
          {lista.map((p) => (
            <CarouselItem key={p.id} className="basis-[56%] pl-[clamp(.5rem,1.4vw,1.2rem)] sm:basis-[32%] lg:basis-[19%]">
              <div className="origin-center will-change-transform">
                <button
                  onClick={() => onAbrir(p)}
                  style={varsTono(p)}
                  aria-label={`Ver ${p.nombre} de ${p.marca}`}
                  className="group/g grid w-full gap-2.5 text-left"
                >
                  <span className="grid aspect-[3/4] place-items-center bg-celda p-[14%] transition-colors duration-400 [grid-template:minmax(0,1fr)/minmax(0,1fr)] group-hover/g:bg-celda-h">
                    <Frasco p={p} alt="" className="drop-shadow-[0_16px_16px_rgba(40,10,10,.18)] transition-transform duration-500 ease-suave group-hover/g:-translate-y-2" />
                  </span>
                  <span className="grid leading-tight">
                    <span className="cursiva text-[1.2rem]">{p.nombre}</span>
                    <span className="text-[.8rem] text-muted-foreground">{p.marca}</span>
                    {ocasiones?.[p.id] && <span className="mt-1 text-[.8rem] font-semibold text-ambar">{ocasiones[p.id]}</span>}
                  </span>
                </button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="top-[42%] left-[calc(var(--margen)+.5rem)] size-12 border-0 bg-vino text-primary-foreground shadow-none hover:bg-carmin hover:text-primary-foreground disabled:hidden max-md:hidden" />
        <CarouselNext className="top-[42%] right-[calc(var(--margen)+.5rem)] size-12 border-0 bg-vino text-primary-foreground shadow-none hover:bg-carmin hover:text-primary-foreground disabled:hidden max-md:hidden" />
      </Carousel>
      {/* Cinta curva: las marcas de esta colección, escritas sobre una sonrisa */}
      <svg aria-hidden="true" viewBox="0 0 1000 110" preserveAspectRatio="none" className="pointer-events-none mt-3 block h-[clamp(56px,8vw,110px)] w-full overflow-visible">
        <path id="galeria-cinta" d="M-40,10 Q500,120 1040,10" fill="none" />
        <text className="cursiva" fontSize="30" fill="var(--carmin)">
          <textPath ref={corrida} href="#galeria-cinta">{`${cinta} ✦ `.repeat(6)}</textPath>
        </text>
      </svg>
    </div>
  );
}

/* ---------- Colecciones por origen ---------- */
type Pestana = { k: string; t: string; lista: () => Perfume[]; frase?: string; ocasiones?: Record<string, string> };
const PESTANAS: Pestana[] = [
  { k: "destacados", t: "Los más pedidos", lista: () => DESTACADOS },
  ...SELECCIONES.map((s) => ({ k: s.id, t: s.nombre, lista: () => s.lista, frase: s.frase, ocasiones: s.ocasiones })),
  ...Object.entries(ORIGENES).map(([k, o]) => ({ k, t: o.nombre, lista: () => PERFUMES.filter((p) => origenDe(p) === k) })),
];
export function Colecciones() {
  const { abrirFicha, cambiarFiltros, irAlCatalogo, abrirTest, coleccion: k, setColeccion: setK } = useTienda();
  const pestana = PESTANAS.find((x) => x.k === k) ?? PESTANAS[0];
  // Si la pestaña se abre desde el menú o el pie, la fila (que se desliza en el celular) la deja a la vista
  const fila = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = fila.current, activa = el?.querySelector<HTMLElement>('[data-state="active"]');
    if (!el || !activa) return;
    const r = activa.getBoundingClientRect(), f = el.getBoundingClientRect();
    el.scrollLeft += r.left + r.width / 2 - (f.left + f.width / 2);
  }, [k]);
  const lista = pestana.lista();
  return (
    <Bloque
      titulo="Nuestras"
      cursiva="colecciones"
      id="col-titulo"
      ancla="colecciones"
      accion={
        <Tabs value={k} onValueChange={setK} className="max-w-full">
          <TabsList ref={fila} className="sin-barra h-auto max-w-full justify-start overflow-x-auto rounded-full bg-card p-1">
            {PESTANAS.map((x) => (
              <TabsTrigger key={x.k} value={x.k} aria-controls="col-panel" className="h-auto flex-none rounded-full px-4 py-2 text-[.92rem] text-muted-foreground data-[state=active]:bg-vino data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">
                {x.t}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      }
    >
      <div id="col-panel" role="tabpanel" aria-label={pestana.t}>
        {pestana.frase && <p className="max-w-[46ch] text-[1.05rem] text-muted-foreground">{pestana.frase}</p>}
        <Galeria key={k} lista={lista.slice(0, 12)} ocasiones={pestana.ocasiones} onAbrir={(p) => abrirFicha(p.id, lista)} cinta={[...new Set(lista.slice(0, 12).map((p) => p.marca))].join(" ✦ ")} />
      </div>
      {pestana.ocasiones ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button
            className="h-12 rounded-full bg-vino px-6 font-semibold text-primary-foreground hover:bg-carmin"
            onClick={() => abrirTest({ genero: "mujer" })}
          >
            Hacer el test de aroma
          </Button>
          <p className="max-w-[38ch] text-[.95rem] text-muted-foreground">Cuatro preguntas para afinar la elección según sus gustos.</p>
        </div>
      ) : (
      <Button
        variant="outline"
        className="mt-2 h-12 rounded-full border-[1.5px] border-vino bg-transparent px-6 font-semibold text-vino hover:bg-vino hover:text-primary-foreground"
        onClick={() => {
          const deOrigen = k in ORIGENES;
          cambiarFiltros({ genero: "todos", familia: null, marca: null, soloFav: false, momento: null, origen: deOrigen ? k : null });
          irAlCatalogo();
        }}
      >
        {!(k in ORIGENES) ? "Ver todo el catálogo" : `Ver los ${lista.length} perfumes ${k === "nicho" ? "de nicho" : pestana.t.toLowerCase()}`}
      </Button>
      )}
    </Bloque>
  );
}

/* ---------- Explora por aroma ---------- */
export function Aromas() {
  const { abrirFicha, cambiarFiltros, irAlCatalogo } = useTienda();
  const [k, setK] = useState(FAMILIAS_CON_PERFUMES.includes("gourmand") ? "gourmand" : FAMILIAS_CON_PERFUMES[0]);
  const panel = useRef<HTMLDivElement>(null);
  const f = FAMILIAS[k], total = deFamilia(k).length;

  // Los frascos de la familia nueva suben en cascada
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".js-aroma-frasco", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.06, ease: "power3.out" });
    gsap.fromTo(".js-aroma-texto > *", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" });
  }, { scope: panel, dependencies: [k] });

  const mover = (paso: number) => {
    const i = (FAMILIAS_CON_PERFUMES.indexOf(k) + paso + FAMILIAS_CON_PERFUMES.length) % FAMILIAS_CON_PERFUMES.length;
    setK(FAMILIAS_CON_PERFUMES[i]);
    document.getElementById(`tab-${FAMILIAS_CON_PERFUMES[i]}`)?.focus();
  };

  return (
    <Bloque titulo="Explora" cursiva="por aroma" id="aromas-titulo">
      <div className="grid grid-cols-[minmax(250px,.75fr)_2fr] gap-[clamp(1rem,3vw,2.5rem)] max-lg:grid-cols-1">
        <div
          role="tablist"
          aria-label="Familias de aroma"
          aria-orientation="vertical"
          onKeyDown={(e) => {
            if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
            e.preventDefault();
            mover(e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1);
          }}
          className="sin-barra flex flex-col border-t border-border max-lg:-mx-(--margen) max-lg:flex-row max-lg:gap-1.5 max-lg:overflow-x-auto max-lg:border-0 max-lg:px-(--margen)"
        >
          {FAMILIAS_CON_PERFUMES.map((x) => {
            const sel = x === k;
            return (
              <button
                key={x}
                id={`tab-${x}`}
                role="tab"
                aria-selected={sel}
                aria-controls="aromas-panel"
                tabIndex={sel ? 0 : -1}
                onClick={() => setK(x)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setK(x)}
                className={cn(
                  "group/aroma cursiva grid grid-cols-[auto_1fr_auto] items-center gap-3.5 border-b border-border px-1 py-3 text-left text-[clamp(1.35rem,2.2vw,2rem)] leading-tight text-muted-foreground transition-[color,padding] duration-300 ease-suave hover:text-vino",
                  sel && "pl-3.5 text-carmin",
                  "max-lg:flex-none max-lg:gap-2 max-lg:rounded-full max-lg:border-0 max-lg:px-4 max-lg:py-2 max-lg:text-[1.1rem] max-lg:text-foreground max-lg:shadow-[inset_0_0_0_1px_var(--border)]",
                  sel && "max-lg:bg-vino max-lg:pl-4 max-lg:text-white max-lg:shadow-none",
                )}
              >
                <Gota color={FAMILIAS[x].luz} className={cn("size-3 transition-transform duration-300 max-lg:size-2.5", sel && "scale-160 max-lg:scale-100")} />
                <span>{FAMILIAS[x].nombre}</span>
                <span className={cn("font-sans text-[.85rem] font-medium not-italic tabular-nums", sel ? "max-lg:text-white/65" : "max-lg:text-muted-foreground")}>{deFamilia(x).length}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={panel}
          id="aromas-panel"
          role="tabpanel"
          aria-labelledby={`tab-${k}`}
          style={varsFamilia(k)}
          className="relative grid min-h-[540px] grid-rows-[auto_1fr] gap-6 overflow-hidden rounded-[28px] bg-(--c) p-[clamp(1.3rem,3vw,2.4rem)] text-(--t) transition-colors duration-600 ease-suave max-lg:min-h-0 max-md:rounded-[22px]"
        >
          <div className="js-aroma-texto grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 max-md:grid-cols-1">
            <h3 className="cursiva text-[clamp(2.4rem,4.6vw,4rem)] leading-[.95]">{f.nombre}</h3>
            <p className="col-start-1 text-[1.1rem] text-[color-mix(in_srgb,var(--t)_75%,#000)]">{f.frase}</p>
            <p className="col-start-1 mt-4 text-[.85rem] font-semibold text-[color-mix(in_srgb,var(--t)_85%,#000)]">Las notas que más se repiten</p>
            <p className="col-start-1 mt-1.5 flex flex-wrap gap-1.5">
              {notasFrecuentes(k).map((n) => (
                <span key={n} className="rounded-full bg-white/55 px-3 py-1 text-[.88rem] text-foreground">{n}</span>
              ))}
            </p>
            <Button
              className="col-start-2 row-span-2 row-start-1 h-12 rounded-full px-6 font-semibold max-md:order-last max-md:col-start-1 max-md:row-auto max-md:mt-4 max-md:justify-self-start"
              onClick={() => { cambiarFiltros({ genero: "todos", familia: k, marca: null, origen: null, momento: null, soloFav: false }); irAlCatalogo(); }}
            >
              Ver {plural(total, "perfume", "perfumes")}
            </Button>
          </div>
          <div className="grid grid-cols-5 items-end gap-[clamp(.4rem,1.2vw,1rem)] max-md:sin-barra max-md:-mx-[1.3rem] max-md:flex max-md:gap-3 max-md:overflow-x-auto max-md:px-[1.3rem] max-md:pb-1">
            {muestraFamilia(k, 5).map((p) => (
              <button
                key={p.id}
                onClick={() => abrirFicha(p.id, deFamilia(k))}
                aria-label={`Ver ${p.nombre} de ${p.marca}`}
                className="js-aroma-frasco group/fr grid justify-items-center gap-2 text-center max-md:flex-[0_0_112px]"
              >
                <span className="grid h-[clamp(150px,19vw,250px)] w-full transition-transform duration-450 ease-suave [grid-template:minmax(0,1fr)/minmax(0,1fr)] group-hover/fr:-translate-y-2.5 max-md:h-[150px]">
                  <Frasco p={p} alt="" className="object-bottom drop-shadow-[0_16px_16px_rgba(0,0,0,.18)]" />
                </span>
                <span className="text-[.85rem] leading-tight font-semibold text-foreground">{p.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Bloque>
  );
}

/* ---------- Invitación al test: la primera pregunta ya está en la página ---------- */
export function Invitacion() {
  const { abrirTest } = useTienda();
  const [activo, setActivo] = useState<string | null>(null);
  const cartas = (
    [["mujer", "Para ella"], ["unisex", "Unisex"], ["hombre", "Para él"]] as const
  ).map(([g, t]) => ({ g, t, p: elegirPara(g) }));
  const pos: Record<string, string> = {
    mujer: "[--x:-158px] [--r:-9deg] max-md:[--x:-104px]",
    unisex: "[--y:-24px] z-[2]",
    hombre: "[--x:158px] [--r:9deg] max-md:[--x:104px]",
  };
  const cartaDe: Record<string, string> = { mujer: "mujer", hombre: "hombre", todos: "unisex" };

  return (
    <section className="contenedor pt-[clamp(3.5rem,8vw,6.5rem)]">
      <div className="relative grid grid-cols-[1.1fr_1fr] items-center gap-8 overflow-hidden rounded-[6px] bg-vino p-[clamp(2rem,5vw,4rem)] text-white max-md:grid-cols-1 max-md:gap-4 max-md:rounded-[22px]">
        <div>
          <h2 className="titulo-bloque mb-4 text-balance"><span className="titular">¿No sabes</span> <span className="cursiva text-oro">cuál elegir?</span></h2>
          <p className="max-w-[34ch] text-[1.05rem] text-white/70">Cuatro preguntas y te mostramos los perfumes que van contigo.</p>
          <p id="invitacion-pregunta" className="mt-8 mb-3.5 text-[1.15rem] font-bold">Empecemos: ¿para quién es el perfume?</p>
          <div role="group" aria-labelledby="invitacion-pregunta" className="flex flex-wrap gap-2.5">
            {[["mujer", "Para ella"], ["hombre", "Para él"], ["todos", "Me da igual"]].map(([g, t]) => (
              <button
                key={g}
                onPointerEnter={() => setActivo(cartaDe[g])}
                onFocus={() => setActivo(cartaDe[g])}
                onPointerLeave={() => setActivo(null)}
                onBlur={() => setActivo(null)}
                onClick={() => abrirTest({ genero: g })}
                className="min-h-[52px] rounded-full px-6 font-semibold shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.45)] transition-colors focus-visible:bg-card focus-visible:text-foreground focus-visible:outline-white max-md:flex-auto [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-vino"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="relative h-[380px] max-md:h-[250px]">
          {cartas.map((c) => {
            const on = activo === c.g;
            return (
              <div
                key={c.g}
                style={varsTono(c.p)}
                className={cn(
                  "absolute bottom-0 left-1/2 z-[1] grid w-[205px] origin-[50%_120%] gap-0.5 rounded-[20px] bg-card p-3 pb-3.5 text-foreground shadow-[0_24px_50px_rgba(0,0,0,.5)] transition-[transform,box-shadow] duration-550 ease-suave max-md:bottom-6 max-md:w-[118px] max-md:rounded-2xl max-md:p-2",
                  "[--r:0deg] [--s:1] [--x:0px] [--y:0px] [transform:translateX(calc(-50%_+_var(--x)))_translateY(var(--y))_rotate(var(--r))_scale(var(--s))]",
                  pos[c.g],
                  activo && !on && "[--s:.94]",
                  on && "z-[3] shadow-[0_34px_60px_rgba(0,0,0,.6)] [--r:0deg] [--s:1.08] [--y:-46px]",
                )}
              >
                <span className="mb-2 grid aspect-square rounded-[14px] bg-celda p-[12%] [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
                  <Frasco p={c.p} alt="" className="drop-shadow-[0_10px_10px_rgba(0,0,0,.15)]" />
                </span>
                <span className="text-[.78rem] font-semibold text-acento">{c.t}</span>
                <span className="condensada text-[.98rem] leading-tight font-bold max-md:text-[.8rem]">{c.p.nombre}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Vistos hace poco ---------- */
export function Vistos() {
  const { vistos, borrarVistos, abrirFicha } = useTienda();
  if (vistos.length < 2) return null;
  return (
    <Bloque
      titulo="Vistos"
      cursiva="hace poco"
      id="vistos-titulo"
      accion={<button onClick={borrarVistos} className="py-1 text-[.92rem] font-medium text-muted-foreground underline underline-offset-[3px] hover:text-vino">Borrar historial</button>}
    >
      <Riel chica lista={vistos} onAbrir={(p) => abrirFicha(p.id, vistos)} />
    </Bloque>
  );
}
