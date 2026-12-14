import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUp, Heart, LayoutGrid, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TiendaProvider, useTienda } from "@/estado";
import { FILTROS_INICIALES, ORIGENES, TIENDA, reduceMotion, waGeneral, type Filtros } from "@/lib/tienda";
import { Cabecera } from "@/components/Cabecera";
import { Portada } from "@/components/Portada";
import { Aromas, Colecciones, Invitacion, ParaQuien, Vistos } from "@/components/Secciones";
import { Catalogo } from "@/components/Catalogo";
import { Pedir } from "@/components/Pedir";
import { Ficha } from "@/components/Ficha";
import { Test } from "@/components/Test";
import { BuscadorRapido, PanelFavoritos } from "@/components/Paneles";
import { IconoWhatsapp } from "@/components/piezas";
import { irA, useDesplazamientoSuave } from "@/lib/suave";

export default function App() {
  useDesplazamientoSuave();
  return (
    <TiendaProvider>
      <TooltipProvider delayDuration={250}>
        <a href="#catalogo" className="absolute -top-16 left-4 z-[100] rounded-full bg-black px-4 py-2.5 text-white no-underline focus:top-4">
          Ir al catálogo
        </a>
        <Cabecera />
        <Portada />
        <ParaQuien />
        <Colecciones />
        <Aromas />
        <Invitacion />
        <Vistos />
        <Catalogo />
        <Pedir />
        <Pie />
        <BarraMovil />
        <Ficha />
        <Test />
        <BuscadorRapido />
        <PanelFavoritos />
        <Toaster position="bottom-center" offset={{ bottom: 24 }} mobileOffset={{ bottom: "calc(80px + env(safe-area-inset-bottom))" }} />
      </TooltipProvider>
    </TiendaProvider>
  );
}

/** Pie: accesos a todo el sitio y el nombre de la tienda gigante, que se desliza al bajar */
function Pie() {
  const raiz = useRef<HTMLElement>(null);
  const { cambiarFiltros, irAlCatalogo, abrirTest, setPanelFavs } = useTienda();
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".js-pie-marca", { xPercent: 12 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: raiz.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
  }, { scope: raiz });

  const ver = (cambio: Partial<Filtros>) => { cambiarFiltros({ ...FILTROS_INICIALES, ...cambio }); irAlCatalogo(); };
  const ir = (id: string) => irA(id);
  const columnas: [string, [string, () => void][]][] = [
    ["Perfumes", [
      ["Para ella", () => ver({ genero: "mujer" })],
      ["Para él", () => ver({ genero: "hombre" })],
      ["Unisex", () => ver({ genero: "unisex" })],
      ["Todo el catálogo", () => ver({})],
    ]],
    ["Colecciones", Object.entries(ORIGENES).map(([k, o]) => [o.nombre, () => ver({ origen: k })] as [string, () => void])],
    ["Ayuda", [
      ["Encuentra tu aroma", () => abrirTest()],
      ["Cómo pedir", () => ir("pedir")],
      ["Tus favoritos", () => setPanelFavs(true)],
    ]],
  ];

  return (
    <footer ref={raiz} className="overflow-hidden bg-black text-white max-md:pb-[calc(68px+env(safe-area-inset-bottom))]">
      <div className="contenedor grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-x-8 gap-y-10 pt-[clamp(3.5rem,7vw,5.5rem)] pb-12 max-[900px]:grid-cols-3 max-md:grid-cols-2">
        <div className="grid content-start justify-items-start gap-5 max-[900px]:col-span-full">
          <p className="ancho max-w-[18ch] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] font-extrabold text-balance">{TIENDA.eslogan}</p>
          {waGeneral ? (
            <Button asChild className="h-12 rounded-full bg-wa px-6 font-semibold hover:bg-wa/90">
              <a href={waGeneral} target="_blank" rel="noopener"><IconoWhatsapp />Escríbenos por WhatsApp</a>
            </Button>
          ) : (
            <p className="max-w-[34ch] text-white/60">Elige tu perfume y pídelo por WhatsApp, sin carrito ni registros.</p>
          )}
        </div>
        {columnas.map(([titulo, enlaces]) => (
          <nav key={titulo} aria-label={titulo} className="grid content-start gap-3">
            <h2 className="mb-1 text-[.9rem] font-semibold text-white/50">{titulo}</h2>
            {enlaces.map(([t, accion]) => (
              <button key={t} onClick={accion} className="justify-self-start text-left text-[1.02rem] text-white/85 decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:underline">
                {t}
              </button>
            ))}
          </nav>
        ))}
      </div>
      <div className="contenedor flex items-center justify-between gap-4 border-t border-white/10 py-5 text-[.88rem] text-white/50">
        <span>© {new Date().getFullYear()} {TIENDA.nombre}</span>
        <button
          onClick={() => irA(0)}
          className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
        >
          Volver arriba <ArrowUp className="size-4" strokeWidth={2} />
        </button>
      </div>
      <p aria-hidden="true" className="js-pie-marca gigante -mb-[.12em] max-md:mb-3 flex justify-center leading-[.8] whitespace-nowrap text-[#1d1d1d]" style={{ fontSize: `min(13rem, calc(112vw / ${TIENDA.nombre.length}))` }}>
        {TIENDA.nombre}
      </p>
    </footer>
  );
}

/** Barra inferior en el celular */
function BarraMovil() {
  const { listaFavs, irAlCatalogo, abrirTest, setBuscador, setPanelFavs } = useTienda();
  const boton = "grid justify-items-center gap-0.5 rounded-xl py-1.5 text-[.72rem] font-medium no-underline [&_svg]:size-[22px]";
  return (
    <nav aria-label="Accesos rápidos" className="fixed inset-x-0 bottom-0 z-45 grid auto-cols-fr grid-flow-col border-t border-black/[.08] bg-white/95 px-1.5 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] backdrop-blur-[14px] md:hidden">
      <button className={boton} onClick={irAlCatalogo}><LayoutGrid strokeWidth={1.7} /><span>Catálogo</span></button>
      <button className={boton} onClick={() => setBuscador(true)}><Search strokeWidth={1.7} /><span>Buscar</span></button>
      <button className={boton} onClick={() => abrirTest()}><Sparkles strokeWidth={1.7} /><span>Mi aroma</span></button>
      <button className={boton} onClick={() => setPanelFavs(true)} data-favs-destino="1">
        <Heart strokeWidth={1.7} className={listaFavs.length ? "fill-current" : ""} />
        <span>Favoritos{listaFavs.length > 0 && <b className="font-bold"> {listaFavs.length}</b>}</span>
      </button>
      {waGeneral && (
        <a className={boton} href={waGeneral} target="_blank" rel="noopener"><IconoWhatsapp className="text-wa" /><span>WhatsApp</span></a>
      )}
    </nav>
  );
}
