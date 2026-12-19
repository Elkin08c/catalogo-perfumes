import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useTienda } from "@/estado";
import { DESTACADOS, PERFUMES, TIENDA, acorde, reduceMotion, waPerfume } from "@/lib/tienda";
import type { Perfume } from "@/data/tipos";
import { cn } from "@/lib/utils";
import { Frasco } from "./piezas";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
const DURACION = 7; // segundos por perfume

/* El sello: un sol de puntas, como el lacre de una carta, donde se apoya el frasco */
const PUNTAS = 36;
const SELLO = Array.from({ length: PUNTAS * 2 }, (_, i) => {
  const r = i % 2 ? 452 : 498, a = (i / (PUNTAS * 2)) * Math.PI * 2 - Math.PI / 2;
  return `${(500 + r * Math.cos(a)).toFixed(1)},${(500 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");
const anillo = (r: number) => `M500,${500 - r} a${r},${r} 0 1,1 0,${r * 2} a${r},${r} 0 1,1 0,-${r * 2}`;
/** Repite un texto hasta llenar el anillo; textLength lo ajusta exacto a la vuelta */
const llenar = (t: string, min: number) => (t ? t.repeat(Math.max(1, Math.ceil(min / t.length))) : "");
const LEMA = `${TIENDA.eslogan} · ${PERFUMES.length} fragancias · `.toUpperCase();
const notasDe = (p: Perfume) => [...(p.notas?.salida || []), ...(p.notas?.corazon || []), ...(p.notas?.fondo || [])].filter((n) => !/^acorde/i.test(n));

/** Los frascos que flotan alrededor: los que vienen después del actual */
const LUGARES = [
  "left-[4%] top-[24%] h-[24svh] -rotate-[14deg] max-md:left-[-6%] max-md:top-[19%] max-md:h-[15svh]",
  "left-[17%] top-[54%] h-[19svh] rotate-[9deg] max-md:hidden",
  "right-[7%] top-[16%] h-[21svh] rotate-[12deg] max-md:right-[-5%] max-md:top-[25%] max-md:h-[13svh]",
  "right-[2%] top-[50%] h-[26svh] -rotate-[8deg] max-md:hidden",
];

/**
 * Portada: el frasco sobre un sello de lacre que gira al bajar. Alrededor flotan los siguientes destacados.
 * Cada 7 s pasa solo al siguiente (se detiene con el mouse encima, con el foco dentro o fuera de la vista).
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
  const satelites = LUGARES.map((_, i) => DESTACADOS[(actual + 1 + i) % total]).filter((x) => x && x.id !== p.id);

  const { contextSafe } = useGSAP({ scope: raiz });

  // Entrada al cargar + el sello gira y el frasco se aleja al bajar
  useGSAP(
    () => {
      if (reduceMotion()) return;
      // empieza mientras se levanta la cortina de entrada
      gsap.timeline({ delay: 0.75, defaults: { ease: "power3.out" } })
        .fromTo(".js-sello", { yPercent: 30, rotation: -25 }, { yPercent: 0, rotation: 0, duration: 1.6, ease: "expo.out" }, 0)
        // fromTo con valores finales explícitos: si la foto termina de cargar justo ahora, GSAP no debe
        // tomar como final la opacidad 0 de su propia animación de aparición
        .fromTo(".js-frasco", { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.3 }, 0.2)
        .fromTo(".js-sat", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.35)
        .fromTo(".js-info > *", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, 0.55);
      gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(".js-sello-giro", { rotation: 50, ease: "none" }, 0)
        .to(".js-frasco-caja", { yPercent: -18, scale: 0.9, ease: "none" }, 0)
        .to(".js-sat-caja", { yPercent: -45, ease: "none" }, 0);
    },
    { scope: raiz },
  );

  // Profundidad con el mouse: lo de adelante se mueve más que lo de atrás
  useGSAP(
    () => {
      if (reduceMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const seg = { duration: 1.1, ease: "power3.out" };
      const capas = [
        [".js-frasco-mov", 26, 14, 4],
        [".js-sat-mov", 60, 30, 0],
        [".js-sello-mov", -18, -8, 0],
      ] as const;
      const qs = capas.map(([sel]) => [gsap.quickTo(sel, "x", seg), gsap.quickTo(sel, "y", seg), gsap.quickTo(sel, "rotation", seg)]);
      const mover = (e: PointerEvent) => {
        const r = raiz.current!.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        capas.forEach(([, mx, my, rot], i) => { qs[i][0](nx * mx); qs[i][1](ny * my); qs[i][2](nx * rot); });
      };
      const volver = () => qs.forEach((q) => q.forEach((f) => f(0)));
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
        .to(".js-frasco", { y: 40, scale: 0.94, autoAlpha: 0, duration: 0.42, ease: "power2.in" }, 0)
        .to(".js-sat", { autoAlpha: 0, y: -20, duration: 0.35, stagger: 0.03 }, 0)
        .to(".js-nombre, .js-info > *", { autoAlpha: 0, y: 10, duration: 0.3, stagger: 0.03 }, 0)
        .to(".js-notas", { autoAlpha: 0, duration: 0.3 }, 0)
        .to(".js-sello-giro", { rotation: "-=12", duration: 0.5, ease: "power2.inOut" }, 0),
    )();
    return () => { tl.kill(); };
  }, [destino, actual, contextSafe]);

  // Entrada del perfume nuevo: el nombre sube letra por letra
  useGSAP(
    () => {
      if (primera.current) return void (primera.current = false); // la primera vez entra con la animación de carga
      if (reduceMotion()) return;
      const partes = SplitText.create(".js-nombre", { type: "words,chars", wordsClass: "inline-block whitespace-nowrap", charsClass: "inline-block" });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".js-frasco", { y: -50, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(1.4)" }, 0)
        .fromTo(".js-sat", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05 }, 0.1)
        .set(".js-nombre", { autoAlpha: 1, y: 0 }, 0)
        .from(partes.chars, { yPercent: 70, autoAlpha: 0, duration: 0.7, stagger: 0.025 }, 0.05)
        .fromTo(".js-info > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.15)
        .fromTo(".js-notas", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.2);
      return () => partes.revert();
    },
    { scope: raiz, dependencies: [actual], revertOnUpdate: false },
  );

  // Cada 7 s pasa solo al siguiente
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
  const notas = notasDe(p).join(" · ").toUpperCase();

  return (
    <section
      id="portada"
      ref={raiz}
      aria-roledescription="carrusel"
      aria-label="Perfumes destacados"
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
      className="relative isolate h-[100svh] max-h-[980px] min-h-[620px] overflow-hidden bg-background"
    >
      {/* Arriba a la izquierda: qué es esta tienda, en las dos voces */}
      <p className="absolute top-[calc(var(--top-alto)+1.6rem)] left-(--margen) z-10 max-w-[19rem] text-[1.05rem] leading-snug max-md:top-[calc(var(--top-alto)+.6rem)] max-md:max-w-[14rem] max-md:text-[.92rem]">
        <span className="titular mr-1 text-[1.15em] text-vino">{PERFUMES.length} fragancias</span>
        <span className="cursiva text-carmin">originales, para ella y para él.</span>
      </p>

      {/* El sello de lacre, que sube desde abajo */}
      <div aria-hidden="true" className="js-sello pointer-events-none absolute top-[52%] left-1/2 -z-10 w-[min(1180px,120vw)] -translate-x-1/2 max-md:top-[50%] max-md:w-[158vw]">
        <div className="js-sello-mov">
          <svg viewBox="0 0 1000 1000" className="js-sello-giro block w-full">
            <defs>
              <path id="sello-anillo-1" d={anillo(430)} />
              <path id="sello-anillo-2" d={anillo(352)} />
            </defs>
            <polygon points={SELLO} fill="var(--vino)" />
            <circle cx="500" cy="500" r="392" fill="none" stroke="var(--oro)" strokeOpacity=".45" strokeWidth="1.5" />
            <text className="titular" fill="var(--oro)" fontSize="35" letterSpacing="4">
              <textPath href="#sello-anillo-1" textLength={2 * Math.PI * 430 - 4} lengthAdjust="spacing">{llenar(LEMA, 130)}</textPath>
            </text>
            <text className="js-notas" fill="var(--card)" fillOpacity=".62" fontSize="19" fontWeight="600" letterSpacing="3">
              <textPath href="#sello-anillo-2" textLength={2 * Math.PI * 352 - 4} lengthAdjust="spacing">{llenar(notas ? `${notas} · ` : "", 170)}</textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Frascos que flotan alrededor (los próximos en pasar) */}
      <div aria-hidden="true" className="js-sat-caja pointer-events-none absolute inset-0 -z-[5]">
        <div className="js-sat-mov absolute inset-0">
          {satelites.map((s, i) => (
            <div key={s.id} className={cn("js-sat absolute grid aspect-[3/4] [grid-template:minmax(0,1fr)/minmax(0,1fr)]", LUGARES[i])}>
              <Frasco p={s} alt="" lazy={false} className="drop-shadow-[0_24px_24px_rgba(60,20,20,.22)]" />
            </div>
          ))}
        </div>
      </div>

      {/* El frasco, de pie sobre el sello */}
      <div className="js-frasco-caja absolute top-[calc(var(--top-alto)+2.5svh)] left-1/2 grid h-[50svh] max-h-[540px] w-[min(520px,80vw)] -translate-x-1/2 [grid-template:minmax(0,1fr)/minmax(0,1fr)] max-md:top-[calc(var(--top-alto)+4.2rem)] max-md:h-[37svh]">
        <div className="js-frasco-mov grid size-full [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
          <Frasco key={p.id} p={p} lazy={false} className="js-frasco object-bottom drop-shadow-[0_34px_34px_rgba(40,8,12,.38)]" />
        </div>
      </div>

      {/* Sobre el sello: marca, nombre y qué hacer */}
      <div className="absolute inset-x-0 bottom-[max(2.2rem,5svh)] grid justify-items-center px-(--margen) text-center text-primary-foreground max-md:bottom-[calc(76px+env(safe-area-inset-bottom)+1rem)]" aria-live="polite">
        <h1 key={p.id} className="js-nombre cursiva max-w-[14ch] text-[clamp(2.6rem,6.2vw,5.4rem)] leading-[.95] text-oro text-balance">
          <span className="sr-only">{p.marca}: </span>{p.nombre}
        </h1>
        <div className="js-info grid justify-items-center">
          <p className="mt-2 text-[.95rem] text-white/80 max-md:text-[.88rem]"><span className="font-semibold text-white">{p.marca}</span> · {acorde(p)}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5 max-md:mt-4">
            <button
              data-vuelo="#portada .js-frasco-caja"
              onClick={() => abrirFicha(p.id, DESTACADOS)}
              className="min-h-12 rounded-full bg-oro px-7 text-[.95rem] font-semibold text-vino transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-oro-claro active:translate-y-0"
            >
              Ver {p.nombre}
            </button>
            {wa && (
              <a href={wa} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold text-white no-underline shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.6)] transition-colors hover:bg-card hover:text-vino">
                Pedir por WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
