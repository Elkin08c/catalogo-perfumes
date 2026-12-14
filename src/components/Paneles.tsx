/* Paneles que se abren desde cualquier parte: búsqueda rápida y lista de favoritos */
import { useEffect } from "react";
import { Heart, Sparkles, X } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useTienda } from "@/estado";
import { FAMILIAS_CON_PERFUMES, PERFUMES, fam, hayWhatsapp, mensajeVarios, sinAcentos, todasLasNotas, varsTono, waLink } from "@/lib/tienda";
import { Frasco, Gota, IconoWhatsapp } from "./piezas";

const MARCAS = [...new Set(PERFUMES.map((p) => p.marca))].sort((a, b) => a.localeCompare(b, "es"));

/** Búsqueda rápida: Ctrl K (o / ) desde cualquier lugar */
export function BuscadorRapido() {
  const { buscador, setBuscador, abrirFicha, cambiarFiltros, irAlCatalogo, abrirTest } = useTienda();

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const escribiendo = (e.target as HTMLElement).matches?.("input, textarea, select, [contenteditable]");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !escribiendo)) {
        e.preventDefault();
        setBuscador(true);
      }
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  }, [setBuscador]);

  const ir = (accion: () => void) => { setBuscador(false); accion(); };
  const verFiltro = (cambio: Parameters<typeof cambiarFiltros>[0]) =>
    ir(() => { cambiarFiltros({ genero: "todos", familia: null, marca: null, origen: null, momento: null, texto: "", soloFav: false, ...cambio }); setTimeout(irAlCatalogo, 50); });

  return (
    <Dialog open={buscador} onOpenChange={setBuscador}>
      <DialogContent showCloseButton={false} className="top-[12vh] w-[min(640px,calc(100vw-1.5rem))] max-w-none! translate-y-0 gap-0 overflow-hidden rounded-3xl border-0 p-0 shadow-2xl">
        <DialogTitle className="sr-only">Buscar en el catálogo</DialogTitle>
        <DialogDescription className="sr-only">Escribe el nombre de un perfume, una marca o una nota</DialogDescription>
        <Command
          // sin acentos: "azahar" encuentra "Azahar", "oud" encuentra "Oud"
          filter={(valor, busqueda) => (sinAcentos(valor).includes(sinAcentos(busqueda)) ? 1 : 0)}
          className="rounded-3xl bg-white [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[.8rem] [&_[cmdk-group-heading]]:text-muted-foreground"
        >
          <CommandInput placeholder="Busca por nombre, marca o nota" className="h-14 text-base" />
          <CommandList className="max-h-[min(60vh,460px)] p-1.5">
            <CommandEmpty>Ningún perfume con ese nombre. Prueba con una marca o una nota, como «vainilla».</CommandEmpty>
            <CommandGroup heading="Perfumes">
              {PERFUMES.map((p) => (
                <CommandItem
                  key={p.id}
                  value={`${p.nombre} ${p.marca} ${todasLasNotas(p).join(" ")} ${p.id}`}
                  onSelect={() => ir(() => abrirFicha(p.id, PERFUMES))}
                  className="gap-3 rounded-xl px-2 py-1.5"
                >
                  <span style={varsTono(p)} className="grid h-12 w-10 flex-none rounded-lg bg-celda p-1 [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
                    <Frasco p={p} alt="" />
                  </span>
                  <span className="grid min-w-0 leading-tight">
                    <span className="truncate font-semibold">{p.nombre}</span>
                    <span className="truncate text-[.82rem] text-muted-foreground">{p.marca}</span>
                  </span>
                  <span className="ml-auto flex items-center gap-1.5 text-[.78rem] text-muted-foreground max-sm:hidden">
                    <Gota color={fam(p.familia).luz} className="size-2" />
                    {fam(p.familia).nombre.split(" · ")[0]}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Aromas">
              {FAMILIAS_CON_PERFUMES.map((k) => (
                <CommandItem key={k} value={`aroma ${fam(k).nombre} ${fam(k).frase}`} onSelect={() => verFiltro({ familia: k })} className="gap-3 rounded-xl px-3 py-2.5">
                  <Gota color={fam(k).luz} className="size-3" />
                  Ver perfumes {fam(k).nombre.toLowerCase()}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Marcas">
              {MARCAS.map((m) => (
                <CommandItem key={m} value={`marca ${m}`} onSelect={() => verFiltro({ marca: m })} className="rounded-xl px-3 py-2.5">
                  Ver todo de {m}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="¿No sabes cuál?">
              <CommandItem value="test encuentra tu aroma ayuda recomendar" onSelect={() => ir(() => abrirTest())} className="gap-3 rounded-xl px-3 py-2.5">
                <Sparkles className="size-4" strokeWidth={1.7} />
                Hacer el test «Encuentra tu aroma»
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/** Tus favoritos: una lista lateral para revisarlos y pedirlos juntos */
export function PanelFavoritos() {
  const { panelFavs, setPanelFavs, listaFavs, alternarFav, abrirFicha, cambiarFiltros, irAlCatalogo } = useTienda();
  const n = listaFavs.length;
  const wa = n ? waLink(mensajeVarios(listaFavs)) : null;
  return (
    <Sheet open={panelFavs} onOpenChange={setPanelFavs}>
      <SheetContent className="w-[min(420px,100vw)]! max-w-none! gap-0 rounded-l-3xl bg-white p-0 max-md:rounded-none">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="ancho text-2xl font-extrabold">Tus favoritos</SheetTitle>
          <SheetDescription>{n ? `${n} ${n === 1 ? "perfume guardado" : "perfumes guardados"} en este navegador` : "Guarda los que te gusten con el corazón"}</SheetDescription>
        </SheetHeader>
        {n ? (
          <ul className="flex-1 overflow-y-auto overscroll-contain px-3 py-2">
            {listaFavs.map((p) => (
              <li key={p.id} style={varsTono(p)} className="group/f flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-background">
                <button onClick={() => { setPanelFavs(false); abrirFicha(p.id, listaFavs); }} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                  <span className="grid h-[72px] w-[60px] flex-none rounded-xl bg-celda p-1.5 [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
                    <Frasco p={p} alt="" />
                  </span>
                  <span className="grid min-w-0 leading-tight">
                    <span className="truncate text-[.82rem] text-muted-foreground">{p.marca}</span>
                    <span className="truncate font-bold">{p.nombre}</span>
                  </span>
                </button>
                <button onClick={() => alternarFav(p.id)} aria-label={`Quitar ${p.nombre} de favoritos`} className="grid size-9 flex-none place-items-center rounded-full text-muted-foreground transition-colors hover:bg-white hover:text-black">
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid flex-1 place-content-center justify-items-center gap-4 px-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-background"><Heart className="size-7" strokeWidth={1.5} /></span>
            <p className="max-w-[28ch] text-muted-foreground">Toca el corazón de cualquier perfume y aparecerá aquí para pedirlo cuando quieras.</p>
            <Button className="h-12 rounded-full px-6 font-semibold" onClick={() => { setPanelFavs(false); irAlCatalogo(); }}>Ver el catálogo</Button>
          </div>
        )}
        {n > 0 && (
          <SheetFooter className="gap-2.5 border-t border-border px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {wa && (
              <Button asChild className="h-12 rounded-full bg-wa font-semibold hover:bg-wa/90">
                <a href={wa} target="_blank" rel="noopener"><IconoWhatsapp />{n === 1 ? "Pedir mi favorito" : `Pedir los ${n}`} por WhatsApp</a>
              </Button>
            )}
            <Button variant={wa ? "outline" : "default"} className="h-12 rounded-full font-semibold" onClick={() => { setPanelFavs(false); cambiarFiltros({ soloFav: true }); setTimeout(irAlCatalogo, 50); }}>
              Verlos en el catálogo
            </Button>
            {!hayWhatsapp && <p className="text-center text-[.82rem] text-muted-foreground">Pronto podrás enviarlos directo por WhatsApp desde aquí.</p>}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
