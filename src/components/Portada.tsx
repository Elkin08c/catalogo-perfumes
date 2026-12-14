import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTienda } from "@/estado";
import { DESTACADOS, acorde, reduceMotion, varsTono, waPerfume } from "@/lib/tienda";
import { Frasco } from "./piezas";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
const DURACION = 7; // segundos por perfume

/**
 * Portada: cada destacado tiñe la página con el color de su frasco.
 * Al cambiar, el frasco baja y sale, y el nombre gigante entra letra por letra.
 */
export function Portada() {
  const { abrirFicha } = useTienda();
  const raiz = useRef<HTMLElement>(null);
  const minis = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLSpanElement>(null);
  const reloj = useRef<gsap.core.Tween | null>(null);
  const [destino, setDestino] = useState(0); // el que se pidió
  const [actual, setActual] = useState(0); // el que se ve
  const primera = useRef(true);
  const pausas = useRef({ mouse: false, foco: false, fuera: false });
  const p = DESTACADOS[actual];
  const total = DESTACADOS.length;
  const ir = (i: number) => setDestino(((i % total) + total) % total);

  const { contextSafe } = useGSAP({ scope: raiz });

  // Entrada al cargar + parallax al bajar
  useGSAP(
    () => {
      if (reduceMotion()) return;
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".js-gigante", { autoAlpha: 0, scale: 1.12, duration: 1.4 }, 0)
        .from(".js-frasco", { autoAlpha: 0, y: 80, duration: 1.2 }, 0.15)
        .from(".js-info > *", { autoAlpha: 0, y: 26, duration: 0.8, stagger: 0.08 }, 0.45)
        .from(".js-nav", { autoAlpha: 0, y: 20, duration: 0.8 }, 0.7);
      gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(".js-frasco-caja", { yPercent: 14, scale: 0.86, ease: "none" }, 0)
        .to(".js-gigante-caja", { xPercent: -12, ease: "none" }, 0)
        .to(".js-info, .js-nav", { y: -40, autoAlpha: 0, ease: "none" }, 0);
    },
    { scope: raiz },
  );

  // Salida del perfume anterior; cuando termina se pinta el nuevo
  useEffect(() => {
    if (destino === actual) return;
    if (reduceMotion()) return setActual(destino);
    const tl = contextSafe(() =>
      gsap.timeline({ onComplete: () => setActual(destino) })
        .to(".js-frasco", { y: 30, scale: 0.94, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 0)
        .to(".js-gigante", { autoAlpha: 0, duration: 0.35 }, 0)
        .to(".js-info > *", { autoAlpha: 0, y: 10, duration: 0.3, stagger: 0.03 }, 0),
    )();
    return () => { tl.kill(); };
  }, [destino, actual, contextSafe]);

  // Entrada del perfume nuevo
  useGSAP(
    () => {
      const mini = minis.current?.querySelector<HTMLElement>(`[data-i="${actual}"]`);
      const caja = minis.current;
      if (mini && caja) caja.scrollTo({ left: mini.offsetLeft - caja.clientWidth / 2 + mini.clientWidth / 2, behavior: reduceMotion() ? "auto" : "smooth" });
      if (primera.current) return void (primera.current = false); // la primera vez entra con la animación de carga
      if (reduceMotion()) return;
      const partes = SplitText.create(".js-gigante", { type: "words,chars", wordsClass: "inline-block whitespace-nowrap", charsClass: "inline-block" });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".js-frasco", { y: 40, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.8 }, 0)
        .set(".js-gigante", { autoAlpha: 1 }, 0)
        .from(partes.chars, { yPercent: 60, autoAlpha: 0, duration: 0.7, stagger: 0.03 }, 0)
        .fromTo(".js-info > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.15);
      return () => partes.revert();
    },
    { scope: raiz, dependencies: [actual], revertOnUpdate: false },
  );

  // La barra se llena en 7 s y pasa al siguiente
  useGSAP(
    () => {
      if (reduceMotion() || total < 2) return;
      reloj.current = gsap.fromTo(barra.current, { scaleX: 0 }, { scaleX: 1, duration: DURACION, ease: "none", onComplete: () => ir(actual + 1) });
      aplicarPausa();
    },
    { scope: raiz, dependencies: [actual], revertOnUpdate: true },
  );

  const aplicarPausa = () => {
    const { mouse, foco, fuera } = pausas.current;
    if (mouse || foco || fuera || document.hidden) reloj.current?.pause();
    else reloj.current?.resume();
  };
  const pausar = (k: keyof typeof pausas.current, v: boolean) => { pausas.current[k] = v; aplicarPausa(); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => pausar("fuera", !e.isIntersecting), { threshold: 0.3 });
    io.observe(raiz.current!);
    document.addEventListener("visibilitychange", aplicarPausa);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", aplicarPausa); };
  }, []);

  const x0 = useRef<number | null>(null);
  const wa = waPerfume(p);

  return (
    <section
      id="portada"
      ref={raiz}
      aria-roledescription="carrusel"
      aria-label="Perfumes destacados"
      style={varsTono(p)}
      onPointerEnter={(e) => e.pointerType === "mouse" && pausar("mouse", true)}
      onPointerLeave={() => pausar("mouse", false)}
      onFocus={() => pausar("foco", true)}
      onBlur={() => pausar("foco", false)}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0.current == null) return;
        const dx = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(dx) > 50 && !(e.target as HTMLElement).closest(".js-minis")) ir(destino + (dx < 0 ? 1 : -1));
        x0.current = null;
      }}
      className={cn(
        "relative isolate grid min-h-[min(100svh,920px)] items-end gap-6 overflow-hidden bg-fondo px-(--margen) pt-[calc(var(--top-alto)+1rem)] pb-6 text-white transition-colors duration-1000 ease-suave",
        "grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] grid-rows-[1fr_auto]",
        "max-lg:grid-cols-2 max-lg:grid-rows-[1fr_auto_auto]",
        "max-md:min-h-0 max-md:grid-cols-1 max-md:grid-rows-[auto_auto_auto] max-md:gap-4 max-md:pb-5",
      )}
    >
      {/* Nombre gigante detrás del frasco */}
      <div aria-hidden="true" className="js-gigante-caja absolute inset-0 -z-10 grid place-items-center px-[2vw] pt-(--top-alto) max-md:place-items-start max-md:pt-[calc(var(--top-alto)+2vh)]">
        <p
          key={p.id}
          className="js-gigante gigante text-center text-gigante transition-colors duration-1000"
          style={{ fontSize: `clamp(3rem, calc(110vw / ${Math.max(p.nombre.length, 5)}), 17rem)` }}
        >
          {p.nombre}
        </p>
      </div>

      <div className="js-frasco-caja col-start-2 row-span-2 row-start-1 grid h-[min(68vh,640px)] w-full place-items-center self-center [grid-template:minmax(0,1fr)/minmax(0,1fr)] max-lg:col-span-full max-lg:row-span-1 max-lg:h-[min(56vh,540px)] max-md:h-[46vh] max-md:min-h-[300px]">
        <Frasco key={p.id} p={p} lazy={false} className="js-frasco drop-shadow-[0_40px_50px_rgba(0,0,0,.45)]" />
      </div>

      <div className="js-info col-start-1 row-start-2 max-w-[30rem]" aria-live="polite">
        <p className="font-medium opacity-80">{p.marca}</p>
        <h1 className="ancho mt-1 mb-2.5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[.98] font-extrabold tracking-[-.02em] text-balance max-md:text-[2.3rem]">{p.nombre}</h1>
        <p className="mb-6 text-[1.05rem] opacity-85">{acorde(p)}</p>
        <div className="flex flex-wrap gap-2.5">
          <Button size="lg" variant="secondary" className="h-12 rounded-full px-6 text-[.95rem] font-semibold" onClick={() => abrirFicha(p.id, DESTACADOS)}>
            Ver perfume
          </Button>
          {wa && (
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-white/70 bg-transparent px-6 text-white hover:bg-white hover:text-black">
              <a href={wa} target="_blank" rel="noopener">Pedir por WhatsApp</a>
            </Button>
          )}
        </div>
      </div>

      <div className="js-nav col-start-3 row-start-2 grid max-w-full min-w-0 justify-items-end gap-3.5 justify-self-end max-lg:col-start-2 max-md:col-start-1 max-md:row-start-3 max-md:justify-self-stretch">
        <p className="text-[.9rem] tabular-nums opacity-75 max-md:hidden" aria-hidden="true">
          {destino + 1} de {total}
        </p>
        <div className="flex gap-2 max-md:hidden">
          {[[-1, "Perfume anterior", ChevronLeft], [1, "Perfume siguiente", ChevronRight]].map(([d, t, I]) => {
            const Icono = I as typeof ChevronLeft;
            return (
              <button key={t as string} aria-label={t as string} onClick={() => ir(destino + (d as number))} className="grid size-[52px] place-items-center rounded-full shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.5)] transition-colors hover:bg-white hover:text-black">
                <Icono className="size-[22px]" strokeWidth={1.8} />
              </button>
            );
          })}
        </div>
        <div ref={minis} role="tablist" aria-label="Elegir perfume destacado" className="js-minis sin-barra flex max-w-[min(100%,420px)] gap-2 overflow-x-auto p-1 max-md:max-w-full">
          {DESTACADOS.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              data-i={i}
              aria-selected={i === destino}
              aria-label={d.nombre}
              onClick={() => ir(i)}
              style={varsTono(d)}
              className="size-[50px] flex-none rounded-full bg-celda p-1.5 opacity-55 transition-[opacity,transform,box-shadow] duration-300 ease-suave hover:opacity-90 aria-selected:scale-105 aria-selected:opacity-100 aria-selected:shadow-[0_0_0_2px_var(--fondo),0_0_0_4px_#fff]"
            >
              <Frasco p={d} alt="" />
            </button>
          ))}
        </div>
        <div aria-hidden="true" className="h-[3px] w-[min(100%,420px)] overflow-hidden rounded-full bg-white/20 motion-reduce:hidden">
          <span ref={barra} className="block h-full w-full origin-left scale-x-0 bg-white" />
        </div>
      </div>
    </section>
  );
}
