import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useEsCelular } from "@/hooks/use-medida";
import { useTienda } from "@/estado";
import {
  PERFUMES, VECINAS, elegirPara, enGenero, fam, filtrar, muestraFamilia, puntuar, reduceMotion, varsFamilia, varsTono, type Respuestas,
} from "@/lib/tienda";
import type { Momento, Perfume } from "@/data/tipos";
import { Frasco, IconoMomento } from "./piezas";

type Tipo = "frasco" | "aroma" | "icono" | "fuerza";
interface Opcion { v: string; t: string; d: string; p?: Perfume }
interface Pregunta { titulo: string; ayuda?: string; clave: keyof Respuestas; tipo: Tipo; opciones: Opcion[] }

const PREGUNTAS: Pregunta[] = [
  { titulo: "¿Para quién es el perfume?", clave: "genero", tipo: "frasco", opciones: [
    { v: "mujer", t: "Para ella", d: "Perfumes de mujer y unisex", p: elegirPara("mujer") },
    { v: "hombre", t: "Para él", d: "Perfumes de hombre y unisex", p: elegirPara("hombre") },
    { v: "todos", t: "Me da igual", d: "Todo el catálogo", p: elegirPara("unisex") } ] },
  { titulo: "¿Qué te gusta oler?", ayuda: "Elige lo que más te atrae, aunque no conozcas el nombre.", clave: "familia", tipo: "aroma", opciones: [
    { v: "gourmand", t: "Algo dulce", d: "Vainilla, caramelo, café" },
    { v: "floral", t: "Flores", d: "Rosa, jazmín, peonía" },
    { v: "frutal", t: "Frutas", d: "Manzana, piña, frutos rojos" },
    { v: "oriental", t: "Ámbar y especias", d: "Oud, azafrán, canela" },
    { v: "amaderado", t: "Maderas", d: "Cedro, sándalo, vetiver" },
    { v: "aromatico", t: "Hierbas", d: "Lavanda, menta, salvia" },
    { v: "citrico", t: "Cítricos", d: "Limón, bergamota, naranja" },
    { v: "acuatico", t: "Frescura", d: "Brisa marina, aire limpio" } ] },
  { titulo: "¿Cuándo lo vas a usar más?", clave: "momento", tipo: "icono", opciones: [
    { v: "dia", t: "De día", d: "Oficina, estudio, salidas al sol" },
    { v: "noche", t: "De noche", d: "Cenas, fiestas, citas" },
    { v: "ambos", t: "Todo el tiempo", d: "Un aroma para todo" } ] },
  { titulo: "¿Qué tan fuerte lo quieres?", clave: "fuerza", tipo: "fuerza", opciones: [
    { v: "2", t: "Suave", d: "Que solo lo sienta quien se acerque" },
    { v: "4", t: "Que se note", d: "Que dejes rastro al pasar" },
    { v: "5", t: "Que deje huella", d: "Que te recuerden cuando te vas" } ] },
];
const tituloAroma: Record<string, string> = { gourmand: "Dulce", floral: "Floral", frutal: "Frutal", oriental: "Ámbar y especias", amaderado: "Amaderado", aromatico: "Herbal", citrico: "Cítrico", acuatico: "Fresco" };
const tituloMomento: Record<string, string> = { dia: "para el día", noche: "para la noche", ambos: "para todo momento" };

export function Test() {
  const { test, cerrarTest } = useTienda();
  const celular = useEsCelular();
  return (
    <Dialog open={Boolean(test)} onOpenChange={(v) => !v && cerrarTest()}>
      <DialogContent
        aria-describedby={undefined}
        className={cn(
          "block max-h-[calc(100dvh-2rem)] w-[min(760px,calc(100vw-2rem))] max-w-none! overflow-y-auto overscroll-contain rounded-[26px] border-0 bg-card px-[clamp(1.3rem,4vw,2.6rem)] pt-9 pb-7",
          "[&>[data-slot=dialog-close]]:grid [&>[data-slot=dialog-close]]:size-[42px] [&>[data-slot=dialog-close]]:place-items-center [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-background [&>[data-slot=dialog-close]]:opacity-100 [&>[data-slot=dialog-close]_svg]:size-5",
          celular && "top-auto bottom-0 max-h-[92dvh] w-screen translate-y-0 rounded-b-none px-4 pt-6 pb-[calc(1.4rem+env(safe-area-inset-bottom))] data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom data-[state=open]:zoom-in-100",
        )}
      >
        {test && <Cuerpo inicial={test.inicial} pasoInicial={test.paso} cerrar={cerrarTest} />}
      </DialogContent>
    </Dialog>
  );
}

