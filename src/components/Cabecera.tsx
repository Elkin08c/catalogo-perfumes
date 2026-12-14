import { useEffect, useState } from "react";
import { Heart, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTienda } from "@/estado";
import { TIENDA, waGeneral } from "@/lib/tienda";
import { IconoWhatsapp } from "./piezas";

/** Cabecera fija: transparente y clara sobre la portada de color, translúcida en el resto */
export function Cabecera() {
  const { listaFavs, setBuscador, setPanelFavs, filtros, cambiarFiltros, irAlCatalogo, abrirTest } = useTienda();
  const [sobrePortada, setSobrePortada] = useState(true);

  useEffect(() => {
    const portada = document.getElementById("portada");
    if (!portada) return setSobrePortada(false);
    const io = new IntersectionObserver(([e]) => setSobrePortada(e.isIntersecting), { rootMargin: "-30px 0px -94% 0px" });
    io.observe(portada);
    return () => io.disconnect();
  }, []);

  const ir = (genero: string) => {
    cambiarFiltros({ genero, soloFav: false, marca: null, familia: null, origen: null, momento: null });
    irAlCatalogo();
  };
  const enlace = cn("rounded-full px-3.5 py-2 text-[.92rem] font-medium transition-colors", sobrePortada ? "hover:bg-white/15" : "hover:bg-black/[.07]");
  const icono = cn("relative grid size-11 place-items-center rounded-full transition-colors", sobrePortada ? "hover:bg-white/15" : "hover:bg-black/[.07]");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 grid h-(--top-alto) grid-cols-[1fr_auto_1fr] items-center gap-4 px-(--margen) transition-[background-color,color,border-color] duration-500 max-lg:grid-cols-[1fr_auto]",
        sobrePortada ? "border-b border-transparent text-white" : "border-b border-black/[.07] bg-background/85 backdrop-blur-[14px] backdrop-saturate-150",
      )}
    >
      <a href="#" className="ancho-max justify-self-start text-[1.15rem] font-extrabold tracking-[-.01em] whitespace-nowrap no-underline">
        {TIENDA.nombre}
      </a>
      <nav aria-label="Principal" className="flex gap-1 max-lg:hidden">
        {[["mujer", "Mujer"], ["hombre", "Hombre"], ["unisex", "Unisex"]].map(([g, t]) => {
          // marca qué grupo está mirando el catálogo ahora mismo
          const on = filtros.genero === g;
          return (
            <button
              key={g}
              aria-current={on || undefined}
              onClick={() => ir(g)}
              className={cn(
                enlace,
                "relative after:absolute after:inset-x-3.5 after:bottom-1 after:h-[2px] after:origin-center after:scale-x-0 after:rounded-full after:bg-current after:transition-transform after:duration-300 after:ease-suave after:content-['']",
                on && "after:scale-x-100",
              )}
            >
              {t}
            </button>
          );
        })}
        <button className={cn(enlace, "ml-1.5 shadow-[inset_0_0_0_1.5px_currentColor]")} onClick={() => abrirTest()}>
          Encuentra tu aroma
        </button>
      </nav>
      <div className="flex items-center gap-1.5 justify-self-end">
        <button className={cn(icono, "flex w-auto gap-2 px-3 max-md:grid max-md:w-11 max-md:px-0")} onClick={() => setBuscador(true)} aria-label="Buscar perfume">
          <Search className="size-[21px]" strokeWidth={1.7} />
          <kbd
            className={cn(
              "rounded-md px-1.5 py-0.5 text-[.72rem] font-semibold max-md:hidden",
              sobrePortada ? "bg-white/15" : "bg-black/[.06] text-muted-foreground",
            )}
          >
            Ctrl K
          </kbd>
        </button>
        <button className={icono} onClick={() => setPanelFavs(true)} aria-label={`Ver favoritos (${listaFavs.length})`} data-favs-destino="2">
          <Heart className={cn("size-[22px]", listaFavs.length > 0 && "fill-current")} strokeWidth={1.7} />
          {listaFavs.length > 0 && (
            <span
              className={cn(
                "absolute top-1 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[.68rem] font-bold",
                sobrePortada ? "bg-white text-black" : "bg-black text-white",
              )}
            >
              {listaFavs.length}
            </span>
          )}
        </button>
        {waGeneral && (
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-wa px-4 text-[.9rem] font-semibold text-white no-underline max-md:w-10 max-md:justify-center max-md:px-0"
          >
            <IconoWhatsapp />
            <span className="max-md:hidden">Pedir</span>
          </a>
        )}
      </div>
    </header>
  );
}
