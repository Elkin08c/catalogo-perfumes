import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { useTienda } from "@/estado";
import { DESTACADOS, PERFUMES, reduceMotion } from "@/lib/tienda";
import type { Perfume } from "@/data/tipos";
import { Frasco } from "./piezas";
import { Titulo } from "./Secciones";

const limpias = (l?: string[]) => (l || []).filter((n) => !/^acorde/i.test(n));
// Perfumes con las tres etapas completas: primero los destacados, luego el resto del catálogo
const CANDIDATOS = [...DESTACADOS, ...PERFUMES.filter((p) => !DESTACADOS.includes(p))].filter(
  (p) => p.imagen && limpias(p.notas?.salida).length >= 2 && limpias(p.notas?.corazon).length >= 2 && limpias(p.notas?.fondo).length >= 2,
).slice(0, 8);

const ETAPAS = [
  ["salida", "Salida", "Los primeros minutos"],
  ["corazon", "Corazón", "Las primeras horas"],
  ["fondo", "Fondo", "Lo que queda en tu piel"],
] as const;

/* Dónde aparecen las palabras de cada etapa alrededor del frasco */
/* En celular se miden dentro del escenario, que queda entre el título y las etapas */
const LUGARES = [
  "left-[7%] top-[27%] -rotate-[4deg] max-md:left-[3%] max-md:top-[3%]",
  "right-[6%] top-[22%] rotate-[3deg] max-md:right-[3%] max-md:top-[17%]",
  "left-[12%] top-[64%] rotate-[2deg] max-md:left-[4%] max-md:top-[68%]",
  "right-[10%] top-[68%] -rotate-[3deg] max-md:right-[4%] max-md:top-[82%]",
];

/**
 * Cómo huele, con el tiempo: la sección queda fija mientras bajas.
 * Las notas de salida, corazón y fondo llegan por turnos alrededor del frasco;
 * al final queda la composición completa en tres columnas.
 */
