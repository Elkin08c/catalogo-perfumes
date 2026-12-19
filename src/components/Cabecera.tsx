import { useEffect, useRef, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Heart, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTienda } from "@/estado";
import { DESTACADOS, FILTROS_INICIALES, ORIGENES, SELECCIONES, TIENDA, waGeneral, type Filtros } from "@/lib/tienda";
import { irA } from "@/lib/suave";
import { Frasco, IconoWhatsapp } from "./piezas";

/** El nombre de la tienda en las dos voces: la primera palabra en mayúsculas estrechas, el resto en itálica */
export function Marca({ className, cursivaClassName }: { className?: string; cursivaClassName?: string }) {
  const [primera, ...resto] = TIENDA.nombre.split(" ");
  return (
    <span className={cn("inline-flex items-baseline gap-[.28em] whitespace-nowrap", className)}>
      <span className="titular">{primera}</span>
      {resto.length > 0 && <span className={cn("cursiva", cursivaClassName)}>{resto.join(" ")}</span>}
    </span>
  );
}

/** Cabecera fija: menú a la izquierda, nombre al centro, búsqueda y favoritos a la derecha */
export function Cabecera() {
  const { listaFavs, setBuscador, setPanelFavs } = useTienda();
  const [arriba, setArriba] = useState(true);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const f = () => setArriba(scrollY < 24);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const icono = "relative grid size-11 place-items-center rounded-full transition-colors hover:bg-vino/[.08] active:bg-vino/[.14]";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 grid h-(--top-alto) grid-cols-[1fr_auto_1fr] items-center gap-3 px-(--margen) text-foreground transition-[background-color,border-color] duration-500",
          arriba ? "border-b border-transparent" : "border-b border-vino/10 bg-background/85 backdrop-blur-[14px] backdrop-saturate-150",
        )}
      >
        <button
          onClick={() => setMenu(true)}
          aria-haspopup="dialog"
          aria-expanded={menu}
          className="group inline-flex h-11 items-center gap-2.5 justify-self-start rounded-full pr-4 pl-3 text-[.9rem] font-semibold shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-vino hover:text-primary-foreground hover:shadow-none max-md:size-11 max-md:justify-center max-md:p-0"
        >
          {/* dos líneas que se separan al pasar el mouse */}
          <span aria-hidden="true" className="grid w-4 gap-[5px]">
            <span className="h-[1.5px] bg-current transition-transform duration-300 ease-suave group-hover:-translate-y-[1px]" />
            <span className="h-[1.5px] bg-current transition-transform duration-300 ease-suave group-hover:translate-y-[1px]" />
          </span>
          <span className="max-md:sr-only">Menú</span>
        </button>

        <a href="#" onClick={(e) => { e.preventDefault(); irA(0); }} className="text-[1.35rem] text-vino no-underline max-md:text-[1.2rem]" aria-label={`${TIENDA.nombre}, ir al inicio`}>
          <Marca />
        </a>

        <div className="flex items-center gap-1 justify-self-end">
          <button className={cn(icono, "flex w-auto gap-2 px-3 max-md:hidden")} onClick={() => setBuscador(true)} aria-label="Buscar perfume">
            <Search className="size-[20px]" strokeWidth={1.7} aria-hidden="true" />
            <kbd className="rounded-md bg-vino/[.07] px-1.5 py-0.5 text-[.72rem] font-semibold text-muted-foreground">Ctrl K</kbd>
          </button>
          <button className={cn(icono, "max-md:hidden")} onClick={() => setPanelFavs(true)} aria-label={`Ver favoritos (${listaFavs.length})`} data-favs-destino="2">
            <Heart className={cn("size-[21px]", listaFavs.length > 0 && "fill-current text-vino")} strokeWidth={1.7} aria-hidden="true" />
            {listaFavs.length > 0 && (
              <span className="absolute top-1 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-vino px-1 text-[.68rem] font-bold text-primary-foreground">
                {listaFavs.length}
              </span>
            )}
          </button>
          {waGeneral && (
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-wa px-4 text-[.9rem] font-semibold text-white no-underline max-md:w-11 max-md:justify-center max-md:px-0"
            >
              <IconoWhatsapp />
              <span className="max-md:hidden">Pedir</span>
            </a>
          )}
        </div>
      </header>
      <Menu abierto={menu} cambiar={setMenu} />
    </>
  );
}

