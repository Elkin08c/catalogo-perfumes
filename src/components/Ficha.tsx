import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Share, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Perfume } from "@/data/tipos";
import { useTienda } from "@/estado";
import {
  buscarPerfume, enlacePerfume, fam, generoTxt, hayWhatsapp, mayus, momentoTxt, precioTxt, reduceMotion, similares, tienePrecio, varsTono, waPerfume,
} from "@/lib/tienda";
import { fotoVisible, tomarOrigen } from "@/lib/vuelo";
import { Lupa } from "./Lupa";
import { BotonFav, Frasco, Gota, IconoMomento, IconoWhatsapp, Puntos } from "./piezas";

const RASGOS = [
  ["Intensidad", "intensidad", ["Muy suave", "Suave", "Moderada", "Fuerte", "Muy fuerte"]],
  ["Duración", "duracion", ["Muy corta", "Corta", "Media", "Larga", "Muy larga"]],
  ["Estela", "estela", ["Muy íntima", "Cerca de la piel", "Moderada", "Se nota al pasar", "Llena el lugar"]],
] as const;

export function Ficha() {
  const { ficha, abrirFicha, cerrarFicha } = useTienda();
  const p = ficha ? buscarPerfume(ficha.id) : undefined;
  return (
    <Dialog open={Boolean(p)} onOpenChange={(v) => !v && cerrarFicha()}>
      <DialogContent
        aria-describedby={undefined}
        className={cn(
          "block h-[min(820px,calc(100dvh-2rem))] w-[min(1180px,calc(100vw-2rem))] max-w-none! overflow-hidden rounded-[26px] border-0 bg-white p-0 sm:max-w-none",
          "[&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4 [&>[data-slot=dialog-close]]:z-10 [&>[data-slot=dialog-close]]:grid [&>[data-slot=dialog-close]]:size-11 [&>[data-slot=dialog-close]]:place-items-center [&>[data-slot=dialog-close]]:rounded-full [&>[data-slot=dialog-close]]:bg-white [&>[data-slot=dialog-close]]:opacity-100 [&>[data-slot=dialog-close]]:shadow-md [&>[data-slot=dialog-close]_svg]:size-5",
          "max-md:h-dvh max-md:w-screen max-md:overflow-y-auto max-md:rounded-none",
        )}
      >
        {p && ficha && <FichaContenido key="ficha" id={p.id} lista={ficha.lista} abrir={abrirFicha} />}
      </DialogContent>
    </Dialog>
  );
}