function Cuerpo({ inicial, pasoInicial, cerrar }: { inicial: Respuestas; pasoInicial: number; cerrar: () => void }) {
  const { abrirFicha, cambiarFiltros, irAlCatalogo } = useTienda();
  const [r, setR] = useState<Respuestas>(inicial);
  const [paso, setPaso] = useState(pasoInicial);
  const raiz = useRef<HTMLDivElement>(null);
  // si por algo quedó una pregunta sin responder, se vuelve a ella en vez de mostrar un resultado incompleto
  const falta = PREGUNTAS.findIndex((q) => !r[q.clave]);
  const fin = paso >= PREGUNTAS.length && falta < 0;
  const actual = paso >= PREGUNTAS.length ? Math.max(falta, 0) : paso;
  const avanzando = useRef(false);

  // Cada pregunta entra desde abajo, en cascada
  useGSAP(() => {
    if (reduceMotion()) return;
    gsap.fromTo(".js-entra", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.035, ease: "power3.out" });
  }, { scope: raiz, dependencies: [actual, fin] });

  useEffect(() => {
    (raiz.current?.querySelector<HTMLElement>("[aria-pressed=true]") || raiz.current?.querySelector<HTMLElement>(".js-op, .js-res"))?.focus();
  }, [actual, fin]);

  // Un segundo toque (doble clic, tecla repetida) mientras pasa a la siguiente no se salta preguntas
  const elegir = (v: string) => {
    if (avanzando.current) return;
    avanzando.current = true;
    const q = PREGUNTAS[actual];
    setR((x) => ({ ...x, [q.clave]: v }));
    setTimeout(() => { setPaso(actual + 1); avanzando.current = false; }, reduceMotion() ? 0 : 220);
  };

  // Atajos: 1, 2, 3… eligen una opción
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (fin || !/^[1-9]$/.test(e.key)) return;
      const o = PREGUNTAS[actual].opciones[Number(e.key) - 1];
      if (o) elegir(o.v);
    };
    addEventListener("keydown", tecla);
    return () => removeEventListener("keydown", tecla);
  });

  return (
    <div ref={raiz}>
      <Progress value={fin ? 100 : (actual / PREGUNTAS.length) * 100 + 100 / PREGUNTAS.length / 3} aria-label="Avance del test" className="mr-14 mb-6 h-[5px] w-auto bg-background [&>div]:bg-vino [&>div]:duration-500" />
      {fin ? <Resultado r={r} repetir={() => { setR({}); setPaso(0); }} abrirFicha={abrirFicha} verTodos={(f) => { cambiarFiltros(f); cerrar(); setTimeout(irAlCatalogo, 50); }} /> : (
        <Pregunta q={PREGUNTAS[actual]} paso={actual} genero={r.genero} elegida={r[PREGUNTAS[actual].clave]} elegir={elegir} volver={actual > 0 ? () => setPaso(actual - 1) : undefined} />
      )}
    </div>
  );
}