/* ---------- Menú a pantalla completa, sobre vino ---------- */
function Menu({ abierto, cambiar }: { abierto: boolean; cambiar: (v: boolean) => void }) {
  const { cambiarFiltros, irAlCatalogo, abrirTest, abrirFicha, verColeccion } = useTienda();
  const pendiente = useRef<(() => void) | null>(null);

  // Cada opción cierra el menú y, cuando ya se fue (y la página vuelve a desplazarse), hace lo suyo
  const elegir = (accion: () => void) => { pendiente.current = accion; cambiar(false); };
  const ver = (cambio: Partial<Filtros>) => elegir(() => { cambiarFiltros({ ...FILTROS_INICIALES, ...cambio }); irAlCatalogo(); });

  const grandes: [string, () => void][] = [
    ["Para ella", () => ver({ genero: "mujer" })],
    ["Para él", () => ver({ genero: "hombre" })],
    ["Unisex", () => ver({ genero: "unisex" })],
    ["Todo el catálogo", () => ver({})],
    ["Encuentra tu aroma", () => elegir(() => abrirTest())],
    ["Cómo pedir", () => elegir(() => irA("pedir"))],
  ];

  return (
    <DialogPrimitive.Root open={abierto} onOpenChange={cambiar}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            const accion = pendiente.current;
            if (!accion) return;
            e.preventDefault();
            pendiente.current = null;
            // espera a que la página se desbloquee (si no, el salto a la sección no ocurre)
            const t0 = performance.now();
            const intentar = () => (document.body.hasAttribute("data-scroll-locked") && performance.now() - t0 < 1500 ? setTimeout(intentar, 30) : accion());
            setTimeout(intentar, 40);
          }}
          className="menu-velo fixed inset-0 z-[60] grid grid-rows-[auto_1fr_auto] overflow-y-auto bg-vino text-primary-foreground"
        >
          <DialogPrimitive.Title className="sr-only">Menú</DialogPrimitive.Title>
          <div className="grid h-(--top-alto) grid-cols-[1fr_auto_1fr] items-center gap-3 px-(--margen)">
            <DialogPrimitive.Close className="inline-flex h-11 items-center gap-2.5 justify-self-start rounded-full pr-4 pl-3 text-[.9rem] font-semibold shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-oro hover:text-vino hover:shadow-none max-md:size-11 max-md:justify-center max-md:p-0">
              <span aria-hidden="true" className="relative grid size-4 place-items-center">
                <span className="absolute h-[1.5px] w-4 rotate-45 bg-current" />
                <span className="absolute h-[1.5px] w-4 -rotate-45 bg-current" />
              </span>
              <span className="max-md:sr-only">Cerrar</span>
            </DialogPrimitive.Close>
            <span className="text-[1.35rem] text-oro max-md:text-[1.2rem]" aria-hidden="true"><Marca /></span>
          </div>

          <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-x-[6vw] gap-y-12 px-(--margen) pt-[clamp(1.5rem,6vh,4rem)] pb-10 max-md:grid-cols-1">
            <nav aria-label="Secciones">
              <ul className="grid">
                {grandes.map(([t, accion], i) => (
                  <li key={t} className="overflow-hidden">
                    <button
                      onClick={accion}
                      style={{ "--i": i } as React.CSSProperties}
                      className="menu-linea group/l serif block py-[.06em] text-left text-[clamp(2.4rem,6.4vw,5.6rem)] leading-[1.02] font-medium tracking-[-.02em] transition-[color,translate] duration-400 ease-suave hover:translate-x-3 hover:text-oro focus-visible:text-oro focus-visible:outline-oro"
                    >
                      <span className="group-hover/l:italic group-focus-visible/l:italic">{t}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="menu-lado grid content-start gap-10">
              <section aria-labelledby="menu-pedidos">
                <h2 id="menu-pedidos" className="mb-3 border-b border-white/15 pb-2 text-[.85rem] font-semibold text-white/70">Los más pedidos</h2>
                <ul className="grid">
                  {DESTACADOS.slice(0, 6).map((p) => (
                    <li key={p.id}>
                      <button
                        onClick={() => elegir(() => abrirFicha(p.id, DESTACADOS))}
                        className="group/p grid w-full grid-cols-[2.4rem_1fr_auto] items-center gap-3 border-b border-white/10 py-2 text-left transition-colors hover:text-oro"
                      >
                        <span className="grid h-10 [grid-template:minmax(0,1fr)/minmax(0,1fr)]"><Frasco p={p} alt="" /></span>
                        <span className="cursiva text-[1.2rem] leading-tight">{p.nombre}</span>
                        <span className="text-[.8rem] text-white/60 group-hover/p:text-oro">{p.marca}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="menu-colecciones">
                <h2 id="menu-colecciones" className="mb-3 border-b border-white/15 pb-2 text-[.85rem] font-semibold text-white/70">Colecciones</h2>
                <ul className="flex flex-wrap gap-2">
                  {SELECCIONES.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => elegir(() => verColeccion(s.id))}
                        className="min-h-11 rounded-full bg-white/10 px-4 text-[.95rem] font-medium transition-colors hover:bg-oro hover:text-vino"
                      >
                        {s.nombre}
                      </button>
                    </li>
                  ))}
                  {Object.entries(ORIGENES).map(([k, o]) => (
                    <li key={k}>
                      <button
                        onClick={() => ver({ origen: k })}
                        className="min-h-11 rounded-full px-4 text-[.95rem] font-medium shadow-[inset_0_0_0_1px_rgba(255,255,255,.35)] transition-colors hover:bg-oro hover:text-vino hover:shadow-none"
                      >
                        {o.nombre}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <p className="px-(--margen) pb-6 text-[.9rem] text-white/60">{TIENDA.eslogan}</p>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
