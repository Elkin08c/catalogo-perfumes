import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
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
        // fromTo con valores finales explícitos: si la foto termina de cargar justo ahora, GSAP no debe
        // tomar como final la opacidad 0 de su propia animación de aparición
        .fromTo(".js-frasco", { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2 }, 0.15)
        .from(".js-info > *", { autoAlpha: 0, y: 26, duration: 0.8, stagger: 0.08 }, 0.45);
      gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(".js-frasco-caja", { yPercent: 14, scale: 0.86, ease: "none" }, 0)
        .to(".js-gigante-caja", { xPercent: -12, ease: "none" }, 0)
        .to(".js-info", { y: -40, autoAlpha: 0, ease: "none" }, 0);
    },
    { scope: raiz },
  );

  // Profundidad con el mouse: el frasco se inclina hacia el puntero y el nombre gigante se va al lado contrario
  useGSAP(
    () => {
      if (reduceMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const seg = { duration: 1.1, ease: "power3.out" };
      const fx = gsap.quickTo(".js-frasco-mov", "x", seg), fy = gsap.quickTo(".js-frasco-mov", "y", seg);
      const fr = gsap.quickTo(".js-frasco-mov", "rotation", seg);
      const gx = gsap.quickTo(".js-gigante-mov", "x", seg), gy = gsap.quickTo(".js-gigante-mov", "y", seg);
      const mover = (e: PointerEvent) => {
        const r = raiz.current!.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        fx(nx * 34); fy(ny * 18); fr(nx * 5);
        gx(nx * -48); gy(ny * -16);
      };
      const volver = () => { fx(0); fy(0); fr(0); gx(0); gy(0); };
      const el = raiz.current!;
      el.addEventListener("pointermove", mover);
      el.addEventListener("pointerleave", volver);
      return () => { el.removeEventListener("pointermove", mover); el.removeEventListener("pointerleave", volver); };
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

  // Cada 7 s pasa solo al siguiente (se detiene con el mouse encima o fuera de la vista)
  useGSAP(
    () => {
      if (reduceMotion() || total < 2) return;
      reloj.current = gsap.delayedCall(DURACION, () => ir(actual + 1));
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
        if (Math.abs(dx) > 50) ir(destino + (dx < 0 ? 1 : -1));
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
        <div className="js-gigante-mov">
          <p
            key={p.id}
            className="js-gigante gigante text-center text-gigante transition-colors duration-1000"
            style={{ fontSize: `clamp(3rem, calc(110vw / ${Math.max(p.nombre.length, 5)}), 17rem)` }}
          >
            {p.nombre}
          </p>
        </div>
      </div>

      <div className="js-frasco-caja col-start-2 row-span-2 row-start-1 grid h-[min(68vh,640px)] w-full place-items-center self-center [grid-template:minmax(0,1fr)/minmax(0,1fr)] max-lg:col-span-full max-lg:row-span-1 max-lg:h-[min(56vh,540px)] max-md:h-[46vh] max-md:min-h-[300px]">
        <div className="js-frasco-mov grid size-full [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
          <Frasco key={p.id} p={p} lazy={false} className="js-frasco drop-shadow-[0_40px_50px_rgba(0,0,0,.45)]" />
        </div>
      </div>

      <div className="js-info col-start-1 row-start-2 max-w-[30rem]" aria-live="polite">
        <p className="font-medium opacity-80">{p.marca}</p>
        <h1 className="ancho mt-1 mb-2.5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[.98] font-extrabold tracking-[-.02em] text-balance max-md:text-[2.3rem]">{p.nombre}</h1>
        <p className="mb-6 text-[1.05rem] opacity-85">{acorde(p)}</p>
        <div className="flex flex-wrap gap-2.5">
          <Button size="lg" variant="secondary" data-vuelo="#portada" className="h-12 rounded-full px-6 text-[.95rem] font-semibold" onClick={() => abrirFicha(p.id, DESTACADOS)}>
            Ver perfume
          </Button>
          {wa && (
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-white/70 bg-transparent px-6 text-white hover:bg-white hover:text-black">
              <a href={wa} target="_blank" rel="noopener">Pedir por WhatsApp</a>
            </Button>
          )}
        </div>
      </div>

    </section>
  );
}