function Pregunta({ q, paso, genero, elegida, elegir, volver }: { q: Pregunta; paso: number; genero?: string; elegida?: string; elegir: (v: string) => void; volver?: () => void }) {
  const columnas = { frasco: "grid-cols-3", aroma: "grid-cols-4 max-md:grid-cols-2", icono: "grid-cols-3 max-md:grid-cols-1", fuerza: "grid-cols-3 max-md:grid-cols-1" }[q.tipo];
  return (
    <>
      <p className="js-entra text-[.9rem] text-muted-foreground">Pregunta {paso + 1} de {PREGUNTAS.length}</p>
      <DialogTitle className="js-entra condensada mt-1 mb-5 text-[clamp(1.6rem,4vw,2.3rem)] leading-[1.05] font-extrabold tracking-[-.02em] text-balance">{q.titulo}</DialogTitle>
      {q.ayuda && <DialogDescription className="js-entra -mt-3 mb-5 text-base text-muted-foreground">{q.ayuda}</DialogDescription>}
      <div className={cn("grid gap-2.5 max-md:gap-2", columnas)}>
        {q.opciones.map((o, i) => {
          const on = elegida === o.v;
          const fila = q.tipo === "icono" || q.tipo === "fuerza";
          return (
            <button
              key={o.v}
              aria-pressed={on}
              onClick={() => elegir(o.v)}
              className={cn(
                "js-entra js-op group/op relative flex flex-col items-start gap-3 rounded-[18px] bg-background p-4 pb-[1.1rem] text-left transition-[transform,box-shadow,background-color] duration-250 ease-suave max-md:gap-2.5 max-md:p-3.5",
                "[@media(hover:hover)]:hover:-translate-y-[3px] [@media(hover:hover)]:hover:shadow-[inset_0_0_0_2px_var(--vino)] aria-pressed:bg-vino aria-pressed:text-white aria-pressed:shadow-none",
                fila && "max-md:flex-row max-md:items-center",
              )}
            >
              <Visual q={q} o={o} on={on} genero={genero} />
              <span className="grid gap-0.5">
                <strong className="text-[1.06rem] font-bold">{o.t}</strong>
                <span className={cn("text-[.86rem] leading-snug", on ? "text-white/75" : "text-muted-foreground", q.tipo === "frasco" && "max-md:hidden")}>{o.d}</span>
              </span>
              <kbd aria-hidden="true" className={cn("absolute top-3 right-3 grid size-5 place-items-center rounded-md text-[.72rem] font-semibold [@media(hover:none)]:hidden", on ? "text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)]" : "text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]")}>
                {i + 1}
              </kbd>
            </button>
          );
        })}
      </div>
      {volver && (
        <button onClick={volver} className="js-entra mt-5 py-1 text-[.92rem] font-medium text-muted-foreground underline underline-offset-[3px] hover:text-vino">
          Volver a la pregunta anterior
        </button>
      )}
    </>
  );
}

function Visual({ q, o, on, genero }: { q: Pregunta; o: Opcion; on: boolean; genero?: string }) {
  if (q.tipo === "frasco" && o.p)
    return (
      <span style={varsTono(o.p)} className="grid aspect-[5/4] w-full place-items-center overflow-hidden rounded-xl bg-celda p-2.5 [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
        <Frasco p={o.p} alt="" className="drop-shadow-[0_8px_10px_rgba(0,0,0,.15)] transition-transform duration-400 ease-suave [@media(hover:hover)]:group-hover/op:-translate-y-1 [@media(hover:hover)]:group-hover/op:-rotate-3" />
      </span>
    );
  if (q.tipo === "aroma") {
    // Dos frascos reales de esa familia (de la persona elegida en la pregunta 1): se abren en abanico al pasar
    const deEsa = muestraFamilia(o.v, Infinity);
    const par = [...deEsa.filter((p) => enGenero(p, genero || "todos")), ...deEsa].filter((p, i, l) => l.indexOf(p) === i).slice(0, 2);
    return (
      <span aria-hidden="true" className="flex h-14 items-end max-md:h-11">
        {par.map((p, i) => (
          <span
            key={p.id}
            className={cn(
              "grid h-full w-10 origin-bottom transition-transform duration-400 ease-suave [grid-template:minmax(0,1fr)/minmax(0,1fr)] max-md:w-8",
              i === 0 ? "-rotate-6 [@media(hover:hover)]:group-hover/op:-rotate-12" : "-ml-3 rotate-6 [@media(hover:hover)]:group-hover/op:rotate-12",
            )}
          >
            <Frasco p={p} alt="" className={cn("object-bottom", on ? "drop-shadow-[0_4px_6px_rgba(0,0,0,.35)]" : "drop-shadow-[0_4px_6px_rgba(40,10,10,.18)]")} />
          </span>
        ))}
      </span>
    );
  }
  if (q.tipo === "icono")
    return (
      <span className="grid size-11 flex-none place-items-center rounded-full bg-card text-foreground max-md:size-9">
        <IconoMomento m={o.v as Momento} className="size-6" />
      </span>
    );
  const n = { 2: 1, 4: 2, 5: 3 }[Number(o.v) as 2 | 4 | 5];
  return (
    <span aria-hidden="true" className="flex h-11 flex-none items-end gap-1 max-md:h-9">
      {[16, 28, 42].map((h, i) => (
        <i key={h} className={cn("block w-2.5 rounded-full", i < n ? (on ? "bg-card" : "bg-current") : on ? "bg-white/25" : "bg-black/10")} style={{ height: `${(h / 42) * 100}%` }} />
      ))}
    </span>
  );
}