export function Notas() {
  const { abrirFicha } = useTienda();
  const raiz = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const p: Perfume | undefined = CANDIDATOS[i];

  useGSAP(
    () => {
      if (!p || reduceMotion()) return;
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: raiz.current, start: "top top", end: "+=260%", pin: true, scrub: 0.8, anticipatePin: 1 },
      });
      tl.to(".js-anillo", { rotation: 140, ease: "none", duration: 4 }, 0);
      tl.fromTo(".js-frasco-notas", { scale: 0.86, y: 30 }, { scale: 1, y: 0, duration: 0.6 }, 0);
      ETAPAS.forEach((_, e) => {
        const t = e * 1;
        tl.fromTo(`.js-etapa-${e} .js-palabra`,
          { autoAlpha: 0, yPercent: 60, scale: 0.7 },
          { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.4, stagger: 0.08 }, t + 0.05)
          .to(`.js-etapa-${e} .js-palabra`, { autoAlpha: 0, yPercent: -50, duration: 0.3, stagger: 0.05, ease: "power2.in" }, t + 0.75)
          .to(`.js-paso-${e}`, { opacity: 1, duration: 0.1 }, t)
          .to(`.js-paso-${e}`, { opacity: 0.4, duration: 0.1 }, t + 0.95);
      });
      tl.fromTo(".js-barra", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 3 }, 0)
        .to(".js-pasos", { autoAlpha: 0, duration: 0.2 }, 3)
        .to(".js-frasco-notas", { scale: 0.9, duration: 0.5 }, 3)
        .fromTo(".js-columna", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 }, 3.05)
        .fromTo(".js-ver-notas", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 3.3)
        .to({}, { duration: 0.4 });
    },
    { scope: raiz, dependencies: [p?.id], revertOnUpdate: true },
  );

  if (!p) return null;
  const etapas = ETAPAS.map(([k, t, d]) => ({ k, t, d, notas: limpias(p.notas?.[k]) }));
  const todas = etapas.flatMap((e) => e.notas).join(" · ").toUpperCase();

  return (
    <section ref={raiz} aria-labelledby="notas-titulo" className="relative mt-[clamp(4rem,9vw,7.5rem)] h-[100svh] min-h-[600px] overflow-hidden bg-background motion-reduce:h-auto motion-reduce:pb-16 max-md:motion-safe:flex max-md:motion-safe:flex-col">
      <div className="contenedor relative z-10 flex flex-wrap items-start justify-between gap-4 pt-[calc(var(--top-alto)+1.5rem)]">
        <div>
          <Titulo id="notas-titulo" titular="Cómo huele" cursiva="con el tiempo" />
          <button onClick={() => abrirFicha(p.id, CANDIDATOS)} className="mt-2 min-h-11 text-left text-[.95rem] text-muted-foreground underline decoration-vino/30 underline-offset-4 transition-colors hover:text-vino hover:decoration-vino">
            <span className="font-semibold text-foreground">{p.nombre}</span> de {p.marca}
          </button>
        </div>
        {CANDIDATOS.length > 1 && (
          <button
            onClick={() => setI((i + 1) % CANDIDATOS.length)}
            className="min-h-11 rounded-full px-5 text-[.92rem] font-semibold text-vino shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-vino hover:text-primary-foreground hover:shadow-none"
          >
            Ver otro perfume
          </button>
        )}
      </div>

      {/* Escenario: el frasco y las notas que vuelan. En celular ocupa solo el espacio
          libre entre el título y las etapas, para que nada tape el texto. */}
      <div className="md:motion-safe:absolute md:motion-safe:inset-0 max-md:motion-safe:relative max-md:motion-safe:mt-3 max-md:motion-safe:mb-[calc(76px+env(safe-area-inset-bottom)+7.5rem)] max-md:motion-safe:min-h-0 max-md:motion-safe:flex-1">
      {/* El frasco dentro de un anillo con todas sus notas */}
      <div className="relative mx-auto mt-6 aspect-square w-[min(60svh,84vw)] motion-safe:absolute motion-safe:top-1/2 motion-safe:left-1/2 motion-safe:mx-0 motion-safe:mt-0 motion-safe:-translate-x-1/2 md:motion-safe:-translate-y-[44%] max-md:motion-safe:h-[min(100%,84vw)] max-md:motion-safe:w-auto max-md:motion-safe:-translate-y-1/2">
      <div className="js-frasco-notas relative grid size-full place-items-center">
        <svg aria-hidden="true" viewBox="0 0 1000 1000" className="js-anillo absolute inset-0 size-full">
          <defs><path id="notas-anillo" d="M500,40 a460,460 0 1,1 0,920 a460,460 0 1,1 0,-920" /></defs>
          <circle cx="500" cy="500" r="430" fill="none" stroke="var(--vino)" strokeOpacity=".18" strokeWidth="1.5" />
          <text className="titular" fontSize="30" fill="var(--vino)" letterSpacing="5">
            <textPath href="#notas-anillo" textLength={2 * Math.PI * 460 - 4} lengthAdjust="spacing">{`${todas} · `.repeat(Math.max(1, Math.ceil(150 / (todas.length + 3))))}</textPath>
          </text>
        </svg>
        <div className="grid h-[72%] w-[56%] [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
          <Frasco p={p} alt={`${p.nombre} de ${p.marca}`} className="drop-shadow-[0_30px_30px_rgba(40,8,12,.3)]" />
        </div>
      </div>
      </div>

      {/* Las notas de cada etapa, que llegan y se van (solo con movimiento) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        {etapas.map((e, n) => (
          <div key={e.k} className={`js-etapa-${n} absolute inset-0`}>
            {e.notas.slice(0, 4).map((nota, j) => (
              <span key={nota} className={cn("js-palabra titular invisible absolute text-[clamp(2rem,5.6vw,5.4rem)] text-vino max-md:text-[clamp(1.05rem,min(7vw,3.4svh),2.2rem)]", LUGARES[j])}>
                {nota}
              </span>
            ))}
          </div>
        ))}
      </div>
      </div>

      {/* Abajo: en qué etapa vas */}
      <div aria-hidden="true" className="js-pasos absolute inset-x-0 bottom-[max(1.8rem,4svh)] z-10 mx-auto grid w-[min(520px,86vw)] gap-3 motion-reduce:hidden max-md:bottom-[calc(76px+env(safe-area-inset-bottom)+.5rem)]">
        <div className="grid grid-cols-3 text-center">
          {etapas.map((e, n) => (
            <span key={e.k} className={`js-paso-${n} grid opacity-40`}>
              <span className="cursiva text-[1.35rem] text-carmin">{e.t}</span>
              <span className="text-[.78rem] text-muted-foreground [@media(max-height:700px)]:hidden">{e.d}</span>
            </span>
          ))}
        </div>
        <span className="h-[2px] bg-vino/15"><span className="js-barra block h-full origin-left bg-vino" /></span>
      </div>

      {/* Al final: la composición completa */}
      <div className="contenedor pointer-events-none absolute inset-x-0 top-[calc(var(--top-alto)+9.5rem)] bottom-[max(1.5rem,4svh)] grid grid-cols-[1fr_minmax(0,min(60svh,84vw))_1fr] items-center gap-6 motion-reduce:pointer-events-auto motion-reduce:relative motion-reduce:top-auto motion-reduce:mt-8 motion-reduce:grid-cols-3 max-md:top-auto max-md:bottom-[calc(76px+env(safe-area-inset-bottom)+.5rem)] max-md:grid-cols-3 max-md:items-end max-md:gap-2">
        {etapas.map((e, n) => (
          <div
            key={e.k}
            className={cn(
              "js-columna invisible grid content-center gap-1 motion-reduce:visible max-md:content-end max-md:text-center",
              n === 0 && "col-start-1 row-span-2 self-center max-md:row-span-1",
              n === 1 && "col-start-3 row-start-1 text-right max-md:col-start-2 max-md:text-center",
              n === 2 && "col-start-3 row-start-2 text-right max-md:col-start-3 max-md:row-start-1 max-md:text-center",
            )}
          >
            <p className="text-[.8rem] font-semibold text-muted-foreground">{e.t} · {e.d.toLowerCase()}</p>
            <p className="cursiva text-[clamp(1.25rem,2.3vw,2rem)] leading-[1.12] max-md:text-[1rem]">
              {e.notas.slice(0, 3).map((x) => <span key={x} className="block">{x}</span>)}
            </p>
          </div>
        ))}
      </div>
      <div className="js-ver-notas invisible absolute inset-x-0 bottom-[max(1.8rem,4svh)] z-10 flex justify-center motion-reduce:visible motion-reduce:relative motion-reduce:mt-8 max-md:hidden">
        <button
          onClick={() => abrirFicha(p.id, CANDIDATOS)}
          className="min-h-12 rounded-full bg-vino px-7 font-semibold text-primary-foreground transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-carmin"
        >
          Ver {p.nombre}
        </button>
      </div>
    </section>
  );
}
