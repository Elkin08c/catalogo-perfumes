import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Perfume } from "@/data/tipos";
import { acorde, fam, familiaCorta, momentoTxt, precioTxt, tienePrecio, varsTono, waPerfume } from "@/lib/tienda";
import { BotonFav, Frasco, Gota, IconoMomento, IconoWhatsapp, Puntos } from "./piezas";

/** Tarjeta de un perfume. Toda la tarjeta abre su ficha. */
export function Tarjeta({ p, onAbrir, chica = false, className }: { p: Perfume; onAbrir: () => void; chica?: boolean; className?: string }) {
  const wa = waPerfume(p);
  return (
    <article data-flip-id={p.id} style={varsTono(p)} className={cn("tarjeta group/card relative flex flex-col", className)}>
      <div
        className={cn(
          "piso relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[20px] max-md:rounded-2xl transition-colors duration-400",
          "bg-[radial-gradient(60%_48%_at_50%_44%,rgba(255,255,255,.62),rgba(255,255,255,0)_72%)] bg-celda group-hover/card:bg-celda-h",
          "[grid-template:minmax(0,1fr)/minmax(0,1fr)] group-hover/card:after:scale-[.82] group-hover/card:after:opacity-60",
          chica ? "p-[14%]" : "px-[17%] pt-[17%] pb-[13%] max-md:px-[15%] max-md:pt-[22%] max-md:pb-[12%]",
        )}
      >
        {!chica && (
          <span className="pointer-events-none absolute top-3 left-3 z-[2] flex flex-col items-start gap-1 max-md:top-2 max-md:left-2">
            {p.etiqueta && <span className="rounded-full bg-black px-2.5 py-1 text-xs font-semibold text-white">{p.etiqueta}</span>}
            <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-white/75 pr-2.5 pl-2 text-xs font-semibold text-[#2a2826] max-md:h-6 max-md:text-[.7rem]">
              <Gota color={fam(p.familia).luz} className="size-[9px]" />
              {familiaCorta(p.familia)}
            </span>
          </span>
        )}
        {!chica && <BotonFav p={p} className="absolute top-2 right-2 z-[3] size-10 bg-white/75 hover:bg-white max-md:size-9" />}
        <Frasco
          p={p}
          className="relative z-[1] object-bottom drop-shadow-[0_10px_12px_rgba(0,0,0,.12)] transition-transform duration-500 ease-suave group-hover/card:-translate-y-2 group-hover/card:scale-[1.03]"
        />
        {!chica && (
          <span className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-[2] flex translate-y-[calc(100%+.8rem)] gap-1.5 transition-transform duration-450 ease-suave [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-focus-within/card:translate-y-0">
            <span aria-hidden="true" className="grid h-10 flex-1 place-items-center rounded-full bg-black text-[.86rem] font-semibold text-white">
              Ver detalles
            </span>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Pedir ${p.nombre} por WhatsApp`}
                className="pointer-events-auto relative z-[3] inline-flex h-10 items-center gap-1.5 rounded-full bg-wa px-3.5 text-[.86rem] font-semibold text-white"
              >
                <IconoWhatsapp />
                Pedir
              </a>
            )}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-0.5 pt-3.5">
        <p className="text-[.82rem] text-muted-foreground">{p.marca}</p>
        <h3 className={cn("ancho mt-0.5 leading-tight font-bold", chica ? "text-[.95rem]" : "text-[1.1rem] max-md:text-[.98rem]")}>
          {/* el ::after del botón cubre toda la tarjeta: un solo elemento accesible abre la ficha */}
          <button type="button" onClick={onAbrir} className="text-left after:absolute after:inset-0 after:z-[1] after:content-['']">
            {p.nombre}
          </button>
        </h3>
        {!chica && (
          <>
            <p className="mt-1 mb-3 line-clamp-2 text-[.86rem] leading-snug text-acento max-md:text-[.8rem]">{acorde(p)}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5 border-t border-border pt-3">
              <p className={cn(tienePrecio(p) ? "font-bold" : "text-[.84rem] font-medium text-muted-foreground max-md:text-[.78rem]")}>{precioTxt(p)}</p>
              <span className="relative z-[2] inline-flex items-center gap-2.5 text-muted-foreground">
                {p.momento && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-grid">
                        <IconoMomento m={p.momento} />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>{momentoTxt[p.momento]}</TooltipContent>
                  </Tooltip>
                )}
                {p.intensidad && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span>
                        <Puntos v={p.intensidad} />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>Intensidad {p.intensidad} de 5</TooltipContent>
                  </Tooltip>
                )}
              </span>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
