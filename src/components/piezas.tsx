/* Piezas pequeñas que se repiten en toda la página */
import { useRef, type ComponentProps } from "react";
import { gsap } from "gsap";
import { Heart, Moon, Sun, SunMoon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Momento, Perfume } from "@/data/tipos";
import { fam, momentoTxt, reduceMotion } from "@/lib/tienda";
import { useTienda } from "@/estado";

/** Foto del frasco: siempre entera dentro de su caja */
export function Frasco({ p, className, alt, lazy = true }: { p: Perfume; className?: string; alt?: string; lazy?: boolean }) {
  if (!p.imagen) {
    return (
      <svg viewBox="0 0 160 224" aria-hidden="true" className={cn("frasco", className)}>
        <rect x="30" y="70" width="100" height="144" rx="14" fill={fam(p.familia).luz} />
        <rect x="58" y="30" width="44" height="40" rx="6" fill="#bbb" />
      </svg>
    );
  }
  return (
    <img
      src={p.imagen}
      alt={alt ?? `${p.nombre} de ${p.marca}`}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      draggable={false}
      // aparece suave cuando termina de cargar (si ya estaba en caché, al instante)
      ref={(img) => { if (img && img.complete && !img.dataset.ok) img.dataset.ok = "ya"; }}
      onLoad={(e) => { e.currentTarget.dataset.ok ||= "carga"; }}
      onError={(e) => { e.currentTarget.dataset.ok ||= "ya"; }}
      className={cn("frasco", className)}
    />
  );
}

export function IconoWhatsapp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-[18px] fill-current", className)}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z" />
    </svg>
  );
}

const ICONO_MOMENTO = { dia: Sun, noche: Moon, ambos: SunMoon };
export function IconoMomento({ m, className }: { m: Momento; className?: string }) {
  const I = ICONO_MOMENTO[m];
  return <I aria-label={momentoTxt[m]} role="img" className={cn("size-4", className)} strokeWidth={1.7} />;
}

/** Cinco puntos de intensidad, duración o estela */
export function Puntos({ v, className, barras = false }: { v: number; className?: string; barras?: boolean }) {
  return (
    <span role="img" aria-label={`${v} de 5`} className={cn("flex", barras ? "gap-1" : "gap-[3px]", className)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i
          key={n}
          data-on={n <= v || undefined}
          className={cn(
            "block rounded-full bg-black/10 data-on:bg-acento",
            barras ? "punto-barra h-[5px] flex-1 origin-left" : "size-1.5",
          )}
        />
      ))}
    </span>
  );
}

/** La gota de color de una familia de aroma */
export function Gota({ color, className }: { color: string; className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-2.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]", className)} style={{ background: color }} />;
}

/** Corazón de favoritos: late al guardarlo */
export function BotonFav({ p, className, ...resto }: { p: Perfume } & ComponentProps<"button">) {
  const { favs, alternarFav } = useTienda();
  const ref = useRef<HTMLButtonElement>(null);
  const on = favs.has(p.id);
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={on}
      aria-label={on ? `Quitar ${p.nombre} de favoritos` : `Guardar ${p.nombre} en favoritos`}
      onClick={(e) => {
        e.stopPropagation();
        alternarFav(p.id);
        if (!on && !reduceMotion()) gsap.fromTo(ref.current!.querySelector("svg"), { scale: 0.6 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2, 0.4)" });
      }}
      className={cn("grid place-items-center rounded-full transition-colors", className)}
      {...resto}
    >
      <Heart strokeWidth={1.7} className={cn("size-[19px]", on && "fill-acento stroke-acento")} />
    </button>
  );
}
