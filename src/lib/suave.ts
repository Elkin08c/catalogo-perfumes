/* Desplazamiento suave con Lenis (el mismo de muchos sitios premiados), sincronizado con GSAP.
   Solo con mouse o trackpad: en el celular el dedo ya se siente natural y se deja como está. */
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reduceMotion } from "@/lib/tienda";

let activo: Lenis | null = null;

/** Lleva la página a una sección (o arriba del todo) con el mismo suavizado del resto del sitio */
export function irA(destino: string | 0) {
  const el = destino === 0 ? null : document.getElementById(destino);
  if (destino !== 0 && !el) return;
  // Lenis ya respeta el scroll-padding-top del html (la barra superior)
  if (activo) activo.scrollTo(el ?? 0, { duration: 1.1 });
  else if (el) el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
  else window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
}

export function useDesplazamientoSuave() {
  useEffect(() => {
    if (reduceMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, allowNestedScroll: true });
    activo = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tic = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tic);
    // Si una ventana bloquea la página (ficha, buscador, test), Lenis se detiene hasta que se cierre
    const obs = new MutationObserver(() => (document.body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start()));
    obs.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });
    return () => {
      obs.disconnect();
      gsap.ticker.remove(tic);
      lenis.destroy();
      activo = null;
    };
  }, []);
}
