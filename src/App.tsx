import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Heart, LayoutGrid, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TiendaProvider, useTienda } from "@/estado";
import { TIENDA, reduceMotion, waGeneral } from "@/lib/tienda";
import { Cabecera } from "@/components/Cabecera";
import { Portada } from "@/components/Portada";
import { Aromas, Colecciones, Invitacion, ParaQuien, Vistos } from "@/components/Secciones";
import { Catalogo } from "@/components/Catalogo";
import { Pedir } from "@/components/Pedir";
import { Ficha } from "@/components/Ficha";
import { Test } from "@/components/Test";
import { BuscadorRapido, PanelFavoritos } from "@/components/Paneles";
import { IconoWhatsapp } from "@/components/piezas";

export default function App() {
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

/** Pie: el nombre de la tienda gigante se desliza al bajar */
function Pie() {
  const raiz = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".js-pie-marca", { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: raiz.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
  }, { scope: raiz });
  return (
    <footer ref={raiz} className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-6 overflow-hidden bg-black px-(--margen) pt-16 text-center text-white max-md:pb-[calc(68px+env(safe-area-inset-bottom))]">
      <p className="max-w-[34ch] text-[1.1rem] text-balance text-white/75">{TIENDA.eslogan}</p>
      {waGeneral && (
        <Button asChild className="h-12 rounded-full bg-wa px-6 font-semibold hover:bg-wa/90">
          <a href={waGeneral} target="_blank" rel="noopener"><IconoWhatsapp />Escríbenos por WhatsApp</a>
        </Button>
      )}
      <p aria-hidden="true" className="js-pie-marca gigante -mb-[.12em] text-[clamp(3rem,12.5vw,13rem)] leading-[.8] whitespace-nowrap text-[#1d1d1d]">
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
      <button className={boton} onClick={() => setPanelFavs(true)}>
        <Heart strokeWidth={1.7} className={listaFavs.length ? "fill-current" : ""} />
        <span>Favoritos{listaFavs.length > 0 && <b className="font-bold"> {listaFavs.length}</b>}</span>
      </button>
      {waGeneral && (
        <a className={boton} href={waGeneral} target="_blank" rel="noopener"><IconoWhatsapp className="text-wa" /><span>WhatsApp</span></a>
      )}
    </nav>
  );
}