function FichaContenido({ id, lista, abrir }: { id: string; lista: Perfume[]; abrir: (id: string, l?: Perfume[]) => void }) {
  const p = buscarPerfume(id)!;
  const raiz = useRef<HTMLDivElement>(null);
  const info = useRef<HTMLDivElement>(null);
  const f = fam(p.familia);

  // Celular: al bajar y dejar atrás la foto, aparece arriba una barra con el nombre y para cerrar
  const [mini, setMini] = useState(false);
  useEffect(() => {
    const contenido = raiz.current!.closest<HTMLElement>("[data-slot=dialog-content]")!;
    const foto = raiz.current!.firstElementChild!;
    const io = new IntersectionObserver(([e]) => setMini(e.intersectionRatio < 0.55), { root: contenido, threshold: [0, 0.55, 1] });
    io.observe(foto);
    return () => io.disconnect();
  }, []);
  const pos = lista.findIndex((x) => x.id === id);
  const wa = waPerfume(p);
  const sim = similares(p);
  const pasar = (paso: number) => lista.length > 1 && abrir(lista[(pos + paso + lista.length) % lista.length].id);

  // Cada vez que cambia el perfume: el frasco sube, las barras se llenan y las notas aparecen en orden.
  // Si se abrió tocando un frasco, ese frasco vuela hasta aquí y su caja de color se abre en la ficha.
  const primera = useRef(true);
  useGSAP(
    () => {
      const contenido = raiz.current!.closest<HTMLElement>("[data-slot=dialog-content]")!;
      info.current?.scrollTo({ top: 0 });
      contenido.scrollTo({ top: 0 });
      const o = primera.current ? tomarOrigen() : null;
      primera.current = false;
      if (reduceMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      const foto = raiz.current!.querySelector<HTMLImageElement>("img.js-ficha-frasco");
      let espera = 0;
      if (o && foto) {
        espera = 0.3;
        // en vez del zoom de siempre (al cerrar vuelve el normal)
        contenido.style.animationDuration = "0s";
        tl.call(() => contenido.style.removeProperty("animation-duration"), [], 0.8);
        const c = contenido.getBoundingClientRect();
        const k = o.caja;
        const d = fotoVisible(foto, o.ancho, o.alto);
        const r = foto.getBoundingClientRect();
        const recorte = (t: number, de: number, ab: number, iz: number, rad: number) => `inset(${t}px ${de}px ${ab}px ${iz}px round ${rad}px)`;
        tl.fromTo(
          contenido,
          { clipPath: recorte(Math.max(0, k.top - c.top), Math.max(0, c.right - k.right), Math.max(0, c.bottom - k.bottom), Math.max(0, k.left - c.left), o.radio) },
          { clipPath: recorte(0, 0, 0, 0, parseFloat(getComputedStyle(contenido).borderTopLeftRadius) || 0), duration: 0.65, ease: "power3.inOut", clearProps: "clipPath" },
          0,
        ).fromTo(
          foto,
          { x: o.foto.left - d.left, y: o.foto.top - d.top, scale: o.foto.width / d.width, transformOrigin: `${d.left - r.left}px ${d.top - r.top}px`, autoAlpha: 1 },
          { x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.inOut", clearProps: "transform,transformOrigin" },
          0,
        );
        // Toda la caja empieza del color de la tarjeta; el frasco puede salirse de su panel mientras vuela
        const panel = raiz.current!.firstElementChild as HTMLElement;
        const fondo = getComputedStyle(panel).backgroundColor;
        const inicio = o.color ?? fondo;
        panel.style.transition = "none";
        panel.style.overflow = "visible";
        tl.fromTo(panel, { backgroundColor: inicio }, { backgroundColor: fondo, duration: 0.6, ease: "power2.inOut", clearProps: "backgroundColor,transition" }, 0.05)
          .fromTo(contenido, { backgroundColor: inicio }, { backgroundColor: getComputedStyle(contenido).backgroundColor, duration: 0.6, ease: "power2.inOut", clearProps: "backgroundColor" }, 0.05)
          .fromTo([info.current, ".js-ficha-nav", contenido.querySelector("[data-slot=dialog-close]")], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, clearProps: "opacity,visibility" }, 0.3)
          .call(() => panel.style.removeProperty("overflow"), [], 0.76);
      } else {
        tl.fromTo(".js-ficha-frasco", { y: 36, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.75 }, 0);
      }
      tl.fromTo(".js-ficha-gigante", { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.9 }, espera)
        .fromTo(".js-ficha-texto > *", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05 }, espera + 0.05)
        .fromTo(".punto-barra[data-on]", { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.05, ease: "power2.out" }, espera + 0.3)
        .fromTo(".js-piso", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, espera + 0.35);
    },
    { scope: raiz, dependencies: [id] },
  );

  const compartir = async () => {
    const url = enlacePerfume(p);
    if (navigator.share) {
      try { await navigator.share({ title: `${p.nombre} de ${p.marca}`, text: `Mira este perfume: ${p.nombre} de ${p.marca}`, url }); } catch { /* cancelado */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado", { description: "Pégalo donde quieras compartir este perfume." });
    } catch {
      toast("No se pudo copiar el enlace", { description: url });
    }
  };

  const pisos = [
    ["Salida", "Los primeros minutos", p.notas?.salida],
    ["Corazón", "Las primeras horas", p.notas?.corazon],
    ["Fondo", "Lo que queda en tu piel", p.notas?.fondo],
  ].filter(([, , n]) => n && n.length) as [string, string, string[]][];

  return (
    <div ref={raiz} style={varsTono(p)} className="grid h-full grid-cols-2 max-md:h-auto max-md:grid-cols-1">
      {/* El mundo de color del perfume */}
      <div
        onTouchStart={(e) => ((raiz.current as HTMLDivElement & { x0?: number }).x0 = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const x0 = (raiz.current as HTMLDivElement & { x0?: number }).x0;
          if (x0 == null) return;
          const dx = e.changedTouches[0].clientX - x0;
          if (Math.abs(dx) > 50) pasar(dx < 0 ? 1 : -1);
        }}
        className="@container relative isolate grid place-items-center overflow-hidden bg-fondo px-[4.5rem] pt-[4.5rem] pb-[6.5rem] transition-colors duration-600 [grid-template:minmax(0,1fr)/minmax(0,1fr)] max-md:h-[52vh] max-md:min-h-[320px] max-md:px-12 max-md:pt-14 max-md:pb-[4.6rem]"
      >
        <p
          aria-hidden="true"
          className="js-ficha-gigante gigante absolute inset-0 -z-10 grid place-items-center p-4 text-center text-gigante"
          style={{ fontSize: `clamp(2.5rem, calc(105cqw / ${Math.max(p.nombre.length, 5)}), 11rem)` }}
        >
          {p.nombre}
        </p>
        <div className="relative grid size-full max-h-[480px] max-w-[380px] place-items-center [grid-template:minmax(0,1fr)/minmax(0,1fr)] after:absolute after:inset-x-[18%] after:-bottom-[3%] after:-z-10 after:h-[6%] after:rounded-[50%] after:bg-[radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,0))]">
          <Lupa key={p.id} nombre={p.nombre}>
            <Frasco p={p} lazy={false} className="js-ficha-frasco object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,.35)]" />
          </Lupa>
        </div>
        {lista.length > 1 && (
          <div className="js-ficha-nav absolute inset-x-0 bottom-5 flex items-center justify-center gap-4 text-white max-md:bottom-3">
            <button aria-label="Perfume anterior" onClick={() => pasar(-1)} className="grid size-[46px] place-items-center rounded-full shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.5)] transition-colors hover:bg-white hover:text-vino">
              <ChevronLeft className="size-[22px]" strokeWidth={1.8} />
            </button>
            <p className="min-w-[4.5rem] text-center text-[.9rem] tabular-nums opacity-80">{pos + 1} de {lista.length}</p>
            <button aria-label="Perfume siguiente" onClick={() => pasar(1)} className="grid size-[46px] place-items-center rounded-full shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.5)] transition-colors hover:bg-white hover:text-vino">
              <ChevronRight className="size-[22px]" strokeWidth={1.8} />
            </button>
          </div>
        )}
      </div>

      {/* La información */}
      <div
        ref={info}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).matches("input, select, textarea")) return;
          if (e.key === "ArrowRight") pasar(1);
          if (e.key === "ArrowLeft") pasar(-1);
        }}
        className="flex flex-col overflow-y-auto overscroll-contain px-[clamp(1.5rem,3.6vw,3rem)] pt-[3.2rem] [--pad:clamp(1.5rem,3.6vw,3rem)] max-md:overflow-visible max-md:px-5 max-md:pt-6 max-md:[--pad:1.25rem] [&>*]:flex-none"
      >
        <div className="js-ficha-texto">
          <p className="font-medium text-muted-foreground">{p.marca}</p>
          <DialogTitle className="condensada mt-1 mb-3.5 text-[clamp(2rem,3.6vw,3.2rem)] leading-none font-extrabold tracking-[-.02em] text-balance">{p.nombre}</DialogTitle>
          <p className="mb-4 flex flex-wrap gap-1.5">
            <span className="inline-flex h-[30px] items-center gap-1.5 rounded-full bg-background px-3 text-[.85rem]"><Gota color={f.luz} />{f.nombre}</span>
            <span className="inline-flex h-[30px] items-center rounded-full bg-background px-3 text-[.85rem]">{mayus(generoTxt[p.genero] || "")}</span>
            {p.presentacion && <span className="inline-flex h-[30px] items-center rounded-full bg-background px-3 text-[.85rem]">{p.presentacion.replace(" · ", ", ")}</span>}
          </p>
          <DialogDescription className="mb-6 max-w-[60ch] text-[1.02rem] text-[#2b2a28]">{p.descripcion}</DialogDescription>
        </div>

        {/* Perfil rápido: una palabra clara + 5 barras */}
        <dl className="mb-10 grid grid-cols-2 gap-2">
          {RASGOS.filter(([, k]) => p[k]).map(([nombre, k, palabras]) => (
            <div key={k} className="rounded-2xl bg-background px-4 pt-3.5 pb-4 max-md:px-3.5 max-md:py-3">
              <dt className="text-[.8rem] text-muted-foreground">{nombre}</dt>
              <dd className="mt-0.5 flex flex-col gap-2">
                <span className="text-[1.05rem] leading-tight font-bold max-md:text-[.96rem]">{palabras[p[k]! - 1]}</span>
                <Puntos v={p[k]!} barras />
              </dd>
            </div>
          ))}
          {p.momento && (
            <div className="rounded-2xl bg-background px-4 pt-3.5 pb-4 max-md:px-3.5 max-md:py-3">
              <dt className="text-[.8rem] text-muted-foreground">Cuándo usarlo</dt>
              <dd className="mt-0.5 flex flex-col gap-2">
                <span className="text-[1.05rem] leading-tight font-bold max-md:text-[.96rem]">{momentoTxt[p.momento]}</span>
                <IconoMomento m={p.momento} className="size-[22px] text-acento" />
              </dd>
            </div>
          )}
        </dl>

        <h3 className="mb-4 text-[1.15rem] font-bold">Cómo huele con el tiempo</h3>
        <ol className="mb-10">
          {pisos.map(([nombre, cuando, notas], i) => (
            <li key={nombre} className="js-piso relative pb-6 pl-8 last:pb-0 [&:not(:last-child)]:after:absolute [&:not(:last-child)]:after:top-[1.2rem] [&:not(:last-child)]:after:bottom-0.5 [&:not(:last-child)]:after:left-1.5 [&:not(:last-child)]:after:w-[1.5px] [&:not(:last-child)]:after:bg-border [&:not(:last-child)]:after:content-['']">
              <span aria-hidden="true" className="absolute top-1 left-0 size-[13px] rounded-full bg-acento shadow-[0_0_0_4px_#fff]" style={{ opacity: 0.4 + i * 0.3 }} />
              <p className="mb-2 flex flex-wrap items-baseline gap-x-2.5 leading-snug">
                <strong className="font-bold">{nombre}</strong>
                <span className="text-[.84rem] text-muted-foreground">{cuando}</span>
              </p>
              <p className="flex flex-wrap gap-1.5">
                {notas.map((n) => <span key={n} className="rounded-full bg-celda px-3 py-1 text-[.9rem]">{n}</span>)}
              </p>
            </li>
          ))}
        </ol>

        {sim.length > 0 && (
          <>
            <h3 className="mb-4 text-[1.15rem] font-bold">Si te gusta, prueba también</h3>
            <div className="mb-8 grid grid-cols-4 gap-2.5 max-md:grid-cols-2">
              {sim.map((x) => (
                <button key={x.id} style={varsTono(x)} onClick={() => abrir(x.id, sim)} className="group/s grid gap-0.5 text-left">
                  <span className="mb-1.5 grid aspect-[4/5] place-items-center rounded-[14px] bg-celda p-[12%] transition-colors group-hover/s:bg-celda-h [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
                    <Frasco p={x} alt="" />
                  </span>
                  <span className="text-[.88rem] leading-tight font-semibold">{x.nombre}</span>
                  <span className="text-[.8rem] text-muted-foreground">{x.marca}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Barra de compra: queda fija abajo mientras lees */}
        <div className="sticky bottom-0 z-[3] -mx-(--pad) mt-auto flex items-center gap-2 border-t border-border bg-white/90 px-(--pad) pt-3.5 pb-[calc(.9rem+env(safe-area-inset-bottom))] backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <p className={cn("leading-tight", tienePrecio(p) ? "condensada text-[1.45rem] font-extrabold" : "text-[1.02rem] font-bold max-md:text-[.92rem]")}>{precioTxt(p)}</p>
            {!hayWhatsapp && <p className="mt-0.5 text-[.8rem] leading-snug text-muted-foreground">Pronto podrás pedirlo aquí por WhatsApp</p>}
          </div>
          {wa && (
            <a href={wa} target="_blank" rel="noopener" className="inline-flex h-12 flex-none items-center gap-2 rounded-full bg-wa px-6 font-semibold text-white no-underline max-md:px-4 max-[380px]:w-12 max-[380px]:justify-center max-[380px]:px-0">
              <IconoWhatsapp className="size-[19px]" />
              <span className="max-[380px]:sr-only">Pedir por WhatsApp</span>
            </a>
          )}
          <BotonFav p={p} className="size-12 flex-none bg-white shadow-[inset_0_0_0_1.5px_var(--border)] hover:shadow-[inset_0_0_0_1.5px_var(--vino)] aria-pressed:shadow-[inset_0_0_0_1.5px_var(--acento)]" />
          <Tooltip>
            <TooltipTrigger asChild>
              <button onClick={compartir} aria-label="Compartir este perfume" className="grid size-12 flex-none place-items-center rounded-full bg-white shadow-[inset_0_0_0_1.5px_var(--border)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--vino)]">
                <Share className="size-5" strokeWidth={1.7} />
              </button>
            </TooltipTrigger>
            <TooltipContent>Compartir</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Barra corta del celular (va al final del DOM pero se pinta primero: la foto sigue siendo el primer hijo) */}
      <div className="sticky top-0 z-20 -order-1 h-0 md:hidden">
        <div
          inert={!mini}
          data-on={mini || undefined}
          className="absolute inset-x-0 top-0 flex -translate-y-full items-center gap-3 border-b border-black/[.06] bg-white/90 py-2 pr-3 pl-4 opacity-0 backdrop-blur-md transition-[translate,opacity] duration-300 ease-suave data-[on]:translate-y-0 data-[on]:opacity-100"
        >
          <span className="grid size-10 flex-none rounded-lg bg-celda p-1 [grid-template:minmax(0,1fr)/minmax(0,1fr)]">
            <Frasco p={p} alt="" />
          </span>
          <span className="grid min-w-0 flex-1 leading-tight">
            <span className="truncate text-[.8rem] text-muted-foreground">{p.marca}</span>
            <span className="truncate font-bold">{p.nombre}</span>
          </span>
          <DialogClose aria-label="Cerrar" className="grid size-10 flex-none place-items-center rounded-full bg-black/[.06]">
            <X className="size-5" strokeWidth={1.8} />
          </DialogClose>
        </div>
      </div>
    </div>
  );
}