function Resultado({ r, repetir, abrirFicha, verTodos }: { r: Respuestas; repetir: () => void; abrirFicha: (id: string, l?: Perfume[]) => void; verTodos: (f: Parameters<ReturnType<typeof useTienda>["cambiarFiltros"]>[0]) => void }) {
  const { favs } = useTienda();
  const enG = PERFUMES.filter((p) => enGenero(p, r.genero || "todos") && p.imagen);
  let f = r.familia!;
  if (!enG.some((p) => p.familia === f)) f = VECINAS[f]?.find((k) => enG.some((p) => p.familia === k)) || f;
  const recomendados = enG.map((p) => puntuar(p, { ...r, familia: f })).sort((a, b) => b.pts - a.pts).slice(0, 3);
  // Lo que se verá en el catálogo con "Ver todos"
  const filtro = { genero: r.genero || "todos", familia: f, momento: r.momento === "ambos" ? null : r.momento || null, marca: null, origen: null, texto: "", soloFav: false, orden: "destacados" };
  if (!filtrar(filtro, favs).length) filtro.momento = null;
  const total = filtrar(filtro, favs).length;
  const fa = fam(f);

  return (
    <div style={varsFamilia(fa.nombre)}>
      <p className="js-entra text-[.9rem] font-semibold text-[color-mix(in_srgb,var(--t)_80%,#000)]">Tu aroma ideal</p>
      <DialogTitle className="js-entra condensada mt-1 mb-5 text-[clamp(1.6rem,4vw,2.3rem)] leading-[1.05] font-extrabold tracking-[-.02em] text-balance">
        {tituloAroma[f] || fa.nombre} {tituloMomento[r.momento || "ambos"]}
      </DialogTitle>
      <DialogDescription className="js-entra -mt-2.5 mb-5 max-w-[52ch] text-base text-foreground">{fa.frase}. Estos son los que mejor encajan contigo:</DialogDescription>
      <ol className="grid grid-cols-3 gap-3 max-md:grid-cols-1 max-md:gap-2">
        {recomendados.map(({ p, porque }, i) => (
          <li key={p.id} className="js-entra">
            <button onClick={() => abrirFicha(p.id, recomendados.map((x) => x.p))} style={varsTono(p)} className="js-res group/r flex w-full flex-col gap-3 text-left max-md:flex-row max-md:items-center max-md:gap-3.5">
              <span className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-[18px] bg-celda px-[16%] pt-[16%] pb-[12%] transition-colors [grid-template:minmax(0,1fr)/minmax(0,1fr)] [@media(hover:hover)]:group-hover/r:bg-celda-h max-md:w-[92px] max-md:flex-none max-md:rounded-2xl max-md:p-3">
                {i === 0 && <span className="absolute top-2.5 left-2.5 z-[1] rounded-full bg-vino px-2.5 py-1 text-[.72rem] font-semibold text-white max-md:hidden">El más afín</span>}
                <Frasco p={p} alt="" className="object-bottom drop-shadow-[0_10px_12px_rgba(0,0,0,.15)] transition-transform duration-450 ease-suave [@media(hover:hover)]:group-hover/r:-translate-y-1.5" />
              </span>
              <span className="grid gap-0.5">
                <span className="text-[.8rem] text-muted-foreground">{i === 0 && <b className="font-semibold text-foreground md:hidden">El más afín, </b>}{p.marca}</span>
                <span className="text-[1.02rem] leading-tight font-bold">{p.nombre}</span>
                <span className="mt-1.5 flex flex-wrap gap-1">
                  {porque.map((x) => <span key={x} className="rounded-full bg-background px-2 py-0.5 text-[.72rem]">{x}</span>)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="js-entra mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <Button className="h-12 rounded-full px-6 font-semibold max-md:flex-[1_1_100%]" onClick={() => verTodos(filtro)}>
          Ver los {total} que encajan
        </Button>
        <button onClick={repetir} className="py-1 text-[.92rem] font-medium text-muted-foreground underline underline-offset-[3px] hover:text-vino max-md:mx-auto">
          Repetir el test
        </button>
      </div>
    </div>
  );
}
